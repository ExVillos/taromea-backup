-- Fix #1: STORAGE_EXPOSURE - Restrict storage bucket write access to admins only

-- Drop overly permissive policies that allow any authenticated user to write
DROP POLICY IF EXISTS "Authenticated users can upload card images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update card images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete card images" ON storage.objects;

-- Create admin-only policies for write operations
CREATE POLICY "Only admins or service role can upload card images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'tarot-card-images' 
  AND (
    auth.jwt()->>'role' = 'service_role'
    OR public.has_role(auth.uid(), 'admin'::app_role)
  )
);

CREATE POLICY "Only admins or service role can update card images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'tarot-card-images'
  AND (
    auth.jwt()->>'role' = 'service_role'
    OR public.has_role(auth.uid(), 'admin'::app_role)
  )
);

CREATE POLICY "Only admins or service role can delete card images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'tarot-card-images'
  AND (
    auth.jwt()->>'role' = 'service_role'
    OR public.has_role(auth.uid(), 'admin'::app_role)
  )
);

-- Fix #2: Create journal_entries table for server-side storage

-- Create journal_entries table for secure server-side storage
CREATE TABLE public.journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  spread_name TEXT NOT NULL,
  question TEXT,
  cards TEXT[] NOT NULL DEFAULT '{}',
  notes TEXT DEFAULT '',
  ai_analysis TEXT,
  entry_type TEXT NOT NULL DEFAULT 'spread',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;

-- Create RLS policies - users can only access their own journal entries
CREATE POLICY "Users can view their own journal entries"
ON public.journal_entries FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own journal entries"
ON public.journal_entries FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own journal entries"
ON public.journal_entries FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own journal entries"
ON public.journal_entries FOR DELETE
USING (auth.uid() = user_id);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_journal_entries_updated_at
BEFORE UPDATE ON public.journal_entries
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();