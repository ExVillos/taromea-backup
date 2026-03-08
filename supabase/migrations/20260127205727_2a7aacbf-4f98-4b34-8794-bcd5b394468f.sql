-- Cache dla horoskopów (raz dziennie na znak zodiaku)
CREATE TABLE public.horoscope_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zodiac_sign TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'pl',
  cache_date DATE NOT NULL DEFAULT CURRENT_DATE,
  horoscope_text TEXT NOT NULL,
  lucky_number INTEGER,
  lucky_color TEXT,
  compatibility TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(zodiac_sign, language, cache_date)
);

-- Cache dla afirmacji dnia (jedna globalna na dzień)
CREATE TABLE public.daily_affirmation_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language TEXT NOT NULL DEFAULT 'pl',
  cache_date DATE NOT NULL DEFAULT CURRENT_DATE,
  affirmation TEXT NOT NULL,
  theme TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(language, cache_date)
);

-- Enable RLS
ALTER TABLE public.horoscope_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_affirmation_cache ENABLE ROW LEVEL SECURITY;

-- RLS policies for horoscope_cache - public read
CREATE POLICY "Anyone can read horoscope cache"
ON public.horoscope_cache
FOR SELECT
USING (true);

CREATE POLICY "Service role can insert horoscope cache"
ON public.horoscope_cache
FOR INSERT
WITH CHECK (true);

-- RLS policies for daily_affirmation_cache - public read
CREATE POLICY "Anyone can read affirmation cache"
ON public.daily_affirmation_cache
FOR SELECT
USING (true);

CREATE POLICY "Service role can insert affirmation cache"
ON public.daily_affirmation_cache
FOR INSERT
WITH CHECK (true);

-- Cleanup old cache entries (trigger)
CREATE OR REPLACE FUNCTION public.cleanup_old_horoscope_cache()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  DELETE FROM public.horoscope_cache
  WHERE cache_date < CURRENT_DATE - INTERVAL '7 days';
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.cleanup_old_affirmation_cache()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  DELETE FROM public.daily_affirmation_cache
  WHERE cache_date < CURRENT_DATE - INTERVAL '7 days';
  RETURN NEW;
END;
$$;

CREATE TRIGGER cleanup_horoscope_cache_trigger
AFTER INSERT ON public.horoscope_cache
FOR EACH STATEMENT
EXECUTE FUNCTION public.cleanup_old_horoscope_cache();

CREATE TRIGGER cleanup_affirmation_cache_trigger
AFTER INSERT ON public.daily_affirmation_cache
FOR EACH STATEMENT
EXECUTE FUNCTION public.cleanup_old_affirmation_cache();