-- =========================================
-- FIX 1: CMS Content Author Exposure
-- Remove the public access policy that exposes author UUIDs
-- The existing cms_content_public view should be used for public access
-- =========================================

-- Drop the policy that allows anonymous public access to content metadata
DROP POLICY IF EXISTS "Public can read published content metadata" ON public.cms_content;

-- =========================================
-- FIX 2: Generated Card Images Prompt Exposure
-- Create a public view that hides the generation_prompt field
-- and update RLS to restrict direct table access
-- =========================================

-- Create a secure public view that excludes generation_prompt
CREATE OR REPLACE VIEW public.generated_card_images_public
WITH (security_invoker = true, security_barrier = true)
AS
SELECT 
  id,
  deck_style_id,
  card_id,
  image_url,
  created_at,
  updated_at
FROM public.generated_card_images;

-- Grant access to the view
GRANT SELECT ON public.generated_card_images_public TO authenticated;
GRANT SELECT ON public.generated_card_images_public TO anon;

-- Update RLS: Remove anonymous public access to the base table
DROP POLICY IF EXISTS "Anyone can view generated card images" ON public.generated_card_images;

-- Create new policy: Only authenticated users can access the base table directly
-- (Admins already have full access via the existing ALL policy)
CREATE POLICY "Authenticated users can view generated card images" 
ON public.generated_card_images 
FOR SELECT 
USING (auth.uid() IS NOT NULL);