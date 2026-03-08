import { Language } from '@/contexts/LanguageContext';

// New spread name translations for database spreads
export const newSpreadNameTranslations: Record<string, Record<Language, string>> = {
  // EDUKACJA
  'proces_nauki': { pl: 'Proces Nauki', en: 'Learning Process', de: 'Lernprozess', nl: 'Leerproces', ru: 'Процесс Обучения', uk: 'Процес Навчання', pt: 'Processo de Aprendizagem', it: 'Processo di Apprendimento', es: 'Proceso de Aprendizaje', fr: 'Processus d\'Apprentissage', sv: 'Lärandeprocess', no: 'Læringsprosess' },
  'egzamin_pod_lupa': { pl: 'Egzamin pod Lupą', en: 'Exam Under Scrutiny', de: 'Prüfung unter der Lupe', nl: 'Examen onder de Loep', ru: 'Экзамен под Лупой', uk: 'Іспит під Лупою', pt: 'Exame Sob Escrutínio', it: 'Esame Sotto la Lente', es: 'Examen Bajo Lupa', fr: 'Examen à la Loupe', sv: 'Examen Under Lupp', no: 'Eksamen Under Lupen' },
  'wybor_kierunku': { pl: 'Wybór Kierunku', en: 'Choosing a Direction', de: 'Richtungswahl', nl: 'Richtingkeuze', ru: 'Выбор Направления', uk: 'Вибір Напрямку', pt: 'Escolha de Direção', it: 'Scelta della Direzione', es: 'Elección de Dirección', fr: 'Choix de Direction', sv: 'Val av Riktning', no: 'Valg av Retning' },
  'motywacja_do_nauki': { pl: 'Motywacja do Nauki', en: 'Motivation to Learn', de: 'Lernmotivation', nl: 'Motivatie om te Leren', ru: 'Мотивация к Учёбе', uk: 'Мотивація до Навчання', pt: 'Motivação para Aprender', it: 'Motivazione allo Studio', es: 'Motivación para Aprender', fr: 'Motivation à Apprendre', sv: 'Motivation att Lära', no: 'Motivasjon til å Lære' },
  'nauczyciel_i_uczen': { pl: 'Nauczyciel i Uczeń', en: 'Teacher and Student', de: 'Lehrer und Schüler', nl: 'Leraar en Leerling', ru: 'Учитель и Ученик', uk: 'Вчитель і Учень', pt: 'Professor e Aluno', it: 'Insegnante e Studente', es: 'Maestro y Alumno', fr: 'Enseignant et Élève', sv: 'Lärare och Elev', no: 'Lærer og Elev' },
  'tempo_i_presja': { pl: 'Tempo i Presja', en: 'Pace and Pressure', de: 'Tempo und Druck', nl: 'Tempo en Druk', ru: 'Темп и Давление', uk: 'Темп і Тиск', pt: 'Ritmo e Pressão', it: 'Ritmo e Pressione', es: 'Ritmo y Presión', fr: 'Rythme et Pression', sv: 'Tempo och Press', no: 'Tempo og Press' },
  'rozwoj_kompetencji': { pl: 'Rozwój Kompetencji', en: 'Competency Development', de: 'Kompetenzentwicklung', nl: 'Competentieontwikkeling', ru: 'Развитие Компетенций', uk: 'Розвиток Компетенцій', pt: 'Desenvolvimento de Competências', it: 'Sviluppo delle Competenze', es: 'Desarrollo de Competencias', fr: 'Développement des Compétences', sv: 'Kompetensutveckling', no: 'Kompetanseutvikling' },
  'edukacja_a_przyszlosc': { pl: 'Edukacja a Przyszłość', en: 'Education and the Future', de: 'Bildung und Zukunft', nl: 'Onderwijs en Toekomst', ru: 'Образование и Будущее', uk: 'Освіта і Майбутнє', pt: 'Educação e Futuro', it: 'Istruzione e Futuro', es: 'Educación y Futuro', fr: 'Éducation et Avenir', sv: 'Utbildning och Framtid', no: 'Utdanning og Fremtid' },

  // KARMICZNE
  'slad_poprzedniego_zycia': { pl: 'Ślad Poprzedniego Życia', en: 'Trace of Past Life', de: 'Spur des vergangenen Lebens', nl: 'Spoor van Vorig Leven', ru: 'След Прошлой Жизни', uk: 'Слід Минулого Життя', pt: 'Vestígio de Vida Passada', it: 'Traccia di Vita Passata', es: 'Huella de Vida Pasada', fr: 'Trace de Vie Passée', sv: 'Spår av Tidigare Liv', no: 'Spor av Tidligere Liv' },
  'karmiczna_umowa': { pl: 'Karmiczna Umowa', en: 'Karmic Contract', de: 'Karmischer Vertrag', nl: 'Karmisch Contract', ru: 'Кармический Договор', uk: 'Кармічний Договір', pt: 'Contrato Cármico', it: 'Contratto Karmico', es: 'Contrato Kármico', fr: 'Contrat Karmique', sv: 'Karmiskt Kontrakt', no: 'Karmisk Kontrakt' },
  'powtarzajacy_sie_cykl': { pl: 'Powtarzający się Cykl', en: 'Recurring Cycle', de: 'Wiederkehrender Zyklus', nl: 'Terugkerend Cyclus', ru: 'Повторяющийся Цикл', uk: 'Цикл, що Повторюється', pt: 'Ciclo Recorrente', it: 'Ciclo Ricorrente', es: 'Ciclo Recurrente', fr: 'Cycle Récurrent', sv: 'Återkommande Cykel', no: 'Tilbakevendende Syklus' },
  'ciezar_duszy': { pl: 'Ciężar Duszy', en: 'Weight of the Soul', de: 'Gewicht der Seele', nl: 'Gewicht van de Ziel', ru: 'Тяжесть Души', uk: 'Тягар Душі', pt: 'Peso da Alma', it: 'Peso dell\'Anima', es: 'Peso del Alma', fr: 'Poids de l\'Âme', sv: 'Själens Tyngd', no: 'Sjelens Vekt' },
  'moment_splaty': { pl: 'Moment Spłaty', en: 'Moment of Repayment', de: 'Moment der Rückzahlung', nl: 'Moment van Terugbetaling', ru: 'Момент Возврата', uk: 'Момент Сплати', pt: 'Momento de Pagamento', it: 'Momento del Pagamento', es: 'Momento de Pago', fr: 'Moment du Remboursement', sv: 'Återbetalningens Ögonblick', no: 'Tilbakebetalingens Øyeblikk' },

  // MIŁOŚĆ - nowe rozkłady
  'serce_i_lustro': { pl: 'Serce i Lustro', en: 'Heart and Mirror', de: 'Herz und Spiegel', nl: 'Hart en Spiegel', ru: 'Сердце и Зеркало', uk: 'Серце і Дзеркало', pt: 'Coração e Espelho', it: 'Cuore e Specchio', es: 'Corazón y Espejo', fr: 'Cœur et Miroir', sv: 'Hjärta och Spegel', no: 'Hjerte og Speil' },
  'most_miedzy_nami': { pl: 'Most Między Nami', en: 'Bridge Between Us', de: 'Brücke Zwischen Uns', nl: 'Brug Tussen Ons', ru: 'Мост Между Нами', uk: 'Міст Між Нами', pt: 'Ponte Entre Nós', it: 'Ponte Tra Noi', es: 'Puente Entre Nosotros', fr: 'Pont Entre Nous', sv: 'Bro Mellan Oss', no: 'Bro Mellom Oss' },
  'milosny_kompas': { pl: 'Miłosny Kompas', en: 'Love Compass', de: 'Liebeskompass', nl: 'Liefdescompas', ru: 'Любовный Компас', uk: 'Любовний Компас', pt: 'Bússola do Amor', it: 'Bussola dell\'Amore', es: 'Brújula del Amor', fr: 'Boussole de l\'Amour', sv: 'Kärlekskompass', no: 'Kjærlighetskompass' },
  'czy_to_jest_milosc': { pl: 'Czy To Jest Miłość?', en: 'Is This Love?', de: 'Ist das Liebe?', nl: 'Is Dit Liefde?', ru: 'Это Любовь?', uk: 'Це Любов?', pt: 'Isso é Amor?', it: 'È Questo Amore?', es: '¿Es Esto Amor?', fr: 'Est-ce de l\'Amour?', sv: 'Är Detta Kärlek?', no: 'Er Dette Kjærlighet?' },
  'samotne_serce': { pl: 'Rozkład dla Samotnego Serca', en: 'Spread for a Lonely Heart', de: 'Legemuster für ein einsames Herz', nl: 'Legging voor een Eenzaam Hart', ru: 'Расклад для Одинокого Сердца', uk: 'Розклад для Самотнього Серця', pt: 'Tiragem para Coração Solitário', it: 'Stesa per Cuore Solitario', es: 'Tirada para Corazón Solitario', fr: 'Tirage pour Cœur Solitaire', sv: 'Leggning för Ensamt Hjärta', no: 'Legging for Ensomt Hjerte' },
  'cienie_i_swiatlo': { pl: 'Cienie i Światło Relacji', en: 'Shadows and Light of Relationship', de: 'Schatten und Licht der Beziehung', nl: 'Schaduwen en Licht van Relatie', ru: 'Тени и Свет Отношений', uk: 'Тіні та Світло Стосунків', pt: 'Sombras e Luz do Relacionamento', it: 'Ombre e Luce della Relazione', es: 'Sombras y Luz de la Relación', fr: 'Ombres et Lumière de la Relation', sv: 'Skuggor och Ljus av Relationen', no: 'Skygger og Lys i Forholdet' },
  'milosc_w_czasie': { pl: 'Miłość w Czasie', en: 'Love in Time', de: 'Liebe in der Zeit', nl: 'Liefde in Tijd', ru: 'Любовь во Времени', uk: 'Любов у Часі', pt: 'Amor no Tempo', it: 'Amore nel Tempo', es: 'Amor en el Tiempo', fr: 'Amour dans le Temps', sv: 'Kärlek i Tiden', no: 'Kjærlighet i Tiden' },
  'on_ona_my': { pl: 'On / Ona – My', en: 'He / She – We', de: 'Er / Sie – Wir', nl: 'Hij / Zij – Wij', ru: 'Он / Она – Мы', uk: 'Він / Вона – Ми', pt: 'Ele / Ela – Nós', it: 'Lui / Lei – Noi', es: 'Él / Ella – Nosotros', fr: 'Lui / Elle – Nous', sv: 'Han / Hon – Vi', no: 'Han / Hun – Vi' },
  'karmiczna_wiez': { pl: 'Karmiczna Więź', en: 'Karmic Bond', de: 'Karmische Bindung', nl: 'Karmische Band', ru: 'Кармическая Связь', uk: 'Кармічний Зв\'язок', pt: 'Vínculo Cármico', it: 'Legame Karmico', es: 'Vínculo Kármico', fr: 'Lien Karmique', sv: 'Karmiskt Band', no: 'Karmisk Bånd' },
  'decyzja_serca': { pl: 'Decyzja Serca', en: 'Heart\'s Decision', de: 'Entscheidung des Herzens', nl: 'Beslissing van het Hart', ru: 'Решение Сердца', uk: 'Рішення Серця', pt: 'Decisão do Coração', it: 'Decisione del Cuore', es: 'Decisión del Corazón', fr: 'Décision du Cœur', sv: 'Hjärtats Beslut', no: 'Hjertets Beslutning' },

  // OSOBOWOŚĆ
  'mapa_wewnetrzna': { pl: 'Mapa Wewnętrzna', en: 'Inner Map', de: 'Innere Karte', nl: 'Innerlijke Kaart', ru: 'Внутренняя Карта', uk: 'Внутрішня Карта', pt: 'Mapa Interior', it: 'Mappa Interiore', es: 'Mapa Interior', fr: 'Carte Intérieure', sv: 'Inre Karta', no: 'Indre Kart' },
  'maska_i_prawda': { pl: 'Maska i Prawda', en: 'Mask and Truth', de: 'Maske und Wahrheit', nl: 'Masker en Waarheid', ru: 'Маска и Правда', uk: 'Маска і Правда', pt: 'Máscara e Verdade', it: 'Maschera e Verità', es: 'Máscara y Verdad', fr: 'Masque et Vérité', sv: 'Mask och Sanning', no: 'Maske og Sannhet' },
  'rdzen_charakteru': { pl: 'Rdzeń Charakteru', en: 'Core of Character', de: 'Kern des Charakters', nl: 'Kern van Karakter', ru: 'Ядро Характера', uk: 'Ядро Характеру', pt: 'Núcleo do Caráter', it: 'Nucleo del Carattere', es: 'Núcleo del Carácter', fr: 'Noyau du Caractère', sv: 'Karaktärens Kärna', no: 'Karakterens Kjerne' },
  'emocje_pod_kontrola': { pl: 'Emocje pod Kontrolą', en: 'Emotions Under Control', de: 'Emotionen unter Kontrolle', nl: 'Emoties onder Controle', ru: 'Эмоции под Контролем', uk: 'Емоції під Контролем', pt: 'Emoções sob Controle', it: 'Emozioni sotto Controllo', es: 'Emociones Bajo Control', fr: 'Émotions sous Contrôle', sv: 'Känslor under Kontroll', no: 'Følelser under Kontroll' },
  'wewnetrzny_krytyk': { pl: 'Wewnętrzny Krytyk', en: 'Inner Critic', de: 'Innerer Kritiker', nl: 'Innerlijke Criticus', ru: 'Внутренний Критик', uk: 'Внутрішній Критик', pt: 'Crítico Interior', it: 'Critico Interiore', es: 'Crítico Interior', fr: 'Critique Intérieur', sv: 'Inre Kritiker', no: 'Indre Kritiker' },
  'granice_psychiczne': { pl: 'Granice Psychiczne', en: 'Psychological Boundaries', de: 'Psychische Grenzen', nl: 'Psychologische Grenzen', ru: 'Психологические Границы', uk: 'Психологічні Кордони', pt: 'Limites Psicológicos', it: 'Confini Psicologici', es: 'Límites Psicológicos', fr: 'Limites Psychologiques', sv: 'Psykologiska Gränser', no: 'Psykologiske Grenser' },
  'motywacje_i_leki': { pl: 'Motywacje i Lęki', en: 'Motivations and Fears', de: 'Motivationen und Ängste', nl: 'Motivaties en Angsten', ru: 'Мотивации и Страхи', uk: 'Мотивації і Страхи', pt: 'Motivações e Medos', it: 'Motivazioni e Paure', es: 'Motivaciones y Miedos', fr: 'Motivations et Peurs', sv: 'Motivationer och Rädslor', no: 'Motivasjoner og Frykt' },
  'potencjal_rozwoju': { pl: 'Potencjał Rozwoju', en: 'Growth Potential', de: 'Entwicklungspotential', nl: 'Groeipotentieel', ru: 'Потенциал Развития', uk: 'Потенціал Розвитку', pt: 'Potencial de Crescimento', it: 'Potenziale di Crescita', es: 'Potencial de Crecimiento', fr: 'Potentiel de Croissance', sv: 'Tillväxtpotential', no: 'Vekstpotensial' },

  // PIENIĄDZE - nowe rozkłady
  'przeplyw_finansowy': { pl: 'Przepływ Finansowy', en: 'Financial Flow', de: 'Finanzfluss', nl: 'Financiële Stroom', ru: 'Финансовый Поток', uk: 'Фінансовий Потік', pt: 'Fluxo Financeiro', it: 'Flusso Finanziario', es: 'Flujo Financiero', fr: 'Flux Financier', sv: 'Finansiellt Flöde', no: 'Finansiell Flyt' },
  'blokada_czy_potencjal': { pl: 'Blokada czy Potencjał', en: 'Blockage or Potential', de: 'Blockade oder Potential', nl: 'Blokkade of Potentieel', ru: 'Блокировка или Потенциал', uk: 'Блокування чи Потенціал', pt: 'Bloqueio ou Potencial', it: 'Blocco o Potenziale', es: 'Bloqueo o Potencial', fr: 'Blocage ou Potentiel', sv: 'Blockering eller Potential', no: 'Blokkering eller Potensial' },
  'cena_decyzji': { pl: 'Cena Decyzji', en: 'Price of Decision', de: 'Preis der Entscheidung', nl: 'Prijs van Beslissing', ru: 'Цена Решения', uk: 'Ціна Рішення', pt: 'Preço da Decisão', it: 'Prezzo della Decisione', es: 'Precio de la Decisión', fr: 'Prix de la Décision', sv: 'Beslutets Pris', no: 'Beslutningens Pris' },
  'zarabianie_vs_wypalenie': { pl: 'Zarabianie vs Wypalenie', en: 'Earning vs Burnout', de: 'Verdienen vs Burnout', nl: 'Verdienen vs Burn-out', ru: 'Заработок vs Выгорание', uk: 'Заробіток vs Вигорання', pt: 'Ganhar vs Burnout', it: 'Guadagnare vs Burnout', es: 'Ganar vs Agotamiento', fr: 'Gagner vs Burnout', sv: 'Tjäna vs Utbrändhet', no: 'Tjene vs Utbrenthet' },
  'relacja_z_pieniadzem': { pl: 'Relacja z Pieniądzem', en: 'Relationship with Money', de: 'Beziehung zum Geld', nl: 'Relatie met Geld', ru: 'Отношения с Деньгами', uk: 'Стосунки з Грошима', pt: 'Relação com Dinheiro', it: 'Relazione con il Denaro', es: 'Relación con el Dinero', fr: 'Relation avec l\'Argent', sv: 'Relation till Pengar', no: 'Forhold til Penger' },

  // PODRÓŻE - nowe rozkłady
  'energia_podrozy': { pl: 'Energia Podróży', en: 'Travel Energy', de: 'Reiseenergie', nl: 'Reisenergie', ru: 'Энергия Путешествия', uk: 'Енергія Подорожі', pt: 'Energia da Viagem', it: 'Energia del Viaggio', es: 'Energía del Viaje', fr: 'Énergie du Voyage', sv: 'Reseenergi', no: 'Reiseenergi' },
  'dobry_moment_wyjazd': { pl: 'Czy To Dobry Moment na Wyjazd?', en: 'Is It a Good Time to Leave?', de: 'Ist es ein guter Zeitpunkt für die Abreise?', nl: 'Is Dit een Goed Moment om te Vertrekken?', ru: 'Хорошее ли Время для Отъезда?', uk: 'Чи Це Добрий Час для Виїзду?', pt: 'É um Bom Momento para Partir?', it: 'È un Buon Momento per Partire?', es: '¿Es Buen Momento para Partir?', fr: 'Est-ce le Bon Moment pour Partir?', sv: 'Är Det Rätt Tid att Resa?', no: 'Er Det Riktig Tid å Reise?' },
  'droga_i_przeszkody': { pl: 'Droga i Przeszkody', en: 'Road and Obstacles', de: 'Weg und Hindernisse', nl: 'Weg en Obstakels', ru: 'Путь и Препятствия', uk: 'Шлях і Перешкоди', pt: 'Caminho e Obstáculos', it: 'Strada e Ostacoli', es: 'Camino y Obstáculos', fr: 'Route et Obstacles', sv: 'Väg och Hinder', no: 'Vei og Hindringer' },
  'podroz_a_zmiana': { pl: 'Podróż a Zmiana', en: 'Journey and Change', de: 'Reise und Veränderung', nl: 'Reis en Verandering', ru: 'Путешествие и Перемены', uk: 'Подорож і Зміни', pt: 'Viagem e Mudança', it: 'Viaggio e Cambiamento', es: 'Viaje y Cambio', fr: 'Voyage et Changement', sv: 'Resa och Förändring', no: 'Reise og Forandring' },
  'towarzysze_drogi': { pl: 'Towarzysze Drogi', en: 'Travel Companions', de: 'Reisebegleiter', nl: 'Reisgenoten', ru: 'Попутчики', uk: 'Супутники', pt: 'Companheiros de Viagem', it: 'Compagni di Viaggio', es: 'Compañeros de Viaje', fr: 'Compagnons de Route', sv: 'Resesällskap', no: 'Reisefølge' },
  'podroz_zawodowa': { pl: 'Podróż Zawodowa', en: 'Professional Journey', de: 'Berufliche Reise', nl: 'Professionele Reis', ru: 'Профессиональное Путешествие', uk: 'Професійна Подорож', pt: 'Jornada Profissional', it: 'Viaggio Professionale', es: 'Viaje Profesional', fr: 'Voyage Professionnel', sv: 'Professionell Resa', no: 'Profesjonell Reise' },
  'bezpieczna_droga': { pl: 'Bezpieczna Droga', en: 'Safe Journey', de: 'Sichere Reise', nl: 'Veilige Reis', ru: 'Безопасный Путь', uk: 'Безпечний Шлях', pt: 'Caminho Seguro', it: 'Viaggio Sicuro', es: 'Viaje Seguro', fr: 'Voyage Sûr', sv: 'Säker Resa', no: 'Trygg Reise' },
  'powrot': { pl: 'Powrót', en: 'Return', de: 'Rückkehr', nl: 'Terugkeer', ru: 'Возвращение', uk: 'Повернення', pt: 'Retorno', it: 'Ritorno', es: 'Regreso', fr: 'Retour', sv: 'Återkomst', no: 'Retur' },

  // PROBLEMY - nowe rozkłady
  'w_samym_srodku_problemu': { pl: 'W Samym Środku Problemu', en: 'In the Heart of the Problem', de: 'Im Herzen des Problems', nl: 'In het Hart van het Probleem', ru: 'В Самом Центре Проблемы', uk: 'У Самому Центрі Проблеми', pt: 'No Coração do Problema', it: 'Nel Cuore del Problema', es: 'En el Corazón del Problema', fr: 'Au Cœur du Problème', sv: 'I Problemets Hjärta', no: 'I Hjertet av Problemet' },
  'petla': { pl: 'Pętla', en: 'Loop', de: 'Schleife', nl: 'Lus', ru: 'Петля', uk: 'Петля', pt: 'Laço', it: 'Ciclo', es: 'Bucle', fr: 'Boucle', sv: 'Slinga', no: 'Løkke' },
  'ciezar_decyzji': { pl: 'Ciężar Decyzji', en: 'Weight of Decision', de: 'Last der Entscheidung', nl: 'Gewicht van Beslissing', ru: 'Тяжесть Решения', uk: 'Тягар Рішення', pt: 'Peso da Decisão', it: 'Peso della Decisione', es: 'Peso de la Decisión', fr: 'Poids de la Décision', sv: 'Beslutets Tyngd', no: 'Beslutningens Vekt' },
  'wypalenie_i_odbudowa': { pl: 'Wypalenie i Odbudowa', en: 'Burnout and Recovery', de: 'Burnout und Erholung', nl: 'Burn-out en Herstel', ru: 'Выгорание и Восстановление', uk: 'Вигорання і Відновлення', pt: 'Burnout e Recuperação', it: 'Burnout e Recupero', es: 'Agotamiento y Recuperación', fr: 'Burnout et Récupération', sv: 'Utbrändhet och Återhämtning', no: 'Utbrenthet og Gjenoppretting' },
  'zaufanie_czy_kontrola': { pl: 'Zaufanie czy Kontrola', en: 'Trust or Control', de: 'Vertrauen oder Kontrolle', nl: 'Vertrouwen of Controle', ru: 'Доверие или Контроль', uk: 'Довіра чи Контроль', pt: 'Confiança ou Controle', it: 'Fiducia o Controllo', es: 'Confianza o Control', fr: 'Confiance ou Contrôle', sv: 'Tillit eller Kontroll', no: 'Tillit eller Kontroll' },
  'kryzys_jako_szansa': { pl: 'Kryzys jako Szansa', en: 'Crisis as Opportunity', de: 'Krise als Chance', nl: 'Crisis als Kans', ru: 'Кризис как Возможность', uk: 'Криза як Можливість', pt: 'Crise como Oportunidade', it: 'Crisi come Opportunità', es: 'Crisis como Oportunidad', fr: 'Crise comme Opportunité', sv: 'Kris som Möjlighet', no: 'Krise som Mulighet' },
  'co_sie_nie_zmienia': { pl: 'Co Się Nie Zmienia', en: 'What Doesn\'t Change', de: 'Was sich nicht ändert', nl: 'Wat Niet Verandert', ru: 'Что Не Меняется', uk: 'Що Не Змінюється', pt: 'O Que Não Muda', it: 'Cosa Non Cambia', es: 'Lo Que No Cambia', fr: 'Ce Qui Ne Change Pas', sv: 'Vad Som Inte Förändras', no: 'Hva Som Ikke Endres' },
  'granice_wplywu': { pl: 'Granice Wpływu', en: 'Limits of Influence', de: 'Grenzen des Einflusses', nl: 'Grenzen van Invloed', ru: 'Границы Влияния', uk: 'Межі Впливу', pt: 'Limites de Influência', it: 'Limiti dell\'Influenza', es: 'Límites de Influencia', fr: 'Limites d\'Influence', sv: 'Gränser för Inflytande', no: 'Grenser for Innflytelse' },

  // RODZINA - nowe rozkłady
  'harmonia_domowa': { pl: 'Harmonia Domowa', en: 'Home Harmony', de: 'Häusliche Harmonie', nl: 'Huiselijke Harmonie', ru: 'Домашняя Гармония', uk: 'Домашня Гармонія', pt: 'Harmonia Doméstica', it: 'Armonia Domestica', es: 'Armonía del Hogar', fr: 'Harmonie Domestique', sv: 'Hemlig Harmoni', no: 'Hjemlig Harmoni' },
  'relacje_miedzypokoleniowe': { pl: 'Relacje Międzypokoleniowe', en: 'Intergenerational Relations', de: 'Generationsübergreifende Beziehungen', nl: 'Intergenerationele Relaties', ru: 'Межпоколенческие Отношения', uk: 'Міжпоколінні Стосунки', pt: 'Relações Intergeracionais', it: 'Relazioni Intergenerazionali', es: 'Relaciones Intergeneracionales', fr: 'Relations Intergénérationnelles', sv: 'Generationsövergripande Relationer', no: 'Generasjonsrelasjoner' },
  'cicha_burza': { pl: 'Cicha Burza', en: 'Silent Storm', de: 'Stiller Sturm', nl: 'Stille Storm', ru: 'Тихая Буря', uk: 'Тиха Буря', pt: 'Tempestade Silenciosa', it: 'Tempesta Silenziosa', es: 'Tormenta Silenciosa', fr: 'Tempête Silencieuse', sv: 'Tyst Storm', no: 'Stille Storm' },
  'nowe_pokolenie': { pl: 'Nowe Pokolenie', en: 'New Generation', de: 'Neue Generation', nl: 'Nieuwe Generatie', ru: 'Новое Поколение', uk: 'Нове Покоління', pt: 'Nova Geração', it: 'Nuova Generazione', es: 'Nueva Generación', fr: 'Nouvelle Génération', sv: 'Ny Generation', no: 'Ny Generasjon' },
  'rodzicielstwo_i_ja': { pl: 'Rodzicielstwo i Ja', en: 'Parenthood and Me', de: 'Elternschaft und Ich', nl: 'Ouderschap en Ik', ru: 'Родительство и Я', uk: 'Батьківство і Я', pt: 'Parentalidade e Eu', it: 'Genitorialità e Io', es: 'Paternidad y Yo', fr: 'Parentalité et Moi', sv: 'Föräldraskap och Jag', no: 'Foreldreskap og Meg' },
  'opuszczanie_gniazda': { pl: 'Opuszczanie Gniazda', en: 'Leaving the Nest', de: 'Das Nest verlassen', nl: 'Het Nest Verlaten', ru: 'Покидание Гнезда', uk: 'Залишення Гнізда', pt: 'Deixando o Ninho', it: 'Lasciare il Nido', es: 'Dejando el Nido', fr: 'Quitter le Nid', sv: 'Lämna Boet', no: 'Forlate Reiret' },
  'dziedzictwo_rodzinne': { pl: 'Dziedzictwo Rodzinne', en: 'Family Heritage', de: 'Familienerbe', nl: 'Familie-erfgoed', ru: 'Семейное Наследие', uk: 'Родинна Спадщина', pt: 'Herança Familiar', it: 'Patrimonio Familiare', es: 'Herencia Familiar', fr: 'Héritage Familial', sv: 'Familjearv', no: 'Familiearv' },
  'granice_w_rodzinie': { pl: 'Granice w Rodzinie', en: 'Boundaries in Family', de: 'Grenzen in der Familie', nl: 'Grenzen in Familie', ru: 'Границы в Семье', uk: 'Межі в Родині', pt: 'Limites na Família', it: 'Confini in Famiglia', es: 'Límites en la Familia', fr: 'Limites dans la Famille', sv: 'Gränser i Familjen', no: 'Grenser i Familien' },
};

