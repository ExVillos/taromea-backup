-- 1. Fix mentor_profiles - require authentication to view active profiles
DROP POLICY IF EXISTS "Anyone can view active mentor profiles" ON mentor_profiles;

CREATE POLICY "Authenticated users can view active mentor profiles"
  ON mentor_profiles
  FOR SELECT
  USING (is_active = true AND auth.uid() IS NOT NULL);

-- 2. Fix mentor_availability - require authentication to view availability
DROP POLICY IF EXISTS "Anyone can view availability" ON mentor_availability;

CREATE POLICY "Authenticated users can view availability"
  ON mentor_availability
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- 3. Fix mentor_services - require authentication to view active services
DROP POLICY IF EXISTS "Anyone can view active services" ON mentor_services;

CREATE POLICY "Authenticated users can view active services"
  ON mentor_services
  FOR SELECT
  USING (is_active = true AND auth.uid() IS NOT NULL);