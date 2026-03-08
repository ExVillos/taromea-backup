import { memo } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/UserAvatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { CMSContent, CMSCategory } from '@/hooks/useContent';
import { cn } from '@/lib/utils';

interface ContentCardProps {
  content: CMSContent;
  category?: CMSCategory | null;
  authorName?: string;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  onClick?: () => void;
  onAuthorClick?: (authorId: string, authorName: string) => void;
  showStatus?: boolean;
}

function ContentCardComponent({
  content,
  category,
  authorName,
  isBookmarked,
  onToggleBookmark,
  onClick,
  onAuthorClick,
  showStatus
}: ContentCardProps) {
  const { language, t } = useLanguage();

  const getLocalizedText = (field: Record<string, string> | null | undefined) => {
    if (!field) return '';
    return field[language] || field['pl'] || field['en'] || Object.values(field)[0] || '';
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(language === 'pl' ? 'pl-PL' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const statusColors: Record<string, string> = {
    published: 'bg-green-500/20 text-green-400 border-green-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    draft: 'bg-muted text-muted-foreground border-muted',
    archived: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      published: t('content.published'),
      pending: t('content.pending'),
      draft: t('content.draft'),
      archived: t('content.archived')
    };
    return statusMap[status] || status;
  };

  const handleAuthorClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAuthorClick && content.author?.id && content.author?.display_name) {
      onAuthorClick(content.author.id, content.author.display_name);
    }
  };

  const displayAuthorName = authorName || content.author?.display_name;
  const isAuthorClickable = onAuthorClick && content.author?.id && content.author?.display_name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-card/50 backdrop-blur-sm border border-gold/10 rounded-xl overflow-hidden hover:border-gold/30 transition-all cursor-pointer"
      onClick={onClick}
    >
      {content.featured_image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={content.featured_image}
            alt={getLocalizedText(content.title)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            {category && (
              <Badge variant="outline" className="text-xs mb-2 border-gold/30 text-gold">
                {getLocalizedText(category.name)}
              </Badge>
            )}
            <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-gold transition-colors">
              {getLocalizedText(content.title)}
            </h3>
          </div>
          {onToggleBookmark && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "shrink-0 h-8 w-8",
                isBookmarked ? "text-red-500" : "text-muted-foreground hover:text-red-500"
              )}
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark();
              }}
            >
              <Heart className={cn("w-4 h-4", isBookmarked && "fill-current")} />
            </Button>
          )}
        </div>

        {getLocalizedText(content.excerpt) && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {getLocalizedText(content.excerpt)}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
          <div className="flex items-center gap-3">
            {displayAuthorName && (
              <span 
                className={cn(
                  "flex items-center gap-1.5",
                  isAuthorClickable && "hover:text-gold cursor-pointer transition-colors"
                )}
                onClick={isAuthorClickable ? handleAuthorClick : undefined}
              >
                <UserAvatar
                  avatarUrl={content.author?.avatar_url}
                  displayName={displayAuthorName}
                  size="xs"
                />
                <span className="truncate max-w-[100px]">{displayAuthorName}</span>
              </span>
            )}
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {content.view_count || 0}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(content.published_at || content.created_at)}
            </span>
          </div>
          {showStatus && content.status && (
            <Badge className={cn("text-xs", statusColors[content.status])}>
              {getStatusLabel(content.status)}
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export const ContentCard = memo(ContentCardComponent);