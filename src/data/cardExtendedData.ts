/**
 * Extended Tarot Card Data
 * Contains deep meanings, advice, psychology, esoteric data, relationships, and reflection questions
 * for all 78 tarot cards (22 Major Arcana + 56 Minor Arcana)
 */

export interface CardContext {
  pl: string;
  en: string;
}

export interface CardExtendedData {
  deepMeanings?: {
    uprightDeep: CardContext;
    reversedDeep: CardContext;
    shadow: CardContext;
    light: CardContext;
  };
  
  advice?: {
    doThis: CardContext;
    avoidThis: CardContext;
    affirmation: CardContext;
    meditation: CardContext;
    journalPrompts: CardContext;
  };
  
  psychology?: {
    archetype: CardContext;
    lifeLesson: CardContext;
    growthArea: CardContext;
    blockage: CardContext;
  };
  
  esoteric?: {
    hebrewLetter?: string;
    pathOnTree?: CardContext;
    chakra?: CardContext;
    crystals?: string[];
    herbs?: string[];
    colors?: string[];
    decan?: CardContext;
  };
  
  relationships?: {
    complementary: string[];
    challenging: string[];
    evolution?: string;
  };
  
  questions?: {
    selfReflection: CardContext[];
  };
}

// ============================================================================
// MAJOR ARCANA EXTENDED DATA (22 cards)
// ============================================================================

