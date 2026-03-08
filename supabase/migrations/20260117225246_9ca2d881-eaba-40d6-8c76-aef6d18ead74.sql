-- Create user notifications table
CREATE TABLE public.user_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('message', 'reading', 'system', 'mentor_reply')),
  title TEXT NOT NULL,
  description TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_notifications ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view own notifications"
ON public.user_notifications FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
ON public.user_notifications FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own notifications"
ON public.user_notifications FOR DELETE
USING (auth.uid() = user_id);

CREATE POLICY "System can create notifications"
ON public.user_notifications FOR INSERT
WITH CHECK (true);

-- Index for faster queries
CREATE INDEX idx_user_notifications_user_id ON public.user_notifications(user_id);
CREATE INDEX idx_user_notifications_is_read ON public.user_notifications(user_id, is_read);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_notifications;

-- Function to create notification when mentor sends a message
CREATE OR REPLACE FUNCTION public.notify_user_on_mentor_message()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  conv_record RECORD;
  mentor_name TEXT;
BEGIN
  -- Get conversation details
  SELECT * INTO conv_record
  FROM public.mentor_conversations
  WHERE id = NEW.conversation_id;
  
  -- Only notify if message is from mentor (not from the user themselves)
  IF NEW.sender_id = conv_record.mentor_id THEN
    -- Get mentor display name from profiles
    SELECT COALESCE(display_name, 'Mentor') INTO mentor_name
    FROM public.profiles
    WHERE user_id = NEW.sender_id;
    
    -- Create notification for the user
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    VALUES (
      conv_record.user_id,
      'mentor_reply',
      'Nowa wiadomość od mentora',
      CONCAT(COALESCE(mentor_name, 'Mentor'), ' odpowiedział/a na Twoją wiadomość'),
      jsonb_build_object(
        'conversation_id', NEW.conversation_id,
        'message_id', NEW.id,
        'mentor_id', conv_record.mentor_id
      )
    );
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger for mentor messages
CREATE TRIGGER on_mentor_message_sent
AFTER INSERT ON public.mentor_messages
FOR EACH ROW
EXECUTE FUNCTION public.notify_user_on_mentor_message();