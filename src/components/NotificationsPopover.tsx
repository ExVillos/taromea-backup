import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Trash2, Star, Loader2, ChevronRight, FileText, X, Award, Mail, MessageCircleHeart, Sparkles, AlertTriangle, Calendar, CheckCircle, XCircle, CalendarCheck, Ban, UserCheck, Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { useNotifications, UserNotification } from '@/hooks/useNotifications';
import { useProfile } from '@/hooks/useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { getLocalizedNotification } from '@/utils/notificationLocalizer';

interface NotificationsPopoverProps {
  onNavigateToMentorChat?: (mentorId?: string) => void;
  onOpenFullView?: () => void;
  onNavigateToEducation?: (contentId?: string) => void;
  onNavigateToInbox?: (messageId?: string) => void;
  onNavigateToAdmin?: (subView?: string) => void;
  onNavigateToMentorDashboard?: (tab?: string) => void;
  onNavigateToUserProfile?: (userId: string) => void;
}

const getNotificationIcon = (type: UserNotification['type']) => {
  switch (type) {
    case 'message':
    case 'new_message':
      return <Mail className="w-4 h-4" />;
    case 'mentor_reply':
      return <MessageCircleHeart className="w-4 h-4" />;
    case 'reading':
      return <Sparkles className="w-4 h-4" />;
    case 'content_published':
      return <FileText className="w-4 h-4" />;
    case 'content_approved':
      return <Check className="w-4 h-4" />;
    case 'content_rejected':
      return <X className="w-4 h-4" />;
    case 'badge_earned':
      return <Award className="w-4 h-4" />;
    case 'points_earned':
      return <Star className="w-4 h-4" />;
    case 'high_priority_report':
      return <AlertTriangle className="w-4 h-4" />;
    case 'booking_new':
      return <Calendar className="w-4 h-4" />;
    case 'booking_confirmed':
      return <CheckCircle className="w-4 h-4" />;
    case 'booking_cancelled':
      return <XCircle className="w-4 h-4" />;
    case 'booking_completed':
      return <CalendarCheck className="w-4 h-4" />;
    case 'user_blocked':
      return <Ban className="w-4 h-4" />;
    case 'block_expired':
      return <UserCheck className="w-4 h-4" />;
    case 'bug_report':
    case 'bug_report_submitted':
    case 'bug_report_resolved':
    case 'bug_report_status':
      return <Bug className="w-4 h-4" />;
    case 'system':
    default:
      return <Bell className="w-4 h-4" />;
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
    case 'system':
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export function NotificationsPopover({ onNavigateToMentorChat, onOpenFullView, onNavigateToEducation, onNavigateToInbox, onNavigateToAdmin, onNavigateToMentorDashboard, onNavigateToUserProfile }: NotificationsPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { profile } = useProfile();
  const { t } = useLanguage();
  const {
    notifications,
    loading,
    unreadCount,
    hasNewNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications({
    notificationsEnabled: profile?.notifications_enabled ?? true,
    soundEnabled: profile?.sound_enabled ?? true,
    notificationPreferences: profile?.notification_preferences,
  });

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return t('notifications.timeNow');
    if (minutes < 60) return `${minutes} ${t('notifications.timeMinutesAgo')}`;
    if (hours < 24) return `${hours} ${t('notifications.timeHoursAgo')}`;
    if (days === 1) return t('notifications.timeYesterday');
    return `${days} ${t('notifications.timeDaysAgo')}`;
  };

  const handleNotificationClick = (notification: UserNotification) => {
    markAsRead(notification.id);
    
    // Navigate based on notification type
    switch (notification.type) {
      case 'mentor_reply':
      case 'message':
        if (onNavigateToMentorChat) {
          setIsOpen(false);
          const mentorId = notification.metadata?.mentor_id as string | undefined;
          onNavigateToMentorChat(mentorId);
        }
        break;
      case 'content_published':
      case 'content_approved':
      case 'content_rejected':
        if (onNavigateToEducation) {
          setIsOpen(false);
          const contentId = notification.metadata?.content_id as string | undefined;
          onNavigateToEducation(contentId);
        }
        break;
      case 'new_message':
        if (onNavigateToInbox) {
          setIsOpen(false);
          const messageId = notification.metadata?.message_id as string | undefined;
          onNavigateToInbox(messageId);
        }
        break;
      case 'high_priority_report':
        if (onNavigateToAdmin) {
          setIsOpen(false);
          onNavigateToAdmin('messageReports');
        }
        break;
      case 'booking_new':
      case 'booking_confirmed':
      case 'booking_cancelled':
      case 'booking_completed':
        if (onNavigateToMentorDashboard) {
          setIsOpen(false);
          onNavigateToMentorDashboard('bookings');
        }
        break;
      case 'user_blocked':
        if (onNavigateToUserProfile) {
          setIsOpen(false);
          const blockerId = notification.metadata?.blocker_id as string | undefined;
          if (blockerId) onNavigateToUserProfile(blockerId);
        }
        break;
    }
  };

  const isClickable = (type: UserNotification['type']) => {
    switch (type) {
      case 'mentor_reply':
      case 'message':
        return !!onNavigateToMentorChat;
      case 'content_published':
      case 'content_approved':
      case 'content_rejected':
        return !!onNavigateToEducation;
      case 'new_message':
        return !!onNavigateToInbox;
      case 'high_priority_report':
        return !!onNavigateToAdmin;
      case 'booking_new':
      case 'booking_confirmed':
      case 'booking_cancelled':
      case 'booking_completed':
        return !!onNavigateToMentorDashboard;
      case 'user_blocked':
        return !!onNavigateToUserProfile;
      default:
        return false;
    }
  };

  // Get content preview data from metadata
  const getContentPreview = (notification: UserNotification) => {
    if (notification.type !== 'content_published') return null;
    const metadata = notification.metadata as { thumbnail?: string; excerpt?: string } | null;
    return metadata ? { thumbnail: metadata.thumbnail, excerpt: metadata.excerpt } : null;
  };

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="relative p-2 rounded-xl bg-card/60 backdrop-blur-xl border border-gold/10 text-muted-foreground hover:text-gold transition-colors duration-200"
        aria-label={t('notifications.title')}
        onClick={() => setIsOpen(!isOpen)}
      >
        <motion.div
          animate={hasNewNotification ? {
            rotate: [0, -15, 15, -15, 15, 0],
          } : {}}
          transition={{ duration: 0.5 }}
        >
          <Bell className="w-5 h-5" />
        </motion.div>
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              boxShadow: hasNewNotification 
                ? ['0 0 0 0 rgba(168, 85, 247, 0.4)', '0 0 0 8px rgba(168, 85, 247, 0)', '0 0 0 0 rgba(168, 85, 247, 0.4)']
                : 'none'
            }}
            transition={{ 
              scale: { type: 'spring', stiffness: 500, damping: 20 },
              boxShadow: { duration: 1.5, repeat: hasNewNotification ? Infinity : 0 }
            }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-mystic text-white text-xs font-bold rounded-full flex items-center justify-center"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            {/* Panel anchored to bell button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 top-full right-0 mt-2 w-80 rounded-md border bg-card border-gold/20 shadow-xl"
            >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-display text-foreground">{t('notifications.title')}</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs text-muted-foreground hover:text-gold"
            >
              <Check className="w-3 h-3 mr-1" />
              {t('notifications.markAll')}
            </Button>
          )}
        </div>

        {/* Notifications list */}
        <div className="max-h-[320px] overflow-y-auto scrollbar-thin scrollbar-thumb-gold/20 scrollbar-track-transparent">
          {loading ? (
            <div className="p-8 text-center">
              <Loader2 className="w-6 h-6 mx-auto animate-spin text-gold" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">{t('notifications.empty')}</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              <AnimatePresence>
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className={`p-4 hover:bg-accent/50 transition-colors cursor-pointer ${
                      !notification.is_read ? 'bg-cosmic/10' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    {/* Content preview for published content */}
                    {(() => {
                      const preview = getContentPreview(notification);
                      if (preview?.thumbnail) {
                        return (
                          <div className="mb-2">
                            <img 
                              src={preview.thumbnail} 
                              alt="" 
                              className="w-full h-20 object-cover rounded-lg"
                              loading="lazy"
                            />
                          </div>
                        );
                      }
                      return null;
                    })()}
                    <div className="flex gap-3">
                      <div className={`p-2 rounded-lg ${getNotificationColors(notification.type)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        {(() => {
                          const localized = getLocalizedNotification(notification, t);
                          return (
                            <>
                              <div className="flex items-start justify-between gap-2">
                                <p className={`text-sm font-medium truncate ${
                                  !notification.is_read ? 'text-foreground' : 'text-muted-foreground'
                                }`}>
                                  {localized.title}
                                </p>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteNotification(notification.id);
                                  }}
                                  className="text-muted-foreground hover:text-destructive transition-colors"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              {localized.description && (
                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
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
                              <p className="text-xs text-muted-foreground/80 mt-1 line-clamp-2 italic">
                                {preview.excerpt}
                              </p>
                            );
                          }
                          return null;
                        })()}
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-muted-foreground/70">
                            {formatTimestamp(notification.created_at)}
                          </p>
                          {isClickable(notification.type) && (
                            <span className="text-xs text-gold flex items-center gap-0.5">
                              {t('notifications.open')} <ChevronRight className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </div>
                      {!notification.is_read && (
                        <div className="w-2 h-2 rounded-full bg-mystic flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="p-3 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-muted-foreground hover:text-gold"
              onClick={() => {
                setIsOpen(false);
                onOpenFullView?.();
              }}
            >
              {t('notifications.viewAll')}
            </Button>
          </div>
        )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
