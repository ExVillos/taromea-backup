-- Add new columns to profiles table for birth date, gender and privacy settings
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS birth_date DATE DEFAULT NULL,
ADD COLUMN IF NOT EXISTS gender TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_show_email BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_show_birth_date BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_show_gender BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS privacy_show_join_date BOOLEAN DEFAULT true;

-- Add constraint to validate gender values
ALTER TABLE public.profiles 
ADD CONSTRAINT profiles_gender_check 
CHECK (gender IS NULL OR gender IN ('male', 'female', 'other', 'prefer_not_to_say'));

-- Create a function to prevent birth_date modification once set
CREATE OR REPLACE FUNCTION public.prevent_birth_date_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.birth_date IS NOT NULL AND NEW.birth_date IS DISTINCT FROM OLD.birth_date THEN
    RAISE EXCEPTION 'Birth date cannot be changed once set';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger to enforce birth_date immutability
DROP TRIGGER IF EXISTS enforce_birth_date_immutability ON public.profiles;
CREATE TRIGGER enforce_birth_date_immutability
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_birth_date_change();

-- Drop and recreate the user_public_profiles view with privacy settings
DROP VIEW IF EXISTS public.user_public_profiles;

CREATE VIEW public.user_public_profiles 
WITH (security_invoker = true, security_barrier = true) AS
SELECT 
  p.user_id,
  p.display_name,
  p.avatar_url,
  p.avatar_type,
  CASE WHEN p.privacy_show_birth_date THEN p.birth_date ELSE NULL END AS birth_date,
  CASE WHEN p.privacy_show_gender THEN p.gender ELSE NULL END AS gender,
  CASE WHEN p.privacy_show_join_date THEN p.created_at ELSE NULL END AS member_since
FROM public.profiles p;

-- Grant select on the view to authenticated users
GRANT SELECT ON public.user_public_profiles TO authenticated;