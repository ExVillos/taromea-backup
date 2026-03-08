
-- Insert 12 zodiac sign spreads
INSERT INTO public.custom_spreads (spread_id, name, name_en, category_id, card_count, is_active, is_system, display_order, positions) VALUES
('zodiac_aries', '♈ Baran – Impuls i Kierunek', '♈ Aries – Impulse & Direction', 'zodiac', 4, true, true, 1,
 '[{"index":1,"title":"Co mnie teraz pcha do działania","description":"Energia, która napędza Twoje obecne działania"},{"index":2,"title":"Gdzie działam zbyt impulsywnie","description":"Obszar, w którym impulsywność może Ci szkodzić"},{"index":3,"title":"Gdzie potrzebna jest odwaga","description":"Miejsce, w którym warto podjąć ryzyko"},{"index":4,"title":"Najlepszy kierunek ruchu","description":"Optymalna ścieżka do podążania"}]'::jsonb),

('zodiac_taurus', '♉ Byk – Stabilność i Wartość', '♉ Taurus – Stability & Value', 'zodiac', 5, true, true, 2,
 '[{"index":1,"title":"Co daje mi poczucie stabilności","description":"Fundament Twojego bezpieczeństwa"},{"index":2,"title":"Do czego trzymam się zbyt mocno","description":"Przywiązanie, które Cię ogranicza"},{"index":3,"title":"Moja prawdziwa wartość w tej sytuacji","description":"To, co naprawdę jest warte uwagi"},{"index":4,"title":"Co warto wzmocnić","description":"Obszar do rozwoju i umocnienia"},{"index":5,"title":"Co można puścić bez straty","description":"To, z czego warto zrezygnować"}]'::jsonb),

('zodiac_gemini', '♊ Bliźnięta – Myśli i Wybory', '♊ Gemini – Thoughts & Choices', 'zodiac', 4, true, true, 3,
 '[{"index":1,"title":"Główna myśl, która mnie zajmuje","description":"Dominujący temat w Twoim umyśle"},{"index":2,"title":"Co mnie rozprasza","description":"Źródło chaosu i dekoncentracji"},{"index":3,"title":"Jaka informacja jest kluczowa","description":"Najważniejsza wskazówka do uwzględnienia"},{"index":4,"title":"Jaką decyzję warto podjąć","description":"Najlepsza decyzja w tej chwili"}]'::jsonb),

('zodiac_cancer', '♋ Rak – Bezpieczeństwo Emocjonalne', '♋ Cancer – Emotional Security', 'zodiac', 5, true, true, 4,
 '[{"index":1,"title":"Moje aktualne potrzeby emocjonalne","description":"To, czego teraz najbardziej potrzebujesz"},{"index":2,"title":"Co mnie rani lub osłabia","description":"Źródło emocjonalnego bólu"},{"index":3,"title":"Gdzie szukam bezpieczeństwa","description":"Twoje schronienie emocjonalne"},{"index":4,"title":"Jak mogę lepiej o siebie zadbać","description":"Sposób na samopielęgnację"},{"index":5,"title":"Co przyniesie ukojenie","description":"To, co przyniesie spokój i ulgę"}]'::jsonb),

('zodiac_leo', '♌ Lew – Ekspresja i Autentyczność', '♌ Leo – Expression & Authenticity', 'zodiac', 4, true, true, 5,
 '[{"index":1,"title":"Gdzie chcę być zauważony/a","description":"Obszar, w którym pragniesz uznania"},{"index":2,"title":"Co blokuje moją ekspresję","description":"Przeszkoda w wyrażaniu siebie"},{"index":3,"title":"Moja prawdziwa siła","description":"Twój autentyczny potencjał"},{"index":4,"title":"Jak świecić bez wypalenia","description":"Zrównoważony sposób na błyszczenie"}]'::jsonb),

('zodiac_virgo', '♍ Panna – Porządek i Sens', '♍ Virgo – Order & Purpose', 'zodiac', 5, true, true, 6,
 '[{"index":1,"title":"Co wymaga uporządkowania","description":"Obszar wymagający organizacji"},{"index":2,"title":"Gdzie jestem zbyt krytyczny/a","description":"Nadmierna krytyczność wobec siebie lub innych"},{"index":3,"title":"Co działa dobrze","description":"To, co już funkcjonuje prawidłowo"},{"index":4,"title":"Co warto poprawić","description":"Obszar do udoskonalenia"},{"index":5,"title":"Zdrowa strategia na teraz","description":"Praktyczny plan działania"}]'::jsonb),

