import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Trash2, Edit, Sun, Layers, Filter, MessageCircle, Search, MessageSquarePlus, CalendarDays, List, Plus, StickyNote, Heart, CheckSquare, X, Crown, ChevronRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JournalEntry } from '@/hooks/useJournal';
import { useLanguage } from '@/contexts/LanguageContext';
import { ConversationRenderer } from '@/components/journal/ConversationRenderer';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { JournalCalendar } from '@/components/journal/JournalCalendar';
import { FavoriteButton } from '@/components/journal/FavoriteButton';
import { NoteEditorModal } from '@/components/journal/NoteEditorModal';
import { LazyCardPreview } from '@/components/journal/LazyCardPreview';
import { Checkbox } from '@/components/ui/checkbox';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { parseLegacyCardNames } from '@/utils/cardNameParser';
import { getTranslatedSpreadName } from '@/utils/journalTranslation';
import { useSubscription } from '@/hooks/useSubscription';
import { AstroContextBadge } from '@/components/journal/AstroContextBadge';
import { AstroContextDetail } from '@/components/journal/AstroContextDetail';
import { UpgradeModal } from '@/components/premium/UpgradeModal';

type FilterType = 'all' | 'favorites' | 'notes' | 'card-of-day' | 'spread' | 'conversation';
type ViewMode = 'list' | 'calendar';

interface JournalViewProps {
  entries: JournalEntry[];
  onUpdateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  onDeleteEntry: (id: string) => void;
  onContinueConversation?: (entry: JournalEntry) => void;
  onToggleFavorite?: (id: string) => void;
  onCreateNote?: (title: string, content: string) => Promise<string>;
}

