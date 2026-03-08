import { motion } from 'framer-motion';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { cn } from '@/lib/utils';

export interface MessageCard {
  cardId: string;
  isReversed: boolean;
  deckStyleId: string;
}

interface MessageCardsProps {
  cards: MessageCard[];
  onCardClick: (card: MessageCard) => void;
  className?: string;
}

export function MessageCards({ cards, onCardClick, className }: MessageCardsProps) {
  if (!cards || cards.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex flex-wrap gap-2 my-2', className)}
    >
      {cards.map((card, index) => {
        const cardData = getCardById(card.cardId);
        if (!cardData) return null;

        return (
          <motion.button
            key={`${card.cardId}-${index}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCardClick(card)}
            className="focus:outline-none focus:ring-2 focus:ring-gold/50 rounded-lg"
          >
            <TarotCard
              card={cardData}
              isReversed={card.isReversed}
              isRevealed={true}
              size="sm"
              deckStyleId={card.deckStyleId}
              showDetails={false}
            />
          </motion.button>
        );
      })}
    </motion.div>
  );
}