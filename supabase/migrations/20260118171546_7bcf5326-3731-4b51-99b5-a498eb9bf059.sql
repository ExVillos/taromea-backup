-- Add cards column to mentor_messages table for storing tarot cards sent by mentors
ALTER TABLE public.mentor_messages 
ADD COLUMN IF NOT EXISTS cards JSONB DEFAULT NULL;

COMMENT ON COLUMN public.mentor_messages.cards IS 
'Array of card objects: [{cardId: string, isReversed: boolean, deckStyleId: string}]';