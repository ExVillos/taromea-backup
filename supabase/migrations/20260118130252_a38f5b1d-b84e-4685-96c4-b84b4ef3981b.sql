-- Trigger function for notifying admins about high priority reports
CREATE OR REPLACE FUNCTION public.notify_admins_high_priority_report()
RETURNS TRIGGER AS $$
BEGIN
  -- Only for high priority reports (threats, hate_speech)
  IF NEW.reason IN ('threats', 'hate_speech') THEN
    -- Insert notifications for all admins
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    SELECT 
      ur.user_id,
      'high_priority_report',
      CASE 
        WHEN NEW.reason = 'threats' THEN 'Zgłoszenie: Groźby'
        WHEN NEW.reason = 'hate_speech' THEN 'Zgłoszenie: Mowa nienawiści'
      END,
      'Nowe zgłoszenie wymagające pilnej uwagi',
      jsonb_build_object(
        'report_id', NEW.id,
        'reason', NEW.reason,
        'reporter_id', NEW.reporter_id,
        'reported_user_id', NEW.reported_user_id
      )
    FROM public.user_roles ur
    WHERE ur.role = 'admin';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger
CREATE TRIGGER on_high_priority_report
  AFTER INSERT ON public.message_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_admins_high_priority_report();