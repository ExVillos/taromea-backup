import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { toast } from 'sonner';
import { AlertTriangle, Bell, FileText, MessageCircle, Users } from 'lucide-react';
import React from 'react';
import { NotificationPreferences } from '@/hooks/useProfile';

export type NotificationType = 'message' | 'new_message' | 'reading' | 'system' | 'mentor_reply' | 'content_approved' | 'content_rejected' | 'badge_earned' | 'points_earned' | 'content_published' | 'high_priority_report' | 'booking_new' | 'booking_confirmed' | 'booking_cancelled' | 'booking_completed' | 'user_blocked' | 'block_expired' | 'bug_report' | 'bug_report_submitted' | 'bug_report_resolved' | 'bug_report_status' | 'astro_alert';

export interface UserNotification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  description: string | null;
  metadata: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

// Helper to get icon for toast
const getToastIcon = (type: NotificationType) => {
  switch (type) {
    case 'message':
    case 'new_message':
      return React.createElement(MessageCircle, { className: 'w-4 h-4' });
    case 'mentor_reply':
      return React.createElement(Users, { className: 'w-4 h-4' });
    case 'content_published':
      return React.createElement(FileText, { className: 'w-4 h-4' });
    case 'high_priority_report':
      return React.createElement(AlertTriangle, { className: 'w-4 h-4 text-destructive' });
    default:
      return React.createElement(Bell, { className: 'w-4 h-4' });
  }
};

// Helper to check if notification type is enabled based on preferences
const isNotificationTypeEnabled = (
  type: NotificationType, 
  preferences?: NotificationPreferences
): boolean => {
  if (!preferences) return true; // Default to enabled if no preferences
  
  switch (type) {
    case 'mentor_reply':
      return preferences.mentor_messages;
    case 'message':
    case 'new_message':
      return preferences.user_messages;
    case 'user_blocked':
    case 'block_expired':
    case 'high_priority_report':
    case 'bug_report':
    case 'bug_report_submitted':
    case 'bug_report_resolved':
    case 'bug_report_status':
      return preferences.system;
    case 'content_approved':
    case 'content_rejected':
    case 'content_published':
    case 'badge_earned':
    case 'points_earned':
      return preferences.content;
    case 'booking_new':
    case 'booking_confirmed':
    case 'booking_cancelled':
    case 'booking_completed':
      return preferences.bookings;
    case 'astro_alert':
      return preferences.astro_alerts;
    default:
      return true;
  }
};

export interface UseNotificationsOptions {
  notificationsEnabled?: boolean;
  soundEnabled?: boolean;
  notificationPreferences?: NotificationPreferences;
}

