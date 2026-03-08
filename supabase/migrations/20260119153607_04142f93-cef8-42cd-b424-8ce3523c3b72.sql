-- ======================================================
-- SECURITY FIX: Restrict profile data exposure and secure views
-- ======================================================

-- 1. Create a public view with ONLY necessary fields for displaying user info
-- This view exposes only display_name and avatar_url - the minimum needed for messaging and attribution
CREATE VIEW public.user_public_profiles 
WITH (security_invoker = on) AS
SELECT 
  user_id,
  display_name,
  avatar_url
FROM public.profiles;

-- Grant SELECT to authenticated users on the new view
GRANT SELECT ON public.user_public_profiles TO authenticated;

-- 2. Drop the overly permissive policy that exposes ALL profile fields
DROP POLICY IF EXISTS "Authenticated users can view basic profile data" ON public.profiles;

-- 3. Recreate cms_content_public view WITH security_invoker to enforce RLS
DROP VIEW IF EXISTS public.cms_content_public;

CREATE VIEW public.cms_content_public 
WITH (security_invoker = on) AS
SELECT 
  c.id,
  c.slug,
  c.content_type,
  c.title,
  c.excerpt,
  c.content,
  c.featured_image,
  c.category_id,
  c.related_guide_id,
  c.related_spread_id,
  c.status,
  c.published_at,
  c.scheduled_for,
  c.view_count,
  c.seo_title,
  c.seo_description,
  c.created_at,
  c.updated_at,
  p.display_name AS author_display_name
FROM cms_content c
LEFT JOIN user_public_profiles p ON c.created_by = p.user_id
WHERE c.status = 'published' 
  AND (c.published_at IS NULL OR c.published_at <= now());

-- Grant SELECT on cms_content_public to authenticated users and anon for public content
GRANT SELECT ON public.cms_content_public TO authenticated;
GRANT SELECT ON public.cms_content_public TO anon;