/**
 * Comprehensive Tarot Card Symbolism Data
 * Contains detailed symbolism, thematic contexts, and metaphysical associations
 * for all 78 tarot cards (22 Major Arcana + 56 Minor Arcana)
 */

export interface CardContext {
  pl: string;
  en: string;
}

export interface CardSymbolismData {
  symbolism: CardContext;
  contexts: {
    love: CardContext;
    career: CardContext;
    spiritual: CardContext;
    health?: CardContext;
  };
  numerology?: CardContext;
  element?: string;
  zodiac?: string;
  timing?: CardContext;
}

// ============================================================================
// MAJOR ARCANA (22 cards)
// ============================================================================

export const majorArcanaSymbolism: Record<string, CardSymbolismData> = {
  the_fool: {
    symbolism: {
      pl: 'Młody człowiek na krawędzi urwiska symbolizuje niewinność i gotowość do skoku w nieznane. Biały pies reprezentuje instynkt i lojalność, a torba na kiju - bagaż doświadczeń, który niesiemy. Góry w tle to wyzwania, które przed nami stoją. Biała róża w dłoni oznacza czystość intencji.',
      en: 'A young man at the cliff edge symbolizes innocence and readiness to leap into the unknown. The white dog represents instinct and loyalty, and the bag on a stick - the baggage of experiences we carry. Mountains in the background are challenges ahead. The white rose in hand signifies purity of intention.'
    },
    contexts: {
      love: {
        pl: 'Spontaniczna miłość bez kalkulacji — ta karta zaprasza do otwarcia serca na zupełnie nowe doświadczenia emocjonalne. Jeśli jesteś w związku, warto wnieść świeże podejście i zapomnieć o starych urazach. Dla singli to czas niespodziewanych spotkań, które mogą całkowicie zmienić perspektywę na relacje. Zaufaj procesowi — najlepsze połączenia rodzą się z autentyczności i odwagi bycia sobą.',
        en: 'Spontaneous love without calculation — this card invites you to open your heart to entirely new emotional experiences. If you are in a relationship, bring a fresh approach and let go of old grievances. For singles, this is a time of unexpected encounters that may completely change your perspective on relationships. Trust the process — the best connections are born from authenticity and the courage to be yourself.'
      },
      career: {
        pl: 'Idealny moment na nowy projekt lub zmianę kariery. Twój entuzjazm i świeże podejście będą Twoim największym atutem w nadchodzących wyzwaniach. Nie bój się niekonwencjonalnych ścieżek — właśnie teraz Twoja odwaga i gotowość do ryzyka mogą otworzyć drzwi, o których istnieniu nie wiedziałeś. Bądź otwarty na propozycje, nawet jeśli wydają się szalone.',
        en: 'Perfect moment for a new project or career change. Your enthusiasm and fresh approach will be your greatest asset in upcoming challenges. Don\'t fear unconventional paths — right now your courage and willingness to take risks can open doors you didn\'t know existed. Stay open to proposals, even if they seem crazy.'
      },
      spiritual: {
        pl: 'Początek duchowej podróży pełnej odkryć i niespodzianek. Zaufaj wewnętrznemu głosowi i pozwól sobie na duchowe eksperymenty bez przywiązania do rezultatów. Dziecięca ciekawość prowadzi do głębokich odkryć — medytuj z otwartym umysłem, eksploruj nowe praktyki i nie oceniaj swoich doświadczeń. Archetyp Głupca uczy, że mądrość rodzi się z odwagi bycia początkującym.',
        en: 'Beginning of a spiritual journey full of discoveries and surprises. Trust your inner voice and allow yourself spiritual experiments without attachment to results. Childlike curiosity leads to profound discoveries — meditate with an open mind, explore new practices and don\'t judge your experiences. The Fool archetype teaches that wisdom is born from the courage to be a beginner.'
      },
      health: {
        pl: 'Czas na nowe podejście do zdrowia — porzuć stare nawyki i spróbuj czegoś zupełnie innego. Spontaniczne aktywności i ruch na świeżym powietrzu przyniosą korzyści zarówno ciału, jak i umysłowi. Nie planuj zbyt sztywno — pozwól ciału naturalnie wybrać formę aktywności. Radość z ruchu jest ważniejsza niż dyscyplina.',
        en: 'Time for a new approach to health — abandon old habits and try something completely different. Spontaneous activities and outdoor movement will benefit both body and mind. Don\'t plan too rigidly — let your body naturally choose its form of activity. Joy of movement is more important than discipline.'
      }
    },
    numerology: {
      pl: '0 - Liczba nieskończonego potencjału, pustka przed stworzeniem, czysty początek bez ograniczeń.',
      en: '0 - Number of infinite potential, void before creation, pure beginning without limitations.'
    },
    element: 'Air',
    zodiac: 'Uranus',
    timing: {
      pl: 'Wiosna, nowe początki, gdy słońce budzi się do życia.',
      en: 'Spring, new beginnings, when the sun awakens to life.'
    }
  },
  
  the_magician: {
    symbolism: {
      pl: 'Mag stoi przy stole z symbolami czterech żywiołów: różdżka (ogień), kielich (woda), miecz (powietrze), pentakl (ziemia). Znak nieskończoności nad głową symbolizuje nieskończony potencjał. Jedna ręka wskazuje niebo, druga ziemię - "jak na górze, tak na dole". Czerwone i białe róże oznaczają pasję i czystość.',
      en: 'The Magician stands at a table with symbols of four elements: wand (fire), cup (water), sword (air), pentacle (earth). Infinity sign above the head symbolizes infinite potential. One hand points to heaven, the other to earth - "as above, so below". Red and white roses signify passion and purity.'
    },
    contexts: {
      love: {
        pl: 'Masz wszystkie narzędzia, by stworzyć związek swoich marzeń — komunikacja, intencja i świadome działanie to Twoje atuty. Jeśli jesteś w związku, czas świadomie budować głębszą więź poprzez otwarte rozmowy i wspólne cele. Dla singli to moment, by jasno określić, czego szukasz i aktywnie manifestować miłość. Uważaj na manipulację — prawdziwa magia miłości opiera się na autentyczności.',
        en: 'You have all the tools to create the relationship of your dreams — communication, intention and conscious action are your assets. If in a relationship, it\'s time to consciously build a deeper bond through open conversations and shared goals. For singles, this is the moment to clearly define what you seek and actively manifest love. Beware of manipulation — true love magic is based on authenticity.'
      },
      career: {
        pl: 'Twoje umiejętności są gotowe do wykorzystania — masz wszystko, czego potrzebujesz, by odnieść sukces. Czas na inicjatywę i przekształcenie pomysłów w rzeczywistość poprzez konkretne działania. Skup się na jednym projekcie naraz i wykorzystaj pełnię swoich talentów. Sukces zależy wyłącznie od Twoich działań — nie czekaj na idealne warunki, twórz je sam.',
        en: 'Your skills are ready to be utilized — you have everything you need to succeed. Time for initiative and transforming ideas into reality through concrete actions. Focus on one project at a time and use the fullness of your talents. Success depends solely on your actions — don\'t wait for perfect conditions, create them yourself.'
      },
      spiritual: {
        pl: 'Łączysz światy duchowy i materialny niczym kanał między wyższymi a niższymi sferami. Medytacja i praktyka duchowa wzmocnią Twoją moc manifestacji — pracuj z afirmacjami i wizualizacją. Archetyp Maga uczy, że świadoma intencja jest najpotężniejszym narzędziem transformacji. Praktykuj codziennie, by wzmocnić tę więź.',
        en: 'You connect spiritual and material worlds like a channel between higher and lower spheres. Meditation and spiritual practice will strengthen your manifestation power — work with affirmations and visualization. The Magician archetype teaches that conscious intention is the most powerful tool of transformation. Practice daily to strengthen this connection.'
      },
      health: {
        pl: 'Masz moc wpływania na swoje zdrowie poprzez świadome decyzje i holistyczne podejście łączące umysł, ciało i ducha. Wykorzystaj siłę afirmacji zdrowotnych i wizualizacji uzdrawiania. Rozważ połączenie różnych metod — tradycyjnych i alternatywnych — dla najlepszych efektów. Twoje ciało reaguje na Twoje myśli i intencje.',
        en: 'You have the power to influence your health through conscious decisions and a holistic approach combining mind, body and spirit. Harness the power of health affirmations and healing visualization. Consider combining different methods — traditional and alternative — for best results. Your body responds to your thoughts and intentions.'
      }
    },
    numerology: {
      pl: '1 - Liczba początku, inicjatywy, jedności i twórczej siły. Pierwszy krok w manifestacji.',
      en: '1 - Number of beginning, initiative, unity and creative power. First step in manifestation.'
    },
    element: 'Air',
    zodiac: 'Mercury',
    timing: {
      pl: 'Środa, dzień Merkurego, gdy komunikacja i działanie są najsilniejsze.',
      en: 'Wednesday, Mercury\'s day, when communication and action are strongest.'
    }
  },
  
  the_high_priestess: {
    symbolism: {
      pl: 'Arcykapłanka siedzi między dwoma filarami - czarnym (Boaz) i białym (Jachin), symbolizującymi dualność. Trzyma zwój Tory, częściowo ukryty, reprezentując ukrytą wiedzę. Księżyc u jej stóp podkreśla związek z intuicją i podświadomością. Zasłona z granatami oznacza płodność i tajemnicę.',
      en: 'The High Priestess sits between two pillars - black (Boaz) and white (Jachin), symbolizing duality. She holds a Torah scroll, partially hidden, representing hidden knowledge. The moon at her feet emphasizes connection with intuition and subconscious. The veil with pomegranates signifies fertility and mystery.'
    },
    contexts: {
      love: {
        pl: 'Zaufaj intuicji w sprawach sercowych — nie wszystko musi być powiedziane wprost, bo niektóre więzi są głębsze niż słowa. Jeśli jesteś w związku, pozwól na przestrzeń tajemnicy i nie analizuj każdego gestu partnera. Dla singli to czas, by wsłuchać się w serce zamiast słuchać rad otoczenia. Tajemniczość i głębia mogą przyciągnąć właściwą osobę.',
        en: 'Trust intuition in matters of the heart — not everything needs to be said outright, as some bonds are deeper than words. If in a relationship, allow space for mystery and don\'t analyze your partner\'s every gesture. For singles, this is a time to listen to your heart rather than others\' advice. Mystery and depth can attract the right person.'
      },
      career: {
        pl: 'Słuchaj swojego wewnętrznego głosu przy podejmowaniu decyzji zawodowych — logika nie zawsze wystarczy. Informacje, których szukasz, mogą być ukryte pod powierzchnią — szukaj głębiej i czytaj między wierszami. Nie ujawniaj wszystkich swoich planów zbyt wcześnie. Cierpliwość i dyskrecja będą Twoimi sprzymierzeńcami w negocjacjach.',
        en: 'Listen to your inner voice when making career decisions — logic isn\'t always enough. Information you seek may be hidden beneath the surface — search deeper and read between the lines. Don\'t reveal all your plans too early. Patience and discretion will be your allies in negotiations.'
      },
      spiritual: {
        pl: 'Czas na pogłębienie duchowości przez medytację, kontemplację i słuchanie wewnętrznej mądrości. Sny mogą nieść ważne przesłania — prowadź dziennik snów i szukaj w nich wzorców. Arcykapłanka jest strażniczką ukrytej wiedzy, więc szukaj odpowiedzi wewnątrz siebie, nie na zewnątrz. Praktykuj ciszę i uważność.',
        en: 'Time to deepen spirituality through meditation, contemplation and listening to inner wisdom. Dreams may carry important messages — keep a dream journal and look for patterns. The High Priestess is guardian of hidden knowledge, so seek answers within yourself, not outside. Practice silence and mindfulness.'
      },
      health: {
        pl: 'Zwróć uwagę na sygnały ciała — często wie ono więcej niż umysł i próbuje Ci coś powiedzieć. Praktyki uważności, medytacja i joga pomogą w uzdrawianiu na głębokim poziomie. Zwróć szczególną uwagę na cykle hormonalne i rytmy biologiczne. Intuicyjna dieta może być skuteczniejsza niż sztywne plany żywieniowe.',
        en: 'Pay attention to body signals — it often knows more than the mind and is trying to tell you something. Mindfulness practices, meditation and yoga will help healing on a deep level. Pay special attention to hormonal cycles and biological rhythms. Intuitive eating may be more effective than rigid meal plans.'
      }
    },
    numerology: {
      pl: '2 - Liczba dualności, równowagi i recepcyjności. Połączenie przeciwieństw.',
      en: '2 - Number of duality, balance and receptivity. Union of opposites.'
    },
    element: 'Water',
    zodiac: 'Moon',
    timing: {
      pl: 'Poniedziałek, dzień Księżyca, pełnia lub nów księżyca.',
      en: 'Monday, Moon\'s day, full or new moon.'
    }
  },
  
  the_empress: {
    symbolism: {
      pl: 'Cesarzowa siedzi na tronie wśród bujnej natury, otoczona złotem i dojrzałą pszenicą. Korona z dwunastu gwiazd reprezentuje dwanaście znaków zodiaku. Symbol Wenus na tarczy wskazuje na miłość, piękno i płodność. Strumień wody symbolizuje przepływ emocji i życia.',
      en: 'The Empress sits on a throne amid lush nature, surrounded by gold and ripe wheat. Crown of twelve stars represents the twelve zodiac signs. Venus symbol on the shield indicates love, beauty and fertility. Water stream symbolizes flow of emotions and life.'
    },
    contexts: {
      love: {
        pl: 'Obfitość miłości i czułości otacza Cię teraz — to czas, by w pełni cieszyć się bliskością i zmysłowością. Jeśli jesteś w związku, pogłębiaj intymność przez czułe gesty i wspólne chwile. Dla singli ta karta obiecuje przyciągnięcie miłości pełnej ciepła i opiekuńczości. Macierzyńska energia Cesarzowej przypomina, że miłość wymaga pielęgnacji jak ogród.',
        en: 'Abundance of love and tenderness surrounds you now — it\'s time to fully enjoy closeness and sensuality. If in a relationship, deepen intimacy through tender gestures and shared moments. For singles, this card promises attracting love full of warmth and nurturing. The Empress\'s maternal energy reminds us that love requires tending like a garden.'
      },
      career: {
        pl: 'Kreatywność przyniesie sukces — to doskonały czas na projekty twórcze, które rozkwitną pod Twoją opieką. Dobre relacje z współpracownikami wzmocnią Twoją pozycję i otworzą nowe możliwości. Zainwestuj w estetykę i piękno w swojej pracy. Obfitość finansowa jest w zasięgu ręki, jeśli będziesz działać z pasją.',
        en: 'Creativity will bring success — this is an excellent time for creative projects that will flourish under your care. Good relationships with coworkers will strengthen your position and open new opportunities. Invest in aesthetics and beauty in your work. Financial abundance is within reach if you act with passion.'
      },
      spiritual: {
        pl: 'Połączenie z naturą i energią Matki Ziemi przyniesie głębokie uzdrowienie duchowe. Praktykuj rytuały płodności i obfitości — twórz intencje w zgodzie z cyklami natury. Celebracja kobiecości i twórczej siły w sobie jest kluczem do duchowego wzrostu. Spędź czas w ogrodzie, lesie lub nad wodą.',
        en: 'Connection with nature and Mother Earth energy will bring deep spiritual healing. Practice fertility and abundance rituals — set intentions in harmony with nature\'s cycles. Celebrating femininity and creative power within yourself is key to spiritual growth. Spend time in a garden, forest or near water.'
      },
      health: {
        pl: 'Zdrowie rozkwita — to okres płodności, witalności i naturalnej harmonii ciała. Kontakt z naturą leczy zarówno ciało, jak i duszę — spacery, ogrodnictwo czy kąpiele w naturze. Zadbaj o zmysłowe przyjemności: masaże, aromaterapia, zdrowa kuchnia. Ciało kobiety jest szczególnie wrażliwe na tę energię.',
        en: 'Health flourishes — this is a period of fertility, vitality and natural body harmony. Contact with nature heals both body and soul — walks, gardening or bathing in nature. Take care of sensory pleasures: massages, aromatherapy, healthy cuisine. The feminine body is particularly sensitive to this energy.'
      }
    },
    numerology: {
      pl: '3 - Liczba twórczości, ekspresji i płodności. Synteza dwójki w nową formę.',
      en: '3 - Number of creativity, expression and fertility. Synthesis of duality into new form.'
    },
    element: 'Earth',
    zodiac: 'Venus',
    timing: {
      pl: 'Piątek, dzień Wenus, wiosna i lato.',
      en: 'Friday, Venus\'s day, spring and summer.'
    }
  },
  
  the_emperor: {
    symbolism: {
      pl: 'Cesarz siedzi na kamiennym tronie zdobionym głowami baranów (znak Barana - przywództwo). Trzyma ankh (symbol życia) i kulę (władza). Góry w tle symbolizują stabilność i niezmienność jego autorytetu. Czerwona szata oznacza pasję i siłę działania.',
      en: 'The Emperor sits on a stone throne decorated with ram heads (Aries sign - leadership). He holds an ankh (symbol of life) and an orb (power). Mountains in the background symbolize stability and permanence of his authority. Red robe signifies passion and power of action.'
    },
    contexts: {
      love: {
        pl: 'Stabilność i bezpieczeństwo w związku — Cesarz daje poczucie oparcia i ochrony. Jeśli jesteś w związku, doceniaj strukturę i przewidywalność, ale uważaj na nadmierną kontrolę lub dominację. Dla singli ta karta sugeruje, by szukać partnera odpowiedzialnego i dojrzałego. Zdrowe granice wzmacniają miłość — nie bój się ich stawiać.',
        en: 'Stability and security in relationship — the Emperor provides a sense of support and protection. If in a relationship, appreciate structure and predictability, but beware of excessive control or domination. For singles, this card suggests seeking a responsible and mature partner. Healthy boundaries strengthen love — don\'t be afraid to set them.'
      },
      career: {
        pl: 'Przywództwo i autorytet to Twoje kluczowe atuty w tym okresie. Czas na budowanie struktury, organizacji i długoterminowej strategii. Twoja dyscyplina i konsekwencja przyniosą wymierne rezultaty. Rozważ awans na stanowisko kierownicze lub założenie własnej firmy — masz naturalną zdolność do zarządzania.',
        en: 'Leadership and authority are your key strengths in this period. Time for building structure, organization and long-term strategy. Your discipline and consistency will bring measurable results. Consider promotion to a management position or starting your own business — you have a natural ability to manage.'
      },
      spiritual: {
        pl: 'Duchowa dyscyplina i regularna praktyka to teraz Twoja droga do wzrostu. Struktury duchowe — stałe godziny medytacji, rytuały, dziennik — pomagają w pogłębianiu świadomości. Szukaj równowagi między kontrolą a przepływem. Archetyp Cesarza uczy, że prawdziwa władza duchowa pochodzi z wewnętrznego porządku.',
        en: 'Spiritual discipline and regular practice are your path to growth now. Spiritual structures — fixed meditation times, rituals, journaling — help deepen awareness. Seek balance between control and flow. The Emperor archetype teaches that true spiritual authority comes from inner order.'
      },
      health: {
        pl: 'Systematyczne podejście do zdrowia przyniesie najlepsze efekty — regularne ćwiczenia, zbilansowana dieta i stały rytm dnia. Budowanie silnego ciała wymaga dyscypliny i konsekwencji. Zwróć uwagę na kręgosłup, kości i stawy — to obszary związane z energią Cesarza. Siłownia i trening siłowy będą szczególnie korzystne.',
        en: 'Systematic approach to health will bring best results — regular exercise, balanced diet and steady daily rhythm. Building a strong body requires discipline and consistency. Pay attention to spine, bones and joints — these are areas connected to Emperor energy. Gym and strength training will be particularly beneficial.'
      }
    },
    numerology: {
      pl: '4 - Liczba stabilności, struktury i fundamentów. Cztery strony świata, cztery żywioły.',
      en: '4 - Number of stability, structure and foundations. Four directions, four elements.'
    },
    element: 'Fire',
    zodiac: 'Aries',
    timing: {
      pl: 'Wtorek, dzień Marsa, lub gdy Słońce jest w Baranie.',
      en: 'Tuesday, Mars\'s day, or when Sun is in Aries.'
    }
  },
  
  the_hierophant: {
    symbolism: {
      pl: 'Hierofant siedzi na tronie między dwoma kolumnami, symbolizującymi tradycję i wiedzę. Dwa klucze u jego stóp reprezentują klucze do królestwa niebieskiego - wiedzę jawną i tajemną. Trzech uczniów u stóp wskazuje na przekazywanie mądrości. Potrójna korona symbolizuje władzę nad trzema światami.',
      en: 'The Hierophant sits on a throne between two columns, symbolizing tradition and knowledge. Two keys at his feet represent the keys to the heavenly kingdom - exoteric and esoteric knowledge. Three disciples at his feet indicate the transmission of wisdom. Triple crown symbolizes power over three worlds.'
    },
    contexts: {
      love: {
        pl: 'Tradycyjne wartości w związku — ta karta może wskazywać na ślub, zaręczyny lub pogłębienie duchowego połączenia z partnerem. Czas na formalizację relacji lub szukanie mądrej rady u doświadczonych osób. Jeśli jesteś singlem, możesz spotkać kogoś w środowisku duchowym lub edukacyjnym. Szacunek i wspólne wartości są fundamentem trwałej miłości.',
        en: 'Traditional values in relationship — this card may indicate marriage, engagement or deepening spiritual connection with partner. Time to formalize the relationship or seek wise counsel from experienced people. If single, you may meet someone in a spiritual or educational environment. Respect and shared values are the foundation of lasting love.'
      },
      career: {
        pl: 'Mentorstwo i edukacja odgrywają teraz kluczową rolę w Twojej karierze. Szukaj nauczyciela, który poprowadzi Cię dalej, lub sam zostań mentorem dla innych. Instytucje i tradycyjne ścieżki kariery mogą być teraz korzystniejsze niż ryzykowne przedsięwzięcia. Certyfikaty, szkolenia i formalna edukacja wzmocnią Twoją pozycję.',
        en: 'Mentorship and education now play a key role in your career. Seek a teacher who will guide you further, or become a mentor yourself. Institutions and traditional career paths may now be more beneficial than risky ventures. Certificates, training and formal education will strengthen your position.'
      },
      spiritual: {
        pl: 'Połączenie z duchową tradycją — to czas na studia religijne, duchowe lub filozoficzne pod okiem doświadczonego nauczyciela. Znalezienie przewodnika duchowego może przyspieszyć Twój rozwój. Hierofant przypomina, że mądrość pokoleń jest cennym darem — nie odrzucaj jej w imię nowoczesności. Praktykuj rytuały, które łączą Cię z tradycją.',
        en: 'Connection with spiritual tradition — this is a time for religious, spiritual or philosophical studies under an experienced teacher. Finding a spiritual guide can accelerate your development. The Hierophant reminds us that generational wisdom is a precious gift — don\'t reject it in the name of modernity. Practice rituals that connect you with tradition.'
      },
      health: {
        pl: 'Tradycyjna medycyna i sprawdzone metody leczenia będą teraz najbardziej skuteczne. Skonsultuj się z doświadczonymi ekspertami i zaufaj ich wiedzy. Duchowy wymiar zdrowia jest równie ważny — modlitwa, medytacja czy rytuały uzdrawiające mogą wspomóc leczenie. Szukaj holistycznego podejścia łączącego ciało i ducha.',
        en: 'Traditional medicine and proven healing methods will be most effective now. Consult experienced experts and trust their knowledge. The spiritual dimension of health is equally important — prayer, meditation or healing rituals can support treatment. Seek a holistic approach connecting body and spirit.'
      }
    },
    numerology: {
      pl: '5 - Liczba zmiany i adaptacji w ramach tradycji. Most między materialnym a duchowym.',
      en: '5 - Number of change and adaptation within tradition. Bridge between material and spiritual.'
    },
    element: 'Earth',
    zodiac: 'Taurus',
    timing: {
      pl: 'Gdy Słońce jest w Byku, lub podczas świąt religijnych.',
      en: 'When Sun is in Taurus, or during religious holidays.'
    }
  },
  
  the_lovers: {
    symbolism: {
      pl: 'Adam i Ewa stoją przed Aniołem Rafaelem, symbolizującym uzdrowienie i jedność. Za Ewą drzewo z wężem (wiedza), za Adamem drzewo życia. Góra w tle reprezentuje aspiracje duchowe. Wybór między dwoma ścieżkami - świadomość lub nieświadomość.',
      en: 'Adam and Eve stand before Angel Raphael, symbolizing healing and unity. Behind Eve the tree with serpent (knowledge), behind Adam the tree of life. Mountain in background represents spiritual aspirations. Choice between two paths - consciousness or unconsciousness.'
    },
    contexts: {
      love: {
        pl: 'Głęboka miłość i harmonijne partnerstwo — ta karta zwiastuje ważny wybór w sprawach sercowych, który może zmienić całe Twoje życie. Zjednoczenie dusz i ciał na poziomie, który wykracza poza codzienność. Jeśli jesteś w związku, to czas pogłębienia więzi i świadomego wyboru partnera na nowo. Dla singli — los przygotowuje spotkanie, które poruszy Twoje serce.',
        en: 'Deep love and harmonious partnership — this card heralds an important choice in heart matters that may change your entire life. Union of souls and bodies at a level that transcends the everyday. If in a relationship, it\'s time to deepen bonds and consciously choose your partner anew. For singles — fate is preparing an encounter that will move your heart.'
      },
      career: {
        pl: 'Ważna decyzja zawodowa stoi przed Tobą — wybór między wartościami a korzyściami materialnymi. Partnerstwa biznesowe mogą okazać się kluczowe dla Twojego sukcesu. Kieruj się sercem, ale nie ignoruj rozumu. Ta karta przypomina, że najlepsze decyzje zawodowe są zgodne z Twoimi głębokimi przekonaniami.',
        en: 'An important career decision stands before you — choice between values and material benefits. Business partnerships may prove crucial for your success. Follow your heart but don\'t ignore reason. This card reminds that the best career decisions align with your deep convictions.'
      },
      spiritual: {
        pl: 'Integracja przeciwieństw w sobie — jasności i cienia, męskości i kobiecości, rozumu i intuicji. Stoisz przed wyborem duchowej ścieżki, który wymaga pełnego zaangażowania serca. Połączenie z boską miłością przyniesie odpowiedzi na najgłębsze pytania. Medytuj nad tym, co naprawdę kochasz i co jest Twoim powołaniem.',
        en: 'Integration of opposites within yourself — light and shadow, masculine and feminine, reason and intuition. You face a choice of spiritual path that requires full heart engagement. Connection with divine love will bring answers to deepest questions. Meditate on what you truly love and what is your calling.'
      },
      health: {
        pl: 'Równowaga między umysłem a ciałem jest teraz kluczowa — Twoje wybory żywieniowe i styl życia mają bezpośredni wpływ na samopoczucie. Uzdrawiająca moc miłości i bliskich relacji wspiera zdrowie bardziej, niż myślisz. Zadbaj o serce — zarówno w sensie fizycznym, jak i emocjonalnym. Decyzje zdrowotne podejmuj świadomie.',
        en: 'Balance between mind and body is now crucial — your nutritional choices and lifestyle directly affect wellbeing. The healing power of love and close relationships supports health more than you think. Take care of your heart — both physically and emotionally. Make health decisions consciously.'
      }
    },
    numerology: {
      pl: '6 - Liczba harmonii, miłości i odpowiedzialności. Wybór i konsekwencje.',
      en: '6 - Number of harmony, love and responsibility. Choice and consequences.'
    },
    element: 'Air',
    zodiac: 'Gemini',
    timing: {
      pl: 'Gdy Słońce jest w Bliźniętach, lub podczas ważnych decyzji życiowych.',
      en: 'When Sun is in Gemini, or during important life decisions.'
    }
  },
  
  the_chariot: {
    symbolism: {
      pl: 'Wojownik w zbroi prowadzi rydwan ciągniony przez dwa sfinksy - czarnego i białego, symbolizujących przeciwstawne siły. Baldachim z gwiazdami reprezentuje niebiańską ochronę. Miasto za nim to opuszczony świat komfortu. Wózek bez lejców - kontrola przez wolę, nie siłę.',
      en: 'Warrior in armor drives a chariot pulled by two sphinxes - black and white, symbolizing opposing forces. Canopy with stars represents heavenly protection. City behind him is the left world of comfort. Cart without reins - control through will, not force.'
    },
    contexts: {
      love: {
        pl: 'Determinacja w dążeniu do związku — Rydwan symbolizuje pokonywanie przeszkód razem z partnerem dzięki sile woli i odwadze. Jeśli jesteś w związku, wspólne wyzwania wzmocnią Waszą więź. Uważaj jednak na nadmierną kontrolę emocji — otwartość jest równie ważna jak siła. Dla singli to czas aktywnego poszukiwania miłości.',
        en: 'Determination in pursuing relationship — the Chariot symbolizes overcoming obstacles together with your partner through willpower and courage. If in a relationship, shared challenges will strengthen your bond. However, beware of excessive emotional control — openness is as important as strength. For singles, it\'s time for actively seeking love.'
      },
      career: {
        pl: 'Zwycięstwo i sukces zawodowy są w zasięgu ręki — Twoja determinacja i ambicja prowadzą prosto do celu. Awans, triumf w projekcie lub pokonanie konkurencji to realne możliwości. Nie zatrzymuj się na półdrogi — pełna koncentracja na celu przyniesie spektakularne rezultaty. Podróże służbowe mogą okazać się kluczowe.',
        en: 'Victory and professional success are within reach — your determination and ambition lead straight to the goal. Promotion, triumph in a project or beating competition are real possibilities. Don\'t stop halfway — full focus on the goal will bring spectacular results. Business travel may prove crucial.'
      },
      spiritual: {
        pl: 'Kontrola nad sprzecznymi siłami wewnętrznymi to teraz Twoje główne duchowe wyzwanie. Duchowa dyscyplina i wola prowadzą Cię na ścieżce duchowego wojownika. Naucz się harmonizować przeciwstawne energie w sobie — rozum i intuicję, siłę i łagodność. Medytacja w ruchu, tai chi czy joga dynamiczna wspomogą ten proces.',
        en: 'Control over conflicting inner forces is now your main spiritual challenge. Spiritual discipline and will guide you on the path of the spiritual warrior. Learn to harmonize opposing energies within — reason and intuition, strength and gentleness. Moving meditation, tai chi or dynamic yoga will support this process.'
      },
      health: {
        pl: 'Silna wola w pokonywaniu problemów zdrowotnych przyniesie efekty — to czas na intensywną aktywność fizyczną, sport i ruch. Energia i witalność są na wysokim poziomie, więc wykorzystaj je mądrze. Uważaj na przeciążenie i wypalenie — nawet wojownik potrzebuje odpoczynku. Zadbaj o układ nerwowy i nadnercza.',
        en: 'Strong will in overcoming health problems will bring results — this is a time for intense physical activity, sports and movement. Energy and vitality are at a high level, so use them wisely. Watch out for overload and burnout — even a warrior needs rest. Take care of the nervous system and adrenals.'
      }
    },
    numerology: {
      pl: '7 - Liczba duchowego zwycięstwa, mistycyzmu i wewnętrznej mocy.',
      en: '7 - Number of spiritual victory, mysticism and inner power.'
    },
    element: 'Water',
    zodiac: 'Cancer',
    timing: {
      pl: 'Gdy Słońce jest w Raku, lub gdy potrzebujesz determinacji.',
      en: 'When Sun is in Cancer, or when you need determination.'
    }
  },
  
  strength: {
    symbolism: {
      pl: 'Kobieta delikatnie zamyka paszczę lwa, pokazując, że prawdziwa siła jest łagodna. Znak nieskończoności nad głową symbolizuje wieczną moc ducha nad materią. Biała szata oznacza czystość intencji. Girlanda kwiatów łączy ich w harmonii.',
      en: 'Woman gently closes the lion\'s mouth, showing that true strength is gentle. Infinity sign above head symbolizes eternal power of spirit over matter. White robe signifies purity of intention. Garland of flowers connects them in harmony.'
    },
    contexts: {
      love: {
        pl: 'Miłość wymaga cierpliwości i łagodności, nie siły — ta karta uczy, że prawdziwa bliskość rodzi się ze współczucia, nie z dominacji. Jeśli jesteś w związku, oswajaj dzikość partnera z delikatnością i zrozumieniem. Dla singli to czas, by pracować nad własnymi emocjami przed wejściem w relację. Współczucie i akceptacja budują najgłębsze więzi.',
        en: 'Love requires patience and gentleness, not force — this card teaches that true closeness is born from compassion, not domination. If in a relationship, tame your partner\'s wildness with delicacy and understanding. For singles, it\'s time to work on your own emotions before entering a relationship. Compassion and acceptance build the deepest bonds.'
      },
      career: {
        pl: 'Cierpliwość i wytrwałość przynoszą sukces — łagodne przywództwo jest skuteczniejsze niż siła i przymus. Opanowanie emocji w pracy pozwoli Ci podejmować mądrzejsze decyzje. Nie wchodź w konflikty — rozwiązuj je dyplomacją i empatią. Twoja wewnętrzna siła inspiruje innych bardziej niż agresywne zarządzanie.',
        en: 'Patience and perseverance bring success — gentle leadership is more effective than force and coercion. Emotional control at work will allow you to make wiser decisions. Don\'t engage in conflicts — resolve them with diplomacy and empathy. Your inner strength inspires others more than aggressive management.'
      },
      spiritual: {
        pl: 'Opanowanie niższych instynktów przez wyższą świadomość to lekcja tej karty. Praktyka współczucia wobec siebie i innych jest kluczem do duchowego wzrostu. Wewnętrzna siła ducha przejawia się w łagodności, nie w twardości. Medytuj nad swoim wewnętrznym lwem — jakie instynkty potrzebują oswojenia?',
        en: 'Mastering lower instincts through higher consciousness is this card\'s lesson. Practice of compassion toward yourself and others is key to spiritual growth. Inner strength of spirit manifests in gentleness, not hardness. Meditate on your inner lion — what instincts need taming?'
      },
      health: {
        pl: 'Siła wewnętrzna w pokonywaniu choroby jest Twoim największym sprzymierzeńcem — wierz w zdolność ciała do regeneracji. Łagodne metody leczenia, takie jak joga, tai chi czy terapia dźwiękiem, mogą być skuteczniejsze niż agresywne podejście. Uzdrawiająca moc pozytywnego nastawienia i cierpliwości wspiera każdy proces zdrowienia.',
        en: 'Inner strength in overcoming illness is your greatest ally — believe in your body\'s ability to regenerate. Gentle healing methods like yoga, tai chi or sound therapy may be more effective than aggressive approaches. The healing power of positive attitude and patience supports every healing process.'
      }
    },
    numerology: {
      pl: '8 - Liczba nieskończoności, cykli i mocy. Równowaga między siłami.',
      en: '8 - Number of infinity, cycles and power. Balance between forces.'
    },
    element: 'Fire',
    zodiac: 'Leo',
    timing: {
      pl: 'Gdy Słońce jest w Lwie, lub gdy potrzebujesz wewnętrznej siły.',
      en: 'When Sun is in Leo, or when you need inner strength.'
    }
  },
  
  the_hermit: {
    symbolism: {
      pl: 'Starzec w szarej szacie stoi na szczycie góry, trzymając latarnię z sześcioramienną gwiazdą (Gwiazda Dawida). Laska symbolizuje autorytet i mądrość. Samotna postać na pustkowiu reprezentuje wewnętrzną podróż i poszukiwanie prawdy z dala od świata.',
      en: 'Old man in gray robe stands at mountain top, holding lantern with six-pointed star (Star of David). Staff symbolizes authority and wisdom. Solitary figure in wilderness represents inner journey and search for truth away from the world.'
    },
    contexts: {
      love: {
        pl: 'Czas na refleksję nad związkiem — Pustelnik zachęca do wycofania się i przemyślenia, czego naprawdę potrzebujesz w miłości. Samotność może być uzdrawiająca i potrzebna, by zyskać klarowność. Szukanie głębszego sensu w miłości wykracza poza powierzchowne atrakcje. Jeśli jesteś w związku, porozmawiaj szczerze o wartościach i celach.',
        en: 'Time for reflection on relationship — the Hermit encourages withdrawal and contemplation of what you truly need in love. Solitude can be healing and necessary to gain clarity. Seeking deeper meaning in love goes beyond superficial attractions. If in a relationship, talk honestly about values and goals.'
      },
      career: {
        pl: 'Potrzeba przemyślenia kariery w spokoju i samotności — to nie czas na pochopne decyzje. Praca w odosobnieniu może być niezwykle produktywna i pozwolić na głębokie skupienie. Szukaj mentora lub mądrego doradcy, który oświetli Twoją ścieżkę. Badania, analizy i pogłębianie ekspertyzy będą teraz najcenniejsze.',
        en: 'Need to rethink career in peace and solitude — this is not a time for hasty decisions. Working in seclusion can be incredibly productive and allow deep focus. Seek a mentor or wise advisor to illuminate your path. Research, analysis and deepening expertise will be most valuable now.'
      },
      spiritual: {
        pl: 'Głęboka medytacja i wewnętrzne poszukiwania prowadzą do prawdziwego oświecenia. Retreat duchowy lub okres wyciszenia pozwoli usłyszeć głos duszy. Światło mądrości oświetla ścieżkę — ale musisz być cierpliwy i nie szukać łatwych odpowiedzi. Archetyp Pustelnika uczy, że prawda objawia się w ciszy.',
        en: 'Deep meditation and inner searching lead to true enlightenment. Spiritual retreat or period of quiet will allow you to hear the voice of the soul. Light of wisdom illuminates the path — but you must be patient and not seek easy answers. The Hermit archetype teaches that truth reveals itself in silence.'
      },
      health: {
        pl: 'Czas na odpoczynek i regenerację — Twoje ciało i umysł potrzebują wyciszenia. Izolacja od stresu i hałasu codzienności może znacząco wspomóc uzdrawianie. Słuchanie wewnętrznej mądrości ciała jest ważniejsze niż kolejne badania. Medytacja, odosobnienie i kontakt z naturą leczą zarówno ciało, jak i duszę.',
        en: 'Time for rest and regeneration — your body and mind need quiet. Isolation from stress and daily noise can significantly support healing. Listening to the body\'s inner wisdom is more important than more tests. Meditation, seclusion and contact with nature heal both body and soul.'
      }
    },
    numerology: {
      pl: '9 - Liczba zakończenia cyklu, mądrości i wewnętrznego światła.',
      en: '9 - Number of cycle completion, wisdom and inner light.'
    },
    element: 'Earth',
    zodiac: 'Virgo',
    timing: {
      pl: 'Gdy Słońce jest w Pannie, lub podczas potrzeby samotności.',
      en: 'When Sun is in Virgo, or during need for solitude.'
    }
  },
  
  wheel_of_fortune: {
    symbolism: {
      pl: 'Koło z literami TARO/ROTA obraca się między czterema istotami (cztery żywioły, cztery ewangeliści). Sfinks na szczycie trzyma miecz sprawiedliwości. Anubis wznosi się, Tyfon opada - cykle wzlotów i upadków. Wąż symbolizuje mądrość schodząca na ziemię.',
      en: 'Wheel with letters TARO/ROTA turns between four beings (four elements, four evangelists). Sphinx at top holds sword of justice. Anubis rises, Typhon descends - cycles of ups and downs. Serpent symbolizes wisdom descending to earth.'
    },
    contexts: {
      love: {
        pl: 'Zmiana fortuny w miłości — los obraca koło i przynosi nowe możliwości sercowe, które mogą całkowicie odmienić Twoje życie uczuciowe. Cykle związku wchodzą w fazę pozytywnych zmian — przyjmij je z otwartym sercem. Jeśli jesteś singlem, niespodziewane spotkanie może zmienić wszystko. Pamiętaj, że zarówno dobre, jak i złe momenty są częścią cyklu.',
        en: 'Change of fortune in love — fate turns the wheel and brings new heart opportunities that may completely transform your love life. Relationship cycles enter a phase of positive changes — embrace them with an open heart. If single, an unexpected meeting may change everything. Remember that both good and bad moments are part of the cycle.'
      },
      career: {
        pl: 'Zwrot w karierze — szczęśliwy traf lub nieoczekiwana szansa mogą pojawić się znikąd. Cykle biznesowe działają teraz na Twoją korzyść — bądź gotowy do szybkiego działania. Nie przywiązuj się zbytnio do obecnej sytuacji, bo zmiana jest nieunikniona. Wykorzystaj korzystny moment, bo koło fortuny nie stoi w miejscu.',
        en: 'Career turning point — a lucky break or unexpected opportunity may appear from nowhere. Business cycles now work in your favor — be ready for quick action. Don\'t get too attached to the current situation, as change is inevitable. Take advantage of the favorable moment, as the wheel of fortune doesn\'t stand still.'
      },
      spiritual: {
        pl: 'Zrozumienie cyklicznej natury istnienia przynosi głęboki spokój i mądrość. Karma i jej działanie stają się bardziej widoczne — obserwuj wzorce powtarzające się w Twoim życiu. Akceptacja zmienności życia jest kluczem do duchowego pokoju. Medytuj nad koncepcją koła samsary i uwolnij się od przywiązania do wyników.',
        en: 'Understanding the cyclical nature of existence brings deep peace and wisdom. Karma and its workings become more visible — observe patterns repeating in your life. Acceptance of life\'s changeability is key to spiritual peace. Meditate on the concept of the wheel of samsara and free yourself from attachment to outcomes.'
      },
      health: {
        pl: 'Cykle zdrowotne wchodzą w fazę poprawy — czas wzmocnienia i regeneracji nadchodzi. Zmiana stylu życia, nawet niewielka, może przynieść zaskakująco pozytywne rezultaty. Obserwuj rytmy swojego ciała i dostosowuj aktywność do naturalnych cykli energii. Szczęśliwe zdarzenia mogą prowadzić do odkrycia skutecznej metody leczenia.',
        en: 'Health cycles enter an improvement phase — a time of strengthening and regeneration is coming. A lifestyle change, even small, can bring surprisingly positive results. Observe your body\'s rhythms and adjust activity to natural energy cycles. Lucky events may lead to discovering an effective treatment method.'
      }
    },
    numerology: {
      pl: '10 - Zakończenie i nowy początek. Powrót do jedności na wyższym poziomie.',
      en: '10 - Ending and new beginning. Return to unity at higher level.'
    },
    element: 'Fire',
    zodiac: 'Jupiter',
    timing: {
      pl: 'Czwartek, dzień Jowisza, lub podczas ważnych zmian życiowych.',
      en: 'Thursday, Jupiter\'s day, or during important life changes.'
    }
  },
  
  justice: {
    symbolism: {
      pl: 'Postać siedzi między dwoma kolumnami, trzymając miecz (prawdę i rozróżnienie) i wagę (równowagę). Kwadratowa korona symbolizuje jasność umysłu. Purpurowa zasłona oznacza ukryte prawa. Czerwona szata to działanie i pasja sprawiedliwości.',
      en: 'Figure sits between two pillars, holding sword (truth and discernment) and scales (balance). Square crown symbolizes clarity of mind. Purple veil signifies hidden laws. Red robe represents action and passion for justice.'
    },
    contexts: {
      love: {
        pl: 'Sprawiedliwość w związku — dawanie i branie muszą być w równowadze, by relacja mogła trwać. Prawda wychodzi na jaw i nie da się jej dłużej ignorować — szczerość jest teraz konieczna. Decyzje oparte na uczciwości i wzajemnym szacunku wzmocnią więź. Jeśli w relacji jest nierównowaga, czas ją naprawić.',
        en: 'Fairness in relationship — giving and taking must be balanced for the relationship to last. Truth comes to light and can no longer be ignored — honesty is now necessary. Decisions based on fairness and mutual respect will strengthen the bond. If there\'s imbalance in the relationship, it\'s time to fix it.'
      },
      career: {
        pl: 'Sprawy prawne lub etyczne decyzje wymagają Twojej uwagi — działaj uczciwie, nawet jeśli to trudniejsze. Sprawiedliwa ocena Twojej pracy przyniesie zasłużone rezultaty. Kontrakty i umowy powinny być teraz dokładnie przeanalizowane. Kariera oparta na etyce i uczciwości przyniesie długoterminowy sukces.',
        en: 'Legal matters or ethical decisions require your attention — act honestly, even if it\'s harder. Fair evaluation of your work will bring deserved results. Contracts and agreements should now be carefully analyzed. A career based on ethics and honesty will bring long-term success.'
      },
      spiritual: {
        pl: 'Karma w działaniu — zbierasz to, co zasiałeś, i widzisz konsekwencje swoich duchowych wyborów. Równowaga karmiczna wymaga od Ciebie uczciwości wobec siebie samego. Duchowa odpowiedzialność za swoje czyny i słowa jest teraz kluczowa. Medytuj nad koncepcją sprawiedliwości kosmicznej i prawem przyczyny i skutku.',
        en: 'Karma in action — you reap what you sow and see the consequences of your spiritual choices. Karmic balance requires honesty with yourself. Spiritual responsibility for your actions and words is now crucial. Meditate on the concept of cosmic justice and the law of cause and effect.'
      },
      health: {
        pl: 'Równowaga w zdrowiu — czas na uczciwą ocenę stanu zdrowia bez ukrywania się przed prawdą. Konsekwencje przeszłych wyborów zdrowotnych stają się teraz widoczne — zarówno pozytywne, jak i negatywne. Zrównoważona dieta, regularne badania i uczciwe podejście do własnych nawyków są kluczowe. Sprawiedliwość wobec własnego ciała oznacza dawanie mu tego, czego potrzebuje.',
        en: 'Balance in health — time for honest assessment of health condition without hiding from truth. Consequences of past health choices are now becoming visible — both positive and negative. Balanced diet, regular check-ups and honest approach to your habits are crucial. Justice toward your own body means giving it what it needs.'
      }
    },
    numerology: {
      pl: '11 - Liczba mistrzostwa i duchowej równowagi. Podwójna jedynka wymaga równowagi.',
      en: '11 - Number of mastery and spiritual balance. Double one requires balance.'
    },
    element: 'Air',
    zodiac: 'Libra',
    timing: {
      pl: 'Gdy Słońce jest w Wadze, lub podczas spraw prawnych.',
      en: 'When Sun is in Libra, or during legal matters.'
    }
  },
  
  the_hanged_man: {
    symbolism: {
      pl: 'Mężczyzna wisi do góry nogami na drzewie w kształcie litery T (Tau), z jedną nogą skrzyżowaną. Aureola wokół głowy symbolizuje oświecenie. Spokojny wyraz twarzy pokazuje dobrowolność poświęcenia. Drzewo żywe - życie trwa mimo pozornej stagnacji.',
      en: 'Man hangs upside down from T-shaped tree (Tau), with one leg crossed. Halo around head symbolizes enlightenment. Calm expression shows voluntary sacrifice. Living tree - life continues despite apparent stagnation.'
    },
    contexts: {
      love: {
        pl: 'Zmiana perspektywy na związek — Wisielec zachęca, by spojrzeć na relację z zupełnie innego kąta. Poświęcenie dla miłości może być konieczne, ale upewnij się, że jest dobrowolne i świadome. Cierpliwość przynosi głębsze zrozumienie partnera i samego siebie. Czasem trzeba odpuścić kontrolę, by miłość mogła się rozwinąć.',
        en: 'Change of perspective on relationship — the Hanged Man encourages looking at the relationship from a completely different angle. Sacrifice for love may be necessary, but make sure it\'s voluntary and conscious. Patience brings deeper understanding of your partner and yourself. Sometimes you need to let go of control for love to grow.'
      },
      career: {
        pl: 'Pauza i przemyślenie kariery — to nie jest czas na działanie, lecz na refleksję i patrzenie na swoją pracę z innego punktu widzenia. Czekanie przynosi mądrość, której nie daje pochopne działanie. Rozważ sabbatical lub okres wycofania z aktywnej kariery. Nowa perspektywa może ujawnić możliwości, których wcześniej nie widziałeś.',
        en: 'Pause and career reconsideration — this is not a time for action but for reflection and viewing your work from a different viewpoint. Waiting brings wisdom that hasty action doesn\'t. Consider a sabbatical or period of withdrawal from active career. A new perspective may reveal opportunities you hadn\'t seen before.'
      },
      spiritual: {
        pl: 'Duchowe poświęcenie i transformacja — Wisielec jest kartą głębokiej inicjacji duchowej. Nowa perspektywa na życie rodzi się, gdy puścisz kontrolę i oddasz się wyższej sile. Oświecenie przychodzi przez surrender, nie przez wysiłek. Medytuj w pozycji odwróconej lub praktykuj jogę — odwrócony punkt widzenia otwiera nowe wymiary świadomości.',
        en: 'Spiritual sacrifice and transformation — the Hanged Man is a card of deep spiritual initiation. A new perspective on life is born when you release control and surrender to a higher power. Enlightenment comes through surrender, not through effort. Meditate in inverted position or practice yoga — a reversed viewpoint opens new dimensions of consciousness.'
      },
      health: {
        pl: 'Czas zawieszenia i regeneracji — ciało potrzebuje przerwy od codziennego tempa życia. Alternatywne metody leczenia, takie jak akupunktura, refleksologia czy terapia wodna, mogą przynieść niespodziewane rezultaty. Cierpliwość w procesie zdrowienia jest kluczowa — nie przyspieszaj rekonwalescencji. Odpuść kontrolę nad ciałem i zaufaj naturalnym procesom.',
        en: 'Time of suspension and regeneration — the body needs a break from daily pace of life. Alternative healing methods like acupuncture, reflexology or water therapy may bring unexpected results. Patience in the healing process is crucial — don\'t rush recovery. Release control over the body and trust natural processes.'
      }
    },
    numerology: {
      pl: '12 - Liczba cyklu i poświęcenia. Dwanaście miesięcy, dwanaście apostołów.',
      en: '12 - Number of cycle and sacrifice. Twelve months, twelve apostles.'
    },
    element: 'Water',
    zodiac: 'Neptune',
    timing: {
      pl: 'Podczas pełni Księżyca lub gdy potrzebujesz nowej perspektywy.',
      en: 'During full Moon or when you need new perspective.'
    }
  },
  
  death: {
    symbolism: {
      pl: 'Szkielet na białym koniu niesie czarny sztandar z białą różą - symbol transformacji i odrodzenia. Pod kopytami leżą postacie z różnych warstw społecznych, pokazując, że zmiana jest nieunikniona dla wszystkich. Wschodzące słońce w tle obiecuje nowy początek.',
      en: 'A skeleton on a white horse carries a black banner with white rose - symbol of transformation and rebirth. Figures from various social strata lie beneath the hooves, showing that change is inevitable for everyone. Rising sun in background promises new beginning.'
    },
    contexts: {
      love: {
        pl: 'Koniec etapu w związku — transformacja, nie dosłowny koniec, otwiera drogę do głębszej i bardziej autentycznej miłości. Stare wzorce umierają, by zrobić miejsce nowemu — pozwól odejść temu, co już nie służy Waszej relacji. Jeśli jesteś singlem, porzuć dawne ideały partnera i otwórz się na coś zupełnie innego. Śmierć starego „ja" w miłości jest konieczna dla nowego początku.',
        en: 'End of phase in relationship — transformation, not literal end, opens the way to deeper and more authentic love. Old patterns die to make room for new — let go of what no longer serves your relationship. If single, abandon old partner ideals and open yourself to something completely different. Death of the old self in love is necessary for a new beginning.'
      },
      career: {
        pl: 'Radykalna zmiana zawodowa jest nieunikniona — koniec starego sposobu pracy otwiera drogę do lepszych możliwości. Transformacja kariery może być bolesna, ale prowadzi do spełnienia, którego nie dałaby kontynuacja dotychczasowej ścieżki. Nie trzymaj się kurczowo tego, co odchodzi. Zamknięcie jednego rozdziału jest warunkiem otwarcia następnego.',
        en: 'Radical career change is inevitable — the end of old ways of working opens the way to better opportunities. Career transformation may be painful but leads to fulfillment that continuing the old path wouldn\'t provide. Don\'t cling to what\'s departing. Closing one chapter is the condition for opening the next.'
      },
      spiritual: {
        pl: 'Duchowe odrodzenie i transformacja — ego umiera, by dusza mogła rozkwitnąć w pełni. To karta inicjacji i przejścia przez symboliczną śmierć ku nowemu życiu. Medytuj nad tym, co musisz puścić, by duchowo rosnąć. Rytuały przejścia, ceremonie zakończenia i świadome pożegnania wspomogą ten proces transformacji.',
        en: 'Spiritual rebirth and transformation — ego dies so the soul can fully flourish. This is a card of initiation and passage through symbolic death toward new life. Meditate on what you must release to grow spiritually. Rites of passage, completion ceremonies and conscious farewells will support this transformation process.'
      },
      health: {
        pl: 'Koniec starego stanu zdrowotnego — głęboka transformacja ciała zachodzi na poziomie komórkowym. Uzdrowienie przez puszczenie starych nawyków, toksycznych substancji i niezdrowych wzorców. Detoks, post oczyszczający lub radykalna zmiana diety mogą być teraz wskazane. Zaufaj procesowi — ciało wie, jak się odrodzić.',
        en: 'End of old health condition — deep body transformation occurs at the cellular level. Healing through releasing old habits, toxic substances and unhealthy patterns. Detox, cleansing fast or radical diet change may be indicated now. Trust the process — the body knows how to regenerate.'
      }
    },
    numerology: {
      pl: '13 - Liczba transformacji i śmierci starego. Często błędnie postrzegana jako pechowa.',
      en: '13 - Number of transformation and death of old. Often mistakenly seen as unlucky.'
    },
    element: 'Water',
    zodiac: 'Scorpio',
    timing: {
      pl: 'Gdy Słońce jest w Skorpionie, lub podczas wielkich zmian życiowych.',
      en: 'When Sun is in Scorpio, or during major life changes.'
    }
  },
  
  temperance: {
    symbolism: {
      pl: 'Anioł z dwoma kielichami przelewa wodę między nimi, symbolizując przepływ i równowagę. Jedna stopa na ziemi, druga w wodzie - połączenie świata materialnego i duchowego. Słońce na horyzoncie i ścieżka prowadząca ku górze - droga do oświecenia.',
      en: 'Angel with two cups pours water between them, symbolizing flow and balance. One foot on land, other in water - connection of material and spiritual worlds. Sun on horizon and path leading upward - road to enlightenment.'
    },
    contexts: {
      love: {
        pl: 'Harmonia i równowaga w związku — Wstrzemięźliwość uczy cierpliwego budowania więzi opartej na wzajemnym szacunku i kompromisie. Integracja różnic między partnerami wzmacnia relację zamiast ją dzielić. Jeśli jesteś singlem, pracuj nad równowagą wewnętrzną, zanim wejdziesz w nowy związek. Umiarkowanie w wyrażaniu emocji nie oznacza ich tłumienia.',
        en: 'Harmony and balance in relationship — Temperance teaches patient building of bonds based on mutual respect and compromise. Integration of differences between partners strengthens the relationship instead of dividing it. If single, work on inner balance before entering a new relationship. Moderation in expressing emotions doesn\'t mean suppressing them.'
      },
      career: {
        pl: 'Umiarkowane podejście do pracy przyniesie lepsze rezultaty niż skrajności — łącz różne umiejętności i perspektywy w jedną spójną całość. Cierpliwość w osiąganiu celów zawodowych jest kluczowa — nie przyspieszaj procesów, które wymagają czasu. Współpraca i kompromis będą skuteczniejsze niż rywalizacja. Znajdź złoty środek między ambicją a odpoczynkiem.',
        en: 'Moderate approach to work will bring better results than extremes — combine different skills and perspectives into one cohesive whole. Patience in achieving career goals is crucial — don\'t rush processes that require time. Cooperation and compromise will be more effective than competition. Find the golden mean between ambition and rest.'
      },
      spiritual: {
        pl: 'Duchowa alchemia — łączenie przeciwieństw w jedną harmonijną całość to droga do wewnętrznego pokoju. Ścieżka środka, znana z buddyzmu i wielu tradycji, jest teraz Twoim przewodnikiem. Integracja wszystkich aspektów bytu — cienia i światła, materii i ducha — prowadzi do duchowej dojrzałości. Praktykuj codzienną medytację równowagi.',
        en: 'Spiritual alchemy — combining opposites into one harmonious whole is the path to inner peace. The middle path, known from Buddhism and many traditions, is now your guide. Integration of all aspects of being — shadow and light, matter and spirit — leads to spiritual maturity. Practice daily balance meditation.'
      },
      health: {
        pl: 'Równowaga w zdrowiu jest teraz najważniejsza — umiarkowanie w diecie, ćwiczeniach i trybie życia przyniesie najlepsze efekty. Holistyczne uzdrawianie łączące ciało, umysł i ducha będzie szczególnie skuteczne. Unikaj skrajności w podejściu do zdrowia — ani nadmiernej surowości, ani pobłażliwości. Terapie integrujące, jak ajurweda czy medycyna chińska, mogą być pomocne.',
        en: 'Balance in health is now most important — moderation in diet, exercise and lifestyle will bring best results. Holistic healing combining body, mind and spirit will be particularly effective. Avoid extremes in health approach — neither excessive strictness nor indulgence. Integrative therapies like Ayurveda or Chinese medicine may be helpful.'
      }
    },
    numerology: {
      pl: '14 - Liczba integracji i duchowej alchemii. Połączenie 1 (wola) i 4 (stabilność).',
      en: '14 - Number of integration and spiritual alchemy. Combination of 1 (will) and 4 (stability).'
    },
    element: 'Fire',
    zodiac: 'Sagittarius',
    timing: {
      pl: 'Gdy Słońce jest w Strzelcu, lub gdy szukasz równowagi.',
      en: 'When Sun is in Sagittarius, or when seeking balance.'
    }
  },
  
  the_devil: {
    symbolism: {
      pl: 'Diabeł z rogami kozła, skrzydłami nietoperza i odwróconą gwiazdą. Para przykutych do piedestału - mogą się uwolnić, ale nie chcą. Pochodnia skierowana w dół - odwrócona energia. Łańcuchy luźne symbolizują dobrowolne zniewolenie.',
      en: 'Devil with goat horns, bat wings and inverted star. Couple chained to pedestal - they can free themselves but don\'t want to. Torch pointing down - inverted energy. Loose chains symbolize voluntary bondage.'
    },
    contexts: {
      love: {
        pl: 'Uzależnienie lub toksyczny związek — Diabeł ostrzega przed niezdrową dynamiką opartą na kontroli, zazdrości lub obsesji. Czas uwolnić się od wzorców, które Cię więzią — łańcuchy są luźne, możesz je zdjąć. Cień w relacji wymaga uwagi i uczciwej konfrontacji. Seksualność i namiętność mogą być piękne, ale nie gdy stają się narzędziem manipulacji.',
        en: 'Addiction or toxic relationship — the Devil warns against unhealthy dynamics based on control, jealousy or obsession. Time to free yourself from patterns that imprison you — the chains are loose, you can remove them. Shadow in relationship needs attention and honest confrontation. Sexuality and passion can be beautiful, but not when they become tools of manipulation.'
      },
      career: {
        pl: 'Zniewolenie przez pracę, pieniądze lub materializm — Diabeł wskazuje na pułapkę komfortu, z której trudno się wyrwać. Czas na przewartościowanie priorytetów i zapytanie siebie, czy złote kajdanki są warte Twojej wolności. Unikaj nieetycznych praktyk i pokus łatwego zysku. Prawdziwy sukces zawodowy nie wymaga sprzedawania duszy.',
        en: 'Bondage to work, money or materialism — the Devil points to a comfort trap that\'s hard to escape. Time to reevaluate priorities and ask yourself if golden handcuffs are worth your freedom. Avoid unethical practices and temptations of easy profit. True career success doesn\'t require selling your soul.'
      },
      spiritual: {
        pl: 'Konfrontacja z cieniem — najbardziej odważna praca duchowa wymaga zmierzenia się z własnymi ciemnymi stronami. Uzdrowienie poprzez akceptację mrocznych aspektów siebie, zamiast ich wypierania. Praca z podświadomością, terapia cienia i szczere spojrzenie w lustro są teraz kluczowe. Archetyp Diabła uczy, że to, czego się boimy, traci nad nami władzę, gdy to poznamy.',
        en: 'Confrontation with shadow — the most courageous spiritual work requires facing your own dark sides. Healing through accepting dark aspects of yourself rather than repressing them. Work with the subconscious, shadow therapy and honest look in the mirror are now crucial. The Devil archetype teaches that what we fear loses power over us when we come to know it.'
      },
      health: {
        pl: 'Uzależnienia wpływające na zdrowie — alkohol, papierosy, niezdrowe jedzenie czy inne substancje wymagają uczciwej konfrontacji. Czas na uwolnienie od niezdrowych nawyków, które kontrolują Twoje życie. Nie ignoruj objawów psychosomatycznych — lęk, stres i nierozwiązane emocje manifestują się w ciele. Szukaj profesjonalnej pomocy, jeśli czujesz, że sam sobie nie poradzisz.',
        en: 'Addictions affecting health — alcohol, cigarettes, unhealthy food or other substances require honest confrontation. Time to free yourself from unhealthy habits that control your life. Don\'t ignore psychosomatic symptoms — anxiety, stress and unresolved emotions manifest in the body. Seek professional help if you feel you can\'t manage alone.'
      }
    },
    numerology: {
      pl: '15 - Liczba magnetyzmu i więzów materialnych. Testy duchowe.',
      en: '15 - Number of magnetism and material bonds. Spiritual tests.'
    },
    element: 'Earth',
    zodiac: 'Capricorn',
    timing: {
      pl: 'Gdy Słońce jest w Koziorożcu, lub gdy czujesz się zniewolony.',
      en: 'When Sun is in Capricorn, or when feeling enslaved.'
    }
  },
  
  the_tower: {
    symbolism: {
      pl: 'Wieża uderzona piorunem symbolizuje nagłe objawienie lub zniszczenie fałszywych struktur. Spadające postacie to ego i iluzje. Korona spadająca ze szczytu reprezentuje upadek fałszywej władzy. 22 płomienie to ścieżki Drzewa Życia - duchowa transformacja przez chaos.',
      en: 'Tower struck by lightning symbolizes sudden revelation or destruction of false structures. Falling figures are ego and illusions. Crown falling from the top represents fall of false power. 22 flames are paths of the Tree of Life - spiritual transformation through chaos.'
    },
    contexts: {
      love: {
        pl: 'Nagła zmiana w związku — prawda wychodzi na jaw w sposób, który może być szokujący, ale ostatecznie uwalniający. Destrukcja fałszywych fundamentów relacji prowadzi do odbudowy na lepszych, bardziej autentycznych zasadach. Jeśli związek był oparty na iluzjach, teraz zostaną one zburzone. Dla singli to oczyszczenie z dawnych ran przed nową miłością.',
        en: 'Sudden change in relationship — truth comes to light in a way that may be shocking but ultimately liberating. Destruction of false relationship foundations leads to rebuilding on better, more authentic principles. If the relationship was based on illusions, they will now be shattered. For singles, this is cleansing from old wounds before new love.'
      },
      career: {
        pl: 'Nagły zwrot w karierze — upadek starych struktur, zwolnienie, bankructwo lub radykalna zmiana warunków pracy. Kryzys jako szansa na prawdziwą zmianę i uwolnienie się od tego, co Cię ograniczało. Nie próbuj ratować tego, co się rozpada — zamiast tego buduj od nowa na solidniejszych fundamentach. Elastyczność i adaptacja są teraz kluczowe.',
        en: 'Sudden career turn — fall of old structures, layoff, bankruptcy or radical change in working conditions. Crisis as opportunity for real change and freeing yourself from what limited you. Don\'t try to save what\'s falling apart — instead build anew on more solid foundations. Flexibility and adaptation are now crucial.'
      },
      spiritual: {
        pl: 'Duchowe przebudzenie przez wstrząs — to najbardziej gwałtowna forma oświecenia, gdy ego upada pod ciężarem prawdy. Prawdziwa wolność rodzi się przez destrukcję iluzji i fałszywych przekonań. Nie walcz z tym procesem — pozwól starem u odejść. Wieża przypomina, że prawdziwe oświecenie jest często bolesne, ale zawsze wyzwalające.',
        en: 'Spiritual awakening through shock — this is the most violent form of enlightenment, when ego falls under the weight of truth. True freedom is born through destruction of illusions and false beliefs. Don\'t fight this process — let the old go. The Tower reminds that true enlightenment is often painful but always liberating.'
      },
      health: {
        pl: 'Nagły problem zdrowotny wymagający natychmiastowej uwagi — nie ignoruj objawów i szukaj pomocy. Kryzys zdrowotny może jednak prowadzić do głębokiego uzdrowienia, jeśli potraktujesz go jako sygnał do radykalnej zmiany stylu życia. Stres i napięcie mogą manifestować się jako nagłe dolegliwości. Zadbaj o układ nerwowy i serce.',
        en: 'Sudden health issue requiring immediate attention — don\'t ignore symptoms and seek help. A health crisis can however lead to deep healing if you treat it as a signal for radical lifestyle change. Stress and tension may manifest as sudden ailments. Take care of the nervous system and heart.'
      }
    },
    numerology: {
      pl: '16 - Liczba upadku fałszywych struktur. 1+6=7 - mądrość przez zniszczenie.',
      en: '16 - Number of false structures falling. 1+6=7 - wisdom through destruction.'
    },
    element: 'Fire',
    zodiac: 'Mars',
    timing: {
      pl: 'Wtorek, dzień Marsa, lub podczas nagłych kryzysów.',
      en: 'Tuesday, Mars\'s day, or during sudden crises.'
    }
  },
  
  the_star: {
    symbolism: {
      pl: 'Naga kobieta wylewa wodę z dwóch dzbanów - jeden do jeziora (podświadomość), drugi na ziemię (świadomość). Osiem gwiazd symbolizuje nadzieję i niebiańskie przewodnictwo. Ibis na drzewie to Thoth, bóg mądrości. Spokój po burzy Wieży.',
      en: 'Naked woman pours water from two jugs - one to the lake (subconscious), other to land (consciousness). Eight stars symbolize hope and celestial guidance. Ibis on tree is Thoth, god of wisdom. Calm after Tower\'s storm.'
    },
    contexts: {
      love: {
        pl: 'Nadzieja na nową miłość świeci jasno jak gwiazda na nocnym niebie — to czas uzdrowienia ran sercowych i otwarcia się na autentyczne uczucia. Autentyczność i wrażliwość w związku są teraz Twoją największą siłą. Jeśli jesteś w związku, odnów poczucie magii i inspiracji w relacji. Dla singli to obietnica, że prawdziwa miłość jest bliżej, niż myślisz.',
        en: 'Hope for new love shines bright like a star in the night sky — this is a time of healing heart wounds and opening to authentic feelings. Authenticity and vulnerability in relationship are now your greatest strength. If in a relationship, renew the sense of magic and inspiration. For singles, it\'s a promise that true love is closer than you think.'
      },
      career: {
        pl: 'Inspiracja i nowe możliwości zawodowe otwierają się przed Tobą — optymizm w kwestii przyszłości jest teraz uzasadniony. Realizacja marzeń zawodowych jest w zasięgu ręki, jeśli zachowasz wiarę i konsekwencję. Kreatywne projekty, innowacje i wizjonerskie pomysły będą szczególnie udane. Gwiazda wskazuje na uznanie i sukces po okresie trudności.',
        en: 'Inspiration and new career possibilities open before you — optimism about the future is now justified. Realization of career dreams is within reach if you maintain faith and consistency. Creative projects, innovations and visionary ideas will be particularly successful. The Star indicates recognition and success after a period of difficulty.'
      },
      spiritual: {
        pl: 'Duchowe uzdrowienie i odnowa po trudnym okresie — Gwiazda jest kartą nadziei i łaski kosmicznej. Połączenie z wyższym Ja i duchowymi przewodnikami jest teraz wyjątkowo silne. Błogosławieństwo kosmosu spływa na Ciebie — przyjmij je z wdzięcznością. Medytuj pod gwiazdami i otwórz się na inspirację z wyższych wymiarów.',
        en: 'Spiritual healing and renewal after a difficult period — the Star is a card of hope and cosmic grace. Connection with Higher Self and spiritual guides is now exceptionally strong. Blessing of the cosmos flows to you — receive it with gratitude. Meditate under the stars and open yourself to inspiration from higher dimensions.'
      },
      health: {
        pl: 'Uzdrowienie i regeneracja przychodzą naturalnie — nadzieja na poprawę zdrowia jest w pełni uzasadniona. Terapie holistyczne, praca z energią i duchowe uzdrawianie będą teraz szczególnie skuteczne. Woda ma teraz moc oczyszczającą — kąpiele lecznicze, picie czystej wody i hydroterapia pomogą. Twoje ciało odzyskuje siłę i harmonię.',
        en: 'Healing and regeneration come naturally — hope for health improvement is fully justified. Holistic therapies, energy work and spiritual healing will be particularly effective now. Water now has cleansing power — healing baths, drinking pure water and hydrotherapy will help. Your body is regaining strength and harmony.'
      }
    },
    numerology: {
      pl: '17 - Liczba nadziei i niebiańskiego przewodnictwa. Uzdrowienie po ciemności.',
      en: '17 - Number of hope and celestial guidance. Healing after darkness.'
    },
    element: 'Air',
    zodiac: 'Aquarius',
    timing: {
      pl: 'Gdy Słońce jest w Wodniku, lub podczas duchowej odnowy.',
      en: 'When Sun is in Aquarius, or during spiritual renewal.'
    }
  },
  
  the_moon: {
    symbolism: {
      pl: 'Księżyc z twarzą patrzy na dwa wilki (lub psa i wilka - oswojone i dzikie instynkty). Rak wyłania się z wody symbolizując wydobywanie treści z podświadomości. Dwie wieże wyznaczają granicę między znanym a nieznanym. Droga prowadzi przez ciemność.',
      en: 'Moon with face looks at two wolves (or dog and wolf - tamed and wild instincts). Crayfish emerges from water symbolizing bringing content from subconscious. Two towers mark boundary between known and unknown. Path leads through darkness.'
    },
    contexts: {
      love: {
        pl: 'Ukryte emocje i lęki w związku mogą zaburzać percepcję — Księżyc ostrzega, by nie ufać wszystkiemu, co widzisz na powierzchni. Intuicja jest teraz ważniejsza niż logika, ale uważaj na iluzje i projekcje własnych lęków na partnera. Jeśli czujesz niepokój w relacji, zbadaj, czy jego źródłem jest rzeczywistość czy Twoja podświadomość. Sny mogą ujawnić prawdziwe uczucia.',
        en: 'Hidden emotions and fears in relationship may distort perception — the Moon warns not to trust everything you see on the surface. Intuition is now more important than logic, but beware of illusions and projecting your own fears onto your partner. If you feel anxiety in the relationship, examine whether its source is reality or your subconscious. Dreams may reveal true feelings.'
      },
      career: {
        pl: 'Niejasna sytuacja zawodowa — rzeczy mogą nie być tym, czym się wydają, więc nie podejmuj pochopnych decyzji. Zaufaj intuicji, ale weryfikuj informacje z wielu źródeł. Plotki, niedomówienia i ukryte agendy mogą komplikować środowisko pracy. Bądź cierpliwy — jasność nadejdzie, gdy minie faza niepewności. Unikaj podpisywania ważnych umów w tym okresie.',
        en: 'Unclear professional situation — things may not be what they seem, so don\'t make hasty decisions. Trust intuition but verify information from multiple sources. Gossip, innuendos and hidden agendas may complicate the work environment. Be patient — clarity will come when the phase of uncertainty passes. Avoid signing important contracts during this period.'
      },
      spiritual: {
        pl: 'Głęboka praca z podświadomością jest teraz Twoim głównym duchowym zadaniem. Sny jako przewodnicy — prowadź dziennik snów i analizuj powtarzające się symbole. Podróż przez ciemną noc duszy jest bolesna, ale prowadzi do najgłębszego oświecenia. Medytuj przy świetle księżyca i pracuj z archetypami cienia.',
        en: 'Deep work with the subconscious is now your main spiritual task. Dreams as guides — keep a dream journal and analyze recurring symbols. Journey through the dark night of the soul is painful but leads to the deepest enlightenment. Meditate by moonlight and work with shadow archetypes.'
      },
      health: {
        pl: 'Ukryte problemy zdrowotne mogą teraz wyjść na powierzchnię — psychosomatyka i nierozwiązane emocje manifestują się w ciele. Słuchaj ciała i intuicji zamiast ignorować subtelne sygnały. Zaburzenia snu, lęki i wahania nastroju wymagają uwagi. Terapia, praca z ciałem i techniki relaksacyjne pomogą przywrócić równowagę psychiczną.',
        en: 'Hidden health issues may now surface — psychosomatics and unresolved emotions manifest in the body. Listen to body and intuition instead of ignoring subtle signals. Sleep disorders, anxiety and mood swings need attention. Therapy, bodywork and relaxation techniques will help restore mental balance.'
      }
    },
    numerology: {
      pl: '18 - Liczba iluzji i cykli księżycowych. Podróż przez nieznane.',
      en: '18 - Number of illusion and lunar cycles. Journey through unknown.'
    },
    element: 'Water',
    zodiac: 'Pisces',
    timing: {
      pl: 'Gdy Słońce jest w Rybach, lub podczas nowiu księżyca.',
      en: 'When Sun is in Pisces, or during new moon.'
    }
  },
  
  the_sun: {
    symbolism: {
      pl: 'Słońce z ludzką twarzą emanuje ciepłem i radością. Nagie dziecko na białym koniu symbolizuje niewinność i wolność. Słoneczniki zwracają się ku światłu jak my ku prawdzie. Mur w tle to granica między świadomym a nieświadomym - przekroczona.',
      en: 'Sun with human face emanates warmth and joy. Naked child on white horse symbolizes innocence and freedom. Sunflowers turn toward light as we turn toward truth. Wall in background is boundary between conscious and unconscious - crossed.'
    },
    contexts: {
      love: {
        pl: 'Radość i szczęście w miłości — Słońce przynosi jasność uczuć, ciepło i wzajemne wsparcie w związku. To jedna z najlepszych kart dla relacji, zapowiadająca okres harmonii i wspólnej radości. Jeśli jesteś w związku, cieszcie się sobą nawzajem i celebrujcie miłość na co dzień. Dla singli ta karta obiecuje spotkanie osoby, która rozświetli Twoje życie.',
        en: 'Joy and happiness in love — the Sun brings clarity of feelings, warmth and mutual support in relationship. This is one of the best cards for relationships, heralding a period of harmony and shared joy. If in a relationship, enjoy each other and celebrate love daily. For singles, this card promises meeting someone who will brighten your life.'
      },
      career: {
        pl: 'Sukces i uznanie w pracy — jasność w celach zawodowych pozwala Ci pewnie kroczyć naprzód. Energia i entuzjazm prowadzą do powodzenia we wszystkich przedsięwzięciach. To doskonały czas na prezentacje, negocjacje i publiczne wystąpienia. Twoja pewność siebie i optymizm przyciągają ludzi i możliwości jak magnes.',
        en: 'Success and recognition at work — clarity in career goals allows you to stride forward confidently. Energy and enthusiasm lead to success in all ventures. This is an excellent time for presentations, negotiations and public appearances. Your confidence and optimism attract people and opportunities like a magnet.'
      },
      spiritual: {
        pl: 'Oświecenie i duchowa radość — połączenie z prawdziwym Ja jest teraz silne i autentyczne. Życie w świetle oznacza akceptację siebie w pełni, bez masek i udawania. Radość jest Twoją naturalną duchową częstotliwością — nie musisz jej szukać na zewnątrz. Praktykuj wdzięczność i celebruj każdy dzień jako dar.',
        en: 'Enlightenment and spiritual joy — connection with true Self is now strong and authentic. Living in the light means accepting yourself fully, without masks or pretense. Joy is your natural spiritual frequency — you don\'t need to seek it outside. Practice gratitude and celebrate each day as a gift.'
      },
      health: {
        pl: 'Witalność i energia na najwyższym poziomie — Słońce przynosi doskonałe zdrowie i siłę życiową. Słońce i radość leczą zarówno ciało, jak i ducha — spędzaj czas na zewnątrz i korzystaj z naturalnego światła. Aktywności na świeżym powietrzu, sport i zabawa wzmocnią kondycję. Witamina D i ekspozycja na słońce będą teraz szczególnie ważne.',
        en: 'Vitality and energy at the highest level — the Sun brings excellent health and life force. Sun and joy heal both body and spirit — spend time outdoors and benefit from natural light. Outdoor activities, sports and play will boost fitness. Vitamin D and sun exposure will be particularly important now.'
      }
    },
    numerology: {
      pl: '19 - Liczba sukcesu i spełnienia. Połączenie 1 (początek) i 9 (zakończenie).',
      en: '19 - Number of success and fulfillment. Combination of 1 (beginning) and 9 (completion).'
    },
    element: 'Fire',
    zodiac: 'Sun',
    timing: {
      pl: 'Niedziela, dzień Słońca, lub gdy wszystko idzie dobrze.',
      en: 'Sunday, Sun\'s day, or when everything goes well.'
    }
  },
  
  judgement: {
    symbolism: {
      pl: 'Archanioł Gabriel dmie w trąbę, budząc umarłych z grobów. Rodziny wstają z morza (podświadomość). Góry w tle to wyzwania duchowe. Sztandar z krzyżem - łączenie horyzontalne (ludzkie) i wertykalne (boskie). Ostateczne rozliczenie.',
      en: 'Archangel Gabriel blows trumpet, awakening dead from graves. Families rise from sea (subconscious). Mountains in background are spiritual challenges. Banner with cross - horizontal (human) and vertical (divine) connection. Final accounting.'
    },
    contexts: {
      love: {
        pl: 'Odrodzenie związku — Sąd oznacza przebaczenie, oczyszczenie i nowy początek w miłości na wyższym poziomie świadomości. Powołanie do głębszej miłości wymaga od Ciebie odwagi, by zostawić przeszłość za sobą. Jeśli jesteś w związku, to czas na odnowienie przysięg i wspólne spojrzenie w przyszłość. Dla singli — dawne relacje mogą powrócić w oczyszczonej formie.',
        en: 'Relationship rebirth — Judgement means forgiveness, purification and a new beginning in love at a higher level of consciousness. Calling to deeper love requires courage to leave the past behind. If in a relationship, it\'s time to renew vows and look together toward the future. For singles — past relationships may return in a purified form.'
      },
      career: {
        pl: 'Powołanie zawodowe objawia się z pełną mocą — ocena przeszłych wyborów pozwala zrozumieć, dokąd naprawdę zmierzasz. Czas na wielką zmianę kariery zgodną z Twoim prawdziwym przeznaczeniem. Rozliczenie z przeszłymi projektami otwiera drogę do nowych, bardziej sensownych przedsięwzięć. Słuchaj wewnętrznego wezwania.',
        en: 'Professional calling reveals itself with full power — assessment of past choices helps understand where you\'re truly heading. Time for major career change aligned with your true destiny. Settling accounts with past projects opens the way to new, more meaningful ventures. Listen to the inner calling.'
      },
      spiritual: {
        pl: 'Duchowe przebudzenie i odrodzenie na najgłębszym poziomie — wezwanie do wyższego celu jest teraz niemożliwe do zignorowania. Rozliczenie karmiczne podsumowuje Twoją duchową podróż i wskazuje nowy kierunek. Rytuały odrodzenia, inicjacje i ceremonię przejścia mogą teraz być szczególnie potężne. Odpowiedz na wezwanie duszy bez wahania.',
        en: 'Spiritual awakening and rebirth at the deepest level — the call to higher purpose is now impossible to ignore. Karmic accounting summarizes your spiritual journey and points to a new direction. Rebirth rituals, initiations and rites of passage can now be particularly powerful. Answer the soul\'s calling without hesitation.'
      },
      health: {
        pl: 'Uzdrowienie na głębokim, często nieoczekiwanym poziomie — odrodzenie ciała i ducha jest teraz możliwe. Transformacja zdrowotna może obejmować radykalną zmianę diety, trybu życia lub podejścia do zdrowia. Terapie energetyczne, dźwiękowe i duchowe mogą przynieść przełom. Twoje ciało odpowiada na wezwanie do odrodzenia — wspieraj ten proces świadomie.',
        en: 'Healing on a deep, often unexpected level — rebirth of body and spirit is now possible. Health transformation may include radical change in diet, lifestyle or approach to health. Energy, sound and spiritual therapies may bring a breakthrough. Your body responds to the call for rebirth — support this process consciously.'
      }
    },
    numerology: {
      pl: '20 - Liczba przebudzenia i transcendencji. Koniec cyklu dwudziestki.',
      en: '20 - Number of awakening and transcendence. End of twenty cycle.'
    },
    element: 'Fire',
    zodiac: 'Pluto',
    timing: {
      pl: 'Podczas wielkich życiowych decyzji lub duchowych przebudzeń.',
      en: 'During major life decisions or spiritual awakenings.'
    }
  },
  
  the_world: {
    symbolism: {
      pl: 'Tancerka w wieńcu laurowym, trzymająca dwie różdżki (równowaga energii). Wieniec to jajo kosmiczne, sukces i spełnienie. Cztery istoty w rogach (cztery żywioły) - integracja wszystkiego. Podróż Głupca dobiegła końca - i zaczyna się od nowa.',
      en: 'Dancer in laurel wreath, holding two wands (balance of energies). Wreath is cosmic egg, success and fulfillment. Four creatures in corners (four elements) - integration of everything. Fool\'s journey ends - and begins again.'
    },
    contexts: {
      love: {
        pl: 'Pełnia w miłości — Świat oznacza zakończenie jednego cyklu i rozpoczęcie nowego na wyższym poziomie. Harmonijny związek oparty na pełnej integracji wszystkich aspektów relacji — emocjonalnego, intelektualnego, fizycznego i duchowego. Jeśli jesteś w związku, to czas celebracji i wdzięczności za wspólną drogę. Dla singli — pełnia wewnętrzna przyciąga pełnię w miłości.',
        en: 'Fulfillment in love — the World means completion of one cycle and beginning of a new one at a higher level. Harmonious relationship based on full integration of all aspects — emotional, intellectual, physical and spiritual. If in a relationship, it\'s time for celebration and gratitude for the shared journey. For singles — inner completeness attracts completeness in love.'
      },
      career: {
        pl: 'Osiągnięcie zawodowych celów — sukces i uznanie koronują Twoje wysiłki i poświęcenie. Zakończenie projektu otwiera drzwi do nowych, jeszcze większych wyzwań i możliwości. Świat jest otwarty — rozważ ekspansję międzynarodową lub nowe terytoria zawodowe. Celebruj swoje osiągnięcia, ale nie zatrzymuj się — kolejny cykl już się zaczyna.',
        en: 'Achievement of career goals — success and recognition crown your efforts and dedication. Project completion opens doors to new, even greater challenges and opportunities. The world is open — consider international expansion or new professional territories. Celebrate your achievements, but don\'t stop — the next cycle is already beginning.'
      },
      spiritual: {
        pl: 'Duchowe spełnienie i integracja — jedność ze wszystkim co istnieje jest teraz dostępna przez głęboką praktykę i otwarte serce. Koniec i początek drogi — Podróż Głupca zatacza pełne koło i zaczyna się od nowa na wyższym poziomie świadomości. Poczucie kosmicznej harmonii i przynależności do większej całości. Praktykuj wdzięczność za każdy aspekt swojej duchowej podróży.',
        en: 'Spiritual fulfillment and integration — oneness with everything that exists is now accessible through deep practice and open heart. End and beginning of the path — the Fool\'s Journey comes full circle and begins again at a higher level of consciousness. Sense of cosmic harmony and belonging to a greater whole. Practice gratitude for every aspect of your spiritual journey.'
      },
      health: {
        pl: 'Pełnia zdrowia — integracja ciała, umysłu i ducha osiąga harmonijną równowagę. Kompletne uzdrowienie jest teraz możliwe, jeśli pracujesz ze wszystkimi aspektami swojego bytu. Taniec, ruch ekspresyjny i aktywności integrujące ciało z umysłem będą szczególnie korzystne. Celebruj swoje ciało i jego zdolność do regeneracji.',
        en: 'Full health — integration of body, mind and spirit reaches harmonious balance. Complete healing is now possible if you work with all aspects of your being. Dance, expressive movement and activities integrating body with mind will be particularly beneficial. Celebrate your body and its ability to regenerate.'
      }
    },
    numerology: {
      pl: '21 - Liczba kosmicznej świadomości i kompletności. Trzy razy siedem (duchowa perfekcja).',
      en: '21 - Number of cosmic consciousness and completeness. Three times seven (spiritual perfection).'
    },
    element: 'Earth',
    zodiac: 'Saturn',
    timing: {
      pl: 'Sobota, dzień Saturna, lub przy osiągnięciu ważnego celu.',
      en: 'Saturday, Saturn\'s day, or upon achieving important goal.'
    }
  }
};

