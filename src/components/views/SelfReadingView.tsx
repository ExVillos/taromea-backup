import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicSpreads, PublicSpread } from '@/hooks/usePublicSpreads';
import { TarotCard as TarotCardType, drawRandomCards } from '@/data/tarotCards';
import { TarotCard } from '@/components/TarotCard';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { EnhancedCardPreviewDialog } from '@/components/spread/EnhancedCardPreviewDialog';
import { CategoryCard } from '@/components/CategoryCard';
import { SpreadCard } from '@/components/SpreadCard';
import { Shuffle, Sparkles, Eye, EyeOff, BookOpen, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getSpreadUI, getTranslatedPosition } from '@/data/spreadTranslations';
import { Skeleton } from '@/components/ui/skeleton';
import { getFullCardTranslation, orientationTranslations } from '@/data/cardTranslations';
import { useProfile } from '@/hooks/useProfile';
import { mentorDeckMap } from '@/data/deckStyles';

interface SelfReadingViewProps {
  onBack: () => void;
  onSaveToJournal?: (entry: {
    spreadName: string;
    question: string;
    cards: string[];
    notes: string;
    aiAnalysis?: string;
    type: 'spread';
  }) => void;
}

interface DrawnCard {
  card: TarotCardType;
  isReversed: boolean;
  position: number;
  userNotes: string;
  showMeaning: boolean;
}

type Phase = 'category' | 'spread' | 'question' | 'draw' | 'reveal' | 'interpret' | 'summary';

