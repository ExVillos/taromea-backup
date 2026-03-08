import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface AuthorFollow {
  id: string;
  user_id: string;
  author_id: string;
  created_at: string;
}

interface AuthorNotification {
  id: string;
  user_id: string;
  author_id: string;
  content_id: string;
  is_read: boolean;
  created_at: string;
  content?: {
    title: Record<string, string>;
    content_type: string;
    slug: string;
  };
  author?: {
    display_name: string | null;
  };
}

// Helper to query new tables that aren't in types yet
const queryTable = (tableName: string) => {
  return (supabase as any).from(tableName);
};

export function useAuthorFollows() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [follows, setFollows] = useState<AuthorFollow[]>([]);
  const [notifications, setNotifications] = useState<AuthorNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const fetchFollows = useCallback(async () => {
    if (!user) return;
    
    try {
      const { data, error } = await queryTable('author_follows')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;
      setFollows((data || []) as AuthorFollow[]);
    } catch (error) {
      console.error('Error fetching follows:', error);
    }
  }, [user]);

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    
    try {
      const { data, error } = await queryTable('author_notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      const rawData = (data || []) as AuthorNotification[];

      // Fetch content and author details for each notification
      if (rawData.length > 0) {
        const contentIds = [...new Set(rawData.map(n => n.content_id))];
        const authorIds = [...new Set(rawData.map(n => n.author_id))];

        const [contentResult, profilesResult] = await Promise.all([
          supabase
            .from('cms_content')
            .select('id, title, content_type, slug')
            .in('id', contentIds),
          supabase
            .from('user_public_profiles')
            .select('user_id, display_name')
            .in('user_id', authorIds)
        ]);

        const contentMap = new Map(
          (contentResult.data || []).map(c => [c.id, {
            title: typeof c.title === 'string' ? JSON.parse(c.title) : c.title,
            content_type: c.content_type,
            slug: c.slug
          }])
        );

        const authorMap = new Map(
          (profilesResult.data || []).map(p => [p.user_id, { display_name: p.display_name }])
        );

        const enrichedNotifications = rawData.map(n => ({
          ...n,
          content: contentMap.get(n.content_id),
          author: authorMap.get(n.author_id)
        }));

        setNotifications(enrichedNotifications);
        setUnreadCount(enrichedNotifications.filter(n => !n.is_read).length);
      } else {
        setNotifications([]);
        setUnreadCount(0);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  }, [user]);

  useEffect(() => {
    fetchFollows();
    fetchNotifications();
  }, [fetchFollows, fetchNotifications]);

  const isFollowing = useCallback((authorId: string) => {
    return follows.some(f => f.author_id === authorId);
  }, [follows]);

  const followAuthor = async (authorId: string) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { error } = await queryTable('author_follows')
        .insert({ user_id: user.id, author_id: authorId });

      if (error) throw error;

      await fetchFollows();
      toast({
        title: 'Obserwujesz autora',
        description: 'Otrzymasz powiadomienia o nowych publikacjach'
      });
    } catch (error: any) {
      console.error('Error following author:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaobserwować autora',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const unfollowAuthor = async (authorId: string) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { error } = await queryTable('author_follows')
        .delete()
        .eq('user_id', user.id)
        .eq('author_id', authorId);

      if (error) throw error;

      await fetchFollows();
      toast({
        title: 'Przestałeś obserwować autora',
        description: 'Nie będziesz już otrzymywać powiadomień'
      });
    } catch (error: any) {
      console.error('Error unfollowing author:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się przestać obserwować autora',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFollow = async (authorId: string) => {
    if (isFollowing(authorId)) {
      await unfollowAuthor(authorId);
    } else {
      await followAuthor(authorId);
    }
  };

  const markAsRead = async (notificationId: string) => {
    if (!user) return;
    
    try {
      const { error } = await queryTable('author_notifications')
        .update({ is_read: true })
        .eq('id', notificationId);

      if (error) throw error;

      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;
    
    try {
      const { error } = await queryTable('author_notifications')
        .update({ is_read: true })
        .eq('user_id', user.id)
        .eq('is_read', false);

      if (error) throw error;

      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    if (!user) return;
    
    try {
      const notification = notifications.find(n => n.id === notificationId);
      
      const { error } = await queryTable('author_notifications')
        .delete()
        .eq('id', notificationId);

      if (error) throw error;

      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      if (notification && !notification.is_read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  return {
    follows,
    notifications,
    unreadCount,
    isLoading,
    isFollowing,
    followAuthor,
    unfollowAuthor,
    toggleFollow,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    fetchNotifications
  };
}
