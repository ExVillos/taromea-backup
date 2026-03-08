-- Create table for premium feature settings
CREATE TABLE public.premium_feature_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  feature_key TEXT NOT NULL UNIQUE,
  is_premium BOOLEAN NOT NULL DEFAULT true,
  free_limit INTEGER,
  premium_limit INTEGER,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.premium_feature_settings ENABLE ROW LEVEL SECURITY;

-- Policy: All authenticated users can read settings
CREATE POLICY "Authenticated users can read feature settings"
ON public.premium_feature_settings
FOR SELECT
USING (auth.uid() IS NOT NULL);

-- Policy: Only admins can manage feature settings
CREATE POLICY "Admins can manage feature settings"
ON public.premium_feature_settings
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_premium_feature_settings_updated_at
BEFORE UPDATE ON public.premium_feature_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default feature settings
INSERT INTO public.premium_feature_settings (feature_key, is_premium, free_limit, premium_limit, description) VALUES
  ('unlimited_spreads', true, 3, NULL, 'Dzienna liczba rozkładów'),
  ('ai_requests', true, 5, NULL, 'Dzienne zapytania AI'),
  ('all_guides', true, 3, 9, 'Dostęp do przewodników AI'),
  ('full_follow_ups', true, 2, 5, 'Pytania follow-up na sesję'),
  ('calendar_view', true, NULL, NULL, 'Widok kalendarza w dzienniku'),
  ('unlimited_journal', true, 20, NULL, 'Wpisy w dzienniku'),
  ('all_lessons', true, 2, NULL, 'Dostęp do lekcji'),
  ('all_themes', true, 2, NULL, 'Dostęp do motywów'),
  ('theme_creator', true, NULL, NULL, 'Kreator własnych motywów'),
  ('mentor_chat', true, NULL, NULL, 'Chat z mentorami'),
  ('create_community_spreads', true, NULL, NULL, 'Tworzenie rozkładów społeczności'),
  ('comment_spreads', true, NULL, NULL, 'Komentowanie rozkładów'),
  ('full_horoscope', true, NULL, NULL, 'Pełny horoskop'),
  ('ai_card_message', true, NULL, NULL, 'Wiadomość AI dla karty dnia'),
  ('advanced_spreads', true, 3, 10, 'Maksymalna liczba kart w rozkładzie');