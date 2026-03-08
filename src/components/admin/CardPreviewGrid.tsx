import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { GeneratedCard, getCardInfo } from '@/hooks/useGeneratedCards';
import { majorArcana, generateMinorArcana } from '@/data/tarotCards';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface CardPreviewGridProps {
  cards: GeneratedCard[];
  isLoading: boolean;
  isDeleting: boolean;
  onDeleteCard: (cardDbId: string, cardId: string) => Promise<boolean>;
  onCardClick: (card: GeneratedCard) => void;
}

type FilterType = 'all' | 'major' | 'minor' | 'wands' | 'cups' | 'swords' | 'pentacles';

export function CardPreviewGrid({
  cards,
  isLoading,
  isDeleting,
  onDeleteCard,
  onCardClick
}: CardPreviewGridProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [cardToDelete, setCardToDelete] = useState<GeneratedCard | null>(null);

  const filterOptions: { value: FilterType; label: string; emoji: string }[] = [
    { value: 'all', label: t('admin.cards.all'), emoji: '🎴' },
    { value: 'major', label: t('admin.cards.major'), emoji: '⭐' },
    { value: 'minor', label: t('admin.cards.minor'), emoji: '🃏' },
    { value: 'wands', label: t('admin.cards.wands'), emoji: '🔥' },
    { value: 'cups', label: t('admin.cards.cups'), emoji: '💧' },
    { value: 'swords', label: t('admin.cards.swords'), emoji: '💨' },
    { value: 'pentacles', label: t('admin.cards.pentacles'), emoji: '🌍' },
  ];

  const majorArcanaIds = useMemo(() => majorArcana.map(c => c.id), []);
  const minorArcanaCards = useMemo(() => generateMinorArcana(), []);

  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      const cardInfo = getCardInfo(card.card_id);
      const cardName = cardInfo?.namePl || card.card_id.replace(/_/g, ' ');
      
      // Search filter
      if (search && !cardName.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }

      // Category filter
      if (filter === 'all') return true;
      if (filter === 'major') return majorArcanaIds.includes(card.card_id);
      if (filter === 'minor') return !majorArcanaIds.includes(card.card_id);
      
      // Suit filters
      const minorCard = minorArcanaCards.find(c => c.id === card.card_id);
      if (minorCard) {
        if (filter === 'wands') return minorCard.suit === 'Wands';
        if (filter === 'cups') return minorCard.suit === 'Cups';
        if (filter === 'swords') return minorCard.suit === 'Swords';
        if (filter === 'pentacles') return minorCard.suit === 'Pentacles';
      }
      
      return false;
    });
  }, [cards, search, filter, majorArcanaIds, minorArcanaCards]);

  const handleDeleteClick = (e: React.MouseEvent, card: GeneratedCard) => {
    e.stopPropagation();
    setCardToDelete(card);
  };

  const confirmDelete = async () => {
    if (cardToDelete) {
      await onDeleteCard(cardToDelete.id, cardToDelete.card_id);
      setCardToDelete(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-sm">{t('admin.cards.noCardsForDeck')}</p>
        <p className="text-xs mt-2">{t('admin.cards.goToGeneration')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('admin.cards.search')}
            className="pl-10 bg-card/50 border-gold/20"
          />
        </div>
        
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs transition-all',
                'border',
                filter === option.value
                  ? 'bg-gold/20 border-gold/50 text-gold'
                  : 'bg-card/50 border-gold/10 text-muted-foreground hover:border-gold/30'
              )}
            >
              <span className="mr-1">{option.emoji}</span>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground">
        {t('admin.cards.showing')}: {filteredCards.length} {t('admin.cards.of')} {cards.length} {t('admin.cards.cardsCount')}
      </p>

      {/* Cards grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredCards.map((card) => {
            const cardInfo = getCardInfo(card.card_id);
            const cardName = cardInfo?.namePl || card.card_id.replace(/_/g, ' ');
            
            return (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={() => onCardClick(card)}
                className={cn(
                  'relative group cursor-pointer',
                  'rounded-lg overflow-hidden',
                  'border border-gold/20 hover:border-gold/50',
                  'bg-card/50 transition-all',
                  isDeleting && 'opacity-50 pointer-events-none'
                )}
              >
                {/* Card image */}
                <div className="aspect-[2/3] relative">
                  <img
                    src={card.image_url}
                    alt={cardName}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="destructive"
                      size="icon"
                      className="w-8 h-8"
                      onClick={(e) => handleDeleteClick(e, card)}
                      disabled={isDeleting}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Card name */}
                <div className="p-2">
                  <p className="text-[0.625rem] text-foreground font-display truncate text-center">
                    {cardName}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredCards.length === 0 && cards.length > 0 && (
        <p className="text-center py-8 text-muted-foreground text-sm">
          {t('admin.cards.noMatchingFilters')}
        </p>
      )}

      {/* Delete confirmation dialog */}
      <AlertDialog open={!!cardToDelete} onOpenChange={() => setCardToDelete(null)}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.cards.deleteCard')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.cards.deleteCardConfirm')} "{cardToDelete ? getCardInfo(cardToDelete.card_id)?.namePl || cardToDelete.card_id.replace(/_/g, ' ') : ''}"? 
              {t('admin.cards.irreversible')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.common.cancel')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              {t('admin.common.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
