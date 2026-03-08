-- Drop video call signaling table first (due to foreign key)
DROP TABLE IF EXISTS public.video_call_signaling;

-- Drop video calls table
DROP TABLE IF EXISTS public.video_calls;