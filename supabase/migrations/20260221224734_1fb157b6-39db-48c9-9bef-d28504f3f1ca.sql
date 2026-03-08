
CREATE OR REPLACE FUNCTION public.notify_user_blocked()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  blocker_name TEXT;
BEGIN
  SELECT COALESCE(display_name, 'Uzytkownik') INTO blocker_name
  FROM public.profiles WHERE user_id = NEW.user_id;

  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  VALUES (
    NEW.blocked_user_id,
    'user_blocked',
    CASE WHEN NEW.expires_at IS NULL THEN 'Twoje konto zostało zablokowane'
         ELSE 'Twoje konto zostało tymczasowo zablokowane'
    END,
    CASE WHEN NEW.expires_at IS NULL THEN 'Zablokowano przez: ' || blocker_name
         ELSE 'Zablokowano przez: ' || blocker_name || '. Wygaśnie: ' || to_char(NEW.expires_at AT TIME ZONE 'Europe/Warsaw', 'DD.MM.YYYY HH24:MI')
    END,
    jsonb_build_object(
      'block_id', NEW.id,
      'reason', COALESCE(NEW.reason, 'Brak podanego powodu'),
      'expires_at', NEW.expires_at,
      'block_type', NEW.block_type,
      'blocker_id', NEW.user_id,
      'blocker_name', blocker_name
    )
  );
  RETURN NEW;
END;
$$;
