-- Create spread_sessions table for storing tarot spread sessions
CREATE TABLE public.spread_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    spread_id text NOT NULL,
    spread_name text NOT NULL,
    category_id text NOT NULL,
    mentor_id text NOT NULL,
    
    -- User intention and custom fields
    user_intention text,
    custom_field_values jsonb DEFAULT '{}'::jsonb,
    
    -- Drawn cards: [{cardId, isReversed, positionIndex, positionName}]
    drawn_cards jsonb NOT NULL DEFAULT '[]'::jsonb,
    
    -- Chat messages: [{id, role, content, timestamp, cards?}]
    messages jsonb DEFAULT '[]'::jsonb,
    follow_up_count integer DEFAULT 0,
    max_follow_ups integer DEFAULT 5,
    
    -- Follow-up cards drawn during session
    follow_up_cards jsonb DEFAULT '[]'::jsonb,
    
    -- Metadata
    deck_style_id text DEFAULT 'classic-golden',
    ai_suggested_mentor_id text,
    ai_suggestion_accepted boolean,
    is_completed boolean DEFAULT false,
    journal_entry_id uuid,
    
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Add spread_session_id to journal_entries for linking
ALTER TABLE public.journal_entries ADD COLUMN IF NOT EXISTS spread_session_id uuid;

-- Create indexes for performance
CREATE INDEX idx_spread_sessions_user_id ON public.spread_sessions(user_id);
CREATE INDEX idx_spread_sessions_created_at ON public.spread_sessions(created_at DESC);
CREATE INDEX idx_spread_sessions_is_completed ON public.spread_sessions(is_completed);
CREATE INDEX idx_journal_entries_spread_session_id ON public.journal_entries(spread_session_id);

-- Enable RLS
ALTER TABLE public.spread_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own sessions"
ON public.spread_sessions FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create own sessions"
ON public.spread_sessions FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
ON public.spread_sessions FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own sessions"
ON public.spread_sessions FOR DELETE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all sessions"
ON public.spread_sessions FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_spread_sessions_updated_at
    BEFORE UPDATE ON public.spread_sessions
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();