// ============================================================================
// MINOR ARCANA - WANDS (14 cards)
// ============================================================================

export const wandsSymbolism: Record<string, CardSymbolismData> = {
  ace_of_wands: {
    symbolism: {
      pl: 'Dłoń wyłaniająca się z chmury dzierży rozwijającą się różdżkę - symbol nowej energii i potencjału. Zielone liście wskazują na wzrost i płodność. Krajobraz w tle sugeruje nowe terytoria do odkrycia. Zamek na wzgórzu to cel do osiągnięcia.',
      en: 'A hand emerging from a cloud holds a sprouting wand - symbol of new energy and potential. Green leaves indicate growth and fertility. The landscape in the background suggests new territories to discover. Castle on the hill is a goal to achieve.'
    },
    contexts: {
      love: {
        pl: 'Nowa pasja i pociąg — As Różdżek zapowiada ekscytujące emocje, które mogą zmienić Twoje życie uczuciowe. W związku to moment, by odnowić płomień i spróbować czegoś zupełnie nowego razem. Dla singli oznacza nagłe, elektryzujące spotkanie, które rozpali serce. Zaufaj tej iskrze — autentyczna pasja jest fundamentem trwałej miłości.',
        en: 'New passion and attraction — the Ace of Wands heralds exciting emotions that can transform your love life. In a relationship, it\'s a moment to rekindle the flame and try something entirely new together. For singles, it signals a sudden, electrifying encounter that ignites the heart. Trust this spark — authentic passion is the foundation of lasting love.'
      },
      career: {
        pl: 'Nowy projekt lub pomysł biznesowy pełen twórczej inspiracji — to idealny moment na działanie i realizację wizji. As Różdżek wskazuje na przełom, który może otworzyć zupełnie nowe ścieżki zawodowe. Podejmij ryzyko i zainwestuj w swoje pomysły, bo energia tej karty sprzyja śmiałym inicjatywom. Uważaj jednak, by nie rozpraszać się zbyt wieloma projektami naraz.',
        en: 'A new project or business idea full of creative inspiration — this is the perfect moment to act and realize your vision. The Ace of Wands points to a breakthrough that can open entirely new career paths. Take risks and invest in your ideas, as this card\'s energy favors bold initiatives. Be careful not to scatter your focus across too many projects at once.'
      },
      spiritual: {
        pl: 'Duchowe przebudzenie i nowa energia — As Różdżek to powołanie do działania, kreatywna iskra duszy, która zaprasza do odkrywania nowych wymiarów duchowości. Zacznij nową praktykę medytacyjną lub twórczą, która połączy Cię z wewnętrznym ogniem. To czas na odważne kroki na ścieżce rozwoju — Twoja dusza jest gotowa na transformację.',
        en: 'Spiritual awakening and new energy — the Ace of Wands is a call to action, a creative spark of the soul inviting you to explore new dimensions of spirituality. Begin a new meditative or creative practice that connects you with your inner fire. This is a time for bold steps on your development path — your soul is ready for transformation.'
      },
      health: {
        pl: 'Wzrost energii i witalności — As Różdżek zwiastuje nowy początek zdrowotny pełen dynamizmu. To doskonały czas na rozpoczęcie nowej aktywności fizycznej, która rozpali Twój metabolizm i wzmocni ciało. Skup się na ćwiczeniach, które sprawiają radość — taniec, bieganie, sztuki walki. Unikaj jednak przesady — stopniowo zwiększaj intensywność.',
        en: 'Increase in energy and vitality — the Ace of Wands heralds a new health beginning full of dynamism. It\'s an excellent time to start a new physical activity that ignites your metabolism and strengthens the body. Focus on exercises that bring joy — dance, running, martial arts. Avoid overdoing it though — gradually increase intensity.'
      }
    },
    element: 'Fire',
    timing: {
      pl: 'Wiosna, początek projektu, gdy czujesz przypływ energii.',
      en: 'Spring, project beginning, when you feel energy surge.'
    }
  },
  
  two_of_wands: {
    symbolism: {
      pl: 'Mężczyzna trzyma glob ziemski, patrząc w dal z murów zamku. Jedna różdżka w ręku, druga przymocowana do muru. Morze i góry - możliwości czekające na odkrycie. Decyzja o dalszej drodze.',
      en: 'Man holds globe, looking into distance from castle walls. One wand in hand, another attached to wall. Sea and mountains - possibilities waiting to be discovered. Decision about the path ahead.'
    },
    contexts: {
      love: {
        pl: 'Planowanie przyszłości związku — Dwójka Różdżek zaprasza do wspólnego tworzenia wizji na nadchodzące lata. Rozważ, czego naprawdę pragniesz w relacji i czy obecny partner podziela Twoje marzenia. Dla singli to czas eksploracji opcji romantycznych z szeroką perspektywą. Partnerstwo, które daje siłę, zaczyna się od wspólnych celów.',
        en: 'Planning your relationship\'s future — the Two of Wands invites you to co-create a vision for years ahead. Consider what you truly desire in a relationship and whether your current partner shares your dreams. For singles, this is a time to explore romantic options with a broad perspective. A partnership that empowers starts with shared goals.'
      },
      career: {
        pl: 'Planowanie ekspansji i wizja przyszłości biznesowej — Dwójka Różdżek wskazuje na strategiczne partnerstwa, które mogą otworzyć globalne możliwości. To czas na odważne plany i wyjście poza strefę komfortu zawodowego. Rozważ nowe rynki, współprace międzynarodowe lub innowacyjne podejście do biznesu. Klucz to długoterminowe myślenie.',
        en: 'Planning expansion and envisioning your business future — the Two of Wands points to strategic partnerships that can unlock global opportunities. This is a time for bold plans and stepping beyond your professional comfort zone. Consider new markets, international collaborations, or innovative business approaches. The key is long-term thinking.'
      },
      spiritual: {
        pl: 'Wizja duchowej ścieżki — Dwójka Różdżek zachęca do planowania duchowego rozwoju z szeroką perspektywą. Świat czeka na odkrycie, a Twoja dusza jest gotowa na nowe doświadczenia. Rozważ podróż duchową, retreat lub zgłębienie tradycji, która Cię fascynuje. Stojąc na progu nowego etapu, zaufaj swojej wewnętrznej mapie.',
        en: 'Vision of your spiritual path — the Two of Wands encourages planning spiritual development with a broad perspective. The world awaits discovery, and your soul is ready for new experiences. Consider a spiritual journey, retreat, or exploring a tradition that fascinates you. Standing at the threshold of a new chapter, trust your inner map.'
      },
      health: {
        pl: 'Planowanie celów zdrowotnych z długoterminową wizją wellness — Dwójka Różdżek zachęca do stworzenia kompleksowego planu zdrowotnego. Rozważ nowe metody dbania o siebie i wyznacz realistyczne cele na najbliższe miesiące. Zdrowie to maraton, nie sprint — zaplanuj mądrze i bądź konsekwentny w działaniu.',
        en: 'Planning health goals with a long-term wellness vision — the Two of Wands encourages creating a comprehensive health plan. Consider new self-care methods and set realistic goals for the coming months. Health is a marathon, not a sprint — plan wisely and be consistent in your actions.'
      }
    },
    element: 'Fire',
    zodiac: 'Mars in Aries'
  },
  
  three_of_wands: {
    symbolism: {
      pl: 'Kupiec patrzy na statki płynące do portu. Trzy różdżki wbite w ziemię. Płaszcz z wzorem oznaczającym sukces. Perspektywa z klifu - szeroki widok na możliwości. Oczekiwanie na wyniki podjętych działań.',
      en: 'Merchant watches ships sailing to port. Three wands planted in ground. Cloak with pattern signifying success. Perspective from cliff - wide view of possibilities. Awaiting results of taken actions.'
    },
    contexts: {
      love: {
        pl: 'Związek rozwija się pozytywnie — Trójka Różdżek potwierdza, że wspólne plany przynoszą owoce. Ekspansja miłości obejmuje nowe doświadczenia, podróże we dwoje i poszerzanie horyzontów razem. Jeśli jesteś singlem, Twoja otwartość przyciąga ludzi z daleka — rozważ znajomości poza swoim zwykłym kręgiem. Miłość rośnie, gdy dzielisz się swoją wizją świata.',
        en: 'Your relationship develops positively — the Three of Wands confirms that joint plans bear fruit. Love\'s expansion includes new experiences, traveling together, and broadening horizons as a couple. If you\'re single, your openness attracts people from afar — consider connections beyond your usual circle. Love grows when you share your worldview.'
      },
      career: {
        pl: 'Sukces w przedsięwzięciach — Trójka Różdżek zapowiada ekspansję biznesową i korzystne rezultaty wcześniejszych inwestycji. Handel międzynarodowy, podróże służbowe i nowe partnerstwa są szczególnie faworyzowane. Twoje wysiłki zaczynają przynosić widoczne rezultaty — teraz kluczowe jest utrzymanie tempa i dalsze rozszerzanie zasięgu działania.',
        en: 'Success in ventures — the Three of Wands signals business expansion and favorable returns on previous investments. International trade, business travel, and new partnerships are particularly favored. Your efforts are beginning to show visible results — now the key is maintaining momentum and continuing to expand your reach.'
      },
      spiritual: {
        pl: 'Rozszerzanie duchowych horyzontów — Trójka Różdżek oznacza, że Twoje nauki i praktyki przynoszą owoce. Mentorstwo jest teraz naturalnym kolejnym krokiem — dziel się swoją mądrością z innymi. Rozważ podróż duchową lub eksplorację nowej tradycji. Twój duchowy wzrok sięga daleko — ufaj wizji, która się przed Tobą otwiera.',
        en: 'Expanding spiritual horizons — the Three of Wands means your teachings and practices bear fruit. Mentorship is now a natural next step — share your wisdom with others. Consider a spiritual journey or exploring a new tradition. Your spiritual sight reaches far — trust the vision opening before you.'
      },
      health: {
        pl: 'Wyniki zdrowotnych wysiłków stają się widoczne — Trójka Różdżek potwierdza, że Twoja ciężka praca nad zdrowiem przynosi efekty. Kontynuuj dobrą pracę i rozszerzaj swoje podejście o nowe metody. Rozważ holistyczne praktyki łączące ciało, umysł i ducha. Perspektywa jest obiecująca — utrzymuj kurs.',
        en: 'Results of health efforts becoming visible — the Three of Wands confirms your hard work on health is paying off. Continue the good work and expand your approach with new methods. Consider holistic practices combining body, mind, and spirit. The outlook is promising — stay the course.'
      }
    },
    element: 'Fire',
    zodiac: 'Sun in Aries'
  },
  
  four_of_wands: {
    symbolism: {
      pl: 'Cztery różdżki tworzą baldachim ozdobiony kwiatami i owocami. Para w tle świętuje. Zamek i most - bezpieczeństwo domu i społeczności. Girlandy symbolizują radość i uroczystość.',
      en: 'Four wands create canopy decorated with flowers and fruits. Couple celebrates in background. Castle and bridge - security of home and community. Garlands symbolize joy and celebration.'
    },
    contexts: {
      love: {
        pl: 'Świętowanie miłości — Czwórka Różdżek to karta zaręczyn, ślubu lub ważnego kamienia milowego w relacji. Harmonijny dom i związek napełniają serce radością. Jeśli planujesz ważny krok, teraz jest idealny moment. Dla singli to czas radosnych spotkań towarzyskich, gdzie miłość może rozkwitnąć w atmosferze celebracji.',
        en: 'Celebration of love — the Four of Wands is a card of engagement, wedding, or an important relationship milestone. A harmonious home and relationship fill the heart with joy. If you\'re planning an important step, now is the ideal moment. For singles, this is a time of joyful social gatherings where love can blossom in a celebratory atmosphere.'
      },
      career: {
        pl: 'Sukces do świętowania — Czwórka Różdżek sygnalizuje kamień milowy w projekcie lub karierze. Harmonijne miejsce pracy sprzyja kreatywności i współpracy. To doskonały czas na imprezy firmowe, integrację zespołu lub oficjalne ogłoszenie sukcesu. Doceń to, co osiągnąłeś, zanim ruszysz dalej.',
        en: 'Success to celebrate — the Four of Wands signals a milestone in a project or career. A harmonious workplace fosters creativity and collaboration. This is an excellent time for company events, team bonding, or officially announcing success. Appreciate what you\'ve achieved before moving forward.'
      },
      spiritual: {
        pl: 'Duchowa wspólnota i świętowanie — Czwórka Różdżek zaprasza do ceremonii, rytuałów i celebracji duchowych osiągnięć. Znajdź lub stwórz duchowy dom, gdzie czujesz się bezpiecznie. Wspólne praktyki z grupą wzmacniają Twoją energię. To czas wdzięczności za duchowe fundamenty, które zbudowałeś.',
        en: 'Spiritual community and celebration — the Four of Wands invites ceremonies, rituals, and celebration of spiritual achievements. Find or create a spiritual home where you feel safe. Group practices strengthen your energy. This is a time of gratitude for the spiritual foundations you\'ve built.'
      },
      health: {
        pl: 'Dobry czas dla zdrowia — Czwórka Różdżek zachęca do świętowania postępów zdrowotnych. Wsparcie społeczności i bliskich jest teraz szczególnie cenne. Rozważ grupowe zajęcia fitness, taniec lub wspólne gotowanie zdrowych posiłków. Radość i poczucie przynależności wzmacniają odporność organizmu.',
        en: 'Good time for health — the Four of Wands encourages celebrating health progress. Community and loved ones\' support is especially valuable now. Consider group fitness classes, dance, or cooking healthy meals together. Joy and a sense of belonging strengthen the immune system.'
      }
    },
    element: 'Fire',
    zodiac: 'Venus in Aries'
  },
  
  five_of_wands: {
    symbolism: {
      pl: 'Pięciu młodzieńców walczy różdżkami - ale to raczej gra niż prawdziwa walka. Różne stroje oznaczają różne perspektywy. Brak ran - konstruktywna rywalizacja. Chaos organizuje się w naukę.',
      en: 'Five young men fight with wands - but it\'s more game than real fight. Different clothes signify different perspectives. No wounds - constructive competition. Chaos organizes into learning.'
    },
    contexts: {
      love: {
        pl: 'Drobne konflikty i nieporozumienia — Piątka Różdżek wskazuje na zdrową dyskusję, która ostatecznie wzmacnia związek. Konkurencja o uwagę partnera może być frustrująca, ale jest też oznaką zaangażowania. Nie unikaj trudnych rozmów — prowadzone z szacunkiem, budują głębsze zrozumienie. Dla singli to czas rywalizacji na rynku romantycznym.',
        en: 'Minor conflicts and misunderstandings — the Five of Wands indicates healthy discussion that ultimately strengthens the relationship. Competition for your partner\'s attention can be frustrating but is also a sign of engagement. Don\'t avoid difficult conversations — conducted with respect, they build deeper understanding. For singles, it\'s a competitive time in the romantic market.'
      },
      career: {
        pl: 'Konkurencja w pracy — Piątka Różdżek sygnalizuje różnice zdań wymagające rozwiązania i twórcze napięcie, które może prowadzić do innowacji. Burza mózgów i zdrowa rywalizacja mogą wynieść projekt na wyższy poziom. Kluczem jest konstruktywne podejście — nie walcz, by wygrać, lecz by znaleźć najlepsze rozwiązanie.',
        en: 'Competition at work — the Five of Wands signals differences of opinion requiring resolution and creative tension that can lead to innovation. Brainstorming and healthy rivalry can elevate a project. The key is constructive approach — don\'t fight to win, but to find the best solution.'
      },
      spiritual: {
        pl: 'Wewnętrzny konflikt między różnymi aspektami ego — Piątka Różdżek ujawnia napięcie między różnymi ścieżkami duchowymi, które rozważasz. To naturalna część wzrostu — pozwól różnym perspektywom współistnieć, zanim podejmiesz decyzję. Konfrontacja z własnymi sprzecznościami prowadzi do głębszej integracji duchowej.',
        en: 'Inner conflict between different ego aspects — the Five of Wands reveals tension between various spiritual paths you\'re considering. This is a natural part of growth — allow different perspectives to coexist before making a decision. Confronting your own contradictions leads to deeper spiritual integration.'
      },
      health: {
        pl: 'Napięcie i stres — Piątka Różdżek sugeruje sport i rywalizację jako formę rozładowania nagromadzonej energii. Sporty drużynowe, sztuki walki lub intensywny trening interwałowy mogą być teraz szczególnie korzystne. Unikaj tłumienia frustracji — przekieruj ją w konstruktywny ruch fizyczny.',
        en: 'Tension and stress — the Five of Wands suggests sports and competition as a form of releasing accumulated energy. Team sports, martial arts, or intense interval training can be especially beneficial now. Avoid suppressing frustration — redirect it into constructive physical movement.'
      }
    },
    element: 'Fire',
    zodiac: 'Saturn in Leo'
  },
  
  six_of_wands: {
    symbolism: {
      pl: 'Zwycięzca na koniu z wieńcem laurowym na różdżce i głowie. Tłum go wita i podąża za nim. Koń dumnie kroczy. Publiczne uznanie sukcesu. Triumf i chwała.',
      en: 'Victor on horseback with laurel wreath on wand and head. Crowd greets and follows him. Horse strides proudly. Public recognition of success. Triumph and glory.'
    },
    contexts: {
      love: {
        pl: 'Triumf w miłości — Szóstka Różdżek to publiczne okazywanie uczuć i partner, którym można się szczycić. Twoja relacja jest źródłem dumy i radości, a otoczenie podziwia Waszą więź. Dla singli to czas, gdy Twoja charyzma przyciąga admiratorów. Ciesz się tym momentem uznania — zasłużyłeś na miłosny sukces.',
        en: 'Triumph in love — the Six of Wands is about public display of affection and a partner to be proud of. Your relationship is a source of pride and joy, and those around you admire your bond. For singles, this is a time when your charisma attracts admirers. Enjoy this moment of recognition — you\'ve earned romantic success.'
      },
      career: {
        pl: 'Sukces i uznanie — Szóstka Różdżek zapowiada awans, nagrodę lub publiczne wyróżnienie za Twoje osiągnięcia. Przywództwo i popularność wzmacniają Twoją pozycję zawodową. To moment, by się wystawić — prezentacje, wystąpienia publiczne i networking przyniosą najlepsze efekty. Przyjmij komplementy z gracją.',
        en: 'Success and recognition — the Six of Wands signals promotion, award, or public recognition for your achievements. Leadership and popularity strengthen your professional position. This is a moment to put yourself out there — presentations, public speaking, and networking will yield the best results. Accept compliments graciously.'
      },
      spiritual: {
        pl: 'Duchowy sukces rozpoznawany przez innych — Szóstka Różdżek mówi o inspirowaniu innych własnym przykładem. Twoja duchowa podróż staje się widoczna i zyskuje uznanie. To czas, by dzielić się swoimi doświadczeniami i prowadzić innych. Pamiętaj jednak, że prawdziwy duchowy triumf to wewnętrzna harmonia, nie zewnętrzna chwała.',
        en: 'Spiritual success recognized by others — the Six of Wands speaks of inspiring others by your own example. Your spiritual journey becomes visible and gains recognition. This is a time to share your experiences and guide others. Remember, however, that true spiritual triumph is inner harmony, not external glory.'
      },
      health: {
        pl: 'Pokonanie problemu zdrowotnego — Szóstka Różdżek celebruje sukces w osiąganiu celów fitness i powrót do pełni sił. Twoja determinacja przyniosła rezultaty — czas świętować postępy. Dziel się swoją historią zdrowotną z innymi, aby ich zainspirować. Utrzymaj zwycięskie nastawienie w dalszej pracy nad sobą.',
        en: 'Overcoming health problems — the Six of Wands celebrates success in achieving fitness goals and returning to full strength. Your determination has paid off — time to celebrate progress. Share your health story with others to inspire them. Maintain a winning mindset as you continue working on yourself.'
      }
    },
    element: 'Fire',
    zodiac: 'Jupiter in Leo'
  },
  
  seven_of_wands: {
    symbolism: {
      pl: 'Mężczyzna na wzgórzu broni się przed atakującymi różdżkami od dołu. Pozycja obronna z wyższości. Determinacja w twarzy. Obrona zdobytej pozycji.',
      en: 'Man on hill defends himself against attacking wands from below. Defensive position from height. Determination in face. Defense of gained position.'
    },
    contexts: {
      love: {
        pl: 'Obrona związku przed zewnętrznymi wpływami — Siódemka Różdżek wzywa do utrzymania pozycji mimo opozycji ze strony rodziny, byłych partnerów czy społecznych oczekiwań. Twoja miłość jest warta walki. Stań pewnie przy swoim partnerze i nie pozwól, by inni podważali Waszą więź. Granice są teraz kluczowe.',
        en: 'Defending relationship against external influences — the Seven of Wands calls you to maintain your position despite opposition from family, ex-partners, or social expectations. Your love is worth fighting for. Stand firmly by your partner and don\'t let others undermine your bond. Boundaries are key right now.'
      },
      career: {
        pl: 'Obrona pozycji zawodowej — Siódemka Różdżek ostrzega, że konkurencja chce Twojego miejsca. Walcz o to, co osiągnąłeś, ale rób to z pewnością siebie, nie z desperacji. Twoja przewaga to doświadczenie i wytrwałość. Nie cofaj się przed wyzwaniami — każda próba wzmacnia Twoją pozycję lidera.',
        en: 'Defense of professional position — the Seven of Wands warns that competition wants your place. Fight for what you\'ve achieved, but do so with confidence, not desperation. Your advantage is experience and perseverance. Don\'t back down from challenges — every trial strengthens your leadership position.'
      },
      spiritual: {
        pl: 'Obrona przekonań duchowych — Siódemka Różdżek zachęca do pozostawania wiernym swoim wartościom, nawet gdy otoczenie kwestionuje Twoją ścieżkę. Nie każdy zrozumie Twoje duchowe poszukiwania i to jest w porządku. Stań mocno w swojej prawdzie — autentyczność wymaga odwagi, ale nagrodą jest wewnętrzny spokój.',
        en: 'Defense of spiritual beliefs — the Seven of Wands encourages staying true to your values even when your surroundings question your path. Not everyone will understand your spiritual pursuits, and that\'s okay. Stand firm in your truth — authenticity requires courage, but the reward is inner peace.'
      },
      health: {
        pl: 'Walka o zdrowie — Siódemka Różdżek mówi: nie poddawaj się przeciwnościom. Silna postawa wobec choroby lub trudności zdrowotnych jest kluczowa. Bądź proaktywny w szukaniu rozwiązań i nie akceptuj łatwych odpowiedzi. Twoja determinacja jest Twoim najsilniejszym lekarstwem.',
        en: 'Fighting for health — the Seven of Wands says: don\'t give in to adversities. A strong stance toward illness or health difficulties is crucial. Be proactive in seeking solutions and don\'t accept easy answers. Your determination is your most powerful medicine.'
      }
    },
    element: 'Fire',
    zodiac: 'Mars in Leo'
  },
  
  eight_of_wands: {
    symbolism: {
      pl: 'Osiem różdżek leci przez czyste niebo, wszystkie w tym samym kierunku. Rzeka w dole - przepływ. Wzgórza na horyzoncie - cel jest blisko. Szybkość i momentum.',
      en: 'Eight wands fly through clear sky, all in same direction. River below - flow. Hills on horizon - goal is close. Speed and momentum.'
    },
    contexts: {
      love: {
        pl: 'Szybki rozwój związku — Ósemka Różdżek przynosi wiadomości miłosne, niespodziewane SMS-y i romantyczne momentum, które niesie Was do przodu. Podróż razem może wzmocnić więź. Dla singli to czas błyskawicznych połączeń — nowe znajomości rozwijają się szybciej niż oczekujesz. Bądź otwarty na nagłe zmiany w życiu uczuciowym.',
        en: 'Rapid relationship development — the Eight of Wands brings love messages, unexpected texts, and romantic momentum carrying you forward. Traveling together can strengthen your bond. For singles, this is a time of lightning connections — new acquaintances develop faster than expected. Be open to sudden changes in your love life.'
      },
      career: {
        pl: 'Szybkie postępy w pracy — Ósemka Różdżek sygnalizuje wiadomości, komunikację i projekty nabierające tempa. Maile, telefony i spotkania będą teraz kluczowe dla rozwoju kariery. Działaj szybko, gdy pojawią się okazje — opóźnienie może kosztować utratę momentum. To czas na dynamiczne decyzje.',
        en: 'Fast progress at work — the Eight of Wands signals news, communication, and projects gaining speed. Emails, calls, and meetings will be crucial for career development now. Act quickly when opportunities arise — delay may cost you momentum. This is a time for dynamic decisions.'
      },
      spiritual: {
        pl: 'Szybki postęp duchowy — Ósemka Różdżek przynosi przesłania z wyższych sfer i nagłe wglądy podczas medytacji w ruchu. Synchroniczności mnożą się wokół Ciebie. Bądź uważny na znaki i sygnały z uniwersum — duchowy postęp przyspiesza, gdy jesteś w harmonii z przepływem życia.',
        en: 'Rapid spiritual progress — the Eight of Wands brings messages from higher realms and sudden insights during meditation in motion. Synchronicities multiply around you. Be attentive to signs and signals from the universe — spiritual progress accelerates when you\'re in harmony with life\'s flow.'
      },
      health: {
        pl: 'Szybka poprawa zdrowia — Ósemka Różdżek zapowiada energię w ruchu i dynamiczną poprawę kondycji fizycznej. Aktywność fizyczna, szczególnie na świeżym powietrzu, przyniesie natychmiastowe korzyści. Twoje ciało reaguje pozytywnie na nowe bodźce — wykorzystaj ten moment wzmożonej witalności.',
        en: 'Rapid health improvement — the Eight of Wands heralds energy in motion and dynamic improvement in physical condition. Physical activity, especially outdoors, will bring immediate benefits. Your body responds positively to new stimuli — leverage this moment of heightened vitality.'
      }
    },
    element: 'Fire',
    zodiac: 'Mercury in Sagittarius'
  },
  
  nine_of_wands: {
    symbolism: {
      pl: 'Ranny wojownik opiera się o różdżkę, za nim osiem pozostałych. Bandaż na głowie - przeszłe walki. Czujny wyraz twarzy - gotowość na więcej. Wytrwałość mimo trudności.',
      en: 'Wounded warrior leans on wand, eight others behind him. Bandage on head - past battles. Vigilant expression - readiness for more. Perseverance despite hardships.'
    },
    contexts: {
      love: {
        pl: 'Ostrożność po zranieniach — Dziewiątka Różdżek mówi o budowaniu granic i sile mimo ran sercowych. Przeszłe doświadczenia nauczyły Cię chronić swoje serce, ale nie zamykaj go całkowicie. Zaufanie buduje się powoli — daj sobie czas na uzdrowienie, zanim otworzysz się na nową relację. Rany goja się, gdy pozwalasz sobie czuć.',
        en: 'Caution after being hurt — the Nine of Wands speaks of building boundaries and strength despite heart wounds. Past experiences taught you to protect your heart, but don\'t close it completely. Trust builds slowly — give yourself time to heal before opening up to a new relationship. Wounds heal when you allow yourself to feel.'
      },
      career: {
        pl: 'Wytrwałość w trudnej sytuacji — Dziewiątka Różdżek zapewnia, że jesteś na ostatniej prostej przed sukcesem. Nie rezygnuj, choć zmęczenie daje się we znaki. Twoje doświadczenie z przeszłych wyzwań czyni Cię silniejszym. Jeszcze jeden wysiłek i cel zostanie osiągnięty — wytrwałość jest Twoim atutem.',
        en: 'Perseverance in difficult situation — the Nine of Wands assures you\'re on the final stretch before success. Don\'t give up, even though fatigue takes its toll. Your experience from past challenges makes you stronger. One more effort and the goal will be reached — perseverance is your greatest asset.'
      },
      spiritual: {
        pl: 'Duchowa wytrzymałość — Dziewiątka Różdżek niesie lekcje z przeszłych prób duchowych i przygotowanie na finał ważnego etapu. Twoja wiara została przetestowana wielokrotnie i wyszła silniejsza. To czas, by zintegrować wszystkie lekcje i przygotować się na kulminację duchowej podróży.',
        en: 'Spiritual endurance — the Nine of Wands carries lessons from past spiritual trials and preparation for the finale of an important phase. Your faith has been tested multiple times and emerged stronger. This is a time to integrate all lessons and prepare for the culmination of your spiritual journey.'
      },
      health: {
        pl: 'Regeneracja po trudnościach — Dziewiątka Różdżek podkreśla siłę w rekonwalescencji i potrzebę ochrony zdrowia. Twoje ciało jest silniejsze niż myślisz, ale potrzebuje czasu na regenerację. Nie przyspieszaj procesu uzdrawiania — cierpliwość i konsekwencja przyniosą trwałe efekty. Wspieraj się suplementacją i odpoczynkiem.',
        en: 'Recovery after difficulties — the Nine of Wands emphasizes strength in convalescence and the need for health protection. Your body is stronger than you think but needs time for recovery. Don\'t rush the healing process — patience and consistency will bring lasting results. Support yourself with supplementation and rest.'
      }
    },
    element: 'Fire',
    zodiac: 'Moon in Sagittarius'
  },
  
  ten_of_wands: {
    symbolism: {
      pl: 'Mężczyzna dźwiga dziesięć różdżek, pochylony pod ich ciężarem. Miasto w oddali - cel bliski ale trudny do osiągnięcia. Determinacja mimo przeciążenia. Koniec drogi wymaga wysiłku.',
      en: 'Man carries ten wands, bent under their weight. City in distance - goal close but hard to reach. Determination despite overload. End of road requires effort.'
    },
    contexts: {
      love: {
        pl: 'Ciężar obowiązków w związku — Dziesiątka Różdżek ostrzega przed nadmiernym poświęceniem, które prowadzi do wypalenia emocjonalnego. Potrzeba podzielenia się ciężarem z partnerem jest pilna. Nie bierz na siebie odpowiedzialności za wszystko — zdrowy związek to partnerstwo, nie jednostronne dźwiganie. Porozmawiaj otwarcie o podziale ról.',
        en: 'Burden of responsibilities in relationship — the Ten of Wands warns against excessive sacrifice leading to emotional burnout. The need to share the burden with your partner is urgent. Don\'t take responsibility for everything — a healthy relationship is a partnership, not one-sided carrying. Talk openly about role distribution.'
      },
      career: {
        pl: 'Przeciążenie pracą — Dziesiątka Różdżek sygnalizuje zbyt wiele obowiązków na Twoich barkach. Delegowanie jest konieczne, by nie wypalić się zawodowo. Zidentyfikuj zadania, które możesz przekazać innym, i skup się na priorytetach. Cel jest blisko, ale musisz przetrwać do końca — mądrze zarządzaj energią.',
        en: 'Work overload — the Ten of Wands signals too many responsibilities on your shoulders. Delegation is necessary to avoid professional burnout. Identify tasks you can pass to others and focus on priorities. The goal is close, but you need to survive to the end — manage your energy wisely.'
      },
      spiritual: {
        pl: 'Duchowe przeciążenie — Dziesiątka Różdżek mówi o zbyt wielu praktykach, zobowiązaniach duchowych i nauczycielach jednocześnie. Czas na uproszczenie ścieżki i skupienie się na jednej tradycji lub praktyce. Duchowy minimalizm może przynieść więcej niż duchowy maksymalizm. Odłóż to, co nie służy Twojemu rozwojowi.',
        en: 'Spiritual overload — the Ten of Wands speaks of too many practices, spiritual commitments, and teachers simultaneously. Time to simplify your path and focus on one tradition or practice. Spiritual minimalism can bring more than spiritual maximalism. Set aside what doesn\'t serve your growth.'
      },
      health: {
        pl: 'Stres i napięcie — Dziesiątka Różdżek ostrzega, że ciało skarży się na przeciążenie. Potrzeba odpoczynku jest absolutna — ignorowanie sygnałów ciała prowadzi do poważniejszych konsekwencji. Rozważ masaż, saunę lub po prostu dzień w łóżku. Twoje plecy, ramiona i kark szczególnie potrzebują uwagi.',
        en: 'Stress and tension — the Ten of Wands warns that your body complains of overload. The need for rest is absolute — ignoring body signals leads to more serious consequences. Consider massage, sauna, or simply a day in bed. Your back, shoulders, and neck especially need attention.'
      }
    },
    element: 'Fire',
    zodiac: 'Saturn in Sagittarius'
  },
  
  page_of_wands: {
    symbolism: {
      pl: 'Młodzieniec w żółtej szacie trzyma różdżkę, patrząc na nią z ciekawością. Pustynny krajobraz z piramidami - potencjał do odkrycia. Salamandry na stroju - ogień i transformacja. Entuzjazm i nowe początki.',
      en: 'Youth in yellow robe holds wand, looking at it with curiosity. Desert landscape with pyramids - potential to discover. Salamanders on outfit - fire and transformation. Enthusiasm and new beginnings.'
    },
    contexts: {
      love: {
        pl: 'Młodzieńcza pasja — Paź Różdżek niesie nową, ekscytującą relację pełną entuzjazmu w uczuciach. To energia flirtu, pierwszych randek i motyli w brzuchu. Dla par oznacza powrót do zabawnej, lekkiej strony związku. Bądź spontaniczny i nie bój się wyrażać swoich uczuć — szczerość jest teraz najpiękniejszą formą romantyzmu.',
        en: 'Youthful passion — the Page of Wands brings a new, exciting relationship full of enthusiasm in feelings. It\'s the energy of flirting, first dates, and butterflies in the stomach. For couples, it means returning to the fun, lighthearted side of the relationship. Be spontaneous and don\'t fear expressing your feelings — sincerity is the most beautiful form of romance now.'
      },
      career: {
        pl: 'Nowe pomysły i projekty — Paź Różdżek przynosi entuzjazm do nauki i twórcze początki, które mogą przerodzić się w coś wielkiego. To idealny czas na kursy, szkolenia i eksplorację nowych dziedzin. Twoja ciekawość jest teraz Twoim największym atutem — nie ograniczaj się standardowymi ścieżkami kariery.',
        en: 'New ideas and projects — the Page of Wands brings enthusiasm for learning and creative beginnings that can evolve into something great. This is the ideal time for courses, training, and exploring new fields. Your curiosity is your greatest asset now — don\'t limit yourself to standard career paths.'
      },
      spiritual: {
        pl: 'Początek duchowej eksploracji — Paź Różdżek budzi ciekawość i zapał do nowych nauk duchowych. To czas na odkrywanie różnych tradycji, książek i praktyk z otwartym umysłem. Podejdź do duchowości z dziecięcą radością odkrywcy — każda lekcja jest przygodą.',
        en: 'Beginning of spiritual exploration — the Page of Wands awakens curiosity and zeal for new spiritual teachings. This is a time to discover different traditions, books, and practices with an open mind. Approach spirituality with a child\'s joy of discovery — every lesson is an adventure.'
      },
      health: {
        pl: 'Nowa energia i entuzjazm — Paź Różdżek zachęca do rozpoczęcia aktywności fizycznej z radością i lekkością. Wypróbuj nowy sport, taniec lub formę ruchu, która Cię zaciekawi. Klucz to zabawa, nie perfekcja — gdy ćwiczenia sprawiają radość, stają się naturalną częścią życia.',
        en: 'New energy and enthusiasm — the Page of Wands encourages starting physical activity with joy and lightness. Try a new sport, dance, or form of movement that intrigues you. The key is fun, not perfection — when exercise brings joy, it becomes a natural part of life.'
      }
    },
    element: 'Fire of Fire',
    timing: {
      pl: 'Wiosna, lub gdy pojawia się nowy pomysł.',
      en: 'Spring, or when new idea appears.'
    }
  },
  
  knight_of_wands: {
    symbolism: {
      pl: 'Rycerz na wspinającym się koniu, w pełnej zbroi z różdżką. Salamandry pokrywają strój. Pustynne wzgórza - pokonywanie przeszkód. Pióra na hełmie - ambicja i szybkość. Energia i działanie.',
      en: 'Knight on rearing horse, in full armor with wand. Salamanders cover outfit. Desert hills - overcoming obstacles. Feathers on helmet - ambition and speed. Energy and action.'
    },
    contexts: {
      love: {
        pl: 'Porywy pasji i pościg za miłością — Rycerz Różdżek to przygoda romantyczna i charyzmatyczny adorator, który pojawia się z ogromną energią. Uważaj na impulsywne decyzje sercowe — ta karta niesie intensywność, ale nie zawsze trwałość. Dla par to czas na spontaniczne wyjazdy i odważne gesty. Ciesz się przygodą, ale zachowaj rozsądek.',
        en: 'Impulses of passion and pursuit of love — the Knight of Wands is a romantic adventure and charismatic admirer who appears with enormous energy. Be careful with impulsive heart decisions — this card brings intensity but not always permanence. For couples, it\'s a time for spontaneous trips and bold gestures. Enjoy the adventure but keep your head.'
      },
      career: {
        pl: 'Dynamiczne działanie — Rycerz Różdżek przynosi szybkie postępy, ryzyko i przygodę w biznesie. To energia startupów, odważnych decyzji i szybkich zwrotów. Działaj zdecydowanie, ale nie lekkomyślnie — planuj krótkoterminowo i bądź gotowy na zmiany kierunku. Energia jest Twoim paliwem — wykorzystaj ją mądrze.',
        en: 'Dynamic action — the Knight of Wands brings rapid progress, risk, and adventure in business. It\'s the energy of startups, bold decisions, and quick pivots. Act decisively but not recklessly — plan short-term and be ready to change direction. Energy is your fuel — use it wisely.'
      },
      spiritual: {
        pl: 'Aktywne dążenie do duchowego wzrostu — Rycerz Różdżek zachęca do pielgrzymki, gorliwego poszukiwania i eksploracji nowych duchowych terytoriów. Twoja pasja do poznania jest teraz niezwykle silna. Uważaj jednak na duchową niestałość — głębokość wymaga zatrzymania się, nie ciągłego pędu.',
        en: 'Active pursuit of spiritual growth — the Knight of Wands encourages pilgrimage, zealous seeking, and exploration of new spiritual territories. Your passion for knowledge is extremely strong now. Be careful of spiritual restlessness though — depth requires stopping, not constant rushing.'
      },
      health: {
        pl: 'Wysoka energia i aktywność — Rycerz Różdżek sprzyja sportom ekstremalnym, intensywnym treningom i aktywności na świeżym powietrzu. Uważaj jednak na przerost formy — kontuzje wynikają z nadmiernego zapału. Równoważ intensywny wysiłek z regeneracją. Twoje ciało potrzebuje zarówno adrenaliny, jak i odpoczynku.',
        en: 'High energy and activity — the Knight of Wands favors extreme sports, intense training, and outdoor activity. Watch for excess though — injuries result from overzealousness. Balance intense effort with recovery. Your body needs both adrenaline and rest.'
      }
    },
    element: 'Fire of Fire',
    timing: {
      pl: 'Gdy potrzebujesz szybkiego działania i odwagi.',
      en: 'When you need quick action and courage.'
    }
  },
  
  queen_of_wands: {
    symbolism: {
      pl: 'Królowa na tronie zdobionym lwami i słonecznikami. Czarny kot u stóp - mistyczna strona. Różdżka w jednej ręce, słonecznik w drugiej. Pewność siebie i ciepło. Magnetyzm i charyzma.',
      en: 'Queen on throne decorated with lions and sunflowers. Black cat at feet - mystical side. Wand in one hand, sunflower in other. Self-confidence and warmth. Magnetism and charisma.'
    },
    contexts: {
      love: {
        pl: 'Kobieta pełna pasji i pewności siebie — Królowa Różdżek emanuje lojalnością, ciepłem i magnetyczną atrakcyjnością. W związku przynosi głęboką więź opartą na wzajemnym szacunku i namiętności. Dla singli oznacza przyciąganie partnera swoją autentycznością i wewnętrznym blaskiem. Bądź sobą bez przeprosin — to Twoja największa siła.',
        en: 'Woman full of passion and self-confidence — the Queen of Wands emanates loyalty, warmth, and magnetic attraction. In a relationship, she brings deep connection based on mutual respect and passion. For singles, she means attracting a partner through authenticity and inner radiance. Be yourself unapologetically — it\'s your greatest strength.'
      },
      career: {
        pl: 'Pewne przywództwo — Królowa Różdżek przynosi twórczą energię i sukces dzięki charyzmie. Twoja zdolność inspirowania innych jest teraz niezwykle cenna. Prowadź z pasją i autentycznością, a ludzie naturalnie za Tobą podążą. Kreatywne projekty, prezentacje i networking są szczególnie faworyzowane.',
        en: 'Confident leadership — the Queen of Wands brings creative energy and success through charisma. Your ability to inspire others is extremely valuable now. Lead with passion and authenticity, and people will naturally follow. Creative projects, presentations, and networking are especially favored.'
      },
      spiritual: {
        pl: 'Duchowa pewność siebie — Królowa Różdżek łączy mistyczną moc z praktycznym przewodnictwem duchowym. Twoja intuicja jest teraz niezwykle silna — ufaj jej bez wahania. Praktyki łączące ciało z duchem (joga, taniec sakralny, rytuały ognia) będą szczególnie potężne. Twoja duchowa obecność inspiruje innych.',
        en: 'Spiritual self-confidence — the Queen of Wands combines mystical power with practical spiritual guidance. Your intuition is extremely strong now — trust it without hesitation. Practices connecting body with spirit (yoga, sacred dance, fire rituals) will be especially powerful. Your spiritual presence inspires others.'
      },
      health: {
        pl: 'Silna witalność — Królowa Różdżek przynosi energię, ciepło i pasję w dbaniu o siebie. To czas na pielęgnację ciała z radością — spa, aromaterapia, tańce. Twoja witalność jest zaraźliwa, ale pamiętaj o regeneracji. Dbanie o siebie to nie egoizm — to fundament, dzięki któremu możesz dawać innym.',
        en: 'Strong vitality — the Queen of Wands brings energy, warmth, and passionate self-care. This is a time to nurture your body with joy — spa, aromatherapy, dancing. Your vitality is contagious, but remember about recovery. Self-care isn\'t selfishness — it\'s the foundation that allows you to give to others.'
      }
    },
    element: 'Water of Fire',
    timing: {
      pl: 'Gdy potrzebujesz pewności siebie i charyzmy.',
      en: 'When you need self-confidence and charisma.'
    }
  },
  
  king_of_wands: {
    symbolism: {
      pl: 'Król na tronie zdobionym lwami i salamandrami. Żywa salamandra u stóp. Różdżka kiełkująca - twórcza moc. Płaszcz z salamandrami - kontrola nad ogniem. Wizja i przywództwo.',
      en: 'King on throne decorated with lions and salamanders. Living salamander at feet. Sprouting wand - creative power. Cloak with salamanders - control over fire. Vision and leadership.'
    },
    contexts: {
      love: {
        pl: 'Partner lider i wizjoner — Król Różdżek reprezentuje pasję i determinację w miłości, ochronę i prowadzenie w relacji. To ktoś, kto inspiruje i motywuje do wspólnego rozwoju. Jeśli jesteś w związku, czas przejąć inicjatywę i poprowadzić relację ku nowym celom. Dla singli — przyciągasz partnera swoją pewnością siebie i wizją.',
        en: 'Partner leader and visionary — the King of Wands represents passion and determination in love, protection and guidance in relationship. This is someone who inspires and motivates mutual growth. If you\'re in a relationship, it\'s time to take initiative and lead toward new goals. For singles — you attract a partner through your confidence and vision.'
      },
      career: {
        pl: 'Wizjonerskie przywództwo — Król Różdżek to przedsiębiorczość i sukces przez odwagę. Twoja zdolność widzenia szansz tam, gdzie inni widzą przeszkody, jest teraz kluczowa. To czas na wielkie projekty, odważne decyzje i prowadzenie zespołu ku ambitnym celom. Twoja energia zarazi entuzjazmem całe otoczenie.',
        en: 'Visionary leadership — the King of Wands is entrepreneurship and success through courage. Your ability to see opportunities where others see obstacles is key now. This is a time for big projects, bold decisions, and leading teams toward ambitious goals. Your energy will infect everyone around with enthusiasm.'
      },
      spiritual: {
        pl: 'Duchowy lider i nauczyciel — Król Różdżek symbolizuje kontrolę nad energią ognia i inspirację dla innych. Twoja duchowa dojrzałość pozwala Ci prowadzić z mądrością i pasją. To czas, by stać się mentorem duchowym — Twoje doświadczenie i charyzma mogą transformować życie innych ludzi.',
        en: 'Spiritual leader and teacher — the King of Wands symbolizes control over fire energy and inspiration for others. Your spiritual maturity allows you to lead with wisdom and passion. This is a time to become a spiritual mentor — your experience and charisma can transform other people\'s lives.'
      },
      health: {
        pl: 'Silna witalność i kontrola — Król Różdżek zachęca do aktywnego stylu życia prowadzonego z mądrością. Znajdź równowagę między intensywną aktywnością a świadomą regeneracją. Twoje ciało to Twój najważniejszy instrument — dbaj o nie z szacunkiem i determinacją. Regularny sport, zdrowa dieta i dobry sen to Twoje filary.',
        en: 'Strong vitality and control — the King of Wands encourages an active lifestyle led with wisdom. Find balance between intense activity and conscious recovery. Your body is your most important instrument — care for it with respect and determination. Regular exercise, healthy diet, and good sleep are your pillars.'
      }
    },
    element: 'Fire of Fire',
    timing: {
      pl: 'Gdy potrzebujesz wizjonerskiego przywództwa.',
      en: 'When you need visionary leadership.'
    }
  }
};

