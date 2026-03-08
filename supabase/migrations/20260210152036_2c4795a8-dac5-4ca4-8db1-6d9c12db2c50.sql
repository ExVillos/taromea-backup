-- Add astro_context JSONB column to journal_entries for storing astrological snapshot
ALTER TABLE public.journal_entries 
ADD COLUMN IF NOT EXISTS astro_context JSONB DEFAULT NULL;

-- Add comment for documentation
COMMENT ON COLUMN public.journal_entries.astro_context IS 'Snapshot of astrological context at time of entry creation: moon phase, retrogrades, nearby events';