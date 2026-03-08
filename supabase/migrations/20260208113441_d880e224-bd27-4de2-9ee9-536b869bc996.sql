
-- 1. Restrict profiles SELECT policy to own user only
DROP POLICY IF EXISTS "Authenticated users can view profiles" ON public.profiles;

CREATE POLICY "Users can view own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Keep admin policy (already exists)
-- "Admins can view all profiles" stays as is

-- 2. Create a SECURITY DEFINER function for username availability checking
CREATE OR REPLACE FUNCTION public.check_username_available(target_username text, current_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE display_name = trim(target_username)
      AND user_id != current_user_id
  )
$$;

-- 3. Recreate user_public_profiles view WITHOUT security_invoker
-- so it can show masked public data for other users while profiles table is restricted
DROP VIEW IF EXISTS public.user_public_profiles;

CREATE VIEW public.user_public_profiles
WITH (security_barrier = true) AS
SELECT
  p.user_id,
  p.display_name,
  p.avatar_url,
  p.avatar_type,
  CASE WHEN p.privacy_show_birth_date THEN p.birth_date ELSE NULL END AS birth_date,
  CASE WHEN p.privacy_show_gender THEN p.gender ELSE NULL END AS gender,
  CASE WHEN p.privacy_show_join_date THEN p.created_at ELSE NULL END AS member_since
FROM public.profiles p;

-- Restrict access to authenticated users only
REVOKE ALL ON public.user_public_profiles FROM anon;
REVOKE ALL ON public.user_public_profiles FROM public;
GRANT SELECT ON public.user_public_profiles TO authenticated;
