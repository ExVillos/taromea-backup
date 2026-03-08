-- Usunięcie starego constraint
ALTER TABLE public.user_notifications 
DROP CONSTRAINT IF EXISTS user_notifications_type_check;

-- Dodanie nowego constraint z typem 'bug_report'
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
  'booking_completed'::text, 
  'user_blocked'::text, 
  'block_expired'::text,
  'bug_report'::text
]));