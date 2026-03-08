-- Create card_of_day_history table for tracking daily card draws
CREATE TABLE public.card_of_day_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    card_id text NOT NULL,
    is_reversed boolean NOT NULL DEFAULT false,
    ai_message text,
    drawn_at date NOT NULL DEFAULT CURRENT_DATE,
    saved_to_journal boolean DEFAULT false,
    journal_entry_id uuid REFERENCES public.journal_entries(id) ON DELETE SET NULL,
    feedback_helpful boolean,
    created_at timestamp with time zone DEFAULT now(),
    
    UNIQUE(user_id, drawn_at)
);

-- Enable RLS
ALTER TABLE public.card_of_day_history ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view own card of day history"
ON public.card_of_day_history FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own card of day"
ON public.card_of_day_history FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own card of day"
ON public.card_of_day_history FOR UPDATE
USING (auth.uid() = user_id);

-- Admins can view all for moderation
CREATE POLICY "Admins can view all card of day history"
ON public.card_of_day_history FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));