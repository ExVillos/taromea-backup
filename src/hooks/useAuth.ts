import { useState, useEffect, useCallback, useRef } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

// Tester mode key
const TESTER_MODE_KEY = 'taromea_tester_mode';

export function isTesterMode(): boolean {
  return sessionStorage.getItem(TESTER_MODE_KEY) === 'true';
}

export function enableTesterMode() {
  sessionStorage.setItem(TESTER_MODE_KEY, 'true');
}

export function disableTesterMode() {
  sessionStorage.removeItem(TESTER_MODE_KEY);
}

// Fake tester user object (no real Supabase session)
const TESTER_USER: User = {
  id: 'tester-00000000-0000-0000-0000-000000000001',
  email: 'tester@tester.com',
  app_metadata: {},
  user_metadata: { full_name: 'Tester', avatar_url: null },
  aud: 'authenticated',
  created_at: new Date().toISOString(),
  role: 'authenticated',
  updated_at: new Date().toISOString(),
  identities: [],
  factors: [],
} as unknown as User;

// Theme sync callback type
type ThemeSyncCallback = (themeId: string, fontSize: string, accentColor: string | null) => void;

// Global callback for theme sync
let themeSyncCallback: ThemeSyncCallback | null = null;

export function setThemeSyncCallback(callback: ThemeSyncCallback | null) {
  themeSyncCallback = callback;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(isTesterMode() ? TESTER_USER : null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(!isTesterMode());
  const hasPerformedInitialSync = useRef(false);
  const isSigningOutRef = useRef(false);

  // Sync avatar from OAuth provider (Google) to profile
  const syncOAuthAvatarToProfile = useCallback(async (user: User) => {
    try {
      // Check if user logged in via OAuth and has an avatar URL
      const oauthAvatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture;
      const oauthDisplayName = user.user_metadata?.full_name || user.user_metadata?.name;
      
      if (!oauthAvatarUrl) return;

      // Check if profile already has an avatar set
      const { data: profile, error: fetchError } = await supabase
        .from('profiles')
        .select('avatar_url, avatar_type, display_name')
        .eq('user_id', user.id)
        .maybeSingle();

      if (fetchError) {
        console.error('Error fetching profile for OAuth avatar sync:', fetchError);
        return;
      }

      // Only update if profile doesn't have a custom avatar already
      const updates: { avatar_url?: string; avatar_type?: string; display_name?: string } = {};
      
      if (!profile?.avatar_url || profile.avatar_type === 'initials') {
        updates.avatar_url = oauthAvatarUrl;
        updates.avatar_type = 'image';
      }
      
      // Also sync display name if not set
      if (!profile?.display_name && oauthDisplayName) {
        updates.display_name = oauthDisplayName;
      }
      
      if (Object.keys(updates).length > 0) {
        const { error: updateError } = await supabase
          .from('profiles')
          .update(updates)
          .eq('user_id', user.id);

        if (updateError) {
          console.error('Error updating profile with OAuth data:', updateError);
        }
      }
    } catch (err) {
      console.error('Error syncing OAuth avatar:', err);
    }
  }, []);

  // Sync theme from profile on login
  const syncThemeFromProfile = useCallback(async (userId: string) => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('theme_id, font_size, accent_color')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile for theme sync:', error);
        return;
      }

      // If no profile exists yet, use default values
      if (!profile) {
        if (themeSyncCallback) {
          themeSyncCallback('midnight', 'medium', null);
        }
        return;
      }

      if (themeSyncCallback) {
        themeSyncCallback(
          profile.theme_id || 'midnight',
          profile.font_size || 'medium',
          profile.accent_color
        );
      }
    } catch (err) {
      console.error('Error syncing theme:', err);
    }
  }, []);

  useEffect(() => {
    // Skip real Supabase auth entirely in tester mode
    if (isTesterMode()) {
      setUser(TESTER_USER);
      setSession(null);
      setLoading(false);
      return;
    }

    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);

        // Sync theme on login (SIGNED_IN event)
        if (event === 'SIGNED_IN' && session?.user && !hasPerformedInitialSync.current) {
          hasPerformedInitialSync.current = true;
          // Use setTimeout to defer and avoid blocking auth
          setTimeout(() => {
            syncThemeFromProfile(session.user.id);
            // Also sync OAuth avatar if applicable
            syncOAuthAvatarToProfile(session.user);
          }, 100);
        }

        // Reset sync flag on logout
        if (event === 'SIGNED_OUT') {
          hasPerformedInitialSync.current = false;
          isSigningOutRef.current = false;
        }

        // Handle failed token refresh - session expired
        if (event === 'TOKEN_REFRESHED' && !session) {
          setUser(null);
          setSession(null);
          hasPerformedInitialSync.current = false;
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      // Check if session should be cleared (user didn't choose "Remember me")
      const sessionOnly = sessionStorage.getItem('taromea_session_only');
      
      // If this is a new browser session and user didn't want to be remembered,
      // check if localStorage has session but sessionStorage flag is missing (new tab/window after browser restart)
      if (!sessionOnly && session) {
        // Session exists, check if we should persist it
        // If taromea_session_only was set, it will be gone on browser restart
        // We need a different approach: use a marker in localStorage that we check
        const rememberMeSet = localStorage.getItem('taromea_remember_me');
        
        if (rememberMeSet === 'false') {
          // User didn't want to be remembered, clear the session
          await supabase.auth.signOut();
          clearSupabaseLocalStorage();
          localStorage.removeItem('taromea_remember_me');
          setSession(null);
          setUser(null);
          setLoading(false);
          return;
        }
      }
      
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);

      // Also sync theme for existing session on mount (page refresh)
      if (session?.user && !hasPerformedInitialSync.current) {
        hasPerformedInitialSync.current = true;
        setTimeout(() => {
          syncThemeFromProfile(session.user.id);
          // Also sync OAuth avatar if applicable
          syncOAuthAvatarToProfile(session.user);
        }, 100);
      }
    });

    return () => subscription.unsubscribe();
  }, [syncThemeFromProfile, syncOAuthAvatarToProfile]);

  // Helper to clear all Supabase localStorage keys
  const clearSupabaseLocalStorage = useCallback(() => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  }, []);

  const signOut = useCallback(async () => {
    // Tester mode - just clear the flag and reset state
    if (isTesterMode()) {
      disableTesterMode();
      setUser(null);
      setSession(null);
      setLoading(false);
      return { success: true };
    }

    // Prevent multiple simultaneous signout attempts
    if (isSigningOutRef.current) {
      return { success: true };
    }
    isSigningOutRef.current = true;

    try {
      const { error } = await supabase.auth.signOut();
      
      // CRITICAL: Always clear localStorage regardless of server response
      // This prevents stale session tokens from causing redirect loops
      clearSupabaseLocalStorage();
      
      // "Session not found" means we're already logged out - treat as success
      if (error && !error.message?.includes('Session not found')) {
        console.error('Error signing out:', error);
        isSigningOutRef.current = false;
        return { success: false, error };
      }
      
      // Clear local state
      setUser(null);
      setSession(null);
      hasPerformedInitialSync.current = false;
      localStorage.removeItem('taromea_remember_me');
      
      return { success: true };
    } catch (err) {
      // Even on error, clear localStorage to prevent loops
      clearSupabaseLocalStorage();
      
      console.error('Unexpected error during sign out:', err);
      isSigningOutRef.current = false;
      return { success: false, error: err };
    }
  }, [clearSupabaseLocalStorage]);

  return {
    user,
    session,
    loading,
    signOut,
    isAuthenticated: isTesterMode() ? true : !!session
  };
}
