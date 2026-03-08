-- Update notify_author_followers function to include thumbnail and excerpt in metadata
CREATE OR REPLACE FUNCTION public.notify_author_followers()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  author_name TEXT;
  content_title TEXT;
  content_excerpt TEXT;
BEGIN
  -- Only trigger when status changes to 'published'
  IF NEW.status = 'published' AND (OLD.status IS NULL OR OLD.status != 'published') THEN
    -- Get author display name
    SELECT display_name INTO author_name FROM public.profiles WHERE user_id = NEW.created_by;
    
    -- Get content title and excerpt (first available language)
    content_title := COALESCE(NEW.title->>'pl', NEW.title->>'en', 'Nowa publikacja');
    content_excerpt := COALESCE(NEW.excerpt->>'pl', NEW.excerpt->>'en', '');
    
    -- Insert into user_notifications with extended metadata
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    SELECT 
      af.user_id,
      'content_published',
      COALESCE(author_name, 'Autor') || ' opublikował nową treść',
      content_title,
      jsonb_build_object(
        'content_id', NEW.id,
        'author_id', NEW.created_by,
        'content_type', NEW.content_type,
        'thumbnail', NEW.featured_image,
        'excerpt', content_excerpt
      )
    FROM public.author_follows af
    WHERE af.author_id = NEW.created_by;
  END IF;
  RETURN NEW;
END;
$$;