// ============================================================================
// MINOR ARCANA - CUPS (14 cards)
// ============================================================================

export const cupsSymbolism: Record<string, CardSymbolismData> = {
  ace_of_cups: {
    symbolism: {
      pl: 'Dłoń z chmury trzyma kielich, z którego wylewa się pięć strumieni wody. Gołąb z hostią schodzi ku kielichowi - Duch Święty. Lilie wodne na stawie - emocjonalna głębia. Początek emocjonalnej i duchowej obfitości.',
      en: 'Hand from cloud holds cup, from which five streams of water pour. Dove with host descends to cup - Holy Spirit. Water lilies on pond - emotional depth. Beginning of emotional and spiritual abundance.'
    },
    contexts: {
      love: {
        pl: 'Nowa miłość lub pogłębienie istniejącej — As Kielichów otwiera serce na emocjonalne spełnienie i głębokie połączenie. To karta duchowej miłości, która wykracza poza fizyczność. Dla singli oznacza spotkanie kogoś, kto poruszy najgłębsze struny duszy. Dla par — odnowienie więzi na głębszym, bardziej duchowym poziomie.',
        en: 'New love or deepening of existing one — the Ace of Cups opens the heart to emotional fulfillment and deep connection. This is a card of spiritual love that transcends physicality. For singles, it means meeting someone who touches the deepest strings of the soul. For couples — renewing bonds on a deeper, more spiritual level.'
      },
      career: {
        pl: 'Kreatywna inspiracja — As Kielichów przynosi emocjonalną satysfakcję z pracy i nowe artystyczne projekty. To idealny czas na zawody wymagające empatii, kreatywności i intuicji. Twoja praca powinna karmić Twoją duszę — jeśli tak nie jest, ta karta zachęca do zmiany kursu ku bardziej spełniającej ścieżce.',
        en: 'Creative inspiration — the Ace of Cups brings emotional satisfaction from work and new artistic projects. This is the ideal time for professions requiring empathy, creativity, and intuition. Your work should feed your soul — if it doesn\'t, this card encourages changing course toward a more fulfilling path.'
      },
      spiritual: {
        pl: 'Duchowe błogosławieństwo i obfitość — As Kielichów to otwartość na łaskę i intuicyjne prowadzenie z wyższych sfer. Medytacja na otwarcie serca, praktyki wdzięczności i rytuały wodne będą teraz szczególnie potężne. Pozwól duchowej obfitości wpływać do Twojego życia bez oporu.',
        en: 'Spiritual blessing and abundance — the Ace of Cups is openness to grace and intuitive guidance from higher realms. Heart-opening meditation, gratitude practices, and water rituals will be especially powerful now. Allow spiritual abundance to flow into your life without resistance.'
      },
      health: {
        pl: 'Emocjonalne uzdrowienie — As Kielichów zachęca do rozpoczęcia dbania o zdrowie emocjonalne. Terapia, journaling, praca z emocjami i techniki uwalniania traum mogą teraz przynieść przełom. Pij dużo wody, spędzaj czas nad wodą i pozwól łzom płynąć — oczyszczenie emocjonalne jest fundamentem zdrowia fizycznego.',
        en: 'Emotional healing — the Ace of Cups encourages starting to care for emotional health. Therapy, journaling, emotional work, and trauma release techniques can bring a breakthrough now. Drink plenty of water, spend time near water, and let tears flow — emotional cleansing is the foundation of physical health.'
      }
    },
    element: 'Water',
    timing: {
      pl: 'Gdy serce się otwiera, początek nowej emocjonalnej ścieżki.',
      en: 'When heart opens, beginning of new emotional path.'
    }
  },
  
  two_of_cups: {
    symbolism: {
      pl: 'Para wymienia kielichy, nad nimi kaduceusz z głową lwa. Równowaga męskiej i żeńskiej energii. Spojrzenie w oczy - głębokie połączenie. Partnerstwo i wzajemność.',
      en: 'Couple exchanges cups, above them caduceus with lion head. Balance of masculine and feminine energy. Eye contact - deep connection. Partnership and reciprocity.'
    },
    contexts: {
      love: {
        pl: 'Głębokie połączenie z partnerem — Dwójka Kielichów to wzajemność uczuć i możliwe zaręczyny lub formalizacja związku. To karta prawdziwego partnerstwa opartego na równości i szacunku. Dla singli zapowiada spotkanie bratniej duszy — osoby, która będzie Cię uzupełniać. Zaufaj chemii, ale buduj też na wspólnych wartościach.',
        en: 'Deep connection with partner — the Two of Cups is reciprocal feelings and possible engagement or relationship formalization. This is a card of true partnership based on equality and respect. For singles, it foretells meeting a kindred spirit — someone who will complement you. Trust chemistry but also build on shared values.'
      },
      career: {
        pl: 'Udane partnerstwo biznesowe — Dwójka Kielichów wskazuje na harmonię w pracy zespołowej i obopólnie korzystną współpracę. To idealny czas na podpisywanie umów, tworzenie spółek i budowanie relacji zawodowych opartych na zaufaniu. Szukaj partnerów, którzy uzupełniają Twoje umiejętności.',
        en: 'Successful business partnership — the Two of Cups indicates harmony in teamwork and mutually beneficial collaboration. This is the ideal time for signing contracts, creating partnerships, and building professional relationships based on trust. Seek partners who complement your skills.'
      },
      spiritual: {
        pl: 'Duchowe partnerstwo — Dwójka Kielichów symbolizuje połączenie dusz i równowagę energii między dawaniem a otrzymywaniem. Praktyki w parze (tantra, wspólna medytacja, rytuały) będą teraz szczególnie potężne. To czas na pogłębienie duchowej więzi z drugą osobą lub z własnym wewnętrznym partnerem.',
        en: 'Spiritual partnership — the Two of Cups symbolizes soul connection and energy balance between giving and receiving. Practices in pairs (tantra, joint meditation, rituals) will be especially powerful now. This is a time to deepen spiritual bonds with another person or with your own inner partner.'
      },
      health: {
        pl: 'Równowaga emocjonalna — Dwójka Kielichów potwierdza, że zdrowe relacje wspierają zdrowie fizyczne. Bliskość, przytulanie i wsparcie emocjonalne wzmacniają układ odpornościowy. Zadbaj o równowagę między dawaniem a otrzymywaniem — Twoje ciało reaguje na jakość Twoich relacji.',
        en: 'Emotional balance — the Two of Cups confirms that healthy relationships support physical health. Closeness, hugging, and emotional support strengthen the immune system. Take care of balance between giving and receiving — your body responds to the quality of your relationships.'
      }
    },
    element: 'Water',
    zodiac: 'Venus in Cancer'
  },
  
  three_of_cups: {
    symbolism: {
      pl: 'Trzy kobiety w tańcu wznoszą kielichy. Girlandy owoców i warzyw - obfitość. Radosne twarze - celebracja. Wspólnota i przyjaźń.',
      en: 'Three women in dance raise cups. Garlands of fruits and vegetables - abundance. Joyful faces - celebration. Community and friendship.'
    },
    contexts: {
      love: {
        pl: 'Świętowanie miłości — Trójka Kielichów to przyjaźnie wspierające związek i radość dzielona z innymi. Twoja relacja rozkwita w towarzystwie bliskich osób. Dla singli to czas spotkań towarzyskich, na których możesz poznać kogoś wyjątkowego. Otaczaj się ludźmi, którzy kibicują Twojemu szczęściu.',
        en: 'Celebration of love — the Three of Cups is friendships supporting your relationship and joy shared with others. Your relationship blossoms in the company of close people. For singles, it\'s a time of social gatherings where you may meet someone special. Surround yourself with people who root for your happiness.'
      },
      career: {
        pl: 'Świętowanie sukcesu zespołowego — Trójka Kielichów zapowiada współpracę, kreatywną grupę i wspólne osiągnięcia. To idealny czas na projekty grupowe, brainstormingi i integrację zespołu. Twoja zdolność budowania pozytywnej atmosfery jest kluczem do sukcesu całej grupy.',
        en: 'Celebration of team success — the Three of Cups heralds collaboration, creative group, and shared achievements. This is the ideal time for group projects, brainstorming, and team bonding. Your ability to build positive atmosphere is the key to the whole group\'s success.'
      },
      spiritual: {
        pl: 'Duchowa wspólnota — Trójka Kielichów zachęca do rytuałów grupowych i czerpania radości z duchowej praktyki w towarzystwie. Kręgi modlitewne, wspólne medytacje i celebracje duchowe wzmocnią Twoją energię wielokrotnie. Duchowość przeżywana we wspólnocie ma szczególną moc transformacji.',
        en: 'Spiritual community — the Three of Cups encourages group rituals and drawing joy from spiritual practice in company. Prayer circles, group meditations, and spiritual celebrations will multiply your energy. Spirituality experienced in community has special transformative power.'
      },
      health: {
        pl: 'Zdrowie przez wspólnotę — Trójka Kielichów podkreśla wsparcie przyjaciół i radość jako lekarstwo na dolegliwości. Śmiech, taniec i wspólne posiłki z bliskimi wzmacniają odporność i poprawiają samopoczucie. Nie izoluj się — zdrowie kwitnie w ciepłym, wspierającym otoczeniu.',
        en: 'Health through community — the Three of Cups emphasizes friends\' support and joy as medicine for ailments. Laughter, dancing, and shared meals with loved ones strengthen immunity and improve well-being. Don\'t isolate yourself — health flourishes in a warm, supportive environment.'
      }
    },
    element: 'Water',
    zodiac: 'Mercury in Cancer'
  },
  
  four_of_cups: {
    symbolism: {
      pl: 'Młodzieniec siedzi pod drzewem, ignorując kielich ofiarowany przez rękę z chmury. Trzy kielichy przed nim. Zamyślony wyraz twarzy - kontemplacja. Niedocenianie tego, co mamy.',
      en: 'Youth sits under tree, ignoring cup offered by hand from cloud. Three cups before him. Thoughtful expression - contemplation. Underappreciating what we have.'
    },
    contexts: {
      love: {
        pl: 'Emocjonalne wycofanie — Czwórka Kielichów sygnalizuje niezadowolenie z tego, co mamy, i potrzebę refleksji nad związkiem. Być może ignorujesz możliwości, które są tuż przed Tobą. Zanim poszukasz czegoś nowego, oceń to, co już masz — wdzięczność może otworzyć oczy na ukryte piękno relacji.',
        en: 'Emotional withdrawal — the Four of Cups signals dissatisfaction with what we have and a need for reflection on the relationship. Perhaps you\'re ignoring opportunities right before you. Before seeking something new, evaluate what you already have — gratitude can open your eyes to hidden beauty in relationships.'
      },
      career: {
        pl: 'Znudzenie pracą — Czwórka Kielichów ostrzega przed przeoczeniem możliwości z powodu rutyny i braku motywacji. Czas na przemyślenie, co naprawdę chcesz robić zawodowo. Nowa propozycja może być tuż za rogiem — nie odrzucaj jej z automatu. Zmiana perspektywy może odmienić Twoje podejście do kariery.',
        en: 'Boredom with work — the Four of Cups warns against overlooking opportunities due to routine and lack of motivation. Time to reconsider what you truly want professionally. A new offer may be just around the corner — don\'t reject it automatically. A change of perspective can transform your approach to career.'
      },
      spiritual: {
        pl: 'Duchowa apatia — Czwórka Kielichów zachęca do medytacji, refleksji i poszukiwania głębszego sensu. Twoja duchowa ścieżka mogła stać się rutyną — odśwież ją nowym podejściem. Czasem potrzeba wycofania się, by zyskać jasność. Cisza i kontemplacja przyniosą odpowiedzi, których szukasz.',
        en: 'Spiritual apathy — the Four of Cups encourages meditation, reflection, and seeking deeper meaning. Your spiritual path may have become routine — refresh it with a new approach. Sometimes withdrawal is needed to gain clarity. Silence and contemplation will bring the answers you seek.'
      },
      health: {
        pl: 'Emocjonalny zastój — Czwórka Kielichów wskazuje na potrzebę nowych bodźców i ostrzeżenie przed depresją. Monotonia wpływa na zdrowie psychiczne i fizyczne. Zmień rutynę, wypróbuj nowe aktywności i otwórz się na pomoc z zewnątrz. Nawet mała zmiana może przywrócić przepływ energii.',
        en: 'Emotional stagnation — the Four of Cups points to a need for new stimuli and a warning about depression. Monotony affects mental and physical health. Change your routine, try new activities, and open yourself to outside help. Even a small change can restore energy flow.'
      }
    },
    element: 'Water',
    zodiac: 'Moon in Cancer'
  },
  
  five_of_cups: {
    symbolism: {
      pl: 'Postać w czarnym płaszczu patrzy na trzy wywrócone kielichy, ignorując dwa stojące za nią. Most w tle - droga dalej. Rzeka - przepływ emocji. Żałoba i strata.',
      en: 'Figure in black cloak looks at three spilled cups, ignoring two standing behind. Bridge in background - way forward. River - flow of emotions. Grief and loss.'
    },
    contexts: {
      love: {
        pl: 'Smutek po stracie lub rozczarowaniu — Piątka Kielichów przypomina jednak, że nie wszystko stracone. Dwa kielichy wciąż stoją za Tobą. Czas na uzdrowienie i przepracowanie żałoby, zanim ruszysz dalej. Skup się na tym, co zostało — lojalny przyjaciel, wewnętrzna siła, nadzieja na przyszłość.',
        en: 'Sadness after loss or disappointment — the Five of Cups reminds you, however, that not all is lost. Two cups still stand behind you. Time for healing and processing grief before moving on. Focus on what remains — a loyal friend, inner strength, hope for the future.'
      },
      career: {
        pl: 'Rozczarowanie zawodowe — Piątka Kielichów mówi o porażce projektu lub utracie szansy, ale zachęca do patrzenia na to, co pozostało. Ucz się z porażek i nie pozwól, by rozczarowanie sparaliżowało dalsze działanie. Nowe możliwości czekają — wystarczy się odwrócić i je zobaczyć.',
        en: 'Professional disappointment — the Five of Cups speaks of project failure or lost opportunity, but encourages looking at what remains. Learn from failures and don\'t let disappointment paralyze further action. New opportunities await — just turn around and see them.'
      },
      spiritual: {
        pl: 'Duchowa żałoba — Piątka Kielichów sygnalizuje stratę wiary lub rozczarowanie duchowym nauczycielem. Odnajdywanie nadziei jest możliwe przez powrót do fundamentów — prostą modlitwę, ciszę i obecność. Duchowy kryzys to nie koniec ścieżki — to jej pogłębienie poprzez ciemność.',
        en: 'Spiritual grief — the Five of Cups signals loss of faith or disappointment with a spiritual teacher. Finding hope is possible through returning to fundamentals — simple prayer, silence, and presence. A spiritual crisis is not the end of the path — it\'s its deepening through darkness.'
      },
      health: {
        pl: 'Smutek wpływający na zdrowie — Piątka Kielichów podkreśla potrzebę przepracowania emocji, które osadzają się w ciele. Niewyrażony żal może manifestować się jako ból fizyczny. Rozważ terapię, pisanie dziennika lub rozmowę z bliską osobą. Łzy są naturalnym mechanizmem uzdrawiania.',
        en: 'Sadness affecting health — the Five of Cups emphasizes the need to process emotions that settle in the body. Unexpressed grief can manifest as physical pain. Consider therapy, journaling, or talking with a close person. Tears are a natural healing mechanism.'
      }
    },
    element: 'Water',
    zodiac: 'Mars in Scorpio'
  },
  
  six_of_cups: {
    symbolism: {
      pl: 'Starsze dziecko daje młodszemu kielich z kwiatami. Sześć kielichów z białymi kwiatami. Ogród i dom w tle - bezpieczeństwo dzieciństwa. Nostalgia i niewinność.',
      en: 'Older child gives younger one cup with flowers. Six cups with white flowers. Garden and house in background - childhood security. Nostalgia and innocence.'
    },
    contexts: {
      love: {
        pl: 'Powrót do korzeni miłości — Szóstka Kielichów może oznaczać stary znajomy lub pierwsza miłość, która wraca do Twojego życia. Niewinność uczuć i nostalgia mogą odświeżyć obecny związek. Dla singli to czas, gdy ktoś z przeszłości może pojawić się niespodziewanie. Pamiętaj jednak, by nie idealizować przeszłości kosztem teraźniejszości.',
        en: 'Return to love\'s roots — the Six of Cups may mean an old friend or first love returning to your life. Innocence of feelings and nostalgia can refresh your current relationship. For singles, someone from the past may appear unexpectedly. Remember, however, not to idealize the past at the expense of the present.'
      },
      career: {
        pl: 'Powrót do dawnej pracy lub miejsca — Szóstka Kielichów sygnalizuje współpracę z dawnymi kolegami lub klientami. Stare kontakty mogą otworzyć nowe drzwi. To także czas na docenianie drogi, którą przeszedłeś zawodowo. Twoje doświadczenie jest cenniejsze niż myślisz.',
        en: 'Return to former job or place — the Six of Cups signals cooperation with former colleagues or clients. Old contacts can open new doors. This is also a time to appreciate the journey you\'ve traveled professionally. Your experience is more valuable than you think.'
      },
      spiritual: {
        pl: 'Dziecięca wiara i niewinność — Szóstka Kielichów zaprasza do powrotu do duchowych korzeni i prostej, nieskomplikowanej wiary. Połącz się z tradycjami swojego dzieciństwa lub odkryj na nowo praktyki, które kiedyś dawały Ci spokój. Wewnętrzne dziecko jest bramą do duchowej prawdy.',
        en: 'Childlike faith and innocence — the Six of Cups invites a return to spiritual roots and simple, uncomplicated faith. Reconnect with your childhood traditions or rediscover practices that once gave you peace. The inner child is a gateway to spiritual truth.'
      },
      health: {
        pl: 'Uzdrowienie przez powrót do prostoty — Szóstka Kielichów podpowiada, że dziecięca radość jest lekarstwem na wiele dolegliwości. Zabawa, kontakt z naturą i proste przyjemności mogą zdziałać więcej niż skomplikowane terapie. Przypomnij sobie, co dawało Ci radość jako dziecku, i włącz to do swojej rutyny zdrowotnej.',
        en: 'Healing through return to simplicity — the Six of Cups suggests that childlike joy is medicine for many ailments. Play, nature contact, and simple pleasures can do more than complicated therapies. Recall what brought you joy as a child and incorporate it into your health routine.'
      }
    },
    element: 'Water',
    zodiac: 'Sun in Scorpio'
  },
  
  seven_of_cups: {
    symbolism: {
      pl: 'Postać patrzy na siedem kielichów w chmurach, każdy z inną wizją: zamek, klejnoty, wąż, smok, twarz, wieniec, duch. Iluzje i marzenia. Wybór między fantazjami.',
      en: 'Figure looks at seven cups in clouds, each with different vision: castle, jewels, snake, dragon, face, wreath, spirit. Illusions and dreams. Choice between fantasies.'
    },
    contexts: {
      love: {
        pl: 'Zbyt wiele romantycznych marzeń — Siódemka Kielichów ostrzega przed nierealistycznymi oczekiwaniami wobec partnera lub związku. Czas wybrać i skupić się na jednej, realnej relacji zamiast fantazjować o ideałach. Nie każda wizja miłosna jest zdrowa — odróżnij prawdziwe pragnienia serca od iluzji ego.',
        en: 'Too many romantic dreams — the Seven of Cups warns against unrealistic expectations of partner or relationship. Time to choose and focus on one real relationship instead of fantasizing about ideals. Not every romantic vision is healthy — distinguish true heart desires from ego illusions.'
      },
      career: {
        pl: 'Wiele opcji zawodowych, nie wszystkie realne — Siódemka Kielichów przestrzega przed fantazjowaniem zamiast działania. Unikaj rozpraszania się atrakcyjnymi, ale nierealnymi projektami. Wybierz jedną ścieżkę i poświęć jej pełną uwagę. Due diligence i realistyczna ocena są teraz kluczowe.',
        en: 'Many career options, not all real — the Seven of Cups warns against fantasizing instead of acting. Avoid being distracted by attractive but unrealistic projects. Choose one path and give it full attention. Due diligence and realistic assessment are key now.'
      },
      spiritual: {
        pl: 'Duchowe iluzje — Siódemka Kielichów wzywa do rozróżniania prawdy od fantazji i unikania kuszących wizji, które odciągają od rzeczywistego rozwoju. Nie każde „przebudzenie" jest autentyczne — bądź krytyczny wobec duchowych obietnic. Praktyka uziemienia pomoże oddzielić złudzenia od prawdziwych wglądów.',
        en: 'Spiritual illusions — the Seven of Cups calls for distinguishing truth from fantasy and avoiding tempting visions that distract from real growth. Not every "awakening" is authentic — be critical of spiritual promises. Grounding practice will help separate illusions from genuine insights.'
      },
      health: {
        pl: 'Unikanie rzeczywistości — Siódemka Kielichów ostrzega przed zbyt wieloma niezdrowym pokusami i eskapizmem. Alkohol, niezdrowe jedzenie, nadmierne fantazjowanie — te ucieczki nie rozwiążą problemów zdrowotnych. Konfrontuj się z rzeczywistością i podejmuj konkretne, realistyczne kroki ku zdrowiu.',
        en: 'Avoiding reality — the Seven of Cups warns against too many unhealthy temptations and escapism. Alcohol, unhealthy food, excessive fantasizing — these escapes won\'t solve health problems. Confront reality and take concrete, realistic steps toward health.'
      }
    },
    element: 'Water',
    zodiac: 'Venus in Scorpio'
  },
  
  eight_of_cups: {
    symbolism: {
      pl: 'Postać odchodzi od ośmiu ułożonych kielichów w kierunku gór. Księżyc zaćmiony - niepewność. Droga w górę - duchowe poszukiwanie. Porzucenie tego, co nie spełnia.',
      en: 'Figure walks away from eight arranged cups toward mountains. Eclipsed moon - uncertainty. Path upward - spiritual seeking. Abandoning what doesn\'t fulfill.'
    },
    contexts: {
      love: {
        pl: 'Odejście od związku, który nie spełnia — Ósemka Kielichów mówi o poszukiwaniu głębszego połączenia i odwadze porzucenia tego, co znane, ale puste. To trudna decyzja, ale konieczna dla Twojego emocjonalnego wzrostu. Dla singli to czas na porzucenie starych wzorców randkowania i szukanie autentyczności.',
        en: 'Leaving a relationship that doesn\'t fulfill — the Eight of Cups speaks of seeking deeper connection and the courage to abandon what\'s familiar but empty. It\'s a difficult decision but necessary for your emotional growth. For singles, it\'s time to abandon old dating patterns and seek authenticity.'
      },
      career: {
        pl: 'Porzucenie niespełniającej pracy — Ósemka Kielichów sygnalizuje duchowe powołanie wzywające Cię w innym kierunku. Mimo pozornego sukcesu, czujesz wewnętrzną pustkę. Odwaga zmiany kariery na bardziej znaczącą jest teraz nagrodzona. Zaufaj procesowi — najlepsze rozdziały zaczynają się od zakończenia poprzednich.',
        en: 'Abandoning unfulfilling work — the Eight of Cups signals a spiritual calling beckoning you in another direction. Despite apparent success, you feel inner emptiness. The courage to change careers to something more meaningful is rewarded now. Trust the process — the best chapters begin with ending previous ones.'
      },
      spiritual: {
        pl: 'Duchowa podróż i poszukiwanie — Ósemka Kielichów to porzucenie materialnego dla duchowego i wejście na ścieżkę wewnętrznej transformacji. To czas samotnej pielgrzymki duszy — czy to dosłownej podróży, czy wewnętrznego wycofania. Pozostaw za sobą to, co już Cię nauczyło, i idź ku głębszej prawdzie.',
        en: 'Spiritual journey and seeking — the Eight of Cups is abandoning material for spiritual and embarking on a path of inner transformation. This is a time for the soul\'s solitary pilgrimage — whether a literal journey or inner withdrawal. Leave behind what has already taught you and walk toward deeper truth.'
      },
      health: {
        pl: 'Porzucenie niezdrowych nawyków — Ósemka Kielichów mówi, że głębsze uzdrowienie wymaga odejścia od starych wzorców. Nałogi, toksyczne nawyki żywieniowe czy siedzący tryb życia muszą zostać świadomie porzucone. To emocjonalnie trudne, ale fizycznie konieczne — Twoje ciało prosi o nowy początek.',
        en: 'Abandoning unhealthy habits — the Eight of Cups says deeper healing requires departing from old patterns. Addictions, toxic eating habits, or sedentary lifestyle must be consciously abandoned. It\'s emotionally difficult but physically necessary — your body asks for a new beginning.'
      }
    },
    element: 'Water',
    zodiac: 'Saturn in Pisces'
  },
  
  nine_of_cups: {
    symbolism: {
      pl: 'Zadowolony mężczyzna siedzi przed półkolistym ustawieniem dziewięciu kielichów. Skrzyżowane ręce - satysfakcja. Bogaty strój - powodzenie. Spełnienie życzeń.',
      en: 'Satisfied man sits before semicircular arrangement of nine cups. Crossed arms - satisfaction. Rich clothing - prosperity. Wish fulfillment.'
    },
    contexts: {
      love: {
        pl: 'Emocjonalne spełnienie — Dziewiątka Kielichów to związek przynoszący szczęście i życzenia sercowe, które się spełniają. To karta manifestacji miłosnej — Twoje pragnienia stają się rzeczywistością. Dla singli to obietnica spotkania osoby, o której marzyłeś. Ciesz się tym momentem pełni — zasłużyłeś na miłosne spełnienie.',
        en: 'Emotional fulfillment — the Nine of Cups is a relationship bringing happiness and heart wishes coming true. This is a card of love manifestation — your desires become reality. For singles, it\'s a promise of meeting the person you dreamed of. Enjoy this moment of fullness — you\'ve earned romantic fulfillment.'
      },
      career: {
        pl: 'Sukces i satysfakcja zawodowa — Dziewiątka Kielichów potwierdza osiągnięcie celów i głębokie zadowolenie z pracy. To czas, by docenić swoje osiągnięcia i celebrować sukces. Twoje wysiłki zostały nagrodzone — pozwól sobie cieszyć się owocami ciężkiej pracy zanim podejmiesz nowe wyzwania.',
        en: 'Success and professional satisfaction — the Nine of Cups confirms goal achievement and deep work satisfaction. This is a time to appreciate your achievements and celebrate success. Your efforts have been rewarded — allow yourself to enjoy the fruits of hard work before taking on new challenges.'
      },
      spiritual: {
        pl: 'Duchowe spełnienie i wdzięczność — Dziewiątka Kielichów to duchowa manifestacja i moment, w którym modlitwy zostają wysłuchane. Praktyka wdzięczności jest teraz szczególnie potężna — każde podziękowanie otwiera drzwi do kolejnych błogosławieństw. Doceniaj duchową obfitość, która Cię otacza.',
        en: 'Spiritual fulfillment and gratitude — the Nine of Cups is spiritual manifestation and a moment when prayers are answered. Gratitude practice is especially powerful now — each thank you opens doors to further blessings. Appreciate the spiritual abundance surrounding you.'
      },
      health: {
        pl: 'Dobre samopoczucie — Dziewiątka Kielichów przynosi zdrowie emocjonalne i cieszenie się życiem w pełni. Twoje ciało i umysł są w harmonii. To idealny czas, by docenić swoje zdrowie i kontynuować dobre nawyki. Uważaj jednak na nadmierny hedonizm — umiar jest kluczem do trwałego dobrostanu.',
        en: 'Good well-being — the Nine of Cups brings emotional health and enjoying life fully. Your body and mind are in harmony. This is the ideal time to appreciate your health and continue good habits. Watch for excessive hedonism though — moderation is the key to lasting well-being.'
      }
    },
    element: 'Water',
    zodiac: 'Jupiter in Pisces'
  },
  
  ten_of_cups: {
    symbolism: {
      pl: 'Szczęśliwa rodzina przed domem, patrząca na tęczę z dziesięcioma kielichami. Dzieci tańczą z radości. Zielona dolina - płodność. Dom - bezpieczeństwo. Pełnia emocjonalnego szczęścia.',
      en: 'Happy family before home, looking at rainbow with ten cups. Children dance with joy. Green valley - fertility. House - security. Fullness of emotional happiness.'
    },
    contexts: {
      love: {
        pl: 'Idealne szczęście rodzinne — Dziesiątka Kielichów to spełnienie w miłości i rodzinie, błogosławiony związek, który przynosi radość całemu otoczeniu. Wasza miłość jest tęczą po burzy — symbolem nadziei i pełni. Dla singli to obietnica znalezienia prawdziwego domu w drugiej osobie. Rodzinne wartości są teraz fundamentem szczęścia.',
        en: 'Ideal family happiness — the Ten of Cups is fulfillment in love and family, a blessed relationship bringing joy to everyone around. Your love is a rainbow after the storm — a symbol of hope and completeness. For singles, it\'s a promise of finding a true home in another person. Family values are the foundation of happiness now.'
      },
      career: {
        pl: 'Równowaga między pracą a rodziną — Dziesiątka Kielichów zapowiada spełnienie we wszystkich dziedzinach życia. Twoja kariera i życie osobiste harmonijnie współistnieją. To idealny czas na firmę rodzinną, pracę z domu lub projekty łączące pasję z obowiązkami. Sukces mierzony jest szczęściem, nie tylko pieniędzmi.',
        en: 'Balance between work and family — the Ten of Cups heralds fulfillment in all areas of life. Your career and personal life harmoniously coexist. This is the ideal time for family business, working from home, or projects combining passion with responsibilities. Success is measured by happiness, not just money.'
      },
      spiritual: {
        pl: 'Duchowa pełnia i błogosławieństwo — Dziesiątka Kielichów to połączenie nieba z ziemią, chwila, w której duchowość staje się namacalna w codziennym życiu. Twoja praktyka duchowa promieniuje na rodzinę i otoczenie. To moment kulminacji duchowej podróży — cieszenie się obecnością i wdzięcznością za wszystko.',
        en: 'Spiritual fullness and blessing — the Ten of Cups is the connection of heaven with earth, a moment when spirituality becomes tangible in daily life. Your spiritual practice radiates onto family and surroundings. This is the culmination of the spiritual journey — enjoying presence and gratitude for everything.'
      },
      health: {
        pl: 'Doskonałe zdrowie rodzinne — Dziesiątka Kielichów potwierdza, że szczęście jest najlepszym źródłem zdrowia. Harmonia w relacjach, radość z życia i poczucie bezpieczeństwa wzmacniają układ odpornościowy. Wspólne aktywności rodzinne — spacery, gotowanie, zabawa — leczą ciało i duszę jednocześnie.',
        en: 'Perfect family health — the Ten of Cups confirms that happiness is the best source of health. Harmony in relationships, joy of life, and sense of security strengthen the immune system. Shared family activities — walks, cooking, play — heal body and soul simultaneously.'
      }
    },
    element: 'Water',
    zodiac: 'Mars in Pisces'
  },
  
  page_of_cups: {
    symbolism: {
      pl: 'Młodzieniec patrzy z zaskoczeniem na rybę wyskakującą z kielicha. Niebieski strój z liliami. Spokojne morze w tle. Niespodziewane emocjonalne przesłania. Twórcza inspiracja.',
      en: 'Youth looks with surprise at fish jumping from cup. Blue outfit with lilies. Calm sea in background. Unexpected emotional messages. Creative inspiration.'
    },
    contexts: {
      love: {
        pl: 'Romantyczne niespodzianki — Paź Kielichów niesie młodzieńczą miłość i emocjonalną otwartość na niespodziewane uczucia. To karta niewinnego romansu, pierwszych wyznań i poetyckich gestów. Dla par oznacza odświeżenie relacji zabawnymi, kreatywnymi pomysłami. Bądź otwarty na niespodziewane emocjonalne przesłania.',
        en: 'Romantic surprises — the Page of Cups brings youthful love and emotional openness to unexpected feelings. This is a card of innocent romance, first confessions, and poetic gestures. For couples, it means refreshing the relationship with fun, creative ideas. Be open to unexpected emotional messages.'
      },
      career: {
        pl: 'Twórcza inspiracja — Paź Kielichów przynosi artystyczne początki i intuicyjne pomysły, które mogą przerodzić się w innowacyjne projekty. To idealny czas na kreatywne branże — sztukę, design, pisarstwo. Nie ignoruj nieoczekiwanych pomysłów, nawet jeśli wydają się dziwne — mogą być genialnie oryginalne.',
        en: 'Creative inspiration — the Page of Cups brings artistic beginnings and intuitive ideas that can evolve into innovative projects. This is the ideal time for creative industries — art, design, writing. Don\'t ignore unexpected ideas even if they seem strange — they may be brilliantly original.'
      },
      spiritual: {
        pl: 'Duchowe przesłania — Paź Kielichów zachęca do rozwoju intuicji i pielęgnowania dziecięcej wiary. Sny, wizje i synchroniczności niosą teraz ważne wskazówki. Zapisuj swoje sny i medytuj na symbole, które do Ciebie przychodzą. Twoja duchowa wrażliwość rozkwita — nie tłum jej racjonalnością.',
        en: 'Spiritual messages — the Page of Cups encourages intuition development and nurturing childlike faith. Dreams, visions, and synchronicities carry important guidance now. Record your dreams and meditate on symbols that come to you. Your spiritual sensitivity is blossoming — don\'t suppress it with rationality.'
      },
      health: {
        pl: 'Słuchanie ciała — Paź Kielichów zachęca do emocjonalnego przebudzenia i twórczego uzdrawiania. Arteterapia, muzykoterapia i kreatywne formy wyrażania emocji mogą być teraz szczególnie skuteczne. Twoje ciało mówi do Ciebie — naucz się słuchać jego subtelnych sygnałów z ciekawością dziecka.',
        en: 'Listening to body — the Page of Cups encourages emotional awakening and creative healing. Art therapy, music therapy, and creative forms of emotional expression can be especially effective now. Your body speaks to you — learn to listen to its subtle signals with childlike curiosity.'
      }
    },
    element: 'Earth of Water',
    timing: {
      pl: 'Gdy przychodzą nieoczekiwane emocjonalne wiadomości.',
      en: 'When unexpected emotional messages arrive.'
    }
  },
  
  knight_of_cups: {
    symbolism: {
      pl: 'Rycerz na spokojnym koniu oferuje kielich. Skrzydła na hełmie i butach - Merkury. Rzeka i góry - emocjonalna podróż. Romantyczny pościg i ideały.',
      en: 'Knight on calm horse offers cup. Wings on helmet and boots - Mercury. River and mountains - emotional journey. Romantic pursuit and ideals.'
    },
    contexts: {
      love: {
        pl: 'Romantyczna propozycja — Rycerz Kielichów to rycerz w błyszczącej zbroi i idealistyczna miłość, która pojawia się z elegancją i gracją. To karta romantycznych gestów, wyznań i poetyckich deklaracji. Uważaj jednak na idealizowanie partnera — piękne słowa powinny iść w parze z czynami. Dla singli — ktoś wyjątkowy zbliża się ku Tobie.',
        en: 'Romantic proposal — the Knight of Cups is a knight in shining armor and idealistic love that appears with elegance and grace. This is a card of romantic gestures, confessions, and poetic declarations. Be careful about idealizing your partner though — beautiful words should be accompanied by actions. For singles — someone special approaches.'
      },
      career: {
        pl: 'Twórcza oferta — Rycerz Kielichów przynosi artystyczne przedsięwzięcie i podążanie za marzeniami zawodowymi. To idealny czas na projekty kreatywne, oferty pracy w branży artystycznej lub propozycje wymagające wyobraźni. Nie bój się marzyć o karierze, która łączy pasję z zarobkami.',
        en: 'Creative offer — the Knight of Cups brings artistic ventures and following professional dreams. This is the ideal time for creative projects, job offers in artistic industries, or proposals requiring imagination. Don\'t fear dreaming of a career combining passion with income.'
      },
      spiritual: {
        pl: 'Duchowy poszukiwacz — Rycerz Kielichów symbolizuje podążanie za wizją i idealistyczne podejście do duchowości. To karta duchowego romantyzmu — poszukiwania piękna, prawdy i miłości w każdym aspekcie życia. Podążaj za wizjami, które poruszają Twoje serce, ale zachowaj uziemienie.',
        en: 'Spiritual seeker — the Knight of Cups symbolizes following vision and idealistic approach to spirituality. This is a card of spiritual romanticism — seeking beauty, truth, and love in every aspect of life. Follow visions that move your heart, but maintain grounding.'
      },
      health: {
        pl: 'Emocjonalna podróż uzdrowienia — Rycerz Kielichów zachęca do szukania holistycznych metod leczenia, które uwzględniają emocjonalny aspekt zdrowia. Terapie oparte na wodzie (pływanie, hydroterapia), medytacja przy strumieniu lub praca z emocjami mogą przynieść głębokie uzdrowienie. Podążaj za intuicją w kwestiach zdrowotnych.',
        en: 'Emotional healing journey — the Knight of Cups encourages seeking holistic healing methods that address the emotional aspect of health. Water-based therapies (swimming, hydrotherapy), stream meditation, or emotional work can bring deep healing. Follow your intuition in health matters.'
      }
    },
    element: 'Air of Water',
    timing: {
      pl: 'Gdy przychodzi romantyczna lub twórcza propozycja.',
      en: 'When romantic or creative offer comes.'
    }
  },
  
  queen_of_cups: {
    symbolism: {
      pl: 'Królowa na tronie nad morzem trzyma ozdobny zamknięty kielich. Spojrzenie w kielich - introspekcja. Aniołki na tronie. Kamienie na brzegu - granica między emocjami a racjonalnością.',
      en: 'Queen on throne above sea holds ornate closed cup. Gaze into cup - introspection. Angels on throne. Stones on shore - boundary between emotions and rationality.'
    },
    contexts: {
      love: {
        pl: 'Głęboka emocjonalna mądrość — Królowa Kielichów to opiekuńczość, intuicja i empatyczna partnerka, która rozumie bez słów. Ta karta przynosi do związku głębokie współczucie i emocjonalne bezpieczeństwo. Dla singli oznacza przyciąganie partnera przez autentyczną wrażliwość. Zaufaj swojemu sercu — ono wie najlepiej.',
        en: 'Deep emotional wisdom — the Queen of Cups is nurturing, intuitive, and an empathic partner who understands without words. This card brings deep compassion and emotional security to relationships. For singles, it means attracting a partner through authentic sensitivity. Trust your heart — it knows best.'
      },
      career: {
        pl: 'Przywództwo przez empatię — Królowa Kielichów sprzyja pracy z ludźmi, terapii, sztuce i zawodom wymagającym intuicji. Twoja zdolność wczuwania się w potrzeby innych jest teraz Twoim największym atutem zawodowym. Rozważ karierę w pomocy innym lub kreatywnych branżach, gdzie wrażliwość jest ceniona.',
        en: 'Leadership through empathy — the Queen of Cups favors working with people, therapy, art, and professions requiring intuition. Your ability to empathize with others\' needs is your greatest professional asset now. Consider a career helping others or in creative industries where sensitivity is valued.'
      },
      spiritual: {
        pl: 'Duchowa intuicja i współczucie — Królowa Kielichów to jasnowidztwo i praca z emocjami na głębokim duchowym poziomie. Twoja zdolność odczuwania energii innych ludzi jest darem — naucz się go chronić i mądrze wykorzystywać. Medytacja na wodzie, praca ze snami i rozwijanie empatii są teraz priorytetem.',
        en: 'Spiritual intuition and compassion — the Queen of Cups is clairvoyance and working with emotions on a deep spiritual level. Your ability to sense others\' energy is a gift — learn to protect and wisely use it. Water meditation, dreamwork, and developing empathy are priorities now.'
      },
      health: {
        pl: 'Emocjonalne zdrowie — Królowa Kielichów zachęca do intuicyjnego wyczuwania potrzeb ciała i reagowania z troską. Twoje emocje mają bezpośredni wpływ na zdrowie fizyczne — zadbaj o regularne oczyszczanie emocjonalne. Kąpiele, aromaterapia i łagodne praktyki wodne przyniosą ulgę.',
        en: 'Emotional health — the Queen of Cups encourages intuitively sensing body\'s needs and responding with care. Your emotions directly impact physical health — ensure regular emotional cleansing. Baths, aromatherapy, and gentle water practices will bring relief.'
      }
    },
    element: 'Water of Water',
    timing: {
      pl: 'Gdy potrzebujesz emocjonalnej mądrości i intuicji.',
      en: 'When you need emotional wisdom and intuition.'
    }
  },
  
  king_of_cups: {
    symbolism: {
      pl: 'Król siedzi na tronie pośród burzliwego morza, ale sam pozostaje spokojny. Ryba i statek w tle. Kielich w jednej ręce, scepter w drugiej. Opanowanie emocji bez ich tłumienia.',
      en: 'King sits on throne amid turbulent sea, but remains calm himself. Fish and ship in background. Cup in one hand, scepter in other. Mastery of emotions without suppressing them.'
    },
    contexts: {
      love: {
        pl: 'Emocjonalnie dojrzały partner — Król Kielichów przynosi stabilność mimo burz i mądrą miłość opartą na doświadczeniu. To karta partnera, który potrafi zarządzać emocjami bez ich tłumienia. Dla par oznacza pogłębienie więzi przez dojrzałą komunikację. Dla singli — przyciąganie emocjonalnie inteligentnego partnera.',
        en: 'Emotionally mature partner — the King of Cups brings stability despite storms and wise love based on experience. This is a card of a partner who can manage emotions without suppressing them. For couples, it means deepening bonds through mature communication. For singles — attracting an emotionally intelligent partner.'
      },
      career: {
        pl: 'Przywództwo z emocjonalną inteligencją — Król Kielichów zachęca do spokoju w kryzysie i zarządzania zespołem z empatią. Twoja zdolność zachowania zimnej głowy w trudnych sytuacjach jest nieoceniona. To czas na dyplomację, mediację i rozwiązywanie konfliktów. Prowadź z sercem, ale nie daj się emocjom zdominować.',
        en: 'Leadership with emotional intelligence — the King of Cups encourages calm in crisis and managing teams with empathy. Your ability to keep a cool head in difficult situations is invaluable. This is a time for diplomacy, mediation, and conflict resolution. Lead with heart but don\'t let emotions dominate.'
      },
      spiritual: {
        pl: 'Duchowy mistrz emocji — Król Kielichów symbolizuje spokój medytacji i kontrolę nad emocjami bez ich tłumienia. To najwyższy poziom emocjonalnej dojrzałości duchowej. Praktykuj uważność, która pozwala obserwować emocje bez utożsamiania się z nimi. Twoja duchowa mądrość jest owocem lat pracy wewnętrznej.',
        en: 'Spiritual master of emotions — the King of Cups symbolizes meditation calm and control over emotions without suppressing them. This is the highest level of emotional spiritual maturity. Practice mindfulness that allows observing emotions without identifying with them. Your spiritual wisdom is the fruit of years of inner work.'
      },
      health: {
        pl: 'Emocjonalna równowaga — Król Kielichów zachęca do kontroli stresu i spokoju ciała i umysłu. Twoja zdolność zachowania wewnętrznego spokoju nawet w trudnych okolicznościach jest najlepszą formą profilaktyki zdrowotnej. Medytacja, głębokie oddychanie i świadoma relaksacja powinny być codzienną praktyką.',
        en: 'Emotional balance — the King of Cups encourages stress control and peace of body and mind. Your ability to maintain inner calm even in difficult circumstances is the best form of health prevention. Meditation, deep breathing, and conscious relaxation should be daily practice.'
      }
    },
    element: 'Fire of Water',
    timing: {
      pl: 'Gdy potrzebujesz emocjonalnego opanowania.',
      en: 'When you need emotional composure.'
    }
  }
};