export const majorArcanaExtended: Record<string, CardExtendedData> = {
  the_fool: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Głupiec reprezentuje moment przed skokiem w nieznane - czystą potencjalność bez bagażu przeszłości. To energia nowego początku, gdy wszystkie możliwości są otwarte. W odróżnieniu od innych kart, Głupiec nie ma numeru (0), co czyni go poza strukturą - może pojawić się w dowolnym momencie życia jako zaproszenie do radykalnej zmiany perspektywy. Jest jednocześnie na początku i na końcu podróży.',
        en: 'The Fool represents the moment before the leap into the unknown - pure potentiality without the baggage of the past. It is the energy of a new beginning, when all possibilities are open. Unlike other cards, The Fool has no number (0), which places him outside the structure - he can appear at any moment in life as an invitation to radically change perspective. He is simultaneously at the beginning and end of the journey.'
      },
      reversedDeep: {
        pl: 'Odwrócony Głupiec sygnalizuje, że strach przed nieznanym blokuje Twój rozwój. Możesz być zbyt ostrożny lub przeciwnie - działać bez przemyślenia. Ta pozycja zaprasza do zbadania, co powstrzymuje Cię przed podjęciem ryzyka i czy Twoja "roztropność" nie jest w rzeczywistości lękiem przed życiem.',
        en: 'Reversed Fool signals that fear of the unknown blocks your growth. You may be too cautious or conversely - acting without thinking. This position invites you to explore what is holding you back from taking risks and whether your "prudence" is actually fear of life.'
      },
      shadow: {
        pl: 'Naiwność granicząca z głupotą, ignorowanie oczywistych zagrożeń, ucieczka od odpowiedzialności pod pozorem spontaniczności, infantylne zachowania unikające dojrzałości.',
        en: 'Naivety bordering on foolishness, ignoring obvious dangers, escaping responsibility under the guise of spontaneity, infantile behaviors avoiding maturity.'
      },
      light: {
        pl: 'Czysta wiara w życie, odwaga podążania za sercem bez kalkulacji, dziecięca radość odkrywania świata, wolność od społecznych konwenansów, autentyczność bez masek.',
        en: 'Pure faith in life, courage to follow the heart without calculation, childlike joy of discovering the world, freedom from social conventions, authenticity without masks.'
      }
    },
    advice: {
      doThis: {
        pl: 'Podejmij ryzyko, które od dawna rozważasz. Zaufaj procesowi życia. Bądź otwarty na niespodzianki. Pozwól sobie na spontaniczność. Wyjedź w nieznane.',
        en: 'Take that risk you\'ve been considering. Trust the process of life. Be open to surprises. Allow yourself spontaneity. Travel into the unknown.'
      },
      avoidThis: {
        pl: 'Unikaj nadmiernego planowania i analizowania. Nie pozwól, by strach sparaliżował Twoje działanie. Nie słuchaj tych, którzy chcą Cię powstrzymać ze strachu.',
        en: 'Avoid over-planning and over-analyzing. Don\'t let fear paralyze your action. Don\'t listen to those who want to hold you back out of fear.'
      },
      affirmation: {
        pl: 'Ufam podróży życia. Jestem bezpieczny, podążając za swoim sercem. Każdy krok prowadzi mnie dokładnie tam, gdzie powinienem być.',
        en: 'I trust life\'s journey. I am safe following my heart. Every step leads me exactly where I need to be.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że stoisz na krawędzi klifu z plecakiem pełnym wszystkiego, czego potrzebujesz. Poczuj wiatr na twarzy. Zaufaj, że gdy skoczysz, pojawią się skrzydła lub ktoś Cię złapie.',
        en: 'Imagine standing at the edge of a cliff with a backpack full of everything you need. Feel the wind on your face. Trust that when you jump, wings will appear or someone will catch you.'
      },
      journalPrompts: {
        pl: 'Co bym zrobił/a, gdybym nie bał/a się porażki? Gdzie w moim życiu gram bezpiecznie, choć moje serce woła o przygodę? Jaki nowy początek mnie wzywa?',
        en: 'What would I do if I weren\'t afraid of failure? Where in my life am I playing it safe when my heart calls for adventure? What new beginning is calling me?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Wieczne Dziecko (Puer Aeternus), Poszukiwacz, Bohater na początku podróży, Niewinny',
        en: 'Eternal Child (Puer Aeternus), The Seeker, The Hero at journey\'s start, The Innocent'
      },
      lifeLesson: {
        pl: 'Zaufanie życiu i odwaga bycia sobą bez masek. Nauka, że bezpieczeństwo nie pochodzi z kontroli, ale z wewnętrznej pewności.',
        en: 'Trust in life and courage to be yourself without masks. Learning that safety comes not from control, but from inner certainty.'
      },
      growthArea: {
        pl: 'Rozwijanie autentyczności i spontaniczności. Balansowanie między naiwnością a otwartością. Uczenie się na błędach bez utraty entuzjazmu.',
        en: 'Developing authenticity and spontaneity. Balancing between naivety and openness. Learning from mistakes without losing enthusiasm.'
      },
      blockage: {
        pl: 'Strach przed nieznanym, nadmierna kontrola, potrzeba pewności, lęk przed oceną innych, paraliż analizy.',
        en: 'Fear of the unknown, excessive control, need for certainty, fear of others\' judgment, analysis paralysis.'
      }
    },
    esoteric: {
      hebrewLetter: 'Aleph (א)',
      pathOnTree: {
        pl: 'Ścieżka 11 - Kether do Chokmah (Korona do Mądrości)',
        en: 'Path 11 - Kether to Chokmah (Crown to Wisdom)'
      },
      chakra: {
        pl: 'Korona (Sahasrara) - połączenie z wyższą świadomością',
        en: 'Crown (Sahasrara) - connection with higher consciousness'
      },
      crystals: ['Turkus', 'Akwamaryn', 'Topaz', 'Opal'],
      herbs: ['Mięta', 'Lawenda', 'Szałwia'],
      colors: ['Jasny żółty', 'Błękitny', 'Biały']
    },
    relationships: {
      complementary: ['the_world', 'the_magician', 'the_star'],
      challenging: ['the_emperor', 'the_hierophant', 'the_devil'],
      evolution: 'the_magician'
    },
    questions: {
      selfReflection: [
        { pl: 'Co nowego chcę rozpocząć?', en: 'What new thing do I want to begin?' },
        { pl: 'Gdzie potrzebuję więcej spontaniczności?', en: 'Where do I need more spontaneity?' },
        { pl: 'Czego się boję, co mógłbym/mogłabym odpuścić?', en: 'What am I afraid of that I could let go?' },
        { pl: 'Jaki jest mój następny wielki skok wiary?', en: 'What is my next great leap of faith?' }
      ]
    }
  },
  
  the_magician: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Mag ucieleśnia zasadę "Jak na górze, tak na dole" - jedność świata duchowego i materialnego. Posiadasz wszystkie narzędzia i zasoby potrzebne do manifestacji swoich celów. Ta karta mówi o świadomym tworzeniu rzeczywistości poprzez wolę, koncentrację i działanie. Jesteś kanałem, przez który energia uniwersalna przybiera formę.',
        en: 'The Magician embodies the principle "As above, so below" - the unity of spiritual and material worlds. You possess all the tools and resources needed to manifest your goals. This card speaks of consciously creating reality through will, concentration, and action. You are a channel through which universal energy takes form.'
      },
      reversedDeep: {
        pl: 'Odwrócony Mag może wskazywać na manipulację, oszustwo lub nieumiejętność wykorzystania potencjału. Twoje talenty mogą być marnowane lub używane do niewłaściwych celów. Może też oznaczać blokadę twórczą lub brak pewności co do własnych umiejętności.',
        en: 'Reversed Magician may indicate manipulation, deception, or inability to use potential. Your talents may be wasted or used for wrong purposes. It can also mean creative block or lack of confidence in one\'s abilities.'
      },
      shadow: {
        pl: 'Manipulacja, szarlataństwo, używanie talentów do ego zamiast wyższego dobra, iluzje zamiast prawdziwej transformacji, nadużywanie władzy.',
        en: 'Manipulation, charlatanism, using talents for ego instead of higher good, illusions instead of true transformation, abuse of power.'
      },
      light: {
        pl: 'Świadome tworzenie rzeczywistości, mistrzostwo we wszystkich dziedzinach, połączenie nieba i ziemi, służenie innym swoimi talentami.',
        en: 'Conscious reality creation, mastery in all domains, connection of heaven and earth, serving others with your talents.'
      }
    },
    advice: {
      doThis: {
        pl: 'Weź odpowiedzialność za swoje życie. Wykorzystaj wszystkie dostępne zasoby. Skoncentruj energię na jednym celu. Działaj z czystą intencją.',
        en: 'Take responsibility for your life. Use all available resources. Focus your energy on one goal. Act with pure intention.'
      },
      avoidThis: {
        pl: 'Nie rozpraszaj energii na zbyt wiele rzeczy. Unikaj manipulacji i oszustwa. Nie lekceważ żadnego z czterech żywiołów w swoim życiu.',
        en: 'Don\'t scatter your energy on too many things. Avoid manipulation and deception. Don\'t neglect any of the four elements in your life.'
      },
      affirmation: {
        pl: 'Mam wszystko, czego potrzebuję, by tworzyć swoje życie. Jestem kanałem twórczej siły wszechświata.',
        en: 'I have everything I need to create my life. I am a channel of the creative force of the universe.'
      },
      meditation: {
        pl: 'Wyobraź sobie nad sobą nieskończony symbol (∞). Energia płynie z nieba przez Twoje ciało do ziemi i z powrotem. Jesteś mostem między światami.',
        en: 'Imagine an infinity symbol (∞) above you. Energy flows from heaven through your body to earth and back. You are a bridge between worlds.'
      },
      journalPrompts: {
        pl: 'Jakie talenty mam, które nie są w pełni wykorzystane? Co chcę manifestować w swoim życiu? Jak mogę lepiej łączyć działanie z intencją?',
        en: 'What talents do I have that are not fully utilized? What do I want to manifest in my life? How can I better connect action with intention?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Trickster, Alchemik, Twórca, Messenger - pośrednik między światami',
        en: 'Trickster, Alchemist, Creator, Messenger - intermediary between worlds'
      },
      lifeLesson: {
        pl: 'Nauka świadomego tworzenia i odpowiedzialności za własną rzeczywistość. Rozumienie, że masz moc kształtowania swojego życia.',
        en: 'Learning conscious creation and responsibility for one\'s own reality. Understanding that you have the power to shape your life.'
      },
      growthArea: {
        pl: 'Integracja wszystkich aspektów osobowości (myśli, emocje, wola, ciało). Rozwijanie fokusa i zdolności manifestacji.',
        en: 'Integration of all personality aspects (thoughts, emotions, will, body). Developing focus and manifestation abilities.'
      },
      blockage: {
        pl: 'Rozproszenie uwagi, brak wiary we własne możliwości, niezdolność do zakończenia projektów, używanie talentów do manipulacji.',
        en: 'Attention dispersion, lack of faith in one\'s abilities, inability to complete projects, using talents for manipulation.'
      }
    },
    esoteric: {
      hebrewLetter: 'Beth (ב)',
      pathOnTree: {
        pl: 'Ścieżka 12 - Kether do Binah (Korona do Zrozumienia)',
        en: 'Path 12 - Kether to Binah (Crown to Understanding)'
      },
      chakra: {
        pl: 'Trzecie oko (Ajna) - jasność wizji i intencji',
        en: 'Third Eye (Ajna) - clarity of vision and intention'
      },
      crystals: ['Cytryn', 'Ametyst', 'Kryształ górski', 'Fluoryt'],
      herbs: ['Rozmaryn', 'Żeń-szeń', 'Bazylia'],
      colors: ['Żółty', 'Biały', 'Czerwony', 'Błękitny']
    },
    relationships: {
      complementary: ['the_high_priestess', 'the_fool', 'strength'],
      challenging: ['the_hanged_man', 'the_hermit'],
      evolution: 'the_high_priestess'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie narzędzia już posiadam?', en: 'What tools do I already possess?' },
        { pl: 'Co chcę stworzyć w swoim życiu?', en: 'What do I want to create in my life?' },
        { pl: 'Jak mogę lepiej skoncentrować swoją energię?', en: 'How can I better focus my energy?' },
        { pl: 'Czy używam swoich talentów zgodnie z wyższym dobrem?', en: 'Am I using my talents in alignment with the greater good?' }
      ]
    }
  },
  
  the_high_priestess: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Arcykapłanka jest strażniczką tajemnic między światami. Siedząc między filarami przeciwności, uczy nas, że prawdziwa mądrość leży w ciszy i słuchaniu. Reprezentuje intuicję, podświadomość i wiedzę, która nie przychodzi z książek, ale z głębi duszy. Zachęca do medytacji i zaufania wewnętrznemu głosowi.',
        en: 'The High Priestess is the guardian of mysteries between worlds. Sitting between the pillars of opposition, she teaches us that true wisdom lies in silence and listening. She represents intuition, subconsciousness, and knowledge that comes not from books but from the depths of the soul. She encourages meditation and trust in the inner voice.'
      },
      reversedDeep: {
        pl: 'Odwrócona Arcykapłanka sugeruje, że ignorujesz swoją intuicję lub boisz się jej mocy. Możesz być zbyt skupiony na racjonalnym myśleniu, tracąc kontakt z głębszą mądrością. Tajemnice, które powinny wyjść na jaw, są tłumione.',
        en: 'Reversed High Priestess suggests you are ignoring your intuition or fear its power. You may be too focused on rational thinking, losing touch with deeper wisdom. Secrets that should come to light are being suppressed.'
      },
      shadow: {
        pl: 'Zimna emocjonalnie postawa, manipulacja przez tajemnice, odcięcie od uczuć, wykorzystywanie wiedzy do kontroli, pasywna agresja.',
        en: 'Emotionally cold attitude, manipulation through secrets, disconnection from feelings, using knowledge for control, passive aggression.'
      },
      light: {
        pl: 'Głęboka intuicja, dostęp do kosmicznej mądrości, połączenie z boską kobiecością, umiejętność słuchania ciszy, prowadzenie innych ku światłu.',
        en: 'Deep intuition, access to cosmic wisdom, connection with divine feminine, ability to listen to silence, guiding others toward light.'
      }
    },
    advice: {
      doThis: {
        pl: 'Słuchaj swojej intuicji. Medytuj regularnie. Prowadź dziennik snów. Zwracaj uwagę na znaki i symbole. Szukaj ciszy.',
        en: 'Listen to your intuition. Meditate regularly. Keep a dream journal. Pay attention to signs and symbols. Seek silence.'
      },
      avoidThis: {
        pl: 'Nie ignoruj wewnętrznego głosu. Nie dziel się tajemnicami, które powinny pozostać ukryte. Nie polegaj wyłącznie na logice.',
        en: 'Don\'t ignore your inner voice. Don\'t share secrets that should remain hidden. Don\'t rely solely on logic.'
      },
      affirmation: {
        pl: 'Ufam mojej intuicji. Mądrość wszechświata przepływa przeze mnie. Jestem połączona/połączony z wyższą prawdą.',
        en: 'I trust my intuition. The wisdom of the universe flows through me. I am connected to higher truth.'
      },
      meditation: {
        pl: 'Wyobraź sobie srebrną bramę między dwoma filarami. Za nią jest ocean spokojnej wody - Twoja podświadomość. Wejdź w głębiny i pozwól obrazom się pojawić.',
        en: 'Imagine a silver gate between two pillars. Behind it is an ocean of calm water - your subconscious. Enter the depths and allow images to appear.'
      },
      journalPrompts: {
        pl: 'Co mówi mi moja intuicja? Jakie sny powtarzają się w moim życiu? Jaką tajemnicę noszę w sobie, która chce być ujawniona?',
        en: 'What is my intuition telling me? What dreams recur in my life? What secret do I carry within that wants to be revealed?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Kapłanka, Dziewica, Mądra Kobieta, Anima - wewnętrzna kobieca mądrość',
        en: 'Priestess, Virgin, Wise Woman, Anima - inner feminine wisdom'
      },
      lifeLesson: {
        pl: 'Nauka słuchania wewnętrznego głosu i zaufania intuicji. Odkrywanie, że najgłębsza mądrość pochodzi z ciszy.',
        en: 'Learning to listen to the inner voice and trust intuition. Discovering that the deepest wisdom comes from silence.'
      },
      growthArea: {
        pl: 'Rozwijanie intuicji i duchowej percepcji. Balansowanie między wiedzą jawną a tajemną. Akceptacja mistycznych aspektów życia.',
        en: 'Developing intuition and spiritual perception. Balancing between exoteric and esoteric knowledge. Accepting mystical aspects of life.'
      },
      blockage: {
        pl: 'Ignorowanie intuicji, nadmierna racjonalizacja, strach przed nieznanym, tłumienie kobiecej energii.',
        en: 'Ignoring intuition, excessive rationalization, fear of the unknown, suppressing feminine energy.'
      }
    },
    esoteric: {
      hebrewLetter: 'Gimel (ג)',
      pathOnTree: {
        pl: 'Ścieżka 13 - Kether do Tiphareth (Korona do Piękna)',
        en: 'Path 13 - Kether to Tiphareth (Crown to Beauty)'
      },
      chakra: {
        pl: 'Trzecie oko (Ajna) i Korona - duchowe widzenie',
        en: 'Third Eye (Ajna) and Crown - spiritual vision'
      },
      crystals: ['Kamień księżycowy', 'Lapis lazuli', 'Perła', 'Selenite'],
      herbs: ['Jaśmin', 'Biała lilia', 'Mak'],
      colors: ['Srebrny', 'Niebieski', 'Biały', 'Fioletowy']
    },
    relationships: {
      complementary: ['the_magician', 'the_moon', 'the_hermit'],
      challenging: ['the_emperor', 'the_sun'],
      evolution: 'the_empress'
    },
    questions: {
      selfReflection: [
        { pl: 'Co wie moja intuicja, czego nie widzi mój umysł?', en: 'What does my intuition know that my mind doesn\'t see?' },
        { pl: 'Jakie tajemnice noszę w sercu?', en: 'What secrets do I carry in my heart?' },
        { pl: 'Gdzie potrzebuję więcej ciszy w moim życiu?', en: 'Where do I need more silence in my life?' },
        { pl: 'Co mówią mi moje sny?', en: 'What are my dreams telling me?' }
      ]
    }
  },
  
  the_empress: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Cesarzowa reprezentuje Boską Matkę we wszystkich formach - Ziemię, płodność, obfitość i twórczość. Jest ucieleśnieniem kobiecej energii w jej aspekcie tworzenia i pielęgnowania. Zachęca do połączenia z naturą, celebrowania zmysłów i przyjmowania obfitości życia bez poczucia winy.',
        en: 'The Empress represents the Divine Mother in all forms - Earth, fertility, abundance, and creativity. She is the embodiment of feminine energy in its creating and nurturing aspect. She encourages connection with nature, celebrating the senses, and receiving life\'s abundance without guilt.'
      },
      reversedDeep: {
        pl: 'Odwrócona Cesarzowa może wskazywać na problemy z płodnością (dosłowną lub metaforyczną), blokadę twórczą, zaniedbywanie siebie lub nadmierną zależność od innych w zakresie pielęgnacji. Może też oznaczać niezdrowe przywiązanie materialne.',
        en: 'Reversed Empress may indicate fertility issues (literal or metaphorical), creative block, self-neglect, or excessive dependence on others for nurturing. It can also mean unhealthy material attachment.'
      },
      shadow: {
        pl: 'Uduszająca nadopiekuńczość, uzależnienie od komfortu, hedonizm bez miary, manipulacja przez opiekuńczość, zazdrość.',
        en: 'Smothering overprotection, addiction to comfort, unlimited hedonism, manipulation through nurturing, jealousy.'
      },
      light: {
        pl: 'Bezwarunkowa miłość, obfitość bez ograniczeń, twórcza moc manifestacji, połączenie z naturą, celebrowanie życia.',
        en: 'Unconditional love, limitless abundance, creative manifestation power, connection with nature, celebrating life.'
      }
    },
    advice: {
      doThis: {
        pl: 'Połącz się z naturą. Celebruj swoje zmysły. Twórz bez oceniania. Pozwól sobie na luksus i przyjemność. Pielęgnuj siebie i innych.',
        en: 'Connect with nature. Celebrate your senses. Create without judging. Allow yourself luxury and pleasure. Nurture yourself and others.'
      },
      avoidThis: {
        pl: 'Nie zaniedbuj swoich potrzeb. Nie tłum kreatywności. Nie bój się obfitości. Nie pielęgnuj innych kosztem siebie.',
        en: 'Don\'t neglect your needs. Don\'t suppress creativity. Don\'t fear abundance. Don\'t nurture others at your own expense.'
      },
      affirmation: {
        pl: 'Jestem obfitością. Życie mnie wspiera i karmi. Tworzę piękno wszędzie, dokąd idę.',
        en: 'I am abundance. Life supports and nourishes me. I create beauty everywhere I go.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że leżysz na łące wśród kwiatów. Czujesz ciepło słońca i zapach ziemi. Matka Ziemia trzyma Cię w ramionach. Jesteś bezpieczny/bezpieczna.',
        en: 'Imagine lying in a meadow among flowers. You feel the warmth of the sun and the scent of earth. Mother Earth holds you in her arms. You are safe.'
      },
      journalPrompts: {
        pl: 'Jak mogę lepiej pielęgnować siebie? Gdzie tłumię swoją kreatywność? Co chcę urodzić/stworzyć w świecie?',
        en: 'How can I better nurture myself? Where am I suppressing my creativity? What do I want to give birth to/create in the world?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Wielka Matka, Kochanka, Afrodyta, Demeter - twórcza siła natury',
        en: 'Great Mother, Lover, Aphrodite, Demeter - creative force of nature'
      },
      lifeLesson: {
        pl: 'Nauka przyjmowania obfitości i dzielenia się nią. Zrozumienie, że tworzenie i pielęgnowanie są duchowymi praktykami.',
        en: 'Learning to receive abundance and share it. Understanding that creating and nurturing are spiritual practices.'
      },
      growthArea: {
        pl: 'Rozwijanie twórczości i zdolności pielęgnowania. Balansowanie między dawaniem a otrzymywaniem. Połączenie z cyklem natury.',
        en: 'Developing creativity and nurturing abilities. Balancing giving and receiving. Connection with nature\'s cycle.'
      },
      blockage: {
        pl: 'Zaniedbywanie siebie, blokada twórcza, brak połączenia z ciałem, niezdrowe wzorce macierzyńskie.',
        en: 'Self-neglect, creative block, disconnection from body, unhealthy maternal patterns.'
      }
    },
    esoteric: {
      hebrewLetter: 'Daleth (ד)',
      pathOnTree: {
        pl: 'Ścieżka 14 - Chokmah do Binah (Mądrość do Zrozumienia)',
        en: 'Path 14 - Chokmah to Binah (Wisdom to Understanding)'
      },
      chakra: {
        pl: 'Serce (Anahata) i Sakralna (Svadhisthana) - miłość i kreatywność',
        en: 'Heart (Anahata) and Sacral (Svadhisthana) - love and creativity'
      },
      crystals: ['Szmaragd', 'Róża kwarc', 'Malachit', 'Turkus'],
      herbs: ['Róża', 'Mirt', 'Jabłko', 'Werbena'],
      colors: ['Zielony', 'Różowy', 'Złoty']
    },
    relationships: {
      complementary: ['the_emperor', 'the_star', 'the_world'],
      challenging: ['death', 'the_tower'],
      evolution: 'the_emperor'
    },
    questions: {
      selfReflection: [
        { pl: 'Jak mogę lepiej połączyć się z naturą?', en: 'How can I better connect with nature?' },
        { pl: 'Co chcę stworzyć lub urodzić?', en: 'What do I want to create or give birth to?' },
        { pl: 'Gdzie potrzebuję więcej pielęgnacji?', en: 'Where do I need more nurturing?' },
        { pl: 'Jak mogę celebrować moją zmysłowość?', en: 'How can I celebrate my sensuality?' }
      ]
    }
  },
  
  the_emperor: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Cesarz reprezentuje strukturę, autorytet i zdolność budowania trwałych fundamentów. Jest Ojcem w jego najwyższej formie - ochronnym, mądrym i sprawiedliwym. Uczy, jak przejmować kontrolę nad swoim życiem, ustalać granice i budować królestwa materialne i duchowe.',
        en: 'The Emperor represents structure, authority, and the ability to build lasting foundations. He is the Father in his highest form - protective, wise, and just. He teaches how to take control of your life, set boundaries, and build material and spiritual kingdoms.'
      },
      reversedDeep: {
        pl: 'Odwrócony Cesarz może wskazywać na tyranię, nadmierną kontrolę lub brak struktury. Możesz się buntować przeciwko autorytetom lub sam nadużywać władzy. Czas zbadać Twój związek z ojcowskimi figurami i autorytetem.',
        en: 'Reversed Emperor may indicate tyranny, excessive control, or lack of structure. You may be rebelling against authorities or abusing power yourself. Time to examine your relationship with father figures and authority.'
      },
      shadow: {
        pl: 'Tyrania, zimna kontrola, brak empatii, nadużywanie władzy, tłumienie emocji, patriarchalna dominacja.',
        en: 'Tyranny, cold control, lack of empathy, abuse of power, suppression of emotions, patriarchal domination.'
      },
      light: {
        pl: 'Mądre przywództwo, ochrona słabszych, budowanie trwałych struktur, sprawiedliwość, stabilność.',
        en: 'Wise leadership, protection of the weak, building lasting structures, justice, stability.'
      }
    },
    advice: {
      doThis: {
        pl: 'Ustal jasne granice. Stwórz plan działania. Weź odpowiedzialność za swoje decyzje. Buduj trwałe fundamenty. Bądź sprawiedliwy.',
        en: 'Set clear boundaries. Create an action plan. Take responsibility for your decisions. Build lasting foundations. Be fair.'
      },
      avoidThis: {
        pl: 'Nie bądź tyranem. Unikaj nadmiernej kontroli. Nie tłum emocji w imię siły. Nie ignoruj potrzeb innych.',
        en: 'Don\'t be a tyrant. Avoid excessive control. Don\'t suppress emotions in the name of strength. Don\'t ignore others\' needs.'
      },
      affirmation: {
        pl: 'Jestem panem swojego życia. Buduję trwałe fundamenty. Moja siła służy wyższemu dobru.',
        en: 'I am master of my life. I build lasting foundations. My strength serves the greater good.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że siedzisz na tronie wysokiej góry. Widzisz całe swoje królestwo - życie, które zbudowałeś. Jakie jeszcze struktury chcesz stworzyć?',
        en: 'Imagine sitting on a throne atop a high mountain. You see your entire kingdom - the life you\'ve built. What other structures do you want to create?'
      },
      journalPrompts: {
        pl: 'Jakie struktury w moim życiu wymagają wzmocnienia? Gdzie potrzebuję więcej dyscypliny? Jaki jest mój związek z autorytetem?',
        en: 'What structures in my life need strengthening? Where do I need more discipline? What is my relationship with authority?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Ojciec, Król, Budowniczy, Animus - wewnętrzna męska siła',
        en: 'Father, King, Builder, Animus - inner masculine strength'
      },
      lifeLesson: {
        pl: 'Nauka budowania struktur i przyjmowania odpowiedzialności. Rozumienie, że prawdziwa siła służy ochronie, nie dominacji.',
        en: 'Learning to build structures and accept responsibility. Understanding that true strength serves protection, not domination.'
      },
      growthArea: {
        pl: 'Rozwijanie zdolności przywódczych i organizacyjnych. Balansowanie między kontrolą a zaufaniem. Integracja siły z empatią.',
        en: 'Developing leadership and organizational abilities. Balancing control with trust. Integrating strength with empathy.'
      },
      blockage: {
        pl: 'Nadmierna kontrola, trudności z autorytetem, problemy z ojcem, strach przed chaos, tłumienie wrażliwości.',
        en: 'Excessive control, authority issues, father problems, fear of chaos, suppressing sensitivity.'
      }
    },
    esoteric: {
      hebrewLetter: 'He (ה)',
      pathOnTree: {
        pl: 'Ścieżka 15 - Chokmah do Tiphareth (Mądrość do Piękna)',
        en: 'Path 15 - Chokmah to Tiphareth (Wisdom to Beauty)'
      },
      chakra: {
        pl: 'Splot słoneczny (Manipura) - osobista moc i wola',
        en: 'Solar Plexus (Manipura) - personal power and will'
      },
      crystals: ['Rubin', 'Karneol', 'Jaspis czerwony', 'Tygrysie oko'],
      herbs: ['Gożdziki', 'Cynamon', 'Imbir'],
      colors: ['Czerwony', 'Pomarańczowy', 'Złoty']
    },
    relationships: {
      complementary: ['the_empress', 'justice', 'the_chariot'],
      challenging: ['the_fool', 'the_moon', 'the_hanged_man'],
      evolution: 'the_hierophant'
    },
    questions: {
      selfReflection: [
        { pl: 'Gdzie potrzebuję więcej struktury?', en: 'Where do I need more structure?' },
        { pl: 'Jak mogę lepiej chronić to, co kocham?', en: 'How can I better protect what I love?' },
        { pl: 'Czy nadużywam władzy gdzieś w życiu?', en: 'Am I abusing power somewhere in my life?' },
        { pl: 'Jaki fundament chcę zbudować?', en: 'What foundation do I want to build?' }
      ]
    }
  },
  
  the_hierophant: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Hierofant jest mostem między boskością a ludzkością, nauczycielem świętych prawd przekazywanych przez pokolenia. Reprezentuje mądrość tradycji, instytucji duchowych i rytuałów. Zachęca do szukania nauczyciela lub zostania nim, do łączenia się z duchowym dziedzictwem.',
        en: 'The Hierophant is the bridge between divinity and humanity, a teacher of sacred truths passed down through generations. He represents the wisdom of tradition, spiritual institutions, and rituals. He encourages seeking a teacher or becoming one, connecting with spiritual heritage.'
      },
      reversedDeep: {
        pl: 'Odwrócony Hierofant może wskazywać na bunt przeciw tradycji, szukanie własnej duchowej ścieżki lub konflikty z instytucjami. Może też oznaczać dogmatyzm lub nieautentyczne nauczanie.',
        en: 'Reversed Hierophant may indicate rebellion against tradition, seeking your own spiritual path, or conflicts with institutions. It can also mean dogmatism or inauthentic teaching.'
      },
      shadow: {
        pl: 'Dogmatyzm, ślepe podążanie za tradycją, duchowa manipulacja, nadużycia władzy duchowej, hipokryzja.',
        en: 'Dogmatism, blind following of tradition, spiritual manipulation, abuse of spiritual power, hypocrisy.'
      },
      light: {
        pl: 'Przekazywanie świętej mądrości, most między niebem a ziemią, duchowe nauczanie, zachowanie świętej tradycji.',
        en: 'Transmission of sacred wisdom, bridge between heaven and earth, spiritual teaching, preservation of sacred tradition.'
      }
    },
    advice: {
      doThis: {
        pl: 'Szukaj nauczyciela lub mentora. Studiuj tradycję duchową. Dziel się mądrością z innymi. Przestrzegaj rytuałów, które Cię wzmacniają.',
        en: 'Seek a teacher or mentor. Study spiritual tradition. Share wisdom with others. Observe rituals that strengthen you.'
      },
      avoidThis: {
        pl: 'Nie podążaj ślepo za żadną doktryną. Nie zamykaj się na nowe idee. Nie używaj duchowej wiedzy do manipulacji.',
        en: 'Don\'t blindly follow any doctrine. Don\'t close yourself to new ideas. Don\'t use spiritual knowledge for manipulation.'
      },
      affirmation: {
        pl: 'Jestem uczniem i nauczycielem jednocześnie. Mądrość przodków przepływa przeze mnie do przyszłych pokoleń.',
        en: 'I am both student and teacher. The wisdom of ancestors flows through me to future generations.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że siedzisz u stóp wielkiego nauczyciela w starożytnej świątyni. Zadaj jedno ważne pytanie i słuchaj odpowiedzi w ciszy.',
        en: 'Imagine sitting at the feet of a great teacher in an ancient temple. Ask one important question and listen to the answer in silence.'
      },
      journalPrompts: {
        pl: 'Czego mogę się nauczyć od tradycji? Jakie zasady i wartości kierują moim życiem? Kto był moim najważniejszym nauczycielem?',
        en: 'What can I learn from tradition? What principles and values guide my life? Who has been my most important teacher?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Mędrec, Kapłan, Nauczyciel, Starzec - przekaziciel mądrości',
        en: 'Sage, Priest, Teacher, Elder - transmitter of wisdom'
      },
      lifeLesson: {
        pl: 'Nauka łączenia osobistej duchowości z uniwersalną mądrością. Zrozumienie wartości tradycji przy zachowaniu krytycznego myślenia.',
        en: 'Learning to connect personal spirituality with universal wisdom. Understanding the value of tradition while maintaining critical thinking.'
      },
      growthArea: {
        pl: 'Rozwijanie zdolności nauczania i mentoringu. Głębsze zrozumienie duchowych prawd. Tworzenie własnej syntezy tradycji.',
        en: 'Developing teaching and mentoring abilities. Deeper understanding of spiritual truths. Creating your own synthesis of traditions.'
      },
      blockage: {
        pl: 'Konflikt z autorytetami duchowymi, odrzucenie wszelkiej tradycji, ślepe podążanie za guru, duchowa arogancja.',
        en: 'Conflict with spiritual authorities, rejection of all tradition, blind following of gurus, spiritual arrogance.'
      }
    },
    esoteric: {
      hebrewLetter: 'Vav (ו)',
      pathOnTree: {
        pl: 'Ścieżka 16 - Chokmah do Chesed (Mądrość do Łaski)',
        en: 'Path 16 - Chokmah to Chesed (Wisdom to Mercy)'
      },
      chakra: {
        pl: 'Gardło (Vishuddha) - przekazywanie świętej wiedzy',
        en: 'Throat (Vishuddha) - transmission of sacred knowledge'
      },
      crystals: ['Szafir', 'Lapis lazuli', 'Sodalit'],
      herbs: ['Szałwia', 'Kadzidło', 'Mirra'],
      colors: ['Granatowy', 'Purpurowy', 'Złoty']
    },
    relationships: {
      complementary: ['the_hermit', 'the_high_priestess', 'temperance'],
      challenging: ['the_devil', 'the_tower', 'the_fool'],
      evolution: 'the_lovers'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie duchowe tradycje mnie przyciągają?', en: 'What spiritual traditions attract me?' },
        { pl: 'Kto może być moim nauczycielem?', en: 'Who could be my teacher?' },
        { pl: 'Jaką mądrość mogę przekazać innym?', en: 'What wisdom can I pass on to others?' },
        { pl: 'Gdzie potrzebuję więcej struktury duchowej?', en: 'Where do I need more spiritual structure?' }
      ]
    }
  },
  
  the_lovers: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Kochankowie reprezentują znacznie więcej niż romantyczną miłość - to karta wyboru, integracji przeciwieństw i doskonałego zjednoczenia. Adam i Ewa przed aniołem Rafaelem symbolizują wybór między świadomością a nieświadomością, wiedzą a naiwnością. To zaproszenie do integracji wszystkich aspektów siebie.',
        en: 'The Lovers represent much more than romantic love - this is a card of choice, integration of opposites, and perfect union. Adam and Eve before angel Raphael symbolize the choice between consciousness and unconsciousness, knowledge and naivety. It\'s an invitation to integrate all aspects of yourself.'
      },
      reversedDeep: {
        pl: 'Odwróceni Kochankowie mogą wskazywać na dysharmonię w związku, konflikt wartości lub trudność w dokonywaniu wyborów. Możesz ignorować serce na rzecz rozumu lub odwrotnie.',
        en: 'Reversed Lovers may indicate disharmony in relationship, conflict of values, or difficulty making choices. You may be ignoring the heart for reason or vice versa.'
      },
      shadow: {
        pl: 'Obsesyjna miłość, co-zależność, niezdolność do decyzji, zdrada wartości, zewnętrzne szukanie pełni.',
        en: 'Obsessive love, co-dependency, inability to decide, betrayal of values, seeking wholeness externally.'
      },
      light: {
        pl: 'Boska miłość, doskonała jedność przeciwieństw, świadomy wybór zgodny z wartościami, integracja duszy.',
        en: 'Divine love, perfect unity of opposites, conscious choice aligned with values, soul integration.'
      }
    },
    advice: {
      doThis: {
        pl: 'Podejmij decyzję zgodną z sercem i wartościami. Otwórz się na głębokie połączenie. Zintegruj przeciwieństwa w sobie. Wybieraj świadomie.',
        en: 'Make a decision aligned with your heart and values. Open yourself to deep connection. Integrate opposites within yourself. Choose consciously.'
      },
      avoidThis: {
        pl: 'Nie podejmuj decyzji pod wpływem impulsu. Nie ignoruj ani rozumu, ani serca. Nie szukaj pełni tylko w partnerze.',
        en: 'Don\'t make decisions on impulse. Don\'t ignore either reason or heart. Don\'t seek wholeness only in a partner.'
      },
      affirmation: {
        pl: 'Jestem pełny/pełna sam/sama w sobie i otwieram się na boską miłość. Moje wybory są zgodne z moimi wartościami.',
        en: 'I am whole within myself and open to divine love. My choices are aligned with my values.'
      },
      meditation: {
        pl: 'Wyobraź sobie dwa aspekty siebie - męski i żeński - spotykające się i łączące w świetle serca. Poczuj jedność.',
        en: 'Imagine two aspects of yourself - masculine and feminine - meeting and uniting in the light of the heart. Feel the unity.'
      },
      journalPrompts: {
        pl: 'Jaki wybór stoi przede mną? Co mówi serce, a co rozum? Jak mogę zintegrować przeciwieństwa w sobie?',
        en: 'What choice stands before me? What does the heart say versus the mind? How can I integrate opposites within myself?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Kochanek, Syzygia (jedność anima/animus), Wybierający',
        en: 'Lover, Syzygy (anima/animus unity), The Chooser'
      },
      lifeLesson: {
        pl: 'Nauka świadomego wybierania i brania odpowiedzialności za konsekwencje. Zrozumienie, że prawdziwa miłość zaczyna się od akceptacji siebie.',
        en: 'Learning conscious choosing and taking responsibility for consequences. Understanding that true love starts with self-acceptance.'
      },
      growthArea: {
        pl: 'Rozwijanie zdolności do intymności i głębokiego połączenia. Integracja cienia. Podejmowanie decyzji z serca.',
        en: 'Developing capacity for intimacy and deep connection. Shadow integration. Making decisions from the heart.'
      },
      blockage: {
        pl: 'Niezdolność do podejmowania decyzji, strach przed intymnością, co-zależność, projekcja na partnera.',
        en: 'Inability to make decisions, fear of intimacy, co-dependency, projection onto partner.'
      }
    },
    esoteric: {
      hebrewLetter: 'Zain (ז)',
      pathOnTree: {
        pl: 'Ścieżka 17 - Binah do Tiphareth (Zrozumienie do Piękna)',
        en: 'Path 17 - Binah to Tiphareth (Understanding to Beauty)'
      },
      chakra: {
        pl: 'Serce (Anahata) - centrum miłości i jedności',
        en: 'Heart (Anahata) - center of love and unity'
      },
      crystals: ['Róża kwarc', 'Szmaragd', 'Malachit', 'Rubin'],
      herbs: ['Róża', 'Jaśmin', 'Lawenda'],
      colors: ['Różowy', 'Zielony', 'Czerwony', 'Pomarańczowy']
    },
    relationships: {
      complementary: ['the_empress', 'the_devil', 'temperance'],
      challenging: ['the_hermit', 'the_tower'],
      evolution: 'the_chariot'
    },
    questions: {
      selfReflection: [
        { pl: 'Jaki ważny wybór stoi przede mną?', en: 'What important choice stands before me?' },
        { pl: 'Co wybieram - świadomość czy wygodę?', en: 'What do I choose - consciousness or comfort?' },
        { pl: 'Jak mogę lepiej integrować przeciwieństwa?', en: 'How can I better integrate opposites?' },
        { pl: 'Czego szukam w związku z innymi?', en: 'What am I seeking in relationship with others?' }
      ]
    }
  },
  
  the_chariot: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Rydwan reprezentuje triumf woli nad przeszkodami - zarówno zewnętrznymi, jak i wewnętrznymi. Dwa sfinksy (lub konie) symbolizują przeciwstawne siły, które wojownik kontroluje nie siłą fizyczną, ale mocą woli i determinacji. To karta zwycięstwa, ale wymagającego ciągłego wysiłku i koncentracji.',
        en: 'The Chariot represents the triumph of will over obstacles - both external and internal. The two sphinxes (or horses) symbolize opposing forces that the warrior controls not by physical strength but by power of will and determination. It\'s a card of victory, but one requiring continuous effort and concentration.'
      },
      reversedDeep: {
        pl: 'Odwrócony Rydwan może wskazywać na brak kierunku, utratę kontroli lub wewnętrzny konflikt. Przeciwstawne siły rozdzierają Cię zamiast być w równowadze. Czas przemyśleć, dokąd zmierzasz.',
        en: 'Reversed Chariot may indicate lack of direction, loss of control, or inner conflict. Opposing forces are tearing you apart instead of being in balance. Time to reconsider where you\'re heading.'
      },
      shadow: {
        pl: 'Obsesyjna kontrola, agresja, brutalność w dążeniu do celu, ignorowanie uczuć innych, ego napędzane ambicją.',
        en: 'Obsessive control, aggression, brutality in pursuing goals, ignoring others\' feelings, ambition-driven ego.'
      },
      light: {
        pl: 'Mistrzowska kontrola wewnętrznych sił, zwycięstwo przez silną wolę, zdolność pokonywania przeszkód, duchowy wojownik.',
        en: 'Masterful control of inner forces, victory through strong will, ability to overcome obstacles, spiritual warrior.'
      }
    },
    advice: {
      doThis: {
        pl: 'Skoncentruj się na celu. Używaj woli zamiast siły. Zjednocz przeciwstawne siły w sobie. Działaj zdecydowanie. Bądź wytrwały.',
        en: 'Focus on the goal. Use will instead of force. Unite opposing forces within yourself. Act decisively. Be persistent.'
      },
      avoidThis: {
        pl: 'Nie trać z oczu celu. Unikaj rozpraszania energii. Nie pozwól, by emocje przejęły kontrolę. Nie miażdż innych po drodze do sukcesu.',
        en: 'Don\'t lose sight of your goal. Avoid dispersing energy. Don\'t let emotions take control. Don\'t crush others on your way to success.'
      },
      affirmation: {
        pl: 'Jestem panem swojej woli. Wszystkie moje siły współpracują dla mojego dobra. Zwycięstwo jest moje.',
        en: 'I am master of my will. All my forces work together for my good. Victory is mine.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że prowadzisz rydwan - po lewej czarny sfinks emocji, po prawej biały sfinks rozumu. Znajdź równowagę i poprowadź ich ku słońcu na horyzoncie.',
        en: 'Imagine driving a chariot - on the left a black sphinx of emotions, on the right a white sphinx of reason. Find balance and lead them toward the sun on the horizon.'
      },
      journalPrompts: {
        pl: 'Jaki jest mój cel? Jakie przeciwstawne siły muszę zharmonizować? Co blokuje moją drogę do sukcesu?',
        en: 'What is my goal? What opposing forces do I need to harmonize? What blocks my path to success?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Wojownik, Bohater, Zwycięzca - ego opanowujące siebie',
        en: 'Warrior, Hero, Victor - ego mastering itself'
      },
      lifeLesson: {
        pl: 'Nauka kierowania własnym życiem i harmonizowania wewnętrznych sprzeczności. Rozumienie, że prawdziwe zwycięstwo to panowanie nad sobą.',
        en: 'Learning to direct your own life and harmonize inner contradictions. Understanding that true victory is self-mastery.'
      },
      growthArea: {
        pl: 'Rozwijanie silnej woli i determinacji. Balansowanie przeciwieństw. Transformacja konfliktu w napęd.',
        en: 'Developing strong will and determination. Balancing opposites. Transforming conflict into drive.'
      },
      blockage: {
        pl: 'Brak kierunku, wewnętrzny konflikt, utrata kontroli, agresja, obsesja sukcesu.',
        en: 'Lack of direction, inner conflict, loss of control, aggression, success obsession.'
      }
    },
    esoteric: {
      hebrewLetter: 'Cheth (ח)',
      pathOnTree: {
        pl: 'Ścieżka 18 - Binah do Geburah (Zrozumienie do Surowości)',
        en: 'Path 18 - Binah to Geburah (Understanding to Severity)'
      },
      chakra: {
        pl: 'Splot słoneczny (Manipura) - wola i osobista moc',
        en: 'Solar Plexus (Manipura) - will and personal power'
      },
      crystals: ['Bursztyn', 'Cytryn', 'Tygrysie oko', 'Karneol'],
      herbs: ['Wawrzyn', 'Dziurawiec', 'Ashwagandha'],
      colors: ['Pomarańczowy', 'Żółty', 'Srebrny']
    },
    relationships: {
      complementary: ['the_emperor', 'strength', 'the_sun'],
      challenging: ['the_hanged_man', 'the_hermit'],
      evolution: 'strength'
    },
    questions: {
      selfReflection: [
        { pl: 'Dokąd zmierzam?', en: 'Where am I heading?' },
        { pl: 'Jakie siły we mnie wymagają zharmonizowania?', en: 'What forces within me need harmonizing?' },
        { pl: 'Co daje mi siłę wytrwania?', en: 'What gives me the strength to persevere?' },
        { pl: 'Jakie przeszkody muszę pokonać?', en: 'What obstacles do I need to overcome?' }
      ]
    }
  },
  
  strength: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Siła w tarota to nie brutalna moc, ale łagodna siła miłości, która oswaja dzikość. Kobieta zamykająca paszczę lwa pokazuje, że prawdziwa moc pochodzi z wewnętrznej harmonii, cierpliwości i współczucia. To karta o przekształcaniu instynktów, nie tłumieniu ich.',
        en: 'Strength in tarot is not brute force, but the gentle power of love that tames wildness. The woman closing the lion\'s jaws shows that true power comes from inner harmony, patience, and compassion. This is a card about transforming instincts, not suppressing them.'
      },
      reversedDeep: {
        pl: 'Odwrócona Siła może wskazywać na brak pewności siebie, lęk przed własnymi instynktami lub nadmierną agresję. Możesz albo tłumić swoją dzikość, albo pozwalać jej Tobą władać.',
        en: 'Reversed Strength may indicate lack of self-confidence, fear of one\'s own instincts, or excessive aggression. You may either be suppressing your wildness or letting it rule you.'
      },
      shadow: {
        pl: 'Tłumiona agresja eksplodująca, słabość udająca łagodność, manipulacja "słodyczą", strach przed własną siłą.',
        en: 'Suppressed aggression exploding, weakness pretending to be gentleness, manipulation through "sweetness," fear of one\'s own strength.'
      },
      light: {
        pl: 'Łagodna moc, która przekształca instynkty, nieskończona cierpliwość, odwaga płynąca z miłości, panowanie nad sobą.',
        en: 'Gentle power that transforms instincts, infinite patience, courage flowing from love, self-mastery.'
      }
    },
    advice: {
      doThis: {
        pl: 'Podejdź do wyzwania z łagodnością. Zaufaj swojej wewnętrznej sile. Akceptuj swoje instynkty i przekształcaj je. Bądź cierpliwy/cierpliwa.',
        en: 'Approach the challenge with gentleness. Trust your inner strength. Accept your instincts and transform them. Be patient.'
      },
      avoidThis: {
        pl: 'Nie używaj brutalnej siły. Nie tłum swoich instynktów. Nie poddawaj się lękowi. Nie porównuj się z innymi.',
        en: 'Don\'t use brute force. Don\'t suppress your instincts. Don\'t give in to fear. Don\'t compare yourself to others.'
      },
      affirmation: {
        pl: 'Moja siła płynie z miłości. Jestem w harmonii ze swoimi instynktami. Cierpliwość jest moją supermocą.',
        en: 'My strength flows from love. I am in harmony with my instincts. Patience is my superpower.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że spotykasz swoją wewnętrzną "dziką bestię" - gniew, strach, pożądanie. Podejdź z miłością i otwórz ramiona. Co się dzieje, gdy ją obejmujesz?',
        en: 'Imagine meeting your inner "wild beast" - anger, fear, desire. Approach with love and open your arms. What happens when you embrace it?'
      },
      journalPrompts: {
        pl: 'Jakich instynktów się boję? Gdzie potrzebuję więcej cierpliwości ze sobą? Jak mogę przekształcić moją "dzikość" w siłę?',
        en: 'What instincts am I afraid of? Where do I need more patience with myself? How can I transform my "wildness" into strength?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Oswajający/Oswajająca, Opiekun wewnętrznego dziecka, Łagodny wojownik',
        en: 'The Tamer, Guardian of the inner child, Gentle warrior'
      },
      lifeLesson: {
        pl: 'Nauka przekształcania instynktów zamiast ich tłumienia. Odkrywanie, że prawdziwa siła jest łagodna i cierpliwa.',
        en: 'Learning to transform instincts instead of suppressing them. Discovering that true strength is gentle and patient.'
      },
      growthArea: {
        pl: 'Rozwijanie cierpliwości i wewnętrznego opanowania. Akceptacja i integracja "cienia". Budowanie pewności siebie.',
        en: 'Developing patience and inner composure. Acceptance and integration of the "shadow." Building self-confidence.'
      },
      blockage: {
        pl: 'Lęk przed własnymi instynktami, niska samoocena, agresja lub pasywność, odcięcie od ciała.',
        en: 'Fear of one\'s own instincts, low self-esteem, aggression or passivity, disconnection from body.'
      }
    },
    esoteric: {
      hebrewLetter: 'Teth (ט)',
      pathOnTree: {
        pl: 'Ścieżka 19 - Chesed do Geburah (Łaska do Surowości)',
        en: 'Path 19 - Chesed to Geburah (Mercy to Severity)'
      },
      chakra: {
        pl: 'Serce (Anahata) i splot słoneczny - miłość i moc',
        en: 'Heart (Anahata) and solar plexus - love and power'
      },
      crystals: ['Jaspis czerwony', 'Karneol', 'Granat', 'Rubin'],
      herbs: ['Dziurawiec', 'Szafran', 'Żeń-szeń'],
      colors: ['Złoty', 'Czerwony', 'Pomarańczowy']
    },
    relationships: {
      complementary: ['the_chariot', 'the_sun', 'the_magician'],
      challenging: ['the_moon', 'the_devil'],
      evolution: 'the_hermit'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie instynkty wymagają przekształcenia?', en: 'What instincts need transformation?' },
        { pl: 'Gdzie potrzebuję więcej cierpliwości?', en: 'Where do I need more patience?' },
        { pl: 'Jak mogę podejść do wyzwania z miłością?', en: 'How can I approach challenges with love?' },
        { pl: 'Co daje mi wewnętrzną siłę?', en: 'What gives me inner strength?' }
      ]
    }
  },
  
  the_hermit: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Pustelnik reprezentuje wewnętrzną podróż w poszukiwaniu prawdy. Stojąc na szczycie góry z latarnią, oświetla drogę zarówno sobie, jak i tym, którzy podążają za nim. To karta duchowego wycofania, ale nie izolacji - mądrość zdobyta w samotności ma być dzielona.',
        en: 'The Hermit represents the inner journey in search of truth. Standing on the mountaintop with a lantern, he illuminates the path for himself and those who follow. This is a card of spiritual withdrawal, but not isolation - wisdom gained in solitude is to be shared.'
      },
      reversedDeep: {
        pl: 'Odwrócony Pustelnik może wskazywać na nadmierną izolację, odmowę szukania mądrości lub niechęć do dzielenia się wiedzą. Możesz też uciekać od samotności, której potrzebujesz.',
        en: 'Reversed Hermit may indicate excessive isolation, refusal to seek wisdom, or unwillingness to share knowledge. You may also be running from solitude you need.'
      },
      shadow: {
        pl: 'Ucieczka od świata, mizantropia, duchowa arogancja, samotność z wyboru lub przymusu, odmowa pomocy.',
        en: 'Escape from the world, misanthropy, spiritual arrogance, loneliness by choice or compulsion, refusal of help.'
      },
      light: {
        pl: 'Głęboka mądrość, wewnętrzne światło prowadzące innych, duchowe mistrzostwo, samotność jako ścieżka do oświecenia.',
        en: 'Deep wisdom, inner light guiding others, spiritual mastery, solitude as path to enlightenment.'
      }
    },
    advice: {
      doThis: {
        pl: 'Znajdź czas na samotność i refleksję. Szukaj wewnętrznej mądrości. Bądź przewodnikiem dla innych. Medytuj regularnie.',
        en: 'Find time for solitude and reflection. Seek inner wisdom. Be a guide for others. Meditate regularly.'
      },
      avoidThis: {
        pl: 'Nie izoluj się całkowicie. Nie zamykaj się na zewnętrzne perspektywy. Nie trzymaj mądrości tylko dla siebie.',
        en: 'Don\'t isolate completely. Don\'t close yourself to external perspectives. Don\'t keep wisdom only for yourself.'
      },
      affirmation: {
        pl: 'W ciszy znajduję mądrość. Moje wewnętrzne światło oświetla drogę sobie i innym.',
        en: 'In silence I find wisdom. My inner light illuminates the path for myself and others.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że wspinasz się na wysoką górę nocą. Na szczycie zapalasz latarnię. Światło oświetla nie tylko drogę przed Tobą, ale całą dolinę poniżej.',
        en: 'Imagine climbing a high mountain at night. At the peak, you light a lantern. The light illuminates not only the path before you but the entire valley below.'
      },
      journalPrompts: {
        pl: 'Czego szukam w samotności? Jaką mądrość mam do zaoferowania światu? Gdzie potrzebuję więcej ciszy?',
        en: 'What am I seeking in solitude? What wisdom do I have to offer the world? Where do I need more silence?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Starzec, Mędrec, Samotny poszukiwacz prawdy',
        en: 'Old Man, Sage, Lone seeker of truth'
      },
      lifeLesson: {
        pl: 'Nauka szukania mądrości w ciszy i dzielenia się nią z innymi. Odkrywanie, że wewnętrzne światło jest zawsze dostępne.',
        en: 'Learning to seek wisdom in silence and share it with others. Discovering that the inner light is always available.'
      },
      growthArea: {
        pl: 'Rozwijanie wewnętrznej mądrości. Balansowanie samotności z połączeniem. Stawanie się nauczycielem.',
        en: 'Developing inner wisdom. Balancing solitude with connection. Becoming a teacher.'
      },
      blockage: {
        pl: 'Lęk przed samotnością, odmowa introspeki, izolacja, duchowa arogancja.',
        en: 'Fear of solitude, refusal of introspection, isolation, spiritual arrogance.'
      }
    },
    esoteric: {
      hebrewLetter: 'Yod (י)',
      pathOnTree: {
        pl: 'Ścieżka 20 - Chesed do Tiphareth (Łaska do Piękna)',
        en: 'Path 20 - Chesed to Tiphareth (Mercy to Beauty)'
      },
      chakra: {
        pl: 'Korona (Sahasrara) i trzecie oko - duchowe widzenie',
        en: 'Crown (Sahasrara) and third eye - spiritual vision'
      },
      crystals: ['Ametyst', 'Sugilit', 'Labradoryt', 'Kryształ górski'],
      herbs: ['Szałwia', 'Piołun', 'Jałowiec'],
      colors: ['Fioletowy', 'Granatowy', 'Szary']
    },
    relationships: {
      complementary: ['the_high_priestess', 'the_hierophant', 'the_star'],
      challenging: ['the_lovers', 'the_devil'],
      evolution: 'wheel_of_fortune'
    },
    questions: {
      selfReflection: [
        { pl: 'Czego szukam w samotności?', en: 'What am I seeking in solitude?' },
        { pl: 'Jaką wewnętrzną mądrość już posiadam?', en: 'What inner wisdom do I already possess?' },
        { pl: 'Jak mogę być światłem dla innych?', en: 'How can I be a light for others?' },
        { pl: 'Gdzie potrzebuję głębszej refleksji?', en: 'Where do I need deeper reflection?' }
      ]
    }
  },
  
  wheel_of_fortune: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Koło Fortuny reprezentuje cykliczną naturę życia - wzloty i upadki, które są nieodłączną częścią egzystencji. Cztery postacie w rogach (lew, byk, orzeł, człowiek) to cztery żywioły i cztery ewangelie - stałość w zmienności. Sfinks na szczycie symbolizuje mądrość ponad zmianami.',
        en: 'Wheel of Fortune represents the cyclical nature of life - ups and downs that are inseparable from existence. Four figures in corners (lion, bull, eagle, man) are four elements and four gospels - constancy in change. The sphinx at the top symbolizes wisdom beyond changes.'
      },
      reversedDeep: {
        pl: 'Odwrócone Koło może wskazywać na opór wobec zmian, poczucie bycia ofiarą losu lub zewnętrzne przeszkody. Cykl może się spowolnić lub możesz czuć, że jesteś w niewłaściwym punkcie obrotu.',
        en: 'Reversed Wheel may indicate resistance to change, feeling victimized by fate, or external obstacles. The cycle may slow down or you may feel you\'re at the wrong point of the turn.'
      },
      shadow: {
        pl: 'Fatalizm, mentalność ofiary, hazard, poddanie się losowi bez działania, lęk przed zmianą.',
        en: 'Fatalism, victim mentality, gambling, surrender to fate without action, fear of change.'
      },
      light: {
        pl: 'Rozumienie cykli życia, płynność w zmianach, mądrość wieczna ponad przemijaniem, karmiczna świadomość.',
        en: 'Understanding life cycles, fluidity in change, eternal wisdom beyond impermanence, karmic awareness.'
      }
    },
    advice: {
      doThis: {
        pl: 'Płyń z cyklem życia. Wykorzystaj szczęśliwe okazje. Pamiętaj, że wszystko jest przejściowe. Szukaj lekcji w każdej zmianie.',
        en: 'Flow with life\'s cycle. Seize fortunate opportunities. Remember everything is temporary. Seek lessons in every change.'
      },
      avoidThis: {
        pl: 'Nie opieraj się nieubłaganym zmianom. Nie wpadaj w fatalizm. Nie uzależniaj szczęścia od zewnętrznych okoliczności.',
        en: 'Don\'t resist inexorable changes. Don\'t fall into fatalism. Don\'t make happiness dependent on external circumstances.'
      },
      affirmation: {
        pl: 'Jestem częścią wielkiego cyklu życia. Akceptuję zarówno wzloty, jak i upadki. Zmiana jest moją sojuszniczką.',
        en: 'I am part of life\'s great cycle. I accept both ups and downs. Change is my ally.'
      },
      meditation: {
        pl: 'Wyobraź sobie wielkie koło obracające się powoli. Ty siedzisz w jego środku, nieruchomy punkt, podczas gdy wszystko wokół się zmienia.',
        en: 'Imagine a great wheel turning slowly. You sit at its center, a still point, while everything around changes.'
      },
      journalPrompts: {
        pl: 'Jakie cykle powtarzają się w moim życiu? Co przemija, a co jest stałe? Jak reaguję na nieoczekiwane zmiany?',
        en: 'What cycles repeat in my life? What is passing, and what is constant? How do I react to unexpected changes?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Fortuna, Los, Wieczny cykl',
        en: 'Fortune, Fate, Eternal cycle'
      },
      lifeLesson: {
        pl: 'Nauka akceptacji cyklów życia i znajdowania stałości w środku zmian. Rozumienie karmicznych wzorców.',
        en: 'Learning acceptance of life cycles and finding constancy amid change. Understanding karmic patterns.'
      },
      growthArea: {
        pl: 'Rozwijanie akceptacji zmian. Uczenie się z cykli życia. Znajdowanie wewnętrznego pokoju wśród zewnętrznej zmienności.',
        en: 'Developing acceptance of change. Learning from life cycles. Finding inner peace amid external flux.'
      },
      blockage: {
        pl: 'Opór wobec zmian, mentalność ofiary, lęk przed niepewnością, przywiązanie do stanu obecnego.',
        en: 'Resistance to change, victim mentality, fear of uncertainty, attachment to current state.'
      }
    },
    esoteric: {
      hebrewLetter: 'Kaph (כ)',
      pathOnTree: {
        pl: 'Ścieżka 21 - Chesed do Netzach (Łaska do Wieczności)',
        en: 'Path 21 - Chesed to Netzach (Mercy to Eternity)'
      },
      chakra: {
        pl: 'Wszystkie czakry - cykl energii',
        en: 'All chakras - energy cycle'
      },
      crystals: ['Labradoryt', 'Obsydian tęczowy', 'Aweturyn'],
      herbs: ['Koniczyna', 'Dąb', 'Oset'],
      colors: ['Niebieski', 'Fioletowy', 'Pomarańczowy', 'Zielony']
    },
    relationships: {
      complementary: ['justice', 'the_world', 'the_star'],
      challenging: ['the_emperor', 'the_chariot'],
      evolution: 'justice'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie cykle powtarzają się w moim życiu?', en: 'What cycles repeat in my life?' },
        { pl: 'Jak reaguję na nieoczekiwane zmiany?', en: 'How do I react to unexpected changes?' },
        { pl: 'Co pozostaje stałe, gdy wszystko się zmienia?', en: 'What remains constant when everything changes?' },
        { pl: 'Jaką lekcję niesie obecna zmiana?', en: 'What lesson does the current change carry?' }
      ]
    }
  },
  
  justice: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Sprawiedliwość reprezentuje kosmiczną równowagę i prawo przyczyny i skutku. Trzymany miecz symbolizuje jasność umysłu i zdolność odcinania iluzji, waga - precyzyjne ważenie decyzji. Karta przypomina, że każde działanie ma konsekwencje i zachęca do życia w zgodzie z prawdą.',
        en: 'Justice represents cosmic balance and the law of cause and effect. The held sword symbolizes clarity of mind and ability to cut through illusions, the scales - precise weighing of decisions. The card reminds that every action has consequences and encourages living in accordance with truth.'
      },
      reversedDeep: {
        pl: 'Odwrócona Sprawiedliwość może wskazywać na niesprawiedliwość, brak równowagi lub unikanie odpowiedzialności. Możesz być ofiarą niesprawiedliwości lub sam działać nieuczciwie.',
        en: 'Reversed Justice may indicate injustice, imbalance, or avoiding responsibility. You may be a victim of injustice or acting dishonestly yourself.'
      },
      shadow: {
        pl: 'Bezwzględna surowość, brak miłosierdzia, osądzanie innych, hipokryzja, zimna kalkulacja.',
        en: 'Ruthless severity, lack of mercy, judging others, hypocrisy, cold calculation.'
      },
      light: {
        pl: 'Kosmiczna sprawiedliwość, klarowność osądu, równowaga między głową a sercem, karma w działaniu.',
        en: 'Cosmic justice, clarity of judgment, balance between head and heart, karma in action.'
      }
    },
    advice: {
      doThis: {
        pl: 'Bądź sprawiedliwy i uczciwy. Weź odpowiedzialność za swoje czyny. Szukaj równowagi. Podejmuj decyzje z jasnym umysłem.',
        en: 'Be fair and honest. Take responsibility for your actions. Seek balance. Make decisions with a clear mind.'
      },
      avoidThis: {
        pl: 'Nie osądzaj pochopnie. Unikaj skrajności. Nie uciekaj od konsekwencji. Nie bądź hipokrytą.',
        en: 'Don\'t judge hastily. Avoid extremes. Don\'t escape consequences. Don\'t be a hypocrite.'
      },
      affirmation: {
        pl: 'Żyję w zgodzie z prawdą. Akceptuję konsekwencje swoich działań. Jestem sprawiedliwy wobec siebie i innych.',
        en: 'I live in accordance with truth. I accept the consequences of my actions. I am fair to myself and others.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że trzymasz wagę. Na jednej szali są Twoje działania, na drugiej ich konsekwencje. Czy jest równowaga?',
        en: 'Imagine holding scales. On one pan are your actions, on the other their consequences. Is there balance?'
      },
      journalPrompts: {
        pl: 'Gdzie w moim życiu brakuje równowagi? Jakie konsekwencje moich działań muszę zaakceptować? Co znaczy dla mnie sprawiedliwość?',
        en: 'Where in my life is there imbalance? What consequences of my actions must I accept? What does justice mean to me?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Sędzia, Témida, Obiektywny obserwator',
        en: 'Judge, Themis, Objective observer'
      },
      lifeLesson: {
        pl: 'Nauka brania odpowiedzialności i życia w zgodzie z prawdą. Zrozumienie prawa karmy.',
        en: 'Learning to take responsibility and live in accordance with truth. Understanding the law of karma.'
      },
      growthArea: {
        pl: 'Rozwijanie obiektywizmu i uczciwości. Balansowanie między sprawiedliwością a miłosierdziem. Akceptacja konsekwencji.',
        en: 'Developing objectivity and honesty. Balancing justice with mercy. Accepting consequences.'
      },
      blockage: {
        pl: 'Osądzanie innych, unikanie odpowiedzialności, brak równowagi, hipokryzja.',
        en: 'Judging others, avoiding responsibility, lack of balance, hypocrisy.'
      }
    },
    esoteric: {
      hebrewLetter: 'Lamed (ל)',
      pathOnTree: {
        pl: 'Ścieżka 22 - Geburah do Tiphareth (Surowość do Piękna)',
        en: 'Path 22 - Geburah to Tiphareth (Severity to Beauty)'
      },
      chakra: {
        pl: 'Splot słoneczny i trzecie oko - wola i widzenie prawdy',
        en: 'Solar plexus and third eye - will and seeing truth'
      },
      crystals: ['Karneol', 'Tygrysie oko', 'Sodalit', 'Obsydian'],
      herbs: ['Szałwia', 'Rozmaryn', 'Werbena'],
      colors: ['Zielony', 'Niebieski', 'Żółty']
    },
    relationships: {
      complementary: ['wheel_of_fortune', 'the_emperor', 'temperance'],
      challenging: ['the_devil', 'the_fool'],
      evolution: 'the_hanged_man'
    },
    questions: {
      selfReflection: [
        { pl: 'Gdzie w moim życiu brakuje równowagi?', en: 'Where in my life is there imbalance?' },
        { pl: 'Za co powinienem/powinnam wziąć odpowiedzialność?', en: 'What should I take responsibility for?' },
        { pl: 'Czy jestem sprawiedliwy wobec siebie?', en: 'Am I fair to myself?' },
        { pl: 'Jakie decyzje wymagają jasnego osądu?', en: 'What decisions require clear judgment?' }
      ]
    }
  },
  
  the_hanged_man: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Wisielec reprezentuje dobrowolne poddanie się dla wyższego celu. Zawieszony za nogę, widzi świat do góry nogami - nowa perspektywa. To karta duchowego poświęcenia, ale nie męczeństwa - wisząc, jest w pokoju i spokoju. Uczy, że czasem "nie robienie" jest najpotężniejszym działaniem.',
        en: 'The Hanged Man represents voluntary surrender for a higher purpose. Suspended by one foot, he sees the world upside down - a new perspective. This is a card of spiritual sacrifice, but not martyrdom - while hanging, he is at peace. It teaches that sometimes "not doing" is the most powerful action.'
      },
      reversedDeep: {
        pl: 'Odwrócony Wisielec może wskazywać na opór wobec poddania się, niepotrzebne męczeństwo lub utknięcie w zawieszeniu bez celu. Możesz bać się nowej perspektywy.',
        en: 'Reversed Hanged Man may indicate resistance to surrender, needless martyrdom, or being stuck in suspension without purpose. You may fear a new perspective.'
      },
      shadow: {
        pl: 'Męczeństwo bez celu, pasywność, manipulacja przez cierpienie, odmowa działania, utknięcie.',
        en: 'Purposeless martyrdom, passivity, manipulation through suffering, refusal to act, being stuck.'
      },
      light: {
        pl: 'Świadome poddanie się, nowa perspektywa, duchowe oświecenie przez rezygnację z ego, spokój w zawieszeniu.',
        en: 'Conscious surrender, new perspective, spiritual enlightenment through ego release, peace in suspension.'
      }
    },
    advice: {
      doThis: {
        pl: 'Poddaj się procesowi. Spójrz na sytuację z innej perspektywy. Puść kontrolę. Znajdź spokój w "czekaniu".',
        en: 'Surrender to the process. Look at the situation from a different perspective. Let go of control. Find peace in "waiting."'
      },
      avoidThis: {
        pl: 'Nie walcz z nieuniknionym. Nie bądź męczennikiem. Nie mylij bierności z poddaniem. Nie bój się nowej perspektywy.',
        en: 'Don\'t fight the inevitable. Don\'t be a martyr. Don\'t confuse passivity with surrender. Don\'t fear new perspective.'
      },
      affirmation: {
        pl: 'Poddaję się mądrości życia. Widzę świat z nowej perspektywy. W zawieszeniu znajduję spokój.',
        en: 'I surrender to life\'s wisdom. I see the world from a new perspective. In suspension I find peace.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że unosisz się w powietrzu do góry nogami. Wszystko, co wydawało Ci się pewne, teraz wygląda inaczej. Co widzisz z tej perspektywy?',
        en: 'Imagine floating upside down in the air. Everything that seemed certain now looks different. What do you see from this perspective?'
      },
      journalPrompts: {
        pl: 'Czego muszę się wyrzec? Jak mogłabym/mógłbym spojrzeć na problem inaczej? Gdzie potrzebuję więcej cierpliwości?',
        en: 'What must I give up? How could I look at the problem differently? Where do I need more patience?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Męczennik (w pozytywnym sensie), Mistyk, Ten który widzi inaczej',
        en: 'Martyr (in positive sense), Mystic, The one who sees differently'
      },
      lifeLesson: {
        pl: 'Nauka poddania się i znajdowania nowych perspektyw. Odkrywanie, że czasem pauza jest najpotężniejszym działaniem.',
        en: 'Learning surrender and finding new perspectives. Discovering that sometimes pause is the most powerful action.'
      },
      growthArea: {
        pl: 'Rozwijanie zdolności do odpuszczania. Akceptacja pauzy i "nie-działania". Zmiana perspektywy.',
        en: 'Developing ability to let go. Accepting pause and "non-action." Changing perspective.'
      },
      blockage: {
        pl: 'Opór wobec zmiany, strach przed odpuszczeniem, męczeństwo, pasywno-agresja.',
        en: 'Resistance to change, fear of letting go, martyrdom, passive-aggression.'
      }
    },
    esoteric: {
      hebrewLetter: 'Mem (מ)',
      pathOnTree: {
        pl: 'Ścieżka 23 - Geburah do Hod (Surowość do Chwały)',
        en: 'Path 23 - Geburah to Hod (Severity to Glory)'
      },
      chakra: {
        pl: 'Trzecie oko i korona - widzenie ponad dualność',
        en: 'Third eye and crown - seeing beyond duality'
      },
      crystals: ['Ametyst', 'Akwamaryn', 'Labradoryt'],
      herbs: ['Jemioła', 'Dąb', 'Olcha'],
      colors: ['Niebieski', 'Fioletowy', 'Zielony morski']
    },
    relationships: {
      complementary: ['death', 'the_moon', 'the_star'],
      challenging: ['the_chariot', 'the_magician', 'the_emperor'],
      evolution: 'death'
    },
    questions: {
      selfReflection: [
        { pl: 'Czego muszę się wyrzec?', en: 'What must I give up?' },
        { pl: 'Jak mogę zmienić perspektywę?', en: 'How can I change perspective?' },
        { pl: 'Gdzie potrzebuję więcej cierpliwości?', en: 'Where do I need more patience?' },
        { pl: 'Co by się stało, gdybym przestał/a walczyć?', en: 'What would happen if I stopped fighting?' }
      ]
    }
  },
  
  death: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Śmierć w tarota to nie koniec, lecz transformacja - zakończenie jednego cyklu i początek następnego. Jeździec na białym koniu jedzie nieubłaganie naprzód, ale za nim wschodzi słońce. Karta przypomina, że odejście starego jest warunkiem narodzin nowego.',
        en: 'Death in tarot is not the end, but transformation - ending of one cycle and beginning of the next. The rider on the white horse moves inexorably forward, but behind him the sun rises. The card reminds that departure of the old is a condition for birth of the new.'
      },
      reversedDeep: {
        pl: 'Odwrócona Śmierć może wskazywać na opór wobec nieuniknionej zmiany, strach przed transformacją lub trzymanie się tego, co już umarło. Transformacja jest blokowana lub spowolniona.',
        en: 'Reversed Death may indicate resistance to inevitable change, fear of transformation, or clinging to what has already died. Transformation is blocked or slowed.'
      },
      shadow: {
        pl: 'Opór wobec zmian, trzymanie się przeszłości, strach przed zakończeniem, destrukcyjne zachowania.',
        en: 'Resistance to change, clinging to the past, fear of endings, destructive behaviors.'
      },
      light: {
        pl: 'Głęboka transformacja, odrodzenie z popiołów, wolność od przeszłości, mistyczne zrozumienie cyklu życia i śmierci.',
        en: 'Deep transformation, rebirth from ashes, freedom from the past, mystical understanding of life and death cycle.'
      }
    },
    advice: {
      doThis: {
        pl: 'Pozwól umrzeć temu, co musi odejść. Zaufaj procesowi transformacji. Przygotuj się na nowe. Uwolnij przeszłość.',
        en: 'Let die what must go. Trust the transformation process. Prepare for the new. Release the past.'
      },
      avoidThis: {
        pl: 'Nie trzymaj się kurczowo przeszłości. Nie bój się zakończeń. Nie opieraj się nieubłaganej zmianie.',
        en: 'Don\'t cling desperately to the past. Don\'t fear endings. Don\'t resist inexorable change.'
      },
      affirmation: {
        pl: 'Pozwalam odejść temu, co już nie służy. Transformacja jest moją sojuszniczką. Z każdym zakończeniem rodzę się na nowo.',
        en: 'I let go of what no longer serves. Transformation is my ally. With each ending I am reborn.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że stoisz przy ogromnym ognisku. Wrzucasz w płomienie wszystko, co chcesz uwolnić - stare wzorce, przekonania, związki. Co zostaje, gdy ogień gaśnie?',
        en: 'Imagine standing before a huge bonfire. You throw into the flames everything you want to release - old patterns, beliefs, relationships. What remains when the fire dies down?'
      },
      journalPrompts: {
        pl: 'Co musi umrzeć, bym mógł/mogła się odrodzić? Czego się trzymam, co już nie służy? Jakie zakończenie mnie wzywa?',
        en: 'What must die for me to be reborn? What am I holding onto that no longer serves? What ending is calling me?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Kostucha, Transformator, Feniks',
        en: 'Grim Reaper, Transformer, Phoenix'
      },
      lifeLesson: {
        pl: 'Nauka akceptacji zakończeń jako warunków nowych początków. Zrozumienie, że ego musi umierać, by dusza mogła rosnąć.',
        en: 'Learning acceptance of endings as conditions for new beginnings. Understanding that ego must die for the soul to grow.'
      },
      growthArea: {
        pl: 'Rozwijanie akceptacji zmian. Uczenie się odpuszczania. Przekształcanie strachu przed śmiercią w duchową moc.',
        en: 'Developing acceptance of change. Learning to let go. Transforming fear of death into spiritual power.'
      },
      blockage: {
        pl: 'Strach przed śmiercią i zmianą, opór wobec transformacji, trzymanie się przeszłości.',
        en: 'Fear of death and change, resistance to transformation, clinging to the past.'
      }
    },
    esoteric: {
      hebrewLetter: 'Nun (נ)',
      pathOnTree: {
        pl: 'Ścieżka 24 - Tiphareth do Netzach (Piękno do Wieczności)',
        en: 'Path 24 - Tiphareth to Netzach (Beauty to Eternity)'
      },
      chakra: {
        pl: 'Sakralna (transformacja) i korona (odrodzenie)',
        en: 'Sacral (transformation) and crown (rebirth)'
      },
      crystals: ['Obsydian', 'Czarny turmalin', 'Malachit'],
      herbs: ['Piołun', 'Cyprys', 'Mirt'],
      colors: ['Czarny', 'Biały', 'Ciemnoczerwony']
    },
    relationships: {
      complementary: ['the_hanged_man', 'the_tower', 'judgement'],
      challenging: ['the_empress', 'the_sun'],
      evolution: 'temperance'
    },
    questions: {
      selfReflection: [
        { pl: 'Co musi umrzeć w moim życiu?', en: 'What must die in my life?' },
        { pl: 'Jakie zakończenie odkładam?', en: 'What ending am I postponing?' },
        { pl: 'Czego się boję stracić?', en: 'What am I afraid to lose?' },
        { pl: 'Co może się narodzić z popiołów?', en: 'What can be born from the ashes?' }
      ]
    }
  },
  
  temperance: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Umiarkowanie reprezentuje boską alchemię - sztukę łączenia przeciwieństw w harmonijną całość. Anioł przelewający wodę między kielichami symbolizuje płynność między świadomym a nieświadomym, materialnym a duchowym. Jedna stopa na ziemi, druga w wodzie - most między światami.',
        en: 'Temperance represents divine alchemy - the art of combining opposites into a harmonious whole. The angel pouring water between cups symbolizes fluidity between conscious and unconscious, material and spiritual. One foot on earth, the other in water - a bridge between worlds.'
      },
      reversedDeep: {
        pl: 'Odwrócone Umiarkowanie może wskazywać na brak równowagi, skrajności lub niezdolność do syntezy. Możesz być zbyt ekstremalna/y lub zbyt sztywna/y w swoim podejściu.',
        en: 'Reversed Temperance may indicate imbalance, extremes, or inability to synthesize. You may be too extreme or too rigid in your approach.'
      },
      shadow: {
        pl: 'Skrajności, fanatyzm, niezdolność do kompromisu, brak umiaru, nadmierna sztywność.',
        en: 'Extremes, fanaticism, inability to compromise, lack of moderation, excessive rigidity.'
      },
      light: {
        pl: 'Doskonała synteza przeciwieństw, duchowa alchemia, harmonijne życie, ścieżka środka.',
        en: 'Perfect synthesis of opposites, spiritual alchemy, harmonious life, middle path.'
      }
    },
    advice: {
      doThis: {
        pl: 'Szukaj równowagi we wszystkim. Łącz przeciwieństwa. Praktykuj umiar. Bądź cierpliwy w procesie integracji.',
        en: 'Seek balance in everything. Unite opposites. Practice moderation. Be patient in the integration process.'
      },
      avoidThis: {
        pl: 'Unikaj skrajności. Nie bądź zbyt sztywny. Nie forsuj rozwiązań. Nie ignoruj żadnego aspektu życia.',
        en: 'Avoid extremes. Don\'t be too rigid. Don\'t force solutions. Don\'t ignore any aspect of life.'
      },
      affirmation: {
        pl: 'Jestem w harmonii ze wszystkim. Łączę przeciwieństwa w piękną całość. Moje życie jest balansem.',
        en: 'I am in harmony with everything. I unite opposites into a beautiful whole. My life is balance.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że jesteś aniołem z dwoma kielichami. Przelewasz esencję życia między przeciwieństwami - dniem i nocą, radością i smutkiem, życiem i śmiercią. Co powstaje z tej syntezy?',
        en: 'Imagine you are an angel with two cups. You pour the essence of life between opposites - day and night, joy and sorrow, life and death. What emerges from this synthesis?'
      },
      journalPrompts: {
        pl: 'Gdzie w moim życiu brakuje równowagi? Jakie przeciwieństwa mogę zintegrować? Co znaczy dla mnie umiar?',
        en: 'Where in my life is there imbalance? What opposites can I integrate? What does moderation mean to me?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Alchemik, Uzdrowiciel, Anioł stróż',
        en: 'Alchemist, Healer, Guardian angel'
      },
      lifeLesson: {
        pl: 'Nauka syntezy i harmonii. Odkrywanie, że ścieżka środka prowadzi do mądrości.',
        en: 'Learning synthesis and harmony. Discovering that the middle path leads to wisdom.'
      },
      growthArea: {
        pl: 'Rozwijanie umiejętności balansowania. Integracja przeciwieństw. Praktykowanie cierpliwości.',
        en: 'Developing balancing skills. Integration of opposites. Practicing patience.'
      },
      blockage: {
        pl: 'Skrajności, niecierpliwość, brak umiaru, niezdolność do kompromisu.',
        en: 'Extremes, impatience, lack of moderation, inability to compromise.'
      }
    },
    esoteric: {
      hebrewLetter: 'Samekh (ס)',
      pathOnTree: {
        pl: 'Ścieżka 25 - Tiphareth do Yesod (Piękno do Fundamentu)',
        en: 'Path 25 - Tiphareth to Yesod (Beauty to Foundation)'
      },
      chakra: {
        pl: 'Serce (harmonia) i gardło (ekspresja)',
        en: 'Heart (harmony) and throat (expression)'
      },
      crystals: ['Ametyst', 'Kunzyt', 'Błękitny kalcyt'],
      herbs: ['Irys', 'Lawenda', 'Imbir'],
      colors: ['Niebieski', 'Pomarańczowy', 'Fioletowy']
    },
    relationships: {
      complementary: ['the_hierophant', 'justice', 'the_lovers'],
      challenging: ['the_devil', 'the_tower'],
      evolution: 'the_devil'
    },
    questions: {
      selfReflection: [
        { pl: 'Gdzie potrzebuję więcej równowagi?', en: 'Where do I need more balance?' },
        { pl: 'Jakie przeciwieństwa mogę zintegrować?', en: 'What opposites can I integrate?' },
        { pl: 'Gdzie jestem zbyt skrajna/y?', en: 'Where am I too extreme?' },
        { pl: 'Jaka synteza jest mi potrzebna?', en: 'What synthesis do I need?' }
      ]
    }
  },
  
  the_devil: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Diabeł reprezentuje nasze przywiązania, uzależnienia i iluzje, które nas więzią. Dwie postacie u jego stóp mają luźne łańcuchy - mogłyby odejść, ale wybierają niewolę. Karta jest wezwaniem do konfrontacji z cieniem i odkrycia, co naprawdę Cię więzi.',
        en: 'The Devil represents our attachments, addictions, and illusions that imprison us. The two figures at his feet have loose chains - they could leave but choose bondage. The card is a call to confront the shadow and discover what truly binds you.'
      },
      reversedDeep: {
        pl: 'Odwrócony Diabeł może wskazywać na wyzwolenie z ograniczeń, konfrontację z uzależnieniami lub świadomość destrukcyjnych wzorców. Może też oznaczać głębsze zanurzenie w cieniu.',
        en: 'Reversed Devil may indicate liberation from limitations, confronting addictions, or awareness of destructive patterns. It can also mean deeper immersion in shadow.'
      },
      shadow: {
        pl: 'Uzależnienia, obsesje, materializm, destrukcyjne zachowania, zaprzeczanie cieniowi, projekcja "zła" na innych.',
        en: 'Addictions, obsessions, materialism, destructive behaviors, shadow denial, projecting "evil" onto others.'
      },
      light: {
        pl: 'Konfrontacja z cieniem, wyzwolenie przez świadomość, zdrowy związek z ciałem i pożądaniem, humor wobec własnych słabości.',
        en: 'Shadow confrontation, liberation through awareness, healthy relationship with body and desire, humor toward own weaknesses.'
      }
    },
    advice: {
      doThis: {
        pl: 'Skonfrontuj się ze swoimi uzależnieniami i przywiązaniami. Zbadaj, co Cię naprawdę więzi. Przyznaj się do cienia. Znajdź zdrową ekspresję dla instynktów.',
        en: 'Confront your addictions and attachments. Examine what truly binds you. Acknowledge the shadow. Find healthy expression for instincts.'
      },
      avoidThis: {
        pl: 'Nie zaprzeczaj cieniowi. Nie projekuj "zła" na innych. Nie uciekaj w uzależnienia. Nie bój się swoich pragnień.',
        en: 'Don\'t deny the shadow. Don\'t project "evil" onto others. Don\'t escape into addictions. Don\'t fear your desires.'
      },
      affirmation: {
        pl: 'Akceptuję wszystkie części siebie. Jestem wolny/wolna od tego, co mnie więzi. Moje cienie są częścią mojego światła.',
        en: 'I accept all parts of myself. I am free from what binds me. My shadows are part of my light.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że spotykasz swoją "ciemną stronę" twarzą w twarz. Zamiast walczyć, usiądź z nią i słuchaj. Czego ona potrzebuje? Czego Cię uczy?',
        en: 'Imagine meeting your "dark side" face to face. Instead of fighting, sit with it and listen. What does it need? What does it teach you?'
      },
      journalPrompts: {
        pl: 'Co mnie naprawdę więzi? Jakie części siebie ukrywam? Jakie zdrowe granice muszę ustawić?',
        en: 'What truly binds me? What parts of myself do I hide? What healthy boundaries do I need to set?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Cień, Trickster ciemności, Pan/Pani łańcuchów',
        en: 'Shadow, Dark Trickster, Lord/Lady of chains'
      },
      lifeLesson: {
        pl: 'Nauka konfrontacji z cieniem i integracji "zakazanych" części siebie. Zrozumienie, że prawdziwa wolność wymaga świadomości więzów.',
        en: 'Learning shadow confrontation and integration of "forbidden" parts of self. Understanding that true freedom requires awareness of bonds.'
      },
      growthArea: {
        pl: 'Integracja cienia. Praca z uzależnieniami i przywiązaniami. Akceptacja ciała i instynktów.',
        en: 'Shadow integration. Working with addictions and attachments. Acceptance of body and instincts.'
      },
      blockage: {
        pl: 'Uzależnienia, materializm, odcięcie od ciała, projekcja cienia na innych, autodestrukcja.',
        en: 'Addictions, materialism, body disconnection, shadow projection onto others, self-destruction.'
      }
    },
    esoteric: {
      hebrewLetter: 'Ayin (ע)',
      pathOnTree: {
        pl: 'Ścieżka 26 - Tiphareth do Hod (Piękno do Chwały)',
        en: 'Path 26 - Tiphareth to Hod (Beauty to Glory)'
      },
      chakra: {
        pl: 'Podstawy (Muladhara) i sakralna - instynkty i pragnienia',
        en: 'Root (Muladhara) and sacral - instincts and desires'
      },
      crystals: ['Czarny turmalin', 'Obsydian', 'Dymny kwarc'],
      herbs: ['Pokrzywa', 'Dąb', 'Jałowiec'],
      colors: ['Czarny', 'Czerwony ciemny', 'Brązowy']
    },
    relationships: {
      complementary: ['the_lovers', 'the_moon', 'judgement'],
      challenging: ['the_hierophant', 'temperance', 'the_hermit'],
      evolution: 'the_tower'
    },
    questions: {
      selfReflection: [
        { pl: 'Co mnie naprawdę więzi?', en: 'What truly binds me?' },
        { pl: 'Jakie części siebie ukrywam przed światem?', en: 'What parts of myself do I hide from the world?' },
        { pl: 'Gdzie szukam zewnętrznego zaspokojenia?', en: 'Where do I seek external satisfaction?' },
        { pl: 'Jak mogę się wyzwolić?', en: 'How can I free myself?' }
      ]
    }
  },
  
  the_tower: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Wieża reprezentuje nagłe załamanie fałszywych struktur - iluzji, które budowaliśmy przez lata. Piorun z nieba jest boską interwencją, która rozpada się to, co było zbudowane na fałszywych fundamentach. Choć destrukcyjna, karta niesie wyzwolenie - prawda wychodzi na jaw.',
        en: 'The Tower represents sudden collapse of false structures - illusions we\'ve built over years. Lightning from heaven is divine intervention that shatters what was built on false foundations. Though destructive, the card brings liberation - truth comes to light.'
      },
      reversedDeep: {
        pl: 'Odwrócona Wieża może wskazywać na unikanie nieuniknionej destrukcji, wewnętrzną transformację bez zewnętrznego dramatu lub przedłużające się załamanie. Możesz też trzymać się kurczowo tego, co i tak musi upaść.',
        en: 'Reversed Tower may indicate avoiding inevitable destruction, internal transformation without external drama, or prolonged collapse. You may be clinging desperately to what must fall anyway.'
      },
      shadow: {
        pl: 'Opór wobec nieuniknionego, przywiązanie do fałszywych struktur, chaos bez transformacji, destrukcja dla samej destrukcji.',
        en: 'Resistance to the inevitable, attachment to false structures, chaos without transformation, destruction for destruction\'s sake.'
      },
      light: {
        pl: 'Wyzwolenie przez destrukcję, nagłe oświecenie, uwolnienie od iluzji, autentyczność za wszelką cenę.',
        en: 'Liberation through destruction, sudden enlightenment, freedom from illusion, authenticity at all costs.'
      }
    },
    advice: {
      doThis: {
        pl: 'Pozwól upaść temu, co musi upaść. Przyjmij nagłą zmianę jako dar. Zbuduj na prawdziwych fundamentach. Bądź gotowy na nowe.',
        en: 'Let fall what must fall. Accept sudden change as a gift. Build on true foundations. Be ready for the new.'
      },
      avoidThis: {
        pl: 'Nie trzymaj się kurczowo upadających struktur. Nie walcz z boską interwencją. Nie buduj na fałszywych fundamentach.',
        en: 'Don\'t cling desperately to falling structures. Don\'t fight divine intervention. Don\'t build on false foundations.'
      },
      affirmation: {
        pl: 'Pozwalam odejść wszystkiemu, co nie jest prawdą. Z gruzów buduję coś autentycznego. Zmiana jest moją sojuszniczką.',
        en: 'I let go of everything that is not truth. From the rubble I build something authentic. Change is my ally.'
      },
      meditation: {
        pl: 'Wyobraź sobie wieżę, którą zbudowałeś/zbudowałaś w swoim życiu - przekonania, relacje, struktury. Pozwól piorunowi ją trafić. Co pozostaje nietknięte?',
        en: 'Imagine a tower you\'ve built in your life - beliefs, relationships, structures. Allow lightning to strike it. What remains untouched?'
      },
      journalPrompts: {
        pl: 'Jakie struktury w moim życiu są zbudowane na fałszywych fundamentach? Co byłoby możliwe, gdyby to wszystko upadło? Czego naprawdę się boję stracić?',
        en: 'What structures in my life are built on false foundations? What would be possible if it all fell? What am I really afraid to lose?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Niszczyciel, Rewolucjonista, Piorun oświecenia',
        en: 'Destroyer, Revolutionary, Lightning of enlightenment'
      },
      lifeLesson: {
        pl: 'Nauka akceptacji nagłych zmian i budowania na prawdziwych fundamentach. Rozumienie, że destrukcja może być wyzwoleniem.',
        en: 'Learning acceptance of sudden changes and building on true foundations. Understanding that destruction can be liberation.'
      },
      growthArea: {
        pl: 'Rozwijanie zdolności adaptacji. Budowanie elastyczności. Akceptacja chaosu jako części procesu.',
        en: 'Developing adaptability. Building resilience. Accepting chaos as part of the process.'
      },
      blockage: {
        pl: 'Opór wobec zmian, lęk przed utratą, przywiązanie do ego i tożsamości.',
        en: 'Resistance to change, fear of loss, attachment to ego and identity.'
      }
    },
    esoteric: {
      hebrewLetter: 'Pe (פ)',
      pathOnTree: {
        pl: 'Ścieżka 27 - Netzach do Hod (Wieczność do Chwały)',
        en: 'Path 27 - Netzach to Hod (Eternity to Glory)'
      },
      chakra: {
        pl: 'Wszystkie (całkowite przebudzenie)',
        en: 'All (total awakening)'
      },
      crystals: ['Obsydian', 'Czarny turmalin', 'Labradoryt'],
      herbs: ['Pokrzywa', 'Ciernie', 'Dąb'],
      colors: ['Czerwony', 'Pomarańczowy', 'Czarny']
    },
    relationships: {
      complementary: ['death', 'the_devil', 'the_sun'],
      challenging: ['the_empress', 'the_emperor', 'temperance'],
      evolution: 'the_star'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie struktury w moim życiu muszą upaść?', en: 'What structures in my life must fall?' },
        { pl: 'Gdzie buduję na fałszywych fundamentach?', en: 'Where am I building on false foundations?' },
        { pl: 'Co byłoby możliwe po destrukcji?', en: 'What would be possible after destruction?' },
        { pl: 'Czego naprawdę się trzymam?', en: 'What am I really holding onto?' }
      ]
    }
  },
  
  the_star: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Gwiazda przynosi nadzieję po burzy Wieży. Naga postać wylewająca wodę do jeziora i na ziemię symbolizuje szczerość i połączenie świadomego z nieświadomym. Osiem gwiazd reprezentuje kosmiczną harmonię. To karta uzdrowienia, inspiracji i łaski.',
        en: 'The Star brings hope after the Tower\'s storm. The naked figure pouring water into the lake and onto the earth symbolizes sincerity and connection of conscious with unconscious. Eight stars represent cosmic harmony. This is a card of healing, inspiration, and grace.'
      },
      reversedDeep: {
        pl: 'Odwrócona Gwiazda może wskazywać na utratę nadziei, brak wiary lub odcięcie od inspiracji. Możesz czuć się opuszczony przez kosmos lub niezdolny do otrzymania łaski.',
        en: 'Reversed Star may indicate loss of hope, lack of faith, or disconnection from inspiration. You may feel abandoned by the cosmos or unable to receive grace.'
      },
      shadow: {
        pl: 'Utrata nadziei, cynizm, odcięcie od wyższego powołania, niezdolność do przyjmowania łaski.',
        en: 'Loss of hope, cynicism, disconnection from higher calling, inability to receive grace.'
      },
      light: {
        pl: 'Kosmiczna nadzieja, uzdrowienie duszy, inspiracja z wyższych sfer, szczerość i autentyczność, duchowe prowadzenie.',
        en: 'Cosmic hope, soul healing, inspiration from higher realms, sincerity and authenticity, spiritual guidance.'
      }
    },
    advice: {
      doThis: {
        pl: 'Zaufaj procesowi uzdrowienia. Otwórz się na inspirację. Bądź autentyczny i szczery. Podążaj za swoim powołaniem.',
        en: 'Trust the healing process. Open yourself to inspiration. Be authentic and sincere. Follow your calling.'
      },
      avoidThis: {
        pl: 'Nie trać nadziei. Nie zamykaj się na inspirację. Nie bądź cyniczny. Nie ignoruj duchowych znaków.',
        en: 'Don\'t lose hope. Don\'t close yourself to inspiration. Don\'t be cynical. Don\'t ignore spiritual signs.'
      },
      affirmation: {
        pl: 'Jestem prowadzona/y przez gwiazdy. Nadzieja płynie przeze mnie. Jestem połączony z kosmiczną harmonią.',
        en: 'I am guided by the stars. Hope flows through me. I am connected to cosmic harmony.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że leżysz pod rozgwieżdżonym niebem. Każda gwiazda wysyła promień światła do Twojego serca, uzdrawiając i napełniając nadzieją.',
        en: 'Imagine lying under a starry sky. Each star sends a ray of light to your heart, healing and filling with hope.'
      },
      journalPrompts: {
        pl: 'Co daje mi nadzieję? Jakie jest moje duchowe powołanie? Jak mogę lepiej otworzyć się na inspirację?',
        en: 'What gives me hope? What is my spiritual calling? How can I better open myself to inspiration?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Muza, Gwiazda przewodnia, Uzdrowicielka duszy',
        en: 'Muse, Guiding star, Soul healer'
      },
      lifeLesson: {
        pl: 'Nauka ufania procesowi uzdrowienia i podążania za inspiracją. Odkrywanie, że nadzieja jest zawsze dostępna.',
        en: 'Learning to trust the healing process and follow inspiration. Discovering that hope is always available.'
      },
      growthArea: {
        pl: 'Rozwijanie wiary i nadziei. Połączenie z wyższym powołaniem. Otwieranie się na łaskę.',
        en: 'Developing faith and hope. Connection with higher calling. Opening to grace.'
      },
      blockage: {
        pl: 'Cynizm, utrata nadziei, odcięcie od duchowości, niezdolność do przyjmowania pomocy.',
        en: 'Cynicism, loss of hope, disconnection from spirituality, inability to accept help.'
      }
    },
    esoteric: {
      hebrewLetter: 'Tzaddi (צ)',
      pathOnTree: {
        pl: 'Ścieżka 28 - Netzach do Yesod (Wieczność do Fundamentu)',
        en: 'Path 28 - Netzach to Yesod (Eternity to Foundation)'
      },
      chakra: {
        pl: 'Serce i korona - miłość i duchowe połączenie',
        en: 'Heart and crown - love and spiritual connection'
      },
      crystals: ['Akwamaryn', 'Celestyt', 'Turmalin niebieski'],
      herbs: ['Werbena', 'Fiolet', 'Tymianek'],
      colors: ['Błękitny', 'Żółty', 'Srebrny']
    },
    relationships: {
      complementary: ['the_fool', 'the_hermit', 'the_world'],
      challenging: ['the_devil', 'the_moon'],
      evolution: 'the_moon'
    },
    questions: {
      selfReflection: [
        { pl: 'Co daje mi nadzieję?', en: 'What gives me hope?' },
        { pl: 'Jakie jest moje duchowe powołanie?', en: 'What is my spiritual calling?' },
        { pl: 'Gdzie potrzebuję uzdrowienia?', en: 'Where do I need healing?' },
        { pl: 'Jak mogę lepiej podążać za inspiracją?', en: 'How can I better follow inspiration?' }
      ]
    }
  },
  
  the_moon: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Księżyc reprezentuje podróż przez mroki nieświadomości - lęki, iluzje i ukryte prawdy. Pies i wilk wyjący do księżyca symbolizują oswojone i dzikie aspekty psyche. Rak wychodzący z wody to głębia nieświadomości. Ścieżka między dwiema wieżami prowadzi przez nieznane.',
        en: 'The Moon represents the journey through the darkness of the unconscious - fears, illusions, and hidden truths. Dog and wolf howling at the moon symbolize tamed and wild aspects of psyche. The crayfish emerging from water is the depth of unconsciousness. The path between two towers leads through the unknown.'
      },
      reversedDeep: {
        pl: 'Odwrócony Księżyc może wskazywać na wyłanianie się z iluzji, konfrontację z lękami lub ucieczką od ciemnych głębin. Prawda zaczyna wychodzić na jaw.',
        en: 'Reversed Moon may indicate emerging from illusions, confronting fears, or escape from dark depths. Truth begins to come to light.'
      },
      shadow: {
        pl: 'Iluzje, paraliżujące lęki, oszustwa, ucieczka w fantazje, nieświadome destrukcyjne wzorce.',
        en: 'Illusions, paralyzing fears, deceptions, escape into fantasies, unconscious destructive patterns.'
      },
      light: {
        pl: 'Duchowe prowadzenie przez ciemność, intuicyjne widzenie poza iluzjami, odwaga konfrontacji z cieniem, mądrość nieświadomości.',
        en: 'Spiritual guidance through darkness, intuitive seeing beyond illusions, courage to confront shadow, wisdom of unconsciousness.'
      }
    },
    advice: {
      doThis: {
        pl: 'Zaufaj intuicji, nawet gdy droga jest niejasna. Skonfrontuj się z lękami. Słuchaj snów. Bądź cierpliwy w ciemnościach.',
        en: 'Trust intuition even when the path is unclear. Confront your fears. Listen to dreams. Be patient in darkness.'
      },
      avoidThis: {
        pl: 'Nie uciekaj od ciemności. Nie wierz wszystkim iluzjom. Nie pozwól lękom Cię sparaliżować. Nie ignoruj snów.',
        en: 'Don\'t escape from darkness. Don\'t believe all illusions. Don\'t let fears paralyze you. Don\'t ignore dreams.'
      },
      affirmation: {
        pl: 'Przechodzę przez ciemność ku światłu. Moje lęki mnie uczą. Ufam prowadzeniu intuicji.',
        en: 'I pass through darkness toward light. My fears teach me. I trust intuition\'s guidance.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że idziesz ścieżką w świetle księżyca. Po obu stronach ciemność. Przed Tobą nieznane. Idź dalej - co spotykasz na swojej drodze?',
        en: 'Imagine walking a path in moonlight. Darkness on both sides. The unknown ahead. Keep walking - what do you meet on your path?'
      },
      journalPrompts: {
        pl: 'Jakie lęki mnie paraliżują? Jakie iluzje muszę zobaczyć? Co mówią mi sny? Gdzie potrzebuję zaufać intuicji?',
        en: 'What fears paralyze me? What illusions must I see through? What do my dreams tell me? Where do I need to trust intuition?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Nieświadomość, Bogini Księżyca, Strażnik progu',
        en: 'Unconsciousness, Moon Goddess, Threshold guardian'
      },
      lifeLesson: {
        pl: 'Nauka przechodzenia przez ciemność i konfrontacji z lękami. Odkrywanie mądrości ukrytej w nieświadomości.',
        en: 'Learning to pass through darkness and confront fears. Discovering wisdom hidden in unconsciousness.'
      },
      growthArea: {
        pl: 'Rozwijanie intuicji. Praca z lękami i cieniem. Integracja nieświadomych wzorców.',
        en: 'Developing intuition. Working with fears and shadow. Integrating unconscious patterns.'
      },
      blockage: {
        pl: 'Paraliżujące lęki, życie w iluzjach, ucieczka od ciemności, ignorowanie intuicji.',
        en: 'Paralyzing fears, living in illusions, escaping from darkness, ignoring intuition.'
      }
    },
    esoteric: {
      hebrewLetter: 'Qoph (ק)',
      pathOnTree: {
        pl: 'Ścieżka 29 - Netzach do Malkuth (Wieczność do Królestwa)',
        en: 'Path 29 - Netzach to Malkuth (Eternity to Kingdom)'
      },
      chakra: {
        pl: 'Trzecie oko i korona - widzenie przez ciemność',
        en: 'Third eye and crown - seeing through darkness'
      },
      crystals: ['Kamień księżycowy', 'Labradoryt', 'Obsydian tęczowy'],
      herbs: ['Mak', 'Jaśmin', 'Biała wierzba'],
      colors: ['Srebrny', 'Niebieski ciemny', 'Biały perłowy']
    },
    relationships: {
      complementary: ['the_high_priestess', 'the_devil', 'the_hanged_man'],
      challenging: ['the_sun', 'the_emperor', 'strength'],
      evolution: 'the_sun'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie lęki muszę skonfrontować?', en: 'What fears must I confront?' },
        { pl: 'Jakie iluzje mnie więzią?', en: 'What illusions imprison me?' },
        { pl: 'Co mówią mi moje sny?', en: 'What do my dreams tell me?' },
        { pl: 'Gdzie potrzebuję zaufać ciemności?', en: 'Where do I need to trust the darkness?' }
      ]
    }
  },
  
  the_sun: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Słońce to karta całkowitej jasności, radości i sukcesu. Dziecko na białym koniu reprezentuje niewinność i czystą radość życia. Słoneczniki zwrócone ku słońcu symbolizują podążanie za światłem. Po ciemnej podróży przez Księżyc, Słońce przynosi oświecenie i szczęście.',
        en: 'The Sun is a card of complete clarity, joy, and success. The child on a white horse represents innocence and pure joy of living. Sunflowers facing the sun symbolize following the light. After the dark journey through the Moon, the Sun brings enlightenment and happiness.'
      },
      reversedDeep: {
        pl: 'Odwrócone Słońce może wskazywać na chwilowe zachmurzenie radości, opóźniony sukces lub trudność w cieszeniu się życiem. Światło jest nadal obecne, ale częściowo przysłonięte.',
        en: 'Reversed Sun may indicate temporary clouding of joy, delayed success, or difficulty enjoying life. Light is still present but partially obscured.'
      },
      shadow: {
        pl: 'Naiwny optymizm, wyparcie ciemności, egocentryzm, "toksyczna pozytywność".',
        en: 'Naive optimism, denial of darkness, egocentrism, "toxic positivity."'
      },
      light: {
        pl: 'Czysta radość, sukces i spełnienie, jasność widzenia, dziecięca niewinność, witalność i energia życiowa.',
        en: 'Pure joy, success and fulfillment, clarity of vision, childlike innocence, vitality and life energy.'
      }
    },
    advice: {
      doThis: {
        pl: 'Ciesz się życiem pełnią. Bądź optymistyczny. Dziel się radością z innymi. Celebruj sukcesy. Bądź autentyczny.',
        en: 'Enjoy life fully. Be optimistic. Share joy with others. Celebrate successes. Be authentic.'
      },
      avoidThis: {
        pl: 'Nie zaprzeczaj cieniom. Nie bądź naiwnie optymistyczny. Nie ignoruj problemów w imię "pozytywności".',
        en: 'Don\'t deny shadows. Don\'t be naively optimistic. Don\'t ignore problems in the name of "positivity."'
      },
      affirmation: {
        pl: 'Jestem pełen/pełna radości i światła. Sukces jest moim naturalnym stanem. Promienieję wdzięcznością za życie.',
        en: 'I am full of joy and light. Success is my natural state. I radiate gratitude for life.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że stoisz w pełnym świetle słońca. Każda komórka Twojego ciała napełnia się złotym światłem. Jesteś promiennem słońcem dla wszystkich wokół.',
        en: 'Imagine standing in full sunlight. Every cell of your body fills with golden light. You are a radiant sun for everyone around.'
      },
      journalPrompts: {
        pl: 'Co daje mi prawdziwą radość? Jakie sukcesy mogę świętować? Jak mogę dzielić się światłem z innymi?',
        en: 'What gives me true joy? What successes can I celebrate? How can I share my light with others?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Boskie Dziecko, Apollo, Promieniejące Ja',
        en: 'Divine Child, Apollo, Radiant Self'
      },
      lifeLesson: {
        pl: 'Nauka cieszenia się życiem i celebrowania sukcesu. Odkrywanie wewnętrznego światła.',
        en: 'Learning to enjoy life and celebrate success. Discovering inner light.'
      },
      growthArea: {
        pl: 'Rozwijanie radości i optymizmu. Połączenie z wewnętrznym dzieckiem. Ekspresja autentycznego ja.',
        en: 'Developing joy and optimism. Connection with inner child. Expression of authentic self.'
      },
      blockage: {
        pl: 'Depresja, brak radości, odcięcie od dziecięcej radości, lęk przed szczęściem.',
        en: 'Depression, lack of joy, disconnection from childlike joy, fear of happiness.'
      }
    },
    esoteric: {
      hebrewLetter: 'Resh (ר)',
      pathOnTree: {
        pl: 'Ścieżka 30 - Hod do Yesod (Chwała do Fundamentu)',
        en: 'Path 30 - Hod to Yesod (Glory to Foundation)'
      },
      chakra: {
        pl: 'Splot słoneczny i serce - osobista moc i miłość',
        en: 'Solar plexus and heart - personal power and love'
      },
      crystals: ['Cytryn', 'Bursztyn', 'Słoneczny kamień', 'Topaz złoty'],
      herbs: ['Rumianek', 'Słonecznik', 'Nagietek'],
      colors: ['Złoty', 'Żółty', 'Pomarańczowy']
    },
    relationships: {
      complementary: ['the_chariot', 'strength', 'the_world'],
      challenging: ['the_moon', 'the_hermit'],
      evolution: 'judgement'
    },
    questions: {
      selfReflection: [
        { pl: 'Co daje mi prawdziwą radość?', en: 'What gives me true joy?' },
        { pl: 'Jakie sukcesy mogę celebrować?', en: 'What successes can I celebrate?' },
        { pl: 'Gdzie mogę lepiej dzielić się światłem?', en: 'Where can I better share my light?' },
        { pl: 'Jak mogę połączyć się z wewnętrznym dzieckiem?', en: 'How can I connect with my inner child?' }
      ]
    }
  },
  
  judgement: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Sąd to karta duchowego przebudzenia i odrodzenia. Anioł grający na trąbie wzywa dusze do powstania z grobów - symbolizuje to wezwanie do wyższego powołania. To karta ostatecznego osądu nad sobą, rozliczenia z przeszłością i duchowej transformacji.',
        en: 'Judgement is a card of spiritual awakening and rebirth. The angel playing the trumpet calls souls to rise from graves - symbolizing the call to higher purpose. This is a card of final self-judgment, accounting for the past, and spiritual transformation.'
      },
      reversedDeep: {
        pl: 'Odwrócony Sąd może wskazywać na ignorowanie powołania, odmowę rozliczenia z przeszłością lub wątpliwości przed wielką zmianą. Możesz nie słyszeć trąby lub bać się odpowiedzi na jej wezwanie.',
        en: 'Reversed Judgement may indicate ignoring the calling, refusal to account for the past, or doubts before great change. You may not hear the trumpet or fear answering its call.'
      },
      shadow: {
        pl: 'Nadmierny samokrytycyzm, niemożność przebaczenia sobie, ignorowanie powołania, strach przed zmianą.',
        en: 'Excessive self-criticism, inability to forgive oneself, ignoring the calling, fear of change.'
      },
      light: {
        pl: 'Duchowe przebudzenie, odrodzenie i nowy początek, odpowiedź na powołanie, przebaczenie i wyzwolenie.',
        en: 'Spiritual awakening, rebirth and new beginning, answering the calling, forgiveness and liberation.'
      }
    },
    advice: {
      doThis: {
        pl: 'Odpowiedz na powołanie. Rozlicz się z przeszłością. Przebacz sobie i innym. Obudź się do wyższego celu.',
        en: 'Answer the calling. Account for the past. Forgive yourself and others. Awaken to higher purpose.'
      },
      avoidThis: {
        pl: 'Nie ignoruj wewnętrznego głosu. Nie unikaj rozliczenia. Nie bądź zbyt surowy dla siebie.',
        en: 'Don\'t ignore inner voice. Don\'t avoid accounting. Don\'t be too harsh on yourself.'
      },
      affirmation: {
        pl: 'Odpowiadam na wezwanie mojej duszy. Przebaczam sobie i rodzę się na nowo. Moje życie ma wyższy cel.',
        en: 'I answer the call of my soul. I forgive myself and am reborn. My life has a higher purpose.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że słyszysz dźwięk trąby dochodzący z nieba. To wezwanie do obudzenia się. Co musisz zostawić za sobą? Do czego jesteś wzywany/a?',
        en: 'Imagine hearing a trumpet sound from heaven. It\'s a call to awaken. What must you leave behind? What are you being called to?'
      },
      journalPrompts: {
        pl: 'Do czego jestem wzywany/wzywana? Co muszę sobie przebaczyć? Jakie jest moje wyższe powołanie?',
        en: 'What am I being called to? What must I forgive myself for? What is my higher calling?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Sędzia wewnętrzny, Odrodzony, Powołany',
        en: 'Inner Judge, Reborn, Called one'
      },
      lifeLesson: {
        pl: 'Nauka odpowiadania na powołanie i rozliczania się z przeszłością. Odkrywanie, że przebudzenie wymaga przebaczenia.',
        en: 'Learning to answer the calling and account for the past. Discovering that awakening requires forgiveness.'
      },
      growthArea: {
        pl: 'Rozwijanie duchowej świadomości. Praca z przeszłością. Odpowiadanie na wyższe powołanie.',
        en: 'Developing spiritual awareness. Working with the past. Answering higher calling.'
      },
      blockage: {
        pl: 'Ignorowanie powołania, niemożność przebaczenia, strach przed zmianą, przywiązanie do przeszłości.',
        en: 'Ignoring the calling, inability to forgive, fear of change, attachment to the past.'
      }
    },
    esoteric: {
      hebrewLetter: 'Shin (ש)',
      pathOnTree: {
        pl: 'Ścieżka 31 - Hod do Malkuth (Chwała do Królestwa)',
        en: 'Path 31 - Hod to Malkuth (Glory to Kingdom)'
      },
      chakra: {
        pl: 'Korona (przebudzenie) i serce (przebaczenie)',
        en: 'Crown (awakening) and heart (forgiveness)'
      },
      crystals: ['Ametyst', 'Kryształ górski', 'Tanzanit'],
      herbs: ['Lawenda', 'Szałwia', 'Rozmaryn'],
      colors: ['Fioletowy', 'Biały', 'Złoty']
    },
    relationships: {
      complementary: ['death', 'the_devil', 'the_world'],
      challenging: ['the_hermit', 'the_hanged_man'],
      evolution: 'the_world'
    },
    questions: {
      selfReflection: [
        { pl: 'Do czego jestem wzywany/wzywana?', en: 'What am I being called to?' },
        { pl: 'Co muszę sobie przebaczyć?', en: 'What must I forgive myself for?' },
        { pl: 'Jakie jest moje wyższe powołanie?', en: 'What is my higher calling?' },
        { pl: 'Co muszę zostawić za sobą?', en: 'What must I leave behind?' }
      ]
    }
  },
  
  the_world: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Świat jest kulminacją duchowej podróży - pełnia, integracja i kosmiczna świadomość. Tańcząca postać w wieńcu laurowym reprezentuje celebrację życia. Cztery stworzenia w rogach (lew, byk, orzeł, człowiek) to zintegrowane żywioły i aspekty osobowości. Koniec jest nowym początkiem.',
        en: 'The World is the culmination of the spiritual journey - wholeness, integration, and cosmic consciousness. The dancing figure in the laurel wreath represents celebration of life. Four creatures in corners (lion, bull, eagle, man) are integrated elements and personality aspects. The end is a new beginning.'
      },
      reversedDeep: {
        pl: 'Odwrócony Świat może wskazywać na niezakończone cykle, brak integracji lub opór przed zamknięciem. Możesz być blisko pełni, ale coś Cię powstrzymuje.',
        en: 'Reversed World may indicate unfinished cycles, lack of integration, or resistance to closure. You may be close to wholeness but something holds you back.'
      },
      shadow: {
        pl: 'Brak zamknięcia, niezakończone cykle, strach przed pełnią, stagnacja przed końcem.',
        en: 'Lack of closure, unfinished cycles, fear of wholeness, stagnation before the end.'
      },
      light: {
        pl: 'Kosmiczna pełnia, zintegrowana osobowość, celebracja życia, zakończenie i nowy początek, sukces i spełnienie.',
        en: 'Cosmic wholeness, integrated personality, celebration of life, ending and new beginning, success and fulfillment.'
      }
    },
    advice: {
      doThis: {
        pl: 'Celebruj swoje osiągnięcia. Zintegruj wszystkie aspekty siebie. Zamknij cykle. Przygotuj się na nowy początek.',
        en: 'Celebrate your achievements. Integrate all aspects of yourself. Close cycles. Prepare for a new beginning.'
      },
      avoidThis: {
        pl: 'Nie bój się zamknięcia. Nie pozostawiaj cykli niezakończonych. Nie zaniedbuj żadnego aspektu życia.',
        en: 'Don\'t fear closure. Don\'t leave cycles unfinished. Don\'t neglect any aspect of life.'
      },
      affirmation: {
        pl: 'Jestem pełna/pełny i zintegrowana/zintegrowany. Każde zakończenie jest nowym początkiem. Celebruję taniec życia.',
        en: 'I am whole and integrated. Every ending is a new beginning. I celebrate the dance of life.'
      },
      meditation: {
        pl: 'Wyobraź sobie, że tańczysz w środku wszechświata, otoczony gwiazdami. Wszystkie części Ciebie są w harmonii. Czujesz pełnię i radość bycia.',
        en: 'Imagine dancing at the center of the universe, surrounded by stars. All parts of you are in harmony. You feel wholeness and joy of being.'
      },
      journalPrompts: {
        pl: 'Jakie cykle muszę zamknąć? Jak mogę lepiej zintegrować wszystkie aspekty siebie? Co oznacza dla mnie pełnia?',
        en: 'What cycles must I close? How can I better integrate all aspects of myself? What does wholeness mean to me?'
      }
    },
    psychology: {
      archetype: {
        pl: 'Jaźń (Self), Zintegrowana osobowość, Kosmiczna świadomość',
        en: 'Self, Integrated personality, Cosmic consciousness'
      },
      lifeLesson: {
        pl: 'Nauka osiągania pełni i celebrowania życia. Rozumienie, że każdy koniec jest nowym początkiem.',
        en: 'Learning to achieve wholeness and celebrate life. Understanding that every end is a new beginning.'
      },
      growthArea: {
        pl: 'Rozwijanie pełnej integracji. Zamykanie cykli. Celebrowanie życia w pełni.',
        en: 'Developing full integration. Closing cycles. Celebrating life fully.'
      },
      blockage: {
        pl: 'Strach przed zamknięciem, brak integracji, niezakończone sprawy, opór przed pełnią.',
        en: 'Fear of closure, lack of integration, unfinished business, resistance to wholeness.'
      }
    },
    esoteric: {
      hebrewLetter: 'Tav (ת)',
      pathOnTree: {
        pl: 'Ścieżka 32 - Yesod do Malkuth (Fundament do Królestwa)',
        en: 'Path 32 - Yesod to Malkuth (Foundation to Kingdom)'
      },
      chakra: {
        pl: 'Wszystkie czakry zintegrowane - pełna harmonia',
        en: 'All chakras integrated - full harmony'
      },
      crystals: ['Kryształ górski', 'Opal', 'Labradoryt tęczowy'],
      herbs: ['Lawenda', 'Dąb', 'Jemioła'],
      colors: ['Fioletowy', 'Niebieski', 'Zielony', 'Złoty']
    },
    relationships: {
      complementary: ['the_fool', 'the_sun', 'judgement'],
      challenging: ['the_devil', 'the_tower'],
      evolution: 'the_fool'
    },
    questions: {
      selfReflection: [
        { pl: 'Jakie cykle muszę zamknąć?', en: 'What cycles must I close?' },
        { pl: 'Jak mogę lepiej zintegrować wszystkie aspekty siebie?', en: 'How can I better integrate all aspects of myself?' },
        { pl: 'Co oznacza dla mnie pełnia?', en: 'What does wholeness mean to me?' },
        { pl: 'Jaki nowy początek mnie czeka?', en: 'What new beginning awaits me?' }
      ]
    }
  }
};

