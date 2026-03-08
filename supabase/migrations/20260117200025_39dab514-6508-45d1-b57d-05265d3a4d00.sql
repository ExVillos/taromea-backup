-- Drop the failed function and recreate with correct syntax
DROP FUNCTION IF EXISTS public.update_author_points_on_bookmark() CASCADE;

CREATE OR REPLACE FUNCTION public.update_author_points_on_bookmark()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  content_author UUID;
  content_record UUID;
BEGIN
  -- Get content author
  SELECT created_by INTO content_author
  FROM public.cms_content
  WHERE id = COALESCE(NEW.content_id, OLD.content_id);
  
  IF content_author IS NOT NULL THEN
    -- Get one content id to update
    SELECT id INTO content_record
    FROM public.cms_content
    WHERE created_by = content_author
    ORDER BY created_at DESC
    FETCH FIRST 1 ROWS ONLY;
    
    IF content_record IS NOT NULL THEN
      UPDATE public.cms_content
      SET updated_at = now()
      WHERE id = content_record;
    END IF;
  END IF;
  
  RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE TRIGGER update_author_points_on_bookmark_change
AFTER INSERT OR DELETE ON public.content_bookmarks
FOR EACH ROW
EXECUTE FUNCTION public.update_author_points_on_bookmark();