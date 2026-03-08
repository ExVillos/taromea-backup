-- Tabela ustawień aplikacji
CREATE TABLE IF NOT EXISTS public.app_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Włącz RLS
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

-- Polityka: każdy może czytać ustawienia
CREATE POLICY "Anyone can read app settings"
ON public.app_settings
FOR SELECT
USING (true);

-- Polityka: tylko admini mogą modyfikować
CREATE POLICY "Only admins can manage app settings"
ON public.app_settings
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger do aktualizacji updated_at
CREATE TRIGGER update_app_settings_updated_at
BEFORE UPDATE ON public.app_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Wstaw domyślną wersję aplikacji
INSERT INTO public.app_settings (key, value, description) 
VALUES ('app_version', '1.0.0', 'Wersja aplikacji wyświetlana w panelu');

-- Tabela niestandardowych rozkładów
CREATE TABLE IF NOT EXISTS public.custom_spreads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  spread_id text UNIQUE NOT NULL,
  category_id text NOT NULL,
  name text NOT NULL,
  name_en text,
  description text,
  description_en text,
  card_count integer NOT NULL DEFAULT 3,
  positions jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Włącz RLS dla custom_spreads
ALTER TABLE public.custom_spreads ENABLE ROW LEVEL SECURITY;

-- Polityka: każdy może czytać aktywne rozkłady
CREATE POLICY "Anyone can read active custom spreads"
ON public.custom_spreads
FOR SELECT
USING (is_active = true);

-- Polityka: tylko admini mogą zarządzać
CREATE POLICY "Only admins can manage custom spreads"
ON public.custom_spreads
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger do aktualizacji updated_at
CREATE TRIGGER update_custom_spreads_updated_at
BEFORE UPDATE ON public.custom_spreads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();