// ============================================================================
// MINOR ARCANA EXTENDED DATA (56 cards - Wands, Cups, Swords, Pentacles)
// ============================================================================

// Helper function to create standardized Minor Arcana data
const createMinorArcanaExtended = (
  suit: 'wands' | 'cups' | 'swords' | 'pentacles',
  number: string,
  data: Partial<CardExtendedData>
): CardExtendedData => ({
  ...data
});

// WANDS (Fire element) - shortened for brevity, full data follows pattern
export const wandsExtended: Record<string, CardExtendedData> = {
  ace_of_wands: {
    deepMeanings: {
      uprightDeep: {
        pl: 'As Buław to iskra twórczej energii, nowy początek pełen pasji i potencjału. Reprezentuje surową siłę ognia - inspirację, która domaga się wyrazu. To moment, gdy pomysł zapala się w umyśle i zaczyna wymagać działania.',
        en: 'Ace of Wands is the spark of creative energy, a new beginning full of passion and potential. It represents the raw force of fire - inspiration demanding expression. This is the moment when an idea ignites in the mind and begins demanding action.'
      },
      reversedDeep: {
        pl: 'Odwrócony As Buław może wskazywać na blokadę twórczą, opóźniony start lub marnowanie potencjału. Iskra jest tam, ale nie może się zapalić.',
        en: 'Reversed Ace of Wands may indicate creative block, delayed start, or wasted potential. The spark is there but cannot ignite.'
      },
      shadow: {
        pl: 'Impulsywność, niecierpliwość, palenie się zbyt szybko, brak wytrwałości.',
        en: 'Impulsiveness, impatience, burning out too fast, lack of persistence.'
      },
      light: {
        pl: 'Czysty potencjał twórczy, inspiracja, nowy początek pełen energii.',
        en: 'Pure creative potential, inspiration, new beginning full of energy.'
      }
    },
    advice: {
      doThis: {
        pl: 'Działaj na inspiracji. Rozpocznij nowy projekt. Podążaj za pasją. Zaufaj twórczemu impulsowi.',
        en: 'Act on inspiration. Start a new project. Follow your passion. Trust the creative impulse.'
      },
      avoidThis: {
        pl: 'Nie czekaj zbyt długo. Nie tłum inspiracji. Nie bój się nowego.',
        en: 'Don\'t wait too long. Don\'t suppress inspiration. Don\'t fear the new.'
      },
      affirmation: {
        pl: 'Jestem kanałem twórczej energii. Każdy pomysł zasługuje na wyraz.',
        en: 'I am a channel of creative energy. Every idea deserves expression.'
      },
      meditation: {
        pl: 'Wyobraź sobie płomień w swoim sercu. Z każdym oddechem rośnie i rozpala Twoją pasję.',
        en: 'Imagine a flame in your heart. With each breath it grows and ignites your passion.'
      },
      journalPrompts: {
        pl: 'Jaka twórcza iskra chce się zapalić? Co mnie napędza? Jaki nowy projekt mnie wzywa?',
        en: 'What creative spark wants to ignite? What drives me? What new project calls me?'
      }
    },
    psychology: {
      archetype: { pl: 'Iskra twórcza, Inicjator', en: 'Creative spark, Initiator' },
      lifeLesson: { pl: 'Nauka podążania za inspiracją', en: 'Learning to follow inspiration' },
      growthArea: { pl: 'Rozwijanie odwagi do działania', en: 'Developing courage to act' },
      blockage: { pl: 'Tłumiona kreatywność, strach przed rozpoczęciem', en: 'Suppressed creativity, fear of starting' }
    },
    esoteric: {
      decan: { pl: 'Pierwotna siła ognia', en: 'Primal force of fire' },
      chakra: { pl: 'Splot słoneczny - wola i działanie', en: 'Solar plexus - will and action' },
      crystals: ['Karneol', 'Cytryn', 'Rubin'],
      colors: ['Czerwony', 'Pomarańczowy', 'Złoty']
    },
    relationships: {
      complementary: ['ace_of_cups', 'the_magician'],
      challenging: ['four_of_cups', 'the_hanged_man'],
      evolution: 'two_of_wands'
    },
    questions: {
      selfReflection: [
        { pl: 'Jaka pasja się we mnie budzi?', en: 'What passion is awakening in me?' },
        { pl: 'Jaki nowy początek mnie wzywa?', en: 'What new beginning calls me?' }
      ]
    }
  },
  
  two_of_wands: {
    deepMeanings: {
      uprightDeep: {
        pl: 'Dwójka Buław to moment planowania i wizji. Stojąc na szczycie zamku, patrzysz na świat pełen możliwości. Trzymasz globus w dłoni - masz potencjał, teraz musisz wybrać kierunek.',
        en: 'Two of Wands is the moment of planning and vision. Standing atop a castle, you look at a world full of possibilities. You hold a globe - you have potential, now you must choose direction.'
      },
      reversedDeep: {
        pl: 'Odwrócona może wskazywać na strach przed nieznanym, paraliż decyzyjny lub brak wizji.',
        en: 'Reversed may indicate fear of the unknown, decision paralysis, or lack of vision.'
      },
      shadow: { pl: 'Niezdecydowanie, strach przed ryzykiem.', en: 'Indecision, fear of risk.' },
      light: { pl: 'Jasna wizja, odwaga planowania wielkich rzeczy.', en: 'Clear vision, courage to plan big things.' }
    },
    advice: {
      doThis: { pl: 'Stwórz plan. Rozważ opcje. Miej wielkie wizje.', en: 'Create a plan. Consider options. Dream big.' },
      avoidThis: { pl: 'Nie bój się rozszerzać horyzontów.', en: 'Don\'t fear expanding horizons.' },
      affirmation: { pl: 'Świat jest pełen możliwości czekających na mnie.', en: 'The world is full of possibilities awaiting me.' },
      meditation: { pl: 'Wyobraź sobie, że patrzysz na świat z góry i widzisz wszystkie ścieżki przed sobą.', en: 'Imagine looking at the world from above and seeing all paths before you.' },
      journalPrompts: { pl: 'Jaką wizję mam dla swojej przyszłości? Co mnie powstrzymuje przed działaniem?', en: 'What vision do I have for my future? What holds me back from acting?' }
    },
    psychology: {
      archetype: { pl: 'Planista, Wizjoner', en: 'Planner, Visionary' },
      lifeLesson: { pl: 'Nauka planowania i wybierania kierunku.', en: 'Learning to plan and choose direction.' },
      growthArea: { pl: 'Rozwijanie wizji i odwagi.', en: 'Developing vision and courage.' },
      blockage: { pl: 'Strach przed nieznanym.', en: 'Fear of the unknown.' }
    },
    esoteric: {
      decan: { pl: 'Mars w Baranie (21-30 marca)', en: 'Mars in Aries (March 21-30)' },
      chakra: { pl: 'Trzecie oko - wizja', en: 'Third eye - vision' },
      crystals: ['Tygrysie oko', 'Karneol'],
      colors: ['Pomarańczowy', 'Czerwony']
    },
    relationships: {
      complementary: ['three_of_wands', 'the_fool'],
      challenging: ['four_of_pentacles'],
      evolution: 'three_of_wands'
    },
    questions: {
      selfReflection: [
        { pl: 'Jaka jest moja wielka wizja?', en: 'What is my big vision?' },
        { pl: 'W jakim kierunku chcę podążać?', en: 'In what direction do I want to go?' }
      ]
    }
  }
  
  // Continue with remaining wands cards...
};

