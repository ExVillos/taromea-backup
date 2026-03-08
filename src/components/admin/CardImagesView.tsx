import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Play,
  RefreshCw,
  Upload,
  FileImage,
  AlertCircle,
  CheckCircle,
  X,
  Eye,
  Wand2,
  Trash2,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { deckStyles } from '@/data/deckStyles';
import { majorArcana, generateMinorArcana, allTarotCards } from '@/data/tarotCards';
import { useCardImageBatch, getGenerationStats, getMissingCards, MissingCardsInfo } from '@/hooks/useCardImage';
import { useGeneratedCards, GeneratedCard } from '@/hooks/useGeneratedCards';
import { CardPreviewGrid } from '@/components/admin/CardPreviewGrid';
import { CardDetailModal } from '@/components/admin/CardDetailModal';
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

interface FileMapping {
  file: File;
  fileName: string;
  cardId: string | null;
  matched: boolean;
  status: 'pending' | 'uploading' | 'success' | 'error';
  errorMessage?: string;
}

interface CardImagesViewProps {
  onBack: () => void;
}

export function CardImagesView({ onBack }: CardImagesViewProps) {
  const { toast } = useToast();
  
  // Card image generation
  const { 
    generateBatch, 
    regenerateFailed,
    progress, 
    total, 
    isGenerating, 
    currentCard,
    failedCards,
    successCount,
    errorCount,
    skippedCount,
  } = useCardImageBatch();
  
  const [generationStats, setGenerationStats] = useState<{ totalGenerated: number; byDeck: Record<string, number> }>({ totalGenerated: 0, byDeck: {} });
  const [selectedDeckForGeneration, setSelectedDeckForGeneration] = useState<string>('classic-golden');
  const [cardImagesTab, setCardImagesTab] = useState<'generate' | 'preview'>('generate');
  const [viewMode, setViewMode] = useState<'generate' | 'import'>('generate');

  // Card preview state
  const { cards: generatedCards, isLoading: isLoadingCards, isDeleting, fetchCardsForDeck, deleteCard, deleteAllCardsForDeck } = useGeneratedCards();
  const [selectedCardForDetail, setSelectedCardForDetail] = useState<GeneratedCard | null>(null);
  const [showDeleteAllConfirm, setShowDeleteAllConfirm] = useState(false);

  // Missing cards state
  const [missingCardsInfo, setMissingCardsInfo] = useState<MissingCardsInfo | null>(null);
  const [isCheckingMissing, setIsCheckingMissing] = useState(false);

  // Import images state
  const [fileMappings, setFileMappings] = useState<FileMapping[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importTotal, setImportTotal] = useState(0);
  const [selectedDeckForImport, setSelectedDeckForImport] = useState<string>('classic-golden');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Function to check missing cards
  const checkMissingCards = useCallback(async () => {
    setIsCheckingMissing(true);
    
    const majorIds = majorArcana.map(c => c.id);
    const minorCards = generateMinorArcana();
    const minorIds = minorCards.map(c => c.id);
    
    const suitCards: Record<string, string[]> = {
      'Różdżki': minorCards.filter(c => c.suit === 'Wands').map(c => c.id),
      'Kielichy': minorCards.filter(c => c.suit === 'Cups').map(c => c.id),
      'Miecze': minorCards.filter(c => c.suit === 'Swords').map(c => c.id),
      'Pentakle': minorCards.filter(c => c.suit === 'Pentacles').map(c => c.id),
    };
    
    const allIds = [...majorIds, ...minorIds];
    
    const info = await getMissingCards(allIds, selectedDeckForGeneration, {
      majorArcanaIds: majorIds,
      minorArcanaIds: minorIds,
      suitCards
    });
    
    setMissingCardsInfo(info);
    setIsCheckingMissing(false);
  }, [selectedDeckForGeneration]);

  // Load generation stats and check missing cards
  useEffect(() => {
    getGenerationStats().then(setGenerationStats);
    fetchCardsForDeck(selectedDeckForGeneration);
    checkMissingCards();
  }, []);

  // Reload cards and check missing when deck changes
  useEffect(() => {
    fetchCardsForDeck(selectedDeckForGeneration);
    checkMissingCards();
  }, [selectedDeckForGeneration]);

  // Handle file selection
  const handleFileSelect = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newMappings: FileMapping[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;

      try {
        const { data, error } = await supabase.functions.invoke('import-tarot-images', {
          body: { action: 'match', fileName: file.name }
        });

        if (error) throw error;

        newMappings.push({
          file,
          fileName: file.name,
          cardId: data.cardId,
          matched: data.matched,
          status: 'pending'
        });
      } catch (err) {
        console.error('Error matching file:', err);
        newMappings.push({
          file,
          fileName: file.name,
          cardId: null,
          matched: false,
          status: 'pending'
        });
      }
    }

    setFileMappings(prev => [...prev, ...newMappings]);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    handleFileSelect(e.dataTransfer.files);
  }, [handleFileSelect]);

  const removeFile = (index: number) => {
    setFileMappings(prev => prev.filter((_, i) => i !== index));
  };

  const retryWithBackoff = async <T,>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
  ): Promise<T> => {
    let lastError: Error | null = null;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        return await fn();
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < maxRetries - 1) {
          const delay = baseDelay * Math.pow(2, attempt);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    throw lastError;
  };

  const handleImportAll = async () => {
    const matchedFiles = fileMappings.filter(m => m.matched && m.status === 'pending');
    if (matchedFiles.length === 0) {
      toast({
        title: 'Brak plików do importu',
        description: 'Wszystkie pliki muszą być dopasowane do kart',
        variant: 'destructive'
      });
      return;
    }

    setIsImporting(true);
    setImportProgress(0);
    setImportTotal(matchedFiles.length);

    for (let i = 0; i < matchedFiles.length; i++) {
      const mapping = matchedFiles[i];
      const mappingIndex = fileMappings.findIndex(m => m.file === mapping.file);

      setFileMappings(prev => prev.map((m, idx) => 
        idx === mappingIndex ? { ...m, status: 'uploading' as const } : m
      ));

      try {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            const base64Data = result.split(',')[1];
            resolve(base64Data);
          };
          reader.onerror = reject;
          reader.readAsDataURL(mapping.file);
        });

        await retryWithBackoff(async () => {
          const { data, error } = await supabase.functions.invoke('import-tarot-images', {
            body: {
              action: 'import',
              fileName: mapping.fileName,
              imageBase64: base64,
              deckStyleId: selectedDeckForImport
            }
          });

          if (error) throw error;
          return data;
        }, 3, 1000);

        setFileMappings(prev => prev.map((m, idx) => 
          idx === mappingIndex ? { ...m, status: 'success' as const } : m
        ));
      } catch (err) {
        console.error('Error importing file:', err);
        setFileMappings(prev => prev.map((m, idx) => 
          idx === mappingIndex ? { 
            ...m, 
            status: 'error' as const, 
            errorMessage: err instanceof Error ? err.message : 'Nieznany błąd'
          } : m
        ));
      }

      setImportProgress(i + 1);
      
      if (i < matchedFiles.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 200));
      }
    }

    setIsImporting(false);
    const stats = await getGenerationStats();
    setGenerationStats(stats);

    const successCountImport = fileMappings.filter(m => m.status === 'success').length;
    toast({
      title: 'Import zakończony',
      description: `Zaimportowano ${successCountImport} z ${matchedFiles.length} obrazów`
    });
  };

  const handleGenerateMajorArcana = async () => {
    const cardIds = majorArcana.map(card => card.id);
    await generateBatch(cardIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateMinorArcana = async () => {
    const minorCards = generateMinorArcana();
    const cardIds = minorCards.map(card => card.id);
    await generateBatch(cardIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateFullDeck = async () => {
    const cardIds = allTarotCards.map(card => card.id);
    await generateBatch(cardIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateSuit = async (suit: 'wands' | 'cups' | 'swords' | 'pentacles') => {
    const minorCards = generateMinorArcana();
    const suitCards = minorCards.filter(card => card.suit?.toLowerCase() === suit);
    const cardIds = suitCards.map(card => card.id);
    await generateBatch(cardIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateMissing = async () => {
    if (!missingCardsInfo || missingCardsInfo.missing.length === 0) {
      toast({
        title: 'Wszystkie karty wygenerowane',
        description: 'Nie ma brakujących kart do wygenerowania.'
      });
      return;
    }
    
    await generateBatch(missingCardsInfo.missing, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateMissingMajor = async () => {
    if (!missingCardsInfo || missingCardsInfo.majorArcana.missing === 0) return;
    await generateBatch(missingCardsInfo.majorArcana.missingIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateMissingMinor = async () => {
    if (!missingCardsInfo || missingCardsInfo.minorArcana.missing === 0) return;
    await generateBatch(missingCardsInfo.minorArcana.missingIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
    await checkMissingCards();
  };

  const handleGenerateMissingSuit = async (suitName: string) => {
    const suitInfo = missingCardsInfo?.suits[suitName];
    if (!suitInfo || suitInfo.missing === 0) return;
    await generateBatch(suitInfo.missingIds, selectedDeckForGeneration);
    const stats = await getGenerationStats();
    setGenerationStats(stats);
  };

  const handleDeleteCardFromGrid = async (cardDbId: string, cardId: string): Promise<boolean> => {
    return await deleteCard(cardDbId, cardId, selectedDeckForGeneration);
  };

  const handleDeleteAllCards = async () => {
    const success = await deleteAllCardsForDeck(selectedDeckForGeneration);
    if (success) {
      setShowDeleteAllConfirm(false);
      getGenerationStats().then(setGenerationStats);
    }
  };

  const handleRefreshPreview = async () => {
    await fetchCardsForDeck(selectedDeckForGeneration);
    getGenerationStats().then(setGenerationStats);
  };

  const deckCardCount = generationStats.byDeck[selectedDeckForGeneration] || 0;
  
  // Import view counts
  const successCountImport = fileMappings.filter(m => m.status === 'success').length;
  const pendingCount = fileMappings.filter(m => m.matched && m.status === 'pending').length;
  const errorCountImport = fileMappings.filter(m => m.status === 'error').length;

  // Import View
  if (viewMode === 'import') {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader title="Import obrazów" onBack={() => { setViewMode('generate'); setFileMappings([]); }} />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-4">
            {/* Deck selection */}
            <div className="space-y-2">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Importuj do talii
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(deckStyles).map((style) => (
                  <motion.div
                    key={style.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedDeckForImport(style.id)}
                    className={cn(
                      'p-3 rounded-xl cursor-pointer transition-all border',
                      selectedDeckForImport === style.id
                        ? 'bg-gold/20 border-gold/50'
                        : 'bg-card/50 border-gold/10 hover:border-gold/30'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{style.backSymbol}</span>
                      <h4 className="font-display text-xs text-foreground truncate">{style.shortName}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                'p-8 rounded-xl border-2 border-dashed cursor-pointer',
                'bg-card/30 border-gold/20 hover:border-gold/40',
                'flex flex-col items-center justify-center gap-2',
                'transition-all'
              )}
            >
              <Upload className="w-8 h-8 text-gold/60" />
              <p className="text-sm text-muted-foreground text-center">
                Przeciągnij pliki lub kliknij aby wybrać
              </p>
              <p className="text-xs text-muted-foreground/60">
                PNG, JPG, WebP
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleFileSelect(e.target.files)}
                className="hidden"
              />
            </div>

            {/* File list */}
            {fileMappings.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    Pliki ({fileMappings.length})
                  </h3>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-green-500">{successCountImport} ✓</span>
                    <span className="text-yellow-500">{pendingCount} ⏳</span>
                    <span className="text-red-500">{errorCountImport} ✗</span>
                  </div>
                </div>
                
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {fileMappings.map((mapping, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-center gap-2 p-2 rounded-lg text-sm border',
                        mapping.status === 'success'
                          ? 'bg-green-500/10 border-green-500/30'
                          : mapping.status === 'error'
                          ? 'bg-red-500/10 border-red-500/30'
                          : mapping.matched
                          ? 'bg-card/50 border-gold/20'
                          : 'bg-card/50 border-red-500/30'
                      )}
                    >
                      <FileImage className={cn(
                        'w-5 h-5',
                        mapping.matched ? 'text-gold' : 'text-red-400'
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-foreground truncate">{mapping.fileName}</p>
                        {mapping.matched ? (
                          <p className="text-[0.625rem] text-muted-foreground">
                            → {mapping.cardId?.replace(/_/g, ' ')}
                          </p>
                        ) : (
                          <p className="text-[0.625rem] text-red-400">
                            Nie rozpoznano nazwy
                          </p>
                        )}
                      </div>
                      {mapping.status === 'uploading' && (
                        <RefreshCw className="w-4 h-4 text-gold animate-spin" />
                      )}
                      {mapping.status === 'success' && (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      )}
                      {mapping.status === 'error' && (
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      )}
                      {mapping.status === 'pending' && (
                        <button
                          onClick={() => removeFile(index)}
                          className="p-1 hover:bg-red-500/20 rounded"
                        >
                          <X className="w-4 h-4 text-muted-foreground" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Import progress */}
            {isImporting && (
              <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Importowanie...</span>
                  <span className="text-sm text-gold font-display">{importProgress} / {importTotal}</span>
                </div>
                <Progress value={(importProgress / importTotal) * 100} className="h-2" />
              </div>
            )}

            {/* Import button */}
            {pendingCount > 0 && !isImporting && (
              <Button
                onClick={handleImportAll}
                variant="mystical"
                className="w-full"
                disabled={isImporting}
              >
                <Upload className="w-4 h-4 mr-2" />
                Importuj {pendingCount} obrazów do {deckStyles[selectedDeckForImport]?.shortName}
              </Button>
            )}

            {/* Clear button */}
            {fileMappings.length > 0 && !isImporting && (
              <Button
                onClick={() => setFileMappings([])}
                variant="outline"
                className="w-full border-gold/20"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Wyczyść listę
              </Button>
            )}
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Main Card Images View
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Obrazy kart tarot" onBack={onBack} />
      
      <div className="px-4 space-y-4">
        {/* Deck selection */}
        <div className="space-y-2">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            Wybierz talię
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(deckStyles).map((style) => (
              <motion.div
                key={style.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedDeckForGeneration(style.id)}
                className={cn(
                  'p-3 rounded-xl cursor-pointer transition-all',
                  'border',
                  selectedDeckForGeneration === style.id
                    ? 'bg-gold/20 border-gold/50'
                    : 'bg-card/50 border-gold/10 hover:border-gold/30'
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{style.backSymbol}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-xs text-foreground truncate">
                      {style.shortName}
                    </h4>
                    <p className="text-[0.625rem] text-muted-foreground truncate">
                      {generationStats.byDeck[style.id] || 0}/78 kart
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={cardImagesTab} onValueChange={(v) => setCardImagesTab(v as 'generate' | 'preview')} className="w-full">
          <TabsList className="w-full bg-card/50 border border-gold/20">
            <TabsTrigger value="generate" className="flex-1 data-[state=active]:bg-gold/20">
              <Wand2 className="w-4 h-4 mr-2" />
              Generowanie
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex-1 data-[state=active]:bg-gold/20">
              <Eye className="w-4 h-4 mr-2" />
              Podgląd ({deckCardCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="mt-4">
            <ScrollArea className="h-[calc(100vh-380px)]">
              <div className="space-y-4 pr-2">
                {/* Missing cards status */}
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-display text-foreground">Status talii</h4>
                    <Button
                      onClick={checkMissingCards}
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2"
                      disabled={isCheckingMissing}
                    >
                      <RefreshCw className={cn("w-3 h-3", isCheckingMissing && "animate-spin")} />
                    </Button>
                  </div>

                  {missingCardsInfo && !isCheckingMissing ? (
                    <>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Wygenerowane karty:</span>
                          <span className={cn(
                            missingCardsInfo.missing.length === 0 ? "text-green-500" : "text-yellow-500"
                          )}>
                            {missingCardsInfo.existing.length} / {missingCardsInfo.total}
                          </span>
                        </div>
                        <Progress 
                          value={(missingCardsInfo.existing.length / missingCardsInfo.total) * 100} 
                          className="h-2" 
                        />
                      </div>

                      <div className="space-y-2 pt-2 border-t border-gold/10">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Wielkie Arkana</span>
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              missingCardsInfo.majorArcana.missing === 0 ? "text-green-500" : "text-yellow-500"
                            )}>
                              {missingCardsInfo.majorArcana.total - missingCardsInfo.majorArcana.missing}/{missingCardsInfo.majorArcana.total}
                            </span>
                            {missingCardsInfo.majorArcana.missing > 0 && (
                              <Button
                                onClick={handleGenerateMissingMajor}
                                variant="ghost"
                                size="sm"
                                 className="h-5 px-1.5 text-[0.625rem]"
                                disabled={isGenerating}
                              >
                                <Play className="w-2.5 h-2.5" />
                              </Button>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Małe Arkana</span>
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              missingCardsInfo.minorArcana.missing === 0 ? "text-green-500" : "text-yellow-500"
                            )}>
                              {missingCardsInfo.minorArcana.total - missingCardsInfo.minorArcana.missing}/{missingCardsInfo.minorArcana.total}
                            </span>
                            {missingCardsInfo.minorArcana.missing > 0 && (
                              <Button
                                onClick={handleGenerateMissingMinor}
                                variant="ghost"
                                size="sm"
                                className="h-5 px-1.5 text-[0.625rem]"
                                disabled={isGenerating}
                              >
                                <Play className="w-2.5 h-2.5" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gold/10">
                        {Object.entries(missingCardsInfo.suits).map(([suitName, info]) => (
                          <div key={suitName} className="flex items-center justify-between text-[0.625rem]">
                            <span className="text-muted-foreground">{suitName}</span>
                            <div className="flex items-center gap-1">
                              <span className={cn(
                                info.missing === 0 ? "text-green-500" : "text-yellow-500"
                              )}>
                                {info.total - info.missing}/{info.total}
                              </span>
                              {info.missing > 0 && (
                                <Button
                                  onClick={() => handleGenerateMissingSuit(suitName)}
                                  variant="ghost"
                                  size="sm"
                                  className="h-4 w-4 p-0"
                                  disabled={isGenerating}
                                >
                                  <Play className="w-2 h-2" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center py-4 text-muted-foreground text-sm">
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Sprawdzanie...
                    </div>
                  )}
                </div>

                {/* Generate missing cards button */}
                {missingCardsInfo && missingCardsInfo.missing.length > 0 && (
                  <Button
                    onClick={handleGenerateMissing}
                    variant="mystical"
                    className="w-full"
                    disabled={isGenerating}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Generuj brakujące ({missingCardsInfo.missing.length} kart)
                  </Button>
                )}

                {/* Import custom images button */}
                <Button
                  onClick={() => setViewMode('import')}
                  variant="outline"
                  className="w-full border-gold/30 hover:bg-gold/10"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Importuj własne obrazki
                </Button>

                {/* Generation controls */}
                <div className="space-y-3">
                  <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    Generowanie (wszystkie karty)
                  </h3>
                  
                  {isGenerating ? (
                    <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Generowanie...</span>
                        <span className="text-sm text-gold font-display">{progress} / {total}</span>
                      </div>
                      <Progress value={(progress / total) * 100} className="h-2" />
                      {currentCard && (
                        <p className="text-xs text-muted-foreground">
                          Aktualna karta: {currentCard.replace(/_/g, ' ')}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-4 text-xs pt-2 border-t border-gold/10">
                        <span className="flex items-center gap-1 text-green-500">
                          <CheckCircle className="w-3 h-3" />
                          {successCount}
                        </span>
                        <span className="flex items-center gap-1 text-yellow-500">
                          <AlertCircle className="w-3 h-3" />
                          {skippedCount}
                        </span>
                        <span className="flex items-center gap-1 text-red-500">
                          <X className="w-3 h-3" />
                          {errorCount}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {failedCards.length > 0 && (
                        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-display text-destructive flex items-center gap-2">
                              <AlertCircle className="w-4 h-4" />
                              Karty z błędami ({failedCards.length})
                            </h4>
                            <Button
                              onClick={() => regenerateFailed(selectedDeckForGeneration)}
                              variant="outline"
                              size="sm"
                              className="border-destructive/30 hover:bg-destructive/10 text-xs"
                            >
                              <RefreshCw className="w-3 h-3 mr-1" />
                              Ponów
                            </Button>
                          </div>
                        </div>
                      )}

                      <Button
                        onClick={handleGenerateFullDeck}
                        variant="outline"
                        className="w-full border-gold/30 hover:bg-gold/10"
                        disabled={isGenerating}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Generuj pełną talię (78 kart)
                      </Button>
                      
                      <Button
                        onClick={handleGenerateMajorArcana}
                        variant="outline"
                        className="w-full border-gold/30 hover:bg-gold/10"
                        disabled={isGenerating}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Major Arcana (22 karty)
                      </Button>
                      
                      <Button
                        onClick={handleGenerateMinorArcana}
                        variant="outline"
                        className="w-full border-gold/30 hover:bg-gold/10"
                        disabled={isGenerating}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Minor Arcana (56 kart)
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          onClick={() => handleGenerateSuit('wands')}
                          variant="outline"
                          size="sm"
                          className="border-orange-500/30 hover:bg-orange-500/10 text-xs"
                          disabled={isGenerating}
                        >
                          🔥 Różdżki (14)
                        </Button>
                        <Button
                          onClick={() => handleGenerateSuit('cups')}
                          variant="outline"
                          size="sm"
                          className="border-blue-500/30 hover:bg-blue-500/10 text-xs"
                          disabled={isGenerating}
                        >
                          💧 Kielichy (14)
                        </Button>
                        <Button
                          onClick={() => handleGenerateSuit('swords')}
                          variant="outline"
                          size="sm"
                          className="border-sky-500/30 hover:bg-sky-500/10 text-xs"
                          disabled={isGenerating}
                        >
                          💨 Miecze (14)
                        </Button>
                        <Button
                          onClick={() => handleGenerateSuit('pentacles')}
                          variant="outline"
                          size="sm"
                          className="border-green-500/30 hover:bg-green-500/10 text-xs"
                          disabled={isGenerating}
                        >
                          🌍 Pentakle (14)
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="preview" className="mt-4">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button
                  onClick={handleRefreshPreview}
                  variant="outline"
                  size="sm"
                  className="border-gold/30"
                  disabled={isLoadingCards}
                >
                  <RefreshCw className={cn("w-4 h-4 mr-2", isLoadingCards && "animate-spin")} />
                  Odśwież
                </Button>
                {generatedCards.length > 0 && (
                  <Button
                    onClick={() => setShowDeleteAllConfirm(true)}
                    variant="outline"
                    size="sm"
                    className="border-destructive/30 hover:bg-destructive/10 text-destructive"
                    disabled={isDeleting}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Usuń wszystkie
                  </Button>
                )}
              </div>

              <ScrollArea className="h-[calc(100vh-440px)]">
              <CardPreviewGrid 
                  cards={generatedCards}
                  isLoading={isLoadingCards}
                  onCardClick={setSelectedCardForDetail}
                  onDeleteCard={(cardDbId, cardId) => handleDeleteCardFromGrid(cardDbId, cardId)}
                  isDeleting={isDeleting}
                />
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Card Detail Modal */}
      <CardDetailModal
        card={selectedCardForDetail}
        allCards={generatedCards}
        isOpen={!!selectedCardForDetail}
        onClose={() => setSelectedCardForDetail(null)}
        onDelete={handleDeleteCardFromGrid}
        isDeleting={isDeleting}
        onNavigate={setSelectedCardForDetail}
      />

      {/* Delete All Confirmation */}
      <AlertDialog open={showDeleteAllConfirm} onOpenChange={setShowDeleteAllConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Usunąć wszystkie karty?</AlertDialogTitle>
            <AlertDialogDescription>
              Ta akcja usunie wszystkie wygenerowane obrazy dla wybranej talii ({deckStyles[selectedDeckForGeneration]?.shortName}).
              Tej operacji nie można cofnąć.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Anuluj</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAllCards}
              className="bg-destructive hover:bg-destructive/90"
            >
              Usuń wszystkie
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
