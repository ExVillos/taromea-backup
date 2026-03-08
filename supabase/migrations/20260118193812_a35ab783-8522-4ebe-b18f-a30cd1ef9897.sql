-- Drop the old check constraint
ALTER TABLE public.user_notifications 
DROP CONSTRAINT IF EXISTS user_notifications_type_check;

-- Add new constraint with booking notification types
ALTER TABLE public.user_notifications 
ADD CONSTRAINT user_notifications_type_check 
CHECK (type = ANY (ARRAY[
  'message'::text, 
  'new_message'::text, 
  'reading'::text, 
  'system'::text, 
  'mentor_reply'::text, 
  'content_approved'::text, 
  'content_rejected'::text, 
  'badge_earned'::text, 
  'points_earned'::text, 
  'content_published'::text, 
  'high_priority_report'::text,
  'booking_new'::text,
  'booking_confirmed'::text,
  'booking_cancelled'::text,
  'booking_completed'::text
]));