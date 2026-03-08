import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { allTarotCards } from '@/data/tarotCards';

export interface GeneratedCard {
  id: string;
  card_id: string;
  deck_style_id: string;
  image_url: string;
  created_at: string;
  updated_at?: string;
}

interface UseGeneratedCardsResult {
  cards: GeneratedCard[];
  isLoading: boolean;
  isDeleting: boolean;
  error: string | null;
  fetchCardsForDeck: (deckStyleId: string) => Promise<void>;
  deleteCard: (cardDbId: string, cardId: string, deckStyleId: string) => Promise<boolean>;
  deleteAllCardsForDeck: (deckStyleId: string) => Promise<boolean>;
  refreshCards: () => Promise<void>;
}

// Cache to invalidate after deletion
const imageCache = new Map<string, string>();

export function clearImageCache(cacheKey?: string) {
  if (cacheKey) {
    imageCache.delete(cacheKey);
  } else {
    imageCache.clear();
  }
}

export function useGeneratedCards(): UseGeneratedCardsResult {
  const [cards, setCards] = useState<GeneratedCard[]>([]);
  const [currentDeckId, setCurrentDeckId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchCardsForDeck = useCallback(async (deckStyleId: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentDeckId(deckStyleId);

    try {
      // Use secure public view that excludes generation_prompt
      const { data, error: fetchError } = await supabase
        .from('generated_card_images_public')
        .select('*')
        .eq('deck_style_id', deckStyleId)
        .order('created_at', { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      setCards(data || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd pobierania kart';
      setError(message);
      console.error('Error fetching cards:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshCards = useCallback(async () => {
    if (currentDeckId) {
      await fetchCardsForDeck(currentDeckId);
    }
  }, [currentDeckId, fetchCardsForDeck]);

  const deleteCard = useCallback(async (cardDbId: string, cardId: string, deckStyleId: string): Promise<boolean> => {
    setIsDeleting(true);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('delete-card-image', {
        body: { 
          action: 'delete-single', 
          cardDbId,
          cardId,
          deckStyleId 
        }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      // Remove from local state
      setCards(prev => prev.filter(c => c.id !== cardDbId));
      
      // Clear cache for this card
      clearImageCache(`${deckStyleId}/${cardId}`);

      toast({
        title: 'Karta usunięta',
        description: `Usunięto kartę ${cardId.replace(/_/g, ' ')}`
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd usuwania karty';
      setError(message);
      toast({
        title: 'Błąd',
        description: message,
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsDeleting(false);
    }
  }, [toast]);

  const deleteAllCardsForDeck = useCallback(async (deckStyleId: string): Promise<boolean> => {
    setIsDeleting(true);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('delete-card-image', {
        body: { 
          action: 'delete-deck', 
          deckStyleId 
        }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      // Clear all cards from state
      setCards([]);
      
      // Clear all cache entries for this deck
      for (const card of allTarotCards) {
        clearImageCache(`${deckStyleId}/${card.id}`);
      }

      toast({
        title: 'Talia usunięta',
        description: `Usunięto ${data.deletedCount || 'wszystkie'} karty z talii`
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Błąd usuwania talii';
      setError(message);
      toast({
        title: 'Błąd',
        description: message,
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsDeleting(false);
    }
  }, [toast]);

  return {
    cards,
    isLoading,
    isDeleting,
    error,
    fetchCardsForDeck,
    deleteCard,
    deleteAllCardsForDeck,
    refreshCards
  };
}

// Get card info from tarotCards data
export function getCardInfo(cardId: string) {
  return allTarotCards.find(c => c.id === cardId);
}
