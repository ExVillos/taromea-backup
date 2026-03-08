import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { TarotCard } from '@/components/TarotCard';
import { allTarotCards } from '@/data/tarotCards';
import { deckStyles } from '@/data/deckStyles';
import { Send, X, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MessageCard {
  cardId: string;
  isReversed: boolean;
  deckStyleId: string;
}

interface CardSelectorDialogProps {
  open: boolean;
  onClose: () => void;
  onSendCards: (cards: MessageCard[]) => void;
}

const MAX_CARDS = 5;

export function CardSelectorDialog({ open, onClose, onSendCards }: CardSelectorDialogProps) {
  const [selectedCards, setSelectedCards] = useState<MessageCard[]>([]);
  const [activeDeckStyle, setActiveDeckStyle] = useState<string>('classic-golden');

  const deckStylesList = useMemo(() => Object.values(deckStyles), []);

  // Group cards by arcana
  const cardGroups = useMemo(() => {
    const major = allTarotCards.filter(c => c.arcana === 'Major');
    const wands = allTarotCards.filter(c => c.suit === 'Wands');
    const cups = allTarotCards.filter(c => c.suit === 'Cups');
    const swords = allTarotCards.filter(c => c.suit === 'Swords');
    const pentacles = allTarotCards.filter(c => c.suit === 'Pentacles');
    
    return { major, wands, cups, swords, pentacles };
  }, []);

  const handleCardSelect = (cardId: string) => {
    const existingIndex = selectedCards.findIndex(c => c.cardId === cardId);
    
    if (existingIndex >= 0) {
      // Remove card
      setSelectedCards(prev => prev.filter(c => c.cardId !== cardId));
    } else if (selectedCards.length < MAX_CARDS) {
      // Add card
      setSelectedCards(prev => [...prev, {
        cardId,
        isReversed: false,
        deckStyleId: activeDeckStyle
      }]);
    }
  };

  const toggleCardReversed = (cardId: string) => {
    setSelectedCards(prev => prev.map(c => 
      c.cardId === cardId ? { ...c, isReversed: !c.isReversed } : c
    ));
  };

  const removeCard = (cardId: string) => {
    setSelectedCards(prev => prev.filter(c => c.cardId !== cardId));
  };

  const handleSend = () => {
    if (selectedCards.length > 0) {
      onSendCards(selectedCards);
      setSelectedCards([]);
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedCards([]);
    onClose();
  };

  const isCardSelected = (cardId: string) => selectedCards.some(c => c.cardId === cardId);

  const renderCardGrid = (cards: typeof allTarotCards) => (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 p-2">
      {cards.map(card => {
        const isSelected = isCardSelected(card.id);
        return (
          <motion.button
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardSelect(card.id)}
            disabled={!isSelected && selectedCards.length >= MAX_CARDS}
            className={cn(
              'relative p-1 rounded-lg transition-all',
              isSelected 
                ? 'ring-2 ring-gold bg-gold/10' 
                : 'hover:bg-gold/5',
              !isSelected && selectedCards.length >= MAX_CARDS && 'opacity-50 cursor-not-allowed'
            )}
          >
            <TarotCard
              card={card}
              isReversed={false}
              isRevealed={true}
              size="xs"
              deckStyleId={activeDeckStyle}
              showDetails={false}
            />
            {isSelected && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold rounded-full flex items-center justify-center text-background text-xs font-bold">
                {selectedCards.findIndex(c => c.cardId === card.id) + 1}
              </div>
            )}
            <p className="text-[9px] text-center text-muted-foreground mt-1 truncate">
              {card.namePl}
            </p>
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col bg-card border-gold/20">
        <DialogHeader>
          <DialogTitle className="text-gold font-display flex items-center justify-between">
            <span>Wybierz karty do wysłania</span>
            <Badge variant="outline" className="border-gold/30 text-gold">
              {selectedCards.length} / {MAX_CARDS}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        {/* Deck style tabs */}
        <Tabs value={activeDeckStyle} onValueChange={setActiveDeckStyle} className="flex-1 flex flex-col min-h-0">
          <TabsList className="w-full flex-wrap h-auto gap-1 bg-transparent p-0 justify-start">
            {deckStylesList.map((style) => (
              <TabsTrigger
                key={style.id}
                value={style.id}
                className="text-xs px-2 py-1 data-[state=active]:bg-gold/20 data-[state=active]:text-gold"
              >
                {style.shortName}
              </TabsTrigger>
            ))}
          </TabsList>

          <ScrollArea className="flex-1 mt-3">
            {deckStylesList.map((style) => (
              <TabsContent key={style.id} value={style.id} className="mt-0 h-full">
                <div className="space-y-4">
                  {/* Major Arcana */}
                  <div>
                    <h4 className="text-xs font-medium text-gold/70 uppercase tracking-wider px-2 mb-2">
                      Wielkie Arkana ({cardGroups.major.length})
                    </h4>
                    {renderCardGrid(cardGroups.major)}
                  </div>

                  {/* Wands */}
                  <div>
                    <h4 className="text-xs font-medium text-gold/70 uppercase tracking-wider px-2 mb-2">
                      Różdżki ({cardGroups.wands.length})
                    </h4>
                    {renderCardGrid(cardGroups.wands)}
                  </div>

                  {/* Cups */}
                  <div>
                    <h4 className="text-xs font-medium text-gold/70 uppercase tracking-wider px-2 mb-2">
                      Kielichy ({cardGroups.cups.length})
                    </h4>
                    {renderCardGrid(cardGroups.cups)}
                  </div>

                  {/* Swords */}
                  <div>
                    <h4 className="text-xs font-medium text-gold/70 uppercase tracking-wider px-2 mb-2">
                      Miecze ({cardGroups.swords.length})
                    </h4>
                    {renderCardGrid(cardGroups.swords)}
                  </div>

                  {/* Pentacles */}
                  <div>
                    <h4 className="text-xs font-medium text-gold/70 uppercase tracking-wider px-2 mb-2">
                      Pentakle ({cardGroups.pentacles.length})
                    </h4>
                    {renderCardGrid(cardGroups.pentacles)}
                  </div>
                </div>
              </TabsContent>
            ))}
          </ScrollArea>
        </Tabs>

        {/* Selected cards footer */}
        <AnimatePresence>
          {selectedCards.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gold/10 pt-3 mt-3"
            >
              <h4 className="text-xs font-medium text-muted-foreground mb-2">
                Wybrane karty:
              </h4>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedCards.map((card) => {
                  const cardData = allTarotCards.find(c => c.id === card.cardId);
                  if (!cardData) return null;
                  
                  return (
                    <motion.div
                      key={card.cardId}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="flex items-center gap-2 bg-gold/10 rounded-lg px-2 py-1.5"
                    >
                      <span className="text-xl">{cardData.imageSymbol}</span>
                      <span className="text-xs text-foreground">{cardData.namePl}</span>
                      <button
                        onClick={() => toggleCardReversed(card.cardId)}
                        className={cn(
                          'p-1 rounded transition-colors',
                          card.isReversed ? 'text-gold bg-gold/20' : 'text-muted-foreground hover:text-foreground'
                        )}
                        title={card.isReversed ? 'Odwrócona' : 'Prosta'}
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeCard(card.cardId)}
                        className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              <Button
                onClick={handleSend}
                className="w-full bg-gold hover:bg-gold/90 text-background"
              >
                <Send className="w-4 h-4 mr-2" />
                Wyślij {selectedCards.length} {selectedCards.length === 1 ? 'kartę' : selectedCards.length < 5 ? 'karty' : 'kart'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}