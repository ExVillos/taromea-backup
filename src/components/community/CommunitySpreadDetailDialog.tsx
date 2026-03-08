import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Layers, User, Calendar, Sparkles } from 'lucide-react';
import type { Locale } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { CommunitySpread } from '@/hooks/useCommunitySpreads';
import { RatingStars } from './RatingStars';
import { SpreadCommentsSection } from './SpreadCommentsSection';
import { UserProfileDialog } from '@/components/profile/UserProfileDialog';
import { format } from 'date-fns';
import { pl, enUS, de, fr, es, it, ru, uk, pt, sv, nb, nl } from 'date-fns/locale';
import { getTranslatedSpreadName, getTranslatedSpreadDescription, getTranslatedPositions } from '@/utils/communitySpreadTranslations';

const locales: Record<string, Locale> = {
  pl, en: enUS, de, fr, es, it, ru, uk, pt, sv, no: nb, nl
};

interface CommunitySpreadDetailDialogProps {
  spread: CommunitySpread | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUseSpread: (spread: CommunitySpread) => void;
  onToggleFavorite: () => void;
  onRate: (rating: number) => void;
}

export function CommunitySpreadDetailDialog({
  spread,
  open,
  onOpenChange,
  onUseSpread,
  onToggleFavorite,
  onRate
}: CommunitySpreadDetailDialogProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [showProfileDialog, setShowProfileDialog] = useState(false);

  if (!spread) return null;

  const dateLocale = locales[language] || enUS;
  const categoryLabel = spread.category ? t(`communitySpreads.category.${spread.category}`) : '';
  const displayName = getTranslatedSpreadName(spread, language);
  const displayDescription = getTranslatedSpreadDescription(spread, language);
  const displayPositions = getTranslatedPositions(spread, language);

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between pr-8">
              <span className="line-clamp-1">{displayName}</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onToggleFavorite}
                className={cn(
                  'p-2 rounded-full transition-colors',
                  spread.is_favorite 
                    ? 'text-red-500 bg-red-500/10' 
                    : 'text-muted-foreground hover:text-red-400 hover:bg-red-500/10'
                )}
              >
                <Heart 
                  className={cn('w-5 h-5', spread.is_favorite && 'fill-current')} 
                />
              </motion.button>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Meta info */}
            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                {spread.card_count} {t('communitySpreads.cards')}
              </span>
              <button
                className="flex items-center gap-1.5 cursor-pointer hover:text-gold transition-colors"
                onClick={() => {
                  if (spread.user_id) {
                    setProfileUserId(spread.user_id);
                    setShowProfileDialog(true);
                  }
                }}
              >
                <User className="w-4 h-4" />
                {spread.author_display_name}
              </button>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {format(new Date(spread.created_at), 'PP', { locale: dateLocale })}
              </span>
            </div>

            {/* Category badge */}
            {categoryLabel && (
              <Badge variant="outline" className="border-gold/30 text-gold bg-gold/5">
                {categoryLabel}
              </Badge>
            )}

            {/* Rating section */}
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {t('communitySpreads.communityRating')}
                </p>
                <RatingStars
                  rating={spread.rating_avg}
                  size="md"
                  showCount
                  count={spread.rating_count}
                />
              </div>
              {spread.status === 'approved' && (
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">
                    {t('communitySpreads.yourRating')}
                  </p>
                  <RatingStars
                    rating={spread.user_rating || 0}
                    size="md"
                    interactive
                    onRate={onRate}
                  />
                </div>
              )}
            </div>

            {/* Description */}
            {displayDescription && (
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  {t('communitySpreads.description')}
                </h3>
                <p className="text-foreground">{displayDescription}</p>
              </div>
            )}

            {/* Positions */}
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                {t('communitySpreads.positions')}
              </h3>
              <div className="space-y-2">
                {displayPositions.map((position, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-3 p-3 bg-muted/20 rounded-lg border border-gold/10"
                  >
                    <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center shrink-0 border-gold/30 text-gold">
                      {index + 1}
                    </Badge>
                    <div>
                      <p className="font-medium text-foreground">{position.title}</p>
                      {position.description && (
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {position.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Status badge */}
            {spread.status !== 'approved' && (
              <Badge 
                variant="outline"
                className={cn(
                  spread.status === 'pending' && 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10',
                  spread.status === 'rejected' && 'border-red-500/50 text-red-400 bg-red-500/10'
                )}
              >
                {spread.status === 'pending' && t('communitySpreads.pendingApproval')}
                {spread.status === 'rejected' && t('communitySpreads.rejected')}
              </Badge>
            )}

            {spread.status === 'rejected' && spread.rejection_reason && (
              <p className="text-sm text-red-400 bg-red-500/10 p-3 rounded-lg">
                {t('communitySpreads.rejectionReason')}: {spread.rejection_reason}
              </p>
            )}

            {/* Comments section */}
            <SpreadCommentsSection 
              spreadId={spread.id} 
              spreadStatus={spread.status}
            />
          </div>

          {/* Use button */}
          {spread.status === 'approved' && (
            <Button
              variant="mystical"
              size="lg"
              className="w-full"
              onClick={() => onUseSpread(spread)}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              {t('communitySpreads.useSpread')}
            </Button>
          )}
        </DialogContent>
      </Dialog>

      {/* User Profile Dialog */}
      <UserProfileDialog
        userId={profileUserId}
        open={showProfileDialog}
        onOpenChange={(open) => {
          setShowProfileDialog(open);
          if (!open) setProfileUserId(null);
        }}
        currentUser={user || null}
      />
    </>
  );
}
