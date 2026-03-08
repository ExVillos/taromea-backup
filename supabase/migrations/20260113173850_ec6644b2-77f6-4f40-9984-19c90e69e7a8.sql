-- Add new columns for storing full conversation data with cards
ALTER TABLE journal_entries 
ADD COLUMN IF NOT EXISTS conversation_data JSONB DEFAULT NULL;

ALTER TABLE journal_entries 
ADD COLUMN IF NOT EXISTS mentor_id TEXT DEFAULT NULL;

ALTER TABLE journal_entries 
ADD COLUMN IF NOT EXISTS deck_style_id TEXT DEFAULT 'classic-golden';

-- Add comment for documentation
COMMENT ON COLUMN journal_entries.conversation_data IS 'Stores full conversation history with messages and card draws in chronological order';
COMMENT ON COLUMN journal_entries.mentor_id IS 'ID of the mentor used in the conversation';
COMMENT ON COLUMN journal_entries.deck_style_id IS 'ID of the deck style used for card visuals';