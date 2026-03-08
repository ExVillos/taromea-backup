import { useState, useEffect, useCallback } from 'react';
import { TarotCard, allTarotCards } from '@/data/tarotCards';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export interface AIMessage {
  message: string;
  advice: string;
  keyword: string;
}

export interface CardOfTheDayData {
  card: TarotCard;
  isReversed: boolean;
  date: string;
  aiMessage?: AIMessage;
  savedToJournal?: boolean;
  journalEntryId?: string;
  feedbackGiven?: boolean;
  historyId?: string;
}

interface TimeUntilNextDraw {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

// Helper to cast supabase client for new tables not yet in types
const getCardOfDayHistoryTable = () => {
  return (supabase as any).from('card_of_day_history');
};

export function useCardOfTheDay() {
  const { user } = useAuth();
  const [todayCard, setTodayCard] = useState<CardOfTheDayData | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isGeneratingMessage, setIsGeneratingMessage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // YYYY-MM-DD
  };

  // Fetch from database for logged-in users
  const fetchFromDatabase = useCallback(async () => {
    if (!user) return null;

    try {
      const { data, error: fetchError } = await getCardOfDayHistoryTable()
        .select('*')
        .eq('user_id', user.id)
        .eq('drawn_at', getTodayString())
        .maybeSingle();

      if (fetchError) {
        console.error('Error fetching card of day from DB:', fetchError);
        return null;
      }

      if (data) {
        const fullCard = allTarotCards.find(c => c.id === data.card_id);
        if (fullCard) {
          return {
            card: fullCard,
            isReversed: data.is_reversed,
            date: data.drawn_at,
            aiMessage: data.ai_message ? JSON.parse(data.ai_message) : undefined,
            savedToJournal: data.saved_to_journal,
            journalEntryId: data.journal_entry_id,
            feedbackGiven: data.feedback_helpful !== null,
            historyId: data.id
          } as CardOfTheDayData;
        }
      }
      return null;
    } catch (err) {
      console.error('Error in fetchFromDatabase:', err);
      return null;
    }
  }, [user]);

  // Save to database for logged-in users
  const saveToDatabase = useCallback(async (cardData: CardOfTheDayData) => {
    if (!user) return null;

    try {
      const { data, error: insertError } = await getCardOfDayHistoryTable()
        .upsert({
          user_id: user.id,
          card_id: cardData.card.id,
          is_reversed: cardData.isReversed,
          drawn_at: cardData.date,
          ai_message: cardData.aiMessage ? JSON.stringify(cardData.aiMessage) : null,
          saved_to_journal: cardData.savedToJournal || false,
          journal_entry_id: cardData.journalEntryId || null,
        }, {
          onConflict: 'user_id,drawn_at'
        })
        .select()
        .single();

      if (insertError) {
        console.error('Error saving card of day to DB:', insertError);
        return null;
      }

      return data?.id;
    } catch (err) {
      console.error('Error in saveToDatabase:', err);
      return null;
    }
  }, [user]);

  // Generate AI message
  const generateAIMessage = useCallback(async (
    card: TarotCard, 
    isReversed: boolean,
    mentorStyle?: string,
    language: string = 'pl',
    forceRefresh: boolean = false
  ): Promise<AIMessage | null> => {
    setIsGeneratingMessage(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('card-of-day-message', {
        body: {
          cardName: card.name,
          cardNamePl: card.namePl,
          isReversed,
          meanings: card.meanings,
          keywords: card.keywords,
          mentorStyle,
          language,
          forceRefresh
        }
      });

      if (fnError) {
        console.error('Edge function error:', fnError);
        setError('Nie udało się wygenerować przesłania');
        return null;
      }

      if (data.error) {
        setError(data.error);
        return null;
      }

      return data as AIMessage;
    } catch (err) {
      console.error('Error generating AI message:', err);
      setError('Wystąpił błąd podczas generowania przesłania');
      return null;
    } finally {
      setIsGeneratingMessage(false);
    }
  }, []);

  // Update AI message in database
  const updateAIMessageInDB = useCallback(async (aiMessage: AIMessage) => {
    if (!user || !todayCard?.historyId) return;

    try {
      await getCardOfDayHistoryTable()
        .update({ ai_message: JSON.stringify(aiMessage) })
        .eq('id', todayCard.historyId);
    } catch (err) {
      console.error('Error updating AI message in DB:', err);
    }
  }, [user, todayCard?.historyId]);

  // Save feedback
  const saveFeedback = useCallback(async (helpful: boolean) => {
    if (!user || !todayCard?.historyId) return;

    try {
      await getCardOfDayHistoryTable()
        .update({ feedback_helpful: helpful })
        .eq('id', todayCard.historyId);

      setTodayCard(prev => prev ? { ...prev, feedbackGiven: true } : null);
    } catch (err) {
      console.error('Error saving feedback:', err);
    }
  }, [user, todayCard?.historyId]);

