import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TarotCard } from '@/components/TarotCard';
import { getCardById } from '@/data/tarotCards';
import { getFullCardTranslation, orientationTranslations } from '@/data/cardTranslations';
import { cardSymbolism } from '@/data/cardSymbolism';
import { getLocalizedSymbolism, preloadSymbolismTranslations } from '@/data/cardSymbolismTranslations';
import { getCardExtendedData } from '@/data/cardExtendedData';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile } from '@/hooks/useProfile';
import { getZodiacSign } from '@/utils/zodiacUtils';
import { useMoonPhase } from '@/hooks/useMoonPhase';
import { supabase } from '@/integrations/supabase/client';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { translateZodiac } from '@/data/zodiacTranslations';
import { 
  Sparkles, Eye, Brain, Loader2, ChevronDown, ChevronUp, RefreshCw, X,
  Heart, Briefcase, Sun, Activity, Hash, Star, Clock, AlertTriangle, ArrowUp, ArrowDown
} from 'lucide-react';

interface EnhancedCardPreviewDialogProps {
  cardId: string | null;
  isReversed: boolean;
  positionName?: string;
  positionDescription?: string;
  deckStyleId: string;
  guideId?: string;
  guideName?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  /** @deprecated Use guideName instead */
  mentorName?: string;
  userIntention?: string;
  spreadContext?: string;
  showAIAnalysis?: boolean;
  onClose: () => void;
}

// Cache for AI analysis results - persists across dialog opens
const aiAnalysisCache = new Map<string, string>();

// Cache for zodiac messages
const zodiacMessageCache = new Map<string, string>();

// Generate a unique cache key based on analysis parameters
const getCacheKey = (
  cardId: string,
  isReversed: boolean,
  positionName: string | undefined,
  mentorId: string | undefined,
  language: string
): string => {
  return `${cardId}-${isReversed}-${positionName || 'general'}-${mentorId || 'default'}-${language}`;
};

const getZodiacCacheKey = (
  cardId: string,
  isReversed: boolean,
  zodiacSign: string,
  moonPhase: string,
  language: string
): string => {
  return `zodiac-${cardId}-${isReversed}-${zodiacSign}-${moonPhase}-${language}`;
};