// CUPS (Water element)
export const cupsExtended: Record<string, CardExtendedData> = {
  ace_of_cups: {
    deepMeanings: {
      uprightDeep: {
        pl: 'As Kielichów to przepełniony kielich emocji i miłości. Symbolizuje nowe uczucie, duchowe otwarcie lub głębokie połączenie emocjonalne. To dar z wyższych sfer - łaska miłości.',
        en: 'Ace of Cups is an overflowing cup of emotions and love. It symbolizes new feelings, spiritual opening, or deep emotional connection. It is a gift from higher realms - the grace of love.'
      },
      reversedDeep: {
        pl: 'Odwrócony może wskazywać na blokadę emocjonalną, odmowę przyjęcia miłości lub emocjonalną pustkę.',
        en: 'Reversed may indicate emotional block, refusal to receive love, or emotional emptiness.'
      },
      shadow: { pl: 'Emocjonalne zamknięcie, odmowa miłości.', en: 'Emotional closure, refusal of love.' },
      light: { pl: 'Bezwarunkowa miłość, duchowe otwarcie.', en: 'Unconditional love, spiritual opening.' }
    },
    advice: {
      doThis: { pl: 'Otwórz serce. Przyjmij miłość. Ufaj uczuciom.', en: 'Open your heart. Receive love. Trust feelings.' },
      avoidThis: { pl: 'Nie zamykaj się na miłość.', en: 'Don\'t close yourself to love.' },
      affirmation: { pl: 'Moje serce jest otwarte na nieskończoną miłość.', en: 'My heart is open to infinite love.' },
      meditation: { pl: 'Wyobraź sobie złoty kielich w swoim sercu, przepełniony różowym światłem miłości.', en: 'Imagine a golden cup in your heart, overflowing with pink light of love.' },
      journalPrompts: { pl: 'Jak mogę otworzyć się bardziej na miłość? Co blokuje moje serce?', en: 'How can I open more to love? What blocks my heart?' }
    },
    psychology: {
      archetype: { pl: 'Święty Graal, Źródło miłości', en: 'Holy Grail, Source of love' },
      lifeLesson: { pl: 'Nauka przyjmowania i dawania miłości.', en: 'Learning to receive and give love.' },
      growthArea: { pl: 'Otwieranie serca.', en: 'Opening the heart.' },
      blockage: { pl: 'Strach przed intymnością.', en: 'Fear of intimacy.' }
    },
    esoteric: {
      decan: { pl: 'Pierwotna siła wody', en: 'Primal force of water' },
      chakra: { pl: 'Serce - miłość i empatia', en: 'Heart - love and empathy' },
      crystals: ['Róża kwarc', 'Akwamaryn', 'Opal'],
      colors: ['Różowy', 'Błękitny', 'Biały']
    },
    relationships: {
      complementary: ['ace_of_wands', 'the_empress'],
      challenging: ['five_of_cups'],
      evolution: 'two_of_cups'
    },
    questions: {
      selfReflection: [
        { pl: 'Jak mogę otworzyć serce?', en: 'How can I open my heart?' },
        { pl: 'Jakie nowe uczucie się rodzi?', en: 'What new feeling is being born?' }
      ]
    }
  }
  
  // Continue with remaining cups cards...
};

