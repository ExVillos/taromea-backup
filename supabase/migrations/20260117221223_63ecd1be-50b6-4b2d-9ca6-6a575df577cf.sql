-- Create table for author follows
CREATE TABLE public.author_follows (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  author_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, author_id)
);

-- Enable RLS
ALTER TABLE public.author_follows ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view own follows"
  ON public.author_follows
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can follow authors"
  ON public.author_follows
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unfollow authors"
  ON public.author_follows
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create table for author publication notifications
CREATE TABLE public.author_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  author_id UUID NOT NULL,
  content_id UUID NOT NULL REFERENCES public.cms_content(id) ON DELETE CASCADE,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.author_notifications ENABLE ROW LEVEL SECURITY;

-- RLS policies for notifications
CREATE POLICY "Users can view own notifications"
  ON public.author_notifications
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON public.author_notifications
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own notifications"
  ON public.author_notifications
  FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "System can create notifications"
  ON public.author_notifications
  FOR INSERT
  WITH CHECK (true);

-- Create function to notify followers when content is published
CREATE OR REPLACE FUNCTION public.notify_author_followers()
RETURNS TRIGGER AS $$
BEGIN
  -- Only trigger when status changes to 'published'
  IF NEW.status = 'published' AND (OLD.status IS NULL OR OLD.status != 'published') THEN
    INSERT INTO public.author_notifications (user_id, author_id, content_id)
    SELECT 
      af.user_id,
      NEW.created_by,
      NEW.id
    FROM public.author_follows af
    WHERE af.author_id = NEW.created_by;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for content publication
CREATE TRIGGER on_content_published
  AFTER INSERT OR UPDATE ON public.cms_content
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_author_followers();

-- Add indexes for performance
CREATE INDEX idx_author_follows_user_id ON public.author_follows(user_id);
CREATE INDEX idx_author_follows_author_id ON public.author_follows(author_id);
CREATE INDEX idx_author_notifications_user_id ON public.author_notifications(user_id);
CREATE INDEX idx_author_notifications_is_read ON public.author_notifications(is_read);