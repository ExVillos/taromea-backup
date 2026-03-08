import { useState, useEffect, forwardRef, memo } from 'react';
import { motion } from 'framer-motion';
import { TarotCard as TarotCardType } from '@/data/tarotCards';
import { cn } from '@/lib/utils';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { DeckStyle, deckStyles } from '@/data/deckStyles';
import { useCardImage } from '@/hooks/useCardImage';

interface TarotCardProps {
  card: TarotCardType;
  isReversed?: boolean;
  isRevealed?: boolean;
  onClick?: () => void;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showDetails?: boolean;
  className?: string;
  enableSound?: boolean;
  deckStyleId?: string;
  /** If provided, will show generated image instead of emoji/symbol */
  showGeneratedImage?: boolean;
}

// Get card back pattern based on deck style
const getCardBackPattern = (style: DeckStyle): string => {
  switch (style.backPattern) {
    case 'geometric':
      return `
        radial-gradient(circle at 50% 50%, hsl(${style.backSecondaryColor} / 0.4) 0%, transparent 40%),
        repeating-linear-gradient(45deg, hsl(${style.backAccentColor} / 0.08) 0px, hsl(${style.backAccentColor} / 0.08) 1px, transparent 1px, transparent 10px),
        repeating-linear-gradient(-45deg, hsl(${style.backAccentColor} / 0.08) 0px, hsl(${style.backAccentColor} / 0.08) 1px, transparent 1px, transparent 10px),
        linear-gradient(180deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.8) 100%)
      `;
    case 'mystical':
      return `
        radial-gradient(circle at 50% 30%, hsl(${style.backSecondaryColor} / 0.5) 0%, transparent 50%),
        radial-gradient(circle at 50% 70%, hsl(${style.backAccentColor} / 0.3) 0%, transparent 40%),
        repeating-conic-gradient(from 0deg at 50% 50%, hsl(${style.backSecondaryColor} / 0.1) 0deg 15deg, transparent 15deg 30deg),
        linear-gradient(180deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.7) 100%)
      `;
    case 'cosmic':
      return `
        radial-gradient(circle at 30% 30%, hsl(${style.backSecondaryColor} / 0.6) 0%, transparent 30%),
        radial-gradient(circle at 70% 70%, hsl(${style.backAccentColor} / 0.5) 0%, transparent 35%),
        radial-gradient(circle at 50% 50%, hsl(${style.backPrimaryColor}) 0%, transparent 80%),
        conic-gradient(from 0deg at 50% 50%, hsl(${style.backSecondaryColor} / 0.2) 0deg, transparent 60deg, hsl(${style.backAccentColor} / 0.2) 120deg, transparent 180deg, hsl(${style.backSecondaryColor} / 0.2) 240deg, transparent 300deg, hsl(${style.backSecondaryColor} / 0.2) 360deg),
        linear-gradient(135deg, hsl(${style.backPrimaryColor}) 0%, hsl(280 70% 10%) 100%)
      `;
    case 'organic':
      return `
        radial-gradient(ellipse at 30% 20%, hsl(${style.backSecondaryColor} / 0.4) 0%, transparent 50%),
        radial-gradient(ellipse at 70% 80%, hsl(${style.backAccentColor} / 0.3) 0%, transparent 50%),
        radial-gradient(circle at 50% 50%, hsl(${style.backPrimaryColor} / 0.5) 0%, transparent 70%),
        linear-gradient(160deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.6) 100%)
      `;
    case 'minimal':
      return `
        radial-gradient(circle at 50% 50%, hsl(${style.backSecondaryColor} / 0.15) 0%, transparent 60%),
        linear-gradient(180deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.9) 100%)
      `;
    case 'nature':
      return `
        radial-gradient(circle at 50% 50%, hsl(${style.backSecondaryColor} / 0.2) 0%, transparent 50%),
        repeating-radial-gradient(circle at 50% 50%, transparent 0px, transparent 10px, hsl(${style.backAccentColor} / 0.08) 10px, hsl(${style.backAccentColor} / 0.08) 11px),
        linear-gradient(180deg, hsl(${style.backPrimaryColor}) 0%, hsl(0 0% 2%) 100%)
      `;
    case 'modern':
      return `
        radial-gradient(ellipse at 50% 30%, hsl(${style.backSecondaryColor} / 0.35) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, hsl(${style.backAccentColor} / 0.25) 0%, transparent 40%),
        linear-gradient(145deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.7) 50%, hsl(${style.backSecondaryColor} / 0.15) 100%)
      `;
    default:
      return `linear-gradient(180deg, hsl(${style.backPrimaryColor}) 0%, hsl(${style.backPrimaryColor} / 0.8) 100%)`;
  }
};

