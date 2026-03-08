import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicSpreads, PublicSpread } from '@/hooks/usePublicSpreads';
import { CategoryCard } from '@/components/CategoryCard';
import { SpreadCard } from '@/components/SpreadCard';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { NotificationsPopover } from '@/components/NotificationsPopover';
import { ProfileButton } from '@/components/ProfileButton';
import { EnergyBar } from '@/components/premium/EnergyBar';
import { Sparkles, Settings, Loader2, Heart } from 'lucide-react';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { useAdmin } from '@/hooks/useAdmin';
import { AdminNotificationsPopover } from '@/components/AdminNotificationsPopover';
import { CommunitySpreadBanner } from '@/components/community/CommunitySpreadBanner';
import { HoroscopeCard } from '@/components/home/HoroscopeCard';
import { DailyAffirmationCard } from '@/components/home/DailyAffirmationCard';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { moonPhaseDetails } from '@/data/moonPhaseContent';
import { useCardOfTheDay } from '@/hooks/useCardOfTheDay';
import { useGuide } from '@/contexts/GuideContext';
import { useCardImage } from '@/hooks/useCardImage';
import { getFullCardTranslation } from '@/data/cardTranslations';

interface HomeViewProps {
  onSelectSpread: (spread: PublicSpread) => void;
  onOpenCardOfTheDay: () => void;
  onOpenSettings: () => void;
  onNavigateToMentorChat?: (mentorId?: string) => void;
  onOpenProfile: () => void;
  onOpenNotifications?: () => void;
  onOpenGuideSelector?: () => void;
  onNavigateToInbox?: (messageId?: string) => void;
  onNavigateToEducation?: (contentId?: string) => void;
  onNavigateToAdmin?: (subView?: string) => void;
  onNavigateToMentorDashboard?: (tab?: string) => void;
  onOpenCommunitySpreads?: () => void;
  onOpenMoonPhase?: () => void;
  onOpenHoroscope?: () => void;
  onOpenLoveMatch?: () => void;
  onNavigateToUserProfile?: (userId: string) => void;
}

