-- Update the CHECK constraint to include all notification types
ALTER TABLE public.user_notifications DROP CONSTRAINT IF EXISTS user_notifications_type_check;
ALTER TABLE public.user_notifications ADD CONSTRAINT user_notifications_type_check 
  CHECK (type IN ('message', 'reading', 'system', 'mentor_reply', 'content_approved', 'content_rejected', 'badge_earned', 'points_earned'));