('zodiac_libra', '♎ Waga – Równowaga Relacji', '♎ Libra – Relationship Balance', 'zodiac', 5, true, true, 7,
 '[{"index":1,"title":"Moja rola w relacji","description":"Twoja pozycja i wkład"},{"index":2,"title":"Rola drugiej strony","description":"Wkład i pozycja drugiej osoby"},{"index":3,"title":"Gdzie brakuje równowagi","description":"Punkt nierównowagi w relacji"},{"index":4,"title":"Co może ją przywrócić","description":"Klucz do harmonii"},{"index":5,"title":"Najuczciwsza decyzja","description":"Decyzja zgodna z prawdą i sprawiedliwością"}]'::jsonb),

('zodiac_scorpio', '♏ Skorpion – Prawda i Transformacja', '♏ Scorpio – Truth & Transformation', 'zodiac', 5, true, true, 8,
 '[{"index":1,"title":"Ukryta prawda sytuacji","description":"To, co kryje się pod powierzchnią"},{"index":2,"title":"Co próbuję kontrolować","description":"Obszar nadmiernej kontroli"},{"index":3,"title":"Co musi się zakończyć","description":"To, co wymaga zamknięcia"},{"index":4,"title":"Proces transformacji","description":"Jak przebiega Twoja przemiana"},{"index":5,"title":"Nowa forma po zmianie","description":"Kim staniesz się po transformacji"}]'::jsonb),

('zodiac_sagittarius', '♐ Strzelec – Sens i Kierunek', '♐ Sagittarius – Meaning & Direction', 'zodiac', 4, true, true, 9,
 '[{"index":1,"title":"Gdzie chcę zmierzać","description":"Twój cel i wizja przyszłości"},{"index":2,"title":"Co poszerza moje horyzonty","description":"Źródło rozwoju i inspiracji"},{"index":3,"title":"Co ogranicza mój rozwój","description":"Bariera na drodze do ekspansji"},{"index":4,"title":"Najlepsza droga naprzód","description":"Optymalna ścieżka rozwoju"}]'::jsonb),

('zodiac_capricorn', '♑ Koziorożec – Struktura i Odpowiedzialność', '♑ Capricorn – Structure & Responsibility', 'zodiac', 5, true, true, 10,
 '[{"index":1,"title":"Główny cel","description":"Twój najważniejszy cel"},{"index":2,"title":"Aktualna odpowiedzialność","description":"To, za co teraz odpowiadasz"},{"index":3,"title":"Co mnie obciąża","description":"Ciężar, który Cię przytłacza"},{"index":4,"title":"Co realnie buduje przyszłość","description":"Działania przynoszące trwałe efekty"},{"index":5,"title":"Stabilny rezultat","description":"Oczekiwany wynik Twoich starań"}]'::jsonb),

('zodiac_aquarius', '♒ Wodnik – Autentyczność i Zmiana', '♒ Aquarius – Authenticity & Change', 'zodiac', 4, true, true, 11,
 '[{"index":1,"title":"Gdzie potrzebuję wolności","description":"Obszar wymagający niezależności"},{"index":2,"title":"Co mnie ogranicza","description":"To, co Cię krępuje"},{"index":3,"title":"Jak mogę działać inaczej","description":"Nowe podejście do sytuacji"},{"index":4,"title":"Najbardziej autentyczny wybór","description":"Decyzja zgodna z Twoją prawdziwą naturą"}]'::jsonb),

('zodiac_pisces', '♓ Ryby – Intuicja i Granice', '♓ Pisces – Intuition & Boundaries', 'zodiac', 5, true, true, 12,
 '[{"index":1,"title":"Co podpowiada mi intuicja","description":"Głos Twojej wewnętrznej mądrości"},{"index":2,"title":"Gdzie tracę granice","description":"Obszar, w którym się zatracasz"},{"index":3,"title":"Co mnie energetycznie wzmacnia","description":"Źródło Twojej siły"},{"index":4,"title":"Co mnie osłabia","description":"To, co Cię wyczerpuje"},{"index":5,"title":"Jak zachować równowagę","description":"Klucz do wewnętrznej harmonii"}]'::jsonb);