// New spread description translations
export const newSpreadDescriptionTranslations: Record<string, Record<Language, string>> = {
  // EDUKACJA
  'proces_nauki': {
    pl: 'Rozkład pokazujący, jak przebiega Twój aktualny proces uczenia się i gdzie warto wprowadzić zmiany.',
    en: 'A spread showing how your current learning process is progressing and where changes are worth making.',
    de: 'Ein Legemuster, das zeigt, wie Ihr aktueller Lernprozess verläuft und wo Änderungen sinnvoll sind.',
    nl: 'Een legging die laat zien hoe je huidige leerproces verloopt en waar veranderingen de moeite waard zijn.',
    ru: 'Расклад, показывающий, как протекает ваш текущий процесс обучения и где стоит внести изменения.',
    uk: 'Розклад, який показує, як проходить ваш поточний процес навчання і де варто внести зміни.',
    pt: 'Uma tiragem mostrando como seu processo de aprendizado atual está progredindo e onde vale a pena fazer mudanças.',
    it: 'Una stesa che mostra come sta procedendo il tuo attuale processo di apprendimento e dove vale la pena fare cambiamenti.',
    es: 'Una tirada que muestra cómo progresa tu proceso de aprendizaje actual y dónde vale la pena hacer cambios.',
    fr: 'Un tirage montrant comment se déroule votre processus d\'apprentissage actuel et où des changements valent la peine.',
    sv: 'En leggning som visar hur din nuvarande inlärningsprocess fortskrider och var förändringar är värda att göra.',
    no: 'En legging som viser hvordan din nåværende læringsprosess går og hvor endringer er verdt å gjøre.'
  },
  'egzamin_pod_lupa': {
    pl: 'Rozkład do analizy przygotowania i energii wokół egzaminu lub testu.',
    en: 'A spread for analyzing preparation and energy around an exam or test.',
    de: 'Ein Legemuster zur Analyse der Vorbereitung und Energie rund um eine Prüfung.',
    nl: 'Een legging voor het analyseren van voorbereiding en energie rond een examen of test.',
    ru: 'Расклад для анализа подготовки и энергии вокруг экзамена или теста.',
    uk: 'Розклад для аналізу підготовки та енергії навколо іспиту або тесту.',
    pt: 'Uma tiragem para analisar a preparação e energia em torno de um exame ou teste.',
    it: 'Una stesa per analizzare la preparazione e l\'energia intorno a un esame o test.',
    es: 'Una tirada para analizar la preparación y energía alrededor de un examen o prueba.',
    fr: 'Un tirage pour analyser la préparation et l\'énergie autour d\'un examen ou test.',
    sv: 'En leggning för att analysera förberedelse och energi kring en examen eller prov.',
    no: 'En legging for å analysere forberedelse og energi rundt en eksamen eller prøve.'
  },
  // ... Kontynuacja opisów zostanie dodana do głównego pliku
};

