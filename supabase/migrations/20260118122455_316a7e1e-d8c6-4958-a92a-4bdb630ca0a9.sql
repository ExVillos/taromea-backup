-- Fix the Security Definer View warning by using SECURITY INVOKER
-- This ensures the view uses the querying user's permissions, not the view creator's
DROP VIEW IF EXISTS public.cms_content_public;

CREATE VIEW public.cms_content_public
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
    -- Only expose author display name, not internal user IDs
    p.display_name as author_display_name
FROM public.cms_content c
LEFT JOIN public.profiles p ON c.created_by = p.user_id
WHERE c.status = 'published' 
  AND (c.published_at IS NULL OR c.published_at <= now());

-- Grant select on view to authenticated and anon roles
GRANT SELECT ON public.cms_content_public TO authenticated;
GRANT SELECT ON public.cms_content_public TO anon;