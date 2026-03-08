-- Fix SECURITY DEFINER views by recreating them with security_invoker = true
-- Drop views in correct order using CASCADE to handle dependencies

-- 1. Drop all views first (in dependency order with CASCADE)
DROP VIEW IF EXISTS public.cms_content_public CASCADE;
DROP VIEW IF EXISTS public.user_public_profiles CASCADE;
DROP VIEW IF EXISTS public.community_spreads_public CASCADE;
DROP VIEW IF EXISTS public.generated_card_images_public CASCADE;
DROP VIEW IF EXISTS public.custom_guides_public CASCADE;

-- 2. Recreate user_public_profiles view with security_invoker
CREATE VIEW public.user_public_profiles 
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  user_id,
  display_name,
  avatar_url
FROM public.profiles;

-- Grant access to authenticated users only
GRANT SELECT ON public.user_public_profiles TO authenticated;

-- 3. Recreate cms_content_public view with security_invoker
CREATE VIEW public.cms_content_public 
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  c.id,
  c.slug,
  c.title,
  c.content,
  c.excerpt,
  c.content_type,
  c.category_id,
  c.related_guide_id,
  c.related_spread_id,
  c.featured_image,
  c.status,
  c.published_at,
  c.scheduled_for,
  c.seo_title,
  c.seo_description,
  c.view_count,
  c.created_at,
  c.updated_at,
  COALESCE(p.display_name, 'Autor') AS author_display_name
FROM public.cms_content c
LEFT JOIN public.profiles p ON c.created_by = p.user_id
WHERE c.status = 'published' AND (c.published_at IS NULL OR c.published_at <= now());

-- Grant access to authenticated users for published content
GRANT SELECT ON public.cms_content_public TO authenticated;

-- 4. Recreate community_spreads_public view with security_invoker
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
  COALESCE(p.display_name, 'Anonim') AS author_display_name
FROM public.community_spreads cs
LEFT JOIN public.profiles p ON cs.user_id = p.user_id
WHERE cs.status = 'approved';

-- Grant access to authenticated users
GRANT SELECT ON public.community_spreads_public TO authenticated;

-- 5. Recreate generated_card_images_public view with security_invoker
CREATE VIEW public.generated_card_images_public 
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  id,
  card_id,
  deck_style_id,
  image_url,
  created_at,
  updated_at
FROM public.generated_card_images;

-- Grant access to authenticated users
GRANT SELECT ON public.generated_card_images_public TO authenticated;

-- 6. Recreate custom_guides_public view with security_invoker
CREATE VIEW public.custom_guides_public 
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  id,
  guide_id,
  name,
  full_name,
  description,
  style,
  greeting,
  avatar_emoji,
  avatar_image_url,
  tarot_deck,
  is_active,
  is_system,
  created_at,
  updated_at
FROM public.custom_guides
WHERE is_active = true;

-- Grant access to authenticated users
GRANT SELECT ON public.custom_guides_public TO authenticated;