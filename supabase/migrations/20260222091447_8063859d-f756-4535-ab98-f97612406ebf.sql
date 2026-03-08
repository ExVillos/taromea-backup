
ALTER TABLE public.community_spreads ADD COLUMN original_language text NOT NULL DEFAULT 'pl';

-- Update the public view to include original_language
DROP VIEW IF EXISTS public.community_spreads_public;
CREATE VIEW public.community_spreads_public AS
SELECT 
  cs.id, cs.name, cs.description, cs.card_count, cs.positions, 
  cs.rating_avg, cs.rating_count, cs.is_active, cs.created_at, cs.updated_at,
  cs.user_id, cs.positions_translations, cs.status, cs.rejection_reason, cs.category,
  cs.name_en, cs.name_de, cs.name_nl, cs.name_ru, cs.name_uk, cs.name_pt,
  cs.name_it, cs.name_es, cs.name_fr, cs.name_sv, cs.name_no,
  cs.description_en, cs.description_de, cs.description_nl, cs.description_ru, cs.description_uk,
  cs.description_pt, cs.description_it, cs.description_es, cs.description_fr, cs.description_sv,
  cs.description_no, cs.original_language,
  COALESCE(p.display_name, 'Anonim') as author_display_name
FROM community_spreads cs
LEFT JOIN profiles p ON cs.user_id = p.user_id
WHERE cs.status = 'approved' AND cs.is_active = true;