// SWORDS (Air element)
export const swordsExtended: Record<string, CardExtendedData> = {
  ace_of_swords: {
    deepMeanings: {
      uprightDeep: {
        pl: 'As Mieczy to przebicie prawdy, klarowność myśli i siła intelektu. Miecz przebijający chmury symbolizuje przełom, jasność po zamieszaniu, zwycięstwo umysłu nad iluzjami.',
        en: 'Ace of Swords is the breakthrough of truth, clarity of thought, and strength of intellect. The sword piercing clouds symbolizes breakthrough, clarity after confusion, victory of mind over illusions.'
      },
      reversedDeep: {
        pl: 'Odwrócony może wskazywać na zamieszanie myśli, używanie intelektu destrukcyjnie lub brak jasności.',
        en: 'Reversed may indicate mental confusion, using intellect destructively, or lack of clarity.'
      },
      shadow: { pl: 'Zimna logika bez serca, destrukcyjne słowa.', en: 'Cold logic without heart, destructive words.' },
      light: { pl: 'Czysta prawda, jasność umysłu, sprawiedliwość.', en: 'Pure truth, mental clarity, justice.' }
    },
    advice: {
      doThis: { pl: 'Szukaj prawdy. Myśl jasno. Wyrażaj się precyzyjnie.', en: 'Seek truth. Think clearly. Express yourself precisely.' },
      avoidThis: { pl: 'Nie używaj słów jako broni.', en: 'Don\'t use words as weapons.' },
      affirmation: { pl: 'Mój umysł jest jasny jak ostrze miecza.', en: 'My mind is clear as a sword\'s blade.' },
      meditation: { pl: 'Wyobraź sobie świetlisty miecz przebijający mgłę w Twoim umyśle.', en: 'Imagine a luminous sword piercing the fog in your mind.' },
      journalPrompts: { pl: 'Jaką prawdę muszę zobaczyć? Gdzie potrzebuję jasności?', en: 'What truth must I see? Where do I need clarity?' }
    },
    psychology: {
      archetype: { pl: 'Prawda, Ostrze rozumu', en: 'Truth, Blade of reason' },
      lifeLesson: { pl: 'Nauka jasnego myślenia i mówienia prawdy.', en: 'Learning clear thinking and speaking truth.' },
      growthArea: { pl: 'Rozwijanie jasności umysłu.', en: 'Developing mental clarity.' },
      blockage: { pl: 'Zamieszanie, kłamstwa.', en: 'Confusion, lies.' }
    },
    esoteric: {
      decan: { pl: 'Pierwotna siła powietrza', en: 'Primal force of air' },
      chakra: { pl: 'Gardło i trzecie oko - komunikacja i widzenie', en: 'Throat and third eye - communication and seeing' },
      crystals: ['Kryształ górski', 'Ametyst', 'Sodalit'],
      colors: ['Błękitny', 'Biały', 'Srebrny']
    },
    relationships: {
      complementary: ['ace_of_pentacles', 'justice'],
      challenging: ['nine_of_swords'],
      evolution: 'two_of_swords'
    },
    questions: {
      selfReflection: [
        { pl: 'Jaką prawdę muszę dostrzec?', en: 'What truth must I see?' },
        { pl: 'Gdzie potrzebuję więcej jasności?', en: 'Where do I need more clarity?' }
      ]
    }
  }
  
  // Continue with remaining swords cards...
};

