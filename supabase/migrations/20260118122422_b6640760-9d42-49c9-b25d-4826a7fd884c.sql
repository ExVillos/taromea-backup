-- Fix 1: Update cms_content_public view to remove sensitive internal IDs
-- Drop and recreate the view without exposing created_by, author_id columns
DROP VIEW IF EXISTS public.cms_content_public;

CREATE VIEW public.cms_content_public AS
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

-- Fix 2: Replace permissive admin_access_logs INSERT policy with restricted one
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "System can insert logs" ON public.admin_access_logs;

-- Create a new restrictive policy that only allows authenticated admins to insert their own logs
-- Note: Edge functions using service role key will still work (bypasses RLS)
-- Regular users cannot insert fake admin logs
CREATE POLICY "Admins can insert own logs" 
ON public.admin_access_logs 
FOR INSERT 
TO authenticated
WITH CHECK (
    auth.uid() = admin_user_id 
    AND has_role(auth.uid(), 'admin'::app_role)
);