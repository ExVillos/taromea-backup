import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { useNavigation } from '@/contexts/NavigationContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

import { ThemeCreator } from '@/components/settings/ThemeCreator';
import { ThemeGallery } from '@/components/settings/ThemeGallery';
import { NotificationPreferencesSection } from '@/components/settings/NotificationPreferencesSection';
import { MoonDisplayModeSelector } from '@/components/settings/MoonDisplayModeSelector';
import { ChangePasswordView } from '@/components/profile/ChangePasswordView';
import { HistoryView } from '@/components/profile/HistoryView';
import { AvatarEditor } from '@/components/profile/AvatarEditor';
import { InboxView } from '@/components/profile/InboxView';
import { GuideSelectionView } from '@/components/profile/GuideSelectionView';
import { UserBookingsView } from '@/components/profile/UserBookingsView';
import { PrivacySettingsView } from '@/components/profile/PrivacySettingsView';
import { PrivacyPolicyView } from '@/components/profile/PrivacyPolicyView';
import { AboutAppView } from '@/components/profile/AboutAppView';
import { TermsOfServiceView } from '@/components/profile/TermsOfServiceView';
import { ProfileDataSection } from '@/components/profile/ProfileDataSection';
import { MentorDashboard } from '@/components/mentor/MentorDashboard';
import { SubscriptionCard } from '@/components/premium/SubscriptionCard';
import { EnergyBar } from '@/components/premium/EnergyBar';
import { validateDisplayName } from '@/lib/profanityFilter';
import { 
  Bell, 
  Heart, 
  Info, 
  ExternalLink,
  ChevronRight,
  Globe,
  Palette,
  Phone,
  Check,
  Volume2,
  VolumeX,
  Sparkles,
  Crown,
  Type,
  Plus,
  Image,
  Lock,
  History,
  Mail,
  Camera,
  Calendar,
  Briefcase,
  Bug,
  User
} from 'lucide-react';
import { BugReportSheet } from '@/components/feedback/BugReportSheet';
import { cn } from '@/lib/utils';
import { useLanguage, Language, languageNames, languageFlags } from '@/contexts/LanguageContext';
import { useTheme, themes, FONT_SIZES, ACCENT_COLORS, FontSize, getThemeDescriptionKey, getAccentColorName } from '@/contexts/ThemeContext';
import { getEmergencyNumbers } from '@/data/emergencyNumbers';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useToast } from '@/hooks/use-toast';
import { useSignedUrl } from '@/hooks/useSignedUrl';
import { useAppSettings } from '@/hooks/useAppSettings';

import { useAdmin } from '@/hooks/useAdmin';

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  onClick?: () => void;
}

function SettingItem({ icon, title, description, action, onClick }: SettingItemProps) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      onClick={onClick}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl',
        'bg-card/50 border border-gold/10',
        onClick && 'cursor-pointer hover:border-gold/30 hover:bg-card/80',
        'transition-all'
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-display text-foreground text-sm">{title}</h4>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {action || (onClick && <ChevronRight className="w-5 h-5 text-muted-foreground" />)}
    </motion.div>
  );
}

type SubView = 'main' | 'theme' | 'language' | 'emergency' | 'profile' | 'appearance' | 'create-theme' | 'theme-gallery' | 'change-password' | 'history' | 'avatar' | 'inbox' | 'guide-selection' | 'bookings' | 'mentor-panel' | 'notification-options' | 'privacy' | 'privacy-policy' | 'about-app' | 'terms-of-service' | 'your-data';

interface SettingsViewProps {
  onOpenAdmin?: () => void;
  onBack?: () => void;
  initialSubView?: SubView;
  initialMessageId?: string;
  initialMentorId?: string;
  onNavigateToMentorProfile?: (mentorId: string) => void;
  initialMentorTab?: 'profile' | 'services' | 'schedule' | 'bookings';
}

