import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { TarotCard } from '@/components/TarotCard';
import { useCardOfTheDay } from '@/hooks/useCardOfTheDay';
import { Sparkles, BookOpen, Save, Check, RefreshCw, Lightbulb, Quote, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TarotCard as TarotCardType } from '@/data/tarotCards';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { useProfile } from '@/hooks/useProfile';

import { ReadingDisclaimer } from '@/components/ReadingDisclaimer';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { CountdownTimer } from '@/components/spread/CountdownTimer';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { Skeleton } from '@/components/ui/skeleton';
import { useSubscription } from '@/hooks/useSubscription';
import { UpgradeModal } from '@/components/premium';

interface CardOfTheDayViewProps {
  onBack: () => void;
  onSaveToJournal: (entry: {
    spreadName: string;
    question: string;
    cards: string[];
    type: 'card-of-day';
    aiAnalysis?: string;
  }) => Promise<string | undefined> | void;
}

export function CardOfTheDayView({ onBack, onSaveToJournal }: CardOfTheDayViewProps) {
  const { 
    todayCard, 
    isDrawing, 
    isGeneratingMessage,
    error,
    drawCard, 
    hasDrawnToday,
    markSavedToJournal,
    regenerateAIMessage
  } = useCardOfTheDay();
  
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showCardPreview, setShowCardPreview] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const { profile } = useProfile();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  
  // Track previous language to detect changes
  const previousLanguageRef = useRef<string>(language);
  
  // Premium subscription
  const { canUseFeature } = useSubscription();
  const canSeeAIMessage = canUseFeature('ai_card_message');
  
  // Card of the Day always uses "Złota Klasyka" deck style
  const favoriteMentorId = profile?.favorite_mentor_id || 'modern_oracle';
  const currentDeckStyleId = 'classic-golden';

  // Check if already saved today
  useEffect(() => {
    if (todayCard?.savedToJournal) {
      setIsSaved(true);
    } else {
      const savedDate = localStorage.getItem('cardOfTheDaySavedDate');
      if (savedDate === new Date().toISOString().split('T')[0]) {
        setIsSaved(true);
      }
    }
  }, [todayCard?.savedToJournal]);

  // Auto-reveal if card was already drawn today
  useEffect(() => {
    if (hasDrawnToday && todayCard) {
      setIsRevealed(true);
    }
  }, [hasDrawnToday, todayCard]);

  // Regenerate AI message when language changes
  useEffect(() => {
    // Skip if language hasn't changed
    if (previousLanguageRef.current === language) return;
    
    // Update previous language ref
    previousLanguageRef.current = language;
    
    // If card is drawn and user can see AI message, regenerate for new language
    if (todayCard && hasDrawnToday && canSeeAIMessage) {
      // forceRefresh=false will use cache if available for this language
      regenerateAIMessage(undefined, language, false);
    }
  }, [language, todayCard, hasDrawnToday, canSeeAIMessage, regenerateAIMessage]);

  const handleDraw = () => {
    if (!hasDrawnToday) {
      drawCard(undefined, language);
      setTimeout(() => setIsRevealed(true), 1800);
    }
  };


  // Get card translation for current language
  const cardTranslation = useMemo(() => {
    if (!todayCard) return null;
    return getFullCardTranslation(todayCard.card, language);
  }, [todayCard, language]);

  const formatCardName = (card: TarotCardType, isReversed: boolean) => {
    const translation = getFullCardTranslation(card, language);
    const reversedLabel = t('cardOfDay.reversed');
    return `${translation.name}${isReversed ? ` (${reversedLabel})` : ''}`;
  };

  const handleSaveToJournal = async () => {
    if (todayCard && !isSaved && !isSaving) {
      setIsSaving(true);
      
      const aiAnalysis = todayCard.aiMessage 
        ? `**${t('cardOfDay.messageTitle')}:**\n${todayCard.aiMessage.message}\n\n**${t('cardOfDay.adviceTitle')}:**\n${todayCard.aiMessage.advice}\n\n**${t('cardOfDay.keywordTitle')}:** ${todayCard.aiMessage.keyword}`
        : undefined;

      const journalEntryId = await onSaveToJournal({
        spreadName: t('cardOfDay.title'),
        question: t('cardOfDay.questionOfDay'),
        cards: [formatCardName(todayCard.card, todayCard.isReversed)],
        type: 'card-of-day',
        aiAnalysis
      });
      
      localStorage.setItem('cardOfTheDaySavedDate', new Date().toISOString().split('T')[0]);
      setIsSaved(true);
      setIsSaving(false);

      if (journalEntryId) {
        markSavedToJournal(journalEntryId);
      }
    }
  };

  const formatDate = () => {
    const localeMap: Record<string, string> = {
      pl: 'pl-PL', en: 'en-US', de: 'de-DE', nl: 'nl-NL',
      ru: 'ru-RU', uk: 'uk-UA', pt: 'pt-PT', it: 'it-IT',
      es: 'es-ES', fr: 'fr-FR', sv: 'sv-SE', no: 'nb-NO'
    };
    return new Date().toLocaleDateString(localeMap[language] || 'en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="flex-1">
      <PageHeader
        title={t('cardOfDay.title')}
        subtitle={formatDate()}
        onBack={onBack}
      />

      <div className="px-4 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!hasDrawnToday && !isDrawing ? (
            <motion.div
              key="draw-prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <motion.div
                animate={{ 
                  boxShadow: ['0 0 20px rgba(212, 175, 55, 0.2)', '0 0 40px rgba(212, 175, 55, 0.4)', '0 0 20px rgba(212, 175, 55, 0.2)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-40 h-56 mx-auto mb-8 rounded-xl bg-gradient-to-br from-cosmic/30 to-mystic/30 border-2 border-gold/30 flex items-center justify-center"
              >
                <span className="text-6xl">🌙</span>
              </motion.div>

              <h2 className="font-display text-xl text-gold-gradient mb-3">
                {t('cardOfDay.discoverMessage')}
              </h2>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-8">
                {t('cardOfDay.letCards')}
              </p>

              <Button 
                variant="mystical" 
                size="lg"
                onClick={handleDraw}
                className="px-8"
              >
                <Sparkles className="w-5 h-5" />
                {t('cardOfDay.discoverCard')}
              </Button>
            </motion.div>
          ) : isDrawing ? (
            <motion.div
              key="drawing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-8"
            >
              <motion.div
                animate={{ 
                  rotateY: [0, 180, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="w-40 h-56 mx-auto mb-8 rounded-xl bg-gradient-to-br from-gold/20 to-cosmic/30 border-2 border-gold/50 flex items-center justify-center"
              >
                <motion.span 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-6xl"
                >
                  ✨
                </motion.span>
              </motion.div>

              <p className="text-gold font-display text-lg">
                {t('cardOfDay.cardsWhisper')}
              </p>
            </motion.div>
          ) : todayCard && isRevealed ? (
            <motion.div
              key="revealed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full"
            >
              {/* Card with click to preview */}
              <motion.div
                initial={{ rotateY: 180, scale: 0.8 }}
                animate={{ rotateY: 0, scale: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
                className="flex flex-col items-center mb-6"
              >
                <div 
                  className="cursor-pointer transition-transform hover:scale-105"
                  onClick={() => setShowCardPreview(true)}
                >
                  <TarotCard
                    card={todayCard.card}
                    isReversed={todayCard.isReversed}
                    isRevealed={true}
                    size="lg"
                    deckStyleId={currentDeckStyleId}
                    showGeneratedImage
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {t('cardOfDay.clickToSeeDetails')}
                </p>
              </motion.div>

              {/* Card name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center mb-6"
              >
                <h3 className="font-display text-2xl text-gold mb-1">
                  {cardTranslation?.name}
                </h3>
                {todayCard.isReversed && (
                  <span className="text-sm text-mystic-light">({t('cardOfDay.reversed')})</span>
                )}
              </motion.div>

              {/* AI Message Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className={cn(
                  'rounded-xl p-5 mb-4',
                  'bg-gradient-to-br from-cosmic/20 to-mystic/20',
                  'border border-gold/20'
                )}
              >
                {isGeneratingMessage && canSeeAIMessage ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-gold animate-spin" />
                      <span className="font-display text-sm text-gold">
                        {t('cardOfDay.generatingMessage')}
                      </span>
                    </div>
                    <Skeleton className="h-4 w-full bg-gold/10" />
                    <Skeleton className="h-4 w-3/4 bg-gold/10" />
                    <Skeleton className="h-4 w-5/6 bg-gold/10" />
                  </div>
                ) : todayCard.aiMessage && canSeeAIMessage ? (
                  <div className="space-y-4">
                    {/* Main message */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Quote className="w-4 h-4 text-gold" />
                        <span className="font-display text-sm text-gold">
                          {t('cardOfDay.messageTitle')}
                        </span>
                      </div>
                      <p className="text-foreground leading-relaxed italic">
                        "{todayCard.aiMessage.message}"
                      </p>
                    </div>

                    {/* Advice */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-4 h-4 text-gold" />
                        <span className="font-display text-sm text-gold">
                          {t('cardOfDay.adviceTitle')}
                        </span>
                      </div>
                      <p className="text-foreground/90 text-sm">
                        {todayCard.aiMessage.advice}
                      </p>
                    </div>

                    {/* Keyword */}
                    <div className="flex items-center justify-center pt-2">
                      <span className="px-4 py-2 rounded-full bg-gold/20 text-gold font-display text-lg border border-gold/30">
                        🔮 {todayCard.aiMessage.keyword}
                      </span>
                    </div>

                  </div>
                ) : !canSeeAIMessage && todayCard.aiMessage ? (
                  /* Premium teaser - show blurred message for free users */
                  <div className="space-y-4">
                    {/* Basic meaning visible to all */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="w-4 h-4 text-gold" />
                        <span className="font-display text-sm text-gold">
                          {t('cardOfDay.messageTitle')}
                        </span>
                      </div>
                      <p className="text-foreground leading-relaxed">
                        {todayCard.isReversed 
                          ? cardTranslation?.reversed 
                          : cardTranslation?.upright}
                      </p>
                    </div>
                    
                    {/* Premium teaser */}
                    <div 
                      className="relative p-4 rounded-lg bg-primary/5 border border-primary/20 cursor-pointer hover:bg-primary/10 transition-colors"
                      onClick={() => setShowUpgradeModal(true)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <Crown className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">
                            {t('cardOfDay.personalizedAI')}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {t('cardOfDay.unlockMessage')}
                          </p>
                        </div>
                        <Crown className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Fallback to card meanings if AI message not available */
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-gold" />
                      <span className="font-display text-sm text-gold">
                        {t('cardOfDay.messageTitle')}
                      </span>
                    </div>
                    <p className="text-foreground leading-relaxed">
                      {todayCard.isReversed 
                        ? cardTranslation?.reversed 
                        : cardTranslation?.upright}
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Keywords */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap justify-center gap-2 mb-6"
              >
                {cardTranslation?.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-gold/10 text-gold/80 border border-gold/20"
                  >
                    {keyword}
                  </span>
                ))}
              </motion.div>

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-destructive mb-4"
                >
                  {error}
                </motion.div>
              )}

              {/* Disclaimer and Feedback */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="space-y-3 mb-4"
              >
                <ReadingDisclaimer variant="subtle" />
              </motion.div>

              {/* Save to journal button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <Button
                  variant={isSaved ? 'outline' : 'mystical'}
                  className="w-full"
                  onClick={handleSaveToJournal}
                  disabled={isSaved || isSaving}
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      {t('cardOfDay.saving')}
                    </>
                  ) : isSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      {t('cardOfDay.savedToJournal')}
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      {t('cardOfDay.saveToJournal')}
                    </>
                  )}
                </Button>
              </motion.div>

              {/* Countdown timer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="mt-6 pt-4 border-t border-gold/10"
              >
                <CountdownTimer />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Card Preview Dialog */}
      {todayCard && (
        <EnhancedCardPreviewDialog
          cardId={showCardPreview ? todayCard.card.id : null}
          isReversed={todayCard.isReversed}
          deckStyleId={currentDeckStyleId}
          showAIAnalysis={true}
          onClose={() => setShowCardPreview(false)}
        />
      )}
      
      {/* Upgrade Modal */}
      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal}
        feature="ai_card_message"
      />
    </div>
  );
}
