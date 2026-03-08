
-- Add astro_alerts notification preference column
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS notification_astro_alerts boolean DEFAULT true;
