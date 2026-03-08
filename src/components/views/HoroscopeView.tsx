import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { HoroscopeSignGrid } from '@/components/horoscope/HoroscopeSignGrid';
import { HoroscopeHeroSection } from '@/components/horoscope/HoroscopeHeroSection';
import { HoroscopeModeTabs } from '@/components/horoscope/HoroscopeModeTabs';
import { HoroscopeThemeTabs } from '@/components/horoscope/HoroscopeThemeTabs';
import { HoroscopeWeeklyPanel } from '@/components/horoscope/HoroscopeWeeklyPanel';
import { HoroscopeMonthlyPanel } from '@/components/horoscope/HoroscopeMonthlyPanel';
import { HoroscopeYearlyPanel } from '@/components/horoscope/HoroscopeYearlyPanel';
import { CoupleHoroscopePanel } from '@/components/horoscope/CoupleHoroscopePanel';
import { AstroCalendarView } from '@/components/horoscope/AstroCalendarView';
import { getZodiacSpreadId } from '@/data/zodiacSpreads';
import { useHoroscope } from '@/hooks/useHoroscope';
import { useProfile } from '@/hooks/useProfile';
import { useLanguage } from '@/contexts/LanguageContext';
import { PremiumGate } from '@/components/premium/PremiumGate';
import { Button } from '@/components/ui/button';
import {
  User, Loader2, Heart, CalendarDays, Compass,
  Target, AlertTriangle, Sparkles, Eye, Copy, Check,
  Hash, Palette, MessageSquare, Layout, Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { toast } from '@/hooks/use-toast';

interface HoroscopeViewProps {
  onBack: () => void;
  onOpenProfile?: () => void;
  onOpenMoonPhase?: () => void;
  onOpenCardOfTheDay?: () => void;
  onNavigateToChat?: () => void;
  onSelectSpread?: (spreadId: string) => void;
}

type ActiveTab = 'main' | 'synastry' | 'calendar' | 'signs';

const starPositions = [
  { top: '5%', left: '8%', size: 'w-1 h-1', delay: '0s', opacity: 'bg-gold/25' },
  { top: '12%', right: '12%', size: 'w-0.5 h-0.5', delay: '1.2s', opacity: 'bg-gold/15' },
  { top: '22%', left: '55%', size: 'w-1 h-1', delay: '2.5s', opacity: 'bg-gold/20' },
  { top: '30%', left: '20%', size: 'w-0.5 h-0.5', delay: '0.8s', opacity: 'bg-primary/20' },
  { top: '40%', right: '18%', size: 'w-1 h-1', delay: '3.2s', opacity: 'bg-gold/15' },
  { top: '55%', left: '75%', size: 'w-0.5 h-0.5', delay: '1.8s', opacity: 'bg-gold/20' },
  { top: '65%', left: '10%', size: 'w-1 h-1', delay: '0.5s', opacity: 'bg-primary/15' },
  { top: '75%', right: '25%', size: 'w-0.5 h-0.5', delay: '2.2s', opacity: 'bg-gold/20' },
  { top: '85%', left: '40%', size: 'w-1 h-1', delay: '1.5s', opacity: 'bg-gold/10' },
  { top: '15%', left: '35%', size: 'w-[3px] h-[3px]', delay: '3.8s', opacity: 'bg-gold/12' },
  { top: '48%', left: '45%', size: 'w-0.5 h-0.5', delay: '2.8s', opacity: 'bg-primary/15' },
  { top: '92%', right: '35%', size: 'w-1 h-1', delay: '4s', opacity: 'bg-gold/15' },
];

export function HoroscopeView({ onBack, onOpenProfile, onOpenMoonPhase, onOpenCardOfTheDay, onNavigateToChat, onSelectSpread }: HoroscopeViewProps) {
  const { t } = useLanguage();
  const horoscope = useHoroscope();
  const { profile } = useProfile();
  const { phase } = useMoonPhase();
  const [activeTab, setActiveTab] = useState<ActiveTab>('main');
  const [copied, setCopied] = useState(false);
  const { language } = useLanguage();

  const hasSign = horoscope.selectedSign || horoscope.hasBirthDate;

  const toggleTab = (tab: ActiveTab) => {
    if (tab === 'main') {
      setActiveTab('main');
    } else {
      setActiveTab(prev => prev === tab ? 'main' : tab);
    }
  };

  const handleCopy = async () => {
    if (!horoscope.horoscope || !horoscope.zodiacSign) return;
    const signName = horoscope.zodiacSign.name[language] || horoscope.zodiacSign.name.en;
    const text = [
      `${horoscope.zodiacSign.symbol} ${signName}`,
      '', horoscope.horoscope, '',
      horoscope.theme ? `${t('horoscope.themeLabel')}: ${horoscope.theme}` : '',
      horoscope.action ? `${t('horoscope.actionLabel')}: ${horoscope.action}` : '',
      horoscope.watch ? `${t('horoscope.watchLabel')}: ${horoscope.watch}` : '',
    ].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({ title: t('horoscope.copied') });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: t('horoscope.copyError'), variant: 'destructive' });
    }
  };

  const tabButtons: { id: ActiveTab; icon: typeof Heart; labelKey: string }[] = [
    { id: 'main', icon: Sparkles, labelKey: 'horoscope.categoryTitle' },
    { id: 'synastry', icon: Heart, labelKey: 'synastry.title' },
    { id: 'calendar', icon: CalendarDays, labelKey: 'astroCalendar.title' },
    { id: 'signs', icon: Compass, labelKey: 'horoscope.allSigns' },
  ];

  return (
    <div className="flex-1 relative">
      {/* Star particles + nebula background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-30"
          style={{ top: '10%', left: '-20%', background: 'radial-gradient(circle, hsl(43 74% 49% / 0.04), transparent 70%)' }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-20"
          style={{ bottom: '5%', right: '-15%', background: 'radial-gradient(circle, hsl(263 60% 45% / 0.05), transparent 70%)' }}
        />
        {starPositions.map((star, i) => (
          <div
            key={i}
            className={`absolute ${star.size} ${star.opacity} rounded-full animate-pulse`}
            style={{ top: star.top, left: star.left, right: star.right, animationDelay: star.delay, animationDuration: '3s' }}
          />
        ))}
      </div>

      <PageHeader
        title={t('horoscope.categoryTitle')}
        subtitle={t('horoscope.categorySubtitle')}
        onBack={onBack}
      />

      <div className="px-4 space-y-5 pb-8 relative">
        {/* No sign selected prompt */}
        {!horoscope.hasBirthDate && !horoscope.selectedSign && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card/60 backdrop-blur-xl rounded-2xl p-5 border border-gold/15 text-center"
          >
            <p className="text-sm text-muted-foreground mb-3">{t('horoscope.selectSignOrProfile')}</p>
            <Button variant="outline" size="sm" onClick={onOpenProfile} className="border-gold/20 hover:border-gold/40">
              <User className="w-4 h-4 mr-2" />
              {t('horoscope.completeProfile')}
            </Button>
          </motion.div>
        )}

        {/* Sign grid when no sign chosen */}
        {!hasSign && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <HoroscopeSignGrid
              selectedSign={horoscope.selectedSign}
              userSign={horoscope.hasBirthDate ? (horoscope.zodiacSign?.id || null) : null}
              onSelectSign={horoscope.setSelectedSign}
            />
          </motion.div>
        )}

        {/* Main content when sign is active */}
        {hasSign && (
          <>
            {/* Loading - only show full loader when no data at all */}
            {horoscope.isLoading && !horoscope.horoscope && !horoscope.streamingText && (
              <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-gold/15">
                <div className="flex flex-col items-center gap-3 py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-gold" />
                  <span className="text-sm text-muted-foreground">{t('horoscope.loading')}</span>
                </div>
              </div>
            )}

            {/* Error */}
            {horoscope.error && !horoscope.isLoading && (
              <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-6 border border-destructive/20">
                <p className="text-sm text-destructive text-center">{horoscope.error}</p>
              </div>
            )}

            {/* Content - show even during background fetch */}
            {horoscope.zodiacSign && (horoscope.horoscope || horoscope.streamingText || !horoscope.isLoading) && !horoscope.error && (
              <>
                {/* Tab bar */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex gap-1.5 overflow-x-auto scrollbar-hide"
                >
                  {tabButtons.map(({ id, icon: Icon, labelKey }) => (
                    <Button
                      key={id}
                      variant={activeTab === id ? 'mystical' : 'outline'}
                      size="sm"
                      onClick={() => toggleTab(id)}
                      className="flex-1 min-w-0 border-gold/20 hover:border-gold/40 px-2 text-xs whitespace-nowrap"
                    >
                      <Icon className="w-3.5 h-3.5 mr-1 shrink-0" />
                      <span className="truncate">{t(labelKey)}</span>
                    </Button>
                  ))}
                </motion.div>

                {/* === SYNASTRY TAB === */}
                {activeTab === 'synastry' && (
                  <PremiumGate feature="full_horoscope" showLockOverlay>
                    <CoupleHoroscopePanel />
                  </PremiumGate>
                )}

                {/* === CALENDAR TAB === */}
                {activeTab === 'calendar' && <AstroCalendarView />}

                {/* === SIGNS TAB === */}
                {activeTab === 'signs' && (
                  <HoroscopeSignGrid
                    selectedSign={horoscope.selectedSign}
                    userSign={horoscope.hasBirthDate ? (horoscope.zodiacSign?.id || null) : null}
                    onSelectSign={(sign) => {
                      horoscope.setSelectedSign(sign);
                      setActiveTab('main');
                    }}
                  />
                )}

                {/* === MAIN TAB === */}
                {activeTab === 'main' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                    {/* 1. Hero */}
                    <HoroscopeHeroSection zodiacSign={horoscope.zodiacSign} energyPoints={null} />

                    {/* 2. Energia dnia */}
                    <section className="space-y-3">
                      <h3 className="text-xs font-semibold text-gold/70 uppercase tracking-widest px-1 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        {t('horoscope.energyOfDay')}
                        {horoscope.isFetching && (
                          <Loader2 className="w-3 h-3 animate-spin text-gold/50 ml-1" />
                        )}
                      </h3>
                      <HoroscopeModeTabs mode={horoscope.mode} onModeChange={horoscope.setMode} />

                      {(horoscope.mode === 'daily' || horoscope.mode === 'tomorrow') && (
                        <div className="space-y-3">
                          {/* Horoscope text */}
                          {(horoscope.horoscope || horoscope.streamingText) && (
                            <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/15 shadow-sm shadow-gold/5">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex flex-wrap gap-2">
                                  {horoscope.theme && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-medium text-gold">
                                      <Sparkles className="w-3 h-3" />
                                      {horoscope.theme}
                                    </span>
                                  )}
                                  {horoscope.mood && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
                                      {horoscope.mood}
                                    </span>
                                  )}
                                </div>
                                <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-muted/50 transition-colors">
                                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                                </button>
                              </div>
                              <p className="text-sm text-foreground/90 leading-relaxed italic">
                                „{horoscope.streamingText || horoscope.horoscope}"
                                {horoscope.streamingText && (
                                  <span className="inline-block w-1 h-4 bg-gold/70 animate-pulse ml-0.5 align-middle" />
                                )}
                              </p>
                            </div>
                          )}

                          {/* Energy points */}
                          {horoscope.energyPoints && horoscope.energyPoints.length > 0 && (
                            <div className="bg-card/60 backdrop-blur-xl rounded-2xl p-4 border border-gold/15">
                              <ul className="space-y-1.5">
                                {horoscope.energyPoints.map((point, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                                    <span className="text-gold/60 mt-0.5 text-xs">•</span>
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {horoscope.mode === 'weekly' && (
                        <PremiumGate feature="full_horoscope" showLockOverlay>
                          <HoroscopeWeeklyPanel
                            horoscope={horoscope.horoscope}
                            weekTheme={horoscope.weekTheme}
                            keyAreas={horoscope.keyAreas}
                            bestActionDays={horoscope.bestActionDays}
                            reflectionDays={horoscope.reflectionDays}
                            readingGuidance={horoscope.readingGuidance}
                          />
                        </PremiumGate>
                      )}

                      {horoscope.mode === 'monthly' && (
                        <PremiumGate feature="full_horoscope" showLockOverlay>
                          <HoroscopeMonthlyPanel
                            horoscope={horoscope.horoscope}
                            monthTheme={horoscope.monthTheme}
                            closingTheme={horoscope.closingTheme}
                            openingTheme={horoscope.openingTheme}
                            tarotQuestions={horoscope.tarotQuestions}
                            readingGuidance={horoscope.readingGuidance}
                          />
                        </PremiumGate>
                      )}

                      {horoscope.mode === 'yearly' && (
                        <PremiumGate feature="full_horoscope" showLockOverlay>
                          <HoroscopeYearlyPanel
                            horoscope={horoscope.horoscope}
                            yearTheme={horoscope.yearTheme}
                            yearChallenges={horoscope.yearChallenges}
                            yearOpportunities={horoscope.yearOpportunities}
                            yearKeyMonths={horoscope.yearKeyMonths}
                            tarotQuestions={horoscope.tarotQuestions}
                            readingGuidance={horoscope.readingGuidance}
                          />
                        </PremiumGate>
                      )}
                    </section>

                    {/* 3. Sugestia tarota */}
                    {(horoscope.mode === 'daily' || horoscope.mode === 'tomorrow') && (
                      <section className="space-y-3">
                        <h3 className="text-xs font-semibold text-gold/70 uppercase tracking-widest px-1 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          {t('horoscope.tarotSuggestion')}
                        </h3>
                        <HoroscopeThemeTabs theme={horoscope.thematicFocus} onThemeChange={horoscope.setThematicFocus} />

                        {horoscope.tarotSuggestion && (
                          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4">
                            <p className="text-sm text-foreground/80">{horoscope.tarotSuggestion}</p>
                          </div>
                        )}

                        {horoscope.focusArea && (
                          <div className="flex items-center gap-2 px-1">
                            <Eye className="w-4 h-4 text-gold/60" />
                            <span className="text-xs text-muted-foreground">{t('horoscope.focusArea')}:</span>
                            <span className="text-sm font-medium text-foreground">{horoscope.focusArea}</span>
                          </div>
                        )}

                        {/* Lucky details */}
                        <div className="bg-card/40 backdrop-blur-sm rounded-2xl p-4 border border-gold/15">
                          <div className="grid grid-cols-3 gap-3">
                            <div className="flex flex-col items-center gap-1.5">
                              <Hash className="w-4 h-4 text-gold/60" />
                              <span className="text-xs text-muted-foreground">{t('horoscope.luckyNumber')}</span>
                              <span className="text-lg font-display text-gold">{horoscope.luckyNumber}</span>
                            </div>
                            <div className="flex flex-col items-center gap-1.5">
                              <Palette className="w-4 h-4 text-gold/60" />
                              <span className="text-xs text-muted-foreground">{t('horoscope.luckyColor')}</span>
                              <span className="text-sm font-medium text-gold capitalize">{horoscope.luckyColor}</span>
                            </div>
                            <div className="flex flex-col items-center gap-1.5">
                              <Heart className="w-4 h-4 text-gold/60" />
                              <span className="text-xs text-muted-foreground">{t('horoscope.compatibility')}</span>
                              <span className="text-sm font-medium text-gold">{horoscope.compatibility}</span>
                            </div>
                          </div>
                        </div>
                      </section>
                    )}

                    {/* 4. Działanie i Uwaga */}
                    {(horoscope.mode === 'daily' || horoscope.mode === 'tomorrow') && (horoscope.action || horoscope.watch) && (
                      <section className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {horoscope.action && (
                            <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <Target className="w-4 h-4 text-emerald-400" />
                                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                                  {t('horoscope.actionLabel')}
                                </span>
                              </div>
                              <p className="text-sm text-foreground/80">{horoscope.action}</p>
                            </div>
                          )}
                          {horoscope.watch && (
                            <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-4 h-4 text-amber-400" />
                                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                                  {t('horoscope.watchLabel')}
                                </span>
                              </div>
                              <p className="text-sm text-foreground/80">{horoscope.watch}</p>
                            </div>
                          )}
                        </div>
                      </section>
                    )}

                    {/* 5. Integracja */}
                    <section className="space-y-3">
                      <h3 className="text-xs font-semibold text-gold/70 uppercase tracking-widest px-1">
                        {t('horoscope.integrations')}
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={onOpenMoonPhase}
                          className="bg-card/40 backdrop-blur-sm rounded-2xl p-3 border border-gold/15 hover:border-gold/35 hover:shadow-lg hover:shadow-gold/5 transition-all text-center group"
                        >
                          <span className="text-2xl block mb-1.5">{phase.emoji}</span>
                          <span className="text-[0.625rem] font-medium text-foreground leading-tight block">
                            {t('horoscope.moonPhase')}
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            const signId = horoscope.selectedSign || horoscope.zodiacSign?.id;
                            if (signId) {
                              const spreadId = getZodiacSpreadId(signId);
                              onSelectSpread?.(spreadId);
                            }
                          }}
                          className="bg-card/40 backdrop-blur-sm rounded-2xl p-3 border border-gold/15 hover:border-gold/35 hover:shadow-lg hover:shadow-gold/5 transition-all text-center group"
                        >
                          <Layout className="w-5 h-5 text-gold/70 group-hover:text-gold transition-colors mx-auto mb-1.5" />
                          <span className="text-xs font-medium text-foreground leading-tight block mt-2">
                            {t('horoscope.spreadsForSign')}
                          </span>
                        </button>

                        <button
                          onClick={onNavigateToChat}
                          className="bg-card/40 backdrop-blur-sm rounded-2xl p-3 border border-gold/15 hover:border-gold/35 hover:shadow-lg hover:shadow-gold/5 transition-all text-center group"
                        >
                          <MessageSquare className="w-5 h-5 text-gold/70 group-hover:text-gold transition-colors mx-auto mb-1.5" />
                          <span className="text-xs font-medium text-foreground leading-tight block mt-2">
                            {t('horoscope.askTarot')}
                          </span>
                        </button>
                      </div>
                    </section>
                  </motion.div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
