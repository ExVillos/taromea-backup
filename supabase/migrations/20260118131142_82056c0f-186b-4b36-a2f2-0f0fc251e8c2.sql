-- Add columns for timed blocks
ALTER TABLE public.blocked_users 
ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ DEFAULT NULL,
ADD COLUMN IF NOT EXISTS blocked_by UUID DEFAULT NULL,
ADD COLUMN IF NOT EXISTS is_admin_block BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS block_type TEXT DEFAULT 'permanent';

-- Index for efficient expiration checks
CREATE INDEX IF NOT EXISTS idx_blocked_users_expires_at ON public.blocked_users(expires_at) WHERE expires_at IS NOT NULL;

-- RLS policy for admins to view all blocks
CREATE POLICY "Admins can view all blocks"
ON public.blocked_users FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policy for admins to delete any block (unblock)
CREATE POLICY "Admins can delete any block"
ON public.blocked_users FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policy for admins to update blocks
CREATE POLICY "Admins can update blocks"
ON public.blocked_users FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));