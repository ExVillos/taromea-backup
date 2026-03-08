import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Trash2,
  RefreshCw,
  BookOpen,
  Search,
  Filter,
  UserCircle,
  CheckSquare,
  Square,
  Copy,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useJournalModeration, ModerationEntry } from '@/hooks/useJournalModeration';
import { guides } from '@/data/guides';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { ConversationRenderer } from '@/components/journal/ConversationRenderer';

interface JournalModerationViewProps {
  onBack: () => void;
}

export function JournalModerationView({ onBack }: JournalModerationViewProps) {
  const { t, language } = useLanguage();
  const { 
    entries, 
    isLoading, 
    totalCount,
    fetchEntries, 
    deleteEntry,
    deleteBulkEntries,
    deleteDuplicates,
    getEntryStats
  } = useJournalModeration();

  const [selectedEntry, setSelectedEntry] = useState<ModerationEntry | null>(null);
  const [showDetailSheet, setShowDetailSheet] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);
  const [showDuplicateDeleteConfirm, setShowDuplicateDeleteConfirm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  
  // Multi-select state
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 25;

  useEffect(() => {
    fetchEntries({
      searchQuery: searchQuery || undefined,
      entryType: filterType !== 'all' ? filterType : undefined
    }, currentPage, pageSize);
  }, [currentPage]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery, filterType]);

  const handleSearch = () => {
    setCurrentPage(0);
    fetchEntries({
      searchQuery: searchQuery || undefined,
      entryType: filterType !== 'all' ? filterType : undefined
    }, 0, pageSize);
  };

  const handleViewEntry = (entry: ModerationEntry) => {
    if (isSelectMode) {
      toggleSelection(entry.id);
      return;
    }
    setSelectedEntry(entry);
    setShowDetailSheet(true);
  };

  const handleDeleteEntry = (entry: ModerationEntry, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedEntry(entry);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteEntry = async () => {
    if (!selectedEntry) return;
    await deleteEntry(selectedEntry.id);
    setShowDeleteConfirm(false);
    setSelectedEntry(null);
    setShowDetailSheet(false);
  };

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const selectAll = () => {
    setSelectedIds(new Set(entries.map(e => e.id)));
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selectedIds);
    await deleteBulkEntries(ids);
    setShowBulkDeleteConfirm(false);
    setSelectedIds(new Set());
    setIsSelectMode(false);
  };

  const handleDeleteDuplicates = async () => {
    await deleteDuplicates();
    setShowDuplicateDeleteConfirm(false);
  };

  const exitSelectMode = () => {
    setIsSelectMode(false);
    setSelectedIds(new Set());
  };

  const getEntryTypeLabel = (type: string): string => {
    switch (type) {
      case 'spread': return t('admin.journalModeration.typeSpread');
      case 'card_of_day': return t('admin.journalModeration.typeCardOfDay');
      case 'chat': return t('admin.journalModeration.typeChat');
      default: return type;
    }
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString(language === 'pl' ? 'pl-PL' : 'en-US');
  };

  const formatDateTime = (dateStr: string): string => {
    return new Date(dateStr).toLocaleString(language === 'pl' ? 'pl-PL' : 'en-US');
  };

  const stats = getEntryStats();
  const guide = selectedEntry?.guide_id 
    ? guides.find(g => g.id === selectedEntry.guide_id) 
    : null;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.journalModeration.title')} onBack={onBack} />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
              <p className="text-lg font-display text-gold">{totalCount}</p>
              <p className="text-[0.625rem] text-muted-foreground">{t('admin.journalModeration.statsTotal')}</p>
            </div>
            <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
              <p className="text-lg font-display text-cosmic">{stats.byType['spread'] || 0}</p>
              <p className="text-[0.625rem] text-muted-foreground">{t('admin.journalModeration.statsSpreads')}</p>
            </div>
            <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
              <p className="text-lg font-display text-mystic">{stats.byType['card_of_day'] || 0}</p>
              <p className="text-[0.625rem] text-muted-foreground">{t('admin.journalModeration.statsCardOfDay')}</p>
            </div>
          </div>

          {/* Search and filters */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('admin.journalModeration.search')}
                  className="pl-9 bg-card/50 border-gold/20"
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button
                onClick={() => setShowFilters(!showFilters)}
                variant="outline"
                size="icon"
                className="border-gold/20"
              >
                <Filter className="w-4 h-4" />
              </Button>
              <Button
                onClick={handleSearch}
                variant="outline"
                className="border-gold/20"
              >
                {t('admin.journalModeration.searchBtn')}
              </Button>
            </div>

            {showFilters && (
              <div className="p-3 rounded-xl bg-card/50 border border-gold/10 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{t('admin.journalModeration.filterType')}</span>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="flex-1 h-8 bg-transparent border-gold/20 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('admin.journalModeration.filterAll')}</SelectItem>
                      <SelectItem value="spread">{t('admin.journalModeration.filterSpread')}</SelectItem>
                      <SelectItem value="card_of_day">{t('admin.journalModeration.filterCardOfDay')}</SelectItem>
                      <SelectItem value="chat">{t('admin.journalModeration.filterChat')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <Button
              onClick={() => fetchEntries()}
              variant="outline"
              size="sm"
              className="flex-1 border-gold/20"
              disabled={isLoading}
            >
              <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
              {t('admin.journalModeration.refresh')}
            </Button>
            <Button
              onClick={() => setShowDuplicateDeleteConfirm(true)}
              variant="outline"
              size="sm"
              className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10"
            >
              <Copy className="w-4 h-4 mr-2" />
              {t('admin.journalModeration.deleteDuplicates')}
            </Button>
          </div>

          {/* Multi-select controls */}
          <div className="flex gap-2">
            {!isSelectMode ? (
              <Button
                onClick={() => setIsSelectMode(true)}
                variant="outline"
                size="sm"
                className="w-full border-gold/20"
              >
                <CheckSquare className="w-4 h-4 mr-2" />
                {t('admin.journalModeration.selectMode')}
              </Button>
            ) : (
              <>
                <Button
                  onClick={selectAll}
                  variant="outline"
                  size="sm"
                  className="flex-1 border-gold/20"
                >
                  <CheckSquare className="w-4 h-4 mr-2" />
                  {t('admin.journalModeration.selectAll')}
                </Button>
                <Button
                  onClick={deselectAll}
                  variant="outline"
                  size="sm"
                  className="flex-1 border-gold/20"
                >
                  <Square className="w-4 h-4 mr-2" />
                  {t('admin.journalModeration.deselectAll')}
                </Button>
                <Button
                  onClick={exitSelectMode}
                  variant="ghost"
                  size="sm"
                  className="border-gold/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>

          {/* Bulk delete bar */}
          {isSelectMode && selectedIds.size > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-between"
            >
              <span className="text-sm text-red-400">
                {t('admin.journalModeration.selected').replace('{count}', String(selectedIds.size))}
              </span>
              <Button
                onClick={() => setShowBulkDeleteConfirm(true)}
                variant="destructive"
                size="sm"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                {t('admin.journalModeration.deleteSelected')}
              </Button>
            </motion.div>
          )}

          {/* Entries list */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              {t('admin.journalModeration.noEntries')}
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((entry) => (
                <motion.div
                  key={entry.id}
                  whileHover={{ x: 2 }}
                  onClick={() => handleViewEntry(entry)}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl cursor-pointer',
                    'bg-card/50 border border-gold/10 hover:border-gold/30',
                    'transition-all',
                    isSelectMode && selectedIds.has(entry.id) && 'border-gold/50 bg-gold/5'
                  )}
                >
                  {isSelectMode && (
                    <Checkbox
                      checked={selectedIds.has(entry.id)}
                      onCheckedChange={() => toggleSelection(entry.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0"
                    />
                  )}
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-foreground text-sm truncate">
                        {entry.spread_name}
                      </h4>
                      <span className={cn(
                        "px-1.5 py-0.5 text-[0.625rem] rounded",
                        entry.entry_type === 'spread' && "bg-gold/20 text-gold",
                        entry.entry_type === 'card_of_day' && "bg-cosmic/20 text-cosmic",
                        entry.entry_type === 'chat' && "bg-mystic/20 text-mystic"
                      )}>
                        {getEntryTypeLabel(entry.entry_type)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      <UserCircle className="w-3 h-3" />
                      <span className="truncate">{entry.user_display_name}</span>
                      <span>•</span>
                      <span>{formatDate(entry.created_at)}</span>
                      <span>•</span>
                      <span>{entry.cards?.length || 0} {t('admin.journalModeration.cards')}</span>
                    </div>
                  </div>
                  <Button
                    onClick={(e) => handleDeleteEntry(entry, e)}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-400 hover:bg-red-500/10 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </motion.div>
              ))}
              
              {/* Pagination controls */}
              {totalCount > pageSize && (
                <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                  <div className="text-xs text-muted-foreground">
                    {t('admin.journalModeration.showing')
                      .replace('{from}', String(currentPage * pageSize + 1))
                      .replace('{to}', String(Math.min((currentPage + 1) * pageSize, totalCount)))
                      .replace('{total}', String(totalCount))}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      onClick={() => setCurrentPage(0)}
                      disabled={currentPage === 0}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                      disabled={currentPage === 0}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="px-3 text-sm text-foreground">
                      {currentPage + 1} / {Math.ceil(totalCount / pageSize)}
                    </span>
                    <Button
                      onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalCount / pageSize) - 1, p + 1))}
                      disabled={currentPage >= Math.ceil(totalCount / pageSize) - 1}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => setCurrentPage(Math.ceil(totalCount / pageSize) - 1)}
                      disabled={currentPage >= Math.ceil(totalCount / pageSize) - 1}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Entry detail sheet */}
      <Sheet open={showDetailSheet} onOpenChange={setShowDetailSheet}>
        <SheetContent side="bottom" className="h-[90vh] bg-background border-gold/20">
          <SheetHeader className="sticky top-0 bg-background z-10 pb-4 border-b border-gold/10">
            <SheetTitle className="text-foreground">
              {selectedEntry?.spread_name}
            </SheetTitle>
          </SheetHeader>
          
          <ScrollArea className="h-[calc(90vh-120px)] mt-4">
            {selectedEntry && (
              <div className="space-y-6 pr-4">
                {/* Entry info */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-card/50 border border-gold/10">
                  <div>
                    <p className="text-xs text-muted-foreground">{t('admin.journalModeration.user')}</p>
                    <p className="text-sm text-foreground">{selectedEntry.user_display_name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t('admin.journalModeration.type')}</p>
                    <p className="text-sm text-foreground">{getEntryTypeLabel(selectedEntry.entry_type)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t('admin.journalModeration.date')}</p>
                    <p className="text-sm text-foreground">
                      {formatDateTime(selectedEntry.created_at)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t('admin.journalModeration.guide')}</p>
                    <p className="text-sm text-foreground">{guide?.name || t('admin.journalModeration.noGuide')}</p>
                  </div>
                </div>

                {/* Question */}
                {selectedEntry.question && (
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.journalModeration.question')}</p>
                    <p className="text-sm text-foreground">{selectedEntry.question}</p>
                  </div>
                )}

                {/* Cards */}
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                  <p className="text-xs text-muted-foreground mb-2">
                    {t('admin.journalModeration.cardsSection')} ({selectedEntry.cards?.length || 0})
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {selectedEntry.cards?.map((cardId, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 text-xs bg-gold/10 text-gold rounded"
                      >
                        {cardId.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Conversation */}
                {selectedEntry.conversation_data && (
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                    <p className="text-xs text-muted-foreground mb-3">{t('admin.journalModeration.conversation')}</p>
                    <ConversationRenderer 
                      conversationData={selectedEntry.conversation_data}
                      mentorId={selectedEntry.guide_id || undefined}
                      deckStyleId={selectedEntry.deck_style_id || 'classic-golden'}
                      onCardClick={() => {}}
                    />
                  </div>
                )}

                {/* Notes */}
                {selectedEntry.notes && (
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.journalModeration.notes')}</p>
                    <p className="text-sm text-foreground whitespace-pre-wrap">{selectedEntry.notes}</p>
                  </div>
                )}

                {/* AI Analysis */}
                {selectedEntry.ai_analysis && (
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.journalModeration.aiAnalysis')}</p>
                    <p className="text-sm text-foreground whitespace-pre-wrap">{selectedEntry.ai_analysis}</p>
                  </div>
                )}

                {/* Delete button */}
                <Button
                  onClick={() => setShowDeleteConfirm(true)}
                  variant="outline"
                  className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  {t('admin.journalModeration.deleteEntry')}
                </Button>
              </div>
            )}
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Delete confirmation */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-400">{t('admin.journalModeration.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.journalModeration.deleteConfirmDesc')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.journalModeration.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteEntry} className="bg-red-500 hover:bg-red-600">
              {t('admin.journalModeration.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk delete confirmation */}
      <AlertDialog open={showBulkDeleteConfirm} onOpenChange={setShowBulkDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-400">{t('admin.journalModeration.bulkDeleteTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.journalModeration.bulkDeleteDesc').replace('{count}', String(selectedIds.size))}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.journalModeration.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleBulkDelete} className="bg-red-500 hover:bg-red-600">
              {t('admin.journalModeration.bulkDeleteBtn').replace('{count}', String(selectedIds.size))}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Duplicate delete confirmation */}
      <AlertDialog open={showDuplicateDeleteConfirm} onOpenChange={setShowDuplicateDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-400">{t('admin.journalModeration.duplicateDeleteTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.journalModeration.duplicateDeleteDesc')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.journalModeration.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteDuplicates} className="bg-red-500 hover:bg-red-600">
              {t('admin.journalModeration.duplicateDeleteBtn')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
