import { forwardRef, memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

// Flexible interface that works with both static Spread and database PublicSpread
interface SpreadLike {
  id: string;
  name: string;
  cardCount: number;
}

interface SpreadCardProps {
  spread: SpreadLike;
  onClick: () => void;
  delay?: number;
}

const SpreadCardComponent = forwardRef<HTMLDivElement, SpreadCardProps>(
  function SpreadCard({ spread, onClick, delay = 0 }, ref) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay }}
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(
          'relative flex items-center justify-between',
          'rounded-xl cursor-pointer',
          'bg-card/50 backdrop-blur-sm',
          'border border-gold/10 hover:border-gold/30',
          'p-4',
          'transition-all duration-300',
          'hover:bg-card/80',
          'group'
        )}
      >
        {/* Content */}
        <div className="flex-1">
          <h4 className="font-display text-foreground group-hover:text-gold transition-colors">
            {spread.name}
          </h4>
          <p className="text-sm text-muted-foreground mt-0.5">
            {spread.cardCount} {spread.cardCount === 1 ? 'karta' : 
              spread.cardCount < 5 ? 'karty' : 'kart'}
          </p>
        </div>

        {/* Card count badge */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gold font-display">
            {spread.cardCount}
          </span>
          
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
        </div>
      </motion.div>
    );
  }
);

export const SpreadCard = memo(SpreadCardComponent);
