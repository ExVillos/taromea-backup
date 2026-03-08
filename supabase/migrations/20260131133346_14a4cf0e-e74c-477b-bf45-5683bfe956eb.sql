-- Add is_premium column to custom_guides table
ALTER TABLE public.custom_guides 
ADD COLUMN is_premium BOOLEAN NOT NULL DEFAULT false;

-- Set premium = true for all guides except the free ones (Elena/concise, Natalia/modern_oracle, Tomasz/practical)
UPDATE public.custom_guides 
SET is_premium = true 
WHERE guide_id NOT IN ('concise', 'modern_oracle', 'practical');