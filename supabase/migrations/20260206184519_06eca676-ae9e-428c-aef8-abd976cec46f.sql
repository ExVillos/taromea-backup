
-- Add new columns for extended horoscope modes (daily/weekly/monthly)
ALTER TABLE public.horoscope_cache 
ADD COLUMN IF NOT EXISTS mode TEXT NOT NULL DEFAULT 'daily',
ADD COLUMN IF NOT EXISTS focus_area TEXT,
ADD COLUMN IF NOT EXISTS tarot_suggestion TEXT,
ADD COLUMN IF NOT EXISTS energy_points JSONB,
ADD COLUMN IF NOT EXISTS closing_theme TEXT,
ADD COLUMN IF NOT EXISTS opening_theme TEXT,
ADD COLUMN IF NOT EXISTS tarot_questions TEXT,
ADD COLUMN IF NOT EXISTS best_action_days TEXT,
ADD COLUMN IF NOT EXISTS reflection_days TEXT,
ADD COLUMN IF NOT EXISTS reading_guidance TEXT,
ADD COLUMN IF NOT EXISTS week_theme TEXT,
ADD COLUMN IF NOT EXISTS month_theme TEXT,
ADD COLUMN IF NOT EXISTS key_areas JSONB;

-- Drop existing unique constraint and create a new one including mode
DO $$
BEGIN
  -- Try to drop old unique index if it exists
  IF EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'horoscope_cache_zodiac_sign_language_cache_date_key') THEN
    ALTER TABLE public.horoscope_cache DROP CONSTRAINT horoscope_cache_zodiac_sign_language_cache_date_key;
  END IF;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;

-- Create unique index on zodiac_sign + language + cache_date + mode
CREATE UNIQUE INDEX IF NOT EXISTS horoscope_cache_sign_lang_date_mode_idx 
ON public.horoscope_cache (zodiac_sign, language, cache_date, mode);
