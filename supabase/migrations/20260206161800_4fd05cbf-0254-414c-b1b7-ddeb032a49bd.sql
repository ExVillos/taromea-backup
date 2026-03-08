-- Add moon phase notification preference and display mode to profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS notification_moon_phases boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS moon_display_mode text NOT NULL DEFAULT 'detailed';

-- Add comment for clarity
COMMENT ON COLUMN public.profiles.notification_moon_phases IS 'Whether user wants moon phase notifications (new/full moon)';
COMMENT ON COLUMN public.profiles.moon_display_mode IS 'Moon phase display mode: simple or detailed';