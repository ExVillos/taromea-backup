import { motion } from 'framer-motion';
import { Moon, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { useCardOfTheDay } from '@/hooks/useCardOfTheDay';
import { useGuide } from '@/contexts/GuideContext';
import { useCardImage } from '@/hooks/useCardImage';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { moonPhaseDetails } from '@/data/moonPhaseContent';
import type { Language } from '@/contexts/LanguageContext';

interface HoroscopeIntegrationsProps {
  onOpenMoonPhase?: () => void;
  onOpenCardOfTheDay?: () => void;
}

export function HoroscopeIntegrations({ onOpenMoonPhase, onOpenCardOfTheDay }: HoroscopeIntegrationsProps) {
  const { language, t } = useLanguage();
  const { phase, illumination } = useMoonPhase();
  const { todayCard } = useCardOfTheDay();
  const { currentDeckStyleId } = useGuide();
  const { imageUrl: cardImageUrl } = useCardImage(todayCard?.card?.id || '', currentDeckStyleId);

  const cardTranslation = todayCard?.card
    ? getFullCardTranslation(todayCard.card, language as Language)
    : null;
  const cardName = cardTranslation?.name || todayCard?.card?.namePl || '';

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gold/70 uppercase tracking-widest px-1">
        {t('horoscope.integrations')}
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {/* Moon Phase integration */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={onOpenMoonPhase}
          className="bg-card/40 backdrop-blur-sm rounded-2xl p-4 border border-gold/15 hover:border-gold/35 hover:shadow-lg hover:shadow-gold/5 transition-all text-left group"
        >
          <div className="flex items-center gap-2 mb-2.5">
            <Moon className="w-4 h-4 text-gold/70 group-hover:text-gold transition-colors" />
            <span className="text-[0.625rem] font-semibold text-gold/70 uppercase tracking-wider">
              {t('horoscope.moonPhase')}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-2xl">{phase.emoji}</span>
            <p className="text-xs font-medium text-foreground truncate">
              {phase.name[language] || phase.name.en}
            </p>
            <p className="text-[0.625rem] text-muted-foreground truncate">
              {moonPhaseDetails[phase.id]?.essence[language] || moonPhaseDetails[phase.id]?.essence.en}
            </p>
            <span className="text-[0.625rem] text-gold/50">{illumination}%</span>
          </div>
        </motion.button>

        {/* Tarot Card of the Day integration */}
        {todayCard ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={onOpenCardOfTheDay}
            className="bg-card/40 backdrop-blur-sm rounded-2xl p-4 border border-gold/15 hover:border-gold/35 hover:shadow-lg hover:shadow-gold/5 transition-all text-left group"
          >
            <div className="flex items-center gap-2 mb-2.5">
              <Sparkles className="w-4 h-4 text-gold/70 group-hover:text-gold transition-colors" />
              <span className="text-[0.625rem] font-semibold text-gold/70 uppercase tracking-wider">
                {t('horoscope.tarotCard')}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {cardImageUrl ? (
                <img
                  src={cardImageUrl}
                  alt={cardName}
                  className={`w-10 h-14 rounded-lg object-cover border border-gold/20 ${todayCard.isReversed ? 'rotate-180' : ''}`}
                />
              ) : (
                <span className="text-2xl">🃏</span>
              )}
              <p className="text-xs font-medium text-foreground truncate">{cardName}</p>
              {todayCard.isReversed && (
                <p className="text-[0.625rem] text-muted-foreground">
                  ({language === 'pl' ? 'odwrócona' : 'reversed'})
                </p>
              )}
            </div>
          </motion.button>
        ) : (
          <div className="bg-card/20 backdrop-blur-sm rounded-2xl p-4 border border-gold/10" />
        )}
      </div>
    </div>
  );
}
