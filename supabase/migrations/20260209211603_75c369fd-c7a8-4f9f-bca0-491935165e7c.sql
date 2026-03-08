
-- Phase 2: Add birth time and place to profiles for natal chart
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS birth_time TIME WITHOUT TIME ZONE,
ADD COLUMN IF NOT EXISTS birth_place TEXT,
ADD COLUMN IF NOT EXISTS birth_latitude DOUBLE PRECISION,
ADD COLUMN IF NOT EXISTS birth_longitude DOUBLE PRECISION;

-- Create natal chart cache table
CREATE TABLE public.natal_chart_cache (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  birth_date DATE NOT NULL,
  birth_time TIME WITHOUT TIME ZONE,
  birth_place TEXT,
  birth_latitude DOUBLE PRECISION,
  birth_longitude DOUBLE PRECISION,
  language TEXT NOT NULL DEFAULT 'en',
  chart_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.natal_chart_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own natal chart" 
ON public.natal_chart_cache FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own natal chart" 
ON public.natal_chart_cache FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own natal chart" 
ON public.natal_chart_cache FOR UPDATE USING (auth.uid() = user_id);

CREATE UNIQUE INDEX idx_natal_chart_user_lang ON public.natal_chart_cache (user_id, language);

-- Create personal forecast cache table
CREATE TABLE public.personal_forecast_cache (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  zodiac_sign TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  mode TEXT NOT NULL DEFAULT 'daily',
  cache_date DATE NOT NULL DEFAULT CURRENT_DATE,
  forecast_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.personal_forecast_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own forecasts" 
ON public.personal_forecast_cache FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own forecasts" 
ON public.personal_forecast_cache FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE UNIQUE INDEX idx_personal_forecast_lookup 
ON public.personal_forecast_cache (user_id, language, mode, cache_date);

-- Cleanup old personal forecasts (trigger)
CREATE OR REPLACE FUNCTION public.cleanup_old_personal_forecast_cache()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  DELETE FROM public.personal_forecast_cache
  WHERE cache_date < CURRENT_DATE - INTERVAL '7 days';
  RETURN NEW;
END;
$$;

CREATE TRIGGER cleanup_personal_forecast_cache
AFTER INSERT ON public.personal_forecast_cache
FOR EACH STATEMENT
EXECUTE FUNCTION public.cleanup_old_personal_forecast_cache();
