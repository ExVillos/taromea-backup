-- Dodaj kolumnę do śledzenia czy użytkownik zmienił nazwę
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS username_changed BOOLEAN DEFAULT false;

-- Funkcja do generowania unikalnej nazwy użytkownika
CREATE OR REPLACE FUNCTION public.generate_unique_username()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  last_number BIGINT;
  new_username TEXT;
BEGIN
  -- Znajdź ostatni numer użytkownika (format: user123456789)
  SELECT COALESCE(
    MAX(CAST(SUBSTRING(display_name FROM 5) AS BIGINT)),
    123456788
  ) INTO last_number
  FROM public.profiles
  WHERE display_name ~ '^user[0-9]+$';
  
  -- Generuj nową unikalną nazwę
  new_username := 'user' || (last_number + 1)::TEXT;
  
  RETURN new_username;
END;
$$;

-- Aktualizuj trigger handle_new_user aby automatycznie nadawał nazwę
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  new_username TEXT;
BEGIN
  -- Generuj unikalną nazwę użytkownika
  new_username := public.generate_unique_username();
  
  INSERT INTO public.profiles (user_id, display_name, username_changed)
  VALUES (NEW.id, new_username, false);
  
  RETURN NEW;
END;
$$;