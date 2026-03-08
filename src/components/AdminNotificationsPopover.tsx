import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Check, Trash2, Loader2, Bell, ChevronRight, UserPlus, Ban, Bug, MessageSquareWarning, LayoutGrid, Crown, Coins, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAdminNotifications, AdminNotification, AdminNotificationType } from '@/hooks/useAdminNotifications';
import { useLanguage } from '@/contexts/LanguageContext';

interface AdminNotificationsPopoverProps {
  onNavigateToAdmin?: (subView?: string) => void;
}

const getAdminNotificationIcon = (type: AdminNotificationType) => {
  switch (type) {
    case 'role_assigned': return <UserPlus className="w-4 h-4" />;
    case 'user_blocked_admin': return <Ban className="w-4 h-4" />;
    case 'bug_report_new': return <Bug className="w-4 h-4" />;
    case 'message_report': return <MessageSquareWarning className="w-4 h-4" />;
    case 'community_spread_new': return <LayoutGrid className="w-4 h-4" />;
    case 'premium_granted': return <Crown className="w-4 h-4" />;
    case 'points_added': return <Coins className="w-4 h-4" />;
    case 'user_deleted': return <Trash2 className="w-4 h-4" />;
    default: return <Settings2 className="w-4 h-4" />;
  }
};

const getAdminNotificationColors = (type: AdminNotificationType) => {
  switch (type) {
    case 'role_assigned': return 'bg-blue-500/20 text-blue-400';
    case 'user_blocked_admin': return 'bg-destructive/20 text-destructive';
    case 'bug_report_new': return 'bg-orange-500/20 text-orange-400';
    case 'message_report': return 'bg-amber-500/20 text-amber-400';
    case 'community_spread_new': return 'bg-emerald-500/20 text-emerald-400';
    case 'premium_granted': return 'bg-purple-500/20 text-purple-400';
    case 'points_added': return 'bg-gold/20 text-gold';
    case 'user_deleted': return 'bg-destructive/20 text-destructive';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getAdminSubView = (type: AdminNotificationType): string | undefined => {
  switch (type) {
    case 'role_assigned':
    case 'user_deleted':
    case 'user_blocked_admin':
    case 'points_added':
    case 'premium_granted':
      return 'users';
    case 'bug_report_new':
      return 'bugReports';
    case 'message_report':
      return 'messageReports';
    case 'community_spread_new':
      return 'communitySpreads';
    default:
      return undefined;
  }
};

export function AdminNotificationsPopover({ onNavigateToAdmin }: AdminNotificationsPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const {
    notifications,
    loading,
    unreadCount,
    hasNewNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useAdminNotifications();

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

  const handleNotificationClick = (notification: AdminNotification) => {
    markAsRead(notification.id);
    const subView = getAdminSubView(notification.type);
    if (onNavigateToAdmin && subView) {
      setIsOpen(false);
      onNavigateToAdmin(subView);
    }
  };

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="relative p-2 rounded-xl bg-card/60 backdrop-blur-xl border border-amber-500/30 text-muted-foreground hover:text-amber-400 transition-colors duration-200"
        aria-label={t('notifications.adminTitle')}
        onClick={() => setIsOpen(!isOpen)}
      >
        <motion.div
          animate={hasNewNotification ? { rotate: [0, -15, 15, -15, 15, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          <ShieldAlert className="w-5 h-5" />
        </motion.div>
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              boxShadow: hasNewNotification
                ? ['0 0 0 0 rgba(245, 158, 11, 0.4)', '0 0 0 8px rgba(245, 158, 11, 0)', '0 0 0 0 rgba(245, 158, 11, 0.4)']
                : 'none'
            }}
            transition={{
              scale: { type: 'spring', stiffness: 500, damping: 20 },
              boxShadow: { duration: 1.5, repeat: hasNewNotification ? Infinity : 0 }
            }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 top-full right-0 mt-2 w-80 rounded-md border bg-card border-amber-500/20 shadow-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <h3 className="font-display text-foreground text-sm">{t('notifications.adminTitle')}</h3>
                </div>
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs text-muted-foreground hover:text-amber-400">
                    <Check className="w-3 h-3 mr-1" />
                    {t('notifications.markAll')}
                  </Button>
                )}
              </div>

              {/* List */}
              <div className="max-h-[320px] overflow-y-auto scrollbar-thin scrollbar-thumb-amber-500/20 scrollbar-track-transparent">
                {loading ? (
                  <div className="p-8 text-center">
                    <Loader2 className="w-6 h-6 mx-auto animate-spin text-amber-400" />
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
                          className={`p-4 hover:bg-accent/50 transition-colors cursor-pointer ${!notification.is_read ? 'bg-amber-500/5' : ''}`}
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="flex gap-3">
                            <div className={`p-2 rounded-lg ${getAdminNotificationColors(notification.type)}`}>
                              {getAdminNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <p className={`text-sm font-medium truncate ${!notification.is_read ? 'text-foreground' : 'text-muted-foreground'}`}>
                                  {notification.title}
                                </p>
                                <button
                                  onClick={(e) => { e.stopPropagation(); deleteNotification(notification.id); }}
                                  className="text-muted-foreground hover:text-destructive transition-colors"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              {notification.description && (
                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.description}</p>
                              )}
                              <div className="flex items-center justify-between mt-1">
                                <p className="text-xs text-muted-foreground/70">{formatTimestamp(notification.created_at)}</p>
                                {getAdminSubView(notification.type) && onNavigateToAdmin && (
                                  <span className="text-xs text-amber-400 flex items-center gap-0.5">
                                    {t('notifications.open')} <ChevronRight className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                            </div>
                            {!notification.is_read && (
                              <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0 mt-1.5" />
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
