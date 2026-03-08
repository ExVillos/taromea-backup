-- Fix views in correct order (drop dependent view first)
-- Drop cms_content_public first since it depends on user_public_profiles
DROP VIEW IF EXISTS public.cms_content_public;
DROP VIEW IF EXISTS public.user_public_profiles;

-- Recreate user_public_profiles with security_invoker=on
-- This enforces RLS from the underlying profiles table
CREATE VIEW public.user_public_profiles
WITH (security_invoker=on) AS
SELECT 
    user_id,
    display_name,
    avatar_url
FROM profiles;

-- Grant select to authenticated users only (not anonymous)
GRANT SELECT ON public.user_public_profiles TO authenticated;

-- Recreate cms_content_public with security_invoker=on
CREATE VIEW public.cms_content_public
WITH (security_invoker=on) AS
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
LEFT JOIN user_public_profiles p ON (c.created_by = p.user_id)
WHERE c.status = 'published' AND (c.published_at IS NULL OR c.published_at <= now());

-- Grant select to everyone for public content
GRANT SELECT ON public.cms_content_public TO anon, authenticated;

-- Fix app_settings policy to restrict authenticated users to safe keys only
DROP POLICY IF EXISTS "Anyone can read safe app settings" ON public.app_settings;

-- Create policy that only allows reading safe public settings
CREATE POLICY "Anyone can read public app settings" 
ON public.app_settings 
FOR SELECT 
USING (key = ANY (ARRAY['app_version', 'maintenance_mode', 'app_name', 'contact_email', 'support_email', 'app_description']));