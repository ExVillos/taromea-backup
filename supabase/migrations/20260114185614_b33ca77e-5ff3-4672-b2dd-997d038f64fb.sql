-- Add display_order and is_system columns to custom_spreads table
ALTER TABLE public.custom_spreads 
ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_system BOOLEAN DEFAULT false;

-- Create index for efficient ordering
CREATE INDEX IF NOT EXISTS idx_custom_spreads_display_order ON public.custom_spreads(display_order);

-- Update RLS policy to allow admins to read all spreads (including inactive for management)
DROP POLICY IF EXISTS "Admins can read all custom spreads" ON public.custom_spreads;
CREATE POLICY "Admins can read all custom spreads" 
ON public.custom_spreads 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));