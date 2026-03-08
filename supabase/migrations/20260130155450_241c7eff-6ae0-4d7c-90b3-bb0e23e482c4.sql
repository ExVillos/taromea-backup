-- Fix user_public_profiles view to require authentication
-- Recreate the view with security_invoker and security_barrier

DROP VIEW IF EXISTS public.user_public_profiles;

CREATE VIEW public.user_public_profiles
WITH (security_invoker = true, security_barrier = true)
AS SELECT 
    p.user_id,
    p.display_name,
    p.avatar_url,
    p.avatar_type,
    CASE WHEN p.privacy_show_birth_date THEN p.birth_date ELSE NULL END AS birth_date,
    CASE WHEN p.privacy_show_gender THEN p.gender ELSE NULL END AS gender,
    CASE WHEN p.privacy_show_join_date THEN p.created_at ELSE NULL END AS member_since
FROM public.profiles p;

-- Enable RLS on the view
ALTER VIEW public.user_public_profiles SET (security_invoker = true);

-- Grant access to authenticated users only
REVOKE ALL ON public.user_public_profiles FROM anon;
REVOKE ALL ON public.user_public_profiles FROM public;
GRANT SELECT ON public.user_public_profiles TO authenticated;

COMMENT ON VIEW public.user_public_profiles IS 'Public profile view respecting privacy settings. Only authenticated users can access.';