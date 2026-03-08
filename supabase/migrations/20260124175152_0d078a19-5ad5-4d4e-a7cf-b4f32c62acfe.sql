-- Add notification type preferences to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS notification_mentor_messages boolean DEFAULT true,
ADD COLUMN IF NOT EXISTS notification_user_messages boolean DEFAULT true,
ADD COLUMN IF NOT EXISTS notification_system boolean DEFAULT true,
ADD COLUMN IF NOT EXISTS notification_content boolean DEFAULT true,
ADD COLUMN IF NOT EXISTS notification_bookings boolean DEFAULT true;

-- Add comments for documentation
COMMENT ON COLUMN public.profiles.notification_mentor_messages IS 'Enable notifications for mentor messages';
COMMENT ON COLUMN public.profiles.notification_user_messages IS 'Enable notifications for user messages';
COMMENT ON COLUMN public.profiles.notification_system IS 'Enable system notifications (blocks, reports)';
COMMENT ON COLUMN public.profiles.notification_content IS 'Enable content notifications (approvals, follows)';
COMMENT ON COLUMN public.profiles.notification_bookings IS 'Enable booking notifications';