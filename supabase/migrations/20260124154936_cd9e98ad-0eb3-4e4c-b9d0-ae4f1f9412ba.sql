-- Make storage buckets private to require signed URLs for access
UPDATE storage.buckets SET public = false WHERE id = 'avatars';
UPDATE storage.buckets SET public = false WHERE id = 'tarot-card-images';

-- Ensure authenticated users can still upload to avatars bucket (their own folder)
-- Drop existing policies first to recreate them properly
DROP POLICY IF EXISTS "Users can upload own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can view own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view avatars" ON storage.objects;

-- Avatars bucket: Users can upload to their own folder
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can update own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'avatars' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can delete own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'avatars' AND 
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow authenticated users to view any avatar (needed for social features)
CREATE POLICY "Authenticated users can view avatars"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'avatars');

-- Tarot card images bucket policies
DROP POLICY IF EXISTS "Admins can manage tarot images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view tarot images" ON storage.objects;

-- Admins can manage tarot card images
CREATE POLICY "Admins can manage tarot images"
ON storage.objects FOR ALL
TO authenticated
USING (
  bucket_id = 'tarot-card-images' AND 
  public.has_role(auth.uid(), 'admin'::public.app_role)
);

-- All authenticated users can view tarot images (needed for card display)
CREATE POLICY "Authenticated users can view tarot images"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'tarot-card-images');