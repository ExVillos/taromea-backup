
-- Moon cycle logs: daily phase tracking with optional mood
CREATE TABLE public.moon_cycle_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  phase_id TEXT NOT NULL,
  mood TEXT, -- e.g. 'great', 'good', 'neutral', 'low', 'difficult'
  energy_level INTEGER CHECK (energy_level BETWEEN 1 AND 5),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One log per user per day
CREATE UNIQUE INDEX moon_cycle_logs_user_date_idx ON public.moon_cycle_logs (user_id, log_date);
CREATE INDEX moon_cycle_logs_user_id_idx ON public.moon_cycle_logs (user_id);

-- Enable RLS
ALTER TABLE public.moon_cycle_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own moon logs"
  ON public.moon_cycle_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own moon logs"
  ON public.moon_cycle_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own moon logs"
  ON public.moon_cycle_logs FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own moon logs"
  ON public.moon_cycle_logs FOR DELETE
  USING (auth.uid() = user_id);

-- Add moon_phase_id column to journal_entries for linking
ALTER TABLE public.journal_entries
  ADD COLUMN IF NOT EXISTS moon_phase_id TEXT;
