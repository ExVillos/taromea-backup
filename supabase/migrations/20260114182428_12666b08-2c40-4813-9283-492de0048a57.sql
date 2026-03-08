-- Create custom_mentors table for persistent mentor management
CREATE TABLE public.custom_mentors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  full_name TEXT,
  description TEXT,
  avatar_emoji TEXT,
  avatar_image_url TEXT,
  style TEXT,
  greeting TEXT,
  system_prompt TEXT NOT NULL,
  tarot_deck TEXT,
  is_active BOOLEAN DEFAULT true,
  is_system BOOLEAN DEFAULT false,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on custom_mentors
ALTER TABLE public.custom_mentors ENABLE ROW LEVEL SECURITY;

-- Anyone can read active mentors
CREATE POLICY "Anyone can read active custom mentors"
ON public.custom_mentors
FOR SELECT
USING (is_active = true);

-- Only admins can manage custom mentors
CREATE POLICY "Only admins can manage custom mentors"
ON public.custom_mentors
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for automatic timestamp updates on custom_mentors
CREATE TRIGGER update_custom_mentors_updated_at
BEFORE UPDATE ON public.custom_mentors
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add admin RLS policy for profiles to allow admin to view all users
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add admin RLS policy for journal_entries to allow admin to view all entries
CREATE POLICY "Admins can view all journal entries"
ON public.journal_entries
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add admin RLS policy for journal_entries to allow admin to delete entries
CREATE POLICY "Admins can delete any journal entry"
ON public.journal_entries
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add admin RLS policy for user_roles to allow admin to view all roles
CREATE POLICY "Admins can view all roles"
ON public.user_roles
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));