const TarotCardInner = forwardRef<HTMLDivElement, TarotCardProps>(
  function TarotCardInner({
    card,
    isReversed = false,
    isRevealed = true,
    onClick,
    size = 'md',
    showDetails = false,
    className,
    enableSound = false,
    deckStyleId = 'classic-golden',
    showGeneratedImage = false
  }, _ref) {
  const [isFlipped, setIsFlipped] = useState(!isRevealed);
  const [showGlow, setShowGlow] = useState(false);
  const { playReveal } = useSoundEffects();
  
  // Get the deck style
  const deckStyle = deckStyles[deckStyleId] || deckStyles['classic-golden'];
  
  // Get generated image if enabled
  const { imageUrl, isLoading: imageLoading } = useCardImage(card.id, deckStyleId);

  const sizeClasses = {
    xs: 'w-12 h-20',
    sm: 'w-20 h-32',
    md: 'w-28 h-44',
    lg: 'w-36 h-56',
    xl: 'w-48 h-76'
  };

  // Handle external isRevealed changes
  useEffect(() => {
    if (isRevealed && isFlipped) {
      setIsFlipped(false);
      setShowGlow(true);
      if (enableSound) {
        playReveal();
      }
      setTimeout(() => setShowGlow(false), 1000);
    }
  }, [isRevealed, isFlipped, enableSound, playReveal]);

  const handleClick = () => {
    if (!isRevealed && isFlipped) {
      setIsFlipped(false);
      setShowGlow(true);
      if (enableSound) {
        playReveal();
      }
      setTimeout(() => setShowGlow(false), 1000);
    }
    onClick?.();
  };

  return (
    <motion.div
      className={cn(
        'relative cursor-pointer perspective-1000',
        sizeClasses[size],
        className
      )}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Glow effect on reveal */}
      {showGlow && (
        <motion.div
          className="absolute inset-0 rounded-xl z-20 pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0, 0.8, 0],
            scale: [0.8, 1.2, 1.4]
          }}
          transition={{ duration: 1 }}
          style={{
            background: `radial-gradient(circle, hsl(${deckStyle.backSecondaryColor} / 0.6) 0%, transparent 70%)`,
            boxShadow: `0 0 40px hsl(${deckStyle.backSecondaryColor} / 0.5)`
          }}
        />
      )}

      {/* Particle effects on reveal */}
      {showGlow && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full z-20 pointer-events-none"
              style={{
                left: '50%',
                top: '50%',
                background: `hsl(${deckStyle.backSecondaryColor})`
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
              animate={{
                x: Math.cos(i * Math.PI / 4) * 60,
                y: Math.sin(i * Math.PI / 4) * 60,
                opacity: [1, 1, 0],
                scale: [0, 1, 0.5]
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          ))}
        </>
      )}

      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of card */}
        <div
          className={cn(
            'absolute inset-0 rounded-xl overflow-hidden',
            'shadow-lg',
            'backface-hidden',
            isReversed && 'rotate-180'
          )}
          style={{ 
            backfaceVisibility: 'hidden',
            background: deckStyle.frontBgGradient,
            border: `2px solid hsl(${deckStyle.frontBorderColor} / 0.4)`,
            boxShadow: `0 10px 30px hsl(${deckStyle.backPrimaryColor} / 0.3)`
          }}
        >
          {/* Generated image or fallback to symbol */}
          {showGeneratedImage && imageUrl ? (
            <div className="absolute inset-0">
              <img 
                src={imageUrl} 
                alt={card.namePl}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
              {/* Loading indicator when fetching image */}
              {showGeneratedImage && imageLoading ? (
                <div className="animate-pulse">
                  <div className="w-8 h-8 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
                </div>
              ) : (
                <>
                  {/* Card symbol */}
                  <span className={cn(
                    size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-4xl' : 'text-5xl'
                  )}>
                    {card.imageSymbol}
                  </span>
                  
                  {/* Arcana indicator */}
                  <span className={cn(
                    'mt-1 text-muted-foreground',
                    size === 'sm' ? 'text-[0.5rem]' : 'text-[0.625rem]'
                  )}>
                    {card.arcana === 'Major' ? 'Wielkie Arkana' : card.suit}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Decorative corners */}
          <div 
            className="absolute top-1 left-1 w-3 h-3 border-l border-t" 
            style={{ borderColor: `hsl(${deckStyle.frontBorderColor} / 0.4)` }}
          />
          <div 
            className="absolute top-1 right-1 w-3 h-3 border-r border-t" 
            style={{ borderColor: `hsl(${deckStyle.frontBorderColor} / 0.4)` }}
          />
          <div 
            className="absolute bottom-1 left-1 w-3 h-3 border-l border-b" 
            style={{ borderColor: `hsl(${deckStyle.frontBorderColor} / 0.4)` }}
          />
          <div 
            className="absolute bottom-1 right-1 w-3 h-3 border-r border-b" 
            style={{ borderColor: `hsl(${deckStyle.frontBorderColor} / 0.4)` }}
          />

          {/* Reversed indicator */}
          {isReversed && (
            <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-blood/50 flex items-center justify-center">
              <span className="text-[0.5rem] text-foreground">R</span>
            </div>
          )}

          {/* Warning indicator */}
          {card.psychologicalWarning && (
            <div className="absolute bottom-2 right-2 w-4 h-4">
              <span className="text-xs">⚠️</span>
            </div>
          )}
        </div>

        {/* Back of card - styled per deck */}
        <div
          className={cn(
            'absolute inset-0 rounded-xl overflow-hidden',
            'shadow-lg',
            'flex items-center justify-center'
          )}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: getCardBackPattern(deckStyle),
            border: `2px solid hsl(${deckStyle.backSecondaryColor} / 0.4)`,
            boxShadow: `0 10px 30px hsl(${deckStyle.backPrimaryColor} / 0.4)`
          }}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Inner border frame */}
            <div 
              className="absolute inset-4 rounded-lg" 
              style={{ border: `1px solid hsl(${deckStyle.backSecondaryColor} / 0.3)` }}
            />
            <div 
              className="absolute inset-6 rounded" 
              style={{ border: `1px solid hsl(${deckStyle.backSecondaryColor} / 0.15)` }}
            />
            
            {/* Center symbol */}
            <div className="relative z-10" style={{ color: `hsl(${deckStyle.backSecondaryColor} / 0.7)` }}>
              <span className="text-3xl">{deckStyle.backSymbol}</span>
            </div>
            
            {/* Corner symbols */}
            <span 
              className="absolute top-3 left-3 text-xs"
              style={{ color: `hsl(${deckStyle.backSecondaryColor} / 0.4)` }}
            >✦</span>
            <span 
              className="absolute top-3 right-3 text-xs"
              style={{ color: `hsl(${deckStyle.backSecondaryColor} / 0.4)` }}
            >✦</span>
            <span 
              className="absolute bottom-3 left-3 text-xs"
              style={{ color: `hsl(${deckStyle.backSecondaryColor} / 0.4)` }}
            >✦</span>
            <span 
              className="absolute bottom-3 right-3 text-xs"
              style={{ color: `hsl(${deckStyle.backSecondaryColor} / 0.4)` }}
            >✦</span>
            
            {/* Deck name badge */}
            <div 
              className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-[6px] font-display tracking-wider uppercase"
              style={{ 
                background: `hsl(${deckStyle.backPrimaryColor} / 0.8)`,
                color: `hsl(${deckStyle.backSecondaryColor} / 0.8)`,
                border: `1px solid hsl(${deckStyle.backSecondaryColor} / 0.2)`
              }}
            >
              {deckStyle.shortName}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Card details tooltip */}
      {showDetails && isRevealed && !isFlipped && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-50 w-64 p-3 rounded-lg bg-card border shadow-xl"
          style={{ borderColor: `hsl(${deckStyle.frontBorderColor} / 0.2)` }}
        >
          <h4 
            className="font-display text-sm mb-1"
            style={{ color: `hsl(${deckStyle.textColor})` }}
          >
            {card.namePl}
          </h4>
          <p className="text-xs text-muted-foreground mb-2">
            {card.keywords.join(' • ')}
          </p>
          <div className="space-y-1 text-xs">
            <p className="text-foreground">
              <span style={{ color: `hsl(${deckStyle.textColor})` }}>↑</span> {card.meanings.upright}
            </p>
            <p className="text-foreground">
              <span className="text-blood-light">↓</span> {card.meanings.reversed}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
});

export const TarotCard = memo(TarotCardInner);
