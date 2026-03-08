-- Add unique constraint on deck_style_id and card_id for upsert operations
ALTER TABLE public.generated_card_images 
ADD CONSTRAINT generated_card_images_deck_card_unique 
UNIQUE (deck_style_id, card_id);