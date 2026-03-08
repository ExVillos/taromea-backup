import { useRef, useCallback, memo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { motion } from 'framer-motion';
import { ChevronRight, Sun, Layers, MessageCircle, StickyNote, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JournalEntry } from '@/hooks/useJournal';
import { useLanguage } from '@/contexts/LanguageContext';
import { Checkbox } from '@/components/ui/checkbox';
import { FavoriteButton } from '@/components/journal/FavoriteButton';
import { LazyCardPreview } from '@/components/journal/LazyCardPreview';

interface VirtualizedJournalListProps {
  entries: JournalEntry[];
  isSelectMode: boolean;
  selectedIds: Set<string>;
  onEntryClick: (entry: JournalEntry) => void;
  onToggleSelection: (id: string, e?: React.MouseEvent) => void;
  onToggleFavorite?: (id: string) => void;
}

function VirtualizedJournalListComponent({
  entries,
  isSelectMode,
  selectedIds,
  onEntryClick,
  onToggleSelection,
  onToggleFavorite
}: VirtualizedJournalListProps) {
  const { t, language } = useLanguage();
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: entries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 180,
    overscan: 5,
  });

  const formatDate = useCallback((date: Date) => {
    const locale = language === 'pl' ? 'pl-PL' : 
                   language === 'de' ? 'de-DE' :
                   language === 'fr' ? 'fr-FR' :
                   language === 'es' ? 'es-ES' :
                   language === 'it' ? 'it-IT' :
                   language === 'pt' ? 'pt-PT' :
                   language === 'nl' ? 'nl-NL' :
                   language === 'ru' ? 'ru-RU' :
                   language === 'uk' ? 'uk-UA' :
                   language === 'sv' ? 'sv-SE' :
                   language === 'no' ? 'nb-NO' : 'en-US';
    
    return date.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }, [language]);

  const formatTime = useCallback((date: Date) => {
    return date.toLocaleTimeString(language === 'pl' ? 'pl-PL' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [language]);

  const getEntryIcon = useCallback((entry: JournalEntry) => {
    if (entry.type === 'card-of-day') {
      return <Sun className="w-4 h-4 text-gold" />;
    }
    if (entry.type === 'conversation') {
      return <MessageCircle className="w-4 h-4 text-cosmic-light" />;
    }
    if (entry.type === 'note') {
      return <StickyNote className="w-4 h-4 text-emerald-400" />;
    }
    return <Layers className="w-4 h-4 text-mystic-light" />;
  }, []);

  const getEntryLabel = useCallback((entry: JournalEntry) => {
    if (entry.type === 'card-of-day') return t('journal.cardOfDay');
    if (entry.type === 'conversation') return t('journal.conversations');
    if (entry.type === 'note') return t('journal.notes');
    return t('journal.spreads');
  }, [t]);

  const items = virtualizer.getVirtualItems();

  return (
    <div
      ref={parentRef}
      className="h-[calc(100vh-310px)] overflow-auto"
      style={{ contain: 'strict' }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {items.map((virtualRow) => {
          const entry = entries[virtualRow.index];
          
          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  if (isSelectMode) {
                    onToggleSelection(entry.id);
                  } else {
                    onEntryClick(entry);
                  }
                }}
                className={cn(
                  'relative rounded-xl cursor-pointer mx-0.5 mb-3',
                  'bg-card/50 backdrop-blur-sm',
                  'border border-gold/10 hover:border-gold/30',
                  'p-4',
                  'transition-all duration-300',
                  'hover:bg-card/80',
                  'group',
                  isSelectMode && selectedIds.has(entry.id) && 'border-gold/50 bg-gold/10'
                )}
              >
                <div className="flex items-start gap-3">
                  {isSelectMode && (
                    <div 
                      className="pt-1"
                      onClick={(e) => onToggleSelection(entry.id, e)}
                    >
                      <Checkbox
                        checked={selectedIds.has(entry.id)}
                        className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      {getEntryIcon(entry)}
                      <p className="text-xs text-muted-foreground">
                        {formatDate(entry.date)} • {formatTime(entry.date)}
                      </p>
                      <span className={cn(
                        'text-[0.625rem] px-2 py-0.5 rounded-full',
                        entry.type === 'card-of-day' && 'bg-gold/20 text-gold',
                        entry.type === 'conversation' && 'bg-cosmic/20 text-cosmic-light',
                        entry.type === 'note' && 'bg-emerald-500/20 text-emerald-400',
                        (!entry.type || entry.type === 'spread') && 'bg-mystic/20 text-mystic-light'
                      )}>
                        {getEntryLabel(entry)}
                      </span>
                      {entry.isFavorite && (
                        <Star className="w-3 h-3 text-gold fill-gold" />
                      )}
                    </div>
                    <h4 className="font-display text-foreground group-hover:text-gold transition-colors">
                      {entry.spreadName}
                    </h4>
                    {entry.type === 'note' ? (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {entry.notes}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {entry.question}
                      </p>
                    )}
                    
                    {/* Lazy loaded card previews */}
                    {entry.cards.length > 0 && (
                      <LazyCardPreview entry={entry} />
                    )}
                  </div>
                  
                  {!isSelectMode && (
                    <div className="flex items-center gap-1">
                      {onToggleFavorite && (
                        <FavoriteButton
                          isFavorite={entry.isFavorite || false}
                          onToggle={() => onToggleFavorite(entry.id)}
                        />
                      )}
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-gold transition-colors" />
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const VirtualizedJournalList = memo(VirtualizedJournalListComponent);
