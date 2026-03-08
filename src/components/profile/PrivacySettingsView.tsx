import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile } from '@/hooks/useProfile';
import { Mail, Cake, User, Calendar, Eye, Loader2, Star, MapPin, BookOpen, CheckCircle, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface PrivacySettingsViewProps {
  onBack: () => void;
}

export function PrivacySettingsView({ onBack }: PrivacySettingsViewProps) {
  const { t } = useLanguage();
  const { profile, updateProfile, loading } = useProfile();
  const [isUpdating, setIsUpdating] = useState(false);

  const handlePrivacyToggle = async (field: string, value: boolean) => {
    setIsUpdating(true);
    try {
      const { error } = await updateProfile({ [field]: value });
      if (error) {
        toast.error(t('profile.privacy.error'));
      } else {
        toast.success(t('profile.privacy.saved'));
      }
    } catch {
      toast.error(t('profile.privacy.error'));
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  const privacyItems = [
    {
      icon: Mail,
      title: t('profile.privacy.email'),
      field: 'privacy_show_email',
      value: profile?.privacy_settings?.show_email ?? false
    },
    {
      icon: Cake,
      title: t('profile.privacy.birthDate'),
      field: 'privacy_show_birth_date',
      value: profile?.privacy_settings?.show_birth_date ?? false,
      disabled: !profile?.birth_date
    },
    {
      icon: User,
      title: t('profile.privacy.gender'),
      field: 'privacy_show_gender',
      value: profile?.privacy_settings?.show_gender ?? false,
      disabled: !profile?.gender
    },
    {
      icon: Star,
      title: t('profile.privacy.zodiacSign'),
      field: 'privacy_show_zodiac',
      value: profile?.privacy_settings?.show_zodiac ?? true,
      disabled: !profile?.birth_date
    },
    {
      icon: MapPin,
      title: t('profile.birthPlace'),
      field: 'privacy_show_birth_place',
      value: profile?.privacy_settings?.show_birth_place ?? false,
      disabled: !profile?.birth_place
    },
    {
      icon: BookOpen,
      title: t('profile.bio'),
      field: 'privacy_show_bio',
      value: profile?.privacy_settings?.show_bio ?? false,
      disabled: !profile?.bio
    },
    {
      icon: Calendar,
      title: t('profile.privacy.joinDate'),
      field: 'privacy_show_join_date',
      value: profile?.privacy_settings?.show_join_date ?? true
    }
  ];

  // What is currently visible to others
  const visibleItems = privacyItems.filter(item => item.value && !item.disabled);
  const hiddenItems = privacyItems.filter(item => !item.value || item.disabled);

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('profile.privacy.title')} onBack={onBack} />
      
      <div className="px-4 space-y-6">
        {/* Privacy Summary */}
        <section>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-gold" />
              <h3 className="text-sm font-display text-foreground">{t('profile.privacy.visibleToOthers')}</h3>
            </div>
            {visibleItems.length === 0 ? (
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <EyeOff className="w-3.5 h-3.5" />
                {t('profile.privacy.nothingVisible')}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {visibleItems.map(item => (
                  <span key={item.field} className="inline-flex items-center gap-1 text-xs bg-gold/10 text-gold px-2 py-1 rounded-full">
                    <CheckCircle className="w-3 h-3" />
                    {item.title}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Public Visibility Section */}
        <section>
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-gold" />
            <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
              {t('profile.privacy.publicVisibility')}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            {t('profile.privacy.publicVisibilityDesc')}
          </p>
          
          <div className="space-y-2">
            {privacyItems.map((item) => (
              <motion.div
                key={item.field}
                whileHover={{ x: 2 }}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-xl',
                  'bg-card/50 border border-gold/10',
                  item.disabled && 'opacity-50'
                )}
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-display text-foreground text-sm">{item.title}</h4>
                  {item.disabled && (
                    <p className="text-xs text-muted-foreground mt-0.5">{t('profile.privacy.notSet')}</p>
                  )}
                </div>
                <Switch
                  checked={item.value}
                  onCheckedChange={(checked) => handlePrivacyToggle(item.field, checked)}
                  disabled={isUpdating || item.disabled}
                />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