export function EnhancedCardPreviewDialog({
  cardId,
  isReversed,
  positionName,
  positionDescription,
  deckStyleId,
  guideId,
  guideName,
  mentorId,
  mentorName,
  userIntention,
  spreadContext,
  showAIAnalysis = true,
  onClose
}: EnhancedCardPreviewDialogProps) {
  // Support both new guide* props and legacy mentor* props
  const effectiveGuideId = guideId || mentorId;
  const effectiveGuideName = guideName || mentorName;
  const { language, t } = useLanguage();
  const { profile } = useProfile();
  const { phase: moonPhase } = useMoonPhase();
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [showSymbolism, setShowSymbolism] = useState(false);
  const [showPositionContext, setShowPositionContext] = useState(false);
  const [showContexts, setShowContexts] = useState(false);
  const [activeContext, setActiveContext] = useState<'love' | 'career' | 'spiritual' | 'health'>('love');
  const [showNumerology, setShowNumerology] = useState(false);
  const [showTiming, setShowTiming] = useState(false);
  const [symbolismLoaded, setSymbolismLoaded] = useState(false);
  
  // New state for 3 new sections
  const [viewReversed, setViewReversed] = useState(isReversed);
  const [showWatchOut, setShowWatchOut] = useState(false);
  const [showZodiacMessage, setShowZodiacMessage] = useState(true);
  const [zodiacMessage, setZodiacMessage] = useState<string | null>(null);
  const [isLoadingZodiac, setIsLoadingZodiac] = useState(false);
  
  // Reset all state when card changes
  useEffect(() => {
    setViewReversed(isReversed);
    setZodiacMessage(null);
    setShowZodiacMessage(true);
    setShowWatchOut(false);
  }, [isReversed, cardId]);




  // Preload symbolism translations for current language
  useEffect(() => {
    if (cardId && language !== 'pl' && language !== 'en') {
      setSymbolismLoaded(false);
      preloadSymbolismTranslations(language).then(() => {
        setSymbolismLoaded(true);
      });
    } else {
      setSymbolismLoaded(true);
    }
  }, [cardId, language]);
  
  const card = cardId ? getCardById(cardId) : null;
  
  const translation = card ? getFullCardTranslation(card, language) : null;
  const orientation = orientationTranslations[viewReversed ? 'reversed' : 'upright'][language] || 
                      orientationTranslations[viewReversed ? 'reversed' : 'upright'].en;
  const symbolism = cardId ? cardSymbolism[cardId] : undefined;
  // Get localized symbolism only after translations are loaded
  const localizedSymbolism = cardId && symbolismLoaded ? getLocalizedSymbolism(cardId, language) : null;
  // Get extended card data for Watch Out and Deep Meanings
  const extendedData = cardId ? getCardExtendedData(cardId) : undefined;
  // Zodiac sign from profile
  const zodiacInfo = profile?.birth_date ? getZodiacSign(profile.birth_date) : null;

  // Handle orientation toggle - check cache or clear message
  useEffect(() => {
    if (!cardId || !zodiacInfo) return;
    const zCacheKey = getZodiacCacheKey(cardId, viewReversed, zodiacInfo.id, moonPhase.id, language);
    if (zodiacMessageCache.has(zCacheKey)) {
      setZodiacMessage(zodiacMessageCache.get(zCacheKey) || null);
    } else {
      setZodiacMessage(null);
    }
  }, [viewReversed, cardId, zodiacInfo, moonPhase.id, language]);
  // Get cache key for current card configuration
  const cacheKey = cardId ? getCacheKey(cardId, isReversed, positionName, effectiveGuideId, language) : null;
  
  // Initialize aiAnalysis from cache if available
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(() => {
    if (cacheKey && aiAnalysisCache.has(cacheKey)) {
      return aiAnalysisCache.get(cacheKey) || null;
    }
    return null;
  });

  // Update aiAnalysis when cache key changes (e.g., different card opened)
  useEffect(() => {
    if (cacheKey && aiAnalysisCache.has(cacheKey)) {
      setAiAnalysis(aiAnalysisCache.get(cacheKey) || null);
    } else {
      setAiAnalysis(null);
    }
  }, [cacheKey]);

  // Element labels for display
  const getElementLabel = (element: string): string => {
    const elementMap: Record<string, string> = {
      'Fire': t('cardPreview.elementFire'),
      'Water': t('cardPreview.elementWater'),
      'Air': t('cardPreview.elementAir'),
      'Earth': t('cardPreview.elementEarth'),
    };
    return elementMap[element] || element;
  };

  const refreshAIAnalysis = useCallback(() => {
    if (!cacheKey) return;
    // Clear cache for this specific key
    aiAnalysisCache.delete(cacheKey);
    setAiAnalysis(null);
  }, [cacheKey]);

  const loadAIAnalysis = useCallback(async () => {
    if (!card || !translation || isLoadingAnalysis || !cacheKey) return;
    
    // Check cache first
    if (aiAnalysisCache.has(cacheKey)) {
      setAiAnalysis(aiAnalysisCache.get(cacheKey) || null);
      return;
    }
    
    setIsLoadingAnalysis(true);
    
    try {
      // Prompt is sent to backend which handles localization based on language parameter
      const prompt = `As a tarot expert, analyze the card "${translation.name}" ${isReversed ? '(reversed)' : '(upright)'} 
in context:
- Position in spread: ${positionName || 'general interpretation'}
${positionDescription ? `- Position meaning: ${positionDescription}` : ''}
${userIntention ? `- User intention: ${userIntention}` : ''}
${spreadContext ? `- Spread context: ${spreadContext}` : ''}

Be specific and practical (3-4 sentences).`;

      const { data, error } = await supabase.functions.invoke('generate-flow-guidance', {
        body: { 
          type: 'card_analysis',
          prompt,
          cardId,
          isReversed,
          positionName,
          guideId: effectiveGuideId,
          language
        }
      });

      if (error) throw error;
      
      const analysisResult = data?.analysis || data?.message || null;
      
      // Store in cache
      if (analysisResult) {
        aiAnalysisCache.set(cacheKey, analysisResult);
      }
      
      setAiAnalysis(analysisResult);
    } catch (err) {
      console.error('AI analysis error:', err);
    } finally {
      setIsLoadingAnalysis(false);
    }
  }, [card, translation, isReversed, positionName, positionDescription, userIntention, spreadContext, language, effectiveGuideId, cardId, cacheKey, isLoadingAnalysis]);

  // Load zodiac + moon phase personalization message
  const loadZodiacMessage = useCallback(async () => {
    if (!card || !translation || !zodiacInfo || !cardId || isLoadingZodiac) return;
    
    const zCacheKey = getZodiacCacheKey(cardId, viewReversed, zodiacInfo.id, moonPhase.id, language);
    
    // Check cache first
    if (zodiacMessageCache.has(zCacheKey)) {
      setZodiacMessage(zodiacMessageCache.get(zCacheKey) || null);
      return;
    }
    
    setIsLoadingZodiac(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-flow-guidance', {
        body: {
          mode: 'zodiac_card_message',
          cardName: translation.name,
          cardId,
          isReversed: viewReversed,
          zodiacSign: zodiacInfo.name[language] || zodiacInfo.name.en,
          moonPhase: moonPhase.id,
          moonPhaseName: moonPhase.name[language] || moonPhase.name.en,
          language
        }
      });

      if (error) throw error;
      
      const message = data?.data?.message || data?.message || null;
      if (message) {
        zodiacMessageCache.set(zCacheKey, message);
      }
      setZodiacMessage(message);
    } catch (err) {
      console.error('Zodiac message error:', err);
    } finally {
      setIsLoadingZodiac(false);
    }
  }, [card, translation, zodiacInfo, cardId, viewReversed, moonPhase, language, isLoadingZodiac]);

  // Auto-generate zodiac message when dialog opens
  useEffect(() => {
    if (cardId && card && zodiacInfo && !zodiacMessage && !isLoadingZodiac) {
      loadZodiacMessage();
    }
  }, [cardId, card, zodiacInfo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Helper to get localized text from CardContext
  const getLocalizedText = (ctx: { pl: string; en: string } | undefined): string => {
    if (!ctx) return '';
    return (language === 'pl' ? ctx.pl : ctx.en) || ctx.en || ctx.pl;
  };

  // Early return after all hooks
  if (!card || !translation) return null;

  return (
    <Dialog open={!!cardId} onOpenChange={onClose}>
      <DialogContent className="max-w-sm bg-card border-gold/20 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gold font-display flex items-center gap-2">
            <span className="text-2xl">{card.imageSymbol}</span>
            {translation.name}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {orientation}
            {positionName && ` • ${positionName}`}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Card visual */}
          <div className="flex justify-center">
            <TarotCard
              card={card}
              isReversed={viewReversed}
              isRevealed={true}
              size="lg"
              deckStyleId={deckStyleId}
              showGeneratedImage
            />
          </div>

          {/* Keywords */}
          <div>
            <h4 className="text-sm font-medium text-gold mb-2">
              {t('cardPreview.keywords')}
            </h4>
            <div className="flex flex-wrap gap-1">
              {translation.keywords.map((keyword, i) => (
                <span 
                  key={i}
                  className="px-2 py-0.5 text-xs rounded-full bg-gold/10 text-gold border border-gold/20"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Meaning with Upright/Reversed Toggle */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gold">
                {t('cardPreview.meaning')}
              </h4>
              <button
                onClick={() => setViewReversed(!viewReversed)}
                className="flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20 transition-colors"
              >
                {viewReversed ? <ArrowDown className="w-3 h-3" /> : <ArrowUp className="w-3 h-3" />}
                {viewReversed ? t('cardPreview.toggleReversed') : t('cardPreview.toggleUpright')}
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              {viewReversed ? translation.reversed : translation.upright}
            </p>
            {/* Deep meaning from extended data */}
            {extendedData?.deepMeanings && (
              <div className="mt-2 pt-2 border-t border-gold/5">
                <p className="text-xs font-medium text-gold/70 mb-1">{t('cardPreview.deepMeaning')}</p>
                <p className="text-xs text-muted-foreground/80 leading-relaxed">
                  {viewReversed 
                    ? getLocalizedText(extendedData.deepMeanings.reversedDeep)
                    : getLocalizedText(extendedData.deepMeanings.uprightDeep)
                  }
                </p>
              </div>
            )}
          </div>

          {/* Watch Out Section - Collapsible */}
          {extendedData?.deepMeanings?.shadow && extendedData?.advice?.avoidThis && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowWatchOut(!showWatchOut)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  {t('cardPreview.watchOut')}
                </span>
                {showWatchOut ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showWatchOut && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 space-y-3">
                      <div>
                        <p className="text-xs font-medium text-amber-400/80 mb-1">{t('cardPreview.energyTraps')}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {getLocalizedText(extendedData.deepMeanings.shadow)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-amber-400/80 mb-1">{t('cardPreview.whatToAvoid')}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {getLocalizedText(extendedData.advice.avoidThis)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Zodiac Personalization - "Your Message" */}
          <div className="border-t border-gold/10 pt-3">
            <button
              onClick={() => setShowZodiacMessage(!showZodiacMessage)}
              className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
            >
              <span className="flex items-center gap-2">
                {zodiacInfo ? (
                  <span className="text-base">{zodiacInfo.symbol} {moonPhase.emoji}</span>
                ) : (
                  <Star className="w-4 h-4" />
                )}
                {t('cardPreview.yourMessage')}
                {zodiacInfo && (
                  <span className="text-xs text-muted-foreground font-normal">
                    {zodiacInfo.name[language] || zodiacInfo.name.en} + {moonPhase.name[language] || moonPhase.name.en}
                  </span>
                )}
              </span>
              {showZodiacMessage ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            <AnimatePresence>
              {showZodiacMessage && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2">
                    {!zodiacInfo ? (
                      <p className="text-sm text-muted-foreground italic">
                        {t('cardPreview.noZodiacSign')}{' '}
                        <span className="text-gold underline cursor-pointer text-xs">{t('cardPreview.setZodiacHint')}</span>
                      </p>
                    ) : zodiacMessage ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-2"
                      >
                        <p className="text-sm text-foreground/80 italic bg-gold/5 rounded-lg p-3 border border-gold/10">
                          {zodiacMessage}
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                          <span>{moonPhase.emoji}</span>
                          <span>{moonPhase.name[language] || moonPhase.name.en}</span>
                        </div>
                      </motion.div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={loadZodiacMessage}
                        disabled={isLoadingZodiac}
                        className="w-full"
                      >
                        {isLoadingZodiac ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            {t('cardPreview.generating')}
                          </>
                        ) : (
                          <>
                            {zodiacInfo.symbol} {t('cardPreview.generateZodiac')}
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Symbolism - Collapsible */}
          {localizedSymbolism && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowSymbolism(!showSymbolism)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  {t('cardPreview.symbolism')}
                </span>
                {showSymbolism ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showSymbolism && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {localizedSymbolism.symbolism}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Thematic Contexts - Collapsible with Tabs */}
          {localizedSymbolism?.contexts && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowContexts(!showContexts)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {t('cardPreview.contexts')}
                </span>
                {showContexts ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showContexts && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <Tabs value={activeContext} onValueChange={(v) => setActiveContext(v as typeof activeContext)} className="mt-3">
                      <TabsList className="grid grid-cols-4 bg-gold/10 h-9">
                        <TabsTrigger 
                          value="love" 
                          className="data-[state=active]:bg-gold/20 data-[state=active]:text-gold text-xs px-1"
                        >
                          <Heart className="w-3 h-3 mr-1" />
                          <span className="hidden sm:inline">{t('cardPreview.love')}</span>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="career"
                          className="data-[state=active]:bg-gold/20 data-[state=active]:text-gold text-xs px-1"
                        >
                          <Briefcase className="w-3 h-3 mr-1" />
                          <span className="hidden sm:inline">{t('cardPreview.career')}</span>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="spiritual"
                          className="data-[state=active]:bg-gold/20 data-[state=active]:text-gold text-xs px-1"
                        >
                          <Sun className="w-3 h-3 mr-1" />
                          <span className="hidden sm:inline">{t('cardPreview.spiritual')}</span>
                        </TabsTrigger>
                        {localizedSymbolism.contexts.health && (
                          <TabsTrigger 
                            value="health"
                            className="data-[state=active]:bg-gold/20 data-[state=active]:text-gold text-xs px-1"
                          >
                            <Activity className="w-3 h-3 mr-1" />
                            <span className="hidden sm:inline">{t('cardPreview.health')}</span>
                          </TabsTrigger>
                        )}
                      </TabsList>
                      
                      <TabsContent value="love" className="mt-2">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {localizedSymbolism.contexts.love}
                        </p>
                      </TabsContent>
                      <TabsContent value="career" className="mt-2">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {localizedSymbolism.contexts.career}
                        </p>
                      </TabsContent>
                      <TabsContent value="spiritual" className="mt-2">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {localizedSymbolism.contexts.spiritual}
                        </p>
                      </TabsContent>
                      {localizedSymbolism.contexts.health && (
                        <TabsContent value="health" className="mt-2">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {localizedSymbolism.contexts.health}
                          </p>
                        </TabsContent>
                      )}
                    </Tabs>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Numerology & Astrology - Collapsible */}
          {(localizedSymbolism?.numerology || symbolism?.element || symbolism?.zodiac) && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowNumerology(!showNumerology)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  {t('cardPreview.numerology')}
                </span>
                {showNumerology ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showNumerology && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 space-y-2">
                      {localizedSymbolism?.numerology && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {localizedSymbolism.numerology}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap gap-2">
                        {symbolism?.element && (
                          <span className="px-2 py-1 text-xs rounded-lg bg-cosmic/20 text-cosmic-light border border-cosmic/30 flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {t('cardPreview.element')}: {getElementLabel(symbolism.element)}
                          </span>
                        )}
                        {symbolism?.zodiac && (
                          <span className="px-2 py-1 text-xs rounded-lg bg-mystic/20 text-mystic-light border border-mystic/30 flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {t('cardPreview.zodiac')}: {translateZodiac(symbolism.zodiac, language)}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Timing - Collapsible */}
          {localizedSymbolism?.timing && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowTiming(!showTiming)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {t('cardPreview.timing')}
                </span>
                {showTiming ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showTiming && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {localizedSymbolism.timing}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Position context - Collapsible */}
          {positionDescription && (
            <div className="border-t border-gold/10 pt-3">
              <button
                onClick={() => setShowPositionContext(!showPositionContext)}
                className="w-full flex items-center justify-between text-sm font-medium text-gold hover:text-gold-light transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {t('cardPreview.positionContext')}
                </span>
                {showPositionContext ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <AnimatePresence>
                {showPositionContext && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed italic">
                      {positionDescription}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* AI Analysis */}
          {showAIAnalysis && (
            <div className="border-t border-gold/10 pt-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gold flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  {t('cardPreview.aiAnalysis')}
                  {effectiveGuideName && (
                    <span className="text-xs text-muted-foreground font-normal">
                      ({effectiveGuideName})
                    </span>
                  )}
                </h4>
              </div>
              
              {aiAnalysis ? (
                <div className="space-y-2">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-foreground/80 italic bg-gold/5 rounded-lg p-3 border border-gold/10"
                  >
                    {aiAnalysis}
                  </motion.p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={refreshAIAnalysis}
                    className="w-full text-muted-foreground hover:text-gold"
                  >
                    <RefreshCw className="w-3 h-3 mr-1" />
                    {t('cardPreview.refresh')}
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadAIAnalysis}
                  disabled={isLoadingAnalysis}
                  className="w-full"
                >
                  {isLoadingAnalysis ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t('cardPreview.generating')}
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4" />
                      {t('cardPreview.generate')}
                    </>
                  )}
                </Button>
              )}
            </div>
          )}

          {/* Close button */}
          <Button 
            variant="outline" 
            onClick={onClose}
            className="w-full mt-2 border-gold/30 text-gold hover:bg-gold/10"
          >
            <X className="w-4 h-4 mr-2" />
            {t('cardPreview.close')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
