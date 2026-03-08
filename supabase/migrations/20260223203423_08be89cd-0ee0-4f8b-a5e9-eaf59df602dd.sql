
-- =============================================
-- Taromea AI Gateway – schemat bazodanowy
-- 10 tabel + RLS + indeksy
-- =============================================

-- 1) user_consents
CREATE TABLE public.user_consents (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  memory_opt_in boolean NOT NULL DEFAULT false,
  analytics_opt_in boolean NOT NULL DEFAULT false,
  consent_version text NOT NULL DEFAULT 'v1',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.user_consents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_consents_self_select" ON public.user_consents FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "user_consents_self_insert" ON public.user_consents FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "user_consents_self_update" ON public.user_consents FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "user_consents_delete" ON public.user_consents FOR DELETE USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- 2) user_preferences
CREATE TABLE public.user_preferences (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_guide text,
  tone text NOT NULL DEFAULT 'balanced' CHECK (tone IN ('mystical','practical','warm','analytical','balanced')),
  answer_length text NOT NULL DEFAULT 'medium' CHECK (answer_length IN ('short','medium','long')),
  language text NOT NULL DEFAULT 'pl',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_preferences_self_select" ON public.user_preferences FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "user_preferences_self_insert" ON public.user_preferences FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "user_preferences_self_update" ON public.user_preferences FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "user_preferences_delete" ON public.user_preferences FOR DELETE USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- 3) user_memory_items
CREATE TABLE public.user_memory_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('preference','goal','boundary','recurring_topic','milestone','note')),
  key text NOT NULL,
  value text NOT NULL,
  confidence double precision NOT NULL DEFAULT 0.7 CHECK (confidence >= 0 AND confidence <= 1),
  source text NOT NULL DEFAULT 'inferred' CHECK (source IN ('explicit_user','inferred')),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz
);
ALTER TABLE public.user_memory_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_memory_items_self_select" ON public.user_memory_items FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "user_memory_items_self_insert" ON public.user_memory_items FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "user_memory_items_self_update" ON public.user_memory_items FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "user_memory_items_delete" ON public.user_memory_items FOR DELETE USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_memory_user_created ON public.user_memory_items(user_id, created_at DESC);
CREATE INDEX idx_memory_user_key ON public.user_memory_items(user_id, key);

-- 4) user_memory_summary
CREATE TABLE public.user_memory_summary (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  summary text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.user_memory_summary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_memory_summary_self_select" ON public.user_memory_summary FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "user_memory_summary_self_insert" ON public.user_memory_summary FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "user_memory_summary_self_update" ON public.user_memory_summary FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "user_memory_summary_delete" ON public.user_memory_summary FOR DELETE USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- 5) ai_sessions
CREATE TABLE public.ai_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('chat','reading','daily_card','horoscope','admin')),
  started_at timestamptz NOT NULL DEFAULT now(),
  ended_at timestamptz,
  client_meta jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ai_sessions_self_select" ON public.ai_sessions FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "ai_sessions_self_insert" ON public.ai_sessions FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "ai_sessions_self_update" ON public.ai_sessions FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "ai_sessions_admin_delete" ON public.ai_sessions FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_sessions_user_created ON public.ai_sessions(user_id, created_at DESC);
CREATE INDEX idx_sessions_type_created ON public.ai_sessions(type, created_at DESC);

-- 6) ai_messages
CREATE TABLE public.ai_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.ai_sessions(id) ON DELETE CASCADE,
  sender text NOT NULL CHECK (sender IN ('user','assistant','system')),
  actor text NOT NULL CHECK (actor IN ('guide','zeus','hestia','themis','mnemosyne','admin')),
  target_id text,
  content text NOT NULL,
  content_redacted text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ai_messages_self_select" ON public.ai_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.ai_sessions s WHERE s.id = session_id AND s.user_id = auth.uid())
  OR public.has_role(auth.uid(), 'admin')
);
CREATE POLICY "ai_messages_self_insert" ON public.ai_messages FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.ai_sessions s WHERE s.id = session_id AND s.user_id = auth.uid())
);
CREATE POLICY "ai_messages_admin_delete" ON public.ai_messages FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_messages_session_created ON public.ai_messages(session_id, created_at DESC);
CREATE INDEX idx_messages_actor_created ON public.ai_messages(actor, created_at DESC);
CREATE INDEX idx_messages_target_created ON public.ai_messages(target_id, created_at DESC);

