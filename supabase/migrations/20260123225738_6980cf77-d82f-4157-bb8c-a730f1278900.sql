-- Dodaj politykę pozwalającą zalogowanym użytkownikom widzieć podstawowe informacje profilowe innych użytkowników
-- Jest to niezbędne do wyświetlania nazw i awatarów w systemie wiadomości

CREATE POLICY "Authenticated users can view basic profile info of others"
ON public.profiles
FOR SELECT
TO authenticated
USING (true);