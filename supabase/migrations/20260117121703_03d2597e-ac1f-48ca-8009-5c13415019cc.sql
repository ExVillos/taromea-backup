-- Add is_template column to custom_spreads
ALTER TABLE public.custom_spreads
ADD COLUMN is_template boolean DEFAULT false;

-- Add template_metadata column for additional template info (tags, difficulty, usage count)
ALTER TABLE public.custom_spreads
ADD COLUMN template_metadata jsonb DEFAULT '{}'::jsonb;

-- Create index for efficient template filtering
CREATE INDEX idx_custom_spreads_template ON public.custom_spreads(is_template) WHERE is_template = true;

-- Add comments for documentation
COMMENT ON COLUMN public.custom_spreads.is_template IS 'Marks spread as a base template for creating new spreads';
COMMENT ON COLUMN public.custom_spreads.template_metadata IS 'Additional template metadata: tags, difficulty, estimated_time, use_count';