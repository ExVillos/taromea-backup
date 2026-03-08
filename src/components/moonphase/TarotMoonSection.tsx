import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { useCardOfTheDay } from '@/hooks/useCardOfTheDay';
import { useGuide } from '@/contexts/GuideContext';
import { useCardImage } from '@/hooks/useCardImage';
import { moonPhaseInterpretationRules } from '@/data/moonPhaseContent';
import { PremiumGate } from '@/components/premium/PremiumGate';
import { BookOpen, Sparkles, Plus, Equal } from 'lucide-react';
import { getFullCardTranslation } from '@/data/cardTranslations';
import type { Language } from '@/contexts/LanguageContext';

export function TarotMoonSection() {
  const { language, t } = useLanguage();
  const { phase } = useMoonPhase();
  const { todayCard } = useCardOfTheDay();
  const { currentDeckStyleId } = useGuide();
  const { imageUrl: cardImageUrl } = useCardImage(todayCard?.card?.id || '', currentDeckStyleId);

  const rules = moonPhaseInterpretationRules[phase.id];
  const rulesList = rules?.[language] || rules?.en || [];
  const phaseName = phase.name[language] || phase.name.en;

  const cardTranslation = todayCard?.card
    ? getFullCardTranslation(todayCard.card, language as Language)
    : null;
  const cardName = cardTranslation?.name || todayCard?.card?.namePl || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.4 }}
      className="mx-4 mb-6 space-y-4"
    >
      <h3 className="font-display text-sm text-foreground text-center">
        {t('moonPhase.tarotAndPhase')}
      </h3>

      {/* How to read cards in this phase */}
      <PremiumGate feature="full_horoscope" showLockOverlay>
        <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-4 border border-border/40 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-primary" />
            <h4 className="font-display text-sm text-foreground">
              {t('moonPhase.howToReadCards')}
            </h4>
          </div>
          <ul className="space-y-2.5">
            {rulesList.map((rule, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-start gap-2.5 text-sm text-muted-foreground leading-snug"
              >
                <span className="text-primary mt-0.5 shrink-0 font-medium">{i + 1}.</span>
                <span>{rule}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </PremiumGate>

      {/* Card of the day + phase synthesis */}
      <PremiumGate feature="full_horoscope" showLockOverlay>
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 border border-primary/15 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-primary" />
            <h4 className="font-display text-sm text-foreground">
              {t('moonPhase.cardOfDayAndPhase')}
            </h4>
          </div>

          {todayCard ? (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3 text-sm">
                <span className="bg-card/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/40 text-foreground font-medium shadow-sm flex items-center gap-2">
                  {cardImageUrl ? (
                    <img 
                      src={cardImageUrl} 
                      alt={cardName}
                      className={`w-8 h-12 rounded object-cover ${todayCard.isReversed ? 'rotate-180' : ''}`}
                    />
                  ) : (
                    <span>🃏</span>
                  )}
                  {cardName}
                </span>
                <Plus className="w-3.5 h-3.5 text-muted-foreground/60" />
                <span className="bg-card/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/40 text-foreground font-medium shadow-sm">
                  {phase.emoji} {phaseName}
                </span>
              </div>
              <div className="flex items-center justify-center">
                <Equal className="w-3.5 h-3.5 text-muted-foreground/40" />
              </div>
              <p className="text-sm text-muted-foreground italic text-center leading-relaxed">
                {t('moonPhase.contextualReading')}
              </p>
            </div>
          ) : (
            <div className="text-center py-3">
              <p className="text-sm text-muted-foreground">
                {t('moonPhase.noCardDrawn')}
              </p>
            </div>
          )}
        </div>
      </PremiumGate>
    </motion.div>
  );
}
