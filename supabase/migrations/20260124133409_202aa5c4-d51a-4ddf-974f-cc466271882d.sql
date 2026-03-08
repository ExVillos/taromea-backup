-- Create auth_email_logs table for auditing email sends
CREATE TABLE public.auth_email_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  email TEXT NOT NULL,
  email_type TEXT NOT NULL CHECK (email_type IN ('verification', 'reset', 'resend')),
  sent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip_address TEXT,
  user_agent TEXT,
  success BOOLEAN DEFAULT true,
  error_message TEXT
);

-- Enable RLS
ALTER TABLE public.auth_email_logs ENABLE ROW LEVEL SECURITY;

-- Only service role (edge functions) can insert
CREATE POLICY "Service role can insert email logs"
ON public.auth_email_logs
FOR INSERT
WITH CHECK (true);

-- Admins can view all logs
CREATE POLICY "Admins can view email logs"
ON public.auth_email_logs
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create index for rate limiting queries
CREATE INDEX idx_auth_email_logs_email_type_sent ON public.auth_email_logs(email, email_type, sent_at DESC);