-- Fix security warning: set search_path on update_mentor_updated_at function
CREATE OR REPLACE FUNCTION public.update_mentor_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;