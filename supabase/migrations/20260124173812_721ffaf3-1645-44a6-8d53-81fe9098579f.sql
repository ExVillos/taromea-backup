-- Create a public view for community spreads that hides user_id
CREATE OR REPLACE VIEW public.community_spreads_public AS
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
  COALESCE(p.display_name, 'Anonim') AS author_display_name
FROM public.community_spreads cs
LEFT JOIN public.profiles p ON cs.user_id = p.user_id;

-- Set security barrier to prevent information leakage
ALTER VIEW public.community_spreads_public SET (security_barrier = true);

-- Grant read access
GRANT SELECT ON public.community_spreads_public TO authenticated;
GRANT SELECT ON public.community_spreads_public TO anon;