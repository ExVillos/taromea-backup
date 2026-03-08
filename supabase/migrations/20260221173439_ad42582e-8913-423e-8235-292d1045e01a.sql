
-- 1. Add parent_id to community_spread_comments for threaded replies
ALTER TABLE public.community_spread_comments 
ADD COLUMN parent_id UUID REFERENCES public.community_spread_comments(id) ON DELETE CASCADE;

CREATE INDEX idx_community_spread_comments_parent_id ON public.community_spread_comments(parent_id);

-- 2. Add category to community_spreads
ALTER TABLE public.community_spreads 
ADD COLUMN category TEXT NOT NULL DEFAULT 'other';

CREATE INDEX idx_community_spreads_category ON public.community_spreads(category);

-- 3. Recreate public view with category and user_id
DROP VIEW IF EXISTS public.community_spreads_public;
CREATE VIEW public.community_spreads_public AS
SELECT 
  cs.id,
  cs.name,
  cs.description,
  cs.card_count,
  cs.positions,
  cs.rating_avg,
  cs.rating_count,
  cs.is_active,
  cs.created_at,
  cs.updated_at,
  cs.status,
  cs.rejection_reason,
  cs.category,
  cs.user_id,
  COALESCE(p.display_name, 'Anonim') as author_display_name
FROM public.community_spreads cs
LEFT JOIN public.profiles p ON p.user_id = cs.user_id
WHERE cs.status = 'approved' AND cs.is_active = true;
