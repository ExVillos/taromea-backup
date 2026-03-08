import { motion } from 'framer-motion';
import { TarotCard } from '@/components/TarotCard';
import { TarotCard as TarotCardType } from '@/data/tarotCards';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { getTranslatedPosition } from '@/data/spreadTranslations';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sparkles } from 'lucide-react';

interface DrawnCard {
  card: TarotCardType;
  isReversed: boolean;
  position: number;
}

interface InitialCardsRowProps {
  cards: DrawnCard[];
  spreadId: string;
  positions: { title: string; description: string }[];
  deckStyleId: string;
  onCardClick?: (card: DrawnCard, index: number) => void;
}

export function InitialCardsRow({ 
  cards, 
  spreadId, 
  positions, 
  deckStyleId, 
  onCardClick 
}: InitialCardsRowProps) {
  const { t, language } = useLanguage();
  const isMobile = useIsMobile();

  if (!cards || cards.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="py-4 my-2 relative"
    >
      {/* Decorative background line */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      
      {/* Label */}
      <div className="flex items-center justify-center gap-2 mb-3 relative z-10">
        <Sparkles className="w-4 h-4 text-gold/50" />
        <span className="text-xs text-gold/70 font-medium bg-card/80 px-2 py-0.5 rounded">
          {t('spread.drawnCards')}
        </span>
        <Sparkles className="w-4 h-4 text-gold/50" />
      </div>
      
      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-3 bg-card/30 rounded-xl px-4 py-4 border border-gold/10 backdrop-blur-sm">
        {cards.map((drawn, index) => {
          const position = getTranslatedPosition(
            spreadId, 
            index, 
            language, 
            positions[index]
          );
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => onCardClick?.(drawn, index)}
            >
              <div className="relative">
                <TarotCard
                  card={drawn.card}
                  isReversed={drawn.isReversed}
                  isRevealed={true}
                  size={isMobile ? "xs" : "sm"}
                  deckStyleId={deckStyleId}
                  showGeneratedImage
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 rounded-xl transition-colors duration-200" />
              </div>
              
              {/* Position number + name */}
              <div className="flex items-center gap-1 mt-1.5">
                <div className="w-4 h-4 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-[9px] text-gold font-medium">
                    {index + 1}
                  </span>
                </div>
                <span className="text-[9px] text-muted-foreground max-w-[60px] line-clamp-1">
                  {position.title}
                </span>
              </div>
              
              {/* Card name */}
              <span className="text-[0.5rem] text-muted-foreground/70 max-w-[60px] text-center line-clamp-1 mt-0.5">
                {getFullCardTranslation(drawn.card, language).name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
