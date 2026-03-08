-- Fix 1: Remove overly permissive profile policy that exposes ALL profile data
-- This policy was accidentally re-introduced and allows any authenticated user to see all profiles
DROP POLICY IF EXISTS "Authenticated users can view basic profile info of others" ON public.profiles;

-- Fix 2: The cms_content "Public can read published content metadata" policy allows unauthenticated access
-- For a public blog/CMS, this is intentional - the cms_content_public view already masks author UUIDs
-- We'll keep public access but note that the view should be used for public access

-- No changes needed for cms_content_public view - it uses SECURITY INVOKER which enforces
-- RLS from the underlying cms_content table. The view properly filters to published content only.