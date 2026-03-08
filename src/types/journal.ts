// Types for journal conversation data structure

import { AstroContextSnapshot } from '@/utils/astroContext';

export interface ConversationCard {
  cardId: string;
  isReversed: boolean;
  positionIndex?: number;
  positionName?: string;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string; // ISO date string
  cards?: ConversationCard[];
}

export interface ConversationData {
  messages: ConversationMessage[];
  mentorId?: string;
  deckStyleId?: string;
  spreadId?: string;
}

export interface JournalEntry {
  id: string;
  spreadName: string;
  date: Date;
  question: string;
  cards: string[]; // Legacy: card names as strings for backward compatibility
  notes: string;
  aiAnalysis?: string;
  type?: 'spread' | 'card-of-day' | 'conversation' | 'note';
  // New fields for rich conversation display
  conversationData?: ConversationData;
  mentorId?: string;
  deckStyleId?: string;
  // Favorites
  isFavorite?: boolean;
  // Astrological context snapshot
  astroContext?: AstroContextSnapshot;
}