export function SettingsView({ onOpenAdmin, onBack, initialSubView = 'main', initialMessageId, initialMentorId, onNavigateToMentorProfile, initialMentorTab }: SettingsViewProps) {
  const [subView, setSubViewRaw] = useState<SubView>(initialSubView);
  const previousSubViewRef = useRef<SubView>(initialSubView);

  const setSubView = (next: SubView) => {
    previousSubViewRef.current = subView;
    setSubViewRaw(next);
  };
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [displayNameError, setDisplayNameError] = useState<string | null>(null);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [bugReportOpen, setBugReportOpen] = useState(false);
  
  
  const { language, setLanguage, t, initFromProfile } = useLanguage();
  const { theme, setTheme, fontSize, setFontSize, accentColor, setAccentColor, syncFromProfile } = useTheme();
  const { user } = useAuth();
  const { profile, updateProfile, setDisplayName, setPreferredLanguage, setSoundEnabled, setNotificationsEnabled, setThemeId, setFontSize: setProfileFontSize, setAccentColor: setProfileAccentColor, checkUsernameAvailability, setBirthDate, refetch: refetchProfile } = useProfile();
  const { toast } = useToast();
  const emergencyNumbers = getEmergencyNumbers(language);
  const { isAdmin, isMentor } = useAdmin();
  const { navigateToTab } = useNavigation();
  const { getSetting } = useAppSettings();
  
  // Use signed URL for avatar from private storage
  const { signedUrl: avatarSignedUrl } = useSignedUrl(profile?.avatar_url);

  // Sync language and theme from profile on mount
  useEffect(() => {
    if (profile?.preferred_language) {
      initFromProfile(profile.preferred_language);
    }
    if (profile) {
      syncFromProfile(profile.theme_id, profile.font_size, profile.accent_color);
    }
  }, [profile?.preferred_language, profile?.theme_id, profile?.font_size, profile?.accent_color, initFromProfile, syncFromProfile]);

  // Initialize display name input when entering profile view
  useEffect(() => {
    if (subView === 'profile' && profile) {
      setDisplayNameInput(profile.display_name || '');
      setUsernameAvailable(null);
    }
  }, [subView, profile]);

  // Debounced username availability check
  useEffect(() => {
    if (subView !== 'profile' || profile?.username_changed) return;
    
    const checkName = async () => {
      const trimmedName = displayNameInput.trim();
      
      if (!trimmedName || trimmedName === profile?.display_name) {
        setUsernameAvailable(null);
        return;
      }
      
      // Validate profanity first
      const validation = validateDisplayName(trimmedName);
      if (!validation.isValid) {
        setDisplayNameError(validation.error || null);
        setUsernameAvailable(null);
        return;
      }
      
      setIsCheckingUsername(true);
      const available = await checkUsernameAvailability(trimmedName);
      setUsernameAvailable(available);
      setIsCheckingUsername(false);
    };
    
    const timeout = setTimeout(checkName, 500);
    return () => clearTimeout(timeout);
  }, [displayNameInput, profile?.display_name, profile?.username_changed, checkUsernameAvailability, subView]);

  const handleBack = () => {
    if (subView === 'main' && onBack) {
      onBack();
    } else if (subView === 'privacy' || subView === 'avatar') {
      // Sub-widoki otwierane z różnych miejsc → wróć do poprzedniego widoku
      if (subView === 'avatar') {
        // Refetch profile to get updated avatar_url
        refetchProfile();
      }
      const parent = previousSubViewRef.current;
      if (parent === 'your-data' || parent === 'profile') {
        setSubView(parent);
      } else {
        setSubView(initialSubView !== 'main' ? initialSubView : 'main');
      }
    } else if (initialSubView !== 'main' && subView === initialSubView && onBack) {
      onBack();
    } else {
      setSubView(initialSubView !== 'main' ? initialSubView : 'main');
    }
  };


  const handleLanguageChange = async (lang: Language) => {
    setLanguage(lang);
    await setPreferredLanguage(lang);
  };

  const handleSaveDisplayName = async () => {
    const trimmedName = displayNameInput.trim();
    
    // Sprawdź czy zmiana jest dozwolona
    if (profile?.username_changed) {
      toast({
        title: t('common.error'),
        description: t('settings.usernameOnlyOnce'),
        variant: 'destructive'
      });
      return;
    }
    
    // Validate display name for profanity
    const validation = validateDisplayName(trimmedName);
    if (!validation.isValid) {
      setDisplayNameError(validation.error || null);
      toast({
        title: t('common.error'),
        description: validation.error,
        variant: 'destructive'
      });
      return;
    }
    
    // Sprawdź dostępność
    if (usernameAvailable === false) {
      toast({
        title: t('common.error'),
        description: t('settings.usernameTaken'),
        variant: 'destructive'
      });
      return;
    }
    
    setDisplayNameError(null);
    const result = await setDisplayName(trimmedName || null);
    if (result.error) {
      toast({
        title: t('common.error'),
        description: result.error,
        variant: 'destructive'
      });
    } else {
      toast({
        title: t('common.saved'),
        description: t('settings.usernameChangedDesc')
      });
    }
  };

  const handleDisplayNameChange = (value: string) => {
    // Enforce max 30 characters
    if (value.length > 30) return;
    setDisplayNameInput(value);
    setDisplayNameError(null);
    setUsernameAvailable(null);
  };

  const handleSoundToggle = async (enabled: boolean) => {
    await setSoundEnabled(enabled);
  };


  const handleThemeChange = async (themeId: string) => {
    setTheme(themeId as any);
    await setThemeId(themeId);
  };

  const handleFontSizeChange = async (size: FontSize) => {
    setFontSize(size);
    await setProfileFontSize(size);
  };

  const handleAccentColorChange = async (color: string | null) => {
    setAccentColor(color);
    await setProfileAccentColor(color);
  };


  // Custom views first
  if (subView === 'create-theme') {
    return <ThemeCreator onBack={handleBack} />;
  }

  if (subView === 'theme-gallery') {
    return <ThemeGallery onBack={handleBack} />;
  }

  if (subView === 'change-password') {
    return <ChangePasswordView onBack={handleBack} />;
  }

  if (subView === 'history') {
    return <HistoryView onBack={handleBack} />;
  }

  if (subView === 'avatar') {
    return <AvatarEditor onBack={handleBack} />;
  }

  if (subView === 'inbox') {
    return <InboxView onBack={handleBack} initialMessageId={initialMessageId} initialTab={initialMentorId ? 'mentor' : undefined} initialMentorId={initialMentorId} onNavigateToMentorProfile={onNavigateToMentorProfile} />;
  }

  if (subView === 'guide-selection') {
    return <GuideSelectionView onBack={handleBack} />;
  }

  if (subView === 'bookings') {
    return <UserBookingsView onBack={handleBack} />;
  }

  if (subView === 'mentor-panel') {
    return <MentorDashboard onBack={handleBack} initialTab={initialMentorTab} />;
  }

  if (subView === 'privacy') {
    return <PrivacySettingsView onBack={handleBack} />;
  }

  if (subView === 'your-data') {
    return (
      <div className="flex-1 overflow-y-auto">
        <PageHeader title={t('profile.privacy.yourData') || 'Twoje dane'} onBack={handleBack} />
        <div className="px-4 pb-nav">
          <ProfileDataSection 
            profile={profile} 
            updateProfile={updateProfile}
            setBirthDate={setBirthDate}
            onChangeAvatar={() => setSubView('avatar')}
            onOpenPrivacy={() => setSubView('privacy')}
            displayNameInput={displayNameInput}
            onDisplayNameChange={handleDisplayNameChange}
            onSaveDisplayName={handleSaveDisplayName}
            isCheckingUsername={isCheckingUsername}
            usernameAvailable={usernameAvailable}
            displayNameError={displayNameError}
          />
        </div>
      </div>
    );
  }

  if (subView === 'privacy-policy') {
    return <PrivacyPolicyView onBack={handleBack} />;
  }

  if (subView === 'about-app') {
    return <AboutAppView onBack={handleBack} />;
  }

  if (subView === 'terms-of-service') {
    return <TermsOfServiceView onBack={handleBack} />;
  }

  // Notification Options View
  if (subView === 'notification-options') {
    return (
      <div className="flex-1">
        <PageHeader 
          title={t('settings.notificationOptions')} 
          onBack={handleBack} 
        />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-6">
            {/* General notification settings */}
            <section>
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
                {t('settings.general')}
              </h3>
              <div className="space-y-2">
                <SettingItem
                  icon={<Bell className="w-5 h-5" />}
                  title={t('settings.notifications')}
                  description={t('settings.notificationsDesc')}
                  action={
                    <Switch
                      checked={profile?.notifications_enabled ?? true}
                      onCheckedChange={setNotificationsEnabled}
                    />
                  }
                />
                <SettingItem
                  icon={profile?.sound_enabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  title={t('settings.soundEffects')}
                  description={t('settings.soundEffectsDesc')}
                  action={
                    <Switch
                      checked={profile?.sound_enabled ?? true}
                      onCheckedChange={handleSoundToggle}
                    />
                  }
                />
              </div>
            </section>
            
            {/* Notification Types */}
            <NotificationPreferencesSection />

            {/* Moon Phase Display Mode */}
            <div className="space-y-3">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('moonPhase.settings.displayMode')}
              </label>
              <MoonDisplayModeSelector />
            </div>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Profile View
  if (subView === 'profile') {
    const getInitials = () => {
      const name = profile?.display_name || user?.email || '';
      return name.substring(0, 2).toUpperCase();
    };

    return (
      <div className="flex-1">
        <PageHeader title={t('settings.profile') || 'Profil'} onBack={handleBack} />
        
          <div className="px-4 space-y-6 pb-nav">
            {/* Avatar and User Info */}
            <div className="flex flex-col items-center gap-4 py-4">
              <button
                onClick={() => setSubView('avatar')}
                className="relative group"
              >
                <Avatar className="h-24 w-24 border-4 border-gold/20">
                  {avatarSignedUrl ? (
                    <AvatarImage src={avatarSignedUrl} alt="Avatar" />
                  ) : null}
                  <AvatarFallback className="text-2xl bg-gold/10 text-gold">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </button>
              {user && (
                <div className="text-center">
                  <p className="font-medium">{profile?.display_name || user.email}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
              )}
            </div>

            {/* Subscription Status */}
            <SubscriptionCard />

            {/* Energy Bar */}
            <EnergyBar showUpgradeButton={true} />

            {/* Profile Subcategories */}
            <div className="space-y-2">
              <SettingItem
                icon={<User className="w-5 h-5" />}
                title={t('profile.privacy.yourData') || 'Twoje dane'}
                description={t('profile.privacy.yourDataDesc') || 'Avatar, nazwa, dane osobowe'}
                onClick={() => setSubView('your-data')}
              />
              <SettingItem
                icon={<Sparkles className="w-5 h-5" />}
                title={t('settings.defaultGuide')}
                description={t('settings.selectGuide')}
                onClick={() => setSubView('guide-selection')}
              />
              <SettingItem
                icon={<Lock className="w-5 h-5" />}
                title={t('settings.changePassword')}
                description={t('settings.updatePassword')}
                onClick={() => setSubView('change-password')}
              />
              <SettingItem
                icon={<History className="w-5 h-5" />}
                title={t('settings.history')}
                description={t('settings.historyDesc')}
                onClick={() => setSubView('history')}
              />
              <SettingItem
                icon={<Mail className="w-5 h-5" />}
                title={t('settings.mailbox')}
                description={t('settings.mailboxDesc')}
                onClick={() => setSubView('inbox')}
              />
              <SettingItem
                icon={<Calendar className="w-5 h-5" />}
                title={t('settings.myBookings')}
                description={t('settings.myBookingsDesc')}
                onClick={() => setSubView('bookings')}
              />
            </div>

          </div>
      </div>
    );
  }

  // Theme Selection View - Now full Appearance view
  if (subView === 'theme' || subView === 'appearance') {
    return (
      <div className="flex-1">
        <PageHeader title={t('settings.appearance')} onBack={handleBack} />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-6">
            {/* Themes Section */}
            <section>
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                {t('settings.themeSection')}
              </h3>
              <div className="space-y-2">
                {themes.map((themeOption) => (
                  <motion.div
                    key={themeOption.id}
                    whileHover={{ x: 2 }}
                    onClick={() => handleThemeChange(themeOption.id)}
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-xl cursor-pointer',
                      'border transition-all',
                      theme.id === themeOption.id 
                        ? 'bg-gold/10 border-gold/40' 
                        : 'bg-card/50 border-gold/10 hover:border-gold/30'
                    )}
                  >
                    <div className="flex gap-1">
                      <div 
                        className="w-6 h-6 rounded-full border border-foreground/20"
                        style={{ backgroundColor: `hsl(${themeOption.colors.background})` }}
                      />
                      <div 
                        className="w-6 h-6 rounded-full border border-foreground/20"
                        style={{ backgroundColor: `hsl(${themeOption.colors.gold})` }}
                      />
                      <div 
                        className="w-6 h-6 rounded-full border border-foreground/20"
                        style={{ backgroundColor: `hsl(${themeOption.colors.cosmicPurple})` }}
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-display text-foreground text-sm">{themeOption.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{t(getThemeDescriptionKey(themeOption.id))}</p>
                    </div>
                    
                    {theme.id === themeOption.id && (
                      <Check className="w-5 h-5 text-gold" />
                    )}
                  </motion.div>
                ))}

                {/* Custom theme actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubView('create-theme')}
                    className="flex-1"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {t('settings.createTheme')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubView('theme-gallery')}
                    className="flex-1"
                  >
                    <Image className="w-4 h-4 mr-2" />
                    {t('settings.gallery')}
                  </Button>
                </div>
              </div>
            </section>

            {/* Accent Color Section */}
            <section>
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {t('settings.accentColor')}
              </h3>
              <div className="flex flex-wrap gap-3">
                {ACCENT_COLORS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => handleAccentColorChange(accentColor === color.hsl ? null : color.hsl)}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg border transition-all',
                      accentColor === color.hsl 
                        ? 'border-gold/60 bg-gold/10' 
                        : 'border-gold/10 bg-card/50 hover:border-gold/30'
                    )}
                  >
                    <div 
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: `hsl(${color.hsl})` }}
                    />
                    <span className="text-xs">
                      {t(getAccentColorName(color.id))}
                    </span>
                    {accentColor === color.hsl && (
                      <Check className="w-3 h-3 text-gold" />
                    )}
                  </button>
                ))}
                {accentColor && (
                  <button
                    onClick={() => handleAccentColorChange(null)}
                    className="px-3 py-2 rounded-lg border border-gold/10 bg-card/50 hover:border-gold/30 text-xs text-muted-foreground"
                  >
                    {t('settings.reset')}
                  </button>
                )}
              </div>
            </section>

            {/* Font Size Section */}
            <section>
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                <Type className="w-4 h-4" />
                {t('settings.textSize')}
              </h3>
              <div className="flex gap-2">
                {(Object.keys(FONT_SIZES) as FontSize[]).map((size) => {
                  const fontLabels: Record<FontSize, string> = {
                    small: t('settings.fontSmall'),
                    medium: t('settings.fontMedium'),
                    large: t('settings.fontLarge'),
                    xlarge: t('settings.fontXLarge'),
                  };
                  return (
                    <button
                      key={size}
                      onClick={() => handleFontSizeChange(size)}
                      className={cn(
                        'flex-1 py-3 px-2 rounded-lg border transition-all text-center',
                        fontSize === size 
                          ? 'border-gold/60 bg-gold/10' 
                          : 'border-gold/10 bg-card/50 hover:border-gold/30'
                      )}
                    >
                      <span className="text-xs font-display">
                        {fontLabels[size]}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 p-3 rounded-lg bg-card/50 border border-gold/10">
                <p style={{ fontSize: 'var(--font-size-base)' }}>
                  {t('settings.preview')}
                </p>
              </div>
            </section>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Language Selection View
  if (subView === 'language') {
    const languages: Language[] = ['pl', 'en', 'de', 'nl', 'ru', 'uk', 'pt', 'it', 'es', 'fr', 'sv', 'no'];
    
    return (
      <div className="flex-1">
        <PageHeader title={t('settings.language')} onBack={handleBack} />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-2">
            {languages.map((lang) => (
              <motion.div
                key={lang}
                whileHover={{ x: 2 }}
                onClick={() => handleLanguageChange(lang)}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-xl cursor-pointer',
                  'border transition-all',
                  language === lang 
                    ? 'bg-gold/10 border-gold/40' 
                    : 'bg-card/50 border-gold/10 hover:border-gold/30'
                )}
              >
                <span className="text-2xl">{languageFlags[lang]}</span>
                <span className="flex-1 font-display text-foreground">
                  {languageNames[lang]}
                </span>
                {language === lang && (
                  <Check className="w-5 h-5 text-gold" />
                )}
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Emergency Numbers View
  if (subView === 'emergency') {
    const getTypeIcon = (type: string) => {
      switch (type) {
        case 'police': return '🚔';
        case 'ambulance': return '🚑';
        case 'psychological': return '💚';
        default: return '📞';
      }
    };
    
    const getTypeLabel = (type: string) => {
      switch (type) {
        case 'police': return t('emergency.police');
        case 'ambulance': return t('emergency.ambulance');
        case 'psychological': return t('emergency.psychological');
        default: return t('emergency.crisis');
      }
    };

    return (
      <div className="flex-1">
        <PageHeader title={t('settings.helpNumbers')} onBack={handleBack} />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-4">
            {/* Group by type */}
            {['police', 'ambulance', 'psychological'].map(type => {
              const numbersOfType = emergencyNumbers.filter(n => n.type === type);
              if (numbersOfType.length === 0) return null;
              
              return (
                <div key={type}>
                  <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span>{getTypeIcon(type)}</span>
                    {getTypeLabel(type)}
                  </h3>
                  <div className="space-y-2">
                    {numbersOfType.map((num, i) => (
                      <motion.a
                        key={i}
                        href={`tel:${num.number.replace(/\s/g, '')}`}
                        whileHover={{ x: 2 }}
                        className={cn(
                          'flex items-center gap-4 p-4 rounded-xl',
                          'bg-card/50 border border-gold/10',
                          'hover:border-gold/30 hover:bg-card/80',
                          'transition-all cursor-pointer'
                        )}
                      >
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                          <Phone className="w-5 h-5 text-gold" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-display text-foreground text-sm">{num.name}</h4>
                          <p className="text-lg text-gold font-display mt-0.5">{num.number}</p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-muted-foreground" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              );
            })}
            
            {/* Safety notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 rounded-xl bg-cosmic/10 border border-cosmic/20"
            >
              <div className="flex gap-3">
                <Heart className="w-5 h-5 text-cosmic-light shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-foreground mb-2">
                    {t('settings.safetyNotice')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t('settings.safetyNoticeDesc')}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Main Settings View
  return (
    <div className="flex-1">
      <PageHeader title={t('settings.title')} onBack={() => navigateToTab('home')} />

      <div className="px-4 space-y-6">

        {/* Preferences */}
        <section>
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
            {t('settings.preferences')}
          </h3>
          <div className="space-y-2">
            <SettingItem
              icon={<Palette className="w-5 h-5" />}
              title={t('settings.theme')}
              description={theme.name}
              onClick={() => setSubView('theme')}
            />
            <SettingItem
              icon={<Globe className="w-5 h-5" />}
              title={t('settings.language')}
              description={`${languageFlags[language]} ${languageNames[language]}`}
              onClick={() => setSubView('language')}
            />
          </div>
        </section>

        {/* Notification Options - navigation button */}
        <section>
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
            {t('settings.notificationsSection')}
          </h3>
          <div className="space-y-2">
            <SettingItem
              icon={<Bell className="w-5 h-5" />}
              title={t('settings.notificationOptions')}
              description={t('settings.notificationOptionsDesc')}
              onClick={() => setSubView('notification-options')}
            />
          </div>
        </section>

        {/* Safety */}
        <section>
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
            {t('settings.safety')}
          </h3>
          <div className="space-y-2">
            <SettingItem
              icon={<Heart className="w-5 h-5" />}
              title={t('settings.helpNumbers')}
              description={t('settings.helpNumbersDesc')}
              onClick={() => setSubView('emergency')}
            />
          </div>
          
          {/* Safety notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-4 rounded-xl bg-cosmic/10 border border-cosmic/20"
          >
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-cosmic-light shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground mb-2">
                  {t('settings.safetyNotice')}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t('settings.safetyNoticeDesc')}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Admin Panel - only visible to admins and mentors */}
        {(isAdmin || isMentor) && (
          <section>
            <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
              {t('settings.administration')}
            </h3>
            <div className="space-y-2">
              {isAdmin && onOpenAdmin && (
                <SettingItem
                  icon={<Crown className="w-5 h-5" />}
                  title={t('settings.adminPanel')}
                  description={t('settings.adminPanelDesc')}
                  onClick={onOpenAdmin}
                />
              )}
              {(isAdmin || isMentor) && (
                <SettingItem
                  icon={<Briefcase className="w-5 h-5" />}
                  title={t('settings.mentorPanel')}
                  description={t('settings.mentorPanelDesc')}
                  onClick={() => setSubView('mentor-panel')}
                />
              )}
            </div>
          </section>
        )}

        {/* About */}
        <section>
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-3">
            {t('settings.about')}
          </h3>
          <div className="space-y-2">
            <SettingItem
              icon={<Bug className="w-5 h-5" />}
              title={t('settings.reportProblem')}
              description={t('settings.reportProblemDesc')}
              onClick={() => setBugReportOpen(true)}
            />
            <SettingItem
              icon={<Info className="w-5 h-5" />}
              title={t('settings.aboutApp')}
              description={`${t('settings.versionPrefix')} ${getSetting('app_version') || '1.0.0'}`}
              onClick={() => setSubView('about-app')}
            />
            <SettingItem
              icon={<ExternalLink className="w-5 h-5" />}
              title={t('settings.privacy')}
              onClick={() => setSubView('privacy-policy')}
            />
            <SettingItem
              icon={<ExternalLink className="w-5 h-5" />}
              title={t('settings.termsOfService')}
              onClick={() => setSubView('terms-of-service')}
            />
          </div>
        </section>

        {/* Credits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center pt-8 pb-4"
        >
          <p className="text-gold text-xl mb-2">☽ ✦ ☾</p>
          <p className="text-xs text-muted-foreground">
            {t('settings.credits')}
          </p>
          <p className="text-[0.625rem] text-muted-foreground/50 mt-1">
            {t('settings.madeWith')}
          </p>
        </motion.div>

        <BugReportSheet open={bugReportOpen} onOpenChange={setBugReportOpen} />
      </div>
    </div>
  );
}
