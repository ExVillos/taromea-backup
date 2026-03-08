-- Add name columns for all languages to custom_spreads table
ALTER TABLE public.custom_spreads
ADD COLUMN IF NOT EXISTS name_de text,
ADD COLUMN IF NOT EXISTS name_nl text,
ADD COLUMN IF NOT EXISTS name_ru text,
ADD COLUMN IF NOT EXISTS name_uk text,
ADD COLUMN IF NOT EXISTS name_pt text,
ADD COLUMN IF NOT EXISTS name_it text,
ADD COLUMN IF NOT EXISTS name_es text,
ADD COLUMN IF NOT EXISTS name_fr text,
ADD COLUMN IF NOT EXISTS name_sv text,
ADD COLUMN IF NOT EXISTS name_no text;