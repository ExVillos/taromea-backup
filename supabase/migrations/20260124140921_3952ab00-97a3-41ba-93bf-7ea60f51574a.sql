-- Remove video call recording functionality columns
ALTER TABLE public.video_calls
  DROP COLUMN IF EXISTS recording_enabled,
  DROP COLUMN IF EXISTS recording_consent_user,
  DROP COLUMN IF EXISTS recording_consent_mentor,
  DROP COLUMN IF EXISTS recording_url;