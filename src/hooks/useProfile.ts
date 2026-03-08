import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export type FontSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface CustomThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  gold: string;
  goldLight: string;
  goldDark: string;
  cosmicPurple: string;
  cosmicPurpleLight: string;
  cosmicPurpleDark: string;
  mysticBlue: string;
  mysticBlueLight: string;
}

export interface CustomTheme {
  name: string;
  colors: CustomThemeColors;
  isLight: boolean;
}

export type AvatarType = 'initials' | 'image' | 'tarot_card';

export interface NotificationPreferences {
  mentor_messages: boolean;
  user_messages: boolean;
  system: boolean;
  content: boolean;
  bookings: boolean;
  moon_phases: boolean;
  astro_alerts: boolean;
}

export type MoonDisplayMode = 'simple' | 'detailed';

export interface PrivacySettings {
  show_email: boolean;
  show_birth_date: boolean;
  show_gender: boolean;
  show_join_date: boolean;
  show_zodiac: boolean;
  show_birth_place: boolean;
  show_bio: boolean;
}

export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';

export interface Profile {
  id: string;
  user_id: string;
  display_name: string | null;
  favorite_mentor_id: string | null; // DB field: favorite_guide_id, aliased for backward compat
  preferred_language: string;
  sound_enabled: boolean;
  notifications_enabled: boolean;
  notification_preferences: NotificationPreferences;
  theme_id: string;
  accent_color: string | null;
  font_size: FontSize;
  custom_theme: CustomTheme | null;
  avatar_url: string | null;
  avatar_type: AvatarType;
  username_changed: boolean;
  birth_date: string | null;
  birth_date_changed: boolean;
  gender: Gender | null;
  onboarding_completed: boolean;
  privacy_settings: PrivacySettings;
  moon_display_mode: MoonDisplayMode;
  birth_time: string | null;
  birth_place: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

// Helper to convert DB data to Profile type
function mapDbToProfile(data: any): Profile {
  return {
    id: data.id,
    user_id: data.user_id,
    display_name: data.display_name,
    favorite_mentor_id: data.favorite_guide_id, // Map DB field to legacy interface name
    preferred_language: data.preferred_language ?? 'en',
    sound_enabled: data.sound_enabled ?? true,
    notifications_enabled: data.notifications_enabled ?? true,
    notification_preferences: {
      mentor_messages: data.notification_mentor_messages ?? true,
      user_messages: data.notification_user_messages ?? true,
      system: data.notification_system ?? true,
      content: data.notification_content ?? true,
      bookings: data.notification_bookings ?? true,
      moon_phases: data.notification_moon_phases ?? true,
      astro_alerts: data.notification_astro_alerts ?? true,
    },
    theme_id: data.theme_id ?? 'midnight',
    accent_color: data.accent_color,
    font_size: (data.font_size as FontSize) ?? 'medium',
    custom_theme: data.custom_theme as CustomTheme | null,
    avatar_url: data.avatar_url ?? null,
    avatar_type: (data.avatar_type as AvatarType) ?? 'initials',
    username_changed: data.username_changed ?? false,
    birth_date: data.birth_date ?? null,
    birth_date_changed: data.birth_date_changed ?? false,
    gender: (data.gender as Gender) ?? null,
    onboarding_completed: data.onboarding_completed ?? false,
    privacy_settings: {
      show_email: data.privacy_show_email ?? false,
      show_birth_date: data.privacy_show_birth_date ?? false,
      show_gender: data.privacy_show_gender ?? true,
      show_join_date: data.privacy_show_join_date ?? true,
      show_zodiac: data.privacy_show_zodiac ?? true,
      show_birth_place: data.privacy_show_birth_place ?? false,
      show_bio: data.privacy_show_bio ?? false,
    },
    moon_display_mode: (data.moon_display_mode as MoonDisplayMode) ?? 'detailed',
    birth_time: data.birth_time ?? null,
    birth_place: data.birth_place ?? null,
    bio: data.bio ?? null,
    created_at: data.created_at,
    updated_at: data.updated_at
  };
}

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) {
        // Profile might not exist yet for existing users
        if (error.code === 'PGRST116') {
          // Create profile for existing user
          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({ user_id: user.id })
            .select()
            .single();
          
          if (insertError) throw insertError;
          setProfile(mapDbToProfile(newProfile));
        } else {
          throw error;
        }
      } else {
        setProfile(mapDbToProfile(data));
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError(err instanceof Error ? err.message : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateProfile = useCallback(async (updates: Partial<Omit<Profile, 'id' | 'user_id' | 'created_at' | 'updated_at'>>) => {
    if (!user || !profile) return { error: 'No user or profile' };

    try {
      // Convert interface field names to DB field names
      const dbUpdates = { ...updates } as any;
      
      // Map favorite_mentor_id back to favorite_guide_id for DB
      if ('favorite_mentor_id' in dbUpdates) {
        dbUpdates.favorite_guide_id = dbUpdates.favorite_mentor_id;
        delete dbUpdates.favorite_mentor_id;
      }
      
      // Map notification_preferences to individual DB columns
      if ('notification_preferences' in dbUpdates) {
        const prefs = dbUpdates.notification_preferences as NotificationPreferences;
        dbUpdates.notification_mentor_messages = prefs.mentor_messages;
        dbUpdates.notification_user_messages = prefs.user_messages;
        dbUpdates.notification_system = prefs.system;
        dbUpdates.notification_content = prefs.content;
        dbUpdates.notification_bookings = prefs.bookings;
        dbUpdates.notification_moon_phases = prefs.moon_phases;
        dbUpdates.notification_astro_alerts = prefs.astro_alerts;
        delete dbUpdates.notification_preferences;
      }
      
      // Map privacy_settings to individual DB columns
      if ('privacy_settings' in dbUpdates) {
        const priv = dbUpdates.privacy_settings as PrivacySettings;
        if (priv.show_email !== undefined) dbUpdates.privacy_show_email = priv.show_email;
        if (priv.show_birth_date !== undefined) dbUpdates.privacy_show_birth_date = priv.show_birth_date;
        if (priv.show_gender !== undefined) dbUpdates.privacy_show_gender = priv.show_gender;
        if (priv.show_join_date !== undefined) dbUpdates.privacy_show_join_date = priv.show_join_date;
        if (priv.show_zodiac !== undefined) dbUpdates.privacy_show_zodiac = priv.show_zodiac;
        if (priv.show_birth_place !== undefined) dbUpdates.privacy_show_birth_place = priv.show_birth_place;
        if (priv.show_bio !== undefined) dbUpdates.privacy_show_bio = priv.show_bio;
        delete dbUpdates.privacy_settings;
      }
      
      const { data, error } = await supabase
        .from('profiles')
        .update(dbUpdates)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      const mappedProfile = mapDbToProfile(data);
      setProfile(mappedProfile);
      return { data: mappedProfile, error: null };
    } catch (err) {
      console.error('Error updating profile:', err);
      return { data: null, error: err instanceof Error ? err.message : 'Failed to update profile' };
    }
  }, [user, profile]);

  const setFavoriteGuide = useCallback(async (guideId: string | null) => {
    return updateProfile({ favorite_mentor_id: guideId });
  }, [updateProfile]);

  // Backward compatibility alias
  const setFavoriteMentor = setFavoriteGuide;

  const setPreferredLanguage = useCallback(async (language: string) => {
    return updateProfile({ preferred_language: language });
  }, [updateProfile]);

  const setSoundEnabled = useCallback(async (enabled: boolean) => {
    return updateProfile({ sound_enabled: enabled });
  }, [updateProfile]);

  const setNotificationsEnabled = useCallback(async (enabled: boolean) => {
    return updateProfile({ notifications_enabled: enabled });
  }, [updateProfile]);

  const setNotificationPreferences = useCallback(async (preferences: Partial<NotificationPreferences>) => {
    if (!profile) return { error: 'No profile' };
    const updatedPrefs = { ...profile.notification_preferences, ...preferences };
    return updateProfile({ notification_preferences: updatedPrefs });
  }, [updateProfile, profile]);

  const setDisplayName = useCallback(async (name: string | null) => {
    // Sprawdź czy użytkownik może zmienić nazwę
    if (profile?.username_changed) {
      return { data: null, error: 'Nazwa użytkownika może być zmieniona tylko raz' };
    }
    
    // Przy zmianie nazwy ustaw username_changed na true
    return updateProfile({ 
      display_name: name, 
      username_changed: true 
    });
  }, [updateProfile, profile?.username_changed]);

  const checkUsernameAvailability = useCallback(async (username: string): Promise<boolean> => {
    if (!username.trim()) return false;
    
    const { data, error } = await supabase
      .rpc('check_username_available', {
        target_username: username.trim(),
        current_user_id: user?.id || ''
      });
    
    if (error) {
      console.error('Error checking username:', error);
      return false;
    }
    
    return data === true;
  }, [user?.id]);

  const setThemeId = useCallback(async (themeId: string) => {
    return updateProfile({ theme_id: themeId });
  }, [updateProfile]);

  const setAccentColor = useCallback(async (color: string | null) => {
    return updateProfile({ accent_color: color });
  }, [updateProfile]);

  const setFontSize = useCallback(async (size: FontSize) => {
    return updateProfile({ font_size: size });
  }, [updateProfile]);

  const setCustomTheme = useCallback(async (theme: CustomTheme | null) => {
    return updateProfile({ custom_theme: theme as any });
  }, [updateProfile]);

  const setAvatar = useCallback(async (avatarUrl: string | null, avatarType: AvatarType = 'initials') => {
    return updateProfile({ avatar_url: avatarUrl, avatar_type: avatarType });
  }, [updateProfile]);

  const setBirthDate = useCallback(async (date: Date) => {
    // Prevent changing birth_date if already changed once
    if (profile?.birth_date_changed) {
      return { data: null, error: 'Data urodzenia może być zmieniona tylko raz' };
    }
    return updateProfile({ birth_date: date.toISOString().split('T')[0] } as any);
  }, [updateProfile, profile?.birth_date_changed]);

  const setGender = useCallback(async (gender: Gender | null) => {
    return updateProfile({ gender });
  }, [updateProfile]);

  const setPrivacySettings = useCallback(async (settings: Partial<PrivacySettings>) => {
    if (!profile) return { error: 'No profile' };
    const updatedSettings = { ...profile.privacy_settings, ...settings };
    return updateProfile({ privacy_settings: updatedSettings });
  }, [updateProfile, profile]);

  const completeOnboarding = useCallback(async () => {
    return updateProfile({ onboarding_completed: true });
  }, [updateProfile]);

  const setMoonDisplayMode = useCallback(async (mode: MoonDisplayMode) => {
    return updateProfile({ moon_display_mode: mode });
  }, [updateProfile]);

  return {
    profile,
    loading,
    error,
    updateProfile,
    setFavoriteGuide,
    setFavoriteMentor, // backward compat
    setPreferredLanguage,
    setSoundEnabled,
    setNotificationsEnabled,
    setNotificationPreferences,
    setDisplayName,
    setThemeId,
    setAccentColor,
    setFontSize,
    setCustomTheme,
    setAvatar,
    checkUsernameAvailability,
    setBirthDate,
    setGender,
    setPrivacySettings,
    completeOnboarding,
    setMoonDisplayMode,
    refetch: fetchProfile
  };
}