export function HomeView({ 
  onSelectSpread,
  onOpenCardOfTheDay,
  onOpenSettings, 
  onNavigateToMentorChat, 
  onOpenProfile,
  onOpenNotifications,
  onOpenGuideSelector,
  onNavigateToInbox,
  onNavigateToEducation,
  onNavigateToAdmin,
  onNavigateToMentorDashboard,
  onOpenCommunitySpreads,
  onOpenMoonPhase,
  onOpenHoroscope,
  onOpenLoveMatch,
  onNavigateToUserProfile
}: HomeViewProps) {
  const { t, language } = useLanguage();
  const { isAdmin } = useAdmin();
  const { phase, illumination } = useMoonPhase();
  const { currentDeckStyleId } = useGuide();
  const { todayCard } = useCardOfTheDay();
  const { imageUrl: cardImageUrl, isLoading: isCardImageLoading } = useCardImage(
    todayCard?.card?.id || '', 
    currentDeckStyleId
  );
  const { spreadCategories, getSpreadsByCategory, getCategoryById, isLoading } = usePublicSpreads();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const selectedCategory = selectedCategoryId ? getCategoryById(selectedCategoryId) : null;
  const spreads = selectedCategoryId ? getSpreadsByCategory(selectedCategoryId) : [];

  const cardTranslation = todayCard?.card
    ? getFullCardTranslation(todayCard.card, language as Language)
    : null;
  const cardName = cardTranslation?.name || todayCard?.card?.namePl || '';

  return (
    <div className="flex-1">
      <AnimatePresence mode="wait">
        {!selectedCategoryId ? (
          <motion.div
            key="categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <div className="relative px-6 pt-12 pb-8 text-center">
              {/* Background decoration */}
              <div className="absolute inset-0 stars-bg opacity-30" />
              
              {/* Profile button and Energy bar - left */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <ProfileButton 
                  onOpenProfile={onOpenProfile}
                  onOpenNotifications={onOpenNotifications}
                  onOpenGuideSelector={onOpenGuideSelector}
                  onNavigateToInbox={() => onNavigateToInbox?.()}
                />
                <EnergyBar compact />
              </div>

              {/* Header buttons - right */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                {isAdmin && (
                  <AdminNotificationsPopover onNavigateToAdmin={onNavigateToAdmin} />
                )}
                <NotificationsPopover onNavigateToMentorChat={onNavigateToMentorChat} onOpenFullView={onOpenNotifications} onNavigateToInbox={onNavigateToInbox} onNavigateToEducation={onNavigateToEducation} onNavigateToAdmin={onNavigateToAdmin} onNavigateToMentorDashboard={onNavigateToMentorDashboard} onNavigateToUserProfile={onNavigateToUserProfile} />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={onOpenSettings}
                  className="p-2 rounded-xl bg-card/60 backdrop-blur-xl border border-gold/10 text-muted-foreground hover:text-gold transition-colors duration-200"
                  aria-label={t('home.settings')}
                >
                  <Settings className="w-5 h-5" />
                </motion.button>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative inline-block mb-4">
                  <span className="text-6xl">🌙</span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-4 border border-gold/20 rounded-full"
                  />
                </div>
                
                <h1 className="font-display text-3xl text-gold-gradient mb-2">
                  {t('home.title')}
                </h1>
                <p className="text-muted-foreground font-body text-lg italic">
                  {t('home.subtitle')}
                </p>
              </motion.div>
            </div>

            {/* Daily Card & Love Match CTA - 2 column grid */}
            <div className="px-4 mb-4 grid grid-cols-2 gap-3">
              {/* Card of the Day */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-cosmic/30 to-mystic/30 rounded-2xl p-4 border border-gold/20 cursor-pointer flex flex-col"
                onClick={onOpenCardOfTheDay}
              >
                <div className="flex flex-col items-center text-center flex-1">
                  {todayCard && cardImageUrl ? (
                    <div className="shrink-0 w-14 h-20 rounded-lg overflow-hidden border border-gold/20 shadow-md mb-2">
                      <img 
                        src={cardImageUrl} 
                        alt={cardName}
                        className={`w-full h-full object-cover ${todayCard.isReversed ? 'rotate-180' : ''}`}
                        loading="lazy"
                      />
                    </div>
                  ) : todayCard && isCardImageLoading ? (
                    <div className="shrink-0 w-14 h-20 rounded-lg bg-muted/30 animate-pulse border border-gold/10 mb-2" />
                  ) : (
                    <div className="text-3xl mb-2">🃏</div>
                  )}
                  <h3 className="font-display text-foreground text-sm mb-1">{t('home.cardOfDay')}</h3>
                  {todayCard ? (
                    <p className="text-xs text-primary font-medium truncate w-full">
                      {cardName}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      {t('home.cardOfDayDesc')}
                    </p>
                  )}
                </div>
                <Button variant="mystical" size="sm" className="w-full mt-3 text-xs" onClick={(e) => { e.stopPropagation(); onOpenCardOfTheDay(); }}>
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span className="truncate">{t('home.discover')}</span>
                </Button>
              </motion.div>

              {/* Love Match */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl p-4 border border-primary/20 cursor-pointer flex flex-col"
                onClick={onOpenLoveMatch}
              >
                <div className="flex flex-col items-center text-center flex-1">
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-3xl mb-2"
                  >
                    💕
                  </motion.div>
                  <h3 className="font-display text-foreground text-sm mb-1">{t('loveMatch.homeCard')}</h3>
                  <p className="text-xs text-muted-foreground">
                    {t('loveMatch.homeCardDesc')}
                  </p>
                </div>
                <Button variant="mystical" size="sm" className="w-full mt-3 text-xs" onClick={(e) => { e.stopPropagation(); onOpenLoveMatch?.(); }}>
                  <Heart className="w-3 h-3 shrink-0" />
                  <span className="truncate">{t('loveMatch.checkMatch')}</span>
                </Button>
              </motion.div>
            </div>

            {/* Community Spreads Banner */}
            <CommunitySpreadBanner
              onOpenCommunitySpreads={onOpenCommunitySpreads || (() => {})}
            />

            {/* Categories */}
            <div className="px-4">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="font-display text-lg text-foreground mb-4"
              >
                {t('home.spreads')}
              </motion.h2>
              
              <div className="responsive-grid-categories">
                {spreadCategories.map((category, index) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    onClick={() => setSelectedCategoryId(category.id)}
                    delay={0.55 + index * 0.05}
                  />
                ))}
              </div>

              {/* Moon Phase Category Card - after spreads */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                onClick={onOpenMoonPhase}
                className="cursor-pointer mt-4"
              >
                <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-4 border border-primary/20 hover:border-primary/40 transition-colors">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-4xl">{phase.emoji}</span>
                    <div className="flex-1">
                      <h3 className="font-display text-foreground text-sm">{t('moonPhase.category')}</h3>
                      <p className="text-sm text-primary font-medium mt-0.5">
                        {phase.name[language] || phase.name.en}
                      </p>
                    </div>
                    <span className="text-muted-foreground">›</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                    {moonPhaseDetails[phase.id]?.essence[language] || moonPhaseDetails[phase.id]?.essence.en}
                  </p>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-start gap-2 text-xs">
                      <span className="text-primary shrink-0">✓</span>
                      <span className="text-muted-foreground">
                        <span className="font-medium text-foreground/80">{t('moonPhase.favors')}:</span>{' '}
                        {moonPhaseDetails[phase.id]?.favors[language] || moonPhaseDetails[phase.id]?.favors.en}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <span className="text-muted-foreground/60 shrink-0">⚠</span>
                      <span className="text-muted-foreground">
                        <span className="font-medium text-foreground/80">{t('moonPhase.avoid')}:</span>{' '}
                        {moonPhaseDetails[phase.id]?.avoid[language] || moonPhaseDetails[phase.id]?.avoid.en}
                      </span>
                    </div>
                  </div>
                  {/* Illumination bar */}
                  <div className="flex items-center gap-2">
                    <span className="text-[0.625rem] text-muted-foreground/70 uppercase tracking-wider font-medium">
                      {language === 'pl' ? 'Iluminacja' : 'Illumination'}
                    </span>
                    <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${illumination}%` }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="h-full bg-gradient-to-r from-primary/50 to-primary rounded-full"
                      />
                    </div>
                    <span className="text-[0.625rem] text-muted-foreground font-medium">
                      {illumination}%
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Daily Insights Section */}
              <div className="space-y-3 mt-6">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="font-display text-lg text-foreground mb-3"
                >
                  {t('home.dailyInsights')}
                </motion.h2>
                
                <HoroscopeCard delay={0.75} onOpenProfile={onOpenProfile} onOpenHoroscope={onOpenHoroscope} />
                <DailyAffirmationCard delay={0.8} />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="spreads"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PageHeader
              title={selectedCategory?.name || ''}
              subtitle={selectedCategory?.description}
              onBack={() => setSelectedCategoryId(null)}
            />

            <div className="px-4 space-y-2">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-gold" />
                </div>
              ) : spreads.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  {t('home.noSpreads')}
                </div>
              ) : (
                spreads.map((spread, index) => (
                  <SpreadCard
                    key={spread.id}
                    spread={spread}
                    onClick={() => onSelectSpread(spread)}
                    delay={index * 0.05}
                  />
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
