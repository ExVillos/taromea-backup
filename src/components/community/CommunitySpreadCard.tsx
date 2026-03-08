import { motion } from 'framer-motion';
import { Heart, Layers, User, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { RatingStars } from './RatingStars';
import { CommunitySpread } from '@/hooks/useCommunitySpreads';
import { useLanguage, getLanguageDisplayCode } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { getTranslatedSpreadName, getTranslatedSpreadDescription } from '@/utils/communitySpreadTranslations';

interface CommunitySpreadCardProps {
  spread: CommunitySpread;
  onSelect?: () => void;
  onToggleFavorite?: () => void;
  onRate?: (rating: number) => void;
  delay?: number;
  compact?: boolean;
}

export function CommunitySpreadCard({
  spread,
  onSelect,
  onToggleFavorite,
  onRate,
  delay = 0,
  compact = false
}: CommunitySpreadCardProps) {
  const { t, language } = useLanguage();
  const categoryLabel = spread.category ? t(`communitySpreads.category.${spread.category}`) : '';
  const displayName = getTranslatedSpreadName(spread, language);
  const displayDescription = getTranslatedSpreadDescription(spread, language);
  const originalLang = spread.original_language || 'pl';
  const langLabel = getLanguageDisplayCode(originalLang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={cn(
        'relative bg-card/80 backdrop-blur-sm rounded-xl border border-gold/10',
        'hover:border-gold/30 transition-all duration-300',
        compact ? 'p-3' : 'p-4'
      )}
    >
      {/* Favorite button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite?.();
        }}
        className={cn(
          'absolute top-2 right-2 p-1.5 rounded-full transition-colors',
          spread.is_favorite 
            ? 'text-red-500 bg-red-500/10' 
            : 'text-muted-foreground hover:text-red-400 hover:bg-red-500/10'
        )}
      >
        <Heart 
          className={cn('w-4 h-4', spread.is_favorite && 'fill-current')} 
        />
      </motion.button>

      {/* Content */}
      <div 
        className="cursor-pointer"
        onClick={onSelect}
      >
        <h3 className={cn(
          'font-display text-foreground pr-8 line-clamp-1',
          compact ? 'text-sm' : 'text-base'
        )}>
          {displayName}
        </h3>

        {displayDescription && !compact && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {displayDescription}
          </p>
        )}

        {/* Category + Meta info */}
        <div className={cn(
          'flex items-center gap-2 flex-wrap',
          compact ? 'mt-2' : 'mt-3'
        )}>
          {categoryLabel && (
            <Badge variant="outline" className="text-[0.6rem] px-1.5 py-0 border-gold/20 text-gold bg-gold/5">
              {categoryLabel}
            </Badge>
          )}
          <Badge variant="outline" className="text-[0.6rem] px-1.5 py-0 border-muted-foreground/30 text-muted-foreground bg-muted/30">
            <Globe className="w-2.5 h-2.5 mr-0.5" />
            {langLabel}
          </Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Layers className="w-3 h-3" />
            {spread.card_count} {t('communitySpreads.cards')}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <User className="w-3 h-3" />
            {spread.author_display_name}
          </span>
        </div>

        {/* Rating */}
        <div className={cn('flex items-center justify-between', compact ? 'mt-2' : 'mt-3')}>
          <RatingStars
            rating={spread.rating_avg}
            size="sm"
            showCount
            count={spread.rating_count}
            interactive={!!onRate && spread.status === 'approved'}
            onRate={onRate}
          />

          {spread.user_rating && (
            <span className="text-xs text-gold">
              {t('communitySpreads.yourRating')}: {spread.user_rating}★
            </span>
          )}
        </div>

        {/* Status badge for pending/rejected */}
        {spread.status !== 'approved' && (
          <div className={cn(
            'mt-2 px-2 py-1 rounded-full text-xs inline-block',
            spread.status === 'pending' && 'bg-yellow-500/20 text-yellow-400',
            spread.status === 'rejected' && 'bg-red-500/20 text-red-400'
          )}>
            {spread.status === 'pending' && t('communitySpreads.pendingApproval')}
            {spread.status === 'rejected' && t('communitySpreads.rejected')}
          </div>
        )}
      </div>

      {/* Use button */}
      {!compact && spread.status === 'approved' && (
        <Button
          variant="mystical"
          size="sm"
          className="w-full mt-3"
          onClick={onSelect}
        >
          {t('communitySpreads.useSpread')}
        </Button>
      )}
    </motion.div>
  );
}