export function JournalView({ entries, onUpdateEntry, onDeleteEntry, onContinueConversation, onToggleFavorite, onCreateNote }: JournalViewProps) {
  const { t, language } = useLanguage();
  const { isPremium, canUseFeature, getLimits } = useSubscription();
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [editingNote, setEditingNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  // Multi-select state
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Card preview state
  const [previewCardId, setPreviewCardId] = useState<string | null>(null);
  const [previewCardReversed, setPreviewCardReversed] = useState(false);
  const [previewCardPosition, setPreviewCardPosition] = useState<string | undefined>();

  // Back button handling for sheet
  const closedByPopStateRef = useRef(false);

  useEffect(() => {
    if (!selectedEntry) return;

    window.history.pushState({ journalDetail: true }, '');
    closedByPopStateRef.current = false;

    const handlePopState = () => {
      closedByPopStateRef.current = true;
      setSelectedEntry(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [selectedEntry]);

  const handleSheetClose = useCallback(() => {
    if (closedByPopStateRef.current) {
      // Already handled by popstate, just reset
      closedByPopStateRef.current = false;
      return;
    }
    // Manual close (X, overlay) - trigger popstate by going back
    window.history.back();
  }, []);
  
  // Premium: limit entries for free users
  const canViewCalendar = canUseFeature('calendar_view');
  const limits = getLimits();
  const journalLimit = limits.journal_entries;
  
  
  // Limit entries for free users
  const visibleEntries = useMemo(() => {
    if (isPremium) return entries;
    return entries.slice(0, journalLimit);
  }, [entries, isPremium, journalLimit]);
  
  const hiddenEntriesCount = entries.length - visibleEntries.length;

  // Filter and search entries
  const filteredEntries = useMemo(() => {
    let result = visibleEntries;
    
    // Apply filter
    if (activeFilter === 'favorites') {
      result = result.filter(e => e.isFavorite);
    } else if (activeFilter === 'notes') {
      result = result.filter(e => e.type === 'note');
    } else if (activeFilter !== 'all') {
      result = result.filter(e => e.type === activeFilter);
    }
    
    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(e => 
        e.spreadName.toLowerCase().includes(query) ||
        e.question.toLowerCase().includes(query) ||
        e.cards.some(c => c.toLowerCase().includes(query)) ||
        (e.notes && e.notes.toLowerCase().includes(query)) ||
        (e.aiAnalysis && e.aiAnalysis.toLowerCase().includes(query))
      );
    }
    
    return result;
  }, [entries, activeFilter, searchQuery]);

  // Multi-select handlers (after filteredEntries is defined)
  const toggleSelectMode = useCallback(() => {
    setIsSelectMode(prev => !prev);
    setSelectedIds(new Set());
  }, []);

  const toggleEntrySelection = useCallback((id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedIds(new Set(filteredEntries.map(e => e.id)));
  }, [filteredEntries]);

  const deselectAll = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const handleBulkDelete = useCallback(() => {
    selectedIds.forEach(id => onDeleteEntry(id));
    setSelectedIds(new Set());
    setIsSelectMode(false);
    setShowDeleteConfirm(false);
  }, [selectedIds, onDeleteEntry]);

  const filterCounts = useMemo(() => ({
    all: entries.length,
    favorites: entries.filter(e => e.isFavorite).length,
    notes: entries.filter(e => e.type === 'note').length,
    'card-of-day': entries.filter(e => e.type === 'card-of-day').length,
    spread: entries.filter(e => e.type === 'spread' || !e.type).length,
    conversation: entries.filter(e => e.type === 'conversation').length
  }), [entries]);

  const formatDate = (date: Date) => {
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
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(language === 'pl' ? 'pl-PL' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDeleteEntry = (id: string) => {
    onDeleteEntry(id);
    setSelectedEntry(null);
  };

  const handleSaveNote = () => {
    if (selectedEntry) {
      onUpdateEntry(selectedEntry.id, { notes: editingNote });
      setSelectedEntry(prev => prev ? { ...prev, notes: editingNote } : null);
      setIsEditing(false);
    }
  };

  const handleCardClick = (cardId: string, isReversed: boolean, positionName?: string) => {
    setPreviewCardId(cardId);
    setPreviewCardReversed(isReversed);
    setPreviewCardPosition(positionName);
  };

  const getEntryIcon = (entry: JournalEntry) => {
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
  };

  const getEntryLabel = (entry: JournalEntry) => {
    if (entry.type === 'card-of-day') return t('journal.cardOfDay');
    if (entry.type === 'conversation') return t('journal.conversations');
    if (entry.type === 'note') return t('journal.notes');
    return t('journal.spreads');
  };

  const handleCreateNote = async (title: string, content: string) => {
    if (onCreateNote) {
      await onCreateNote(title, content);
    }
  };

  const handleEmojiInsert = (emoji: string) => {
    setEditingNote(prev => prev + emoji);
  };

  // Check if entry has rich conversation data
  const hasConversationData = (entry: JournalEntry) => {
    return entry.conversationData && entry.conversationData.messages && entry.conversationData.messages.length > 0;
  };

  // Render cards from legacy format (string names) with visual illustrations
  const renderLegacyCardIllustrations = (entry: JournalEntry) => {
    const deckStyleId = entry.deckStyleId || 'classic-golden';
    const parsedCards = parseLegacyCardNames(entry.cards);
    
    // If no cards could be parsed, fallback to text tags
    if (parsedCards.length === 0) {
      return (
        <div className="flex flex-wrap gap-2">
          {entry.cards.map((cardName, i) => (
            <span
              key={i}
              className="text-sm px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20"
            >
              {cardName}
            </span>
          ))}
        </div>
      );
    }
    
    return (
      <div className="flex flex-wrap gap-2 justify-center">
        {parsedCards.slice(0, 5).map((cardData, i) => {
          const card = getCardById(cardData.cardId);
          if (!card) return null;
          
          return (
            <motion.div
              key={i}
              className="cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.stopPropagation();
                handleCardClick(cardData.cardId, cardData.isReversed);
              }}
            >
              <TarotCard
                card={card}
                isReversed={cardData.isReversed}
                isRevealed={true}
                size="xs"
                deckStyleId={deckStyleId}
                showGeneratedImage
              />
            </motion.div>
          );
        })}
        {parsedCards.length > 5 && (
          <div className="flex items-center justify-center w-12 h-16 rounded-lg bg-gold/10 text-gold text-xs">
            +{parsedCards.length - 5}
          </div>
        )}
      </div>
    );
  };

  // Render cards from conversation data with visual illustrations
  const renderConversationCards = (entry: JournalEntry) => {
    if (!entry.conversationData?.messages) return null;
    
    // Collect all unique cards from all messages
    const allCards = entry.conversationData.messages
      .filter(m => m.cards && m.cards.length > 0)
      .flatMap(m => m.cards || []);
    
    if (allCards.length === 0) return null;

    const deckStyleId = entry.deckStyleId || 'classic-golden';

    return (
      <div className="flex flex-wrap gap-2 justify-center">
        {allCards.slice(0, 5).map((cardData, i) => {
          const card = getCardById(cardData.cardId);
          if (!card) return null;
          
          return (
            <motion.div
              key={i}
              className="cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => handleCardClick(cardData.cardId, cardData.isReversed, cardData.positionName)}
            >
              <TarotCard
                card={card}
                isReversed={cardData.isReversed}
                isRevealed={true}
                size="xs"
                deckStyleId={deckStyleId}
                showGeneratedImage
              />
            </motion.div>
          );
        })}
        {allCards.length > 5 && (
          <div className="flex items-center justify-center w-12 h-16 rounded-lg bg-gold/10 text-gold text-xs">
            +{allCards.length - 5}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1">
      <div className="flex items-center justify-between px-4">
        <PageHeader 
          title={t('journal.title')} 
          subtitle={`${filteredEntries.length} ${t('journal.ofEntries')} ${entries.length} ${t('journal.entriesWord')}`}
        />
        <div className="flex items-center gap-1">
          {onCreateNote && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNoteModalOpen(true)}
              className="h-9 w-9"
              title={t('journal.newNote')}
            >
              <Plus className="h-5 w-5 text-gold" />
            </Button>
          )}
          {entries.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSelectMode}
              className={cn("h-9 w-9", isSelectMode && "text-gold")}
              title={t('journal.selectMode')}
            >
              <CheckSquare className="h-5 w-5" />
            </Button>
          )}
          {entries.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (canViewCalendar) {
                  setViewMode(viewMode === 'list' ? 'calendar' : 'list');
                } else {
                  setShowUpgradeModal(true);
                }
              }}
              className="h-9 w-9 relative"
              title={viewMode === 'list' ? t('journal.calendarView') : t('journal.listView')}
            >
              {viewMode === 'list' ? (
                <CalendarDays className="h-5 w-5 text-gold" />
              ) : (
                <List className="h-5 w-5 text-gold" />
              )}
              {!canViewCalendar && viewMode === 'list' && (
                <Crown className="absolute -top-1 -right-1 w-3 h-3 text-gold" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Premium limit notice */}
      {hiddenEntriesCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 p-3 rounded-xl bg-gold/10 border border-gold/20"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-gold" />
              <span className="text-sm text-foreground">
                {hiddenEntriesCount} {t('journal.hiddenEntries')}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-gold text-xs"
              onClick={() => setShowUpgradeModal(true)}
            >
              {t('journal.unlock')}
            </Button>
          </div>
        </motion.div>
      )}

      {/* Upgrade Modal */}
      <UpgradeModal 
        open={showUpgradeModal} 
        onOpenChange={setShowUpgradeModal}
        feature="calendar_view"
      />

      {/* Multi-select action bar */}
      <AnimatePresence>
        {isSelectMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="sticky top-0 z-20 mx-4 mb-2 px-3 py-2 rounded-xl bg-card/90 backdrop-blur-md border border-gold/20 flex flex-wrap items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSelectMode}
                className="h-7 w-7 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {selectedIds.size} {t('journal.selected')}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {selectedIds.size < filteredEntries.length ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={selectAll}
                  className="h-7 px-2 text-xs whitespace-nowrap"
                >
                  {t('journal.selectAll')}
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={deselectAll}
                  className="h-7 px-2 text-xs whitespace-nowrap"
                >
                  {t('journal.clearSelection')}
                </Button>
              )}
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={selectedIds.size === 0}
                className="h-7 px-2 text-xs whitespace-nowrap"
              >
                <Trash2 className="h-3 w-3 mr-1" />
                ({selectedIds.size})
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-4">
        {/* Calendar View */}
        {viewMode === 'calendar' && entries.length > 0 && (
          <JournalCalendar
            entries={entries}
            onSelectEntry={(entry) => {
              setSelectedEntry(entry);
              setEditingNote(entry.notes);
            }}
            onViewModeChange={() => setViewMode('list')}
          />
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <>
            {/* Search bar */}
            {entries.length > 0 && (
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={t('journal.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-card/50 border-gold/20 focus:border-gold/50"
                />
              </div>
            )}

            {/* Filter dropdown */}
            {entries.length > 0 && (
              <div className="mb-4">
                <Select value={activeFilter} onValueChange={(v) => setActiveFilter(v as FilterType)}>
                  <SelectTrigger className="w-full bg-card/50 border-gold/20 focus:border-gold/50">
                    <SelectValue placeholder={t('journal.filterBy')} />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gold/20">
                    <SelectItem value="all">
                      <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-gold" />
                        <span>{t('journal.all')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts.all})</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="favorites">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-amber-400" />
                        <span>{t('journal.favorites')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts.favorites})</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="notes">
                      <div className="flex items-center gap-2">
                        <StickyNote className="w-4 h-4 text-emerald-400" />
                        <span>{t('journal.notesFilter')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts.notes})</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="card-of-day">
                      <div className="flex items-center gap-2">
                        <Sun className="w-4 h-4 text-gold" />
                        <span>{t('journal.cardOfDay')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts['card-of-day']})</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="spread">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-mystic-light" />
                        <span>{t('journal.spreads')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts.spread})</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="conversation">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-cosmic-light" />
                        <span>{t('journal.conversations')}</span>
                        <span className="text-xs text-muted-foreground">({filterCounts.conversation})</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {entries.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">📔</div>
                <h3 className="font-display text-lg text-gold mb-2">
                  {t('journal.empty')}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                  {t('journal.emptyDesc')}
                </p>
              </motion.div>
            ) : filteredEntries.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="font-display text-lg text-muted-foreground mb-2">
                  {t('journal.noResults')}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {t('journal.noResultsDesc')}
                </p>
              </motion.div>
            ) : (
              <div className="space-y-3">
                {filteredEntries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    onClick={() => {
                      if (isSelectMode) {
                        toggleEntrySelection(entry.id);
                      } else {
                        setSelectedEntry(entry);
                        setEditingNote(entry.notes);
                      }
                    }}
                    className={cn(
                      'relative rounded-xl cursor-pointer',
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
                          onClick={(e) => toggleEntrySelection(entry.id, e)}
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
                          {entry.astroContext && (
                            <AstroContextBadge context={entry.astroContext} />
                          )}
                        </div>
                        <h4 className="font-display text-foreground group-hover:text-gold transition-colors">
                          {getTranslatedSpreadName(entry, language, t)}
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
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Note editor modal */}
      <NoteEditorModal
        open={noteModalOpen}
        onOpenChange={setNoteModalOpen}
        onSave={handleCreateNote}
      />

      {/* Entry detail sheet - full screen view */}
      <Sheet open={!!selectedEntry} onOpenChange={(open) => { if (!open) handleSheetClose(); }}>
        <SheetContent 
          side="bottom" 
          className="h-[95vh] bg-card border-gold/20 rounded-t-2xl flex flex-col p-0"
        >
          {/* Sticky header */}
          <SheetHeader className="sticky top-0 bg-card px-6 pt-6 pb-4 border-b border-gold/10 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {selectedEntry && getEntryIcon(selectedEntry)}
                <SheetTitle className="font-display text-gold">
                  {selectedEntry && getTranslatedSpreadName(selectedEntry, language, t)}
                </SheetTitle>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedEntry(null)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            {selectedEntry && (
              <p className="text-xs text-muted-foreground">
                {formatDate(selectedEntry.date)} • {formatTime(selectedEntry.date)}
              </p>
            )}
          </SheetHeader>

          {selectedEntry && (
            <>
              {/* Scrollable content */}
              <ScrollArea className="flex-1 px-6">
                <div className="py-4 space-y-4">
                  {/* Rich conversation display or legacy display */}
                  {hasConversationData(selectedEntry) ? (
                    <div className="space-y-4">
                      {/* Full conversation flow - no height limit */}
                      <ConversationRenderer
                        conversationData={selectedEntry.conversationData!}
                        deckStyleId={selectedEntry.deckStyleId || 'classic-golden'}
                        mentorId={selectedEntry.mentorId}
                        onCardClick={handleCardClick}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Question */}
                      <div className="bg-card/50 rounded-lg p-3 border border-gold/10">
                        <p className="text-sm text-foreground italic">
                          "{selectedEntry.question}"
                        </p>
                      </div>

                      {/* Cards - legacy format */}
                      {selectedEntry.cards.length > 0 && (
                        <div>
                          <h4 className="text-xs font-display text-muted-foreground mb-2">
                            {t('journal.cards')}
                          </h4>
                          {renderLegacyCardIllustrations(selectedEntry)}
                        </div>
                      )}

                      {/* Interpretation - legacy format */}
                      {selectedEntry.aiAnalysis && (
                        <div className="bg-cosmic/10 rounded-lg p-3 border border-cosmic/20">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg">✨</span>
                            <span className="text-xs font-display text-cosmic-light">
                              {t('journal.aiAnalysis')}
                            </span>
                          </div>
                          <p className="text-sm text-foreground whitespace-pre-wrap">
                            {selectedEntry.aiAnalysis}
                          </p>
                        </div>
                      )}
                    </>
                  )}

                  {/* Astro context */}
                  {selectedEntry.astroContext && (
                    <AstroContextDetail context={selectedEntry.astroContext} />
                  )}

                  {/* Notes - always show */}
                  <div className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-display text-muted-foreground">
                        {t('journal.notes')}
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditing(!isEditing)}
                        className="h-7 px-2"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        {isEditing ? t('common.cancel') : t('common.edit')}
                      </Button>
                    </div>
                    
                    {isEditing ? (
                      <div className="space-y-2 p-1">
                        <Textarea
                          value={editingNote}
                          onChange={(e) => setEditingNote(e.target.value)}
                          className="min-h-[100px] bg-card/50 border-gold/20"
                          placeholder={t('journal.editNotes')}
                        />
                        <Button
                          variant="mystical"
                          size="sm"
                          onClick={handleSaveNote}
                          className="w-full"
                        >
                          {t('common.save')}
                        </Button>
                      </div>
                    ) : (
                      <div className="bg-card/50 rounded-lg p-3 border border-gold/10">
                        <p className="text-sm text-foreground whitespace-pre-wrap">
                          {selectedEntry.notes || t('journal.noNotesPlaceholder')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollArea>

              {/* Sticky footer with actions */}
              <div className="sticky bottom-0 bg-card px-6 py-4 border-t border-gold/10 space-y-2">
                {/* Favorite button */}
                {onToggleFavorite && (
                  <FavoriteButton
                    isFavorite={selectedEntry.isFavorite || false}
                    onToggle={() => onToggleFavorite(selectedEntry.id)}
                    variant="full"
                  />
                )}

                {/* Continue conversation button - only for conversation entries with data */}
                {selectedEntry.type === 'conversation' && hasConversationData(selectedEntry) && onContinueConversation && (
                  <Button
                    variant="mystical"
                    className="w-full"
                    onClick={() => {
                    setSelectedEntry(null);
                      onContinueConversation(selectedEntry);
                    }}
                  >
                    <MessageSquarePlus className="w-4 h-4 mr-2" />
                    {t('journal.continueConversation')}
                  </Button>
                )}

                {/* Delete button */}
                <Button
                  variant="outline"
                  className="w-full text-blood-light border-blood/30 hover:bg-blood/10"
                  onClick={() => handleDeleteEntry(selectedEntry.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  {t('journal.delete')}
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Card preview dialog */}
      <EnhancedCardPreviewDialog
        cardId={previewCardId}
        isReversed={previewCardReversed}
        positionName={previewCardPosition}
        deckStyleId={selectedEntry?.deckStyleId || 'classic-golden'}
        showAIAnalysis={false}
        onClose={() => setPreviewCardId(null)}
      />

      {/* Bulk delete confirmation dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">
              {t('journal.deleteSelectedTitle')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t('journal.deleteSelectedDesc').replace('{count}', String(selectedIds.size))}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">
              {t('common.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-blood hover:bg-blood-dark"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              {t('common.delete')} ({selectedIds.size})
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
