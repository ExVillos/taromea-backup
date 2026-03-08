-- Create storage bucket for tarot card images
INSERT INTO storage.buckets (id, name, public)
VALUES ('tarot-card-images', 'tarot-card-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to card images
CREATE POLICY "Public read access for tarot card images"
ON storage.objects FOR SELECT
USING (bucket_id = 'tarot-card-images');

-- Allow authenticated users to upload images (for admin generation)
CREATE POLICY "Authenticated users can upload card images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'tarot-card-images' AND auth.role() = 'authenticated');

-- Allow authenticated users to update/delete images
CREATE POLICY "Authenticated users can update card images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'tarot-card-images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete card images"
ON storage.objects FOR DELETE
USING (bucket_id = 'tarot-card-images' AND auth.role() = 'authenticated');

-- Create table to track generated card images
CREATE TABLE public.generated_card_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deck_style_id TEXT NOT NULL,
  card_id TEXT NOT NULL,
  image_url TEXT NOT NULL,
  generation_prompt TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(deck_style_id, card_id)
);

-- Enable RLS
ALTER TABLE public.generated_card_images ENABLE ROW LEVEL SECURITY;

-- Public read access for generated images
CREATE POLICY "Anyone can view generated card images"
ON public.generated_card_images FOR SELECT
USING (true);

-- Only admins can insert/update/delete
CREATE POLICY "Admins can manage generated card images"
ON public.generated_card_images FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Add updated_at trigger
CREATE TRIGGER update_generated_card_images_updated_at
BEFORE UPDATE ON public.generated_card_images
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();