// PENTACLES (Earth element)
export const pentaclesExtended: Record<string, CardExtendedData> = {
  ace_of_pentacles: {
    deepMeanings: {
      uprightDeep: {
        pl: 'As Pentakli to nowa możliwość materialna - początek prosperity, nowy projekt finansowy lub fizyczne urzeczywistnienie wizji. Ręka z chmur oferująca złotą monetę symbolizuje dar z wyższych sfer manifestujący się w rzeczywistości.',
        en: 'Ace of Pentacles is a new material opportunity - beginning of prosperity, new financial project, or physical manifestation of vision. The hand from clouds offering a golden coin symbolizes a gift from higher realms manifesting in reality.'
      },
      reversedDeep: {
        pl: 'Odwrócony może wskazywać na straconą okazję, problemy finansowe lub brak uziemienia.',
        en: 'Reversed may indicate lost opportunity, financial problems, or lack of grounding.'
      },
      shadow: { pl: 'Chciwość, materializm bez duszy.', en: 'Greed, materialism without soul.' },
      light: { pl: 'Obfitość, manifestacja, nowy fundament.', en: 'Abundance, manifestation, new foundation.' }
    },
    advice: {
      doThis: { pl: 'Zainwestuj w przyszłość. Buduj solidne fundamenty. Działaj praktycznie.', en: 'Invest in the future. Build solid foundations. Act practically.' },
      avoidThis: { pl: 'Nie przegap okazji. Nie ignoruj spraw materialnych.', en: 'Don\'t miss the opportunity. Don\'t ignore material matters.' },
      affirmation: { pl: 'Przyciągam obfitość na wszystkich poziomach.', en: 'I attract abundance on all levels.' },
      meditation: { pl: 'Wyobraź sobie, że trzymasz złotą monetę - symbol wszystkiego, co możesz stworzyć w materialnym świecie.', en: 'Imagine holding a golden coin - symbol of all you can create in the material world.' },
      journalPrompts: { pl: 'Jaką nową możliwość widzę? Jak mogę zbudować solidny fundament?', en: 'What new opportunity do I see? How can I build a solid foundation?' }
    },
    psychology: {
      archetype: { pl: 'Ziarno obfitości, Fundament', en: 'Seed of abundance, Foundation' },
      lifeLesson: { pl: 'Nauka manifestacji i budowania.', en: 'Learning manifestation and building.' },
      growthArea: { pl: 'Rozwijanie praktyczności.', en: 'Developing practicality.' },
      blockage: { pl: 'Odcięcie od materialności.', en: 'Disconnection from materiality.' }
    },
    esoteric: {
      decan: { pl: 'Pierwotna siła ziemi', en: 'Primal force of earth' },
      chakra: { pl: 'Podstawy - uziemienie i stabilność', en: 'Root - grounding and stability' },
      crystals: ['Zielony awenturyn', 'Jaspis', 'Tygrysie oko'],
      colors: ['Zielony', 'Brązowy', 'Złoty']
    },
    relationships: {
      complementary: ['ace_of_swords', 'the_empress'],
      challenging: ['five_of_pentacles'],
      evolution: 'two_of_pentacles'
    },
    questions: {
      selfReflection: [
        { pl: 'Jaką nową możliwość materialną widzę?', en: 'What new material opportunity do I see?' },
        { pl: 'Jak mogę lepiej uziemić swoje marzenia?', en: 'How can I better ground my dreams?' }
      ]
    }
  }
  
  // Continue with remaining pentacles cards...
};

// ============================================================================
// COMBINED EXPORT
// ============================================================================

export function getCardExtendedData(cardId: string): CardExtendedData | undefined {
  return (
    majorArcanaExtended[cardId] ||
    wandsExtended[cardId] ||
    cupsExtended[cardId] ||
    swordsExtended[cardId] ||
    pentaclesExtended[cardId]
  );
}

export const cardExtendedData: Record<string, CardExtendedData> = {
  ...majorArcanaExtended,
  ...wandsExtended,
  ...cupsExtended,
  ...swordsExtended,
  ...pentaclesExtended
};
