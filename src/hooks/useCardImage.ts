import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { toast as sonnerToast } from 'sonner';
import { toSignedUrl } from '@/hooks/useSignedUrl';

// Error types for better handling
export type GenerationErrorCode = 
  | 'rate_limit' 
  | 'no_credits' 
  | 'content_moderation' 
  | 'no_image_after_retries' 
  | 'unknown';

export interface GenerationError {
  cardId: string;
  errorCode: GenerationErrorCode;
  message: string;
  attempts?: number;
}

interface UseCardImageResult {
  imageUrl: string | null;
  isLoading: boolean;
  isGenerating: boolean;
  error: string | null;
  generate: () => Promise<void>;
}

// Cache for already fetched images
const imageCache = new Map<string, string>();

// Queue to prevent duplicate generation requests
const generationQueue = new Set<string>();

// Try to extract a JSON error payload from Supabase function error messages.
// Example message: `Error, {"error":"no_credits","message":"..."}`
function extractErrorPayloadFromMessage(message: string): Record<string, any> | null {
  const jsonStart = message.indexOf('{');
  if (jsonStart === -1) return null;

  const jsonStr = message.slice(jsonStart);
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function inferErrorCode(message: string): GenerationErrorCode | null {
  if (!message) return null;
  if (message.includes('no_credits') || message.toLowerCase().includes('brak kredyt')) return 'no_credits';
  if (message.includes('rate_limit') || message.toLowerCase().includes('rate limit')) return 'rate_limit';
  return null;
}

export function useCardImage(cardId: string, deckStyleId: string): UseCardImageResult {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const cacheKey = `${deckStyleId}/${cardId}`;

  // Check cache and database for existing image
  useEffect(() => {
    const checkExisting = async () => {
      // Check memory cache first
      if (imageCache.has(cacheKey)) {
        setImageUrl(imageCache.get(cacheKey)!);
        setIsLoading(false);
        return;
      }

      try {
        // Check database for existing image using secure public view
        const { data, error: dbError } = await supabase
          .from('generated_card_images_public')
          .select('image_url')
          .eq('deck_style_id', deckStyleId)
          .eq('card_id', cardId)
          .maybeSingle();

        if (dbError) {
          console.error('Error checking for existing image:', dbError);
        }

        if (data?.image_url) {
          // Convert to signed URL for private storage
          const signedUrl = await toSignedUrl(data.image_url);
          imageCache.set(cacheKey, signedUrl);
          setImageUrl(signedUrl);
        }
      } catch (err) {
        console.error('Error checking image:', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkExisting();
  }, [cardId, deckStyleId, cacheKey]);

  // Generate image function
  const generate = useCallback(async () => {
    // Prevent duplicate requests
    if (generationQueue.has(cacheKey)) {
      return;
    }

    generationQueue.add(cacheKey);
    setIsGenerating(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('generate-tarot-image', {
        body: { deckStyleId, cardId }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      if (data?.imageUrl) {
        // Convert to signed URL for private storage
        const signedUrl = await toSignedUrl(data.imageUrl);
        imageCache.set(cacheKey, signedUrl);
        setImageUrl(signedUrl);

        if (!data.cached) {
          toast({
            title: 'Obraz wygenerowany',
            description: `Karta ${cardId.replace(/_/g, ' ')} została wygenerowana`
          });
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd generowania obrazu';
      setError(message);
      
      // Show toast for actionable errors (rate limit / credits exhausted)
      const payload = extractErrorPayloadFromMessage(message);
      const payloadCode = (payload?.errorCode ?? payload?.error) as GenerationErrorCode | undefined;
      const errorCode = payloadCode ?? inferErrorCode(message);

      if (errorCode === 'no_credits' || message.includes('Payment required')) {
        toast({
          title: 'Brak kredytów AI',
          description: (typeof payload?.message === 'string' && payload.message)
            ? payload.message
            : 'Doładuj kredyty w ustawieniach Lovable, aby kontynuować.',
          variant: 'destructive'
        });
      } else if (errorCode === 'rate_limit' || message.includes('Rate limit')) {
        toast({
          title: 'Limit zapytań przekroczony',
          description: (typeof payload?.message === 'string' && payload.message)
            ? payload.message
            : message,
          variant: 'destructive'
        });
      }
    } finally {
      setIsGenerating(false);
      generationQueue.delete(cacheKey);
    }
  }, [cardId, deckStyleId, cacheKey, toast]);

  return {
    imageUrl,
    isLoading,
    isGenerating,
    error,
    generate
  };
}

// Batch generation result with detailed error tracking
export interface BatchGenerationResult {
  successCount: number;
  errorCount: number;
  skippedCount: number;
  failedCards: GenerationError[];
  stoppedEarly: boolean;
  stopReason?: 'rate_limit' | 'no_credits' | 'user_cancelled';
}

// Hook for batch generation of cards with improved error handling
export function useCardImageBatch() {
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentCard, setCurrentCard] = useState<string | null>(null);
  const [failedCards, setFailedCards] = useState<GenerationError[]>([]);
  const [successCount, setSuccessCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const { toast } = useToast();

  const resetStats = useCallback(() => {
    setFailedCards([]);
    setSuccessCount(0);
    setErrorCount(0);
    setSkippedCount(0);
  }, []);

  const generateBatch = useCallback(async (
    cardIds: string[],
    deckStyleId: string,
    onProgress?: (current: number, total: number, cardId: string) => void,
    onError?: (error: GenerationError) => void
  ): Promise<BatchGenerationResult> => {
    setIsGenerating(true);
    setTotal(cardIds.length);
    setProgress(0);
    resetStats();

    const result: BatchGenerationResult = {
      successCount: 0,
      errorCount: 0,
      skippedCount: 0,
      failedCards: [],
      stoppedEarly: false
    };

    // Helper function to invoke with network retry
    const invokeWithRetry = async (cardId: string, maxRetries = 3): Promise<{ data: any; error: any }> => {
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          const response = await supabase.functions.invoke('generate-tarot-image', {
            body: { deckStyleId, cardId }
          });
          return response;
        } catch (networkErr) {
          const isNetworkError = 
            networkErr instanceof Error && 
            (networkErr.message.includes('Network') || 
             networkErr.message.includes('connection') ||
             networkErr.message.includes('fetch') ||
             networkErr.message.includes('timeout'));
          
          if (isNetworkError && attempt < maxRetries) {
            console.warn(`Network error for ${cardId}, retry ${attempt}/${maxRetries}`);
            // Exponential backoff: 2s, 4s, 8s
            await new Promise(resolve => setTimeout(resolve, 2000 * Math.pow(2, attempt - 1)));
            continue;
          }
          throw networkErr;
        }
      }
      return { data: null, error: { message: 'Max retries exceeded' } };
    };

    for (let i = 0; i < cardIds.length; i++) {
      const cardId = cardIds[i];
      setCurrentCard(cardId);
      setProgress(i);

      if (onProgress) {
        onProgress(i, cardIds.length, cardId);
      }

      try {
        const { data, error } = await invokeWithRetry(cardId);

        if (error) {
          const errorMsg = typeof (error as any)?.message === 'string' ? (error as any).message : String(error);
          const payload = extractErrorPayloadFromMessage(errorMsg);
          const payloadCode = (payload?.errorCode ?? payload?.error) as GenerationErrorCode | undefined;
          const inferredCode = payloadCode ?? inferErrorCode(errorMsg);

          // Stop the whole batch on "no credits" / rate limit to avoid spamming errors.
          if (inferredCode === 'no_credits') {
            const genError: GenerationError = {
              cardId,
              errorCode: 'no_credits',
              message: (typeof payload?.message === 'string' && payload.message) ? payload.message : 'Brak kredytów AI',
              attempts: typeof payload?.attempts === 'number' ? payload.attempts : undefined,
            };

            result.errorCount++;
            result.failedCards.push(genError);
            result.stoppedEarly = true;
            result.stopReason = 'no_credits';

            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);

            sonnerToast.error('Brak kredytów AI', {
              description: 'Doładuj kredyty w ustawieniach Lovable aby kontynuować.',
              duration: 15000,
            });

            if (onError) onError(genError);
            console.error(`Error generating ${cardId}:`, error);
            break;
          }

          if (inferredCode === 'rate_limit') {
            const genError: GenerationError = {
              cardId,
              errorCode: 'rate_limit',
              message: (typeof payload?.message === 'string' && payload.message) ? payload.message : 'Limit zapytań przekroczony',
              attempts: typeof payload?.attempts === 'number' ? payload.attempts : undefined,
            };

            result.errorCount++;
            result.failedCards.push(genError);
            result.stoppedEarly = true;
            result.stopReason = 'rate_limit';

            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);

            sonnerToast.error('Limit zapytań przekroczony', {
              description: 'Poczekaj kilka minut i spróbuj ponownie.',
              duration: 10000,
            });

            if (onError) onError(genError);
            console.error(`Error generating ${cardId}:`, error);
            break;
          }

          const isNetworkError = /network|connection|fetch|timeout|\b500\b/i.test(errorMsg);

          const genError: GenerationError = {
            cardId,
            errorCode: 'unknown',
            message: (typeof payload?.message === 'string' && payload.message)
              ? payload.message
              : (errorMsg || (isNetworkError ? 'Błąd połączenia sieciowego' : 'Nieznany błąd'))
          };

          result.errorCount++;
          result.failedCards.push(genError);
          setErrorCount(prev => prev + 1);
          setFailedCards(prev => [...prev, genError]);
          if (onError) onError(genError);
          console.error(`Error generating ${cardId}:`, error);
        } else if (data?.error || data?.errorCode) {
          const errorCode = data.errorCode as GenerationErrorCode || 'unknown';
          const genError: GenerationError = {
            cardId,
            errorCode,
            message: data.message || data.error || 'Błąd generowania',
            attempts: data.attempts
          };

          // Handle different error types
          if (errorCode === 'content_moderation') {
            result.skippedCount++;
            setSkippedCount(prev => prev + 1);
            
            sonnerToast.warning(`Pominięto: ${cardId.replace(/_/g, ' ')}`, {
              description: 'Karta zablokowana przez moderację treści'
            });
          } else if (errorCode === 'rate_limit') {
            result.errorCount++;
            result.failedCards.push(genError);
            result.stoppedEarly = true;
            result.stopReason = 'rate_limit';
            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);
            
            sonnerToast.error('Limit zapytań przekroczony', {
              description: 'Poczekaj kilka minut i spróbuj ponownie.',
              duration: 10000
            });
            
            if (onError) onError(genError);
            break;
          } else if (errorCode === 'no_credits') {
            result.errorCount++;
            result.failedCards.push(genError);
            result.stoppedEarly = true;
            result.stopReason = 'no_credits';
            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);
            
            sonnerToast.error('Brak kredytów AI', {
              description: 'Doładuj kredyty w ustawieniach Lovable aby kontynuować.',
              duration: 15000
            });
            
            if (onError) onError(genError);
            break;
          } else if (errorCode === 'no_image_after_retries') {
            result.errorCount++;
            result.failedCards.push(genError);
            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);
            
            sonnerToast.warning(`Błąd: ${cardId.replace(/_/g, ' ')}`, {
              description: `Nie wygenerowano obrazu po ${data.attempts || 3} próbach`
            });
            
            if (onError) onError(genError);
          } else {
            result.errorCount++;
            result.failedCards.push(genError);
            setErrorCount(prev => prev + 1);
            setFailedCards(prev => [...prev, genError]);
            if (onError) onError(genError);
          }
          
          console.error(`Error generating ${cardId}:`, data.error, data.errorCode);
        } else {
          if (!data?.cached) {
            result.successCount++;
            setSuccessCount(prev => prev + 1);
          }
          // Update cache with signed URL
          if (data?.imageUrl) {
            const signedUrl = await toSignedUrl(data.imageUrl);
            imageCache.set(`${deckStyleId}/${cardId}`, signedUrl);
          }
        }

        // Small delay between requests to avoid rate limiting
        if (i < cardIds.length - 1 && !result.stoppedEarly) {
          await new Promise(resolve => setTimeout(resolve, 1500));
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : '';
        const isNetworkError = errorMsg.includes('Network') || 
                                errorMsg.includes('connection') || 
                                errorMsg.includes('500');
        
        const genError: GenerationError = {
          cardId,
          errorCode: 'unknown',
          message: isNetworkError 
            ? 'Błąd połączenia sieciowego - spróbuj ponownie' 
            : (err instanceof Error ? err.message : 'Nieznany błąd')
        };
        result.errorCount++;
        result.failedCards.push(genError);
        setErrorCount(prev => prev + 1);
        setFailedCards(prev => [...prev, genError]);
        if (onError) onError(genError);
        console.error(`Error generating ${cardId}:`, err);
      }
    }

    setProgress(cardIds.length);
    setIsGenerating(false);
    setCurrentCard(null);

    // Show final summary toast
    if (result.stoppedEarly) {
      if (result.stopReason === 'no_credits') {
        toast({
          title: 'Generowanie zatrzymane',
          description: `Brak kredytów AI. Wygenerowano ${result.successCount} kart przed zatrzymaniem.`,
          variant: 'destructive'
        });
      } else if (result.stopReason === 'rate_limit') {
        toast({
          title: 'Generowanie zatrzymane',
          description: `Limit zapytań przekroczony. Wygenerowano ${result.successCount} kart.`,
          variant: 'destructive'
        });
      }
    } else {
      const summary = [];
      if (result.successCount > 0) summary.push(`✓ ${result.successCount} nowych`);
      if (result.skippedCount > 0) summary.push(`⊘ ${result.skippedCount} pominiętych`);
      if (result.errorCount > 0) summary.push(`✗ ${result.errorCount} błędów`);
      
      toast({
        title: 'Generowanie zakończone',
        description: summary.join(' • ') || 'Brak zmian',
        variant: result.errorCount > 0 ? 'destructive' : 'default'
      });
    }

    return result;
  }, [toast, resetStats]);

  // Regenerate only failed cards
  const regenerateFailed = useCallback(async (
    deckStyleId: string,
    onProgress?: (current: number, total: number, cardId: string) => void
  ): Promise<BatchGenerationResult> => {
    const failedCardIds = failedCards
      .filter(err => err.errorCode !== 'content_moderation') // Don't retry moderation blocks
      .map(err => err.cardId);
    
    if (failedCardIds.length === 0) {
      toast({
        title: 'Brak kart do regeneracji',
        description: 'Wszystkie karty z błędami to blokady moderacji - nie można ich ponowić.'
      });
      return { successCount: 0, errorCount: 0, skippedCount: 0, failedCards: [], stoppedEarly: false };
    }

    return generateBatch(failedCardIds, deckStyleId, onProgress);
  }, [failedCards, generateBatch, toast]);

  return {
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
    resetStats
  };
}

// Interface for missing cards info
export interface MissingCardsInfo {
  missing: string[];
  existing: string[];
  total: number;
  majorArcana: { missing: number; total: number; missingIds: string[] };
  minorArcana: { missing: number; total: number; missingIds: string[] };
  suits: Record<string, { missing: number; total: number; missingIds: string[] }>;
}

// Get missing cards for a deck
export async function getMissingCards(
  allCardIds: string[],
  deckStyleId: string,
  options?: {
    majorArcanaIds?: string[];
    minorArcanaIds?: string[];
    suitCards?: Record<string, string[]>;
  }
): Promise<MissingCardsInfo> {
  // Fetch existing cards from database
  const { data, error } = await supabase
    .from('generated_card_images')
    .select('card_id')
    .eq('deck_style_id', deckStyleId);

  if (error) {
    console.error('Error fetching existing cards:', error);
    return {
      missing: allCardIds,
      existing: [],
      total: allCardIds.length,
      majorArcana: { missing: options?.majorArcanaIds?.length || 0, total: options?.majorArcanaIds?.length || 0, missingIds: options?.majorArcanaIds || [] },
      minorArcana: { missing: options?.minorArcanaIds?.length || 0, total: options?.minorArcanaIds?.length || 0, missingIds: options?.minorArcanaIds || [] },
      suits: {}
    };
  }

  const existingIds = new Set(data?.map(row => row.card_id) || []);
  const missing = allCardIds.filter(id => !existingIds.has(id));
  const existing = allCardIds.filter(id => existingIds.has(id));

  // Calculate major/minor arcana stats
  const majorArcanaIds = options?.majorArcanaIds || [];
  const minorArcanaIds = options?.minorArcanaIds || [];
  
  const missingMajor = majorArcanaIds.filter(id => !existingIds.has(id));
  const missingMinor = minorArcanaIds.filter(id => !existingIds.has(id));

  // Calculate suit stats
  const suits: Record<string, { missing: number; total: number; missingIds: string[] }> = {};
  if (options?.suitCards) {
    for (const [suitName, suitCardIds] of Object.entries(options.suitCards)) {
      const missingSuitCards = suitCardIds.filter(id => !existingIds.has(id));
      suits[suitName] = {
        missing: missingSuitCards.length,
        total: suitCardIds.length,
        missingIds: missingSuitCards
      };
    }
  }

  return {
    missing,
    existing,
    total: allCardIds.length,
    majorArcana: { missing: missingMajor.length, total: majorArcanaIds.length, missingIds: missingMajor },
    minorArcana: { missing: missingMinor.length, total: minorArcanaIds.length, missingIds: missingMinor },
    suits
  };
}

// Get all generated images for a deck
export async function getGeneratedImagesForDeck(deckStyleId: string): Promise<Map<string, string>> {
  const { data, error } = await supabase
    .from('generated_card_images')
    .select('card_id, image_url')
    .eq('deck_style_id', deckStyleId);

  const result = new Map<string, string>();

  if (error) {
    console.error('Error fetching generated images:', error);
    return result;
  }

  for (const row of data || []) {
    result.set(row.card_id, row.image_url);
    imageCache.set(`${deckStyleId}/${row.card_id}`, row.image_url);
  }

  return result;
}

// Get generation stats
export async function getGenerationStats(): Promise<{
  totalGenerated: number;
  byDeck: Record<string, number>;
}> {
  const { data, error } = await supabase
    .from('generated_card_images')
    .select('deck_style_id');

  if (error) {
    console.error('Error fetching stats:', error);
    return { totalGenerated: 0, byDeck: {} };
  }

  const byDeck: Record<string, number> = {};
  for (const row of data || []) {
    byDeck[row.deck_style_id] = (byDeck[row.deck_style_id] || 0) + 1;
  }

  return {
    totalGenerated: data?.length || 0,
    byDeck
  };
}
