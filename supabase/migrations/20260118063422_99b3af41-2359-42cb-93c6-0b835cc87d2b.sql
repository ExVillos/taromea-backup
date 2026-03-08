CREATE OR REPLACE FUNCTION public.notify_author_followers()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  author_name TEXT;
  content_title TEXT;
BEGIN
  -- Only trigger when status changes to 'published'
  IF NEW.status = 'published' AND (OLD.status IS NULL OR OLD.status != 'published') THEN
    -- Get author display name
    SELECT display_name INTO author_name FROM public.profiles WHERE user_id = NEW.created_by;
    
    -- Get content title (first available language)
    content_title := COALESCE(NEW.title->>'pl', NEW.title->>'en', 'Nowa publikacja');
    
    -- Insert into user_notifications instead of author_notifications
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    SELECT 
      af.user_id,
      'content_published',
      COALESCE(author_name, 'Autor') || ' opublikował nową treść',
      content_title,
      jsonb_build_object(
        'content_id', NEW.id,
        'author_id', NEW.created_by,
        'content_type', NEW.content_type
      )
    FROM public.author_follows af
    WHERE af.author_id = NEW.created_by;
  END IF;
  RETURN NEW;
END;
$$;