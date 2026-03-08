import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

export interface ContentBookmark {
  id: string;
  user_id: string;
  content_id: string;
  created_at: string;
}

export function useContentBookmarks() {
  const [bookmarks, setBookmarks] = useState<ContentBookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchBookmarks = useCallback(async () => {
    if (!user) {
      setBookmarks([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('content_bookmarks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookmarks(data || []);
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const addBookmark = async (contentId: string) => {
    if (!user) {
      toast({
        title: 'Błąd',
        description: 'Musisz być zalogowany',
        variant: 'destructive'
      });
      return false;
    }

    try {
      const { error } = await supabase
        .from('content_bookmarks')
        .insert([{ user_id: user.id, content_id: contentId }]);

      if (error) throw error;

      toast({
        title: 'Sukces',
        description: 'Dodano do ulubionych'
      });

      await fetchBookmarks();
      return true;
    } catch (error) {
      console.error('Error adding bookmark:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się dodać do ulubionych',
        variant: 'destructive'
      });
      return false;
    }
  };

  const removeBookmark = async (contentId: string) => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('content_bookmarks')
        .delete()
        .eq('user_id', user.id)
        .eq('content_id', contentId);

      if (error) throw error;

      toast({
        title: 'Sukces',
        description: 'Usunięto z ulubionych'
      });

      await fetchBookmarks();
      return true;
    } catch (error) {
      console.error('Error removing bookmark:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć z ulubionych',
        variant: 'destructive'
      });
      return false;
    }
  };

  const isBookmarked = useCallback((contentId: string) => {
    return bookmarks.some(b => b.content_id === contentId);
  }, [bookmarks]);

  const toggleBookmark = async (contentId: string) => {
    if (isBookmarked(contentId)) {
      return removeBookmark(contentId);
    } else {
      return addBookmark(contentId);
    }
  };

  return {
    bookmarks,
    isLoading,
    fetchBookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    toggleBookmark
  };
}
