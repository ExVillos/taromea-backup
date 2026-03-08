import { motion } from 'framer-motion';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import type { SessionCard } from '@/types/spreadSession';
import { Sparkles } from 'lucide-react';

interface FollowUpCardsRowProps {
  cards: SessionCard[];
  deckStyleId: string;
  onCardClick?: (card: SessionCard) => void;
}

export function FollowUpCardsRow({ cards, deckStyleId, onCardClick }: FollowUpCardsRowProps) {
  const { language } = useLanguage();
  const isMobile = useIsMobile();

  if (!cards || cards.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex justify-center items-center gap-4 py-4 my-2 relative"
    >
      {/* Decorative lines */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      
      {/* Sparkle icon */}
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute left-4 text-gold/30"
      >
        <Sparkles className="w-3 h-3" />
      </motion.div>
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute right-4 text-gold/30"
      >
        <Sparkles className="w-3 h-3" />
      </motion.div>

      {/* Cards container */}
      <div className="flex gap-3 bg-card/30 rounded-xl px-4 py-3 border border-gold/10 backdrop-blur-sm">
        {cards.map((sessionCard, index) => {
          const card = getCardById(sessionCard.cardId);
          if (!card) return null;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => onCardClick?.(sessionCard)}
            >
              <div className="relative">
                <TarotCard
                  card={card}
                  isReversed={sessionCard.isReversed}
                  isRevealed={true}
                  size={isMobile ? "xs" : "sm"}
                  deckStyleId={deckStyleId}
                  showGeneratedImage
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 rounded-xl transition-colors duration-200" />
              </div>
              
              {/* Position name */}
              <span className="text-[9px] text-gold/70 mt-1 font-medium">
                {sessionCard.positionName}
              </span>
              
              {/* Card name */}
              <span className="text-[0.5rem] text-muted-foreground/80 max-w-[50px] text-center line-clamp-1">
                {getFullCardTranslation(card, language).name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
