-- Aktualizacja deck_style_id dla wygenerowanych obrazów na nowe neutralne nazwy
UPDATE generated_card_images SET deck_style_id = 'classic-golden' WHERE deck_style_id = 'rider-waite-smith';
UPDATE generated_card_images SET deck_style_id = 'soft-renaissance' WHERE deck_style_id = 'universal-waite';
UPDATE generated_card_images SET deck_style_id = 'cosmic-esoteric' WHERE deck_style_id = 'thoth';
UPDATE generated_card_images SET deck_style_id = 'urban-mystic' WHERE deck_style_id = 'modern-witch';
UPDATE generated_card_images SET deck_style_id = 'ethereal-watercolor' WHERE deck_style_id = 'light-seers';
UPDATE generated_card_images SET deck_style_id = 'modern-minimal' WHERE deck_style_id = 'everyday';
UPDATE generated_card_images SET deck_style_id = 'nature-spirit' WHERE deck_style_id = 'wild-unknown';