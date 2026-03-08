-- Create table for community spread comments
CREATE TABLE public.community_spread_comments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  spread_id UUID NOT NULL REFERENCES public.community_spreads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT true,
  is_flagged BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.community_spread_comments ENABLE ROW LEVEL SECURITY;

-- Policies for comments
CREATE POLICY "Users can view approved comments or own comments"
ON public.community_spread_comments
FOR SELECT
USING (is_approved = true OR auth.uid() = user_id OR has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

CREATE POLICY "Authenticated users can create comments on approved spreads"
ON public.community_spread_comments
FOR INSERT
WITH CHECK (
  auth.uid() = user_id 
  AND EXISTS (
    SELECT 1 FROM public.community_spreads cs 
    WHERE cs.id = spread_id AND cs.status = 'approved'
  )
);

CREATE POLICY "Users can update own comments"
ON public.community_spread_comments
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
ON public.community_spread_comments
FOR DELETE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all comments"
ON public.community_spread_comments
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'moderator'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_community_spread_comments_updated_at
BEFORE UPDATE ON public.community_spread_comments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add notification types for community spreads
-- Create trigger to notify author when spread status changes
CREATE OR REPLACE FUNCTION public.notify_spread_author_on_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Only trigger when status changes from 'pending' to 'approved' or 'rejected'
  IF OLD.status = 'pending' AND NEW.status IN ('approved', 'rejected') THEN
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    VALUES (
      NEW.user_id,
      CASE 
        WHEN NEW.status = 'approved' THEN 'content_approved'
        ELSE 'content_rejected'
      END,
      CASE 
        WHEN NEW.status = 'approved' THEN 'Rozkład zatwierdzony: "' || NEW.name || '"'
        ELSE 'Rozkład odrzucony: "' || NEW.name || '"'
      END,
      CASE 
        WHEN NEW.status = 'approved' THEN 'Twój rozkład społeczności został zatwierdzony i jest teraz widoczny dla wszystkich użytkowników.'
        ELSE COALESCE(NEW.rejection_reason, 'Twój rozkład został odrzucony przez moderatora.')
      END,
      jsonb_build_object(
        'spread_id', NEW.id,
        'spread_name', NEW.name,
        'status', NEW.status
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

-- Create the trigger
CREATE TRIGGER notify_spread_author_status_change
AFTER UPDATE ON public.community_spreads
FOR EACH ROW
EXECUTE FUNCTION public.notify_spread_author_on_status_change();