// ============================================================================
// MINOR ARCANA - SWORDS (14 cards)
// ============================================================================

export const swordsSymbolism: Record<string, CardSymbolismData> = {
  ace_of_swords: {
    symbolism: {
      pl: 'Dłoń z chmury trzyma miecz z koroną ozdobioną oliwką i palmą - pokój i zwycięstwo. Góry w tle - wyzwania umysłowe. Przebicie przez chmury - jasność myśli.',
      en: 'Hand from cloud holds sword with crown decorated with olive and palm - peace and victory. Mountains in background - mental challenges. Breaking through clouds - clarity of thought.'
    },
    contexts: {
      love: {
        pl: 'Jasność w sprawach sercowych — prawda wychodzi na jaw i przynosi oczyszczenie. Ta karta zwiastuje nowy początek oparty na szczerości i otwartej komunikacji. Jeśli w relacji były niedomówienia, nadchodzi moment ich rozwiązania. Dla singli to czas, gdy klarowność własnych pragnień przyciąga odpowiednią osobę.',
        en: 'Clarity in heart matters — truth comes to light bringing purification and fresh understanding. This card heralds a new beginning based on honesty and open communication. If there were unspoken issues in a relationship, the moment to resolve them has arrived. For singles, clarity about your own desires attracts the right person.'
      },
      career: {
        pl: 'Przełom umysłowy otwierający nowe możliwości zawodowe — świetny moment na nowy pomysł, projekt lub zmianę kierunku kariery. Jasność w decyzjach pozwala ciąć przez biurokrację i niepewność. Wykorzystaj tę energię do podpisania ważnych umów lub rozpoczęcia negocjacji. Intelektualna przewaga jest teraz Twoim największym atutem.',
        en: 'Mental breakthrough opening new professional possibilities — excellent moment for a new idea, project, or career direction change. Clarity in decisions allows cutting through bureaucracy and uncertainty. Use this energy to sign important contracts or begin negotiations. Intellectual advantage is now your greatest asset.'
      },
      spiritual: {
        pl: 'Duchowy przełom i oświecenie — miecz prawdy przecina iluzje, które dotąd zaciemniały Twoją drogę. To moment aha, gdy nagle widzisz głębszą rzeczywistość. Medytuj z pytaniem „Co jest moją najgłębszą prawdą?" i pozwól odpowiedzi nadejść. Archetyp wojownika światła zaprasza do obrony własnych wartości.',
        en: 'Spiritual breakthrough and enlightenment — the sword of truth cuts through illusions that previously obscured your path. This is an aha moment when you suddenly see deeper reality. Meditate with the question "What is my deepest truth?" and allow the answer to arrive. The light warrior archetype invites you to defend your values.'
      },
      health: {
        pl: 'Przejrzystość w diagnozie — jeśli czekasz na wyniki badań, ta karta wskazuje na klarowność i trafne rozpoznanie. Decyzje zdrowotne podjęte teraz będą słuszne. Operacja lub zabieg mogą być wskazane i przynieść ulgę. Skup się na ostrzeniu umysłu — ćwiczenia intelektualne i odpowiedni sen są teraz kluczowe.',
        en: 'Clarity in diagnosis — if you are awaiting test results, this card points to clear and accurate recognition. Health decisions made now will be sound. Surgery or procedures may be indicated and bring relief. Focus on sharpening your mind — intellectual exercises and proper sleep are crucial now.'
      }
    },
    element: 'Air',
    timing: {
      pl: 'Gdy potrzebujesz jasności umysłu i zdecydowania.',
      en: 'When you need mental clarity and decisiveness.'
    }
  },
  
  two_of_swords: {
    symbolism: {
      pl: 'Kobieta z zawiązanymi oczami trzyma dwa skrzyżowane miecze. Księżyc za nią - intuicja ukryta. Morze i skały - emocjonalne wyzwania. Impas i potrzeba decyzji.',
      en: 'Woman with blindfolded eyes holds two crossed swords. Moon behind her - hidden intuition. Sea and rocks - emotional challenges. Stalemate and need for decision.'
    },
    contexts: {
      love: {
        pl: 'Impas w relacji — stoisz przed trudną decyzją sercową i odwlekanie niczego nie rozwiąże. Zawiązane oczy symbolizują niechęć do zobaczenia prawdy o związku. Zdejmij przepaskę i uczciwie oceń, co czujesz. Czasem najlepsza decyzja to ta, której najbardziej się boisz — zaufaj swojej intuicji.',
        en: 'Stalemate in relationship — you face a difficult heart decision and procrastination solves nothing. The blindfold symbolizes reluctance to see the truth about your relationship. Remove the covering and honestly assess what you feel. Sometimes the best decision is the one you fear most — trust your intuition.'
      },
      career: {
        pl: 'Blokada decyzyjna w sprawach zawodowych — potrzebujesz więcej informacji, zanim podejmiesz krok. Unikanie konfrontacji z szefem lub kolegami pogarsza sytuację. Rozważ za i przeciw na papierze, ale nie zwlekaj zbyt długo. Pamiętaj, że brak decyzji to też decyzja, często najgorsza.',
        en: 'Decision block in professional matters — you need more information before taking a step. Avoiding confrontation with boss or colleagues worsens the situation. Weigh pros and cons on paper, but do not delay too long. Remember that no decision is also a decision, often the worst one.'
      },
      spiritual: {
        pl: 'Duchowa ślepota wynikająca z odmowy spojrzenia w głąb siebie — intuicja jest zablokowana przez nadmiar analizy. Medytacja ciszy pomoże usunąć przepaskę z oczu duszy. Skup się na oddechu i pozwól emocjom przepłynąć bez oceniania. Prawda duchowa czeka tuż za progiem strachu.',
        en: 'Spiritual blindness arising from refusal to look within — intuition is blocked by excessive analysis. Silent meditation will help remove the blindfold from your soul. Focus on breath and let emotions flow without judgment. Spiritual truth waits just beyond the threshold of fear.'
      },
      health: {
        pl: 'Potrzeba drugiej opinii medycznej — jeśli diagnoza wydaje się niepewna, nie wahaj się skonsultować z innym specjalistą. Trudność w podejmowaniu decyzji zdrowotnych może wynikać z lęku. Zapisz swoje obawy i omów je z lekarzem. Nie ignoruj sygnałów ciała z powodu strachu przed odpowiedzią.',
        en: 'Need for a second medical opinion — if a diagnosis seems uncertain, do not hesitate to consult another specialist. Difficulty in making health decisions may stem from fear. Write down your concerns and discuss them with your doctor. Do not ignore body signals due to fear of the answer.'
      }
    },
    element: 'Air',
    zodiac: 'Moon in Libra'
  },
  
  three_of_swords: {
    symbolism: {
      pl: 'Trzy miecze przebijają czerwone serce na tle deszczu i chmur. Prosty obraz bólu serca. Żal, strata i cierpienie - ale też oczyszczenie przez łzy.',
      en: 'Three swords pierce red heart against rain and clouds background. Simple image of heartache. Grief, loss and suffering - but also cleansing through tears.'
    },
    contexts: {
      love: {
        pl: 'Ból serca, zdrada lub bolesna prawda — ta karta nie kłamie o cierpieniu w relacji. Rozstanie lub głębokie rozczarowanie mogą być nieuniknione. Pozwól sobie na żałobę, bo tłumienie emocji tylko przedłuża ból. Pamiętaj jednak, że po deszczu łez przychodzi oczyszczenie i możliwość zbudowania czegoś lepszego.',
        en: 'Heartache, betrayal, or painful truth — this card does not lie about suffering in relationship. Breakup or deep disappointment may be unavoidable. Allow yourself to grieve, as suppressing emotions only prolongs the pain. Remember though that after the rain of tears comes cleansing and the possibility of building something better.'
      },
      career: {
        pl: 'Bolesne rozczarowanie zawodowe — konflikt z kolegami, odrzucenie projektu lub utrata pozycji mogą dotknąć głęboko. Nie ukrywaj emocji, ale też nie pozwól im kierować decyzjami. Po tym trudnym okresie przyjdzie nowa perspektywa. Wykorzystaj tę lekcję do wzmocnienia swoich kompetencji i budowania odporności.',
        en: 'Painful professional disappointment — conflict with colleagues, project rejection, or loss of position may cut deep. Do not hide emotions, but also do not let them drive decisions. After this difficult period, a new perspective will come. Use this lesson to strengthen your competencies and build resilience.'
      },
      spiritual: {
        pl: 'Duchowy ból prowadzący do głębokiego wzrostu — cierpienie jest nauczycielem, który otwiera serce na współczucie. Oczyszczenie przez łzy i żal prowadzi do nowego poziomu świadomości. Praktykuj wybaczanie — sobie i innym. Archetyp zranionego uzdrowiciela przypomina, że Twoje blizny stają się źródłem mądrości.',
        en: 'Spiritual pain leading to deep growth — suffering is a teacher that opens the heart to compassion. Purification through tears and grief leads to a new level of awareness. Practice forgiveness — of yourself and others. The wounded healer archetype reminds you that your scars become a source of wisdom.'
      },
      health: {
        pl: 'Stres emocjonalny silnie wpływa na zdrowie fizyczne — serce i układ krążenia mogą być szczególnie obciążone. Potrzebujesz wsparcia bliskich lub profesjonalnej pomocy psychologicznej. Nie bagatelizuj bólu emocjonalnego, bo ciało go manifestuje. Zadbaj o regenerację przez sen, łagodny ruch i wyrażanie uczuć.',
        en: 'Emotional stress strongly affects physical health — heart and cardiovascular system may be particularly strained. You need support from loved ones or professional psychological help. Do not downplay emotional pain, as the body manifests it. Take care of recovery through sleep, gentle movement, and expressing feelings.'
      }
    },
    element: 'Air',
    zodiac: 'Saturn in Libra'
  },
  
  four_of_swords: {
    symbolism: {
      pl: 'Rycerz leży na grobowcu, trzy miecze wiszą nad nim, jeden pod nim. Witraż z błogosławieństwem. Spokój i medytacja. Odpoczynek po walce.',
      en: 'Knight lies on tomb, three swords hang above, one beneath. Stained glass with blessing. Peace and meditation. Rest after battle.'
    },
    contexts: {
      love: {
        pl: 'Potrzeba przerwy w relacji — nie chodzi o rozstanie, lecz o chwilę ciszy dla uzdrowienia ran i odzyskania perspektywy. Refleksja nad tym, czego naprawdę potrzebujesz od partnera, przyniesie odpowiedzi. Jeśli jesteś singlem, ten czas samotności jest leczniczy — nie spiesz się z nowym związkiem.',
        en: 'Need for a break in relationship — not about separation, but a moment of quiet for healing wounds and regaining perspective. Reflection on what you truly need from a partner will bring answers. If you are single, this time of solitude is healing — do not rush into a new relationship.'
      },
      career: {
        pl: 'Urlop i regeneracja są teraz konieczne — przerwa od pracy nie jest oznaką słabości, lecz mądrości. Przemyśl swoją strategię zawodową w spokoju, z dala od codziennego zgiełku. Powrót po odpoczynku przyniesie świeże spojrzenie i nową energię do działania. Planuj, ale nie działaj — czas na to przyjdzie.',
        en: 'Vacation and regeneration are now necessary — a break from work is not a sign of weakness but wisdom. Rethink your professional strategy in peace, away from daily noise. Return after rest will bring fresh perspective and new energy for action. Plan, but do not act yet — the time for that will come.'
      },
      spiritual: {
        pl: 'Retreat duchowy jest teraz najważniejszą praktyką — głęboka medytacja i cisza pozwolą na regenerację duchową po intensywnym okresie. Stwórz własną przestrzeń sacrum, choćby kącik do medytacji w domu. Archetyp uzdrowiciela w świątyni przypomina, że prawdziwa moc odrasta w ciszy i skupieniu.',
        en: 'Spiritual retreat is now the most important practice — deep meditation and silence will allow spiritual regeneration after an intense period. Create your own sacred space, even a meditation corner at home. The healer in the temple archetype reminds you that true power regrows in silence and focus.'
      },
      health: {
        pl: 'Odpoczynek jest absolutnie niezbędny — ciało i umysł domagają się rekonwalescencji po trudnym okresie. Medytacja, techniki oddechowe i wystarczający sen powinny być teraz priorytetem. Nie forsuj regeneracji — pozwól ciału wyzdrowieć we własnym tempie. Rozważ terapię manualną lub akupunkturę jako wsparcie.',
        en: 'Rest is absolutely essential — body and mind demand convalescence after a difficult period. Meditation, breathing techniques, and sufficient sleep should be your priority now. Do not force recovery — allow your body to heal at its own pace. Consider manual therapy or acupuncture as support.'
      }
    },
    element: 'Air',
    zodiac: 'Jupiter in Libra'
  },
  
  five_of_swords: {
    symbolism: {
      pl: 'Mężczyzna zbiera miecze pokonanych, którzy odchodzą smutni. Burza przemija w tle. Pyrrusowe zwycięstwo - wygrałeś, ale za jaką cenę?',
      en: 'Man collects swords of defeated who walk away sad. Storm passes in background. Pyrrhic victory - you won, but at what cost?'
    },
    contexts: {
      love: {
        pl: 'Konflikt i urazy zatruwające relację — wygrywanie kłótni za cenę utraty bliskości to pyrrusowe zwycięstwo. Zastanów się, czy wolisz mieć rację, czy szczęśliwy związek. Potrzeba pojednania jest pilna — pokaż empatię zamiast triumfu. Dla singli: unikaj relacji opartych na rywalizacji i grach psychologicznych.',
        en: 'Conflict and resentment poisoning the relationship — winning arguments at the cost of losing closeness is a Pyrrhic victory. Ask yourself whether you prefer being right or having a happy relationship. The need for reconciliation is urgent — show empathy instead of triumph. For singles: avoid relationships based on rivalry and mind games.'
      },
      career: {
        pl: 'Nieczysty sukces zawodowy — wygrywanie za wszelką cenę niszczy relacje z kolegami i reputację. Czy ten triumf jest wart spalonych mostów? Uważaj na politykę biurową i manipulacje. Lepiej wygrywać przez kompetencje niż podstęp — długoterminowe konsekwencje nieetycznego działania są poważne.',
        en: 'Tainted professional success — winning at all costs destroys relationships with colleagues and reputation. Is this triumph worth the burned bridges? Watch out for office politics and manipulation. Better to win through competence than cunning — long-term consequences of unethical behavior are serious.'
      },
      spiritual: {
        pl: 'Ego wygrywa, dusza przegrywa — ta karta uczy o prawdziwym zwycięstwie, które nie wymaga czyjejś porażki. Praktykuj pokorę i współczucie zamiast dominacji. Medytuj nad pytaniem: „Gdzie moje ego szkodzi mojemu duchowemu wzrostowi?" Archetyp wojownika cienia przypomina o ciemnej stronie ambicji.',
        en: 'Ego wins, soul loses — this card teaches about true victory that does not require someone else\'s defeat. Practice humility and compassion instead of domination. Meditate on the question: "Where is my ego harming my spiritual growth?" The shadow warrior archetype reminds of the dark side of ambition.'
      },
      health: {
        pl: 'Stres z konfliktów bezpośrednio wpływa na zdrowie — napięcie mięśni, problemy żołądkowe i bezsenność to typowe objawy. Negatywna energia kumuluje się w ciele, powodując chroniczne dolegliwości. Znajdź zdrowe ujście dla agresji — sport, sztuki walki lub kreatywne wyrażanie siebie.',
        en: 'Stress from conflicts directly affects health — muscle tension, stomach problems, and insomnia are typical symptoms. Negative energy accumulates in the body, causing chronic ailments. Find healthy outlets for aggression — sports, martial arts, or creative self-expression.'
      }
    },
    element: 'Air',
    zodiac: 'Venus in Aquarius'
  },
  
  six_of_swords: {
    symbolism: {
      pl: 'Przewoźnik wiezie kobietę i dziecko przez spokojne wody. Sześć mieczy wbitych w łódź. Woda z przodu spokojna, z tyłu wzburzona. Przejście ku lepszemu.',
      en: 'Ferryman transports woman and child across calm waters. Six swords stuck in boat. Water calm ahead, turbulent behind. Passage to better.'
    },
    contexts: {
      love: {
        pl: 'Przejście przez trudności ku spokojniejszym wodom — ta karta wskazuje na zostawianie przeszłych problemów za sobą. Podróż z partnerem, dosłowna lub emocjonalna, wzmacnia więź. Jeśli relacja przeszła kryzys, teraz nadchodzi ulga. Dla singli: przeprowadzka lub zmiana otoczenia może przynieść nową miłość.',
        en: 'Passage through difficulties toward calmer waters — this card indicates leaving past problems behind. A journey with partner, literal or emotional, strengthens the bond. If the relationship weathered a crisis, relief is now coming. For singles: relocation or change of environment may bring new love.'
      },
      career: {
        pl: 'Zmiana pracy, miejsca lub branży prowadząca do spokojniejszego środowiska zawodowego. Przejście może wymagać odwagi, ale wody przed Tobą są spokojniejsze niż te za Tobą. Rozważ relokację lub pracę zdalną jako opcje. Zabierz ze sobą zdobyte doświadczenia, ale zostaw toksyczne wzorce.',
        en: 'Job, location, or industry change leading to a calmer professional environment. The transition may require courage, but waters ahead are calmer than those behind. Consider relocation or remote work as options. Take your gained experiences with you, but leave toxic patterns behind.'
      },
      spiritual: {
        pl: 'Duchowe przejście i transformacja — zostawiasz stary sposób myślenia i duchowe nawyki, które już nie służą. To podróż przez nieznane wody, ale przewodnik jest z Tobą. Medytuj nad tym, co chcesz zabrać ze sobą na nowy etap, a co zostawić. Archetyp przewoźnika dusz towarzyszy transformacji.',
        en: 'Spiritual passage and transformation — you are leaving behind old ways of thinking and spiritual habits that no longer serve you. This is a journey through unknown waters, but a guide is with you. Meditate on what you want to take with you to the new stage and what to leave behind. The soul ferryman archetype accompanies the transformation.'
      },
      health: {
        pl: 'Poprawa po trudnym okresie zdrowotnym — rekonwalescencja przebiega pomyślnie, choć wymaga cierpliwości. Zmiana klimatu, diety lub otoczenia może przyspieszyć powrót do zdrowia. Rozważ terapie wodne — pływanie, hydroterapię lub kąpiele lecznicze. Ciało stopniowo odzyskuje równowagę.',
        en: 'Improvement after a difficult health period — convalescence progresses well, though it requires patience. Change of climate, diet, or environment may accelerate recovery. Consider water therapies — swimming, hydrotherapy, or healing baths. The body gradually regains balance.'
      }
    },
    element: 'Air',
    zodiac: 'Mercury in Aquarius'
  },
  
  seven_of_swords: {
    symbolism: {
      pl: 'Mężczyzna wymyka się z obozu, niosąc pięć mieczy, dwa zostawiając. Spojrzenie przez ramię - przebiegłość. Namioty wojskowe w tle. Strategia i spryt, czasem oszustwo.',
      en: 'Man sneaks away from camp, carrying five swords, leaving two. Glance over shoulder - cunning. Military tents in background. Strategy and cleverness, sometimes deception.'
    },
    contexts: {
      love: {
        pl: 'Nieszczerość lub tajemnice zatruwające relację — ktoś może ukrywać prawdziwe intencje lub prowadzić podwójne życie. Unikanie konfrontacji pogarsza sytuację. Spryt i manipulacja w miłości nigdy nie budują trwałych więzi. Bądź szczery ze sobą — czy sam nie ukrywasz czegoś przed partnerem?',
        en: 'Insincerity or secrets poisoning the relationship — someone may be hiding true intentions or leading a double life. Avoiding confrontation worsens the situation. Cunning and manipulation in love never build lasting bonds. Be honest with yourself — are you not hiding something from your partner?'
      },
      career: {
        pl: 'Strategiczne działanie w biznesie wymaga sprytu, ale granica między strategią a nieuczciwością jest cienka. Uważaj na kolegów, którzy mogą przypisywać sobie Twoje zasługi. Chroń swoją własność intelektualną i dokumentuj ustalenia. Czasem lepiej działać samodzielnie niż dzielić się planami zbyt wcześnie.',
        en: 'Strategic action in business requires cleverness, but the line between strategy and dishonesty is thin. Watch out for colleagues who may claim your credit. Protect your intellectual property and document agreements. Sometimes it is better to act independently than share plans too early.'
      },
      spiritual: {
        pl: 'Samozwańcze ścieżki duchowe i unikanie prawdy o sobie — ta karta wzywa do radykalnej uczciwości wewnętrznej. Gdzie oszukujesz samego siebie? Jakie duchowe „skróty" stosujesz? Prawdziwy rozwój wymaga odwagi patrzenia w lustro bez maski. Medytuj nad autentycznością swoich duchowych praktyk.',
        en: 'Self-appointed spiritual paths and avoiding truth about yourself — this card calls for radical inner honesty. Where are you deceiving yourself? What spiritual "shortcuts" are you taking? True growth requires courage to look in the mirror without a mask. Meditate on the authenticity of your spiritual practices.'
      },
      health: {
        pl: 'Unikanie lekarzy lub diagnozy to niebezpieczna gra ze zdrowiem — ukrywanie problemów zdrowotnych przed sobą i bliskimi tylko pogarsza sytuację. Przestań ignorować objawy i umów się na badania. Szczerość wobec lekarza jest kluczowa dla trafnej diagnozy. Nie szukaj wymówek — Twoje zdrowie jest ważniejsze niż komfort unikania.',
        en: 'Avoiding doctors or diagnosis is a dangerous game with health — hiding health problems from yourself and loved ones only worsens the situation. Stop ignoring symptoms and schedule checkups. Honesty with your doctor is key for accurate diagnosis. Do not seek excuses — your health is more important than the comfort of avoidance.'
      }
    },
    element: 'Air',
    zodiac: 'Moon in Aquarius'
  },
  
  eight_of_swords: {
    symbolism: {
      pl: 'Kobieta związana i z zawiązanymi oczami stoi wśród ośmiu mieczy. Woda u stóp, zamek w tle. Luźne więzy - ograniczenia są głównie w umyśle.',
      en: 'Woman bound and blindfolded stands among eight swords. Water at feet, castle in background. Loose bonds - limitations are mainly in mind.'
    },
    contexts: {
      love: {
        pl: 'Poczucie uwięzienia w relacji, które jest głównie iluzją umysłu — ograniczające myśli i przekonania tworzą więzienie, z którego wyjście jest bliżej, niż myślisz. Więzy są luźne — wystarczy zdecydować się na zmianę. Porozmawiaj szczerze z partnerem o swoich potrzebach. Uwolnienie zaczyna się od zmiany perspektywy.',
        en: 'Feeling trapped in a relationship that is mainly an illusion of the mind — limiting thoughts and beliefs create a prison from which the exit is closer than you think. The bonds are loose — you just need to decide on change. Talk honestly with your partner about your needs. Liberation begins with a change of perspective.'
      },
      career: {
        pl: 'Poczucie braku opcji zawodowych to umysłowe ograniczenie, nie rzeczywistość — zmień perspektywę i zobaczysz możliwości, które były ukryte. Strach przed zmianą trzyma Cię w złotej klatce. Porozmawiaj z mentorem lub coachem, który pomoże Ci zobaczyć alternatywy. Twoje kompetencje są większe, niż sądzisz.',
        en: 'Feeling of no professional options is a mental limitation, not reality — change perspective and you will see possibilities that were hidden. Fear of change keeps you in a golden cage. Talk to a mentor or coach who will help you see alternatives. Your competencies are greater than you think.'
      },
      spiritual: {
        pl: 'Duchowe uwięzienie przez własne przekonania i dogmaty — czas zdjąć przepaskę z oczu i zobaczyć, że ograniczenia nałożyłeś sobie sam. Medytacja uważności pomoże rozpoznać wzorce myślowe, które Cię blokują. Każde przekonanie typu „nie mogę" jest zaproszeniem do głębszego zbadania. Prawdziwa wolność jest stanem umysłu.',
        en: 'Spiritual imprisonment by own beliefs and dogmas — time to remove the blindfold and see that you imposed the limitations yourself. Mindfulness meditation will help recognize thought patterns that block you. Every belief of "I cannot" is an invitation for deeper examination. True freedom is a state of mind.'
      },
      health: {
        pl: 'Psychosomatyczne problemy wynikające z umysłowych ograniczeń — ciało manifestuje to, czego umysł nie chce zaakceptować. Terapia poznawczo-behawioralna może pomóc przerwać cykl negatywnych myśli wpływających na zdrowie. Rozważ też techniki somatyczne jak joga czy tai chi, które integrują umysł z ciałem.',
        en: 'Psychosomatic problems arising from mental limitations — the body manifests what the mind refuses to accept. Cognitive-behavioral therapy can help break the cycle of negative thoughts affecting health. Also consider somatic techniques like yoga or tai chi that integrate mind with body.'
      }
    },
    element: 'Air',
    zodiac: 'Jupiter in Gemini'
  },
  
  nine_of_swords: {
    symbolism: {
      pl: 'Osoba siedzi w łóżku w nocy, zakrywając twarz dłońmi. Dziewięć mieczy wisi na ścianie. Kołdra z astrologicznymi i różanymi wzorami. Niepokój, koszmary i lęki umysłu.',
      en: 'Person sits in bed at night, covering face with hands. Nine swords hang on wall. Quilt with astrological and rose patterns. Anxiety, nightmares and mental fears.'
    },
    contexts: {
      love: {
        pl: 'Lęki i obawy o związek nie dają spać — umysł wyolbrzymia problemy i tworzy katastroficzne scenariusze. Bezsenność przez zmartwienia o partnera lub przyszłość relacji wymaga uwagi. Porozmawiaj o swoich obawach zamiast dusić je w sobie. Większość lęków nigdy się nie spełnia — oddech i obecność w chwili przynoszą ulgę.',
        en: 'Fears and worries about relationship keep you awake — the mind exaggerates problems and creates catastrophic scenarios. Insomnia from worries about partner or future of relationship needs attention. Talk about your fears instead of suppressing them. Most fears never come true — breath and presence in the moment bring relief.'
      },
      career: {
        pl: 'Stres i niepokój zawodowy osiągnęły poziom, który wymaga interwencji — bezsenność z powodu pracy to sygnał alarmowy. Czas poprosić o wsparcie, czy to od przełożonego, coacha czy terapeuty. Zapisz swoje obawy przed snem, aby uwolnić umysł. Problemy wyglądają inaczej rano — pozwól sobie na odpoczynek.',
        en: 'Professional stress and anxiety have reached a level requiring intervention — insomnia due to work is an alarm signal. Time to ask for support, whether from a supervisor, coach, or therapist. Write down your worries before sleep to free your mind. Problems look different in the morning — allow yourself to rest.'
      },
      spiritual: {
        pl: 'Ciemna noc duszy — lęki duchowe i egzystencjalne pytania budzą Cię o trzeciej w nocy. Przezwyciężenie tego kryzysu wymaga wiary w proces i akceptacji niewiedzy. Modlitwa, mantra lub afirmacja przed snem mogą przynieść spokój. Pamiętaj, że ciemna noc zawsze poprzedza duchowy świt.',
        en: 'Dark night of the soul — spiritual fears and existential questions wake you at three in the morning. Overcoming this crisis requires faith in the process and acceptance of not knowing. Prayer, mantra, or affirmation before sleep can bring peace. Remember that the dark night always precedes spiritual dawn.'
      },
      health: {
        pl: 'Bezsenność i niepokój to poważne sygnały, że zdrowie psychiczne wymaga natychmiastowej uwagi. Chroniczny stres wyniszcza organizm — rozważ konsultację psychiatryczną lub psychologiczną. Techniki relaksacyjne, ograniczenie kofeiny i regularna rutyna snu mogą pomóc. Nie lekceważ tego — zdrowie psychiczne jest fundamentem zdrowia fizycznego.',
        en: 'Insomnia and anxiety are serious signals that mental health needs immediate attention. Chronic stress depletes the body — consider psychiatric or psychological consultation. Relaxation techniques, caffeine reduction, and regular sleep routine can help. Do not dismiss this — mental health is the foundation of physical health.'
      }
    },
    element: 'Air',
    zodiac: 'Mars in Gemini'
  },
  
  ten_of_swords: {
    symbolism: {
      pl: 'Mężczyzna leży na ziemi z dziesięcioma mieczami w plecach. Czarne niebo, ale złote światło na horyzoncie - nadzieja po najgorszym. Koniec i odrodzenie.',
      en: 'Man lies on ground with ten swords in back. Black sky but golden light on horizon - hope after worst. End and rebirth.'
    },
    contexts: {
      love: {
        pl: 'Zdrada lub dramatyczny koniec relacji — choć ból jest teraz przytłaczający, najgorsze jest już za Tobą. Złote światło na horyzoncie symbolizuje nowy początek, który nadchodzi. Nie próbuj ratować tego, co się skończyło — skup się na uzdrawianiu siebie. Z popiołów tej relacji narodzi się mądrzejsza wersja Ciebie.',
        en: 'Betrayal or dramatic end of relationship — though pain is now overwhelming, the worst is already behind you. Golden light on the horizon symbolizes a new beginning that is coming. Do not try to save what has ended — focus on healing yourself. From the ashes of this relationship, a wiser version of you will be born.'
      },
      career: {
        pl: 'Dno kariery zostało osiągnięte — zwolnienie, bankructwo lub totalna porażka projektu to koniec jednego rozdziału, nie całej historii. Jedyna droga prowadzi teraz w górę. Czas na kompletny restart i przemyślenie, czym naprawdę chcesz się zajmować. Najlepsze kariery często zaczynają się od totalnego zerowania.',
        en: 'Career bottom has been reached — layoff, bankruptcy, or total project failure is the end of one chapter, not the whole story. The only way now leads up. Time for a complete restart and rethinking what you truly want to do. The best careers often begin from total reset.'
      },
      spiritual: {
        pl: 'Ego całkowicie pokonane — to paradoksalnie najlepszy punkt wyjścia do duchowego odrodzenia. Ciemność przed świtem jest najgęstsza. Poddaj się procesowi transformacji i nie próbuj kontrolować wyniku. Medytacja nad śmiercią ego i odrodzeniem ducha pomoże przejść przez ten próg. Jesteś bliżej przebudzenia niż kiedykolwiek.',
        en: 'Ego completely defeated — paradoxically this is the best starting point for spiritual rebirth. Darkness before dawn is the thickest. Surrender to the transformation process and do not try to control the outcome. Meditation on ego death and spirit rebirth will help cross this threshold. You are closer to awakening than ever.'
      },
      health: {
        pl: 'Najgorsze minęło — kryzys zdrowotny osiągnął szczyt i teraz rozpoczyna się powolna regeneracja. Potrzeba całkowitej zmiany stylu życia — diety, aktywności, nawyków i podejścia do zdrowia. Ciało ma niesamowitą zdolność regeneracji, jeśli dasz mu odpowiednie warunki. Traktuj to jako odrodzenie, nie tylko wyzdrowienie.',
        en: 'The worst has passed — health crisis has peaked and now slow regeneration begins. A complete lifestyle change is needed — diet, activity, habits, and approach to health. The body has an amazing ability to regenerate if given proper conditions. Treat this as rebirth, not just recovery.'
      }
    },
    element: 'Air',
    zodiac: 'Sun in Gemini'
  },
  
  page_of_swords: {
    symbolism: {
      pl: 'Młodzieniec stoi na wzgórzu, trzymając miecz do góry. Wiatr wieje przez chmury. Ptaki w niebie - myśli. Ciekawość i czujność umysłu.',
      en: 'Youth stands on hill, holding sword up. Wind blows through clouds. Birds in sky - thoughts. Curiosity and mental alertness.'
    },
    contexts: {
      love: {
        pl: 'Ciekawość i badanie związku — nadmierne analizowanie uczuć może jednak oddalać od ich prawdziwego przeżywania. Energia Pazia Mieczy zachęca do zadawania pytań, ale też do słuchania odpowiedzi serca, nie tylko umysłu. W nowym związku: fascynacja intelektualna może być początkiem głębszej więzi.',
        en: 'Curiosity and examining relationship — over-analyzing feelings can however distance you from truly experiencing them. The Page of Swords energy encourages asking questions, but also listening to heart\'s answers, not just the mind\'s. In a new relationship: intellectual fascination can be the beginning of a deeper bond.'
      },
      career: {
        pl: 'Nowe pomysły i komunikacja otwierają drzwi zawodowe — energia Pazia Mieczy sprzyja badaniu możliwości, nauce i zbieraniu informacji. To doskonały czas na kursy, szkolenia lub rozpoczęcie nowego projektu badawczego. Bądź czujny na okazje — Twoja ciekawość jest teraz Twoją supermocą.',
        en: 'New ideas and communication open professional doors — the Page of Swords energy favors exploring possibilities, learning, and gathering information. This is an excellent time for courses, training, or starting a new research project. Stay alert for opportunities — your curiosity is now your superpower.'
      },
      spiritual: {
        pl: 'Intelektualne podejście do duchowości — pytania i badanie są naturalnym etapem drogi, ale nie zastąpią bezpośredniego doświadczenia. Czytaj, studiuj i dyskutuj, ale pamiętaj o praktyce. Medytacja analityczna może być teraz szczególnie owocna. Archetyp duchowego studenta zaprasza do pokory wobec tajemnicy.',
        en: 'Intellectual approach to spirituality — questions and investigation are a natural stage of the journey, but cannot replace direct experience. Read, study, and discuss, but remember about practice. Analytical meditation can be especially fruitful now. The spiritual student archetype invites humility before mystery.'
      },
      health: {
        pl: 'Badanie zdrowia i szukanie informacji medycznych — czujność na sygnały ciała jest teraz ważna. Nie ignoruj drobnych objawów, ale też nie popadaj w hipochondrię. Rozważ pełne badania profilaktyczne. Edukacja zdrowotna i świadome podejście do wellness to klucz do dobrego samopoczucia w tym okresie.',
        en: 'Health investigation and seeking medical information — alertness to body signals is important now. Do not ignore minor symptoms, but also do not fall into hypochondria. Consider comprehensive preventive checkups. Health education and conscious approach to wellness are key to feeling good during this period.'
      }
    },
    element: 'Earth of Air',
    timing: {
      pl: 'Gdy potrzebujesz informacji i intelektualnej jasności.',
      en: 'When you need information and intellectual clarity.'
    }
  },
  
  knight_of_swords: {
    symbolism: {
      pl: 'Rycerz na galopującym koniu z mieczem uniesionym do ataku. Burzowe chmury i wiatr. Ptaki i drzewa uginające się pod wiatrem. Szybkie działanie i impulsywność.',
      en: 'Knight on galloping horse with sword raised for attack. Storm clouds and wind. Birds and trees bending under wind. Fast action and impulsiveness.'
    },
    contexts: {
      love: {
        pl: 'Impulsywne działanie w miłości — słowa wypowiedziane bez przemyślenia mogą ranić głęboko i wywoływać niepotrzebne konflikty. Energia Rycerza Mieczy pcha do szybkich deklaracji lub pochopnych decyzji o rozstaniu. Zwolnij i policz do dziesięciu, zanim powiesz coś, czego będziesz żałować. Pasja jest piękna, ale wymaga kierownictwa.',
        en: 'Impulsive action in love — words spoken without thinking can wound deeply and provoke unnecessary conflicts. The Knight of Swords energy pushes toward quick declarations or hasty breakup decisions. Slow down and count to ten before saying something you will regret. Passion is beautiful but requires direction.'
      },
      career: {
        pl: 'Szybkie działanie w karierze przynosi wyniki, ale czasem zbyt pochopne decyzje kosztują drogo. Energia Rycerza Mieczy daje odwagę do rzucenia się w nowy projekt lub konfrontacji z przełożonym. Wykorzystaj tę determinację, ale zaprzęgnij ją do strategicznego planu. Szybkość bez kierunku to chaos.',
        en: 'Fast career action brings results, but sometimes too hasty decisions cost dearly. The Knight of Swords energy gives courage to dive into a new project or confront a supervisor. Use this determination, but harness it to a strategic plan. Speed without direction is chaos.'
      },
      spiritual: {
        pl: 'Intelektualna walka o prawdę — aktywne poszukiwanie wiedzy duchowej z pasją wojownika. Uważaj jednak, aby nie zamienić duchowej ścieżki w pole bitwy ego. Studiuj różne tradycje, ale z pokorą. Archetyp duchowego wojownika zaprasza do obrony prawdy, nie do atakowania cudzych przekonań.',
        en: 'Intellectual fight for truth — active seeking of spiritual knowledge with warrior passion. Be careful, however, not to turn the spiritual path into an ego battlefield. Study various traditions, but with humility. The spiritual warrior archetype invites defending truth, not attacking others\' beliefs.'
      },
      health: {
        pl: 'Impulsywne decyzje zdrowotne mogą zaszkodzić — potrzeba zwolnienia tempa i przemyślenia swoich wyborów. Nadmierna intensywność treningów grozi kontuzją. Energia Rycerza Mieczy sprzyja nagłym zmianom diety lub reżimu ćwiczeń — lepiej wprowadzać zmiany stopniowo. Zadbaj o głowę — migreny i napięcia są możliwe.',
        en: 'Impulsive health decisions can cause harm — need to slow down and think through your choices. Excessive training intensity risks injury. The Knight of Swords energy favors sudden diet or exercise regime changes — better to introduce changes gradually. Take care of your head — migraines and tension are possible.'
      }
    },
    element: 'Fire of Air',
    timing: {
      pl: 'Gdy potrzeba szybkiego, zdecydowanego działania.',
      en: 'When fast, decisive action is needed.'
    }
  },
  
  queen_of_swords: {
    symbolism: {
      pl: 'Królowa na tronie z jedną ręką uniesioną, w drugiej miecz. Profil pokazuje jasność myśli. Chmury u stóp, błękitne niebo wyżej. Mądrość przez doświadczenie bólu.',
      en: 'Queen on throne with one hand raised, sword in other. Profile shows clarity of thought. Clouds at feet, blue sky above. Wisdom through pain experience.'
    },
    contexts: {
      love: {
        pl: 'Niezależna i inteligentna partnerka lub partner — prawda jest ważniejsza niż komfort w tej relacji. Królowa Mieczy stawia wysokie wymagania, ale oferuje głęboką lojalność i szacunek. W związku: czas na szczerą rozmowę o oczekiwaniach. Dla singli: przyciągasz osobę o silnym intelekcie i jasnych granicach.',
        en: 'Independent and intelligent partner — truth is more important than comfort in this relationship. The Queen of Swords sets high standards but offers deep loyalty and respect. In a relationship: time for honest conversation about expectations. For singles: you attract a person of strong intellect and clear boundaries.'
      },
      career: {
        pl: 'Jasność i zdecydowanie w pracy — energia Królowej Mieczy daje siłę do sprawiedliwego przywództwa i podejmowania trudnych decyzji. Twoja zdolność do obiektywnej analizy jest teraz kluczowa. Nie bój się wyrażać niepopularnych opinii, jeśli są słuszne. Komunikacja oparta na faktach przyniesie szacunek zespołu.',
        en: 'Clarity and decisiveness at work — the Queen of Swords energy gives strength for fair leadership and making tough decisions. Your ability for objective analysis is now crucial. Do not be afraid to express unpopular opinions if they are right. Fact-based communication will earn team respect.'
      },
      spiritual: {
        pl: 'Duchowa mądrość zdobyta przez trudności i cierpienie — Królowa Mieczy wie, że prawda wyzwala, nawet gdy boli. Praktykuj bezstronną obserwację swoich myśli i emocji. Medytacja wglądu (vipassana) jest teraz szczególnie wskazana. Archetyp mądrej kobiety, która przeszła przez ogień, jest Twoim przewodnikiem.',
        en: 'Spiritual wisdom gained through hardships and suffering — the Queen of Swords knows that truth liberates, even when it hurts. Practice impartial observation of your thoughts and emotions. Insight meditation (vipassana) is especially indicated now. The archetype of the wise woman who passed through fire is your guide.'
      },
      health: {
        pl: 'Jasna diagnoza i racjonalne decyzje zdrowotne — podejdź do kwestii zdrowotnych z chłodną głową i otwartym umysłem. Szukaj specjalistów, którzy komunikują się jasno i otwarcie. Unikaj emocjonalnych reakcji na wyniki badań — fakty są Twoim sprzymierzeńcem. Dbaj o zdrowie psychiczne poprzez journaling i terapię.',
        en: 'Clear diagnosis and rational health decisions — approach health matters with a cool head and open mind. Seek specialists who communicate clearly and openly. Avoid emotional reactions to test results — facts are your ally. Take care of mental health through journaling and therapy.'
      }
    },
    element: 'Water of Air',
    timing: {
      pl: 'Gdy potrzebujesz obiektywnej oceny sytuacji.',
      en: 'When you need objective assessment of situation.'
    }
  },
  
  king_of_swords: {
    symbolism: {
      pl: 'Król siedzi na tronie z mieczem w prawej ręce. Spokojny wyraz twarzy - opanowany umysł. Motyle i księżyc na tronie. Autorytet intelektualny i sprawiedliwość.',
      en: 'King sits on throne with sword in right hand. Calm expression - composed mind. Butterflies and moon on throne. Intellectual authority and justice.'
    },
    contexts: {
      love: {
        pl: 'Racjonalny partner, który ceni logikę nad emocje — może brakować mu emocjonalnego ciepła, ale oferuje sprawiedliwość i stabilność. W związku: potrzebujesz więcej czułości? Powiedz to wprost, bo ten partner nie czyta między wierszami. Dla singli: przyciągasz intelektualistę o silnych zasadach moralnych.',
        en: 'Rational partner who values logic over emotion — may lack emotional warmth, but offers fairness and stability. In a relationship: do you need more tenderness? Say it directly, as this partner does not read between the lines. For singles: you attract an intellectual with strong moral principles.'
      },
      career: {
        pl: 'Autorytet i ekspertyza są teraz Twoimi największymi atutami — Król Mieczy reprezentuje przywództwo przez wiedzę i sprawiedliwe decyzje. To doskonały czas na awans, ekspertyzę lub konsultacje. Twoja zdolność do jasnego myślenia i komunikacji wyróżnia Cię wśród kolegów. Działaj z pozycji autorytetu.',
        en: 'Authority and expertise are now your greatest assets — the King of Swords represents leadership through knowledge and fair decisions. This is an excellent time for promotion, expertise, or consulting. Your ability for clear thinking and communication sets you apart among colleagues. Act from a position of authority.'
      },
      spiritual: {
        pl: 'Duchowy nauczyciel intelektu — Król Mieczy łączy mądrość umysłu z etycznymi zasadami. Prawda i sprawiedliwość są filarem duchowej praktyki. Studiuj filozofię, etykę i logikę jako ścieżki do oświecenia. Archetyp sprawiedliwego króla przypomina, że prawdziwa mądrość służy wszystkim, nie tylko sobie.',
        en: 'Spiritual teacher of intellect — the King of Swords combines wisdom of mind with ethical principles. Truth and justice are pillars of spiritual practice. Study philosophy, ethics, and logic as paths to enlightenment. The just king archetype reminds that true wisdom serves everyone, not just oneself.'
      },
      health: {
        pl: 'Logiczne decyzje zdrowotne oparte na opinii ekspertów i specjalistów — nie polegaj na domysłach, lecz na twardych danych i badaniach. Skonsultuj się z najlepszymi dostępnymi specjalistami. Podejdź do zdrowia jak do projektu — zbierz fakty, stwórz plan i konsekwentnie go realizuj. Umysł jest Twoim najsilniejszym narzędziem uzdrawiania.',
        en: 'Logical health decisions based on expert and specialist opinions — do not rely on guesswork, but on hard data and research. Consult with the best available specialists. Approach health like a project — gather facts, create a plan, and consistently execute it. The mind is your strongest healing tool.'
      }
    },
    element: 'Air of Air',
    timing: {
      pl: 'Gdy potrzebujesz autorytatywnej rady lub decyzji.',
      en: 'When you need authoritative advice or decision.'
    }
  }
};

