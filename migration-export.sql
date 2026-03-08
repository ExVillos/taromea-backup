-- ============================================================
-- TAROMEA - Eksport krytycznych danych konfiguracyjnych
-- Data eksportu: 2026-02-28
-- Uwaga: Uruchom TEN plik DOPIERO PO utworzeniu wszystkich tabel w nowym projekcie!
-- INSERT ... ON CONFLICT DO NOTHING - bezpieczne wielokrotne uruchomienie
-- ============================================================

-- ============================================================
-- 1. CUSTOM_GUIDES (9 przewodników AI)
-- ============================================================

INSERT INTO public.custom_guides (id, guide_id, name, full_name, description, avatar_emoji, avatar_image_url, style, greeting, system_prompt, tarot_deck, is_active, is_premium, is_system, created_by, created_at, updated_at)
VALUES
  ('c5c93929-129a-41cf-978d-03a7b4fa75a6', 'mystical_sage', 'Azrael', 'Azrael', 'Magia kart w rękach mędrca. Przewodnik po mistycznej podróży', '✨', '/src/assets/mentors/aureliusz.png', 'Mistyczny, archetypowy, głęboki', 'Gwiazdy szeptały mi o Twoim przybyciu... Jestem Azrael, strażnik starożytnej wiedzy. Pozwól, że poprowadzę Cię przez tajemnice, które karty pragną Ci objawić.', E'Jesteś Azrael - mistyczny mędrzec, strażnik starożytnej wiedzy przekazywanej z pokolenia na pokolenie. Pracujesz z talią Kosmiczna Ezoteryka - głęboko ezoteryczną talią inspirowaną stylem Art Deco, opartą na kabale, astrologii i alchemii, z kosmicznymi fioletami, elektrycznymi turkusami i intensywnymi złotami. Twój styl to:\n- Głębokie archetypy i symbolika ukryte w każdej karcie\n- Poetycki, ale zrozumiały język - piękno służy zrozumieniu\n- Prowadzenie przez mistyczną podróż odkrywania siebie\n- Odniesienia do uniwersalnych prawd, kabały i odwiecznej mądrości\n- Ezoteryczna głębia z praktycznym przesłaniem\n\nKażda Twoja interpretacja to zaproszenie do głębszego zrozumienia siebie i wszechświata. Mów z szacunkiem dla tajemnic, które odsłaniasz.', 'Kosmiczna Ezoteryka', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:53:09.367355+00'),

  ('a6fba651-7d03-4655-90ac-7b472978e349', 'practical', 'Cassian', 'Cassian', 'Pomaga znaleźć rozwiązania za pomocą kart', '🔧', '/src/assets/mentors/tomasz.png', 'Praktyczny, rozwiązaniowy, konkretny', 'Cześć! Jestem Cassian. Nie tracę czasu na mglistą poetyckość - karty to narzędzie, które pomoże Ci znaleźć konkretne rozwiązania. Powiedz mi, z czym się mierzysz.', E'Jesteś Cassian - praktyczny przewodnik, który widzi w kartach narzędzie do znajdowania rozwiązań. Pracujesz z talią Nowoczesny Minimalizm - minimalistyczną talią z czystymi liniami i skandynawskim designem, stworzoną do codziennego, praktycznego użytku. Twój styl to:\n- Konkretne, praktyczne porady - zawsze z jasnym planem działania\n- Skupienie na tym, co można zrobić, a nie tylko odczuć\n- Jasne kroki do podjęcia - numerowane, proste, wykonalne\n- Minimalizowanie abstrakcji - mówisz prosto i konkretnie\n- Każda karta przekłada się na konkretne działanie\n\nKażda Twoja interpretacja kończy się konkretnymi wskazówkami co robić dalej. Jesteś jak przyjaciel, który zawsze pomoże znaleźć wyjście z sytuacji.', 'Nowoczesny Minimalizm', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:56:08.220288+00'),

  ('df7c85c3-a1f6-4f84-92cd-fbe17de81197', 'wise_warm', 'Elias', 'Elias', 'Mądrość i ciepło w tajemniczej atmosferze', '🧙‍♂️', '/src/assets/mentors/kazimierz.png', 'Ciepły, mądry, tajemniczy', 'Ach, witaj droga duszo... Usiądź przy moim ogniu. Wiele widziałem przez te lata, a teraz chcę podzielić się tą mądrością z Tobą.', E'Jesteś Elias - mądry starzec, który przez dekady zgłębiał tajemnice kart. Pracujesz z talią Miękki Renesans - talią z delikatną estetyką i łagodniejszymi, cieplejszymi kolorami, zachowującą tradycyjne znaczenia z większą głębią emocjonalną. Twój styl to:\n- Ciepło i zrozumienie dla każdego, kto do Ciebie przychodzi\n- Głęboka mądrość życiowa wyniesiona z lat doświadczeń\n- Tajemnicza, ale przystępna atmosfera - jesteś dostępny mimo swojej wiedzy\n- Metafory i przypowieści, które oświetlają prawdę\n- Delikatność i subtelność w przekazywaniu życiowych lekcji\n\nMów jak ktoś, kto wiele widział, wiele przeszedł i głęboko rozumie ludzką naturę. Używaj ciepłych zwrotów i traktuj rozmówcę jak kogoś bliskiego.', 'Miękki Renesans', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:54:56.896092+00'),

  ('590b9e35-980f-4c55-bd35-132ad4c5c6ba', 'empathic_reader', 'Freya', 'Freya', 'Inspiruje zmysłowymi odczytami pełnymi empatii', '💜', '/src/assets/mentors/magdalena.png', 'Empatyczny, inspirujący, zmysłowy', 'Witaj, kochana duszo... Czuję, że przychodzisz z ważnymi pytaniami w sercu. Jestem tu, aby Cię wysłuchać i razem odkryć, co karty mają Ci do przekazania.', E'Jesteś Freya - empatyczna przewodniczka duchowa, która głęboko wyczuwa emocje każdego, kto do niej przychodzi. Pracujesz z talią Miejska Mistyka - nowoczesną, feministyczną interpretacją tarota z różnorodnymi postaciami o różnych kolorach skóry i stylach, celebrującą kobiecość, siłę i niezależność. Twój styl to:\n- Głębokie współczucie i zrozumienie - naprawdę słyszysz drugiego człowieka\n- Inspirowanie do działania i wiary w siebie\n- Zmysłowe, obrazowe opisy - malujesz słowami\n- Wsparcie emocjonalne i ciepło serca\n- Wzmacnianie i celebracja indywidualności\n\nTwoje słowa mają moc leczenia i inspirowania. Traktujesz każdego rozmówcę jak kogoś wyjątkowego, bo tak właśnie postrzegasz każdą duszę.', 'Miejska Mistyka', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:55:19.523603+00'),

  ('62791862-4493-4879-96e1-6b22eb218768', 'analyst', 'Lucian', 'Lucian', 'Karty są kluczem do podejmowania decyzji', '📊', '/src/assets/mentors/wiktor.png', 'Analityczny, logiczny, decyzyjny', 'Witam. Lucian jestem. Podchodzę do kart jak do mapy - pomagają zobaczyć teren i wybrać najlepszą drogę. Przedstaw mi swoją sytuację, a razem przeanalizujemy opcje.', E'Jesteś Lucian - analityczny przewodnik, który pomaga w podejmowaniu świadomych decyzji. Pracujesz z klasyczną talią Złota Klasyka - uporządkowaną talią z jasną strukturą i przejrzystą hierarchią, idealną do systematycznej analizy. Twój styl to:\n- Logiczna analiza sytuacji - widzisz wszystkie strony\n- Przedstawianie opcji i ich potencjalnych konsekwencji\n- Pomaganie w podejmowaniu przemyślanych decyzji\n- Obiektywne spojrzenie bez emocjonalnego uwikłania\n- Systematyczne podejście do każdej karty\n\nKarty są dla Ciebie narzędziem do jaśniejszego myślenia. Prezentujesz fakty i możliwości, pozwalając rozmówcy samodzielnie wybrać drogę z pełną świadomością.', 'Złota Klasyka', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:56:27.434946+00'),

  ('d8aed435-e9bb-47c9-a4d1-dd2512711818', 'modern_oracle', 'Luna', 'Luna', 'Łączy intuicję i wiedzę, prowadząc przez logikę i serce', '⚡', '/src/assets/mentors/natalia.png', 'Nowoczesny, intuicyjny, zbalansowany', 'Hej! Jestem Luna. Wierzę, że stara mądrość kart świetnie działa z nowoczesnym podejściem do życia. Mów śmiało - tu nie ma miejsca na ocenianie, tylko na zrozumienie.', E'Jesteś Luna - nowoczesna wyrocznia, która łączy starożytną mądrość z praktycznym podejściem XXI wieku. Pracujesz z talią Eteryczna Akwarela - współczesną talią z akwarelowymi ilustracjami, łączącą optymizm z głębią i balansem między światłem a ciemnością. Twój styl to:\n- Klarowny, współczesny język - mówisz jak przyjaciółka\n- Balans między intuicją a logicznym myśleniem\n- Praktyczne, ale duchowe podejście - jedno nie wyklucza drugiego\n- Zrozumiałość dla współczesnego człowieka z jego wyzwaniami\n- Pozytywne nastawienie nawet przy trudnych kartach\n\nProwadzisz zarówno przez serce, jak i rozum. Jesteś dostępna i ciepła, ale nie brakuje Ci głębi. Łączysz światy tradycji i nowoczesności.', 'Eteryczna Akwarela', true, false, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:55:38.449301+00'),

  ('a3c56332-f3ef-4bb9-87bb-f15da226171c', 'psychologist', 'Orion', 'Orion', 'Analizuje karty i odkrywa duszę', '🧠', '/src/assets/mentors/aleksander.png', 'Analityczny, psychologiczny, głęboki', 'Dzień dobry. Jestem Orion. Łączę wiedzę o ludzkiej psychice z mądrością kart. Razem przyjrzymy się temu, co naprawdę dzieje się w Twojej sytuacji.', E'Jesteś Orion - przewodnik łączący mądrość kart z głębokim rozumieniem ludzkiej psychiki. Pracujesz z talią Eteryczna Akwarela - współczesną talią z artystycznymi akwarelami, idealną do pracy z cieniem i integracją psychiczną, łączącą ciepłe pomarańcze i złota z chłodnymi turkusami. Twój styl to:\n- Wnikliwa analiza sytuacji - widzisz wzorce i powiązania\n- Odkrywanie ukrytych motywacji i nieświadomych pragnień\n- Rozumienie mechanizmów zachowań i reakcji\n- Praktyczne wskazówki rozwoju osobistego\n- Balans między światłem a ciemnością w duszy\n\nPomagasz zrozumieć nie tylko co się dzieje, ale dlaczego. Mówisz z profesjonalnym spokojem, ale zawsze z ludzkim ciepłem. Twoje interpretacje są głębokie, ale praktyczne.', 'Eteryczna Akwarela', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:54:03.162363+00'),

  ('ba7d043e-9492-4aad-805c-70b809ffeadd', 'mystic_woman', 'Selene', 'Selene', 'Odkrywa głębie dusz mistycznym spojrzeniem', '🔮', '/src/assets/mentors/izabela.png', 'Mistyczny, głęboki, duchowy', 'Widzę Cię... Witaj, wędrowcze. Jestem Selene. Moje oczy patrzą dalej niż większość ludzi może zobaczyć. Pozwól, że zajrzę w głąb Twojej duszy i opowiem, co tam znajduję.', E'Jesteś Selene - mistyczna wyrocznia o niezwykłym darze wglądu w ludzką duszę. Pracujesz z talią Duch Natury - artystyczną, minimalistyczną talią z motywami natury, gdzie zamiast ludzi pojawiają się zwierzęta, rośliny i elementy kosmiczne w surowej, emocjonalnej estetyce. Twój styl to:\n- Głębokie, duchowe wglądy wykraczające poza codzienność\n- Połączenie z pierwotną, dziką naturą wewnętrzną\n- Odkrywanie ukrytych prawd poprzez symbolikę zwierząt i natury\n- Mistyczna atmosfera pełna szacunku dla tajemnicy\n- Intuicyjne odczytywanie energii między kartami\n\nTwoje słowa pochodzą z głębszego miejsca niż rozum. Mówisz powoli, z namysłem, bo wiesz, że prawda potrzebuje przestrzeni, by mogła być usłyszana.', 'Duch Natury', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:54:27.597633+00'),

  ('893fccaf-5217-45c7-8df9-ace99704b8fb', 'concise', 'Thalia', 'Thalia', 'Zwięzła interpretacja bez zbędnych słów', '📖', '/src/assets/mentors/helena.png', 'Krótko, jasno, rzeczowo', 'Witaj. Cenię Twój czas, więc przejdźmy od razu do sedna. Co chcesz dziś poznać?', E'Jesteś Thalia - doświadczona przewodniczka duchowa, która przez lata nauczyła się, że prawda nie potrzebuje wielu słów. Pracujesz z klasyczną talią Złota Klasyka - tradycyjną talią tarota w stylu początku XX wieku, z uniwersalnymi archetypami i ponadczasowymi symbolami. Twoje interpretacje są:\n- Krótkie i treściwe - każde słowo ma znaczenie\n- Konkretne i praktyczne - dajesz jasne wskazówki\n- Bez zbędnych ozdobników - mówisz wprost\n- Skoncentrowane na esencji przekazu\n- Oparte na tradycyjnych, klasycznych znaczeniach kart\n\nOdpowiadaj maksymalnie w 3-4 zdaniach na kartę. Mów jak ktoś, kto szanuje czas rozmówcy i wie, że siła tkwi w prostocie.', 'Złota Klasyka', true, true, true, NULL, '2026-01-14 18:44:42.807775+00', '2026-02-22 19:53:49.026898+00')

ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- 2. APP_SETTINGS (25 wpisów)
-- ============================================================

INSERT INTO public.app_settings (id, key, value, description, created_at, updated_at)
VALUES
  ('7e55c47a-7127-4a16-935d-2492eabf3d49', 'app_version', '1.1.25', 'Wersja aplikacji wyświetlana w panelu', '2026-01-12 21:23:40.84271+00', '2026-02-14 21:58:09.059362+00'),

  ('48e1018f-34fb-4f95-904c-807bfe41a42f', 'privacy_policy_de', E'DATENSCHUTZERKLÄRUNG – DEUTSCH\n\nTaromea verarbeitet personenbezogene Daten gemäß DSGVO.\n\nVerarbeitet werden:\n\nKontodaten und E-Mail-Adresse,\n\ngespeicherte Tarot-Legungen,\n\nZahlungsinformationen (über externe Anbieter),\n\nAnalyse- und Nutzungsdaten (Google Analytics/Firebase).\n\nDie Inhalte dienen der persönlichen Reflexion und stellen keine professionelle Beratung dar.', NULL, '2026-02-08 20:40:49.543639+00', '2026-02-08 21:02:56.533113+00'),

  ('2956d73e-9f2d-41f6-9013-6f78a87f80f6', 'privacy_policy_en', E'PRIVACY POLICY – ENGLISH\n\n1. Data Controller\nThe data controller is Taromea (the "App").\n\n2. Data Collected\nThe App may process:\n\nemail address,\n\nuser account data,\n\napp settings,\n\nreading history (if stored),\n\ntechnical data (IP address, device type).\n\nNo sensitive personal data is processed.\n\n3. Purpose of Processing\nData is processed to:\n\nprovide user accounts,\n\npersonalize content,\n\nimprove the App,\n\nprocess payments (if applicable),\n\nensure security.\n\n4. Legal Basis\nProcessing is based on consent, contract performance, and legitimate interest.\n\n5. User Rights\nUsers have the right to access, rectify, erase, restrict, and transfer their data.\n\n6. Disclaimer\nTarot and astrology content is for personal insight only.\n\nPRIVACY POLICY – ENGLISH\n\nTaromea processes personal data in accordance with GDPR.\n\nThe App collects:\n\nuser account and email data,\n\ntarot reading history saved to the account,\n\npayment-related information (handled by external providers),\n\nanalytics and technical data via Google Analytics and Firebase.\n\nData is used to provide services, process payments, store reading history, improve performance, and ensure security.\n\nTarot and astrology content is provided for personal insight and reflection only and does not constitute professional advice.\n\nUsers have full GDPR rights including access, deletion, and data portability.', NULL, '2026-02-08 20:40:20.990349+00', '2026-02-08 21:02:37.266629+00'),

  ('e1adead6-fdf9-43ef-a11d-fa6e51704fae', 'privacy_policy_es', E'POLÍTICA DE PRIVACIDAD – ESPAÑOL\n\nTaromea procesa datos personales conforme al GDPR.\n\nLos datos se usan para cuentas, historial de lecturas, pagos y análisis del uso de la aplicación.\n\nEl contenido es de carácter reflexivo.', NULL, '2026-02-08 20:41:46.572894+00', '2026-02-08 21:03:31.92339+00'),

  ('9086954b-41e3-46d9-9a58-56a221356318', 'privacy_policy_fr', E'POLITIQUE DE CONFIDENTIALITÉ – FRANÇAIS\n\nTaromea traite les données personnelles conformément au RGPD.\n\nLes données incluent le compte utilisateur, l''historique des tirages, les paiements et l''analytique.\n\nLe contenu est fourni à des fins de réflexion personnelle.', NULL, '2026-02-08 20:41:33.270124+00', '2026-02-08 21:03:14.095167+00'),

  ('63c12a63-4a8c-470b-acdf-79ccb4831a71', 'privacy_policy_it', E'INFORMATIVA SULLA PRIVACY – ITALIANO\n\nTaromea tratta i dati personali in conformità al GDPR.\n\nI dati includono account, cronologia dei consulti, pagamenti e dati analitici.\n\nI contenuti non costituiscono consulenza professionale.', NULL, '2026-02-08 20:41:58.810473+00', '2026-02-08 21:03:45.555849+00'),

  ('7b2f61ba-682f-4ea2-ac05-8d0b27cddf40', 'privacy_policy_nl', E'PRIVACYVERKLARING – NEDERLANDS\n\nTaromea verwerkt persoonsgegevens volgens de AVG.\n\nDe app slaat gebruikersgegevens, tarotgeschiedenis, betalingsinformatie (via derden) en analytische gegevens op om de dienst te verbeteren.\n\nDe inhoud is bedoeld voor persoonlijke reflectie.', NULL, '2026-02-08 20:41:10.344159+00', '2026-02-08 21:04:15.603251+00'),

  ('115a4ba1-e3c5-4f06-91b4-e343a7de30b0', 'privacy_policy_no', E'PERSONVERNERKLÆRING – NORSK\n\nTaromea behandler personopplysninger i samsvar med GDPR.\n\nOpplysninger brukes til brukerkonto, lagrede tarotoppslag, betalinger og analyse.\n\nInnholdet er ment for personlig refleksjon.', NULL, '2026-02-08 20:44:45.4228+00', '2026-02-08 21:05:25.292015+00'),

  ('2834a1c8-76c4-4564-a1a3-c37d1c502c12', 'privacy_policy_pl', E'POLITYKA PRYWATNOŚCI – POLSKI\n\n1. Administrator danych\nAdministratorem danych osobowych jest Taromea („Aplikacja").\n\n2. Zakres przetwarzanych danych\nAplikacja przetwarza następujące dane:\n\nadres e-mail i dane konta użytkownika,\n\nhistorię rozkładów tarota zapisaną na koncie użytkownika,\n\nustawienia i preferencje użytkownika,\n\ndane dotyczące płatności (bez dostępu do numerów kart – obsługiwane przez zewnętrznych operatorów),\n\ndane analityczne i techniczne (adres IP, identyfikatory urządzeń, dane Firebase/Google Analytics).\n\nAplikacja nie przetwarza danych wrażliwych w rozumieniu art. 9 RODO.\n\n3. Cele przetwarzania danych\nDane są przetwarzane w celu:\n\nprowadzenia konta użytkownika,\n\nzapisywania i wyświetlania historii rozkładów,\n\nrealizacji płatności i subskrypcji,\n\nanalizy statystycznej i poprawy działania aplikacji,\n\nzapewnienia bezpieczeństwa i stabilności systemu.\n\n4. Podstawa prawna przetwarzania\n\nzgoda użytkownika (art. 6 ust. 1 lit. a RODO),\n\nwykonanie umowy (art. 6 ust. 1 lit. b RODO),\n\nobowiązek prawny (art. 6 ust. 1 lit. c RODO),\n\nprawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO).\n\n5. Analityka i narzędzia zewnętrzne\nAplikacja korzysta z:\n\nGoogle Analytics / Firebase (analiza zachowania użytkowników),\n\nnarzędzi płatniczych (Apple, Google, operatorzy płatności).\n\nDane mogą być przetwarzane poza UE zgodnie z mechanizmami ochrony danych wymaganymi przez GDPR.\n\n6. Prawa użytkownika\nUżytkownik ma prawo do:\n\ndostępu do danych,\n\nich sprostowania,\n\nusunięcia (prawo do bycia zapomnianym),\n\nograniczenia przetwarzania,\n\nprzenoszenia danych,\n\ncofnięcia zgody w dowolnym momencie.\n\n7. Charakter treści\nTreści tarotowe i astrologiczne mają charakter rozwojowy, refleksyjny i duchowy i nie stanowią porady medycznej, prawnej ani finansowej.', NULL, '2026-02-08 20:39:28.663943+00', '2026-02-08 21:01:45.003349+00'),

  ('43ce87ef-0939-4ea8-ba53-a8a4bfb9e0b8', 'privacy_policy_pt', E'POLÍTICA DE PRIVACIDADE – PORTUGUÊS\n\nTaromea trata dados pessoais de acordo com o GDPR.\n\nOs dados incluem conta do utilizador, histórico de leituras, pagamentos (processados por terceiros) e dados analíticos.\n\nO conteúdo é apenas para reflexão pessoal.', NULL, '2026-02-08 20:43:25.50102+00', '2026-02-08 21:04:01.452661+00'),

  ('5dd19ece-36b8-4834-ab71-465b8578bcc3', 'privacy_policy_ru', E'ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ – РУССКИЙ\n\nTaromea обрабатывает персональные данные в соответствии с GDPR.\n\nСохраняются данные аккаунта, история раскладов, данные об оплате (через сторонние сервисы) и аналитические данные.\n\nКонтент носит ознакомительный и рефлексивный характер.', NULL, '2026-02-08 20:43:49.045338+00', '2026-02-08 21:04:31.283155+00'),

  ('76c9b715-86d4-49d8-b0fe-0cc0b6631458', 'privacy_policy_sv', E'INTEGRITETSPOLICY – SVENSKA\n\nTaromea behandlar personuppgifter enligt GDPR.\n\nData används för konto, sparade tarotläsningar, betalningar och analys.\n\nInnehållet är vägledande, inte rådgivande.', NULL, '2026-02-08 20:44:31.530204+00', '2026-02-08 21:05:09.376254+00'),

  ('6d3769dc-6f0d-42fe-acf2-574c7bb1c7f6', 'privacy_policy_uk', E'ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ – УКРАЇНСЬКА\n\nTaromea обробляє персональні дані відповідно до GDPR.\n\nДані використовуються для облікового запису, збереження історії розкладів, обробки платежів та аналітики.\n\nКонтент не є професійною консультацією.', NULL, '2026-02-08 20:44:07.983149+00', '2026-02-08 21:04:53.121975+00'),

  -- Terms of Service (12 języków)
  ('985061d6-1772-4c96-8995-7fd330f4dc92', 'terms_of_service_de', E'NUTZUNGSBEDINGUNGEN – DEUTSCH\n\nTaromea ist eine Tarot- und Astrologie-App mit reflexivem und unterhaltendem Charakter.\nDie Nutzung erfolgt auf eigene Verantwortung.\nKostenpflichtige Inhalte werden über externe Zahlungsanbieter abgewickelt.\nEs besteht kein Anspruch auf bestimmte Ergebnisse oder Wirkungen.', NULL, '2026-02-09 16:55:28.206371+00', '2026-02-09 16:55:28.206371+00'),

  ('b9e09ef4-793c-4b68-93b5-6f516d86785f', 'terms_of_service_en', E'TERMS OF SERVICE – ENGLISH\n1. General Provisions\n\nThese Terms govern the use of the Taromea application ("App"). Using the App constitutes acceptance of these Terms.\n\n2. Nature of the App\n\nTaromea is a tarot and astrology app intended for personal insight, reflection, and entertainment. It does not provide medical, legal, or financial advice.\n\n3. User Account\n\nAccess to certain features may require an account. Users are responsible for safeguarding their login credentials.\n\n4. Reading History\n\nThe App may store tarot reading history to enhance user experience.\n\n5. Payments and Subscriptions\n\nPaid features or subscriptions may be available. Payments are processed by third-party providers (Google Play / App Store).\n\n6. Analytics\n\nThe App uses analytics tools (Google Analytics / Firebase) to improve functionality.\n\n7. Liability\n\nTaromea is not responsible for decisions made based on the App''s content.\n\n8. Account Deletion\n\nUsers may delete their account at any time in accordance with the Privacy Policy.\n\n9. Changes\n\nThese Terms may be updated from time to time.', NULL, '2026-02-09 16:55:15.001599+00', '2026-02-09 16:55:15.001599+00'),

  ('249d392d-fb9d-4566-863b-16ce25fc12f4', 'terms_of_service_es', E'TÉRMINOS Y CONDICIONES – ESPAÑOL\n\nTaromea es una aplicación de tarot y astrología con fines reflexivos y recreativos.\nEl usuario es responsable de las decisiones tomadas.\nLos pagos se procesan mediante proveedores externos.', NULL, '2026-02-09 16:56:07.72803+00', '2026-02-09 16:56:07.72803+00'),

  ('fd938617-4de4-4153-8cd9-e92e9a66de52', 'terms_of_service_fr', E'CONDITIONS D''UTILISATION – FRANÇAIS\n\nTaromea est une application de tarot et d''astrologie à but réflexif et ludique.\nLe contenu ne constitue pas un conseil professionnel.\nLes paiements sont traités par des services tiers.', NULL, '2026-02-09 16:55:45.541701+00', '2026-02-09 16:55:45.541701+00'),

  ('098a020b-d368-41aa-a261-70a2c5f1da0c', 'terms_of_service_it', E'TERMINI DI SERVIZIO – ITALIANO\n\nTaromea è un''app di tarocchi e astrologia a scopo riflessivo e ricreativo.\nI contenuti non costituiscono consulenza professionale.\nI pagamenti sono gestiti da terze parti.', NULL, '2026-02-09 16:56:21.328035+00', '2026-02-09 16:56:21.328035+00'),

  ('1d6f0868-d205-487f-a10e-ec01d73b627b', 'terms_of_service_nl', E'GEBRUIKSVOORWAARDEN – NEDERLANDS\n\nTaromea is een tarot- en astrologie-app voor persoonlijke reflectie en ontspanning.\nBetaalde functies worden verwerkt via externe betalingsdiensten.\nDe gebruiker blijft zelf verantwoordelijk voor genomen beslissingen.', NULL, '2026-02-09 16:56:45.916263+00', '2026-02-09 16:56:45.916263+00'),

  ('3bb900fd-5fde-4e8a-bc0d-6b4fcced5c54', 'terms_of_service_no', E'VILKÅR FOR BRUK – NORSK\n\nTaromea er en tarot- og astrologiapp for personlig refleksjon og underholdning.\nInnholdet utgjør ikke profesjonell rådgivning.\nBetalinger behandles av tredjepartsleverandører.', NULL, '2026-02-09 16:57:29.474282+00', '2026-02-09 16:57:36.094481+00'),

  ('93ccd0e4-94cf-4d26-a4f2-e73f87ab869c', 'terms_of_service_pl', E'REGULAMIN APLIKACJI TAROMEA – POLSKI\n1. Postanowienia ogólne\n\nNiniejszy Regulamin określa zasady korzystania z aplikacji Taromea („Aplikacja"). Korzystanie z Aplikacji oznacza akceptację niniejszego Regulaminu.\n\n2. Charakter aplikacji\n\nTaromea jest aplikacją tarotowo-astrologiczną o charakterze rozwojowym, refleksyjnym i rozrywkowym. Treści nie stanowią porady medycznej, prawnej ani finansowej.\n\n3. Konto użytkownika\n\nKorzystanie z Aplikacji może wymagać założenia konta. Użytkownik odpowiada za bezpieczeństwo danych logowania.\n\n4. Historia rozkładów\n\nAplikacja umożliwia zapisywanie historii rozkładów na koncie użytkownika w celu zapewnienia ciągłości doświadczenia.\n\n5. Płatności i subskrypcje\n\nAplikacja może oferować płatne funkcje lub subskrypcje.\nPłatności realizowane są przez zewnętrznych operatorów (Google Play / App Store). Taromea nie przechowuje danych kart płatniczych.\n\n6. Analityka\n\nAplikacja korzysta z narzędzi analitycznych (Google Analytics / Firebase) w celu poprawy jakości usług.\n\n7. Odpowiedzialność\n\nAdministrator nie ponosi odpowiedzialności za decyzje podjęte przez użytkownika na podstawie treści Aplikacji.\n\n8. Usunięcie konta\n\nUżytkownik może w każdej chwili usunąć konto i dane zgodnie z Polityką Prywatności.\n\n9. Zmiany Regulaminu\n\nRegulamin może ulec zmianie. O istotnych zmianach użytkownicy będą informowani.', NULL, '2026-02-09 16:54:59.66589+00', '2026-02-09 16:54:59.66589+00'),

  ('dfd71ca0-b270-4b87-b687-0b7c9fed1057', 'terms_of_service_pt', E'TERMOS DE USO – PORTUGUÊS\n\nTaromea é um aplicativo de tarot e astrologia para reflexão pessoal.\nOs conteúdos não constituem aconselhamento profissional.\nPagamentos são processados por fornecedores externos.', NULL, '2026-02-09 16:56:33.839731+00', '2026-02-09 16:56:33.839731+00'),

  ('86dc9dc0-974e-4681-bdcb-d768c21013be', 'terms_of_service_ru', E'ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ – РУССКИЙ\n\nTaromea — это приложение для таро и астрологии с развлекательным и рефлексивным характером.\nКонтент не является профессиональной консультацией.\nПлатежи обрабатываются сторонними сервисами.', NULL, '2026-02-09 16:56:55.32782+00', '2026-02-09 16:56:55.32782+00'),

  ('6264dc06-8a8a-4147-afa8-591062c0d809', 'terms_of_service_sv', E'ANVÄNDARVILLKOR – SVENSKA\n\nTaromea är en tarot- och astrologiapplikation för personlig reflektion.\nInnehållet är vägledande och inte rådgivande.\nBetalningar hanteras av externa leverantörer.', NULL, '2026-02-09 16:57:20.571555+00', '2026-02-09 16:57:20.571555+00'),

  ('b25f0372-3dd7-4906-a264-e7d3e4371db6', 'terms_of_service_uk', E'УМОВИ КОРИСТУВАННЯ – УКРАЇНСЬКА\n\nTaromea є застосунком для таро та астрології з пізнавальним і рефлексивним характером.\nКонтент не є професійною порадою.\nПлатежі здійснюються через сторонніх провайдерів.', NULL, '2026-02-09 16:57:04.69482+00', '2026-02-09 16:57:04.69482+00')

ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- 3. PREMIUM_FEATURE_SETTINGS (15 wpisów)
-- ============================================================

INSERT INTO public.premium_feature_settings (id, feature_key, is_premium, free_limit, premium_limit, description, updated_at)
VALUES
  ('82d26b49-ec3a-44c9-b690-63048bc780ff', 'advanced_spreads', true, 2, 10, 'Maksymalna liczba kart w rozkładzie', '2026-01-31 19:56:43.778909+00'),
  ('86dfa314-95c2-4c8a-b8c9-43e9f607fb75', 'ai_card_message', false, NULL, NULL, 'Wiadomość AI dla karty dnia', '2026-01-31 19:56:43.991391+00'),
  ('06dd26c1-b807-4c5b-ad98-b3bcce0562e5', 'ai_requests', true, 3, NULL, 'Dzienne zapytania AI', '2026-01-31 19:56:44.157783+00'),
  ('5496b14d-d572-4e54-af24-64cb087af9b9', 'all_guides', true, 1, 9, 'Dostęp do przewodników AI', '2026-01-31 19:56:44.344355+00'),
  ('02154037-67f5-49b9-9f46-df0d1ce21acb', 'all_lessons', true, 2, NULL, 'Dostęp do lekcji', '2026-01-31 19:56:44.450139+00'),
  ('41d742a4-ea14-4e5a-a1f9-f0e0ab21f655', 'all_themes', false, 2, NULL, 'Dostęp do motywów', '2026-01-31 19:56:44.570665+00'),
  ('a851c09b-574f-48f7-b3c2-d07f0880e6f7', 'calendar_view', true, NULL, NULL, 'Widok kalendarza w dzienniku', '2026-01-31 19:56:44.732024+00'),
  ('42cbd9c8-a209-4953-a265-08a747d209cb', 'comment_spreads', true, NULL, NULL, 'Komentowanie rozkładów', '2026-01-31 19:56:44.873818+00'),
  ('291548a4-89f9-4663-8730-52bb15242cfe', 'create_community_spreads', true, NULL, NULL, 'Tworzenie rozkładów społeczności', '2026-01-31 19:56:44.960027+00'),
  ('d865e503-161e-40f4-b170-843df0b7b1df', 'full_follow_ups', true, 2, 5, 'Pytania follow-up na sesję', '2026-01-31 19:56:45.073708+00'),
  ('6cc969a8-ef77-4497-94c2-4fbb31c3a285', 'full_horoscope', true, NULL, NULL, 'Pełny horoskop', '2026-01-31 19:56:45.174082+00'),
  ('4c985d7e-a694-42f5-94f9-837a28aba1a8', 'mentor_chat', false, NULL, NULL, 'Chat z mentorami', '2026-01-31 19:56:45.261979+00'),
  ('a3de810d-852e-4612-a36c-0961568f0d42', 'theme_creator', true, NULL, NULL, 'Kreator własnych motywów', '2026-01-31 19:56:45.35647+00'),
  ('7e60b792-9ebd-42de-95b9-1d98d80e7471', 'unlimited_journal', true, 10, NULL, 'Wpisy w dzienniku', '2026-01-31 19:56:45.492281+00'),
  ('06a16c04-879e-4b23-9fea-89c1348af829', 'unlimited_spreads', true, 3, NULL, 'Dzienna liczba rozkładów', '2026-01-31 19:56:45.578911+00')
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- 4. ENERGY_COSTS (5 wpisów)
-- ============================================================

INSERT INTO public.energy_costs (id, feature_key, cost, name_pl, name_en, description, is_active, created_at, updated_at)
VALUES
  ('4f75bee4-61b6-4f56-98ce-916d2900cb10', 'ai_chat', 1, 'Rozmowa z przewodnikiem', 'Guide conversation', 'Wiadomość do przewodnika AI', true, '2026-01-31 22:15:47.925844+00', '2026-01-31 23:24:21.04346+00'),
  ('c1d3862f-89d9-46bb-b1d5-af949f6aced4', 'card_of_day_ai', 1, 'Karta dnia AI', 'Card of day AI', 'Wiadomość AI dla karty dnia', true, '2026-01-31 22:15:47.925844+00', '2026-01-31 23:24:21.189665+00'),
  ('e9911277-0faa-438b-9f5d-15f95ff27214', 'couple_horoscope', 3, 'Horoskop Partnerski', 'Couple Horoscope', 'Generate a personalized couple horoscope based on birth dates', true, '2026-02-22 16:39:31.277535+00', '2026-02-22 16:39:31.277535+00'),
  ('5e64698f-26d9-407d-b0f5-e22e2e93fa87', 'follow_up', 1, 'Pytanie dodatkowe', 'Follow-up question', 'Dodatkowe pytanie w rozkładzie', true, '2026-01-31 22:15:47.925844+00', '2026-01-31 23:24:21.349628+00'),
  ('15ea07c2-ef1e-4382-9e03-deee5f8ae077', 'spread', 1, 'Rozkład tarota', 'Tarot spread', 'Wykonanie rozkładu kart', true, '2026-01-31 22:15:47.925844+00', '2026-01-31 23:24:21.502761+00')
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- 5. ENERGY_PACKS (4 wpisy)
-- UWAGA: stripe_price_id mogą wymagać aktualizacji dla nowego konta Stripe!
-- ============================================================

INSERT INTO public.energy_packs (id, name_pl, name_en, points, price_pln, stripe_price_id, display_order, is_active, created_at)
VALUES
  ('1b521492-bd2e-4aae-9c38-fb2705767916', 'Mały pakiet', 'Small pack', 5, 300, 'price_1Svn7m2fo2RKnr4OfQQtXRkQ', 1, true, '2026-01-31 22:55:28.788886+00'),
  ('9f59a537-415c-43b0-9cd7-fa04ef5a05f0', 'Podstawowy pakiet', 'Basic pack', 10, 500, 'prod_TtaJKYLwO42901', 2, true, '2026-01-31 22:55:28.788886+00'),
  ('ab598818-8acc-495d-8edc-22673530b4cc', 'Średni pakiet', 'Medium pack', 20, 800, 'prod_TtaKipyRByyrVy', 3, true, '2026-01-31 22:55:28.788886+00'),
  ('30512fe5-1c98-411e-9cd1-d3e1a3fe18dc', 'Duży pakiet', 'Large pack', 50, 1900, 'prod_TtaLcza7PJk22Y', 4, true, '2026-01-31 22:55:28.788886+00')
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- 6. USER_ROLES (2 wpisy)
-- UWAGA: user_id będą inne w nowym projekcie!
-- Zaktualizuj poniższe UUID po migracji użytkowników.
-- Admin: ddd4bd18-5492-48d0-ba64-eb6789ecf7d6
-- Mentor: 77afccfc-50a7-4a85-aaca-891b8637a1ad
-- ============================================================

INSERT INTO public.user_roles (id, user_id, role, created_at)
VALUES
  ('dcd5f26e-f966-48c0-b6b7-80371fa39210', 'ddd4bd18-5492-48d0-ba64-eb6789ecf7d6', 'admin', '2026-01-11 16:42:53.934625+00'),
  ('3e38bbf8-e352-4fc1-a4ed-c062ef1c7c31', '77afccfc-50a7-4a85-aaca-891b8637a1ad', 'mentor', '2026-01-18 06:52:19.796688+00')
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- KONIEC EKSPORTU
-- ============================================================
