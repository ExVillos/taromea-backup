-- Przykładowi mentorzy do testowania

-- 1. Mentor 1 - Maria Kowalska (doświadczona tarocistka specjalizująca się w miłości)
INSERT INTO mentor_profiles (
  id, user_id, display_name, bio, short_description, 
  specializations, languages, is_active, is_verified, 
  rating_avg, rating_count, sessions_count
) VALUES (
  gen_random_uuid(),
  'ddd4bd18-5492-48d0-ba64-eb6789ecf7d6',
  'Maria Kowalska',
  'Jestem certyfikowaną tarocistką z 15-letnim doświadczeniem. Specjalizuję się w rozkładach miłosnych i duchowym rozwoju. Moje podejście łączy intuicję z głęboką wiedzą symboliczną kart. Każda sesja jest dostosowana do Twoich indywidualnych potrzeb i pytań.',
  'Doświadczona tarocistka, specjalistka od związków',
  ARRAY['love', 'spiritual-growth', 'self-discovery'],
  ARRAY['pl', 'en'],
  true,
  true,
  4.8,
  127,
  342
)
ON CONFLICT DO NOTHING;

-- 2. Mentor 2 - Jan Nowak (ekspert od kariery i finansów)
INSERT INTO mentor_profiles (
  id, user_id, display_name, bio, short_description, 
  specializations, languages, is_active, is_verified, 
  rating_avg, rating_count, sessions_count
) VALUES (
  gen_random_uuid(),
  'c12dc33c-1c57-427a-af71-eba49d5bb998',
  'Jan Nowak',
  'Od 10 lat pomagam ludziom odnaleźć odpowiedzi na trudne pytania życiowe poprzez tarot i medytację. Moją specjalnością są kwestie kariery i finansów. Wierzę, że karty mogą być narzędziem do głębszego zrozumienia naszej ścieżki zawodowej.',
  'Ekspert od tarota biznesowego i kariery',
  ARRAY['career', 'finances', 'decisions'],
  ARRAY['pl'],
  true,
  true,
  4.6,
  89,
  215
)
ON CONFLICT DO NOTHING;

-- 3. Mentor 3 - Anna Wiśniewska (psychologia jungowska)
INSERT INTO mentor_profiles (
  id, user_id, display_name, bio, short_description, 
  specializations, languages, is_active, is_verified, 
  rating_avg, rating_count, sessions_count
) VALUES (
  gen_random_uuid(),
  '77afccfc-50a7-4a85-aaca-891b8637a1ad',
  'Anna Wiśniewska',
  'Łączę tradycyjny tarot z psychologią jungowską. Pomagam w zrozumieniu podświadomych wzorców i transformacji osobistej. Moje sesje to głęboka praca nad sobą, wspierana przez mądrość kart.',
  'Tarot psychologiczny i transformacja',
  ARRAY['mental-health', 'self-discovery', 'spiritual-growth'],
  ARRAY['pl', 'en', 'de'],
  true,
  false,
  4.9,
  203,
  456
)
ON CONFLICT DO NOTHING;

-- 4. Dodanie usług dla mentorów
-- Usługi dla Marii
INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'chat', 'Konsultacja tekstowa', 'Rozkład tarota z pisemną interpretacją i możliwością zadawania pytań', 30, 79, 1, true
FROM mentor_profiles mp WHERE mp.display_name = 'Maria Kowalska'
ON CONFLICT DO NOTHING;

INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'video', 'Sesja wideo', 'Bezpośrednia rozmowa wideo z rozkładem tarota na żywo', 60, 149, 2, true
FROM mentor_profiles mp WHERE mp.display_name = 'Maria Kowalska'
ON CONFLICT DO NOTHING;

INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'tarot_reading', 'Kompleksowy rozkład', 'Pełny rozkład tarota z analizą wszystkich aspektów pytania', 90, 199, 3, true
FROM mentor_profiles mp WHERE mp.display_name = 'Maria Kowalska'
ON CONFLICT DO NOTHING;

-- Usługi dla Jana
INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'chat', 'Konsultacja kariery', 'Rozkład tarota skupiony na pytaniach zawodowych', 30, 89, 1, true
FROM mentor_profiles mp WHERE mp.display_name = 'Jan Nowak'
ON CONFLICT DO NOTHING;

INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'voice', 'Rozmowa telefoniczna', 'Konsultacja głosowa z interpretacją kart', 45, 119, 2, true
FROM mentor_profiles mp WHERE mp.display_name = 'Jan Nowak'
ON CONFLICT DO NOTHING;

-- Usługi dla Anny
INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'video', 'Sesja terapeutyczna', 'Głęboka praca z tarotem w nurcie jungowskim', 60, 179, 1, true
FROM mentor_profiles mp WHERE mp.display_name = 'Anna Wiśniewska'
ON CONFLICT DO NOTHING;

INSERT INTO mentor_services (mentor_id, service_type, name, description, duration_minutes, price_pln, display_order, is_active)
SELECT mp.id, 'tarot_reading', 'Analiza archetypowa', 'Rozkład z analizą archetypów i wzorców podświadomych', 90, 249, 2, true
FROM mentor_profiles mp WHERE mp.display_name = 'Anna Wiśniewska'
ON CONFLICT DO NOTHING;

-- 5. Dodanie dostępności dla mentorów (poniedziałek-piątek 9:00-17:00)
INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 1, '09:00', '17:00', true, true FROM mentor_profiles mp WHERE mp.is_active = true
ON CONFLICT DO NOTHING;

INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 2, '09:00', '17:00', true, true FROM mentor_profiles mp WHERE mp.is_active = true
ON CONFLICT DO NOTHING;

INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 3, '09:00', '17:00', true, true FROM mentor_profiles mp WHERE mp.is_active = true
ON CONFLICT DO NOTHING;

INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 4, '09:00', '17:00', true, true FROM mentor_profiles mp WHERE mp.is_active = true
ON CONFLICT DO NOTHING;

INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 5, '09:00', '17:00', true, true FROM mentor_profiles mp WHERE mp.is_active = true
ON CONFLICT DO NOTHING;

-- Dodatkowe godziny dla Marii (sobota)
INSERT INTO mentor_availability (mentor_id, day_of_week, start_time, end_time, is_recurring, is_available)
SELECT mp.id, 6, '10:00', '14:00', true, true FROM mentor_profiles mp WHERE mp.display_name = 'Maria Kowalska'
ON CONFLICT DO NOTHING;