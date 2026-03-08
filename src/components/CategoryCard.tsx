import { forwardRef, memo } from 'react';
import { motion } from 'framer-motion';
import { SpreadCategory } from '@/data/spreads';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: SpreadCategory;
  onClick: () => void;
  delay?: number;
}

const CategoryCardInner = forwardRef<HTMLDivElement, CategoryCardProps>(
  function CategoryCardInner({ category, onClick, delay = 0 }, ref) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(
          'relative overflow-hidden rounded-2xl cursor-pointer',
          'bg-gradient-to-br from-card to-night-light',
          'border border-gold/20 hover:border-gold/40',
          'p-6 min-h-[140px]',
          'transition-all duration-300',
          'hover:shadow-[0_0_30px_hsl(var(--gold)/0.2)]'
        )}
      >
        {/* Background gradient overlay */}
        <div className={cn(
          'absolute inset-0 opacity-20',
          `bg-gradient-to-br ${category.color}`
        )} />
        
        {/* Icon */}
        <div className="relative z-10 mb-3">
          <span className="text-4xl">{category.icon}</span>
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          <h3 className="font-display text-lg text-gold mb-1">
            {category.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {category.description}
          </p>
        </div>

        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
          <div className="absolute top-4 right-4 w-full h-full border-t-2 border-r-2 border-gold rounded-tr-2xl" />
        </div>
      </motion.div>
    );
  }
);

export const CategoryCard = memo(CategoryCardInner);
