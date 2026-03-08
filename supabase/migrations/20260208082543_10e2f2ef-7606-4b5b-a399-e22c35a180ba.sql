
-- Add birth_date_changed flag to profiles (similar to username_changed)
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS birth_date_changed boolean NOT NULL DEFAULT false;
