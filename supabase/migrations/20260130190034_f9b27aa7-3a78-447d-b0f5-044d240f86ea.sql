-- Create bug_reports table for user feedback and issue reporting
CREATE TABLE public.bug_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('ui_bug', 'crash', 'performance', 'feature', 'other')),
  current_route TEXT,
  browser_info TEXT,
  screenshot_url TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'resolved', 'closed')),
  admin_notes TEXT,
  resolved_by UUID,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.bug_reports ENABLE ROW LEVEL SECURITY;

-- Users can create their own bug reports
CREATE POLICY "Users can create bug reports"
  ON public.bug_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can view their own bug reports
CREATE POLICY "Users can view own bug reports"
  ON public.bug_reports FOR SELECT
  USING (auth.uid() = user_id);

-- Admins can view all bug reports
CREATE POLICY "Admins can view all bug reports"
  ON public.bug_reports FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can update bug reports
CREATE POLICY "Admins can update bug reports"
  ON public.bug_reports FOR UPDATE
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can delete bug reports
CREATE POLICY "Admins can delete bug reports"
  ON public.bug_reports FOR DELETE
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_bug_reports_updated_at
  BEFORE UPDATE ON public.bug_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for faster queries
CREATE INDEX idx_bug_reports_user_id ON public.bug_reports(user_id);
CREATE INDEX idx_bug_reports_status ON public.bug_reports(status);
CREATE INDEX idx_bug_reports_created_at ON public.bug_reports(created_at DESC);

-- Function to notify admins about new bug reports
CREATE OR REPLACE FUNCTION public.notify_admins_new_bug_report()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  SELECT 
    ur.user_id,
    'bug_report',
    'Nowe zgłoszenie błędu: ' || NEW.title,
    CASE NEW.category
      WHEN 'ui_bug' THEN '🐛 Błąd interfejsu'
      WHEN 'crash' THEN '💥 Awaria'
      WHEN 'performance' THEN '🐢 Problem z wydajnością'
      WHEN 'feature' THEN '💡 Sugestia'
      ELSE '❓ Inne'
    END,
    jsonb_build_object(
      'bug_report_id', NEW.id,
      'category', NEW.category,
      'reporter_id', NEW.user_id
    )
  FROM public.user_roles ur
  WHERE ur.role = 'admin';
  RETURN NEW;
END;
$$;

-- Trigger to notify admins on new bug report
CREATE TRIGGER notify_admins_on_bug_report
  AFTER INSERT ON public.bug_reports
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_admins_new_bug_report();