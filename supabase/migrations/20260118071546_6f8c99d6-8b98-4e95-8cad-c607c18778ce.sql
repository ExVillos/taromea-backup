-- Drop the old constraint
ALTER TABLE public.user_notifications 
DROP CONSTRAINT IF EXISTS user_notifications_type_check;

-- Add new constraint with all notification types
ALTER TABLE public.user_notifications 
ADD CONSTRAINT user_notifications_type_check 
CHECK (type = ANY (ARRAY[
  'message',
  'new_message',
  'reading', 
  'system',
  'mentor_reply',
  'content_approved',
  'content_rejected',
  'badge_earned',
  'points_earned',
  'content_published'
]));