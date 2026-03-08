-- Create a secure view for public content that excludes sensitive user IDs
CREATE OR REPLACE VIEW public.cms_content_public AS
SELECT 
  id,
  category_id,
  content,
  content_type,
  created_at,
  updated_at,
  slug,
  excerpt,
  status,
  title,
  published_at,
  related_spread_id,
  featured_image,
  related_guide_id,
  view_count,
  scheduled_for,
  seo_description,
  seo_title,
  -- Return author display name instead of raw UUID
  COALESCE(
    (SELECT display_name FROM public.profiles WHERE profiles.user_id = cms_content.author_id),
    'Anonymous'
  ) AS author_display_name
FROM public.cms_content
WHERE status = 'published' AND (published_at IS NULL OR published_at <= now());

-- Enable RLS on the view
ALTER VIEW public.cms_content_public SET (security_invoker = true);

-- Restrict app_settings to only expose safe public settings
-- First drop the existing permissive policy
DROP POLICY IF EXISTS "Anyone can read app settings" ON public.app_settings;

-- Create a more restrictive policy that only allows reading specific safe keys
CREATE POLICY "Anyone can read safe app settings" 
ON public.app_settings 
FOR SELECT 
USING (
  key IN ('app_version', 'maintenance_mode', 'app_name', 'contact_email')
  OR auth.uid() IS NOT NULL
);

-- Update the cms_content public read policy to exclude internal IDs
DROP POLICY IF EXISTS "Anyone can read published content" ON public.cms_content;

-- Create new policy that still allows public read but the application should use the view instead
-- This policy is kept for backward compatibility but should be migrated to use the view
CREATE POLICY "Anyone can read published content" 
ON public.cms_content 
FOR SELECT 
USING (
  (status = 'published') AND 
  ((published_at IS NULL) OR (published_at <= now()))
);

-- Grant SELECT on the public view
GRANT SELECT ON public.cms_content_public TO anon;
GRANT SELECT ON public.cms_content_public TO authenticated;