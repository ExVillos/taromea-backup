import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Bell, Check, Trash2, CheckCheck, Sparkles, Award, Star, Mail, FileText, X, MessageCircleHeart, Calendar, CheckCircle, XCircle, CalendarCheck, Ban, UserCheck, Bug, Stars } from 'lucide-react';
import { useNotifications, UserNotification } from '@/hooks/useNotifications';
import { useProfile } from '@/hooks/useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { formatDistanceToNow } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { getLocalizedNotification } from '@/utils/notificationLocalizer';

interface NotificationsViewProps {
  onBack: () => void;
  onNavigateToMentorChat?: (mentorId?: string) => void;
  onNavigateToInbox?: (messageId?: string) => void;
  onNavigateToEducation?: (contentId?: string) => void;
  onNavigateToAdmin?: (subView?: string) => void;
  onNavigateToMentorDashboard?: (tab?: string) => void;
  onNavigateToUserProfile?: (userId: string) => void;
}

function NotificationsViewComponent({ onBack, onNavigateToMentorChat, onNavigateToInbox, onNavigateToEducation, onNavigateToAdmin, onNavigateToMentorDashboard, onNavigateToUserProfile }: NotificationsViewProps) {
  const { t, language } = useLanguage();
  const { profile } = useProfile();
  const { 
    notifications, 
    isLoading, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification, 
    clearAll 
  } = useNotifications({
    notificationsEnabled: profile?.notifications_enabled ?? true,
    soundEnabled: profile?.sound_enabled ?? true,
    notificationPreferences: profile?.notification_preferences,
  });

  const getNotificationIcon = (type: UserNotification['type']) => {
    switch (type) {
      case 'message':
      case 'new_message':
        return <Mail className="w-5 h-5" />;
      case 'mentor_reply':
        return <MessageCircleHeart className="w-5 h-5" />;
      case 'reading':
        return <Sparkles className="w-5 h-5" />;
      case 'content_published':
        return <FileText className="w-5 h-5" />;
      case 'content_approved':
        return <Check className="w-5 h-5" />;
      case 'content_rejected':
        return <X className="w-5 h-5" />;
      case 'badge_earned':
        return <Award className="w-5 h-5" />;
      case 'points_earned':
        return <Star className="w-5 h-5" />;
      case 'high_priority_report':
        return <AlertTriangle className="w-5 h-5" />;
      case 'booking_new':
        return <Calendar className="w-5 h-5" />;
      case 'booking_confirmed':
        return <CheckCircle className="w-5 h-5" />;
      case 'booking_cancelled':
        return <XCircle className="w-5 h-5" />;
      case 'booking_completed':
        return <CalendarCheck className="w-5 h-5" />;
      case 'user_blocked':
        return <Ban className="w-5 h-5" />;
      case 'block_expired':
        return <UserCheck className="w-5 h-5" />;
      case 'bug_report':
      case 'bug_report_submitted':
      case 'bug_report_resolved':
      case 'bug_report_status':
        return <Bug className="w-5 h-5" />;
      case 'astro_alert':
        return <Stars className="w-5 h-5" />;
      case 'system':
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColors = (type: UserNotification['type']) => {
    switch (type) {
      case 'message':
      case 'new_message':
        return 'bg-blue-500/20 text-blue-400';
      case 'mentor_reply':
        return 'bg-purple-500/20 text-purple-400';
      case 'reading':
        return 'bg-gold/20 text-gold';
      case 'content_published':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'content_approved':
        return 'bg-green-500/20 text-green-400';
      case 'content_rejected':
        return 'bg-destructive/20 text-destructive';
      case 'badge_earned':
        return 'bg-mystic/20 text-mystic';
      case 'points_earned':
        return 'bg-amber-500/20 text-amber-400';
      case 'high_priority_report':
        return 'bg-destructive/20 text-destructive';
      case 'booking_new':
        return 'bg-blue-500/20 text-blue-400';
      case 'booking_confirmed':
        return 'bg-green-500/20 text-green-400';
      case 'booking_cancelled':
        return 'bg-destructive/20 text-destructive';
      case 'booking_completed':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'user_blocked':
        return 'bg-destructive/20 text-destructive';
      case 'block_expired':
        return 'bg-green-500/20 text-green-400';
      case 'bug_report':
      case 'bug_report_submitted':
        return 'bg-orange-500/20 text-orange-400';
      case 'bug_report_resolved':
        return 'bg-green-500/20 text-green-400';
      case 'bug_report_status':
        return 'bg-blue-500/20 text-blue-400';
      case 'astro_alert':
        return 'bg-purple-500/20 text-purple-400';
      case 'system':
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getDateLocale = () => {
    switch (language) {
      case 'pl': return pl;
      case 'de': return de;
      case 'nl': return nl;
      case 'ru': return ru;
      case 'uk': return uk;
      case 'pt': return pt;
      case 'it': return it;
      case 'es': return es;
      case 'fr': return fr;
      case 'sv': return sv;
      case 'no': return nb;
      default: return enUS;
    }
  };

  const formatTimestamp = (dateString: string) => {
    return formatDistanceToNow(new Date(dateString), {
      addSuffix: true,
      locale: getDateLocale(),
    });
  };

  const handleNotificationClick = async (notification: UserNotification) => {
    if (!notification.is_read) {
      await markAsRead(notification.id);
    }
    
    // Navigate based on notification type
    if ((notification.type === 'message' || notification.type === 'mentor_reply') && onNavigateToMentorChat) {
      const mentorId = notification.metadata?.mentor_id as string | undefined;
      onNavigateToMentorChat(mentorId);
    } else if (notification.type === 'new_message' && onNavigateToInbox) {
      const messageId = notification.metadata?.message_id as string | undefined;
      onNavigateToInbox(messageId);
    } else if (notification.type === 'content_published' && onNavigateToEducation) {
      const contentId = notification.metadata?.content_id as string | undefined;
      onNavigateToEducation(contentId);
    } else if (notification.type === 'high_priority_report' && onNavigateToAdmin) {
      onNavigateToAdmin('messageReports');
    } else if ((notification.type === 'booking_new' || notification.type === 'booking_confirmed' || notification.type === 'booking_cancelled' || notification.type === 'booking_completed') && onNavigateToMentorDashboard) {
      onNavigateToMentorDashboard('bookings');
    } else if (notification.type === 'user_blocked' && onNavigateToUserProfile) {
      const blockerId = notification.metadata?.blocker_id as string | undefined;
      if (blockerId) onNavigateToUserProfile(blockerId);
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  // Get content preview data from metadata
  const getContentPreview = (notification: UserNotification) => {
    if (notification.type !== 'content_published') return null;
    const metadata = notification.metadata as { thumbnail?: string; excerpt?: string } | null;
    return metadata ? { thumbnail: metadata.thumbnail, excerpt: metadata.excerpt } : null;
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('notifications.title')} subtitle={t('notifications.subtitle')} onBack={onBack} />

      {/* Actions */}
      {notifications.length > 0 && (
        <div className="px-4 mb-4 flex gap-2">
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="flex-1 gap-2"
            >
              <CheckCheck className="w-4 h-4" />
              {t('notifications.markAllRead')}
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={clearAll}
            className="flex-1 gap-2 text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
            {t('notifications.clearAll')}
          </Button>
        </div>
      )}

      {/* Notifications list */}
      <div className="px-4 space-y-2">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : notifications.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="font-display text-foreground">{t('notifications.empty')}</p>
            <p className="text-sm text-muted-foreground">{t('notifications.emptyDesc')}</p>
          </motion.div>
        ) : (
          notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`relative p-4 rounded-xl border transition-all duration-200 cursor-pointer group
                ${notification.is_read 
                  ? 'bg-card/50 border-border/50' 
                  : 'bg-card border-gold/20 shadow-lg shadow-gold/5'
                }
              `}
              onClick={() => handleNotificationClick(notification)}
            >
              {/* Content preview thumbnail for content_published */}
              {(() => {
                const preview = getContentPreview(notification);
                if (preview?.thumbnail) {
                  return (
                    <div className="mb-3">
                      <img 
                        src={preview.thumbnail} 
                        alt="" 
                        className="w-full h-32 object-cover rounded-lg"
                        loading="lazy"
                      />
                    </div>
                  );
                }
                return null;
              })()}
              
              <div className="flex gap-3">
                {/* Icon */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColors(notification.type)}`}>
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {(() => {
                    const localized = getLocalizedNotification(notification, t);
                    return (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <p className={`font-medium truncate ${notification.is_read ? 'text-foreground/80' : 'text-foreground'}`}>
                            {localized.title}
                          </p>
                          {!notification.is_read && (
                            <span className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gold" />
                          )}
                        </div>
                        {localized.description && (
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">
                            {localized.description}
                          </p>
                        )}
                      </>
                    );
                  })()}
                  {/* Show excerpt for content_published */}
                  {(() => {
                    const preview = getContentPreview(notification);
                    if (preview?.excerpt) {
                      return (
                        <p className="text-sm text-muted-foreground/80 mt-1.5 line-clamp-3 italic border-l-2 border-gold/30 pl-2">
                          {preview.excerpt}
                        </p>
                      );
                    }
                    return null;
                  })()}
                  <p className="text-xs text-muted-foreground/70 mt-1">
                    {formatTimestamp(notification.created_at)}
                  </p>
                </div>

                {/* Delete button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notification.id);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export const NotificationsView = memo(NotificationsViewComponent);