export function SelfReadingView({ onBack, onSaveToJournal }: SelfReadingViewProps) {
  const isMobile = useIsMobile();
  const { t, language } = useLanguage();
  // Restore from sessionStorage
  const getSavedSelfReadingState = () => {
    try {
      const saved = sessionStorage.getItem('taromea_self_reading_state');
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  };
  const savedSRState = getSavedSelfReadingState();

  const [phase, setPhaseRaw] = useState<Phase>(() => savedSRState?.phase || 'category');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(() => savedSRState?.selectedCategoryId || null);
  const [selectedSpread, setSelectedSpread] = useState<PublicSpread | null>(() => savedSRState?.selectedSpread || null);

  // Wrapper to persist phase
  const setPhase = (p: Phase) => {
    setPhaseRaw(p);
    try {
      sessionStorage.setItem('taromea_self_reading_state', JSON.stringify({
        phase: p, selectedCategoryId, selectedSpread
      }));
    } catch {}
  };

  // Persist on key state changes
  useEffect(() => {
    try {
      sessionStorage.setItem('taromea_self_reading_state', JSON.stringify({
        phase, selectedCategoryId, selectedSpread
      }));
    } catch {}
  }, [phase, selectedCategoryId, selectedSpread]);
  const [question, setQuestion] = useState('');
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedCardForPreview, setSelectedCardForPreview] = useState<{ cardId: string; isReversed: boolean; positionName?: string } | null>(null);
  const { playReveal, playMystic, playSuccess } = useSoundEffects();
  const { toast } = useToast();
  const { profile } = useProfile();
  const { categoriesWithSpreads, getSpreadsByCategory, getCategoryById, isLoading: spreadsLoading } = usePublicSpreads();
  
  // Get deck style based on favorite mentor
  const favoriteMentorId = profile?.favorite_mentor_id || 'modern_oracle';
  const currentDeckStyleId = mentorDeckMap[favoriteMentorId] || 'classic-golden';

  const category = selectedCategoryId ? getCategoryById(selectedCategoryId) : null;
  const spreadsInCategory = selectedCategoryId ? getSpreadsByCategory(selectedCategoryId) : [];
  const currentCard = drawnCards[currentCardIndex];
  const translatedSpreadName = selectedSpread?.name || '';

  const formatCardName = (card: TarotCardType, isReversed: boolean) => {
    const translation = getFullCardTranslation(card, language);
    const orientation = orientationTranslations[isReversed ? 'reversed' : 'upright'][language];
    return `${translation.name} (${orientation})`;
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setPhase('spread');
  };

  const handleSelectSpread = (spread: PublicSpread) => {
    setSelectedSpread(spread);
    setPhase('question');
  };

  const handleDrawCards = () => {
    if (!selectedSpread) return;
    playMystic();
    const cards = drawRandomCards(selectedSpread.cardCount);
    const drawn = cards.map((card, index) => ({
      card,
      isReversed: Math.random() > 0.7,
      position: index + 1,
      userNotes: '',
      showMeaning: false,
    }));
    setDrawnCards(drawn);
    setPhase('reveal');
  };

  const handleRevealNext = () => {
    if (revealedCount < drawnCards.length) {
      playReveal();
      setRevealedCount(prev => prev + 1);
    }
  };

  const handleRevealAll = () => {
    playReveal();
    setRevealedCount(drawnCards.length);
  };

  const handleStartInterpretation = () => {
    setCurrentCardIndex(0);
    setPhase('interpret');
  };

  const handleUpdateNotes = (notes: string) => {
    setDrawnCards(prev => prev.map((card, i) => 
      i === currentCardIndex ? { ...card, userNotes: notes } : card
    ));
  };

  const handleToggleMeaning = () => {
    setDrawnCards(prev => prev.map((card, i) => 
      i === currentCardIndex ? { ...card, showMeaning: !card.showMeaning } : card
    ));
  };

  const handleNextCard = () => {
    if (currentCardIndex < drawnCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      playSuccess();
      setPhase('summary');
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
    }
  };

  const handleSaveToJournal = () => {
    if (onSaveToJournal && selectedSpread && !isSaved) {
      const noNotesText = t('selfReading.noNotes');
      const combinedNotes = drawnCards.map((card, i) => {
        const translatedPos = getTranslatedPosition(selectedSpread.id, i, language, selectedSpread.positions[i] || { title: `${getSpreadUI('position', language)} ${i + 1}`, description: '' });
        return `**${translatedPos.title} - ${formatCardName(card.card, card.isReversed)}:**\n${card.userNotes || noNotesText}`;
      }).join('\n\n');

      const selfReadingLabel = t('selfReading.selfReadingLabel');
      onSaveToJournal({
        spreadName: `${translatedSpreadName} ${selfReadingLabel}`,
        question: question || getSpreadUI('generalQuestion', language),
        cards: drawnCards.map(d => formatCardName(d.card, d.isReversed)),
        notes: combinedNotes,
        type: 'spread'
      });
      setIsSaved(true);
      toast({
        title: getSpreadUI('saved', language),
        description: t('selfReading.savedDesc')
      });
    }
  };

  const handleBack = () => {
    switch (phase) {
      case 'spread':
        setPhase('category');
        setSelectedCategoryId(null);
        break;
      case 'question':
        setPhase('spread');
        setSelectedSpread(null);
        break;
      case 'draw':
      case 'reveal':
        setPhase('question');
        setDrawnCards([]);
        setRevealedCount(0);
        break;
      case 'interpret':
        setPhase('reveal');
        setRevealedCount(drawnCards.length);
        break;
      case 'summary':
        setPhase('interpret');
        setCurrentCardIndex(drawnCards.length - 1);
        break;
      default:
        onBack();
    }
  };

  return (
    <div className="flex-1">
      <PageHeader
        title={t('selfReading.title')}
        subtitle={translatedSpreadName || category?.name}
        onBack={phase === 'category' ? onBack : handleBack}
      />

      <div className="px-4">
        <AnimatePresence mode="wait">
          {/* Phase 1: Category Selection */}
          {phase === 'category' && (
            <motion.div
              key="category"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-6">
                <span className="text-5xl mb-4 block">📖</span>
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('selfReading.selectSpread')}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {t('home.selfReadingDesc')}
                </p>
              </div>

              {spreadsLoading ? (
                <div className="grid grid-cols-2 gap-3">
                  {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} className="h-28 rounded-xl" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {categoriesWithSpreads.map((cat, index) => (
                    <CategoryCard
                      key={cat.id}
                      category={cat}
                      onClick={() => handleSelectCategory(cat.id)}
                      delay={index * 0.05}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Phase 2: Spread Selection */}
          {phase === 'spread' && (
            <motion.div
              key="spread"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {spreadsInCategory.map((spread, index) => (
                <SpreadCard
                  key={spread.id}
                  spread={spread}
                  onClick={() => handleSelectSpread(spread)}
                  delay={index * 0.05}
                />
              ))}
            </motion.div>
          )}

          {/* Phase 3: Question */}
          {phase === 'question' && selectedSpread && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-6">
                <span className="text-5xl mb-4 block">{category?.icon}</span>
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('spread.question')}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {t('spread.focusIntent')}
                </p>
              </div>

              <Textarea
                placeholder={getSpreadUI('questionPlaceholder', language)}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="min-h-[120px] bg-card/50 border-gold/20 focus:border-gold/50 resize-none"
              />

              <div className="bg-card/30 rounded-xl p-4 border border-gold/10">
                <h3 className="font-display text-sm text-gold mb-3">
                  {t('spread.positions')} ({selectedSpread.cardCount})
                </h3>
                <div className="space-y-2">
                  {selectedSpread.positions.map((pos, idx) => {
                    const translatedPos = getTranslatedPosition(selectedSpread.id, idx, language, pos);
                    return (
                      <div key={pos.index} className="flex gap-2 text-sm">
                        <span className="text-gold w-5">{pos.index}.</span>
                        <span className="text-foreground">{translatedPos.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={() => setPhase('draw')}
              >
                {t('spread.next')}
              </Button>
            </motion.div>
          )}

          {/* Phase 4: Draw */}
          {phase === 'draw' && (
            <motion.div
              key="draw"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8 py-8"
            >
              <div className="text-center">
                <motion.div
                  animate={{ 
                    rotateY: [0, 180, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="text-6xl mb-6 inline-block"
                >
                  🎴
                </motion.div>
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('spread.prepare')}
                </h2>
                <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                  {t('spread.breathe')}
                </p>
              </div>

              <Button
                variant="mystical"
                size={isMobile ? "lg" : "xl"}
                className="w-full"
                onClick={handleDrawCards}
              >
                <Sparkles className="w-5 h-5" />
                {t('spread.revealCards')} ({selectedSpread?.cardCount})
              </Button>
            </motion.div>
          )}

          {/* Phase 5: Reveal */}
          {phase === 'reveal' && selectedSpread && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('spread.yourCards')}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {t('spread.tapToReveal')}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-x-6 gap-y-16 py-8">
                {drawnCards.map((drawn, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground max-w-[100px] text-center line-clamp-2 break-words">
                      {getTranslatedPosition(selectedSpread.id, index, language, selectedSpread.positions[index]).title}
                    </div>
                    
                    <TarotCard
                      card={drawn.card}
                      isReversed={drawn.isReversed}
                      isRevealed={index < revealedCount}
                      onClick={handleRevealNext}
                      size={isMobile ? "sm" : "md"}
                      enableSound
                      deckStyleId={currentDeckStyleId}
                      showGeneratedImage
                    />

                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                      <span className="text-xs text-gold">{index + 1}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3 pt-4">
                {revealedCount < drawnCards.length ? (
                  <>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={handleRevealAll}
                    >
                      {t('spread.revealAll')}
                    </Button>
                    <Button
                      variant="mystical"
                      className="flex-1"
                      onClick={handleRevealNext}
                    >
                      {t('spread.revealNext')}
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="mystical"
                    size={isMobile ? "lg" : "xl"}
                    className="w-full"
                    onClick={handleStartInterpretation}
                  >
                    <BookOpen className="w-5 h-5" />
                    {t('selfReading.yourInterpretation')}
                  </Button>
                )}
              </div>
            </motion.div>
          )}

          {/* Phase 6: Interpret */}
          {phase === 'interpret' && currentCard && selectedSpread && (
            <motion.div
              key="interpret"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-2">
                <p className="text-xs text-muted-foreground mb-1">
                  {currentCardIndex + 1} / {drawnCards.length}
                </p>
                <h2 className="font-display text-lg text-gold">
                  {getTranslatedPosition(selectedSpread.id, currentCardIndex, language, selectedSpread.positions[currentCardIndex]).title}
                </h2>
              </div>

              <div className="flex justify-center">
                <TarotCard
                  card={currentCard.card}
                  isReversed={currentCard.isReversed}
                  isRevealed={true}
                  size="lg"
                  deckStyleId={currentDeckStyleId}
                  showGeneratedImage
                />
              </div>

              <div className="text-center">
                <h3 className="font-display text-lg text-foreground">
                  {formatCardName(currentCard.card, currentCard.isReversed)}
                </h3>
              </div>

              <div className="space-y-3">
                <label className="text-sm text-muted-foreground">
                  {t('selfReading.yourInterpretation')}
                </label>
                <Textarea
                  placeholder={t('selfReading.writeNotes')}
                  value={currentCard.userNotes}
                  onChange={(e) => handleUpdateNotes(e.target.value)}
                  className="min-h-[100px] bg-card/50 border-gold/20 focus:border-gold/50 resize-none"
                />
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={handleToggleMeaning}
              >
                {currentCard.showMeaning ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-2" />
                    {t('selfReading.hideMeaning')}
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    {t('selfReading.showMeaning')}
                  </>
                )}
              </Button>

              <AnimatePresence>
                {currentCard.showMeaning && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-card/30 rounded-xl p-4 border border-gold/10"
                  >
                    <h4 className="font-display text-sm text-gold mb-2">
                      {t('selfReading.bookMeaning')}
                    </h4>
                    {(() => {
                      const cardTranslation = getFullCardTranslation(currentCard.card, language);
                      return (
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-muted-foreground">{t('selfReading.upright')}: </span>
                            <span className="text-foreground font-medium">{cardTranslation.upright}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">{t('selfReading.reversed')}: </span>
                            <span className="text-foreground font-medium">{cardTranslation.reversed}</span>
                          </div>
                        </div>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handlePrevCard}
                  disabled={currentCardIndex === 0}
                >
                  <ChevronLeft className="w-4 h-4" />
                  {t('common.back')}
                </Button>
                <Button
                  variant="mystical"
                  className="flex-1"
                  onClick={handleNextCard}
                >
                  {currentCardIndex === drawnCards.length - 1 ? (
                    <>
                      <Check className="w-4 h-4" />
                      {t('selfReading.completeReading')}
                    </>
                  ) : (
                    <>
                      {t('spread.next')}
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Phase 7: Summary */}
          {phase === 'summary' && selectedSpread && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center py-4">
                <span className="text-4xl mb-3 block">✨</span>
                <h2 className="font-display text-xl text-gold mb-2">
                  {t('selfReading.summary')}
                </h2>
              </div>

              <ScrollArea className="h-[400px]">
                <div className="space-y-4 pr-4">
                  {drawnCards.map((drawn, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card/30 rounded-xl p-4 border border-gold/10 cursor-pointer hover:border-gold/30 transition-colors"
                      onClick={() => setSelectedCardForPreview({ 
                        cardId: drawn.card.id, 
                        isReversed: drawn.isReversed,
                        positionName: selectedSpread ? getTranslatedPosition(selectedSpread.id, index, language, selectedSpread.positions[index]).title : undefined
                      })}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-18 shrink-0">
                          <TarotCard
                            card={drawn.card}
                            isReversed={drawn.isReversed}
                            isRevealed={true}
                            size="sm"
                            deckStyleId={currentDeckStyleId}
                            showGeneratedImage
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">
                            {getTranslatedPosition(selectedSpread.id, index, language, selectedSpread.positions[index]).title}
                          </p>
                          <h4 className="font-display text-sm text-foreground">
                            {formatCardName(drawn.card, drawn.isReversed)}
                          </h4>
                          {drawn.userNotes && (
                            <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap">
                              {drawn.userNotes}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>

              <div className="flex gap-3">
                <Button
                  variant={isSaved ? 'outline' : 'mystical'}
                  className="flex-1"
                  onClick={handleSaveToJournal}
                  disabled={isSaved}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      {t('spread.saved')}
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      {t('spread.saveToJournal')}
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onBack}
                >
                  {t('spread.newSpread')}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Details Dialog - Enhanced */}
      <EnhancedCardPreviewDialog
        cardId={selectedCardForPreview?.cardId || null}
        isReversed={selectedCardForPreview?.isReversed || false}
        positionName={selectedCardForPreview?.positionName}
        deckStyleId={currentDeckStyleId}
        showAIAnalysis={false}
        onClose={() => setSelectedCardForPreview(null)}
      />
    </div>
  );
}
