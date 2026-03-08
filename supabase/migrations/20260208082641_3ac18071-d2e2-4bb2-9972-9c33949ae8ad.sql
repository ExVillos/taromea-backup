
-- Drop the old trigger that prevents ALL birth_date changes
DROP TRIGGER IF EXISTS prevent_birth_date_change ON public.profiles;

-- Create new trigger function that allows one change (using birth_date_changed flag)
CREATE OR REPLACE FUNCTION public.prevent_birth_date_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  -- If birth_date_changed is already true and birth_date is changing, block it
  IF OLD.birth_date_changed = true AND NEW.birth_date IS DISTINCT FROM OLD.birth_date THEN
    RAISE EXCEPTION 'Birth date cannot be changed more than once';
  END IF;
  -- If birth_date is being changed and old birth_date existed, mark as changed
  IF OLD.birth_date IS NOT NULL AND NEW.birth_date IS DISTINCT FROM OLD.birth_date THEN
    NEW.birth_date_changed := true;
  END IF;
  RETURN NEW;
END;
$function$;

-- Re-create the trigger
CREATE TRIGGER prevent_birth_date_change
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_birth_date_change();
