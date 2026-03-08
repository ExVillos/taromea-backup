import { useState, useCallback, useMemo, useReducer } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { drawRandomCards } from '@/data/tarotCards';
import type { Json } from '@/integrations/supabase/types';
import type { 
  SpreadSession, 
  SessionMessage, 
  SessionCard, 
  CreateSessionParams,
  FollowUpResult 
} from '@/types/spreadSession';

const MAX_FOLLOW_UPS = 5;
const FOLLOW_UP_CARD_COUNT = 3;

// Helper to convert SessionCard[] to Json
const cardsToJson = (cards: SessionCard[]): Json => {
  return cards.map(c => ({
    cardId: c.cardId,
    isReversed: c.isReversed,
    positionIndex: c.positionIndex,
    positionName: c.positionName,
  })) as unknown as Json;
};

// Helper to convert SessionMessage[] to Json
const messagesToJson = (messages: SessionMessage[]): Json => {
  return messages.map(m => ({
    id: m.id,
    role: m.role,
    content: m.content,
    timestamp: m.timestamp,
    cards: m.cards ? m.cards.map(c => ({
      cardId: c.cardId,
      isReversed: c.isReversed,
      positionIndex: c.positionIndex,
      positionName: c.positionName,
    })) : undefined,
  })) as unknown as Json;
};

// Helper to parse Json to SessionCard[]
const parseCards = (json: Json | null): SessionCard[] => {
  if (!json || !Array.isArray(json)) return [];
  return json.map((c: unknown) => {
    const card = c as Record<string, unknown>;
    return {
      cardId: String(card.cardId || ''),
      isReversed: Boolean(card.isReversed),
      positionIndex: Number(card.positionIndex || 0),
      positionName: String(card.positionName || ''),
    };
  });
};

// Helper to parse Json to SessionMessage[]
const parseMessages = (json: Json | null): SessionMessage[] => {
  if (!json || !Array.isArray(json)) return [];
  return json.map((m: unknown) => {
    const msg = m as Record<string, unknown>;
    return {
      id: String(msg.id || ''),
      role: (msg.role as 'user' | 'assistant' | 'system') || 'user',
      content: String(msg.content || ''),
      timestamp: String(msg.timestamp || new Date().toISOString()),
      cards: msg.cards ? parseCards(msg.cards as Json) : undefined,
    };
  });
};

// Session state reducer for batch updates
type SessionState = {
  currentSession: SpreadSession | null;
  isLoading: boolean;
  error: string | null;
};

type SessionAction =
  | { type: 'SET_SESSION'; payload: SpreadSession | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_SESSION'; payload: Partial<SpreadSession> }
  | { type: 'BATCH_UPDATE'; payload: { session?: SpreadSession | null; loading?: boolean; error?: string | null } }
  | { type: 'CLEAR' };

function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'SET_SESSION':
      return { ...state, currentSession: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'UPDATE_SESSION':
      return state.currentSession 
        ? { ...state, currentSession: { ...state.currentSession, ...action.payload } }
        : state;
    case 'BATCH_UPDATE':
      return {
        currentSession: action.payload.session !== undefined ? action.payload.session : state.currentSession,
        isLoading: action.payload.loading !== undefined ? action.payload.loading : state.isLoading,
        error: action.payload.error !== undefined ? action.payload.error : state.error,
      };
    case 'CLEAR':
      return { currentSession: null, isLoading: false, error: null };
    default:
      return state;
  }
}

