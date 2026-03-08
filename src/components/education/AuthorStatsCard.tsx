import { motion } from 'framer-motion';
import { Star, Eye, Heart, FileText, Trophy } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuthorPoints, useAuthorBadges, useUserBadges, AuthorBadge } from '@/hooks/useAuthorPoints';
import { useEffect } from 'react';

interface AuthorStatsCardProps {
  userId?: string;
  compact?: boolean;
}

export function AuthorStatsCard({ userId, compact = false }: AuthorStatsCardProps) {
  const { language, t } = useLanguage();
  const { points, isLoading: pointsLoading } = useAuthorPoints(userId);
  const { badges: allBadges } = useAuthorBadges();
  const { userBadges, checkAndAwardBadges } = useUserBadges(userId);

  // Check for new badges when points update
  useEffect(() => {
    if (points && allBadges.length > 0) {
      checkAndAwardBadges(points, allBadges);
    }
  }, [points, allBadges, checkAndAwardBadges]);

  const getNextBadge = (): { badge: AuthorBadge; progress: number } | null => {
    if (!points || allBadges.length === 0) return null;

    const earnedIds = new Set(userBadges.map(ub => ub.badge_id));
    
    for (const badge of allBadges) {
      if (earnedIds.has(badge.id)) continue;

      let currentValue = 0;
      switch (badge.condition_type) {
        case 'published':
          currentValue = points.published_count;
          break;
        case 'views':
          currentValue = points.total_views;
          break;
        case 'bookmarks':
          currentValue = points.total_bookmarks;
          break;
        case 'points':
          currentValue = points.total_points;
          break;
      }

      const progress = Math.min(100, (currentValue / badge.condition_value) * 100);
      return { badge, progress };
    }

    return null;
  };

  const getBadgeName = (badge: AuthorBadge | undefined) => {
    if (!badge) return '';
    return language === 'pl' ? badge.name_pl : badge.name_en;
  };

  const getBadgeDescription = (badge: AuthorBadge | undefined) => {
    if (!badge) return '';
    return language === 'pl' ? badge.description_pl : badge.description_en;
  };

  const nextBadge = getNextBadge();

  if (pointsLoading) {
    return (
      <div className="animate-pulse bg-card/50 rounded-xl p-4 space-y-3">
        <div className="h-6 bg-muted rounded w-1/3" />
        <div className="h-4 bg-muted rounded w-2/3" />
      </div>
    );
  }

  if (!points) {
    return null;
  }

  if (compact) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <span className="flex items-center gap-1 text-gold">
          <Star className="w-4 h-4" />
          {points.total_points}
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <FileText className="w-3 h-3" />
          {points.published_count}
        </span>
        {userBadges.length > 0 && (
          <div className="flex -space-x-1">
            {userBadges.slice(0, 3).map(ub => (
              <span 
                key={ub.id} 
                className="text-sm"
                title={getBadgeName(ub.badge)}
              >
                {ub.badge?.icon}
              </span>
            ))}
            {userBadges.length > 3 && (
              <span className="text-xs text-muted-foreground">+{userBadges.length - 3}</span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/50 backdrop-blur-sm border border-gold/10 rounded-xl p-4 space-y-4"
    >
      {/* Points Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
            <Star className="w-5 h-5 text-gold" />
          </div>
          <div>
            <div className="text-2xl font-bold text-gold">{points.total_points}</div>
            <div className="text-xs text-muted-foreground">{t('authorStats.points')}</div>
          </div>
        </div>
        <Trophy className="w-8 h-8 text-gold/30" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-muted/30 rounded-lg p-2">
          <FileText className="w-4 h-4 mx-auto mb-1 text-blue-400" />
          <div className="font-semibold text-foreground">{points.published_count}</div>
          <div className="text-xs text-muted-foreground">{t('authorStats.published')}</div>
        </div>
        <div className="bg-muted/30 rounded-lg p-2">
          <Eye className="w-4 h-4 mx-auto mb-1 text-purple-400" />
          <div className="font-semibold text-foreground">{points.total_views}</div>
          <div className="text-xs text-muted-foreground">{t('authorStats.views')}</div>
        </div>
        <div className="bg-muted/30 rounded-lg p-2">
          <Heart className="w-4 h-4 mx-auto mb-1 text-pink-400" />
          <div className="font-semibold text-foreground">{points.total_bookmarks}</div>
          <div className="text-xs text-muted-foreground">{t('authorStats.bookmarks')}</div>
        </div>
      </div>

      {/* Badges */}
      <div className="space-y-2">
        <div className="text-sm font-medium text-foreground">{t('authorStats.badges')}</div>
        {userBadges.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {userBadges.map(ub => (
              <Badge
                key={ub.id}
                variant="outline"
                className="gap-1"
                style={{ borderColor: ub.badge?.color, color: ub.badge?.color }}
              >
                <span>{ub.badge?.icon}</span>
                {getBadgeName(ub.badge)}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{t('authorStats.noBadges')}</p>
        )}
      </div>

      {/* Next Badge Progress */}
      {nextBadge && (
        <div className="space-y-2 pt-2 border-t border-border/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{t('authorStats.nextBadge')}:</span>
            <span className="flex items-center gap-1" style={{ color: nextBadge.badge.color }}>
              {nextBadge.badge.icon}
              {getBadgeName(nextBadge.badge)}
            </span>
          </div>
          <Progress value={nextBadge.progress} className="h-2" />
          <p className="text-xs text-muted-foreground text-center">
            {getBadgeDescription(nextBadge.badge)}
          </p>
        </div>
      )}
    </motion.div>
  );
}
