-- Add foreign key from mentor_profiles.user_id to profiles.user_id
-- This enables natural JOINs via Supabase API for fetching display_name

ALTER TABLE public.mentor_profiles
ADD CONSTRAINT mentor_profiles_user_id_fkey
FOREIGN KEY (user_id) REFERENCES public.profiles(user_id)
ON DELETE CASCADE;