-- 7) ai_runs
CREATE TABLE public.ai_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.ai_sessions(id) ON DELETE CASCADE,
  request_message_id uuid NOT NULL REFERENCES public.ai_messages(id) ON DELETE CASCADE,
  response_message_id uuid REFERENCES public.ai_messages(id) ON DELETE SET NULL,
  pipeline_version text NOT NULL DEFAULT 'gateway-v1.0',
  model text,
  latency_ms int,
  tokens_in int,
  tokens_out int,
  status text NOT NULL CHECK (status IN ('ok','blocked_policy','safety_override','error')),
  error_code text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ai_runs_self_select" ON public.ai_runs FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.ai_sessions s WHERE s.id = session_id AND s.user_id = auth.uid())
  OR public.has_role(auth.uid(), 'admin')
);
CREATE POLICY "ai_runs_self_insert" ON public.ai_runs FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.ai_sessions s WHERE s.id = session_id AND s.user_id = auth.uid())
);
CREATE POLICY "ai_runs_admin_delete" ON public.ai_runs FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_runs_session_created ON public.ai_runs(session_id, created_at DESC);
CREATE INDEX idx_runs_status_created ON public.ai_runs(status, created_at DESC);

-- 8) ai_run_steps
CREATE TABLE public.ai_run_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id uuid NOT NULL REFERENCES public.ai_runs(id) ON DELETE CASCADE,
  step text NOT NULL,
  status text NOT NULL CHECK (status IN ('ok','skip','fail')),
  latency_ms int,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_run_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ai_run_steps_self_select" ON public.ai_run_steps FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.ai_runs r
    JOIN public.ai_sessions s ON s.id = r.session_id
    WHERE r.id = run_id AND s.user_id = auth.uid()
  )
  OR public.has_role(auth.uid(), 'admin')
);
CREATE POLICY "ai_run_steps_self_insert" ON public.ai_run_steps FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.ai_runs r
    JOIN public.ai_sessions s ON s.id = r.session_id
    WHERE r.id = run_id AND s.user_id = auth.uid()
  )
);
CREATE POLICY "ai_run_steps_admin_delete" ON public.ai_run_steps FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_steps_run_created ON public.ai_run_steps(run_id, created_at ASC);
CREATE INDEX idx_steps_step_created ON public.ai_run_steps(step, created_at DESC);

-- 9) ai_message_feedback
CREATE TABLE public.ai_message_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES public.ai_messages(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating int NOT NULL CHECK (rating IN (-1, 1)),
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_message_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ai_message_feedback_self_select" ON public.ai_message_feedback FOR SELECT USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "ai_message_feedback_self_insert" ON public.ai_message_feedback FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "ai_message_feedback_self_update" ON public.ai_message_feedback FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "ai_message_feedback_delete" ON public.ai_message_feedback FOR DELETE USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_msg_feedback_user_created ON public.ai_message_feedback(user_id, created_at DESC);

-- 10) prompt_versions
CREATE TABLE public.prompt_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  version int NOT NULL,
  content text NOT NULL,
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);
ALTER TABLE public.prompt_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "prompt_versions_admin_select" ON public.prompt_versions FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "prompt_versions_admin_insert" ON public.prompt_versions FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "prompt_versions_admin_update" ON public.prompt_versions FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "prompt_versions_admin_delete" ON public.prompt_versions FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

CREATE UNIQUE INDEX idx_prompt_unique ON public.prompt_versions(name, version);
CREATE INDEX idx_prompt_active ON public.prompt_versions(name, is_active);

-- 11) system_config
CREATE TABLE public.system_config (
  id text PRIMARY KEY,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);
ALTER TABLE public.system_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "system_config_admin_select" ON public.system_config FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "system_config_admin_insert" ON public.system_config FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "system_config_admin_update" ON public.system_config FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "system_config_admin_delete" ON public.system_config FOR DELETE USING (public.has_role(auth.uid(), 'admin'));
