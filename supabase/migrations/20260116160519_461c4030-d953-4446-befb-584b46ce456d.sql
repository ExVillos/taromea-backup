-- Tabela do logowania wszystkich dostępów do wrażliwych danych
CREATE TABLE public.admin_access_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id uuid NOT NULL,
  action_type text NOT NULL,
  target_user_id uuid,
  details jsonb,
  ip_address text,
  user_agent text,
  success boolean DEFAULT true,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- RLS: tylko admini mogą czytać logi
ALTER TABLE public.admin_access_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view access logs"
  ON public.admin_access_logs FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

-- Insert bez restrykcji - edge functions używają service key
CREATE POLICY "System can insert logs"
  ON public.admin_access_logs FOR INSERT
  WITH CHECK (true);

-- Indeks dla szybkiego wyszukiwania po czasie i typie akcji
CREATE INDEX idx_admin_access_logs_created_at ON public.admin_access_logs(created_at DESC);
CREATE INDEX idx_admin_access_logs_action_type ON public.admin_access_logs(action_type);
CREATE INDEX idx_admin_access_logs_admin_user ON public.admin_access_logs(admin_user_id);