export function useSpreadSession() {
  const [state, dispatch] = useReducer(sessionReducer, {
    currentSession: null,
    isLoading: false,
    error: null,
  });
  
  const { toast } = useToast();
  const { language } = useLanguage();
  
  // Memoized derived values
  const { currentSession, isLoading, error } = state;
  
  const sessionStats = useMemo(() => {
    if (!currentSession) return null;
    return {
      totalCards: currentSession.drawnCards.length + currentSession.followUpCards.length,
      messagesCount: currentSession.messages.length,
      remainingFollowUps: currentSession.maxFollowUps - currentSession.followUpCount,
      canFollowUp: currentSession.followUpCount < currentSession.maxFollowUps && !currentSession.isCompleted,
    };
  }, [currentSession]);

  // Create a new spread session
  const createSession = useCallback(async (params: CreateSessionParams): Promise<SpreadSession | null> => {
    dispatch({ type: 'BATCH_UPDATE', payload: { loading: true, error: null } });

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        dispatch({ type: 'SET_ERROR', payload: language === 'pl' ? 'Musisz być zalogowany' : 'You must be logged in' });
        return null;
      }

      const now = new Date().toISOString();
      // Support both guideId and legacy mentorId
      const effectiveGuideId = params.guideId || params.mentorId || '';
      const effectiveAiSuggestedGuideId = params.aiSuggestedGuideId || params.aiSuggestedMentorId;
      
      const session: SpreadSession = {
        id: crypto.randomUUID(),
        userId: user.id,
        spreadId: params.spreadId,
        spreadName: params.spreadName,
        categoryId: params.categoryId,
        guideId: effectiveGuideId,
        userIntention: params.userIntention,
        customFieldValues: params.customFieldValues || {},
        drawnCards: params.drawnCards,
        messages: [],
        followUpCount: 0,
        maxFollowUps: MAX_FOLLOW_UPS,
        followUpCards: [],
        deckStyleId: params.deckStyleId || 'classic-golden',
        aiSuggestedGuideId: effectiveAiSuggestedGuideId,
        aiSuggestionAccepted: params.aiSuggestionAccepted,
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
      };

      // Save to database
      const { error: dbError } = await supabase
        .from('spread_sessions')
        .insert({
          id: session.id,
          user_id: session.userId,
          spread_id: session.spreadId,
          spread_name: session.spreadName,
          category_id: session.categoryId,
          guide_id: session.guideId,
          user_intention: session.userIntention,
          custom_field_values: session.customFieldValues as unknown as Json,
          drawn_cards: cardsToJson(session.drawnCards),
          messages: messagesToJson(session.messages),
          follow_up_count: session.followUpCount,
          max_follow_ups: session.maxFollowUps,
          follow_up_cards: cardsToJson(session.followUpCards),
          deck_style_id: session.deckStyleId,
          ai_suggested_guide_id: session.aiSuggestedGuideId,
          ai_suggestion_accepted: session.aiSuggestionAccepted,
          is_completed: session.isCompleted,
        });

      if (dbError) {
        console.error('Error creating session:', dbError);
        throw new Error(dbError.message);
      }

      dispatch({ type: 'BATCH_UPDATE', payload: { session, loading: false } });
      return session;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      dispatch({ type: 'BATCH_UPDATE', payload: { error: message, loading: false } });
      toast({
        title: language === 'pl' ? 'Błąd' : 'Error',
        description: message,
        variant: 'destructive',
      });
      return null;
    }
  }, [language, toast]);

  // Add a message to the session
  const addMessage = useCallback(async (
    sessionId: string, 
    role: 'user' | 'assistant' | 'system', 
    content: string,
    cards?: SessionCard[]
  ): Promise<boolean> => {
    if (!currentSession || currentSession.id !== sessionId) return false;

    const message: SessionMessage = {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date().toISOString(),
      cards,
    };

    const updatedMessages = [...currentSession.messages, message];

    // Optimistic update
    dispatch({ type: 'UPDATE_SESSION', payload: { messages: updatedMessages } });

    try {
      const { error: dbError } = await supabase
        .from('spread_sessions')
        .update({
          messages: messagesToJson(updatedMessages),
          updated_at: new Date().toISOString(),
        })
        .eq('id', sessionId);

      if (dbError) throw new Error(dbError.message);

      return true;
    } catch (err) {
      console.error('Error adding message:', err);
      // Rollback on error
      dispatch({ type: 'UPDATE_SESSION', payload: { messages: currentSession.messages } });
      return false;
    }
  }, [currentSession]);

  // Process a follow-up question (draws 3 new cards)
  const processFollowUp = useCallback(async (
    sessionId: string,
    question: string,
    getPositionName: (index: number) => string
  ): Promise<FollowUpResult | null> => {
    if (!currentSession || currentSession.id !== sessionId) return null;
    if (currentSession.followUpCount >= currentSession.maxFollowUps) {
      return {
        newCards: [],
        canContinue: false,
        remainingFollowUps: 0,
      };
    }

    try {
      // Draw 3 new cards for the follow-up
      const cards = drawRandomCards(FOLLOW_UP_CARD_COUNT);
      const baseIndex = currentSession.drawnCards.length + currentSession.followUpCards.length;
      
      const newCards: SessionCard[] = cards.map((card, index) => ({
        cardId: card.id,
        isReversed: Math.random() > 0.7,
        positionIndex: baseIndex + index,
        positionName: getPositionName(index),
      }));

      const newFollowUpCount = currentSession.followUpCount + 1;
      const allFollowUpCards = [...currentSession.followUpCards, ...newCards];

      // Add user message with drawn cards
      const userMessage: SessionMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: question,
        timestamp: new Date().toISOString(),
        cards: newCards,
      };

      const updatedMessages = [...currentSession.messages, userMessage];

      // Optimistic batch update
      dispatch({ 
        type: 'UPDATE_SESSION', 
        payload: { 
          followUpCount: newFollowUpCount, 
          followUpCards: allFollowUpCards, 
          messages: updatedMessages 
        } 
      });

      // Update database
      const { error: dbError } = await supabase
        .from('spread_sessions')
        .update({
          follow_up_count: newFollowUpCount,
          follow_up_cards: cardsToJson(allFollowUpCards),
          messages: messagesToJson(updatedMessages),
          updated_at: new Date().toISOString(),
        })
        .eq('id', sessionId);

      if (dbError) throw new Error(dbError.message);

      return {
        newCards,
        canContinue: newFollowUpCount < MAX_FOLLOW_UPS,
        remainingFollowUps: MAX_FOLLOW_UPS - newFollowUpCount,
      };
    } catch (err) {
      console.error('Error processing follow-up:', err);
      // Rollback on error
      dispatch({ 
        type: 'UPDATE_SESSION', 
        payload: { 
          followUpCount: currentSession.followUpCount, 
          followUpCards: currentSession.followUpCards, 
          messages: currentSession.messages 
        } 
      });
      return null;
    }
  }, [currentSession]);

  // Complete the session
  const completeSession = useCallback(async (
    sessionId: string,
    journalEntryId?: string
  ): Promise<boolean> => {
    if (!currentSession || currentSession.id !== sessionId) return false;

    // Optimistic update
    dispatch({ type: 'UPDATE_SESSION', payload: { isCompleted: true, journalEntryId } });

    try {
      const { error: dbError } = await supabase
        .from('spread_sessions')
        .update({
          is_completed: true,
          journal_entry_id: journalEntryId,
          updated_at: new Date().toISOString(),
        })
        .eq('id', sessionId);

      if (dbError) throw new Error(dbError.message);

      return true;
    } catch (err) {
      console.error('Error completing session:', err);
      // Rollback on error
      dispatch({ type: 'UPDATE_SESSION', payload: { isCompleted: false, journalEntryId: undefined } });
      return false;
    }
  }, [currentSession]);

  // Fetch user's sessions
  const fetchUserSessions = useCallback(async (limit = 20): Promise<SpreadSession[]> => {
    try {
      const { data, error: dbError } = await supabase
        .from('spread_sessions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (dbError) throw new Error(dbError.message);
      if (!data) return [];

      return data.map(row => ({
        id: row.id,
        userId: row.user_id,
        spreadId: row.spread_id,
        spreadName: row.spread_name,
        categoryId: row.category_id,
        mentorId: row.guide_id,
        guideId: row.guide_id,
        userIntention: row.user_intention || undefined,
        customFieldValues: (row.custom_field_values as Record<string, string | boolean>) || {},
        drawnCards: parseCards(row.drawn_cards),
        messages: parseMessages(row.messages),
        followUpCount: row.follow_up_count || 0,
        maxFollowUps: row.max_follow_ups || MAX_FOLLOW_UPS,
        followUpCards: parseCards(row.follow_up_cards),
        deckStyleId: row.deck_style_id || 'classic-golden',
        aiSuggestedGuideId: row.ai_suggested_guide_id || undefined,
        aiSuggestionAccepted: row.ai_suggestion_accepted ?? undefined,
        isCompleted: row.is_completed || false,
        journalEntryId: row.journal_entry_id || undefined,
        createdAt: row.created_at || new Date().toISOString(),
        updatedAt: row.updated_at || new Date().toISOString(),
      }));
    } catch (err) {
      console.error('Error fetching sessions:', err);
      return [];
    }
  }, []);

  // Load a specific session
  const loadSession = useCallback(async (sessionId: string): Promise<SpreadSession | null> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data, error: dbError } = await supabase
        .from('spread_sessions')
        .select('*')
        .eq('id', sessionId)
        .maybeSingle();

      if (dbError) throw new Error(dbError.message);
      if (!data) return null;

      const session: SpreadSession = {
        id: data.id,
        userId: data.user_id,
        spreadId: data.spread_id,
        spreadName: data.spread_name,
        categoryId: data.category_id,
        mentorId: data.guide_id,
        guideId: data.guide_id,
        userIntention: data.user_intention || undefined,
        customFieldValues: (data.custom_field_values as Record<string, string | boolean>) || {},
        drawnCards: parseCards(data.drawn_cards),
        messages: parseMessages(data.messages),
        followUpCount: data.follow_up_count || 0,
        maxFollowUps: data.max_follow_ups || MAX_FOLLOW_UPS,
        followUpCards: parseCards(data.follow_up_cards),
        deckStyleId: data.deck_style_id || 'classic-golden',
        aiSuggestedGuideId: data.ai_suggested_guide_id || undefined,
        aiSuggestionAccepted: data.ai_suggestion_accepted ?? undefined,
        isCompleted: data.is_completed || false,
        journalEntryId: data.journal_entry_id || undefined,
        createdAt: data.created_at || new Date().toISOString(),
        updatedAt: data.updated_at || new Date().toISOString(),
      };

      dispatch({ type: 'BATCH_UPDATE', payload: { session, loading: false } });
      return session;
    } catch (err) {
      console.error('Error loading session:', err);
      dispatch({ type: 'SET_LOADING', payload: false });
      return null;
    }
  }, []);

  // Clear current session
  const clearSession = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  // Memoized return object to prevent unnecessary re-renders in consumers
  return useMemo(() => ({
    currentSession,
    isLoading,
    error,
    sessionStats,
    createSession,
    addMessage,
    processFollowUp,
    completeSession,
    fetchUserSessions,
    loadSession,
    clearSession,
    maxFollowUps: MAX_FOLLOW_UPS,
    followUpCardCount: FOLLOW_UP_CARD_COUNT,
  }), [
    currentSession,
    isLoading,
    error,
    sessionStats,
    createSession,
    addMessage,
    processFollowUp,
    completeSession,
    fetchUserSessions,
    loadSession,
    clearSession,
  ]);
}
