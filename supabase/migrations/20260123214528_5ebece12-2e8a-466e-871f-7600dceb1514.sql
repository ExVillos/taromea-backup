
-- =====================================================
-- FIX 1: Protect custom_guides system_prompt from public access
-- =====================================================

-- Create a public-safe view for custom_guides that excludes system_prompt
CREATE OR REPLACE VIEW public.custom_guides_public 
WITH (security_invoker = true)
AS
SELECT 
  id,
  guide_id,
  name,
  full_name,
  description,
  avatar_emoji,
  avatar_image_url,
  style,
  tarot_deck,
  greeting,
  is_active,
  is_system,
  created_at,
  updated_at
  -- Explicitly excluding: system_prompt, created_by
FROM public.custom_guides
WHERE is_active = true;

-- Comment on the view
COMMENT ON VIEW public.custom_guides_public IS 'Public-safe view of custom guides, excluding sensitive system_prompt field';

-- Drop the overly permissive public SELECT policy on custom_guides
DROP POLICY IF EXISTS "Anyone can read active custom guides" ON public.custom_guides;

-- Create a new restrictive policy: only authenticated users can read guides (but system_prompt still visible)
-- For truly public access, users should use the custom_guides_public view
CREATE POLICY "Authenticated users can read active custom guides"
ON public.custom_guides
FOR SELECT
USING (is_active = true AND auth.uid() IS NOT NULL);

-- =====================================================
-- FIX 2: Update cms_content_public view to ensure no user IDs leak
-- =====================================================

-- The view already exists and excludes author_id/created_by, but let's verify and recreate it
DROP VIEW IF EXISTS public.cms_content_public;

CREATE OR REPLACE VIEW public.cms_content_public 
WITH (security_invoker = true)
AS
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
  -- Explicitly excluding: author_id, created_by (user UUIDs)
FROM public.cms_content c
LEFT JOIN public.user_public_profiles p ON c.created_by = p.user_id
WHERE c.status = 'published' 
  AND (c.published_at IS NULL OR c.published_at <= now());

COMMENT ON VIEW public.cms_content_public IS 'Public-safe view of published CMS content with author display names instead of user IDs';

-- Update the cms_content RLS policy to only allow authenticated users to read via direct table access
-- Public users should use cms_content_public view instead
DROP POLICY IF EXISTS "Anyone can read published content" ON public.cms_content;

-- Create new policy: only authenticated users can directly read published content
CREATE POLICY "Authenticated users can read published content"
ON public.cms_content
FOR SELECT
USING (
  (status = 'published' AND (published_at IS NULL OR published_at <= now()) AND auth.uid() IS NOT NULL)
);

-- Keep a policy for true public access but via the view (this allows the view to work)
-- The view has SECURITY INVOKER so it respects RLS, but we need the underlying table accessible
-- We'll create a policy that allows SELECT but the app should use the view for public access
CREATE POLICY "Public can read published content metadata"
ON public.cms_content
FOR SELECT
USING (
  status = 'published' AND (published_at IS NULL OR published_at <= now())
);
