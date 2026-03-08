-- Fix the overly permissive RLS policy for theme_likes SELECT
DROP POLICY IF EXISTS "Anyone can read likes" ON public.theme_likes;

-- Users can only see their own likes or likes count is managed via trigger
CREATE POLICY "Users can see their own likes"
ON public.theme_likes FOR SELECT
USING (auth.uid() = user_id);