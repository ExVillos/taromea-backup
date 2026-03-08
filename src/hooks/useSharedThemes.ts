import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { Theme } from '@/contexts/ThemeContext';

export interface SharedTheme {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  colors: Theme['colors'];
  is_light: boolean;
  is_public: boolean;
  likes_count: number;
  created_at: string;
  updated_at: string;
}

export interface CreateSharedThemeData {
  name: string;
  description?: string;
  colors: Theme['colors'];
  is_light: boolean;
  is_public?: boolean;
}

// Helper to cast supabase client for new tables not yet in types
const getSharedThemesTable = () => {
  return (supabase as any).from('shared_themes');
};

const getThemeLikesTable = () => {
  return (supabase as any).from('theme_likes');
};

export function useSharedThemes() {
  const { user } = useAuth();
  const [themes, setThemes] = useState<SharedTheme[]>([]);
  const [userThemes, setUserThemes] = useState<SharedTheme[]>([]);
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPublicThemes = useCallback(async (sortBy: 'popular' | 'recent' = 'popular') => {
    try {
      setLoading(true);
      setError(null);

      let query = getSharedThemesTable()
        .select('*')
        .eq('is_public', true);

      if (sortBy === 'popular') {
        query = query.order('likes_count', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error: fetchError } = await query.limit(50);

      if (fetchError) throw fetchError;
      
      setThemes((data || []).map((t: any) => ({
        ...t,
        colors: t.colors as Theme['colors']
      })));
    } catch (err) {
      console.error('Error fetching public themes:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch themes');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUserThemes = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error: fetchError } = await getSharedThemesTable()
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      
      setUserThemes((data || []).map((t: any) => ({
        ...t,
        colors: t.colors as Theme['colors']
      })));
    } catch (err) {
      console.error('Error fetching user themes:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const fetchUserLikes = useCallback(async () => {
    if (!user) return;

    try {
      const { data, error: fetchError } = await getThemeLikesTable()
        .select('theme_id')
        .eq('user_id', user.id);

      if (fetchError) throw fetchError;
      
      setUserLikes(new Set((data || []).map((l: any) => l.theme_id)));
    } catch (err) {
      console.error('Error fetching user likes:', err);
    }
  }, [user]);

  const createTheme = useCallback(async (themeData: CreateSharedThemeData) => {
    if (!user) return { data: null, error: 'Not authenticated' };

    try {
      const { data, error: createError } = await getSharedThemesTable()
        .insert({
          user_id: user.id,
          name: themeData.name,
          description: themeData.description || null,
          colors: themeData.colors,
          is_light: themeData.is_light,
          is_public: themeData.is_public ?? false
        })
        .select()
        .single();

      if (createError) throw createError;
      
      await fetchUserThemes();
      return { data: { ...data, colors: data.colors as Theme['colors'] }, error: null };
    } catch (err) {
      console.error('Error creating theme:', err);
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create theme' };
    }
  }, [user, fetchUserThemes]);

  const updateTheme = useCallback(async (themeId: string, updates: Partial<CreateSharedThemeData>) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const { error: updateError } = await getSharedThemesTable()
        .update(updates)
        .eq('id', themeId)
        .eq('user_id', user.id);

      if (updateError) throw updateError;
      
      await fetchUserThemes();
      return { error: null };
    } catch (err) {
      console.error('Error updating theme:', err);
      return { error: err instanceof Error ? err.message : 'Failed to update theme' };
    }
  }, [user, fetchUserThemes]);

  const deleteTheme = useCallback(async (themeId: string) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      const { error: deleteError } = await getSharedThemesTable()
        .delete()
        .eq('id', themeId)
        .eq('user_id', user.id);

      if (deleteError) throw deleteError;
      
      await fetchUserThemes();
      return { error: null };
    } catch (err) {
      console.error('Error deleting theme:', err);
      return { error: err instanceof Error ? err.message : 'Failed to delete theme' };
    }
  }, [user, fetchUserThemes]);

  const likeTheme = useCallback(async (themeId: string) => {
    if (!user) return { error: 'Not authenticated' };

    try {
      if (userLikes.has(themeId)) {
        // Unlike
        const { error: unlikeError } = await getThemeLikesTable()
          .delete()
          .eq('theme_id', themeId)
          .eq('user_id', user.id);

        if (unlikeError) throw unlikeError;
        
        setUserLikes(prev => {
          const newSet = new Set(prev);
          newSet.delete(themeId);
          return newSet;
        });
        
        // Update local theme count
        setThemes(prev => prev.map(t => 
          t.id === themeId ? { ...t, likes_count: Math.max(0, t.likes_count - 1) } : t
        ));
      } else {
        // Like
        const { error: likeError } = await getThemeLikesTable()
          .insert({ theme_id: themeId, user_id: user.id });

        if (likeError) throw likeError;
        
        setUserLikes(prev => new Set([...prev, themeId]));
        
        // Update local theme count
        setThemes(prev => prev.map(t => 
          t.id === themeId ? { ...t, likes_count: t.likes_count + 1 } : t
        ));
      }
      
      return { error: null };
    } catch (err) {
      console.error('Error toggling like:', err);
      return { error: err instanceof Error ? err.message : 'Failed to toggle like' };
    }
  }, [user, userLikes]);

  const hasLiked = useCallback((themeId: string) => {
    return userLikes.has(themeId);
  }, [userLikes]);

  return {
    themes,
    userThemes,
    loading,
    error,
    fetchPublicThemes,
    fetchUserThemes,
    fetchUserLikes,
    createTheme,
    updateTheme,
    deleteTheme,
    likeTheme,
    hasLiked
  };
}
