
-- Add multilingual columns for community spreads
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_en TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_de TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_nl TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_ru TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_uk TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_pt TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_it TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_es TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_fr TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_sv TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS name_no TEXT;

ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_en TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_de TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_nl TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_ru TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_uk TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_pt TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_it TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_es TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_fr TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_sv TEXT;
ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS description_no TEXT;

ALTER TABLE public.community_spreads ADD COLUMN IF NOT EXISTS positions_translations JSONB DEFAULT '{}'::jsonb;

-- Recreate the public view to include new columns
DROP VIEW IF EXISTS public.community_spreads_public;
CREATE VIEW public.community_spreads_public AS
SELECT 
  cs.id, cs.card_count, cs.positions, cs.rating_avg, cs.rating_count,
  cs.is_active, cs.created_at, cs.updated_at, cs.user_id,
  cs.name, cs.description, cs.status, cs.rejection_reason, cs.category,
  cs.name_en, cs.name_de, cs.name_nl, cs.name_ru, cs.name_uk,
  cs.name_pt, cs.name_it, cs.name_es, cs.name_fr, cs.name_sv, cs.name_no,
  cs.description_en, cs.description_de, cs.description_nl, cs.description_ru, cs.description_uk,
  cs.description_pt, cs.description_it, cs.description_es, cs.description_fr, cs.description_sv, cs.description_no,
  cs.positions_translations,
  p.display_name AS author_display_name
FROM community_spreads cs
LEFT JOIN profiles p ON cs.user_id = p.user_id
WHERE cs.status = 'approved' AND cs.is_active = true;
