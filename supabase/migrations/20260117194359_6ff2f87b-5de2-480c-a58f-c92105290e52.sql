-- Create content_bookmarks table for user favorites
CREATE TABLE public.content_bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  content_id UUID NOT NULL REFERENCES public.cms_content(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, content_id)
);

-- Enable RLS
ALTER TABLE public.content_bookmarks ENABLE ROW LEVEL SECURITY;

-- RLS policies for content_bookmarks
CREATE POLICY "Users can view own bookmarks"
  ON public.content_bookmarks
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookmarks"
  ON public.content_bookmarks
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookmarks"
  ON public.content_bookmarks
  FOR DELETE
  USING (auth.uid() = user_id);

-- New policy for cms_content: authenticated users can create own content as pending
CREATE POLICY "Authenticated users can create own pending content"
  ON public.cms_content
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = created_by 
    AND status = 'pending'
  );

-- New policy: users can view their own pending content
CREATE POLICY "Users can view own pending content"
  ON public.cms_content
  FOR SELECT
  USING (auth.uid() = created_by AND status = 'pending');

-- New policy: moderators can view all pending content
CREATE POLICY "Moderators can view pending content"
  ON public.cms_content
  FOR SELECT
  USING (
    status = 'pending' 
    AND (has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'moderator'))
  );

-- New policy: moderators can update pending content (approve/reject)
CREATE POLICY "Moderators can update pending content"
  ON public.cms_content
  FOR UPDATE
  USING (
    status = 'pending' 
    AND (has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'moderator'))
  );