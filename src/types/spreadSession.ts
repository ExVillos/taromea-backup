// Types for spread session data structure

export interface SessionCard {
  cardId: string;
  isReversed: boolean;
  positionIndex: number;
  positionName: string;
}

export interface SessionMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string; // ISO date string
  cards?: SessionCard[]; // Cards drawn with this message (for follow-ups)
}

export interface SpreadSession {
  id: string;
  userId: string;
  spreadId: string;
  spreadName: string;
  categoryId: string;
  guideId?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  userIntention?: string;
  customFieldValues: Record<string, string | boolean>;
  drawnCards: SessionCard[];
  messages: SessionMessage[];
  followUpCount: number;
  maxFollowUps: number;
  followUpCards: SessionCard[];
  deckStyleId: string;
  aiSuggestedGuideId?: string;
  /** @deprecated Use aiSuggestedGuideId instead */
  aiSuggestedMentorId?: string;
  aiSuggestionAccepted?: boolean;
  isCompleted: boolean;
  journalEntryId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionParams {
  spreadId: string;
  spreadName: string;
  categoryId: string;
  guideId?: string;
  /** @deprecated Use guideId instead */
  mentorId?: string;
  userIntention?: string;
  customFieldValues?: Record<string, string | boolean>;
  drawnCards: SessionCard[];
  deckStyleId?: string;
  aiSuggestedGuideId?: string;
  /** @deprecated Use aiSuggestedGuideId instead */
  aiSuggestedMentorId?: string;
  aiSuggestionAccepted?: boolean;
}

export interface FollowUpResult {
  newCards: SessionCard[];
  canContinue: boolean;
  remainingFollowUps: number;
}