// Position translations for new spreads
export const newPositionTranslations: Record<string, Record<Language, { title: string; description: string }[]>> = {
  // EDUKACJA
  'proces_nauki': {
    pl: [
      { title: 'Obecny styl nauki', description: 'Jak aktualnie przyswajasz wiedzę' },
      { title: 'Poziom skupienia', description: 'Zdolność koncentracji' },
      { title: 'Główna trudność', description: 'Przeszkoda w nauce' },
      { title: 'Ukryty potencjał', description: 'Niewykorzystana zdolność' },
      { title: 'Co usprawni naukę', description: 'Konkretna poprawka' },
      { title: 'Efekt zmian', description: 'Spodziewany rezultat' }
    ],
    en: [
      { title: 'Current learning style', description: 'How you currently absorb knowledge' },
      { title: 'Focus level', description: 'Ability to concentrate' },
      { title: 'Main difficulty', description: 'Obstacle in learning' },
      { title: 'Hidden potential', description: 'Untapped ability' },
      { title: 'What will improve learning', description: 'Specific improvement' },
      { title: 'Effect of changes', description: 'Expected result' }
    ],
    de: [
      { title: 'Aktueller Lernstil', description: 'Wie Sie derzeit Wissen aufnehmen' },
      { title: 'Fokusstufe', description: 'Konzentrationsfähigkeit' },
      { title: 'Hauptschwierigkeit', description: 'Hindernis beim Lernen' },
      { title: 'Verborgenes Potenzial', description: 'Ungenutzte Fähigkeit' },
      { title: 'Was das Lernen verbessert', description: 'Konkrete Verbesserung' },
      { title: 'Wirkung der Änderungen', description: 'Erwartetes Ergebnis' }
    ],
    nl: [
      { title: 'Huidige leerstijl', description: 'Hoe je momenteel kennis opneemt' },
      { title: 'Focusniveau', description: 'Vermogen om te concentreren' },
      { title: 'Hoofdmoeilijkheid', description: 'Obstakel bij leren' },
      { title: 'Verborgen potentieel', description: 'Onbenut vermogen' },
      { title: 'Wat leren zal verbeteren', description: 'Specifieke verbetering' },
      { title: 'Effect van veranderingen', description: 'Verwacht resultaat' }
    ],
    ru: [
      { title: 'Текущий стиль обучения', description: 'Как вы сейчас усваиваете знания' },
      { title: 'Уровень сосредоточенности', description: 'Способность концентрироваться' },
      { title: 'Главная трудность', description: 'Препятствие в учёбе' },
      { title: 'Скрытый потенциал', description: 'Неиспользованная способность' },
      { title: 'Что улучшит обучение', description: 'Конкретное улучшение' },
      { title: 'Эффект изменений', description: 'Ожидаемый результат' }
    ],
    uk: [
      { title: 'Поточний стиль навчання', description: 'Як ви зараз засвоюєте знання' },
      { title: 'Рівень зосередженості', description: 'Здатність концентруватися' },
      { title: 'Головна складність', description: 'Перешкода у навчанні' },
      { title: 'Прихований потенціал', description: 'Невикористана здатність' },
      { title: 'Що покращить навчання', description: 'Конкретне покращення' },
      { title: 'Ефект змін', description: 'Очікуваний результат' }
    ],
    pt: [
      { title: 'Estilo de aprendizado atual', description: 'Como você atualmente absorve conhecimento' },
      { title: 'Nível de foco', description: 'Capacidade de concentração' },
      { title: 'Principal dificuldade', description: 'Obstáculo na aprendizagem' },
      { title: 'Potencial oculto', description: 'Habilidade não explorada' },
      { title: 'O que melhorará o aprendizado', description: 'Melhoria específica' },
      { title: 'Efeito das mudanças', description: 'Resultado esperado' }
    ],
    it: [
      { title: 'Stile di apprendimento attuale', description: 'Come assorbi attualmente la conoscenza' },
      { title: 'Livello di concentrazione', description: 'Capacità di concentrarsi' },
      { title: 'Difficoltà principale', description: 'Ostacolo nell\'apprendimento' },
      { title: 'Potenziale nascosto', description: 'Abilità inutilizzata' },
      { title: 'Cosa migliorerà l\'apprendimento', description: 'Miglioramento specifico' },
      { title: 'Effetto dei cambiamenti', description: 'Risultato atteso' }
    ],
    es: [
      { title: 'Estilo de aprendizaje actual', description: 'Cómo absorbes actualmente el conocimiento' },
      { title: 'Nivel de enfoque', description: 'Capacidad de concentración' },
      { title: 'Dificultad principal', description: 'Obstáculo en el aprendizaje' },
      { title: 'Potencial oculto', description: 'Habilidad sin explotar' },
      { title: 'Qué mejorará el aprendizaje', description: 'Mejora específica' },
      { title: 'Efecto de los cambios', description: 'Resultado esperado' }
    ],
    fr: [
      { title: 'Style d\'apprentissage actuel', description: 'Comment vous absorbez actuellement les connaissances' },
      { title: 'Niveau de concentration', description: 'Capacité à se concentrer' },
      { title: 'Difficulté principale', description: 'Obstacle à l\'apprentissage' },
      { title: 'Potentiel caché', description: 'Capacité inexploitée' },
      { title: 'Ce qui améliorera l\'apprentissage', description: 'Amélioration spécifique' },
      { title: 'Effet des changements', description: 'Résultat attendu' }
    ],
    sv: [
      { title: 'Nuvarande inlärningsstil', description: 'Hur du för närvarande tar in kunskap' },
      { title: 'Fokusnivå', description: 'Förmåga att koncentrera sig' },
      { title: 'Huvudsaklig svårighet', description: 'Hinder för lärande' },
      { title: 'Dold potential', description: 'Outnyttjad förmåga' },
      { title: 'Vad som förbättrar lärandet', description: 'Specifik förbättring' },
      { title: 'Effekt av förändringar', description: 'Förväntat resultat' }
    ],
    no: [
      { title: 'Nåværende læringsstil', description: 'Hvordan du for tiden tar inn kunnskap' },
      { title: 'Fokusnivå', description: 'Evne til å konsentrere seg' },
      { title: 'Hovedvanskelighet', description: 'Hindring for læring' },
      { title: 'Skjult potensial', description: 'Uutnyttet evne' },
      { title: 'Hva som vil forbedre læring', description: 'Spesifikk forbedring' },
      { title: 'Effekt av endringer', description: 'Forventet resultat' }
    ]
  },
  'egzamin_pod_lupa': {
    pl: [
      { title: 'Poziom przygotowania', description: 'Realna gotowość' },
      { title: 'Stan psychiczny', description: 'Stres, pewność lub chaos' },
      { title: 'Największe ryzyko', description: 'Słaby punkt' },
      { title: 'Co pomoże zdać', description: 'Skuteczna strategia' },
      { title: 'Prawdopodobny wynik', description: 'Możliwy rezultat' }
    ],
    en: [
      { title: 'Preparation level', description: 'Real readiness' },
      { title: 'Mental state', description: 'Stress, confidence or chaos' },
      { title: 'Biggest risk', description: 'Weak point' },
      { title: 'What will help pass', description: 'Effective strategy' },
      { title: 'Probable outcome', description: 'Possible result' }
    ],
    de: [
      { title: 'Vorbereitungsniveau', description: 'Tatsächliche Bereitschaft' },
      { title: 'Geisteszustand', description: 'Stress, Selbstvertrauen oder Chaos' },
      { title: 'Größtes Risiko', description: 'Schwachstelle' },
      { title: 'Was beim Bestehen hilft', description: 'Effektive Strategie' },
      { title: 'Wahrscheinliches Ergebnis', description: 'Mögliches Resultat' }
    ],
    nl: [
      { title: 'Voorbereidingsniveau', description: 'Echte paraatheid' },
      { title: 'Mentale staat', description: 'Stress, zelfvertrouwen of chaos' },
      { title: 'Grootste risico', description: 'Zwak punt' },
      { title: 'Wat helpt bij slagen', description: 'Effectieve strategie' },
      { title: 'Waarschijnlijke uitkomst', description: 'Mogelijk resultaat' }
    ],
    ru: [
      { title: 'Уровень подготовки', description: 'Реальная готовность' },
      { title: 'Психическое состояние', description: 'Стресс, уверенность или хаос' },
      { title: 'Наибольший риск', description: 'Слабое место' },
      { title: 'Что поможет сдать', description: 'Эффективная стратегия' },
      { title: 'Вероятный результат', description: 'Возможный исход' }
    ],
    uk: [
      { title: 'Рівень підготовки', description: 'Реальна готовність' },
      { title: 'Психічний стан', description: 'Стрес, впевненість або хаос' },
      { title: 'Найбільший ризик', description: 'Слабке місце' },
      { title: 'Що допоможе скласти', description: 'Ефективна стратегія' },
      { title: 'Ймовірний результат', description: 'Можливий підсумок' }
    ],
    pt: [
      { title: 'Nível de preparação', description: 'Prontidão real' },
      { title: 'Estado mental', description: 'Estresse, confiança ou caos' },
      { title: 'Maior risco', description: 'Ponto fraco' },
      { title: 'O que ajudará a passar', description: 'Estratégia eficaz' },
      { title: 'Resultado provável', description: 'Resultado possível' }
    ],
    it: [
      { title: 'Livello di preparazione', description: 'Prontezza reale' },
      { title: 'Stato mentale', description: 'Stress, fiducia o caos' },
      { title: 'Rischio maggiore', description: 'Punto debole' },
      { title: 'Cosa aiuterà a superare', description: 'Strategia efficace' },
      { title: 'Risultato probabile', description: 'Risultato possibile' }
    ],
    es: [
      { title: 'Nivel de preparación', description: 'Preparación real' },
      { title: 'Estado mental', description: 'Estrés, confianza o caos' },
      { title: 'Mayor riesgo', description: 'Punto débil' },
      { title: 'Qué ayudará a aprobar', description: 'Estrategia efectiva' },
      { title: 'Resultado probable', description: 'Resultado posible' }
    ],
    fr: [
      { title: 'Niveau de préparation', description: 'Préparation réelle' },
      { title: 'État mental', description: 'Stress, confiance ou chaos' },
      { title: 'Plus grand risque', description: 'Point faible' },
      { title: 'Ce qui aidera à réussir', description: 'Stratégie efficace' },
      { title: 'Résultat probable', description: 'Résultat possible' }
    ],
    sv: [
      { title: 'Förberedelsenivå', description: 'Verklig beredskap' },
      { title: 'Mentalt tillstånd', description: 'Stress, självförtroende eller kaos' },
      { title: 'Största risken', description: 'Svag punkt' },
      { title: 'Vad som hjälper att klara', description: 'Effektiv strategi' },
      { title: 'Sannolikt resultat', description: 'Möjligt resultat' }
    ],
    no: [
      { title: 'Forberedelsenivå', description: 'Faktisk beredskap' },
      { title: 'Mental tilstand', description: 'Stress, selvtillit eller kaos' },
      { title: 'Største risiko', description: 'Svakt punkt' },
      { title: 'Hva som hjelper å bestå', description: 'Effektiv strategi' },
      { title: 'Sannsynlig resultat', description: 'Mulig utfall' }
    ]
  },
  // Kontynuacja dla pozostałych rozkładów...
};
