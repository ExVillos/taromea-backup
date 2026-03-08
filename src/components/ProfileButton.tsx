import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Edit2, Bell, Compass, MessageCircle, LogOut, Crown } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNotifications } from '@/hooks/useNotifications';
import { useUserMessages } from '@/hooks/useUserMessages';
import { useGuide } from '@/contexts/GuideContext';
import { useSignedUrl } from '@/hooks/useSignedUrl';
import { useSubscription } from '@/hooks/useSubscription';
import { getGuideById } from '@/data/guides';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface ProfileButtonProps {
  onOpenProfile: () => void;
  onOpenNotifications?: () => void;
  onOpenGuideSelector?: () => void;
  onNavigateToInbox?: () => void;
}

export function ProfileButton({ 
  onOpenProfile, 
  onOpenNotifications,
  onOpenGuideSelector,
  onNavigateToInbox 
}: ProfileButtonProps) {
  const { profile, loading } = useProfile();
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const { unreadCount: notificationsCount } = useNotifications({
    notificationsEnabled: profile?.notifications_enabled ?? true,
    soundEnabled: profile?.sound_enabled ?? true,
  });
  const { unreadCount: inboxUnreadCount } = useUserMessages();
  const { selectedGuideId } = useGuide();
  const { isPremium } = useSubscription();
  const [open, setOpen] = useState(false);
  
  // Use signed URL for private storage buckets
  const { signedUrl: avatarSignedUrl } = useSignedUrl(profile?.avatar_url);

  // Get current guide name
  const currentGuide = getGuideById(selectedGuideId);

  // Get initials from display_name or email
  const getInitials = () => {
    if (profile?.display_name) {
      const parts = profile.display_name.trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (user?.email) {
      return user.email.slice(0, 2).toUpperCase();
    }
    return 'U';
  };

  const displayName = profile?.display_name || user?.email?.split('@')[0] || t('profileButton.guest');

  const handleEditProfile = () => {
    setOpen(false);
    onOpenProfile();
  };

  const handleNotifications = () => {
    setOpen(false);
    onOpenNotifications?.();
  };

  const handleGuideSelector = () => {
    setOpen(false);
    onOpenGuideSelector?.();
  };

  const handleMessages = () => {
    setOpen(false);
    onNavigateToInbox?.();
  };

  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
    // Navigate to auth page after signout
    window.location.href = '/auth';
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="relative p-0.5 rounded-full bg-gradient-to-br from-gold/40 via-gold/20 to-gold/40 hover:from-gold/60 hover:to-gold/60 transition-all duration-200"
          aria-label={t('profileButton.profile')}
        >
          <Avatar className="w-9 h-9 bg-card border border-gold/20">
            {avatarSignedUrl && (
              <AvatarImage src={avatarSignedUrl} alt="Avatar" />
            )}
            <AvatarFallback className="bg-card text-gold font-display text-sm">
              {loading ? (
                <User className="w-4 h-4 text-muted-foreground" />
              ) : (
                getInitials()
              )}
            </AvatarFallback>
          </Avatar>
          {/* Premium badge */}
          {isPremium && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
              <Crown className="w-2.5 h-2.5 text-primary-foreground" />
            </div>
          )}
        </motion.button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-72 p-4 bg-card/95 backdrop-blur-xl border border-gold/20"
        align="start"
        sideOffset={8}
      >
        <div className="space-y-3">
          {/* User info */}
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 bg-gradient-to-br from-gold/20 to-cosmic/20 border-2 border-gold/30">
              {avatarSignedUrl && (
                <AvatarImage src={avatarSignedUrl} alt="Avatar" />
              )}
              <AvatarFallback className="bg-transparent text-gold font-display text-lg">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-display text-foreground truncate">
                  {displayName}
                </p>
                {isPremium && (
                  <span className="px-1.5 py-0.5 text-[0.625rem] font-medium bg-primary/20 text-primary rounded-full flex items-center gap-0.5">
                    <Crown className="w-2.5 h-2.5" />
                    PRO
                  </span>
                )}
              </div>
              {user?.email && profile?.display_name && (
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              )}
            </div>
          </div>

          <Separator className="bg-gold/10" />

          {/* Menu items */}
          <div className="space-y-1">
            {/* Edit profile */}
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-3 h-10 hover:bg-gold/10"
              onClick={handleEditProfile}
            >
              <Edit2 className="w-4 h-4 text-gold" />
              <span>{t('profileButton.editProfile')}</span>
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-3 h-10 hover:bg-gold/10"
              onClick={handleNotifications}
            >
              <Bell className="w-4 h-4 text-gold" />
              <span className="flex-1 text-left">{t('profileButton.notifications')}</span>
              {notificationsCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-medium bg-mystic/80 text-white rounded-full">
                  {notificationsCount > 99 ? '99+' : notificationsCount}
                </span>
              )}
            </Button>

            {/* Guide selector */}
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-3 h-10 hover:bg-gold/10"
              onClick={handleGuideSelector}
            >
              <Compass className="w-4 h-4 text-gold" />
              <span className="flex-1 text-left truncate">
                {t('profileButton.guide')}: <span className="text-muted-foreground">{currentGuide?.name || 'Natalia'}</span>
              </span>
            </Button>

            {/* Messages (mentor chat) */}
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-3 h-10 hover:bg-gold/10"
              onClick={handleMessages}
            >
              <MessageCircle className="w-4 h-4 text-gold" />
              <span className="flex-1 text-left">{t('profileButton.messages')}</span>
              {inboxUnreadCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-medium bg-cosmic/80 text-white rounded-full">
                  {inboxUnreadCount > 99 ? '99+' : inboxUnreadCount}
                </span>
              )}
            </Button>
          </div>

          <Separator className="bg-gold/10" />

          {/* Sign out */}
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-3 h-10 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4" />
            <span>{t('profileButton.signOut')}</span>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
