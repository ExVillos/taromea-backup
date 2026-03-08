-- Extend profiles table with UI personalization fields
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS theme_id text DEFAULT 'midnight',
ADD COLUMN IF NOT EXISTS accent_color text DEFAULT NULL,
ADD COLUMN IF NOT EXISTS font_size text DEFAULT 'medium',
ADD COLUMN IF NOT EXISTS custom_theme jsonb DEFAULT NULL;

COMMENT ON COLUMN public.profiles.theme_id IS 'ID wybranego motywu: midnight, amethyst, obsidian, sage, moonlight, custom';
COMMENT ON COLUMN public.profiles.accent_color IS 'Opcjonalny niestandardowy kolor akcentu (HSL format)';
COMMENT ON COLUMN public.profiles.font_size IS 'Rozmiar czcionki: small, medium, large, xlarge';
COMMENT ON COLUMN public.profiles.custom_theme IS 'Dane własnego motywu użytkownika';

-- Create shared_themes table for community theme sharing
CREATE TABLE public.shared_themes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    name text NOT NULL,
    description text,
    colors jsonb NOT NULL,
    is_light boolean DEFAULT false,
    is_public boolean DEFAULT false,
    likes_count integer DEFAULT 0,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Create theme_likes table to track user likes
CREATE TABLE public.theme_likes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    theme_id uuid NOT NULL REFERENCES public.shared_themes(id) ON DELETE CASCADE,
    user_id uuid NOT NULL,
    created_at timestamptz DEFAULT now(),
    UNIQUE(theme_id, user_id)
);

-- Enable RLS on shared_themes
ALTER TABLE public.shared_themes ENABLE ROW LEVEL SECURITY;

-- RLS policies for shared_themes
CREATE POLICY "Anyone can read public themes"
ON public.shared_themes FOR SELECT
USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create own themes"
ON public.shared_themes FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own themes"
ON public.shared_themes FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own themes"
ON public.shared_themes FOR DELETE
USING (auth.uid() = user_id);

-- Enable RLS on theme_likes
ALTER TABLE public.theme_likes ENABLE ROW LEVEL SECURITY;

-- RLS policies for theme_likes
CREATE POLICY "Anyone can read likes"
ON public.theme_likes FOR SELECT
USING (true);

CREATE POLICY "Users can like themes"
ON public.theme_likes FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike themes"
ON public.theme_likes FOR DELETE
USING (auth.uid() = user_id);

-- Create function to update likes count
CREATE OR REPLACE FUNCTION public.update_theme_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.shared_themes SET likes_count = likes_count + 1 WHERE id = NEW.theme_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.shared_themes SET likes_count = likes_count - 1 WHERE id = OLD.theme_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for likes count
CREATE TRIGGER update_likes_count_trigger
AFTER INSERT OR DELETE ON public.theme_likes
FOR EACH ROW
EXECUTE FUNCTION public.update_theme_likes_count();

-- Create function to update shared_themes updated_at
CREATE OR REPLACE FUNCTION public.update_shared_themes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for updated_at
CREATE TRIGGER update_shared_themes_timestamp
BEFORE UPDATE ON public.shared_themes
FOR EACH ROW
EXECUTE FUNCTION public.update_shared_themes_updated_at();

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_shared_themes_user_id ON public.shared_themes(user_id);
CREATE INDEX IF NOT EXISTS idx_shared_themes_is_public ON public.shared_themes(is_public);
CREATE INDEX IF NOT EXISTS idx_shared_themes_likes_count ON public.shared_themes(likes_count DESC);
CREATE INDEX IF NOT EXISTS idx_theme_likes_theme_id ON public.theme_likes(theme_id);
CREATE INDEX IF NOT EXISTS idx_theme_likes_user_id ON public.theme_likes(user_id);