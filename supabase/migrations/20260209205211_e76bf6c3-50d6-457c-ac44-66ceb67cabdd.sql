
-- Add yearly-specific columns and thematic_focus to horoscope_cache
ALTER TABLE public.horoscope_cache 
ADD COLUMN IF NOT EXISTS thematic_focus TEXT NOT NULL DEFAULT 'general',
ADD COLUMN IF NOT EXISTS year_theme TEXT,
ADD COLUMN IF NOT EXISTS year_challenges TEXT,
ADD COLUMN IF NOT EXISTS year_opportunities TEXT,
ADD COLUMN IF NOT EXISTS year_key_months TEXT;

-- Drop old unique constraint if exists and create new one including thematic_focus
DROP INDEX IF EXISTS idx_horoscope_cache_lookup;
CREATE UNIQUE INDEX idx_horoscope_cache_lookup 
ON public.horoscope_cache (zodiac_sign, language, cache_date, mode, thematic_focus);