  // Mark as saved to journal
  const markSavedToJournal = useCallback(async (journalEntryId: string) => {
    if (!user || !todayCard?.historyId) return;

    try {
      await getCardOfDayHistoryTable()
        .update({ 
          saved_to_journal: true,
          journal_entry_id: journalEntryId 
        })
        .eq('id', todayCard.historyId);

      setTodayCard(prev => prev ? { 
        ...prev, 
        savedToJournal: true, 
        journalEntryId 
      } : null);
    } catch (err) {
      console.error('Error marking as saved to journal:', err);
    }
  }, [user, todayCard?.historyId]);

  // Get time until next draw
  const getTimeUntilNextDraw = useCallback((): TimeUntilNextDraw => {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    
    const diff = midnight.getTime() - now.getTime();
    const totalSeconds = Math.floor(diff / 1000);
    
    if (diff <= 0) {
      return { hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
    }
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { hours, minutes, seconds, totalSeconds };
  }, []);

  // Load today's card on mount
  useEffect(() => {
    const loadTodayCard = async () => {
      // First try to load from database if logged in
      if (user) {
        const dbCard = await fetchFromDatabase();
        if (dbCard) {
          setTodayCard(dbCard);
          return;
        }
      }

      // Fall back to localStorage
      const stored = localStorage.getItem('cardOfTheDay');
      if (stored) {
        const data = JSON.parse(stored) as CardOfTheDayData;
        if (data.date === getTodayString()) {
          const fullCard = allTarotCards.find(c => c.id === data.card.id);
          if (fullCard) {
            const cardData = { ...data, card: fullCard };
            setTodayCard(cardData);

            // If logged in but not in DB, save it
            if (user) {
              const historyId = await saveToDatabase(cardData);
              if (historyId) {
                setTodayCard(prev => prev ? { ...prev, historyId } : null);
              }
            }
          }
        }
      }
    };

    loadTodayCard();
  }, [user, fetchFromDatabase, saveToDatabase]);

  // Draw card function
  const drawCard = useCallback(async (mentorStyle?: string, language: string = 'pl') => {
    setIsDrawing(true);
    setError(null);
    
    // Simulate drawing animation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const randomIndex = Math.floor(Math.random() * allTarotCards.length);
    const card = allTarotCards[randomIndex];
    const isReversed = Math.random() > 0.5;
    const today = getTodayString();
    
    const newCardData: CardOfTheDayData = {
      card,
      isReversed,
      date: today
    };
    
    // Save to localStorage immediately
    localStorage.setItem('cardOfTheDay', JSON.stringify(newCardData));
    setTodayCard(newCardData);
    setIsDrawing(false);

    // Save to database if logged in
    if (user) {
      const historyId = await saveToDatabase(newCardData);
      if (historyId) {
        setTodayCard(prev => prev ? { ...prev, historyId } : null);
      }
    }

    // Generate AI message
    const aiMessage = await generateAIMessage(card, isReversed, mentorStyle, language);
    if (aiMessage) {
      const updatedCardData = { ...newCardData, aiMessage };
      setTodayCard(prev => prev ? { ...prev, aiMessage } : null);
      localStorage.setItem('cardOfTheDay', JSON.stringify(updatedCardData));

      // Update in database
      if (user) {
        await updateAIMessageInDB(aiMessage);
      }
    }
  }, [user, saveToDatabase, generateAIMessage, updateAIMessageInDB]);

  // Regenerate AI message (with optional forceRefresh to bypass cache)
  const regenerateAIMessage = useCallback(async (mentorStyle?: string, language: string = 'pl', forceRefresh: boolean = true) => {
    if (!todayCard) return;

    const aiMessage = await generateAIMessage(todayCard.card, todayCard.isReversed, mentorStyle, language, forceRefresh);
    if (aiMessage) {
      setTodayCard(prev => prev ? { ...prev, aiMessage } : null);
      
      const updatedCardData = { ...todayCard, aiMessage };
      localStorage.setItem('cardOfTheDay', JSON.stringify(updatedCardData));

      if (user) {
        await updateAIMessageInDB(aiMessage);
      }
    }
  }, [todayCard, user, generateAIMessage, updateAIMessageInDB]);

  const hasDrawnToday = !!todayCard && todayCard.date === getTodayString();

  return {
    todayCard,
    isDrawing,
    isGeneratingMessage,
    error,
    drawCard,
    hasDrawnToday,
    generateAIMessage,
    regenerateAIMessage,
    saveFeedback,
    markSavedToJournal,
    getTimeUntilNextDraw
  };
}
