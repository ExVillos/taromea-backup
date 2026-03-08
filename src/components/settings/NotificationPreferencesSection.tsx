import { motion } from 'framer-motion';
import { MessageCircle, Users, FileText, Calendar, Shield, Moon, Stars } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile, NotificationPreferences } from '@/hooks/useProfile';
import { cn } from '@/lib/utils';

interface NotificationTypeItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  disabled?: boolean;
}

function NotificationTypeItem({ icon, title, description, enabled, onToggle, disabled }: NotificationTypeItemProps) {
  return (
    <motion.div
      whileHover={{ x: disabled ? 0 : 2 }}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl',
        'bg-card/50 border border-gold/10',
        disabled && 'opacity-50'
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-display text-foreground text-sm">{title}</h4>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={onToggle}
        disabled={disabled}
      />
    </motion.div>
  );
}

export function NotificationPreferencesSection() {
  const { t } = useLanguage();
  const { profile, setNotificationPreferences } = useProfile();

  const handleToggle = (key: keyof NotificationPreferences, value: boolean) => {
    setNotificationPreferences({ [key]: value });
  };

  const preferences = profile?.notification_preferences;
  const isDisabled = !profile?.notifications_enabled;

  if (!preferences) return null;

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          {t('settings.notificationTypes')}
        </label>
        <p className="text-xs text-muted-foreground mt-1">
          {t('settings.notificationTypesDesc')}
        </p>
      </div>

      {isDisabled && (
        <p className="text-xs text-warning bg-warning/10 p-2 rounded-lg">
          ⚠️ {t('settings.notificationTypes.disabledNote')}
        </p>
      )}

      <div className="space-y-2">
        <NotificationTypeItem
          icon={<Users className="w-5 h-5" />}
          title={t('settings.notificationTypes.mentorMessages')}
          description={t('settings.notificationTypes.mentorMessagesDesc')}
          enabled={preferences.mentor_messages}
          onToggle={(v) => handleToggle('mentor_messages', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<MessageCircle className="w-5 h-5" />}
          title={t('settings.notificationTypes.userMessages')}
          description={t('settings.notificationTypes.userMessagesDesc')}
          enabled={preferences.user_messages}
          onToggle={(v) => handleToggle('user_messages', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<Shield className="w-5 h-5" />}
          title={t('settings.notificationTypes.system')}
          description={t('settings.notificationTypes.systemDesc')}
          enabled={preferences.system}
          onToggle={(v) => handleToggle('system', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<FileText className="w-5 h-5" />}
          title={t('settings.notificationTypes.content')}
          description={t('settings.notificationTypes.contentDesc')}
          enabled={preferences.content}
          onToggle={(v) => handleToggle('content', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<Calendar className="w-5 h-5" />}
          title={t('settings.notificationTypes.bookings')}
          description={t('settings.notificationTypes.bookingsDesc')}
          enabled={preferences.bookings}
          onToggle={(v) => handleToggle('bookings', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<Moon className="w-5 h-5" />}
          title={t('settings.notificationTypes.moonPhases')}
          description={t('settings.notificationTypes.moonPhasesDesc')}
          enabled={preferences.moon_phases}
          onToggle={(v) => handleToggle('moon_phases', v)}
          disabled={isDisabled}
        />
        <NotificationTypeItem
          icon={<Stars className="w-5 h-5" />}
          title={t('settings.notificationTypes.astroAlerts')}
          description={t('settings.notificationTypes.astroAlertsDesc')}
          enabled={preferences.astro_alerts}
          onToggle={(v) => handleToggle('astro_alerts', v)}
          disabled={isDisabled}
        />
      </div>
    </div>
  );
}
