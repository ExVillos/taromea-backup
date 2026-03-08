-- Pozwól zalogowanym użytkownikom widzieć podstawowe dane profili innych użytkowników
-- (potrzebne do wyświetlania nazw nadawców wiadomości i profili w konwersacjach)
CREATE POLICY "Authenticated users can view basic profile data"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);