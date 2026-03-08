
-- Create admin_notifications table
CREATE TABLE public.admin_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index
CREATE INDEX idx_admin_notifications_admin_created ON public.admin_notifications (admin_id, created_at DESC);

-- RLS
ALTER TABLE public.admin_notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read own admin notifications"
ON public.admin_notifications FOR SELECT
USING (auth.uid() = admin_id AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update own admin notifications"
ON public.admin_notifications FOR UPDATE
USING (auth.uid() = admin_id AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete own admin notifications"
ON public.admin_notifications FOR DELETE
USING (auth.uid() = admin_id AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "System can insert admin notifications"
ON public.admin_notifications FOR INSERT
WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.admin_notifications;

-- TRIGGER: role_assigned
CREATE OR REPLACE FUNCTION public.notify_admins_role_assigned()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
  target_name TEXT;
BEGIN
  SELECT COALESCE(display_name, 'Użytkownik') INTO target_name FROM public.profiles WHERE user_id = NEW.user_id;
  FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
    INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
    VALUES (admin_rec.user_id, 'role_assigned', 'Nadano rolę: ' || NEW.role, 'Użytkownik: ' || target_name, jsonb_build_object('target_user_id', NEW.user_id, 'role', NEW.role));
  END LOOP;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_role_assigned
AFTER INSERT ON public.user_roles
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_role_assigned();

-- TRIGGER: user_blocked
CREATE OR REPLACE FUNCTION public.notify_admins_user_blocked()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
  blocked_name TEXT;
BEGIN
  SELECT COALESCE(display_name, 'Użytkownik') INTO blocked_name FROM public.profiles WHERE user_id = NEW.blocked_user_id;
  FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
    INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
    VALUES (admin_rec.user_id, 'user_blocked_admin', 'Zablokowano użytkownika', blocked_name, jsonb_build_object('blocked_user_id', NEW.blocked_user_id, 'block_type', NEW.block_type, 'reason', NEW.reason));
  END LOOP;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_user_blocked
AFTER INSERT ON public.blocked_users
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_user_blocked();

-- TRIGGER: bug_report
CREATE OR REPLACE FUNCTION public.notify_admins_bug_report_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
BEGIN
  FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
    INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
    VALUES (admin_rec.user_id, 'bug_report_new', 'Nowe zgłoszenie błędu: ' || NEW.title, NEW.category, jsonb_build_object('bug_report_id', NEW.id, 'category', NEW.category));
  END LOOP;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_bug_report
AFTER INSERT ON public.bug_reports
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_bug_report_admin();

-- TRIGGER: message_report
CREATE OR REPLACE FUNCTION public.notify_admins_message_report()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
BEGIN
  FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
    INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
    VALUES (admin_rec.user_id, 'message_report', 'Nowe zgłoszenie wiadomości', NEW.reason, jsonb_build_object('report_id', NEW.id, 'reason', NEW.reason, 'reported_user_id', NEW.reported_user_id));
  END LOOP;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_message_report
AFTER INSERT ON public.message_reports
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_message_report();

-- TRIGGER: community_spread
CREATE OR REPLACE FUNCTION public.notify_admins_community_spread()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
  author_name TEXT;
BEGIN
  SELECT COALESCE(display_name, 'Użytkownik') INTO author_name FROM public.profiles WHERE user_id = NEW.user_id;
  FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
    INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
    VALUES (admin_rec.user_id, 'community_spread_new', 'Nowy rozkład społeczności: ' || NEW.name, 'Autor: ' || author_name, jsonb_build_object('spread_id', NEW.id, 'author_id', NEW.user_id));
  END LOOP;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_community_spread
AFTER INSERT ON public.community_spreads
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_community_spread();

-- TRIGGER: premium_granted
CREATE OR REPLACE FUNCTION public.notify_admins_premium_granted()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
  user_name TEXT;
BEGIN
  IF OLD.plan_type = 'free' AND NEW.plan_type != 'free' THEN
    SELECT COALESCE(display_name, 'Użytkownik') INTO user_name FROM public.profiles WHERE user_id = NEW.user_id;
    FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
      INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
      VALUES (admin_rec.user_id, 'premium_granted', 'Nadano premium: ' || user_name, 'Plan: ' || NEW.plan_type, jsonb_build_object('target_user_id', NEW.user_id, 'plan_type', NEW.plan_type));
    END LOOP;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_premium_granted
AFTER UPDATE ON public.user_subscriptions
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_premium_granted();

-- TRIGGER: points_added
CREATE OR REPLACE FUNCTION public.notify_admins_points_added()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_rec RECORD;
  user_name TEXT;
BEGIN
  IF NEW.type = 'admin_bonus' THEN
    SELECT COALESCE(display_name, 'Użytkownik') INTO user_name FROM public.profiles WHERE user_id = NEW.user_id;
    FOR admin_rec IN SELECT user_id FROM public.user_roles WHERE role = 'admin' LOOP
      INSERT INTO public.admin_notifications (admin_id, type, title, description, metadata)
      VALUES (admin_rec.user_id, 'points_added', 'Dodano punkty: ' || user_name, NEW.points_change || ' pkt', jsonb_build_object('target_user_id', NEW.user_id, 'points', NEW.points_change));
    END LOOP;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_admin_notify_points_added
AFTER INSERT ON public.energy_transactions
FOR EACH ROW EXECUTE FUNCTION public.notify_admins_points_added();
