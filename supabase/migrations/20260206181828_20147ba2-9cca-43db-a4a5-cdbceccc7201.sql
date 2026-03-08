
-- Add structured horoscope fields to cache
ALTER TABLE public.horoscope_cache 
ADD COLUMN IF NOT EXISTS theme TEXT,
ADD COLUMN IF NOT EXISTS watch TEXT,
ADD COLUMN IF NOT EXISTS action TEXT,
ADD COLUMN IF NOT EXISTS mood TEXT;