export function useNotifications(options: UseNotificationsOptions = {}) {
  const { notificationsEnabled = true, soundEnabled = true, notificationPreferences } = options;
  const { user } = useAuth();
  const { playNotification } = useSoundEffects();
  const isInitialLoadRef = useRef(true);
  
  const [notifications, setNotifications] = useState<UserNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  const fetchNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await (supabase
        .from('user_notifications' as any)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50) as any);

      if (error) throw error;
      
      const notifs = ((data || []) as any[]).map(item => ({
        id: item.id,
        user_id: item.user_id,
        type: item.type as NotificationType,
        title: item.title,
        description: item.description,
        metadata: (item.metadata || {}) as Record<string, unknown>,
        is_read: item.is_read,
        created_at: item.created_at
      })) as UserNotification[];
      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.is_read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchNotifications().then(() => {
      // Mark initial load complete after first fetch
      setTimeout(() => {
        isInitialLoadRef.current = false;
      }, 1000);
    });
  }, [fetchNotifications]);

  // Subscribe to realtime notifications
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('user_notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_notifications',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          const raw = payload.new as any;
          const newNotif: UserNotification = {
            id: raw.id,
            user_id: raw.user_id,
            type: raw.type as NotificationType,
            title: raw.title,
            description: raw.description,
            metadata: (raw.metadata || {}) as Record<string, unknown>,
            is_read: raw.is_read,
            created_at: raw.created_at
          };
          setNotifications(prev => [newNotif, ...prev]);
          setUnreadCount(prev => prev + 1);
          
          // Play notification sound and show toast for real-time notifications (not initial load)
          if (!isInitialLoadRef.current) {
            // Check if this notification type is enabled
            const typeEnabled = isNotificationTypeEnabled(newNotif.type, notificationPreferences);
            
            // Trigger pulse animation always (badge indicator)
            setHasNewNotification(true);
            setTimeout(() => setHasNewNotification(false), 3000);
            
            // Only show toast and play sound if notifications are enabled AND this type is enabled
            if (notificationsEnabled && typeEnabled) {
              // Play sound only if sound is also enabled
              if (soundEnabled) {
                playNotification();
              }
              
              // Show toast notification
              toast(newNotif.title, {
                description: newNotif.description || undefined,
                icon: getToastIcon(newNotif.type),
                duration: 5000,
              });
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, playNotification]);

  const markAsRead = async (notificationId: string) => {
    if (!user) return;

    try {
      const { error } = await (supabase
        .from('user_notifications' as any)
        .update({ is_read: true })
        .eq('id', notificationId)
        .eq('user_id', user.id) as any);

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
      const { error } = await (supabase
        .from('user_notifications' as any)
        .update({ is_read: true })
        .eq('user_id', user.id)
        .eq('is_read', false) as any);

      if (error) throw error;
      
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    if (!user) return;

    try {
      const { error } = await (supabase
        .from('user_notifications' as any)
        .delete()
        .eq('id', notificationId)
        .eq('user_id', user.id) as any);

      if (error) throw error;
      
      const notif = notifications.find(n => n.id === notificationId);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      if (notif && !notif.is_read) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  const clearAll = async () => {
    if (!user) return;

    try {
      const { error } = await (supabase
        .from('user_notifications' as any)
        .delete()
        .eq('user_id', user.id) as any);

      if (error) throw error;
      
      setNotifications([]);
      setUnreadCount(0);
    } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  };

  return {
    notifications,
    unreadCount,
    isLoading,
    loading: isLoading,
    hasNewNotification,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll
  };
}

// Notification content translations for createModerationNotification
const moderationNotificationTranslations: Record<string, { approvedTitle: string; approvedDesc: string; rejectedTitle: string; rejectedDesc: string }> = {
  pl: { approvedTitle: 'Treść zatwierdzona', approvedDesc: 'Twoja treść została zatwierdzona i jest teraz widoczna dla wszystkich użytkowników.', rejectedTitle: 'Treść odrzucona', rejectedDesc: 'Twoja treść została odrzucona przez moderatora.' },
  en: { approvedTitle: 'Content approved', approvedDesc: 'Your content has been approved and is now visible to all users.', rejectedTitle: 'Content rejected', rejectedDesc: 'Your content has been rejected by a moderator.' },
  de: { approvedTitle: 'Inhalt genehmigt', approvedDesc: 'Dein Inhalt wurde genehmigt und ist jetzt für alle Benutzer sichtbar.', rejectedTitle: 'Inhalt abgelehnt', rejectedDesc: 'Dein Inhalt wurde von einem Moderator abgelehnt.' },
  nl: { approvedTitle: 'Inhoud goedgekeurd', approvedDesc: 'Je inhoud is goedgekeurd en is nu zichtbaar voor alle gebruikers.', rejectedTitle: 'Inhoud afgewezen', rejectedDesc: 'Je inhoud is afgewezen door een moderator.' },
  ru: { approvedTitle: 'Контент одобрен', approvedDesc: 'Ваш контент был одобрен и теперь виден всем пользователям.', rejectedTitle: 'Контент отклонён', rejectedDesc: 'Ваш контент был отклонён модератором.' },
  uk: { approvedTitle: 'Контент схвалено', approvedDesc: 'Ваш контент було схвалено і тепер він видимий для всіх користувачів.', rejectedTitle: 'Контент відхилено', rejectedDesc: 'Ваш контент було відхилено модератором.' },
  pt: { approvedTitle: 'Conteúdo aprovado', approvedDesc: 'Seu conteúdo foi aprovado e agora está visível para todos os usuários.', rejectedTitle: 'Conteúdo rejeitado', rejectedDesc: 'Seu conteúdo foi rejeitado por um moderador.' },
  it: { approvedTitle: 'Contenuto approvato', approvedDesc: 'Il tuo contenuto è stato approvato ed è ora visibile a tutti gli utenti.', rejectedTitle: 'Contenuto rifiutato', rejectedDesc: 'Il tuo contenuto è stato rifiutato da un moderatore.' },
  es: { approvedTitle: 'Contenido aprobado', approvedDesc: 'Tu contenido ha sido aprobado y ahora es visible para todos los usuarios.', rejectedTitle: 'Contenido rechazado', rejectedDesc: 'Tu contenido ha sido rechazado por un moderador.' },
  fr: { approvedTitle: 'Contenu approuvé', approvedDesc: 'Votre contenu a été approuvé et est maintenant visible par tous les utilisateurs.', rejectedTitle: 'Contenu rejeté', rejectedDesc: 'Votre contenu a été rejeté par un modérateur.' },
  sv: { approvedTitle: 'Innehåll godkänt', approvedDesc: 'Ditt innehåll har godkänts och är nu synligt för alla användare.', rejectedTitle: 'Innehåll avvisat', rejectedDesc: 'Ditt innehåll har avvisats av en moderator.' },
  no: { approvedTitle: 'Innhold godkjent', approvedDesc: 'Innholdet ditt er godkjent og er nå synlig for alle brukere.', rejectedTitle: 'Innhold avvist', rejectedDesc: 'Innholdet ditt ble avvist av en moderator.' },
};

// Helper function to create content moderation notifications
export async function createModerationNotification(
  userId: string,
  contentId: string,
  contentTitle: string,
  approved: boolean,
  rejectReason?: string,
  language: string = 'pl'
) {
  try {
    const t = moderationNotificationTranslations[language] || moderationNotificationTranslations.en;
    await (supabase.from('user_notifications' as any).insert({
      user_id: userId,
      type: approved ? 'content_approved' : 'content_rejected',
      title: approved 
        ? `${t.approvedTitle}: "${contentTitle}"`
        : `${t.rejectedTitle}: "${contentTitle}"`,
      description: approved
        ? t.approvedDesc
        : rejectReason || t.rejectedDesc,
      metadata: { content_id: contentId }
    }) as any);
  } catch (error) {
    console.error('Error creating moderation notification:', error);
  }
}
