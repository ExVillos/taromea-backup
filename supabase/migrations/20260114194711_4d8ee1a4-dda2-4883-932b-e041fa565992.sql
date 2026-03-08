-- Add multilingual description columns for all 12 languages
ALTER TABLE custom_spreads 
ADD COLUMN IF NOT EXISTS description_de TEXT,
ADD COLUMN IF NOT EXISTS description_nl TEXT,
ADD COLUMN IF NOT EXISTS description_ru TEXT,
ADD COLUMN IF NOT EXISTS description_uk TEXT,
ADD COLUMN IF NOT EXISTS description_pt TEXT,
ADD COLUMN IF NOT EXISTS description_it TEXT,
ADD COLUMN IF NOT EXISTS description_es TEXT,
ADD COLUMN IF NOT EXISTS description_fr TEXT,
ADD COLUMN IF NOT EXISTS description_sv TEXT,
ADD COLUMN IF NOT EXISTS description_no TEXT;

-- Add custom_fields JSONB column for additional form fields
ALTER TABLE custom_spreads 
ADD COLUMN IF NOT EXISTS custom_fields JSONB DEFAULT '[]'::jsonb;

-- Add comment explaining the structure
COMMENT ON COLUMN custom_spreads.custom_fields IS 'Array of custom field definitions: [{id, type, label, label_en, placeholder, required, options, purpose}]';