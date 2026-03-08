import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export type AdminNotificationType = 
  | 'role_assigned' | 'user_deleted' | 'points_added' | 'premium_granted'
  | 'message_report' | 'bug_report_new' | 'user_blocked_admin'
  | 'community_spread_new' | 'system_admin';

export interface AdminNotification {
  id: string;
  admin_id: string;
  type: AdminNotificationType;
  title: string;
  description: string | null;
  metadata: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export function useAdminNotifications() {
  const { user } = useAuth();
  const isInitialLoadRef = useRef(true);
  
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  const fetchNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await (supabase
        .from('admin_notifications' as any)
        .select('*')
        .eq('admin_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50) as any);

      if (error) throw error;
      
      const notifs = ((data || []) as any[]).map(item => ({
        id: item.id,
        admin_id: item.admin_id,
        type: item.type as AdminNotificationType,
        title: item.title,
        description: item.description,
        metadata: (item.metadata || {}) as Record<string, unknown>,
        is_read: item.is_read,
        created_at: item.created_at
      }));
      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.is_read).length);
    } catch (error) {
      console.error('Error fetching admin notifications:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchNotifications().then(() => {
      setTimeout(() => { isInitialLoadRef.current = false; }, 1000);
    });
  }, [fetchNotifications]);

  // Realtime subscription
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('admin_notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'admin_notifications',
          filter: `admin_id=eq.${user.id}`
        },
        (payload) => {
          const raw = payload.new as any;
          const newNotif: AdminNotification = {
            id: raw.id,
            admin_id: raw.admin_id,
            type: raw.type as AdminNotificationType,
            title: raw.title,
            description: raw.description,
            metadata: (raw.metadata || {}) as Record<string, unknown>,
            is_read: raw.is_read,
            created_at: raw.created_at
          };
          setNotifications(prev => [newNotif, ...prev]);
          setUnreadCount(prev => prev + 1);
          
          if (!isInitialLoadRef.current) {
            setHasNewNotification(true);
            setTimeout(() => setHasNewNotification(false), 3000);
          }
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const markAsRead = async (notificationId: string) => {
    if (!user) return;
    try {
      await (supabase.from('admin_notifications' as any)
        .update({ is_read: true })
        .eq('id', notificationId)
        .eq('admin_id', user.id) as any);
      setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking admin notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;
    try {
      await (supabase.from('admin_notifications' as any)
        .update({ is_read: true })
        .eq('admin_id', user.id)
        .eq('is_read', false) as any);
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all admin notifications as read:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    if (!user) return;
    try {
      await (supabase.from('admin_notifications' as any)
        .delete()
        .eq('id', notificationId)
        .eq('admin_id', user.id) as any);
      const notif = notifications.find(n => n.id === notificationId);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      if (notif && !notif.is_read) setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error deleting admin notification:', error);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    hasNewNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
}