// ============================================================================
// MINOR ARCANA - PENTACLES (14 cards)
// ============================================================================

export const pentaclesSymbolism: Record<string, CardSymbolismData> = {
  ace_of_pentacles: {
    symbolism: {
      pl: 'Dłoń z chmury trzyma złoty pentakl. Ogród z kwitnącymi liliami i łukowatą bramą prowadzącą do gór. Obfitość i nowe materialne możliwości.',
      en: 'Hand from cloud holds golden pentacle. Garden with blooming lilies and arched gate leading to mountains. Abundance and new material opportunities.'
    },
    contexts: {
      love: {
        pl: 'Nowy stabilny związek z solidnymi materialnymi fundamentami — ta karta zapowiada miłość, która rośnie powoli, ale na trwałym gruncie. Wspólne budowanie domu, planowanie przyszłości i inwestowanie w relację przynoszą owoce. Dla singli: nowa osoba pojawi się w kontekście pracy, finansów lub wspólnych zainteresowań praktycznych.',
        en: 'New stable relationship with solid material foundations — this card announces love that grows slowly but on lasting ground. Building a home together, planning the future, and investing in the relationship bear fruit. For singles: a new person will appear in the context of work, finances, or shared practical interests.'
      },
      career: {
        pl: 'Nowa szansa finansowa, praca lub inwestycja otwierają drzwi do prosperity — As Pentakli to najlepsza karta na rozpoczęcie biznesu lub podpisanie lukratywnego kontraktu. Energia obfitości wspiera każde nowe przedsięwzięcie materialne. Nie wahaj się sięgnąć po tę złotą monetę — jest Twoja, jeśli po nią sięgniesz.',
        en: 'New financial opportunity, job, or investment opens doors to prosperity — the Ace of Pentacles is the best card for starting a business or signing a lucrative contract. The energy of abundance supports every new material venture. Do not hesitate to reach for this golden coin — it is yours if you reach for it.'
      },
      spiritual: {
        pl: 'Duchowość w materii — uziemienie praktyk duchowych w codziennym życiu jest teraz kluczowe. Sacrum nie istnieje tylko w świątyni, ale także w ogrodzie, kuchni i warsztacie. Praktykuj wdzięczność za materialne błogosławieństwa. Medytacja chodzona po ziemi (grounding) pomoże połączyć niebo z ziemią.',
        en: 'Spirituality in matter — grounding spiritual practices in daily life is now crucial. The sacred does not exist only in temples but also in gardens, kitchens, and workshops. Practice gratitude for material blessings. Walking meditation on earth (grounding) will help connect heaven with earth.'
      },
      health: {
        pl: 'Inwestycja w zdrowie przyniesie długoterminowe korzyści — to doskonały czas na nowy początek wellness, zakup karty na siłownię lub zmianę diety. Traktuj ciało jako świątynię, która zasługuje na najlepsze paliwo i opiekę. Badania profilaktyczne teraz zaprocentują na lata. Postaw na jakość w jedzeniu i suplementacji.',
        en: 'Investment in health will bring long-term benefits — this is an excellent time for a new wellness beginning, gym membership, or diet change. Treat your body as a temple deserving the best fuel and care. Preventive checkups now will pay off for years. Prioritize quality in food and supplementation.'
      }
    },
    element: 'Earth',
    timing: {
      pl: 'Jesień, lub gdy pojawia się nowa materialna szansa.',
      en: 'Autumn, or when new material opportunity appears.'
    }
  },
  
  two_of_pentacles: {
    symbolism: {
      pl: 'Młodzieniec żongluje dwoma pentaklami połączonymi nieskończonością. Morze z wzburzonymi falami i statkami w tle. Elastyczność i równoważenie.',
      en: 'Youth juggles two pentacles connected by infinity. Sea with turbulent waves and ships in background. Flexibility and balancing.'
    },
    contexts: {
      love: {
        pl: 'Żonglowanie związkiem i innymi obowiązkami wymaga teraz elastyczności — nie zaniedbuj partnera na rzecz pracy czy finansów. Komunikacja o priorytetach jest kluczowa. W związku: ustalcie wspólny harmonogram, który da przestrzeń na bliskość. Dla singli: zbyt zajęte życie może odstraszać potencjalnych partnerów.',
        en: 'Juggling relationship and other duties requires flexibility now — do not neglect your partner for work or finances. Communication about priorities is key. In a relationship: establish a shared schedule that allows space for closeness. For singles: too busy a life may scare away potential partners.'
      },
      career: {
        pl: 'Wiele projektów naraz wymaga mistrzostwa w zarządzaniu czasem — elastyczność finansowa i organizacyjna jest teraz Twoim największym atutem. Nie bój się żonglować zadaniami, ale pamiętaj o priorytetach. Rozważ narzędzia do zarządzania projektami. Adaptacja do zmiennych warunków rynkowych przyniesie sukces.',
        en: 'Many projects at once require mastery in time management — financial and organizational flexibility is now your greatest asset. Do not be afraid to juggle tasks, but remember priorities. Consider project management tools. Adaptation to changing market conditions will bring success.'
      },
      spiritual: {
        pl: 'Równowaga między duchowym a materialnym życiem — nie musisz rezygnować z jednego dla drugiego. Adaptacja i elastyczność w praktyce duchowej pozwalają na integrację sacrum z codziennością. Symbol nieskończoności łączący pentakle przypomina, że duchowość i materia są dwoma stronami tej samej monety.',
        en: 'Balance between spiritual and material life — you do not have to give up one for the other. Adaptation and flexibility in spiritual practice allow integration of the sacred with the everyday. The infinity symbol connecting pentacles reminds that spirituality and matter are two sides of the same coin.'
      },
      health: {
        pl: 'Równowaga w stylu życia jest teraz kluczowa — żonglowanie obowiązkami może prowadzić do zaniedbania zdrowia. Adaptacja do zmian wymaga elastycznego podejścia do ćwiczeń i diety. Krótkie, regularne sesje ruchu są lepsze niż sporadyczne maratony. Priorytetyzuj sen jako fundament równowagi.',
        en: 'Balance in lifestyle is now crucial — juggling duties can lead to health neglect. Adaptation to changes requires a flexible approach to exercise and diet. Short, regular movement sessions are better than sporadic marathons. Prioritize sleep as the foundation of balance.'
      }
    },
    element: 'Earth',
    zodiac: 'Jupiter in Capricorn'
  },
  
  three_of_pentacles: {
    symbolism: {
      pl: 'Rzemieślnik pracuje nad katedrą, konsultując się z mnichem i architektem. Plany w rękach. Współpraca i mistrzostwo rzemiosła.',
      en: 'Craftsman works on cathedral, consulting with monk and architect. Plans in hands. Collaboration and craftsmanship mastery.'
    },
    contexts: {
      love: {
        pl: 'Budowanie związku razem jako wspólny projekt — współpraca w relacji przynosi teraz najlepsze rezultaty. Wspólne projekty, remont domu lub planowanie podróży wzmacniają więź. Wzajemne uznanie i szacunek za wkład każdej osoby jest kluczowe. Dla singli: miłość może pojawić się w środowisku zawodowym lub edukacyjnym.',
        en: 'Building relationship together as a shared project — collaboration in the relationship brings the best results now. Joint projects, home renovation, or travel planning strengthen the bond. Mutual recognition and respect for each person\'s contribution is key. For singles: love may appear in a professional or educational environment.'
      },
      career: {
        pl: 'Praca zespołowa i współpraca przynoszą sukces — Twoje umiejętności zostają docenione przez kolegów i przełożonych. Mentorstwo, czy to jako mentor czy uczeń, przyspiesza rozwój. To doskonały czas na projekty grupowe, prezentacje i budowanie profesjonalnej reputacji. Jakość Twojej pracy mówi sama za siebie.',
        en: 'Teamwork and collaboration bring success — your skills are appreciated by colleagues and supervisors. Mentorship, whether as mentor or student, accelerates growth. This is an excellent time for group projects, presentations, and building professional reputation. The quality of your work speaks for itself.'
      },
      spiritual: {
        pl: 'Duchowa wspólnota i nauka od mistrzów — praktyka jako modlitwa, rzemiosło jako duchowa ścieżka. Dołącz do grupy medytacyjnej lub duchowej wspólnoty. Każda praca wykonana z miłością i uwagą staje się aktem sacrum. Archetyp rzemieślnika-kapłana łączy mistrzostwo z poświęceniem.',
        en: 'Spiritual community and learning from masters — practice as prayer, craft as spiritual path. Join a meditation group or spiritual community. Every work done with love and attention becomes an act of the sacred. The craftsman-priest archetype combines mastery with devotion.'
      },
      health: {
        pl: 'Profesjonalna pomoc zdrowotna i współpraca ze specjalistami przynoszą najlepsze rezultaty — nie lecz się sam, skonsultuj się z zespołem medycznym. Fizjoterapia, dietetyka lub trening personalny to inwestycje, które się opłacają. Ciało jest Twoim najważniejszym „projektem" — potraktuj je z rzemieślniczą dbałością.',
        en: 'Professional health help and collaboration with specialists bring the best results — do not self-treat, consult with a medical team. Physiotherapy, dietetics, or personal training are investments that pay off. Your body is your most important "project" — treat it with craftsmanlike care.'
      }
    },
    element: 'Earth',
    zodiac: 'Mars in Capricorn'
  },
  
  four_of_pentacles: {
    symbolism: {
      pl: 'Mężczyzna siedzi trzymając pentakl na głowie, dwa pod stopami, jeden przy sercu. Miasto za nim, sam na skraju. Bezpieczeństwo kosztem izolacji.',
      en: 'Man sits holding pentacle on head, two under feet, one at heart. City behind, alone on edge. Security at cost of isolation.'
    },
    contexts: {
      love: {
        pl: 'Strach przed otwarciem serca blokuje głębszą bliskość — kontrola w związku i materialne bezpieczeństwo stawiane ponad miłość tworzą emocjonalną pustynię. Puść trochę kontroli i pozwól sobie na wrażliwość. Hojność emocjonalna nie oznacza słabości. Dla singli: kurczowe trzymanie się przeszłości uniemożliwia nową miłość.',
        en: 'Fear of opening heart blocks deeper intimacy — control in relationship and material security placed above love create an emotional desert. Let go of some control and allow yourself vulnerability. Emotional generosity does not mean weakness. For singles: clinging to the past prevents new love.'
      },
      career: {
        pl: 'Oszczędzanie i kontrola finansowa mogą być mądre, ale niechęć do jakiegokolwiek ryzyka prowadzi do stagnacji. Kurczowe trzymanie się status quo blokuje rozwój. Rozważ, czy Twój strach przed stratą nie jest większy niż potencjalny zysk. Inwestycja w siebie — kursy, narzędzia, networking — zawsze się zwraca.',
        en: 'Saving and financial control can be wise, but reluctance to any risk leads to stagnation. Clinging to the status quo blocks growth. Consider whether your fear of loss is greater than potential gain. Investment in yourself — courses, tools, networking — always pays off.'
      },
      spiritual: {
        pl: 'Przywiązanie do materialnego świata blokuje duchowy wzrost — strach przed utratą posiadania zamyka serce na wyższe doświadczenia. Praktykuj hojność jako duchowe ćwiczenie — daj coś bez oczekiwania zwrotu. Medytuj nad tym, co naprawdę jest Twoje i czego nie możesz stracić. Prawdziwe bogactwo jest wewnętrzne.',
        en: 'Attachment to the material world blocks spiritual growth — fear of losing possessions closes the heart to higher experiences. Practice generosity as a spiritual exercise — give something without expecting return. Meditate on what is truly yours and what you cannot lose. True wealth is internal.'
      },
      health: {
        pl: 'Napięcie z ciągłego trzymania wszystkiego pod kontrolą manifestuje się w ciele — sztywność mięśni, ból pleców i problemy z trawieniem to typowe objawy. Potrzeba rozluźnienia jest pilna — masaż, ciepła kąpiel lub stretching mogą przynieść natychmiastową ulgę. Naucz się oddawać kontrolę nad ciałem — ono wie, czego potrzebuje.',
        en: 'Tension from constantly keeping everything under control manifests in the body — muscle stiffness, back pain, and digestive problems are typical symptoms. The need to relax is urgent — massage, warm bath, or stretching can bring immediate relief. Learn to surrender control over your body — it knows what it needs.'
      }
    },
    element: 'Earth',
    zodiac: 'Sun in Capricorn'
  },
  
  five_of_pentacles: {
    symbolism: {
      pl: 'Dwoje biedaków przechodzi przed oświetlonym oknem kościoła w śnieżycy. Kule i bandaże - choroba. Pomoc dostępna, ale niewykorzystana.',
      en: 'Two poor people walk past lit church window in snowstorm. Crutches and bandages - illness. Help available but unused.'
    },
    contexts: {
      love: {
        pl: 'Trudności w związku spowodowane zewnętrznymi okolicznościami — problemy finansowe, utrata pracy lub choroba obciążają relację. Poczucie odrzucenia lub bycia na marginesie jest bolesne, ale przejście przez trudności razem wzmacnia więź. Szukaj wsparcia — pomoc jest bliżej, niż myślisz. Nie izoluj się od partnera.',
        en: 'Difficulties in relationship caused by external circumstances — financial problems, job loss, or illness burden the relationship. Feeling rejected or marginalized is painful, but going through hardships together strengthens the bond. Seek support — help is closer than you think. Do not isolate from your partner.'
      },
      career: {
        pl: 'Trudności finansowe, bezrobocie lub utrata pozycji to bolesne, ale przejściowe doświadczenie. Szukaj pomocy — organizacje, mentorzy i sieci wsparcia istnieją właśnie dla takich momentów. Nie pozwól dumie powstrzymać Cię od proszenia o pomoc. Kościół na karcie symbolizuje zasoby, z których nie korzystasz — rozejrzyj się.',
        en: 'Financial difficulties, unemployment, or loss of position is painful but temporary experience. Seek help — organizations, mentors, and support networks exist precisely for such moments. Do not let pride stop you from asking for help. The church on the card symbolizes resources you are not using — look around.'
      },
      spiritual: {
        pl: 'Ciemna noc duszy — poczucie odłączenia od duchowości i wyższej siły jest przytłaczające. Ale pomoc jest bliżej niż myślisz — światło w oknie kościoła symbolizuje duchowe wsparcie, które czeka na Ciebie. Modlitwa, wspólnota lub rozmowa z duchowym przewodnikiem mogą przywrócić nadzieję. Nie rezygnuj z wiary.',
        en: 'Dark night of the soul — feeling disconnected from spirituality and higher power is overwhelming. But help is closer than you think — the light in the church window symbolizes spiritual support waiting for you. Prayer, community, or conversation with a spiritual guide can restore hope. Do not give up on faith.'
      },
      health: {
        pl: 'Problemy zdrowotne wymagające pilnej uwagi — nie ignoruj objawów z powodu braku pieniędzy lub wstydu. Szukaj pomocy medycznej — wiele programów zdrowotnych oferuje bezpłatne lub tanie świadczenia. Zdrowie psychiczne jest równie ważne jak fizyczne. Poproś bliskich o wsparcie w trudnym okresie rekonwalescencji.',
        en: 'Health problems requiring urgent attention — do not ignore symptoms due to lack of money or shame. Seek medical help — many health programs offer free or affordable services. Mental health is equally important as physical. Ask loved ones for support during a difficult recovery period.'
      }
    },
    element: 'Earth',
    zodiac: 'Mercury in Taurus'
  },
  
  six_of_pentacles: {
    symbolism: {
      pl: 'Bogaty kupiec waży pieniądze i rozdaje jałmużnę. Dwóch żebraków u stóp. Waga - sprawiedliwość i równowaga. Hojność i otrzymywanie.',
      en: 'Wealthy merchant weighs money and gives alms. Two beggars at feet. Scales - justice and balance. Generosity and receiving.'
    },
    contexts: {
      love: {
        pl: 'Dawanie i otrzymywanie w związku muszą być w równowadze — hojność emocjonalna wzmacnia relację, ale nie kosztem własnych potrzeb. Czy jesteś dawcą czy biorcą? Obie role są ważne, ale nierównowaga prowadzi do resentymentu. Dla singli: hojność ducha przyciąga odpowiednich partnerów — bądź otwarty na dawanie i przyjmowanie.',
        en: 'Giving and receiving in relationship must be balanced — emotional generosity strengthens the relationship, but not at the cost of your own needs. Are you a giver or receiver? Both roles are important, but imbalance leads to resentment. For singles: generosity of spirit attracts the right partners — be open to giving and receiving.'
      },
      career: {
        pl: 'Dzielenie się zasobami, wiedzą i doświadczeniem przynosi korzyści obu stronom — mentorstwo, dobroczyność lub bonus finansowy są teraz na wyciągnięcie ręki. Jeśli jesteś w pozycji dawcy, działaj hojnie, ale sprawiedliwie. Jeśli potrzebujesz pomocy, nie wstydź się poprosić — zasłużyłeś na wsparcie.',
        en: 'Sharing resources, knowledge, and experience benefits both sides — mentorship, charity, or financial bonus are now within reach. If you are in a giving position, act generously but fairly. If you need help, do not be ashamed to ask — you deserve the support.'
      },
      spiritual: {
        pl: 'Duchowa hojność i błogosławieństwo przez dawanie — im więcej dajesz z czystego serca, tym więcej otrzymujesz od wszechświata. Praktykuj codzienne akty dobroci jako duchową dyscyplinę. Waga na karcie przypomina o kosmicznej sprawiedliwości — każdy akt hojności wraca pomnożony.',
        en: 'Spiritual generosity and blessing through giving — the more you give from a pure heart, the more you receive from the universe. Practice daily acts of kindness as spiritual discipline. The scales on the card remind of cosmic justice — every act of generosity returns multiplied.'
      },
      health: {
        pl: 'Wsparcie zdrowotne od innych — pomoc od rodziny, przyjaciół lub profesjonalistów jest teraz dostępna i warto z niej skorzystać. Dawanie i otrzymywanie energii uzdrawiającej poprzez masaż, reiki lub po prostu ciepły dotyk wzmacnia zdrowie. Wolontariat w służbie zdrowia może przynieść Ci samemu uzdrowienie.',
        en: 'Health support from others — help from family, friends, or professionals is now available and worth using. Giving and receiving healing energy through massage, reiki, or simply warm touch strengthens health. Volunteering in health services can bring you healing as well.'
      }
    },
    element: 'Earth',
    zodiac: 'Moon in Taurus'
  },
  
  seven_of_pentacles: {
    symbolism: {
      pl: 'Rolnik opiera się na motyce, patrząc na krzak z siedmioma pentaklami. Rozważa plony swoich wysiłków. Cierpliwość i ocena postępów.',
      en: 'Farmer leans on hoe, looking at bush with seven pentacles. Contemplates harvest of his efforts. Patience and progress assessment.'
    },
    contexts: {
      love: {
        pl: 'Ocena związku i cierpliwe budowanie — zastanawiasz się, czy dotychczasowe wysiłki w relacji się opłacają. Cierpliwość jest potrzebna, bo miłość jak roślina potrzebuje czasu, by wydać owoce. Nie podejmuj pochopnych decyzji — daj sobie i partnerowi więcej czasu. Refleksja jest teraz cenniejsza niż działanie.',
        en: 'Relationship assessment and patient building — you wonder whether efforts in the relationship are paying off. Patience is needed because love, like a plant, needs time to bear fruit. Do not make hasty decisions — give yourself and your partner more time. Reflection is now more valuable than action.'
      },
      career: {
        pl: 'Ocena inwestycji i cierpliwość z projektami — Twoje wysiłki zaczynają przynosić owoce, choć wolniej niż oczekiwałeś. Nie zrywaj zbiorów zbyt wcześnie — cierpliwość zostanie wynagrodzona. Przeanalizuj, które projekty warto kontynuować, a które lepiej porzucić. Strategiczna cierpliwość jest teraz Twoim największym atutem.',
        en: 'Investment assessment and patience with projects — your efforts are beginning to bear fruit, though slower than expected. Do not harvest too early — patience will be rewarded. Analyze which projects are worth continuing and which are better to abandon. Strategic patience is now your greatest asset.'
      },
      spiritual: {
        pl: 'Ocena duchowej praktyki i cierpliwość w rozwoju — czy Twoje codzienne rytuały przynoszą prawdziwy wzrost, czy stały się pustą rutyną? Czas na uczciwą refleksję nad duchowym ogródkiem. Cierpliwość jest duchową cnotą — wzrost duszy nie podlega ludzkim harmonogramom. Zaufaj procesowi.',
        en: 'Assessment of spiritual practice and patience in development — are your daily rituals bringing true growth, or have they become empty routine? Time for honest reflection on your spiritual garden. Patience is a spiritual virtue — soul growth does not follow human schedules. Trust the process.'
      },
      health: {
        pl: 'Ocena postępów zdrowotnych wymaga cierpliwości — długoterminowe inwestycje w zdrowie, jak zmiana diety czy regularne ćwiczenia, potrzebują czasu, by przynieść widoczne rezultaty. Nie poddawaj się, jeśli efekty nie są natychmiastowe. Monitoruj postępy systematycznie — prowadź dziennik zdrowia i śledź trendy.',
        en: 'Assessment of health progress requires patience — long-term health investments like diet changes or regular exercise need time to bring visible results. Do not give up if effects are not immediate. Monitor progress systematically — keep a health journal and track trends.'
      }
    },
    element: 'Earth',
    zodiac: 'Saturn in Taurus'
  },
  
  eight_of_pentacles: {
    symbolism: {
      pl: 'Rzemieślnik skupiony pracuje przy warsztacie, tworząc pentakle. Miasto w oddali - oddzielony od świata, pochłonięty pracą. Mistrzostwo przez praktykę.',
      en: 'Craftsman focused works at workbench, creating pentacles. City in distance - separated from world, absorbed in work. Mastery through practice.'
    },
    contexts: {
      love: {
        pl: 'Praca nad związkiem z rzemieślniczą precyzją — doskonalenie relacji wymaga codziennego wysiłku i poświęcenia. Energia Ósemki Pentakli zachęca do traktowania miłości jako umiejętności, którą można rozwijać. Drobne gesty uwagi, codzienne rytuały bliskości i ciągłe uczenie się partnera budują trwałą więź.',
        en: 'Working on relationship with craftsmanlike precision — perfecting a relationship requires daily effort and dedication. The Eight of Pentacles energy encourages treating love as a skill that can be developed. Small gestures of attention, daily closeness rituals, and continuously learning about your partner build a lasting bond.'
      },
      career: {
        pl: 'Doskonalenie umiejętności zawodowych przez praktykę — nauka, kursy i ciągłe ćwiczenie budują mistrzostwo. Skupienie na jakości, nie ilości, wyróżnia Cię na rynku pracy. To doskonały czas na zdobywanie certyfikatów, praktyk lub staży. Każdy godzina poświęcona na rozwój to inwestycja w przyszłość.',
        en: 'Improving professional skills through practice — learning, courses, and continuous practice build mastery. Focus on quality, not quantity, sets you apart in the job market. This is an excellent time for earning certifications, apprenticeships, or internships. Every hour dedicated to development is an investment in the future.'
      },
      spiritual: {
        pl: 'Duchowa praktyka i doskonalenie przez dyscyplinę — codzienne rytuały, nawet krótkie, budują głęboką duchową siłę. Traktuj medytację, jogę lub modlitwę jak rzemiosło do opanowania. Powtarzalność i konsekwencja są ważniejsze niż intensywność. Archetyp duchowego rzemieślnika zaprasza do cierpliwego doskonalenia.',
        en: 'Spiritual practice and perfection through discipline — daily rituals, even short ones, build deep spiritual strength. Treat meditation, yoga, or prayer like a craft to master. Repetition and consistency are more important than intensity. The spiritual craftsman archetype invites patient perfection.'
      },
      health: {
        pl: 'Systematyczna praca nad zdrowiem przynosi najlepsze rezultaty — regularne ćwiczenia, codzienna dyscyplina w diecie i konsekwentna rutyna wellness budują zdrowie jak rzemieślnik buduje arcydzieło. Nie szukaj skrótów — codzienne małe kroki są skuteczniejsze niż radykalne zmiany. Cierpliwość i powtarzalność to klucz.',
        en: 'Systematic work on health brings the best results — regular exercise, daily discipline in diet, and consistent wellness routine build health like a craftsman builds a masterpiece. Do not seek shortcuts — daily small steps are more effective than radical changes. Patience and repetition are key.'
      }
    },
    element: 'Earth',
    zodiac: 'Sun in Virgo'
  },
  
  nine_of_pentacles: {
    symbolism: {
      pl: 'Elegancka kobieta w ogrodzie pełnym winogron. Sokół na rękawicy - opanowanie instynktów. Ślimak - cierpliwość. Samowystarczalność i luksus.',
      en: 'Elegant woman in garden full of grapes. Falcon on glove - mastery of instincts. Snail - patience. Self-sufficiency and luxury.'
    },
    contexts: {
      love: {
        pl: 'Niezależność emocjonalna i samowystarczalność — nie potrzebujesz partnera do szczęścia, ale możesz go zaprosić do swojego pięknego świata. Luksus i elegancja w relacji wynikają z wewnętrznego bogactwa. Dla singli: czas rozkoszowania się wolnością i inwestowania w siebie. Związek przyjdzie, gdy będziesz w pełni gotowa/gotowy.',
        en: 'Emotional independence and self-sufficiency — you do not need a partner for happiness, but you can invite one into your beautiful world. Luxury and elegance in relationship come from inner wealth. For singles: time to enjoy freedom and invest in yourself. A relationship will come when you are fully ready.'
      },
      career: {
        pl: 'Sukces finansowy i samowystarczalność — owoce ciężkiej pracy są teraz widoczne i zasługujesz na ich celebrację. Energia Dziewiątki Pentakli symbolizuje niezależność finansową i profesjonalny prestiż. To czas na korzystanie z zarobionych pieniędzy — luksus, podróże lub inwestycje w przyjemności. Doceniaj swoją drogę.',
        en: 'Financial success and self-sufficiency — fruits of hard work are now visible and you deserve to celebrate them. The Nine of Pentacles energy symbolizes financial independence and professional prestige. This is a time to enjoy earned money — luxury, travel, or investment in pleasures. Appreciate your journey.'
      },
      spiritual: {
        pl: 'Duchowa niezależność i wewnętrzna obfitość — nie potrzebujesz zewnętrznego potwierdzenia swojej duchowej wartości. Sokół na rękawicy symbolizuje opanowanie instynktów i ego. Medytuj w pięknym otoczeniu natury — ogród, park lub las wzmacniają duchowy spokój. Wdzięczność za to, co masz, jest najwyższą duchową praktyką.',
        en: 'Spiritual independence and inner abundance — you do not need external validation of your spiritual worth. The falcon on the glove symbolizes mastery of instincts and ego. Meditate in beautiful natural surroundings — garden, park, or forest strengthen spiritual peace. Gratitude for what you have is the highest spiritual practice.'
      },
      health: {
        pl: 'Doskonałe zdrowie będące rezultatem samodyscypliny i luksusowego dbania o siebie — masaże, spa, zdrowa kuchnia i regularna aktywność fizyczna tworzą harmonijny styl życia. Ciało odpłaca za inwestycje w nie — promienisz energią i witalnością. Kontynuuj tę piękną praktykę dbania o siebie z przyjemnością.',
        en: 'Excellent health resulting from self-discipline and luxurious self-care — massages, spa, healthy cuisine, and regular physical activity create a harmonious lifestyle. The body repays investments in it — you radiate energy and vitality. Continue this beautiful practice of self-care with pleasure.'
      }
    },
    element: 'Earth',
    zodiac: 'Venus in Virgo'
  },
  
  ten_of_pentacles: {
    symbolism: {
      pl: 'Starzec z dwoma psami przed rodzinną siedzibą. Dziecko i para pod łukiem. Dziesięć pentakli ułożonych w Drzewo Życia. Bogactwo rodzinne i dziedzictwo.',
      en: 'Elder with two dogs before family seat. Child and couple under arch. Ten pentacles arranged in Tree of Life. Family wealth and legacy.'
    },
    contexts: {
      love: {
        pl: 'Rodzinne szczęście i długotrwały związek oparty na tradycjach i wspólnym dziedzictwie — ta karta symbolizuje miłość, która przetrwała pokolenia i tworzy fundament dla przyszłych pokoleń. Wspólne wartości rodzinne, rytuały i tradycje wzmacniają więź. Planowanie przyszłości z partnerem — dom, dzieci, wspólna emerytura.',
        en: 'Family happiness and long-lasting relationship based on traditions and shared heritage — this card symbolizes love that survived generations and creates foundation for future ones. Shared family values, rituals, and traditions strengthen the bond. Planning the future with partner — home, children, shared retirement.'
      },
      career: {
        pl: 'Firmowe dziedzictwo, biznes rodzinny lub długoterminowe bezpieczeństwo finansowe — Dziesiątka Pentakli to karta bogactwa, które trwa pokolenia. To czas na planowanie spadku, inwestycje długoterminowe lub budowanie firmy, która przeżyje założyciela. Twoja praca tworzy dziedzictwo — traktuj ją z odpowiedzialnością.',
        en: 'Corporate legacy, family business, or long-term financial security — the Ten of Pentacles is a card of wealth that lasts generations. This is a time for estate planning, long-term investments, or building a company that outlives its founder. Your work creates a legacy — treat it with responsibility.'
      },
      spiritual: {
        pl: 'Duchowe dziedzictwo i mądrość przodków — Twoja duchowa ścieżka jest częścią większej historii rodzinnej i kulturowej. Zbadaj duchowe tradycje swoich przodków — mogą kryć cenne wskazówki. Drzewo Życia na karcie symbolizuje kosmiczny porządek, którego jesteś częścią. Przekazuj duchową mądrość następnym pokoleniom.',
        en: 'Spiritual heritage and ancestral wisdom — your spiritual path is part of a larger family and cultural story. Explore the spiritual traditions of your ancestors — they may hold valuable guidance. The Tree of Life on the card symbolizes cosmic order of which you are part. Pass spiritual wisdom to next generations.'
      },
      health: {
        pl: 'Genetyczne zdrowie i dziedzictwo zdrowotne — warto poznać historię zdrowia rodziny, by zapobiegać chorobom genetycznym. Opieka rodzinna i wsparcie pokoleniowe wzmacniają zdrowie psychiczne. Tradycyjne metody uzdrawiania przekazywane w rodzinie mogą być zaskakująco skuteczne. Zdrowie to dar, który przekazujesz dalej.',
        en: 'Genetic health and health heritage — it is worth learning your family health history to prevent genetic diseases. Family care and generational support strengthen mental health. Traditional healing methods passed down in families can be surprisingly effective. Health is a gift you pass forward.'
      }
    },
    element: 'Earth',
    zodiac: 'Mercury in Virgo'
  },
  
  page_of_pentacles: {
    symbolism: {
      pl: 'Młodzieniec trzyma pentakl, wpatrzony w niego z podziwem. Zielone pole i drzewa - płodność. Góry w oddali - długa droga. Nauka i nowe przedsięwzięcia.',
      en: 'Youth holds pentacle, gazing at it with admiration. Green field and trees - fertility. Mountains in distance - long road. Learning and new ventures.'
    },
    contexts: {
      love: {
        pl: 'Młoda, stabilna miłość — nauka o relacjach i budowanie fundamentów emocjonalnych są teraz priorytetem. Energia Pazia Pentakli sprzyja powolnemu, ale pewnemu rozwojowi uczuć. W nowym związku: cierpliwość i wzajemne poznawanie się budują trwałą więź. Traktuj miłość jako umiejętność, której się uczysz każdego dnia.',
        en: 'Young, stable love — learning about relationships and building emotional foundations are now a priority. The Page of Pentacles energy favors slow but steady development of feelings. In a new relationship: patience and getting to know each other build a lasting bond. Treat love as a skill you learn every day.'
      },
      career: {
        pl: 'Nowa możliwość nauki, stypendium, praktyka lub początek kariery — Paź Pentakli zapowiada świeży start w materialnym świecie. To czas na inwestowanie w edukację i rozwój zawodowy. Nowe przedsięwzięcie biznesowe może być na horyzoncie. Podejdź do każdej okazji z ciekawością i gotowością do nauki od zera.',
        en: 'New learning opportunity, scholarship, internship, or career beginning — the Page of Pentacles heralds a fresh start in the material world. This is a time for investing in education and professional development. A new business venture may be on the horizon. Approach every opportunity with curiosity and readiness to learn from scratch.'
      },
      spiritual: {
        pl: 'Nauka duchowych fundamentów z uziemionym, praktycznym podejściem — duchowość nie musi być oderwana od ziemi. Studiuj podstawy medytacji, jogi lub wybranej tradycji duchowej z pokorą ucznia. Ćwiczenia grounding, spacery boso po trawie i kontakt z naturą wzmacniają duchowe korzenie. Każdy dzień przynosi nową lekcję.',
        en: 'Learning spiritual foundations with a grounded, practical approach — spirituality does not have to be detached from earth. Study meditation basics, yoga, or a chosen spiritual tradition with student humility. Grounding exercises, barefoot walks on grass, and nature contact strengthen spiritual roots. Every day brings a new lesson.'
      },
      health: {
        pl: 'Nauka o zdrowiu i nowe podejście do wellness — to doskonały czas na poznanie swojego ciała i jego potrzeb. Zacznij od podstaw: regularne posiłki, odpowiednia hydratacja i codzienny ruch. Paź Pentakli zachęca do edukacji zdrowotnej — czytaj, ucz się i eksperymentuj z nowymi nawykami. Każda mała zmiana ma znaczenie.',
        en: 'Learning about health and new approach to wellness — this is an excellent time to get to know your body and its needs. Start with basics: regular meals, proper hydration, and daily movement. The Page of Pentacles encourages health education — read, learn, and experiment with new habits. Every small change matters.'
      }
    },
    element: 'Earth of Earth',
    timing: {
      pl: 'Gdy pojawia się nowa okazja do nauki lub rozwoju.',
      en: 'When new opportunity for learning or development appears.'
    }
  },
  
  knight_of_pentacles: {
    symbolism: {
      pl: 'Rycerz na ciężkim koniu trzyma pentakl, patrząc w przyszłość. Sproszkowane pole za nim - ciężka praca. Powolny ale pewny postęp.',
      en: 'Knight on heavy horse holds pentacle, looking to future. Plowed field behind - hard work. Slow but steady progress.'
    },
    contexts: {
      love: {
        pl: 'Stały, niezawodny partner — powolne budowanie relacji oparte na lojalności i zaangażowaniu. Rycerz Pentakli nie jest romantycznym porywem serca, ale obietnicą trwałości. W związku: rutyna i przewidywalność mogą wydawać się nudne, ale budują głębokie zaufanie. Dla singli: szukaj kogoś, kto pojawia się codziennie, nie tylko w chwilach uniesienia.',
        en: 'Steady, reliable partner — slow relationship building based on loyalty and commitment. The Knight of Pentacles is not a romantic heart\'s impulse but a promise of permanence. In a relationship: routine and predictability may seem boring but build deep trust. For singles: look for someone who shows up every day, not just in moments of excitement.'
      },
      career: {
        pl: 'Pracowitość i niezawodność przynoszą metodyczne postępy — cierpliwość jest teraz Twoją supermocą zawodową. Nie szukaj skrótów — konsekwentna, codzienna praca buduje solidną reputację. Rycerz Pentakli reprezentuje pracownika, na którego zawsze można liczyć. Twoja niezawodność zostanie doceniona — awans lub podwyżka są na horyzoncie.',
        en: 'Hard work and reliability bring methodical progress — patience is now your professional superpower. Do not seek shortcuts — consistent, daily work builds a solid reputation. The Knight of Pentacles represents an employee you can always count on. Your reliability will be appreciated — promotion or raise is on the horizon.'
      },
      spiritual: {
        pl: 'Wytrwałość w praktyce duchowej — powolny, stały postęp jest cenniejszy niż spektakularne przebudzenia. Rycerz Pentakli zachęca do codziennej dyscypliny: ta sama pora medytacji, te same modlitwy, to samo miejsce. W powtarzalności kryje się głębia. Duchowy maraton, nie sprint — każdy krok przybliża do celu.',
        en: 'Perseverance in spiritual practice — slow, steady progress is more valuable than spectacular awakenings. The Knight of Pentacles encourages daily discipline: same meditation time, same prayers, same place. Depth hides in repetition. A spiritual marathon, not a sprint — every step brings you closer to the goal.'
      },
      health: {
        pl: 'Konsekwentna rutyna zdrowotna i cierpliwość w leczeniu przynoszą najlepsze długoterminowe rezultaty. Nie zniechęcaj się brakiem szybkich efektów — Twoje ciało reaguje na stałość i regularność. Codzienny spacer, regularne posiłki i odpowiedni sen to fundamenty, na których budujesz zdrowie. Wytrwałość zwycięży.',
        en: 'Consistent health routine and patience in healing bring the best long-term results. Do not get discouraged by lack of quick results — your body responds to consistency and regularity. Daily walk, regular meals, and adequate sleep are foundations on which you build health. Perseverance will prevail.'
      }
    },
    element: 'Fire of Earth',
    timing: {
      pl: 'Gdy potrzeba cierpliwości i metodycznego działania.',
      en: 'When patience and methodical action is needed.'
    }
  },
  
  queen_of_pentacles: {
    symbolism: {
      pl: 'Królowa na tronie zdobionym kozami i owocami trzyma pentakl. Królik - płodność. Bogaty ogród wokół. Opiekuńczość i praktyczna mądrość.',
      en: 'Queen on throne decorated with goats and fruits holds pentacle. Rabbit - fertility. Rich garden around. Nurturing and practical wisdom.'
    },
    contexts: {
      love: {
        pl: 'Opiekuńcza partnerka lub partner — stabilność emocjonalna i materialna tworzą ciepły, bezpieczny dom. Królowa Pentakli oferuje miłość wyrażaną przez gotowanie, dbanie o dom i praktyczne gesty troski. Domowe szczęście jest teraz w zasięgu ręki. Dla singli: przyciągasz osobę, która ceni komfort, naturę i praktyczną mądrość.',
        en: 'Nurturing partner — emotional and material stability create a warm, safe home. The Queen of Pentacles offers love expressed through cooking, home care, and practical gestures of care. Domestic happiness is now within reach. For singles: you attract a person who values comfort, nature, and practical wisdom.'
      },
      career: {
        pl: 'Praktyczne przywództwo i sukces finansowy oparty na dbałości o szczegóły — Królowa Pentakli zarządza zasobami z matczyną mądrością i troską o zespół. To doskonały czas na budowanie biznesu związanego z domem, zdrowiem, jedzeniem lub naturą. Twoja zdolność do łączenia efektywności z empatią jest Twoją supermocą.',
        en: 'Practical leadership and financial success based on attention to detail — the Queen of Pentacles manages resources with maternal wisdom and team care. This is an excellent time for building a business related to home, health, food, or nature. Your ability to combine efficiency with empathy is your superpower.'
      },
      spiritual: {
        pl: 'Uziemiona duchowość przeżywana przez ciało i naturę — Królowa Pentakli przypomina, że sacrum mieszka w ziemi, roślinach i cyklach natury. Gotowanie z intencją, ogrodnictwo i kontakt ze zwierzętami to duchowe praktyki. Ciało jest świątynią — dbaj o nie z miłością. Medytuj na łonie natury dla najgłębszych doświadczeń.',
        en: 'Grounded spirituality experienced through body and nature — the Queen of Pentacles reminds that the sacred lives in earth, plants, and nature cycles. Cooking with intention, gardening, and contact with animals are spiritual practices. The body is a temple — care for it with love. Meditate in nature for the deepest experiences.'
      },
      health: {
        pl: 'Naturalne metody uzdrawiania i holistyczna dbałość o ciało — zdrowe odżywianie, ziołolecznictwo i kontakt z naturą są teraz najlepszym lekarstwem. Królowa Pentakli zachęca do gotowania z miłością, spacerów bosą stopą po ziemi i kąpieli w naturalnych źródłach. Twoje ciało jest ogrodem — pielęgnuj je z matczyną troską.',
        en: 'Natural healing methods and holistic body care — healthy nutrition, herbal medicine, and nature contact are the best medicine now. The Queen of Pentacles encourages cooking with love, barefoot walks on earth, and bathing in natural springs. Your body is a garden — nurture it with maternal care.'
      }
    },
    element: 'Water of Earth',
    timing: {
      pl: 'Gdy potrzebujesz praktycznej opieki i mądrości.',
      en: 'When you need practical care and wisdom.'
    }
  },
  
  king_of_pentacles: {
    symbolism: {
      pl: 'Król na tronie otoczony winną latoroślą i bykami trzyma pentakl i scepter. Zamek i bujne ogrody w tle. Materialny sukces i mądrość.',
      en: 'King on throne surrounded by grapevine and bulls holds pentacle and scepter. Castle and lush gardens in background. Material success and wisdom.'
    },
    contexts: {
      love: {
        pl: 'Stabilny, zamożny partner oferujący materialne bezpieczeństwo i hojność — Król Pentakli to karta trwałego związku opartego na solidnych fundamentach. Miłość wyrażana przez konkretne działania: zapewnienie domu, bezpieczeństwa i komfortu. Dla singli: przyciągasz dojrzałą osobę o ugruntowanej pozycji zawodowej i finansowej.',
        en: 'Stable, wealthy partner offering material security and generosity — the King of Pentacles is a card of lasting relationship based on solid foundations. Love expressed through concrete actions: providing home, security, and comfort. For singles: you attract a mature person with an established professional and financial position.'
      },
      career: {
        pl: 'Biznesowy sukces i mądre przywództwo — Król Pentakli to archetypowy przedsiębiorca, który zbudował imperium cierpliwością i mądrością. To czas na podejmowanie strategicznych decyzji finansowych, rozszerzanie działalności lub mentorowanie innych. Twoja reputacja jest Twoim największym kapitałem — zarządzaj nią mądrze.',
        en: 'Business success and wise leadership — the King of Pentacles is the archetypal entrepreneur who built an empire through patience and wisdom. This is a time for making strategic financial decisions, expanding operations, or mentoring others. Your reputation is your greatest capital — manage it wisely.'
      },
      spiritual: {
        pl: 'Duchowość w materialnym świecie — Król Pentakli udowadnia, że bogactwo i duchowość nie wykluczają się wzajemnie. Mądrość przez doświadczenie życiowe jest duchową drogą samą w sobie. Praktykuj hojność jako duchową dyscyplinę — dzielenie się bogactwem oczyszcza ducha. Uziemienie i obecność są Twoimi duchowymi filarami.',
        en: 'Spirituality in the material world — the King of Pentacles proves that wealth and spirituality are not mutually exclusive. Wisdom through life experience is a spiritual path in itself. Practice generosity as spiritual discipline — sharing wealth purifies the spirit. Grounding and presence are your spiritual pillars.'
      },
      health: {
        pl: 'Stabilne zdrowie wsparte zasobami na najlepszą opiekę zdrowotną — dojrzałe podejście do zdrowia oznacza regularne badania, najlepszych specjalistów i inwestowanie w profilaktykę. Król Pentakli ma środki, by zadbać o zdrowie na najwyższym poziomie. Wykorzystaj to — zdrowie jest fundamentem, na którym stoi całe Twoje imperium.',
        en: 'Stable health supported by resources for the best healthcare — mature approach to health means regular checkups, best specialists, and investing in prevention. The King of Pentacles has the means to take care of health at the highest level. Use this — health is the foundation on which your entire empire stands.'
      }
    },
    element: 'Fire of Earth',
    timing: {
      pl: 'Gdy potrzebujesz materialnej mądrości i stabilności.',
      en: 'When you need material wisdom and stability.'
    }
  }
};

// ============================================================================
// COMBINED EXPORT
// ============================================================================

/**
 * Get symbolism data for any tarot card by its ID
 */
export function getCardSymbolism(cardId: string): CardSymbolismData | undefined {
  return (
    majorArcanaSymbolism[cardId] ||
    wandsSymbolism[cardId] ||
    cupsSymbolism[cardId] ||
    swordsSymbolism[cardId] ||
    pentaclesSymbolism[cardId]
  );
}

/**
 * Complete card symbolism data combining all arcana
 */
export const cardSymbolism: Record<string, CardSymbolismData> = {
  ...majorArcanaSymbolism,
  ...wandsSymbolism,
  ...cupsSymbolism,
  ...swordsSymbolism,
  ...pentaclesSymbolism
};
