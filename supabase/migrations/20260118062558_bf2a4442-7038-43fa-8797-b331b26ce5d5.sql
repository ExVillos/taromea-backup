-- Create cache table for card of day AI messages
CREATE TABLE public.card_of_day_message_cache (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  card_id TEXT NOT NULL,
  is_reversed BOOLEAN NOT NULL DEFAULT false,
  language TEXT NOT NULL DEFAULT 'pl',
  cache_date DATE NOT NULL DEFAULT CURRENT_DATE,
  message TEXT NOT NULL,
  advice TEXT NOT NULL,
  keyword TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Unique constraint to prevent duplicates per card/orientation/language/day
  CONSTRAINT unique_card_message_per_day UNIQUE (card_id, is_reversed, language, cache_date)
);

-- Enable RLS
ALTER TABLE public.card_of_day_message_cache ENABLE ROW LEVEL SECURITY;

-- Anyone can read cached messages (public cache)
CREATE POLICY "Anyone can read cached messages" 
ON public.card_of_day_message_cache 
FOR SELECT 
USING (true);

-- System can insert cached messages
CREATE POLICY "System can insert cached messages" 
ON public.card_of_day_message_cache 
FOR INSERT 
WITH CHECK (true);

-- Auto-cleanup: delete old cache entries (older than 7 days)
CREATE OR REPLACE FUNCTION public.cleanup_old_card_message_cache()
RETURNS trigger AS $$
BEGIN
  DELETE FROM public.card_of_day_message_cache
  WHERE cache_date < CURRENT_DATE - INTERVAL '7 days';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger to cleanup on insert
CREATE TRIGGER cleanup_card_message_cache_trigger
AFTER INSERT ON public.card_of_day_message_cache
FOR EACH STATEMENT
EXECUTE FUNCTION public.cleanup_old_card_message_cache();

-- Index for fast lookups
CREATE INDEX idx_card_message_cache_lookup 
ON public.card_of_day_message_cache (card_id, is_reversed, language, cache_date);