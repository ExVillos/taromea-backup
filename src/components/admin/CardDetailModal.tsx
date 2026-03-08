import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, RefreshCw, ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { GeneratedCard, getCardInfo } from '@/hooks/useGeneratedCards';
import { deckStyles } from '@/data/deckStyles';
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

interface CardDetailModalProps {
  card: GeneratedCard | null;
  allCards: GeneratedCard[];
  isOpen: boolean;
  isDeleting: boolean;
  onClose: () => void;
  onDelete: (cardDbId: string, cardId: string) => Promise<boolean>;
  onRegenerate?: (cardId: string) => void;
  onNavigate: (card: GeneratedCard) => void;
}

export function CardDetailModal({
  card,
  allCards,
  isOpen,
  isDeleting,
  onClose,
  onDelete,
  onRegenerate,
  onNavigate
}: CardDetailModalProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!card) return null;

  const cardInfo = getCardInfo(card.card_id);
  const cardName = cardInfo?.namePl || card.card_id.replace(/_/g, ' ');
  const cardNameEn = cardInfo?.name || card.card_id.replace(/_/g, ' ');
  const deckStyle = deckStyles[card.deck_style_id];
  
  const currentIndex = allCards.findIndex(c => c.id === card.id);
  const prevCard = currentIndex > 0 ? allCards[currentIndex - 1] : null;
  const nextCard = currentIndex < allCards.length - 1 ? allCards[currentIndex + 1] : null;

  const handleDelete = async () => {
    const success = await onDelete(card.id, card.card_id);
    if (success) {
      setShowDeleteConfirm(false);
      onClose();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md p-0 bg-card border-gold/20 overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Navigation arrows */}
          {prevCard && (
            <button
              onClick={() => {
                setImageLoaded(false);
                onNavigate(prevCard);
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          
          {nextCard && (
            <button
              onClick={() => {
                setImageLoaded(false);
                onNavigate(nextCard);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Card image */}
          <div className="relative aspect-[2/3] bg-black/20">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <AnimatePresence mode="wait">
              <motion.img
                key={card.id}
                src={card.image_url}
                alt={cardName}
                className={cn(
                  'w-full h-full object-contain',
                  !imageLoaded && 'opacity-0'
                )}
                initial={{ opacity: 0 }}
                animate={{ opacity: imageLoaded ? 1 : 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onLoad={() => setImageLoaded(true)}
              />
            </AnimatePresence>
          </div>

          {/* Card info */}
          <div className="p-4 space-y-4">
            {/* Title */}
            <div className="text-center">
              <h3 className="font-display text-lg text-foreground">{cardName}</h3>
              <p className="text-xs text-muted-foreground">{cardNameEn}</p>
            </div>

            {/* Meta info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold" />
                  Talia
                </span>
                <span className="text-foreground">
                  {deckStyle?.shortName || card.deck_style_id}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gold" />
                  Data utworzenia
                </span>
                <span className="text-foreground text-xs">
                  {formatDate(card.created_at)}
                </span>
              </div>

              {cardInfo && (
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Arcana</span>
                  <span className="text-foreground">
                    {cardInfo.arcana === 'Major' ? 'Major Arcana' : `Minor Arcana - ${cardInfo.suit}`}
                  </span>
                </div>
              )}
            </div>

            {/* Navigation indicator */}
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>{currentIndex + 1}</span>
              <span>/</span>
              <span>{allCards.length}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {onRegenerate && (
                <Button
                  variant="outline"
                  className="flex-1 border-gold/30 hover:bg-gold/10"
                  onClick={() => onRegenerate(card.card_id)}
                  disabled={isDeleting}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regeneruj
                </Button>
              )}
              
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={isDeleting}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Usuń kartę
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle>Usuń kartę</AlertDialogTitle>
            <AlertDialogDescription>
              Czy na pewno chcesz usunąć kartę "{cardName}"? 
              Ta operacja jest nieodwracalna i usunie obraz z serwera.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">Anuluj</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90"
              disabled={isDeleting}
            >
              {isDeleting ? 'Usuwanie...' : 'Usuń'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
