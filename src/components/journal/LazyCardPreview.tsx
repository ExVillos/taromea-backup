import { useState, useEffect, useRef, memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { JournalEntry } from '@/hooks/useJournal';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { parseLegacyCardNames } from '@/utils/cardNameParser';
import { Skeleton } from '@/components/ui/skeleton';

interface LazyCardPreviewProps {
  entry: JournalEntry;
  maxCards?: number;
  onCardClick?: (cardId: string, isReversed: boolean) => void;
}

function LazyCardPreviewComponent({ entry, maxCards = 5, onCardClick }: LazyCardPreviewProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '100px',
        threshold: 0.1
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !hasLoaded) {
      // Small delay to batch multiple card loads
      const timer = setTimeout(() => setHasLoaded(true), 50);
      return () => clearTimeout(timer);
    }
  }, [isVisible, hasLoaded]);

  const hasConversationData = entry.conversationData?.messages?.length > 0;

  // Get cards to display
  const getCardsToRender = useCallback(() => {
    if (hasConversationData) {
      const allCards = entry.conversationData!.messages
        .filter(m => m.cards && m.cards.length > 0)
        .flatMap(m => m.cards || []);
      return allCards.slice(0, maxCards);
    } else {
      const parsedCards = parseLegacyCardNames(entry.cards);
      return parsedCards.slice(0, maxCards).map(c => ({
        cardId: c.cardId,
        isReversed: c.isReversed,
        positionName: undefined
      }));
    }
  }, [entry, hasConversationData, maxCards]);

  const getTotalCardCount = useCallback(() => {
    if (hasConversationData) {
      return entry.conversationData!.messages
        .filter(m => m.cards && m.cards.length > 0)
        .flatMap(m => m.cards || []).length;
    }
    return parseLegacyCardNames(entry.cards).length;
  }, [entry, hasConversationData]);

  const deckStyleId = entry.deckStyleId || 'classic-golden';
  const cards = hasLoaded ? getCardsToRender() : [];
  const totalCount = getTotalCardCount();
  const remainingCount = totalCount - maxCards;

  // Skeleton placeholder
  if (!hasLoaded) {
    return (
      <div ref={containerRef} className="flex flex-wrap gap-2 justify-center mt-3">
        {Array.from({ length: Math.min(entry.cards.length, maxCards) }).map((_, i) => (
          <Skeleton key={i} className="w-12 h-16 rounded-lg bg-gold/10" />
        ))}
      </div>
    );
  }

  if (cards.length === 0) {
    // Fallback to text tags for unparseable cards
    return (
      <div ref={containerRef} className="flex flex-wrap gap-2 mt-3">
        {entry.cards.slice(0, maxCards).map((cardName, i) => (
          <span
            key={i}
            className="text-sm px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20"
          >
            {cardName}
          </span>
        ))}
        {entry.cards.length > maxCards && (
          <span className="text-sm px-3 py-1 rounded-full bg-gold/10 text-gold">
            +{entry.cards.length - maxCards}
          </span>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex flex-wrap gap-2 justify-center mt-3">
      {cards.map((cardData, i) => {
        const card = getCardById(cardData.cardId);
        if (!card) return null;
        
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={(e) => {
              e.stopPropagation();
              onCardClick?.(cardData.cardId, cardData.isReversed);
            }}
          >
            <TarotCard
              card={card}
              isReversed={cardData.isReversed}
              isRevealed={true}
              size="xs"
              deckStyleId={deckStyleId}
              showGeneratedImage
            />
          </motion.div>
        );
      })}
      {remainingCount > 0 && (
        <div className="flex items-center justify-center w-12 h-16 rounded-lg bg-gold/10 text-gold text-xs">
          +{remainingCount}
        </div>
      )}
    </div>
  );
}

export const LazyCardPreview = memo(LazyCardPreviewComponent);
