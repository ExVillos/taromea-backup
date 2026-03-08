-- Fix profiles RLS regression - remove overly permissive policy
DROP POLICY IF EXISTS "Authenticated users can view basic profile info of others" ON public.profiles;