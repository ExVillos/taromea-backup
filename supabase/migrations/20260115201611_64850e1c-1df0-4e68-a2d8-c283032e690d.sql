-- Create ai_feedback table for storing interpretation ratings
CREATE TABLE public.ai_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  journal_entry_id UUID REFERENCES public.journal_entries(id) ON DELETE SET NULL,
  reading_type TEXT NOT NULL CHECK (reading_type IN ('spread', 'chat', 'card-of-day')),
  mentor_id TEXT,
  helpful BOOLEAN NOT NULL,
  comment TEXT,
  flagged_as_harmful BOOLEAN DEFAULT FALSE,
  flag_reason TEXT,
  reviewed BOOLEAN DEFAULT FALSE,
  reviewed_by UUID,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.ai_feedback ENABLE ROW LEVEL SECURITY;

-- Users can create their own feedback
CREATE POLICY "Users can create own feedback" ON public.ai_feedback
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can view their own feedback
CREATE POLICY "Users can view own feedback" ON public.ai_feedback
  FOR SELECT USING (auth.uid() = user_id);

-- Admins and moderators can view all feedback
CREATE POLICY "Admins can view all feedback" ON public.ai_feedback
  FOR SELECT USING (
    has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role)
  );

-- Admins and moderators can update feedback (for review status)
CREATE POLICY "Admins can update feedback" ON public.ai_feedback
  FOR UPDATE USING (
    has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role)
  );

-- Admins can delete feedback
CREATE POLICY "Admins can delete feedback" ON public.ai_feedback
  FOR DELETE USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_ai_feedback_updated_at
  BEFORE UPDATE ON public.ai_feedback
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for common queries
CREATE INDEX idx_ai_feedback_user_id ON public.ai_feedback(user_id);
CREATE INDEX idx_ai_feedback_flagged ON public.ai_feedback(flagged_as_harmful) WHERE flagged_as_harmful = TRUE;
CREATE INDEX idx_ai_feedback_reviewed ON public.ai_feedback(reviewed) WHERE reviewed = FALSE;
CREATE INDEX idx_ai_feedback_created_at ON public.ai_feedback(created_at DESC);