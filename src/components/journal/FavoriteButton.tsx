import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  variant?: 'icon' | 'full';
  className?: string;
}

export function FavoriteButton({ isFavorite, onToggle, variant = 'icon', className }: FavoriteButtonProps) {
  const { t } = useLanguage();

  if (variant === 'icon') {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={cn(
          'p-1 rounded-full transition-all',
          isFavorite 
            ? 'text-gold hover:text-gold/80' 
            : 'text-muted-foreground hover:text-gold',
          className
        )}
        title={isFavorite ? t('journal.removeFromFavorites') : t('journal.addToFavorites')}
      >
        <Star 
          className={cn(
            'w-4 h-4 transition-all',
            isFavorite && 'fill-gold'
          )} 
        />
      </button>
    );
  }

  return (
    <Button
      variant="outline"
      className={cn(
        'w-full',
        isFavorite 
          ? 'text-gold border-gold/30 hover:bg-gold/10' 
          : 'border-gold/20 hover:border-gold/40',
        className
      )}
      onClick={onToggle}
    >
      <Star className={cn('w-4 h-4 mr-2', isFavorite && 'fill-gold')} />
      {isFavorite ? t('journal.removeFromFavorites') : t('journal.addToFavorites')}
    </Button>
  );
}
