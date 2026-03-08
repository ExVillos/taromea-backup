-- Add is_favorite column to journal_entries
ALTER TABLE public.journal_entries 
ADD COLUMN IF NOT EXISTS is_favorite BOOLEAN DEFAULT false;

-- Create index for faster favorites queries
CREATE INDEX IF NOT EXISTS idx_journal_entries_is_favorite 
ON public.journal_entries(user_id, is_favorite) 
WHERE is_favorite = true;