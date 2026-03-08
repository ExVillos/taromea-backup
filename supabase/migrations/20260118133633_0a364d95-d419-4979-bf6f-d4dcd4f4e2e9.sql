-- Enable required extensions for CRON jobs
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- ========================================
-- Trigger: Notify user when they are blocked
-- ========================================
CREATE OR REPLACE FUNCTION public.notify_user_blocked()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  VALUES (
    NEW.blocked_user_id,
    'user_blocked',
    CASE 
      WHEN NEW.expires_at IS NULL THEN 'Twoje konto zostało zablokowane'
      ELSE 'Twoje konto zostało tymczasowo zablokowane'
    END,
    CASE 
      WHEN NEW.expires_at IS NULL THEN 'Blokada jest permanentna. Skontaktuj się z administracją w celu wyjaśnienia.'
      ELSE 'Blokada wygaśnie: ' || to_char(NEW.expires_at AT TIME ZONE 'Europe/Warsaw', 'DD.MM.YYYY HH24:MI')
    END,
    jsonb_build_object(
      'block_id', NEW.id, 
      'reason', COALESCE(NEW.reason, 'Brak podanego powodu'),
      'expires_at', NEW.expires_at,
      'block_type', NEW.block_type
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create the trigger
DROP TRIGGER IF EXISTS trigger_notify_user_blocked ON public.blocked_users;
CREATE TRIGGER trigger_notify_user_blocked
AFTER INSERT ON public.blocked_users
FOR EACH ROW EXECUTE FUNCTION public.notify_user_blocked();

-- ========================================
-- Function: Cleanup expired blocks and notify users
-- ========================================
CREATE OR REPLACE FUNCTION public.cleanup_expired_blocks()
RETURNS void AS $$
DECLARE
  expired_block RECORD;
BEGIN
  -- Find all expired blocks
  FOR expired_block IN 
    SELECT * FROM public.blocked_users 
    WHERE expires_at IS NOT NULL AND expires_at < NOW()
  LOOP
    -- Notify the user that their block has expired
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    VALUES (
      expired_block.blocked_user_id,
      'block_expired',
      'Twoja blokada wygasła',
      'Możesz ponownie korzystać ze wszystkich funkcji aplikacji.',
      jsonb_build_object('block_id', expired_block.id)
    );
    
    -- Delete the expired block
    DELETE FROM public.blocked_users WHERE id = expired_block.id;
  END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- ========================================
-- Schedule CRON job to run cleanup every hour
-- ========================================
SELECT cron.schedule(
  'cleanup-expired-blocks',
  '0 * * * *',
  $$SELECT public.cleanup_expired_blocks()$$
);