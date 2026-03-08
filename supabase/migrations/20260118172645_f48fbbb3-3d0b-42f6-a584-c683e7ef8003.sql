-- Drop display_name column from mentor_profiles
-- Name will now be fetched from profiles table via JOIN
ALTER TABLE public.mentor_profiles DROP COLUMN IF EXISTS display_name;