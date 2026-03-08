
-- Fix: Prevent direct access to user_id in community_spreads for non-owners
-- The community_spreads_public view should be used for public queries

-- Drop the existing overly permissive SELECT policy
DROP POLICY IF EXISTS "Users can view approved spreads or own spreads" ON public.community_spreads;

-- Create a more restrictive policy: only owners, admins, and moderators can view spreads directly
-- Approved spreads are accessed via the public view instead
CREATE POLICY "Users can view own spreads or admins can view all"
ON public.community_spreads
FOR SELECT
USING (
  auth.uid() = user_id
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'moderator'::app_role)
);

-- Recreate the public view with security_invoker to respect RLS on base table
-- and security_barrier for additional protection
DROP VIEW IF EXISTS public.community_spreads_public;

CREATE VIEW public.community_spreads_public
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  cs.id,
  cs.name,
  cs.description,
  cs.card_count,
  cs.positions,
  cs.status,
  cs.rejection_reason,
  cs.rating_avg,
  cs.rating_count,
  cs.is_active,
  cs.created_at,
  cs.updated_at,
  COALESCE(p.display_name, 'Anonim'::text) AS author_display_name
FROM public.community_spreads cs
LEFT JOIN public.profiles p ON cs.user_id = p.user_id
WHERE cs.status = 'approved' AND cs.is_active = true;

-- Grant SELECT on the public view to authenticated users (the view hides user_id)
GRANT SELECT ON public.community_spreads_public TO authenticated;

-- Enable RLS on the view (for views with security_invoker, the underlying table's RLS applies)
-- But we also need a policy for the view to allow reading
ALTER VIEW public.community_spreads_public SET (security_invoker = true);

-- Add comment explaining the security model
COMMENT ON VIEW public.community_spreads_public IS 'Public view for community spreads that hides user_id. Use this view for public queries instead of the base table.';
