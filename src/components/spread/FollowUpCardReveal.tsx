import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { getFullCardTranslation } from '@/data/cardTranslations';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import type { SessionCard } from '@/types/spreadSession';

interface FollowUpCardRevealProps {
  cards: SessionCard[];
  deckStyleId: string;
  onRevealComplete: () => void;
  isVisible: boolean;
}

export function FollowUpCardReveal({
  cards,
  deckStyleId,
  onRevealComplete,
  isVisible
}: FollowUpCardRevealProps) {
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();
  const { playReveal } = useSoundEffects();
  const [revealedCount, setRevealedCount] = useState(0);
  const [showGlow, setShowGlow] = useState<number | null>(null);

  useEffect(() => {
    if (!isVisible) {
      setRevealedCount(0);
      setShowGlow(null);
      return;
    }

    // Sequentially reveal cards with delay
    cards.forEach((_, index) => {
      setTimeout(() => {
        playReveal();
        setShowGlow(index);
        setRevealedCount(prev => prev + 1);
        
        // Hide glow after animation
        setTimeout(() => {
          if (index === cards.length - 1) {
            setShowGlow(null);
            // Small delay before triggering AI streaming
            setTimeout(onRevealComplete, 300);
          }
        }, 600);
      }, 600 + index * 800);
    });
  }, [isVisible, cards.length, onRevealComplete, playReveal]);

  if (!isVisible || cards.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="py-6"
    >
      <div className="text-center mb-4">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-display text-lg text-gold"
        >
          {t('followUpReveal.title')}
        </motion.h3>
        <p className="text-sm text-muted-foreground">
          {revealedCount < cards.length 
            ? t('followUpReveal.revealing')
            : t('followUpReveal.revealed')}
        </p>
      </div>

      <div className="flex justify-center gap-4 relative">
        {/* Background glow effect */}
        <motion.div
          className="absolute inset-0 -z-10"
          animate={{
            background: [
              'radial-gradient(circle at 50% 50%, hsl(43 74% 49% / 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 30% 50%, hsl(43 74% 49% / 0.15) 0%, transparent 40%)',
              'radial-gradient(circle at 70% 50%, hsl(43 74% 49% / 0.15) 0%, transparent 40%)',
              'radial-gradient(circle at 50% 50%, hsl(43 74% 49% / 0.1) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {cards.map((sessionCard, index) => {
          const card = getCardById(sessionCard.cardId);
          if (!card) return null;

          const isRevealed = index < revealedCount;
          const isGlowing = showGlow === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                rotateY: isRevealed ? 0 : 180
              }}
              transition={{ 
                delay: index * 0.15,
                duration: 0.5,
                rotateY: { duration: 0.6, ease: 'easeInOut' }
              }}
              className="relative flex flex-col items-center"
            >
              {/* Individual card glow */}
              <AnimatePresence>
                {isGlowing && (
                  <motion.div
                    className="absolute inset-0 rounded-xl -z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: [0, 0.8, 0],
                      scale: [0.8, 1.3, 1.5]
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                      background: 'radial-gradient(circle, hsl(43 74% 49% / 0.6) 0%, transparent 70%)',
                      boxShadow: '0 0 60px hsl(43 74% 49% / 0.5)'
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Particle effects */}
              <AnimatePresence>
                {isGlowing && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-gold pointer-events-none"
                        style={{
                          left: '50%',
                          top: '50%',
                        }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                        animate={{
                          x: Math.cos(i * Math.PI / 3) * 50,
                          y: Math.sin(i * Math.PI / 3) * 50,
                          opacity: [1, 1, 0],
                          scale: [0, 1, 0.5]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    ))}
                  </>
                )}
              </AnimatePresence>

              <TarotCard
                card={card}
                isReversed={sessionCard.isReversed}
                isRevealed={isRevealed}
                size={isMobile ? "sm" : "md"}
                deckStyleId={deckStyleId}
                showGeneratedImage
              />
              
              {/* Position name */}
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: isRevealed ? 1 : 0.3, 
                  y: isRevealed ? 0 : 10 
                }}
                className="text-xs text-gold/80 mt-2 text-center max-w-[80px]"
              >
                {sessionCard.positionName}
              </motion.span>

              {/* Card name appears after reveal */}
              <AnimatePresence>
                {isRevealed && (
                  <motion.span
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-[0.625rem] text-muted-foreground text-center max-w-[80px] line-clamp-1"
                  >
                    {getFullCardTranslation(card, language).name}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mt-4">
        {cards.map((_, index) => (
          <motion.div
            key={index}
            className="w-2 h-2 rounded-full"
            initial={{ backgroundColor: 'hsl(43 74% 49% / 0.2)' }}
            animate={{ 
              backgroundColor: index < revealedCount 
                ? 'hsl(43 74% 49%)' 
                : 'hsl(43 74% 49% / 0.2)'
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
