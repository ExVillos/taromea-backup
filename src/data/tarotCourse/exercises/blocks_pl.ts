import type { ExerciseBlock } from '../types';

export const exerciseBlocksPL: ExerciseBlock[] = [
  {
    afterLesson: 5,
    moduleIndex: 1,
    title: 'Ćwiczenia: Fundamenty Tarota',
    quiz: [
      {
        question: 'Ile kart zawiera standardowa talia Tarota?',
        options: ['56', '72', '78', '82'],
        correctIndex: 2,
        explanation: 'Standardowa talia Tarota składa się z 78 kart — 22 Wielkich Arkan i 56 Małych Arkan.'
      },
      {
        question: 'Jak nazywa się zasada synchroniczności powiązana z Tarotem?',
        options: ['Prawo przyciągania', 'Synchroniczność Junga', 'Efekt motyla', 'Rezonans morficzny'],
        correctIndex: 1,
        explanation: 'Carl Gustav Jung opisał synchroniczność jako znaczące zbieżności zdarzeń, które nie mają związku przyczynowo-skutkowego.'
      },
      {
        question: 'Ile kart liczy zbiór Wielkich Arkan?',
        options: ['14', '22', '40', '56'],
        correctIndex: 1,
        explanation: 'Wielkie Arkana to 22 karty numerowane od 0 (Głupiec) do XXI (Świat).'
      },
      {
        question: 'Który z wymienionych nie jest mastią Małych Arkan?',
        options: ['Różdżki', 'Puchary', 'Gwiazdy', 'Miecze'],
        correctIndex: 2,
        explanation: 'Cztery masti Małych Arkan to Różdżki, Puchary, Miecze i Pentakle (Monety). Gwiazdy nie są mastią.'
      },
      {
        question: 'Jakie jest najważniejsze etyczne założenie w pracy z Tarotem?',
        options: ['Straszenie klienta wizjami przyszłości', 'Szanowanie wolnej woli i autonomii pytającego', 'Przepowiadanie dokładnej daty śmierci', 'Uzależnianie klienta od czytań'],
        correctIndex: 1,
        explanation: 'Etyka Tarota wymaga szacunku dla wolnej woli osoby pytającej i unikania manipulacji.'
      },
      {
        question: 'Z jakiego okresu pochodzą najstarsze znane talie Tarot?',
        options: ['Starożytny Egipt', 'XV wiek, Włochy', 'Średniowieczna Anglia', 'XVIII wiek, Francja'],
        correctIndex: 1,
        explanation: 'Najstarsze zachowane talie (np. Visconti-Sforza) pochodzą z XV-wiecznych Włoch.'
      },
      {
        question: 'Co symbolizuje podróż Głupca przez Wielkie Arkana?',
        options: ['Historię ludzkości', 'Podróż duszy przez życie', 'Cykl pór roku', 'Hierarchię społeczną'],
        correctIndex: 1,
        explanation: 'Podróż Głupca to metafora drogi duchowego rozwoju i doświadczeń życiowych.'
      },
      {
        question: 'Ile kart dworskich zawiera każda maść Małych Arkan?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'Każda maść ma 4 karty dworskie: Paź, Rycerz, Królowa i Król.'
      },
      {
        question: 'Co oznacza termin "arkana"?',
        options: ['Karty', 'Tajemnice', 'Symbole', 'Przepowiednie'],
        correctIndex: 1,
        explanation: 'Słowo "arkana" pochodzi od łacińskiego "arcanum" oznaczającego tajemnicę.'
      },
      {
        question: 'Jaki żywioł jest tradycyjnie przypisany masti Pucharów?',
        options: ['Ogień', 'Ziemia', 'Powietrze', 'Woda'],
        correctIndex: 3,
        explanation: 'Puchary odpowiadają żywiołowi Wody, symbolizując emocje, intuicję i relacje.'
      },
      {
        question: 'Ile kart numerowych (od Asa do 10) zawiera każda maść?',
        options: ['8', '10', '12', '14'],
        correctIndex: 1,
        explanation: 'Każda z czterech masti zawiera 10 kart numerowych — od Asa (1) do Dziesiątki.'
      },
      {
        question: 'Który okultista jako pierwszy powiązał Tarot z kabałą?',
        options: ['Aleister Crowley', 'Arthur Edward Waite', 'Eliphas Lévi', 'Papus'],
        correctIndex: 2,
        explanation: 'Eliphas Lévi w XIX wieku jako pierwszy systematycznie powiązał 22 Wielkie Arkana z 22 literami alfabetu hebrajskiego.'
      },
      {
        question: 'Jak nazywa się najstarsza zachowana talia tarotowa?',
        options: ['Rider-Waite', 'Visconti-Sforza', 'Thoth', 'Marsylska'],
        correctIndex: 1,
        explanation: 'Talia Visconti-Sforza z ok. 1440 r. jest najstarszą zachowaną (choć niekompletną) talią tarotową.'
      },
      {
        question: 'Co odróżnia Wielkie Arkana od Małych Arkan?',
        options: ['Rozmiar kart', 'Wielkie dotyczą wielkich tematów życiowych, Małe — codziennych', 'Kolory', 'Nic ich nie odróżnia'],
        correctIndex: 1,
        explanation: 'Wielkie Arkana reprezentują archetypy i przełomowe doświadczenia życiowe, Małe Arkana — codzienne sytuacje i emocje.'
      },
      {
        question: 'Jaki żywioł jest przypisany masti Mieczy?',
        options: ['Ogień', 'Woda', 'Powietrze', 'Ziemia'],
        correctIndex: 2,
        explanation: 'Miecze odpowiadają żywiołowi Powietrza — umysł, komunikacja, konflikty intelektualne.'
      },
      {
        question: 'Jaki żywioł jest przypisany masti Pentakli?',
        options: ['Ogień', 'Woda', 'Powietrze', 'Ziemia'],
        correctIndex: 3,
        explanation: 'Pentakle (Monety) odpowiadają żywiołowi Ziemi — materia, finanse, zdrowie, fizyczność.'
      },
      {
        question: 'Jaki żywioł jest przypisany masti Różdżek?',
        options: ['Ogień', 'Woda', 'Powietrze', 'Ziemia'],
        correctIndex: 0,
        explanation: 'Różdżki odpowiadają żywiołowi Ognia — pasja, twórczość, ambicja, energia.'
      },
      {
        question: 'Czym jest signifikator w czytaniu Tarota?',
        options: ['Karta losowa', 'Karta wybrana celowo do reprezentowania pytającego', 'Ostatnia karta talii', 'Karta odwrócona'],
        correctIndex: 1,
        explanation: 'Signifikator to karta świadomie wybrana lub wylosowana, która reprezentuje pytającego w rozkładzie.'
      },
      {
        question: 'Która z poniższych NIE jest kartą Wielkiej Arkany?',
        options: ['Wieża', 'Gwiazda', 'As Pucharów', 'Świat'],
        correctIndex: 2,
        explanation: 'As Pucharów należy do Małych Arkan. Wieża, Gwiazda i Świat to karty Wielkich Arkan.'
      },
      {
        question: 'Ile masti zawierają Małe Arkana?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'Małe Arkana składają się z 4 masti: Różdżki, Puchary, Miecze i Pentakle.'
      }
    ],
    practicalTasks: [
      {
        title: 'Poznaj swoją talię',
        description: 'Przejrzyj całą talię karta po karcie, notując pierwsze wrażenia.',
        steps: [
          'Weź talię i usiądź w spokojnym miejscu.',
          'Przejrzyj każdą kartę, poświęcając jej 10-15 sekund.',
          'Zapisz 3 karty, które najbardziej przyciągnęły Twoją uwagę.',
          'Dla każdej z nich napisz jedno zdanie o swoich odczuciach.'
        ]
      },
      {
        title: 'Rozdziel talię na grupy',
        description: 'Podziel talię na Wielkie Arkana, cztery masti i karty dworskie.',
        steps: [
          'Rozłóż karty na stole.',
          'Oddziel 22 Wielkie Arkana.',
          'Podziel Małe Arkana na 4 masti.',
          'W każdej masti oddziel karty numerowe (As-10) od dworskich.',
          'Policz karty w każdej grupie — czy zgadza się ze strukturą 78 kart?'
        ]
      }
    ],
    caseStudy: {
      title: 'Pierwsze spotkanie z Tarotem',
      scenario: 'Anna przychodzi do Ciebie po raz pierwszy. Jest zdenerwowana i pyta: "Czy karty mogą mi powiedzieć, kiedy spotkam miłość życia?". Jak reagujesz?',
      questions: [
        'Jak wytłumaczysz Annie, czym jest Tarot?',
        'Jak odpowiesz na pytanie o dokładne przepowiednie?',
        'Jakie etyczne granice wyznaczysz na początku sesji?'
      ],
      sampleAnalysis: 'Najlepszym podejściem jest wyjaśnienie, że Tarot nie przepowiada konkretnych dat, ale może pomóc zrozumieć wzorce w życiu uczuciowym Anny, jej gotowość na związek i blokady, które mogą utrudniać spotkanie partnera. Ważne jest ustalenie etycznych granic — Tarot to narzędzie samopoznania, nie wróżbiarstwo.'
    },
    reflection: 'Zastanów się nad swoją motywacją do nauki Tarota. Co Cię przyciągnęło? Jakie masz oczekiwania wobec kart? Zapisz swoje przemyślenia w dzienniku i wróć do nich za miesiąc, aby zobaczyć, jak ewoluuje Twoje rozumienie.'
  },
  {
    afterLesson: 10,
    moduleIndex: 2,
    title: 'Ćwiczenia: Wielkie Arkana cz. 1',
    quiz: [
      {
        question: 'Jaki numer ma karta Głupca?',
        options: ['I', '0', 'XXII', 'Brak numeru'],
        correctIndex: 1,
        explanation: 'Głupiec ma numer 0, co symbolizuje początek, nieskończony potencjał i czysty start.'
      },
      {
        question: 'Co trzyma Mag na tradycyjnych ilustracjach?',
        options: ['Miecz i tarczę', 'Różdżkę wskazującą niebo', 'Puchar i pentakl', 'Księgę mądrości'],
        correctIndex: 1,
        explanation: 'Mag trzyma różdżkę wskazującą niebo, a drugą ręką wskazuje ziemię — "jak na górze, tak na dole".'
      },
      {
        question: 'Jakie symbole otaczają Najwyższą Kapłankę?',
        options: ['Słońce i gwiazdy', 'Filary i zasłona', 'Korona i berło', 'Róża i krzyż'],
        correctIndex: 1,
        explanation: 'Kapłanka siedzi między dwoma filarami (B i J) z zasłoną symbolizującą granicę między światami.'
      },
      {
        question: 'Co symbolizuje Cesarzowa w Tarocie?',
        options: ['Surową dyscyplinę', 'Obfitość, płodność i macierzyństwo', 'Samotność duchową', 'Wojnę i konflikt'],
        correctIndex: 1,
        explanation: 'Cesarzowa to archetyp Wielkiej Matki — obfitość, płodność, natura i troska.'
      },
      {
        question: 'Cesarz jest tradycyjnie kojarzony z:',
        options: ['Intuicją i mistycyzmem', 'Autorytetem, strukturą i porządkiem', 'Podróżą i przygodą', 'Snem i marzeniami'],
        correctIndex: 1,
        explanation: 'Cesarz symbolizuje autorytet, strukturę, stabilność i władzę ziemską.'
      },
      {
        question: 'Hierofant w Tarocie reprezentuje:',
        options: ['Bunt i rewolucję', 'Tradycję, nauczanie i duchowe przewodnictwo', 'Zmysłową przyjemność', 'Technologię i nowoczesność'],
        correctIndex: 1,
        explanation: 'Hierofant to nauczyciel duchowy, strażnik tradycji i przekazywanych nauk.'
      },
      {
        question: 'Na karcie Głupca najczęściej widzimy:',
        options: ['Starca z latarnią', 'Młodzieńca na krawędzi urwiska', 'Kobietę z wagą', 'Rydwan ciągniony przez sfinksy'],
        correctIndex: 1,
        explanation: 'Głupiec to młody człowiek stojący na krawędzi urwiska, gotowy do skoku w nieznane.'
      },
      {
        question: 'Który żywioł jest przypisany karcie Maga?',
        options: ['Woda', 'Ogień', 'Powietrze', 'Wszystkie cztery'],
        correctIndex: 3,
        explanation: 'Mag ma na stole symbole wszystkich czterech żywiołów (różdżka, puchar, miecz, pentakl), gdyż panuje nad nimi.'
      },
      {
        question: 'Księżyc u stóp Kapłanki symbolizuje:',
        options: ['Szaleństwo', 'Intuicję i podświadomość', 'Materialny sukces', 'Podróże'],
        correctIndex: 1,
        explanation: 'Księżyc pod stopami Kapłanki odnosi się do intuicji, cykliczności i sfery podświadomości.'
      },
      {
        question: 'Jaka para archetypowa tworzą Cesarzowa i Cesarz?',
        options: ['Dziecko i Starzec', 'Boska Matka i Boski Ojciec', 'Uczeń i Nauczyciel', 'Słońce i Księżyc'],
        correctIndex: 1,
        explanation: 'Cesarzowa i Cesarz tworzą parę Boskiej Matki i Boskiego Ojca — kobieca nurtująca energia i męska strukturyzująca siła.'
      },
      {
        question: 'Jakie zwierzę towarzyszy Głupcowi na karcie RWS?',
        options: ['Kot', 'Pies', 'Orzeł', 'Wąż'],
        correctIndex: 1,
        explanation: 'Na karcie Głupca w talii Rider-Waite-Smith towarzyszy mu mały biały pies, symbolizujący instynkt i lojalność.'
      },
      {
        question: 'Co symbolizuje zasłona za Kapłanką?',
        options: ['Dekorację', 'Granicę między świadomością a podświadomością', 'Okno', 'Ołtarz'],
        correctIndex: 1,
        explanation: 'Zasłona z granatami między filarami B i J symbolizuje granicę między światem widzialnym a ukrytą wiedzą.'
      },
      {
        question: 'Jakie owoce zdobią zasłonę Kapłanki?',
        options: ['Jabłka', 'Winogrona', 'Granaty', 'Figi'],
        correctIndex: 2,
        explanation: 'Granaty na zasłonie Kapłanki symbolizują płodność, obfitość i tajemnicę Persefony.'
      },
      {
        question: 'Jaki numer ma karta Cesarzowej?',
        options: ['II', 'III', 'IV', 'V'],
        correctIndex: 1,
        explanation: 'Cesarzowa to karta numer III w sekwencji Wielkich Arkan.'
      },
      {
        question: 'Co symbolizuje tarcza Cesarzowej ze znakiem Wenus?',
        options: ['Wojnę', 'Miłość, piękno i płodność', 'Handel', 'Sprawiedliwość'],
        correctIndex: 1,
        explanation: 'Symbol Wenus na tarczy Cesarzowej odnosi się do miłości, piękna, zmysłowości i kobiecej energii twórczej.'
      },
      {
        question: 'Jaki numer ma karta Cesarza?',
        options: ['III', 'IV', 'V', 'VI'],
        correctIndex: 1,
        explanation: 'Cesarz to karta numer IV, symbolizująca strukturę, stabilność i władzę.'
      },
      {
        question: 'Co trzyma Cesarz w tradycyjnej ilustracji RWS?',
        options: ['Miecz i tarczę', 'Berło ankh i kulę', 'Różdżkę i puchar', 'Księgę i klucz'],
        correctIndex: 1,
        explanation: 'Cesarz trzyma berło w kształcie ankh (symbol życia) i kulę (symbol władzy nad światem materialnym).'
      },
      {
        question: 'Jakie dwa filary stoją za Hierofantem?',
        options: ['Złoty i srebrny', 'Szare kamienne filary', 'Drewniane kolumny', 'Filary ognia i wody'],
        correctIndex: 1,
        explanation: 'Hierofant siedzi między dwoma szarymi kamiennymi filarami, symbolizującymi tradycję i instytucję religijną.'
      },
      {
        question: 'Kto klęczy przed Hierofantem na karcie RWS?',
        options: ['Król i Królowa', 'Dwaj uczniowie/kapłani', 'Dzieci', 'Aniołowie'],
        correctIndex: 1,
        explanation: 'Przed Hierofantem klęczą dwaj uczniowie/kapłani, symbolizujący przekazywanie wiedzy i tradycji.'
      },
      {
        question: 'Zasada "jak na górze, tak na dole" jest związana z kartą:',
        options: ['Głupca', 'Maga', 'Kapłanki', 'Cesarzowej'],
        correctIndex: 1,
        explanation: 'Mag wskazuje jedną ręką niebo, a drugą ziemię — wizualizując hermetyczną zasadę "jak na górze, tak na dole".'
      }
    ],
    practicalTasks: [
      {
        title: 'Medytacja z Magiem',
        description: 'Przeprowadź medytację wizualizacyjną z kartą Maga.',
        steps: [
          'Połóż kartę Maga przed sobą.',
          'Zamknij oczy i wyobraź sobie, że wchodzisz w obraz karty.',
          'Zwróć uwagę na przedmioty na stole Maga — który przyciąga Cię najbardziej?',
          'Zapisz swoje doświadczenie w dzienniku.'
        ]
      },
      {
        title: 'Porównanie Cesarzowej i Cesarza',
        description: 'Porównaj symbolikę obu kart, zapisując różnice i podobieństwa.',
        steps: [
          'Połóż obie karty obok siebie.',
          'Wypisz elementy symboliczne każdej z nich.',
          'Zidentyfikuj co je łączy, a co różni.',
          'Zastanów się, jak te archetypy przejawiają się w Twoim życiu.'
        ]
      }
    ],
    caseStudy: {
      title: 'Klient pyta o karierę',
      scenario: 'Marek wyciąga kartę Maga w pozycji teraźniejszości w czytaniu dotyczącym kariery. Jest programistą, który rozważa założenie własnej firmy.',
      questions: [
        'Jak zinterpretujesz Maga w kontekście kariery Marka?',
        'Jakie praktyczne wskazówki wynikają z tej karty?',
        'Jak symbolika czterech żywiołów na stole Maga odnosi się do przedsiębiorczości?'
      ],
      sampleAnalysis: 'Mag w pozycji teraźniejszości wskazuje, że Marek ma wszystkie narzędzia potrzebne do realizacji swojego planu. Cztery żywioły na stole to: wizja (różdżki/ogień), plan emocjonalny (puchary/woda), strategia intelektualna (miecze/powietrze) i zasoby materialne (pentakle/ziemia). Karta zachęca do działania — "jak na górze, tak na dole" — idee mogą stać się rzeczywistością.'
    },
    reflection: 'Która z kart Wielkich Arkan (0-V) rezonuje z Tobą najmocniej? Dlaczego? Jak widzisz jej archetyp w swoim codziennym życiu? Zapisz swoje refleksje.'
  },
  {
    afterLesson: 15,
    moduleIndex: 3,
    title: 'Ćwiczenia: Wielkie Arkana cz. 2',
    quiz: [
      {
        question: 'Karta Kochanków tradycyjnie symbolizuje:',
        options: ['Wyłącznie romantyczną miłość', 'Wybór, harmonię i wartości', 'Samotność', 'Walkę i rywalizację'],
        correctIndex: 1,
        explanation: 'Kochankowie to karta wyborów, wartości i harmonii — nie tylko miłości romantycznej.'
      },
      {
        question: 'Rydwan w Tarocie symbolizuje:',
        options: ['Stagnację i oczekiwanie', 'Determinację, wolę i triumf', 'Rezygnację z celów', 'Duchowe przebudzenie'],
        correctIndex: 1,
        explanation: 'Rydwan to karta triumfu przez siłę woli, determinację i kontrolę nad przeciwnymi siłami.'
      },
      {
        question: 'Na karcie Mocy najczęściej widzimy:',
        options: ['Rycerza w zbroi', 'Kobietę trzymającą paszczę lwa', 'Króla na tronie', 'Maga z różdżką'],
        correctIndex: 1,
        explanation: 'Tradycyjna ilustracja Mocy przedstawia kobietę łagodnie zamykającą paszczę lwa — siła przez łagodność.'
      },
      {
        question: 'Pustelnik symbolizuje:',
        options: ['Imprezowanie i towarzyskość', 'Wewnętrzne poszukiwanie i mądrość', 'Materialny sukces', 'Konflikt z innymi'],
        correctIndex: 1,
        explanation: 'Pustelnik to samotne wewnętrzne poszukiwanie prawdy, mądrości i oświecenia.'
      },
      {
        question: 'Co trzyma Pustelnik w tradycyjnej ilustracji?',
        options: ['Miecz i tarczę', 'Latarnię i laskę', 'Puchar i różę', 'Klucz i księgę'],
        correctIndex: 1,
        explanation: 'Pustelnik trzyma latarnię (światło mądrości) i laskę (wsparcie na drodze duchowej).'
      },
      {
        question: 'Koło Fortuny reprezentuje:',
        options: ['Stałość i niezmienność', 'Cykle, zmianę i przeznaczenie', 'Kontrolę nad losem', 'Koniec wszystkiego'],
        correctIndex: 1,
        explanation: 'Koło Fortuny symbolizuje cykliczność życia, zmiany losu i wpływ przeznaczenia.'
      },
      {
        question: 'Jaki numer ma karta Mocy w talii Rider-Waite?',
        options: ['VII', 'VIII', 'XI', 'IX'],
        correctIndex: 1,
        explanation: 'W talii Rider-Waite Moc ma numer VIII (w talii Thoth jest to XI).'
      },
      {
        question: 'Sfinksy ciągnące Rydwan symbolizują:',
        options: ['Posłuszeństwo', 'Przeciwne siły wymagające zrównoważenia', 'Dwie drogi życiowe', 'Anioły strażnicze'],
        correctIndex: 1,
        explanation: 'Sfinksy (czarny i biały) symbolizują przeciwne siły, które rydwanista musi zrównoważyć siłą woli.'
      },
      {
        question: 'Symbol nieskończoności (lemniskata) pojawia się na karcie:',
        options: ['Głupca i Kapłanki', 'Maga i Mocy', 'Cesarza i Cesarzowej', 'Pustelnika i Koła'],
        correctIndex: 1,
        explanation: 'Lemniskata (∞) pojawia się nad głową Maga i nad głową postaci na karcie Mocy.'
      },
      {
        question: 'Karta Kochanków w talii Rider-Waite przedstawia:',
        options: ['Parę tancerzy', 'Adama i Ewę w Ogrodzie Eden', 'Rycerza i damę', 'Dwie siostry'],
        correctIndex: 1,
        explanation: 'Na karcie Kochanków Waite\'a widzimy Adama i Ewę z aniołem Rafaelem ponad nimi.'
      },
      {
        question: 'Jaki numer ma karta Kochanków w talii RWS?',
        options: ['V', 'VI', 'VII', 'VIII'],
        correctIndex: 1,
        explanation: 'Kochankowie to karta numer VI w sekwencji Wielkich Arkan.'
      },
      {
        question: 'Jaki anioł pojawia się na karcie Kochanków w RWS?',
        options: ['Gabriel', 'Michał', 'Rafael', 'Uriel'],
        correctIndex: 2,
        explanation: 'Na karcie Kochanków widnieje anioł Rafael — patron uzdrawiania i opiekun podróżników.'
      },
      {
        question: 'Co symbolizuje drzewo z wężem na karcie Kochanków?',
        options: ['Mądrość', 'Pokusę i świadomość wyboru', 'Wieczne życie', 'Naturę'],
        correctIndex: 1,
        explanation: 'Drzewo z wężem nawiązuje do biblijnej historii Edenu — symbolizuje pokusę, wiedzę i konieczność dokonywania wyborów.'
      },
      {
        question: 'Co symbolizuje baldachim gwiazdami na Rydwanie?',
        options: ['Noc', 'Boską ochronę i niebiański mandat', 'Dekorację', 'Smutek'],
        correctIndex: 1,
        explanation: 'Baldachim z gwiazdami nad Rydwanem symbolizuje boską ochronę i duchowy mandat do działania.'
      },
      {
        question: 'Jaki numer ma Koło Fortuny?',
        options: ['VIII', 'IX', 'X', 'XI'],
        correctIndex: 2,
        explanation: 'Koło Fortuny to karta numer X, symbolizująca cykle losu i zmienność życia.'
      },
      {
        question: 'Jakie stworzenia pojawiają się na karcie Koła Fortuny w RWS?',
        options: ['Lew i orzeł', 'Sfinks, Anubis i wąż/Tyfon', 'Jednorożec i smok', 'Dwa psy'],
        correctIndex: 1,
        explanation: 'Na Kole Fortuny widzimy sfinksa na szczycie, Anubisa/Hermesa i węża/Tyfona — symbolizujące wzlot, upadek i równowagę.'
      },
      {
        question: 'Karta Mocy jest astrologicznie związana ze znakiem:',
        options: ['Baran', 'Lew', 'Skorpion', 'Koziorożec'],
        correctIndex: 1,
        explanation: 'Karta Mocy jest tradycyjnie powiązana ze znakiem Lwa — odwaga, siła serca i szlachetność.'
      },
      {
        question: 'Co symbolizuje latarnia Pustelnika?',
        options: ['Fizyczne światło', 'Wewnętrzną mądrość oświetlającą drogę', 'Sygnał dla innych', 'Ogień'],
        correctIndex: 1,
        explanation: 'Latarnia Pustelnika zawiera sześcioramienną gwiazdę — symbol wewnętrznej mądrości oświetlającej duchową ścieżkę.'
      },
      {
        question: 'Rydwan jest astrologicznie powiązany ze znakiem:',
        options: ['Bliźnięta', 'Rak', 'Lew', 'Panna'],
        correctIndex: 1,
        explanation: 'Rydwan jest przypisany do znaku Raka — ochrona, dom, determinacja i emocjonalna siła.'
      },
      {
        question: 'Jaki numer ma karta Pustelnika?',
        options: ['VII', 'VIII', 'IX', 'X'],
        correctIndex: 2,
        explanation: 'Pustelnik to karta numer IX w sekwencji Wielkich Arkan.'
      }
    ],
    practicalTasks: [
      {
        title: 'Dziennik archetypów',
        description: 'Przez tydzień identyfikuj archetypy Wielkich Arkan w codziennym życiu.',
        steps: [
          'Każdego dnia rano wylosuj jedną kartę z Wielkich Arkan VI-X.',
          'Zapisz swoją intencję na dany dzień.',
          'Wieczorem zapisz, jak archetyp karty przejawił się w Twoim dniu.',
          'Po tygodniu przejrzyj notatki i poszukaj wzorców.'
        ]
      },
      {
        title: 'Ćwiczenie z Kołem Fortuny',
        description: 'Refleksja nad cyklami w Twoim życiu.',
        steps: [
          'Narysuj koło i podziel je na 4 ćwiartki: wzlot, szczyt, spadek, dół.',
          'Wpisz w każdą ćwiartkę sytuacje z Twojego życia.',
          'Zastanów się, w którym punkcie koła jesteś teraz.',
          'Zapisz, czego możesz się nauczyć z każdej fazy.'
        ]
      }
    ],
    caseStudy: {
      title: 'Klientka na rozdrożu',
      scenario: 'Kasia wyciąga Kochanków w czytaniu dotyczącym wyboru między dwoma ofertami pracy. Jedna jest bezpieczna i dobrze płatna, druga to startup z misją, która ją pasjonuje.',
      questions: [
        'Jak karta Kochanków odnosi się do tego dylematu?',
        'Jakie pytania zadasz Kasi, aby pomóc jej zrozumieć przekaz karty?',
        'Jak unikniesz podejmowania decyzji za klientkę?'
      ],
      sampleAnalysis: 'Kochankowie wskazują na konieczność wyboru zgodnego z głębokimi wartościami. Karta nie mówi, którą opcję wybrać, ale zachęca do autentyczności. Należy zapytać Kasię: "Która opcja jest bardziej zgodna z Twoimi wartościami?" i "Co byś wybrała, gdyby pieniądze nie miały znaczenia?". Etycznie nie podejmujemy decyzji za klientkę.'
    },
    reflection: 'Pomyśl o najtrudniejszym wyborze, jakiego dokonałeś/aś w życiu. Która karta z modułu 3 (VI-X) najlepiej opisuje tamtą sytuację? Jak mogłaby Ci wtedy pomóc?'
  },
  {
    afterLesson: 20,
    moduleIndex: 4,
    title: 'Ćwiczenia: Wielkie Arkana cz. 3',
    quiz: [
      {
        question: 'Karta Sprawiedliwości (XI) symbolizuje:',
        options: ['Zemstę i karę', 'Równowagę, prawdę i konsekwencje', 'Ślepą fortunę', 'Bezkarne łamanie zasad'],
        correctIndex: 1,
        explanation: 'Sprawiedliwość to karta równowagi, prawdy i ponoszenia konsekwencji swoich działań.'
      },
      {
        question: 'Wisielec (XII) przedstawia postać:',
        options: ['Skazaną na śmierć', 'Zawieszoną do góry nogami z aureolą', 'Wiszącą na drzewie za ręce', 'Unoszącą się nad ziemią'],
        correctIndex: 1,
        explanation: 'Wisielec wisi do góry nogami za jedną nogę, otoczony aureolą — symbolizuje dobrowolną ofiarę i zmianę perspektywy.'
      },
      {
        question: 'Karta Śmierci (XIII) najczęściej oznacza:',
        options: ['Fizyczną śmierć', 'Transformację i zakończenie cyklu', 'Chorobę', 'Niebezpieczeństwo fizyczne'],
        correctIndex: 1,
        explanation: 'Karta Śmierci prawie nigdy nie oznacza fizycznej śmierci — symbolizuje głęboką transformację i koniec starego cyklu.'
      },
      {
        question: 'Wieża (XVI) w Tarocie symbolizuje:',
        options: ['Budowę domu', 'Nagłe zniszczenie iluzji i fałszywych struktur', 'Sukces finansowy', 'Harmonię rodzinną'],
        correctIndex: 1,
        explanation: 'Wieża to nagłe zburzenie fałszywych struktur — bolesne, ale wyzwalające.'
      },
      {
        question: 'Na karcie Gwiazdy (XVII) widzimy:',
        options: ['Spadającą gwiazdę', 'Nagą kobietę wylewającą wodę pod gwiazdami', 'Astronoma z teleskopem', 'Gwiazdozbiór Oriona'],
        correctIndex: 1,
        explanation: 'Gwiazda przedstawia nagą postać wylewającą wodę do strumienia i na ziemię pod gwiazdami — symbol nadziei i odnowy.'
      },
      {
        question: 'Karta Księżyca (XVIII) ostrzega przed:',
        options: ['Ciemnością fizyczną', 'Iluzjami, lękami i niejasnościami', 'Utratą pieniędzy', 'Podróżami nocą'],
        correctIndex: 1,
        explanation: 'Księżyc symbolizuje iluzje, lęki podświadome, dezorientację i potrzebę rozróżnienia prawdy od złudzenia.'
      },
      {
        question: 'Karta Słońca (XIX) jest uważana za:',
        options: ['Najtrudniejszą kartę talii', 'Jedną z najbardziej pozytywnych kart', 'Kartę ostrzegawczą', 'Symbol samotności'],
        correctIndex: 1,
        explanation: 'Słońce to jedna z najbardziej pozytywnych kart — radość, sukces, witalność i jasność.'
      },
      {
        question: 'Sąd (XX) w Tarocie odnosi się do:',
        options: ['Procesu sądowego', 'Przebudzenia, powołania i rachunku sumienia', 'Końca świata', 'Osądzania innych'],
        correctIndex: 1,
        explanation: 'Sąd symbolizuje przebudzenie, usłyszenie wewnętrznego powołania i duchowy rachunek sumienia.'
      },
      {
        question: 'Karta Świata (XXI) zamyka cykl Wielkich Arkan i symbolizuje:',
        options: ['Koniec życia', 'Spełnienie, integrację i zakończenie cyklu', 'Początek podróży', 'Materialny sukces'],
        correctIndex: 1,
        explanation: 'Świat to karta spełnienia, integracji wszystkich doświadczeń i zakończenia cyklu duchowego.'
      },
      {
        question: 'Umiar (XIV) łączy się z koncepcją:',
        options: ['Skrajności i radykalizmu', 'Równowagi, cierpliwości i alchemii', 'Szybkiego działania', 'Izolacji od świata'],
        correctIndex: 1,
        explanation: 'Umiar to karta równowagi, cierpliwości i alchemicznego łączenia przeciwieństw.'
      },
      {
        question: 'Jaki numer ma karta Diabła?',
        options: ['XIII', 'XIV', 'XV', 'XVI'],
        correctIndex: 2,
        explanation: 'Diabeł to karta numer XV w Wielkich Arkanach — symbolizuje zniewolenie, uzależnienie i materialną obsesję.'
      },
      {
        question: 'Co symbolizuje anioł na karcie Umiaru?',
        options: ['Karę bożą', 'Harmonijne łączenie przeciwieństw', 'Śmierć', 'Podróż'],
        correctIndex: 1,
        explanation: 'Anioł Umiaru przelewa wodę między dwoma pucharami — symbolizuje alchemiczne łączenie przeciwieństw i równowagę.'
      },
      {
        question: 'Karta Wieży przedstawia piorun uderzający w:',
        options: ['Drzewo', 'Wieżę/koronę', 'Górę', 'Morze'],
        correctIndex: 1,
        explanation: 'Piorun uderza w koronę wieży, strącając ją — symbolizuje nagłe zniszczenie fałszywych przekonań i ego.'
      },
      {
        question: 'Ile gwiazd widnieje na karcie Gwiazdy w RWS?',
        options: ['5', '7', '8', '12'],
        correctIndex: 2,
        explanation: 'Na karcie Gwiazdy widnieje 8 gwiazd — jedna duża żółta i 7 mniejszych białych.'
      },
      {
        question: 'Jakie zwierzęta pojawiają się na karcie Księżyca?',
        options: ['Koty i sowy', 'Pies i wilk oraz rak', 'Nietoperze', 'Konie'],
        correctIndex: 1,
        explanation: 'Na karcie Księżyca widzimy psa (udomowiony umysł), wilka (dziki instynkt) i raka (podświadomość wyłaniającą się z wody).'
      },
      {
        question: 'Co symbolizuje dziecko na karcie Słońca?',
        options: ['Naiwność', 'Czystą radość, niewinność i nowy początek', 'Niedojrzałość', 'Smutek'],
        correctIndex: 1,
        explanation: 'Dziecko na białym koniu symbolizuje czystą radość, niewinność, wolność i nowe życie w blasku świadomości.'
      },
      {
        question: 'Na karcie Sądu widzimy postacie wstające z:',
        options: ['Łóżek', 'Grobów/trumien', 'Wody', 'Ognia'],
        correctIndex: 1,
        explanation: 'Postacie wstają z grobów na dźwięk trąby anielskiej — symbolizuje to duchowe przebudzenie i powołanie.'
      },
      {
        question: 'Tańcząca postać na karcie Świata jest otoczona:',
        options: ['Gwiazdami', 'Wieńcem laurowym', 'Ogniem', 'Wodą'],
        correctIndex: 1,
        explanation: 'Tańcząca postać na karcie Świata jest otoczona wieńcem — symbolem spełnienia, zwycięstwa i zamkniętego cyklu.'
      },
      {
        question: 'Karta Wisielca jest astrologicznie powiązana z:',
        options: ['Marsem', 'Neptunem', 'Saturnem', 'Jowiszem'],
        correctIndex: 1,
        explanation: 'Wisielec jest tradycyjnie przypisany do Neptuna — poświęcenie, transcendencja, zmiana perspektywy.'
      },
      {
        question: 'Karta Śmierci jest astrologicznie powiązana ze znakiem:',
        options: ['Baran', 'Rak', 'Skorpion', 'Ryby'],
        correctIndex: 2,
        explanation: 'Karta Śmierci jest powiązana ze Skorpionem — transformacja, odrodzenie, cykl śmierci i narodzin.'
      }
    ],
    practicalTasks: [
      {
        title: 'Mapa Podróży Głupca',
        description: 'Stwórz wizualną mapę 22 Wielkich Arkan jako podróży życiowej.',
        steps: [
          'Rozłóż 22 Wielkie Arkana w kolejności od 0 do XXI.',
          'Podziel je na trzy rzędy po 7 kart (plus Głupiec).',
          'Zidentyfikuj trzy fazy podróży: świadomość zewnętrzna, wewnętrzna i kosmiczna.',
          'Zapisz, w którym miejscu podróży czujesz się teraz.'
        ]
      },
      {
        title: 'Praca z "trudnymi" kartami',
        description: 'Zmierz się ze strachem przed Wieżą, Śmiercią i Diabłem.',
        steps: [
          'Wybierz kartę, która Cię najbardziej niepokoi (Wieża, Śmierć lub Diabeł).',
          'Zapisz wszystkie skojarzenia i lęki związane z tą kartą.',
          'Poszukaj pozytywnych aspektów i lekcji tej karty.',
          'Przypomnij sobie sytuację z życia, w której "energia" tej karty przyniosła pozytywną zmianę.'
        ]
      }
    ],
    caseStudy: {
      title: 'Klient boi się karty Śmierci',
      scenario: 'Tomek wyciąga kartę Śmierci w czytaniu. Blednie i pyta: "Czy to znaczy, że umrę?". Jest wyraźnie przestraszony.',
      questions: [
        'Jak uspokoić Tomka i wyjaśnić symbolikę karty?',
        'Jakie przykłady transformacji możesz podać?',
        'Jak zapobiegać takim sytuacjom w przyszłych sesjach?'
      ],
      sampleAnalysis: 'Należy natychmiast uspokoić Tomka — karta Śmierci prawie nigdy nie oznacza fizycznej śmierci. Symbolizuje transformację: koniec związku, zmianę pracy, porzucenie starych nawyków. Dobrze jest mieć przygotowane wstępne wyjaśnienie "trudnych" kart na początku sesji, aby zapobiegać panice.'
    },
    reflection: 'Przejdź mentalnie przez wszystkie 22 Wielkie Arkana. Która karta opisuje Twoje obecne wyzwanie? Która wskazuje na rozwiązanie? Zapisz swoje odpowiedzi i uzasadnij wybór.'
  },
  {
    afterLesson: 25,
    moduleIndex: 5,
    title: 'Ćwiczenia: Małe Arkana – Różdżki i Puchary',
    quiz: [
      {
        question: 'Maść Różdżek odpowiada żywiołowi:',
        options: ['Wody', 'Ziemi', 'Ognia', 'Powietrza'],
        correctIndex: 2,
        explanation: 'Różdżki odpowiadają żywiołowi Ognia — pasja, energia, twórczość i ambicja.'
      },
      {
        question: 'As Pucharów symbolizuje:',
        options: ['Koniec emocji', 'Nowy początek emocjonalny lub duchowy', 'Smutek i żałobę', 'Finansowy zysk'],
        correctIndex: 1,
        explanation: 'As Pucharów to nowy początek w sferze emocji — nowa miłość, duchowe przebudzenie, inspiracja.'
      },
      {
        question: 'Trójka Pucharów tradycyjnie przedstawia:',
        options: ['Samotną kobietę', 'Trzy osoby wznoszące toast', 'Trzy puchary na ołtarzu', 'Tonącego mężczyznę'],
        correctIndex: 1,
        explanation: 'Trójka Pucharów to karta celebracji, przyjaźni i wspólnoty — trzy postacie świętują razem.'
      },
      {
        question: 'Piątka Pucharów symbolizuje:',
        options: ['Radość i spełnienie', 'Żałobę, stratę, ale też nadzieję', 'Podróż morską', 'Bogactwo materialne'],
        correctIndex: 1,
        explanation: 'Na Piątce Pucharów postać opłakuje rozlane puchary, ale dwa stoją za nią — symbol straty, ale i tego, co pozostaje.'
      },
      {
        question: 'Dziesiątka Różdżek w pozycji prostej oznacza:',
        options: ['Lekką pracę', 'Przeciążenie, zbyt wiele obowiązków', 'Wakacje', 'Sukces bez wysiłku'],
        correctIndex: 1,
        explanation: 'Dziesiątka Różdżek to karta przeciążenia — postać dźwiga 10 ciężkich różdżek, symbolizując nadmiar obowiązków.'
      },
      {
        question: 'As Różdżek symbolizuje:',
        options: ['Zakończenie projektu', 'Nowy impuls twórczy, inspirację i potencjał', 'Wyczerpanie energii', 'Rutynę i monotonię'],
        correctIndex: 1,
        explanation: 'As Różdżek to iskra nowego pomysłu, twórcza inspiracja i potencjał do działania.'
      },
      {
        question: 'Szóstka Pucharów nawiązuje do:',
        options: ['Przyszłości', 'Wspomnień z przeszłości i nostalgii', 'Aktualnych problemów', 'Podróży zagranicznych'],
        correctIndex: 1,
        explanation: 'Szóstka Pucharów to karta nostalgii, wspomnień z dzieciństwa i przeszłości.'
      },
      {
        question: 'Czwórka Różdżek przedstawia:',
        options: ['Pogrzeb', 'Celebrację i stabilność', 'Kłótnię', 'Podróż'],
        correctIndex: 1,
        explanation: 'Czwórka Różdżek to karta celebracji, stabilności i świętowania osiągnięcia — baldachim z różdżek i radosna procesja.'
      },
      {
        question: 'Siódemka Pucharów przedstawia postać stojącą przed:',
        options: ['Siedmioma gwiazdami', 'Siedmioma pucharami z wizjami', 'Siedmioma drzwiami', 'Siedmioma osobami'],
        correctIndex: 1,
        explanation: 'Siódemka Pucharów pokazuje osobę stojącą przed siedmioma pucharami wypełnionymi wizjami — symbol marzeń, wyborów i iluzji.'
      },
      {
        question: 'Piątka Różdżek symbolizuje:',
        options: ['Harmonię w grupie', 'Rywalizację, konflikt i walkę o pozycję', 'Odpoczynek od pracy', 'Duchowe oświecenie'],
        correctIndex: 1,
        explanation: 'Piątka Różdżek to karta rywalizacji, konfliktu i zdrowej konkurencji — pięć osób walczy różdżkami.'
      },
      {
        question: 'Dwójka Pucharów symbolizuje:',
        options: ['Samotność', 'Partnerstwo, wzajemność i połączenie', 'Konflikt', 'Podróż'],
        correctIndex: 1,
        explanation: 'Dwójka Pucharów to karta partnerstwa — wzajemna wymiana uczuć, harmonia w relacji i współpraca.'
      },
      {
        question: 'Ósemka Różdżek symbolizuje:',
        options: ['Stagnację', 'Szybki ruch, postęp i wiadomości w drodze', 'Zakończenie', 'Konflikt'],
        correctIndex: 1,
        explanation: 'Ósemka Różdżek przedstawia osiem różdżek lecących przez powietrze — symbolizuje szybki postęp, wiadomości i dynamikę.'
      },
      {
        question: 'Czwórka Pucharów przedstawia postać:',
        options: ['Świętującą', 'Siedzącą pod drzewem, ignorującą ofiarowany puchar', 'Pływającą', 'Tańczącą'],
        correctIndex: 1,
        explanation: 'Na Czwórce Pucharów postać siedzi zamknięta w sobie, nie zauważając pucharu oferowanego przez rękę z chmury — apatia i przegapione szanse.'
      },
      {
        question: 'Dziewiątka Pucharów jest znana jako karta:',
        options: ['Smutku', 'Spełnienia życzeń', 'Konfliktu', 'Podróży'],
        correctIndex: 1,
        explanation: 'Dziewiątka Pucharów to "karta życzeń" — satysfakcja, spełnienie marzeń i zadowolenie emocjonalne.'
      },
      {
        question: 'Dziesiątka Pucharów symbolizuje:',
        options: ['Rozpad rodziny', 'Harmonię rodzinną, szczęście i emocjonalne spełnienie', 'Samotność', 'Podróż'],
        correctIndex: 1,
        explanation: 'Dziesiątka Pucharów to tęcza nad szczęśliwą rodziną — pełnia emocjonalnego spełnienia i radość domowa.'
      },
      {
        question: 'Dwójka Różdżek symbolizuje:',
        options: ['Brak planów', 'Planowanie, decyzje i patrzenie w przyszłość', 'Zakończenie projektu', 'Odpoczynek'],
        correctIndex: 1,
        explanation: 'Dwójka Różdżek to postać trzymająca kulę ziemską, patrząca w dal — symbolizuje planowanie, ambicję i wizję przyszłości.'
      },
      {
        question: 'Trójka Różdżek przedstawia:',
        options: ['Kłótnię', 'Postać patrzącą na statki — ekspansję i handel', 'Trzy różdżki w ogniu', 'Trzech wojowników'],
        correctIndex: 1,
        explanation: 'Trójka Różdżek to postać obserwująca statki na morzu — symbolizuje ekspansję, handel i realizację planów.'
      },
      {
        question: 'Siódemka Różdżek przedstawia postać:',
        options: ['Odpoczywającą', 'Broniącą pozycji na wzgórzu', 'Uciekającą', 'Modlącą się'],
        correctIndex: 1,
        explanation: 'Na Siódemce Różdżek postać dzielnie broni swojej pozycji na wzgórzu przed sześcioma różdżkami — odwaga i determinacja.'
      },
      {
        question: 'Ósemka Pucharów przedstawia postać:',
        options: ['Świętującą', 'Odchodzącą od ułożonych pucharów w góry', 'Pijącą z pucharu', 'Śpiącą'],
        correctIndex: 1,
        explanation: 'Na Ósemce Pucharów postać odchodzi od ośmiu ułożonych pucharów ku górom — porzucenie tego, co znane, w poszukiwaniu głębszego sensu.'
      },
      {
        question: 'Szóstka Różdżek tradycyjnie przedstawia:',
        options: ['Bitwę', 'Triumfalną procesję zwycięzcy', 'Pogrzeb', 'Rynek'],
        correctIndex: 1,
        explanation: 'Szóstka Różdżek to zwycięski jeździec w wieńcu laurowym — triumf, uznanie i publiczny sukces.'
      }
    ],
    practicalTasks: [
      {
        title: 'Opowieść Asa do Dziesiątki',
        description: 'Ułóż karty jednej masti (Różdżki lub Puchary) od Asa do 10 i opowiedz historię.',
        steps: [
          'Wybierz maść Różdżek lub Pucharów.',
          'Ułóż karty od Asa do 10 w rzędzie.',
          'Opowiedz lub zapisz historię, którą widzisz w progresji kart.',
          'Jak zmienia się energia od Asa (początek) do Dziesiątki (zakończenie)?'
        ]
      },
      {
        title: 'Żywioły w codziennym życiu',
        description: 'Identyfikuj przejawy żywiołu Ognia i Wody w swoim życiu.',
        steps: [
          'Przez 3 dni zapisuj sytuacje, w których czujesz "ogień" (pasję, energię, gniew).',
          'Zapisuj też sytuacje "wodne" (emocje, intuicję, współczucie).',
          'Porównaj — który żywioł dominuje w Twoim życiu?',
          'Jak możesz lepiej zrównoważyć oba żywioły?'
        ]
      }
    ],
    caseStudy: {
      title: 'Czytanie o relacjach',
      scenario: 'Ola pyta o swoją relację z partnerem. W pozycji "uczucia partnera" wypada Piątka Pucharów, a w pozycji "przyszłość relacji" — As Pucharów.',
      questions: [
        'Jak interpretujesz Piątkę Pucharów jako uczucia partnera?',
        'Co sugeruje As Pucharów w pozycji przyszłości?',
        'Jak przedstawić tę interpretację Oli w sposób wspierający?'
      ],
      sampleAnalysis: 'Piątka Pucharów sugeruje, że partner może przeżywać żałobę lub rozczarowanie — koncentruje się na tym, co stracone, nie widząc tego, co wciąż ma. As Pucharów w przyszłości wskazuje na potencjał nowego otwarcia emocjonalnego. Interpretacja powinna być wspierająca — podkreślić, że jest szansa na odnowienie relacji, ale wymaga to pracy obu stron.'
    },
    reflection: 'Który z żywiołów — Ogień (Różdżki) czy Woda (Puchary) — jest Ci bliższy? Jak to wpływa na Twoje interpretacje kart z tych masti? Czy zauważasz uprzedzenia w czytaniu?'
  },
  {
    afterLesson: 30,
    moduleIndex: 6,
    title: 'Ćwiczenia: Małe Arkana – Miecze i Pentakle',
    quiz: [
      {
        question: 'Maść Mieczy odpowiada żywiołowi:',
        options: ['Ognia', 'Wody', 'Powietrza', 'Ziemi'],
        correctIndex: 2,
        explanation: 'Miecze to żywioł Powietrza — myśli, komunikacja, konflikty i decyzje intelektualne.'
      },
      {
        question: 'Pentakle (Monety) odpowiadają żywiołowi:',
        options: ['Ognia', 'Powietrza', 'Wody', 'Ziemi'],
        correctIndex: 3,
        explanation: 'Pentakle to żywioł Ziemi — materia, finanse, zdrowie, praca i fizyczny świat.'
      },
      {
        question: 'Dziesiątka Mieczy tradycyjnie przedstawia:',
        options: ['Postać z 10 mieczami w plecach', 'Rycerza na koniu', 'Tancerza z mieczami', 'Kowala kującego miecze'],
        correctIndex: 0,
        explanation: 'Dziesiątka Mieczy to jedna z najtrudniejszych kart — postać leży z 10 mieczami wbitymi w plecy, symbolizując dno, ale i koniec cierpienia.'
      },
      {
        question: 'As Pentakli symbolizuje:',
        options: ['Bankructwo', 'Nowy materialny początek i możliwość', 'Koniec kariery', 'Duchowe oświecenie'],
        correctIndex: 1,
        explanation: 'As Pentakli to nowa szansa materialna — oferta pracy, inwestycja, poprawa zdrowia.'
      },
      {
        question: 'Trójka Mieczy przedstawia:',
        options: ['Trzy osoby rozmawiające', 'Serce przebite trzema mieczami', 'Trzy miecze w skale', 'Rycerza z trzema mieczami'],
        correctIndex: 1,
        explanation: 'Trójka Mieczy to ból serca, smutek i cierpienie — serce przebite trzema mieczami.'
      },
      {
        question: 'Dziewiątka Pentakli symbolizuje:',
        options: ['Biedę i niedostatek', 'Niezależność, luksus i samowystarczalność', 'Szybkie bogacenie się', 'Hazard'],
        correctIndex: 1,
        explanation: 'Dziewiątka Pentakli to karta dostatku, luksusu i niezależności materialnej — kobieta w pięknym ogrodzie.'
      },
      {
        question: 'Czwórka Mieczy oznacza:',
        options: ['Wojnę', 'Odpoczynek, regenerację i wycofanie', 'Aktywną walkę', 'Podróż mentalną'],
        correctIndex: 1,
        explanation: 'Czwórka Mieczy to odpoczynek i regeneracja — postać leży w pozycji medytacyjnej z trzema mieczami na ścianie.'
      },
      {
        question: 'Piątka Pentakli tradycyjnie przedstawia:',
        options: ['Bogacza na tronie', 'Dwoje ubogich ludzi w śnieżycy', 'Pięć monet w skarbcu', 'Kupca na targu'],
        correctIndex: 1,
        explanation: 'Piątka Pentakli to karta ubóstwa, wykluczenia i trudności materialnych — dwoje ludzi w śniegu obok kościoła.'
      },
      {
        question: 'Siódemka Mieczy symbolizuje:',
        options: ['Uczciwość', 'Strategię, podstęp lub spryt', 'Odwagę w walce', 'Poddanie się'],
        correctIndex: 1,
        explanation: 'Siódemka Mieczy to karta strategii, sprytu, a czasem podstępu — postać wynosi miecze z obozu wroga.'
      },
      {
        question: 'Dziesiątka Pentakli symbolizuje:',
        options: ['Samotność', 'Bogactwo rodzinne, dziedzictwo i trwałość', 'Szybki zysk', 'Ryzykowne inwestycje'],
        correctIndex: 1,
        explanation: 'Dziesiątka Pentakli to karta rodzinnego bogactwa, dziedzictwa i trwałego dorobku pokoleń.'
      },
      {
        question: 'Dwójka Mieczy przedstawia postać:',
        options: ['Walczącą', 'Z zawiązanymi oczami trzymającą dwa skrzyżowane miecze', 'Biegnącą', 'Medytującą'],
        correctIndex: 1,
        explanation: 'Dwójka Mieczy to postać z zawiązanymi oczami balansująca dwa miecze — symbolizuje pat, trudny wybór i potrzebę obiektywności.'
      },
      {
        question: 'Szóstka Mieczy tradycyjnie przedstawia:',
        options: ['Bitwę', 'Postać w łodzi płynącą przez wodę', 'Tańczących ludzi', 'Wieżę'],
        correctIndex: 1,
        explanation: 'Szóstka Mieczy to postać w łodzi z sześcioma mieczami — przejście, podróż i oddalanie się od trudności.'
      },
      {
        question: 'Ósemka Mieczy przedstawia:',
        options: ['Wojownika', 'Związaną i oślepioną postać otoczoną mieczami', 'Tancerkę', 'Kupca'],
        correctIndex: 1,
        explanation: 'Ósemka Mieczy to postać związana i otoczona mieczami — uwięzienie, ograniczenie i poczucie bezradności (często samodzielnie nałożone).'
      },
      {
        question: 'Dziewiątka Mieczy jest znana jako karta:',
        options: ['Radości', 'Niepokoju, bezsenności i lęku', 'Podróży', 'Sukcesu'],
        correctIndex: 1,
        explanation: 'Dziewiątka Mieczy to postać siedząca w łóżku z głową w dłoniach — symbol niepokoju, bezsenności i dręczących myśli.'
      },
      {
        question: 'Dwójka Pentakli przedstawia:',
        options: ['Bogacza', 'Postać żonglującą dwoma monetami w znaku nieskończoności', 'Kupca', 'Rolnika'],
        correctIndex: 1,
        explanation: 'Dwójka Pentakli to postać żonglująca — symbolizuje równoważenie zasobów, adaptację i elastyczność.'
      },
      {
        question: 'Trójka Pentakli tradycyjnie przedstawia:',
        options: ['Trzech kupców', 'Rzemieślnika pracującego w katedrze', 'Trzech mnichów', 'Trzy monety na stole'],
        correctIndex: 1,
        explanation: 'Trójka Pentakli to rzemieślnik rzeźbiący w katedrze pod nadzorem architekta i mnicha — współpraca, rzemiosło i mistrzostwo.'
      },
      {
        question: 'Czwórka Pentakli przedstawia postać:',
        options: ['Dzielącą się złotem', 'Kurczowo trzymającą monetę na głowie, siedząc na dwóch', 'Kupującą', 'Modlącą się'],
        correctIndex: 1,
        explanation: 'Czwórka Pentakli to postać kurczowo trzymająca swoje monety — nadmierna oszczędność, strach przed utratą i materializm.'
      },
      {
        question: 'Siódemka Pentakli przedstawia:',
        options: ['Kupca na targu', 'Rolnika opierającego się na motyce, patrzącego na krzewy z monetami', 'Złodzieja', 'Króla'],
        correctIndex: 1,
        explanation: 'Siódemka Pentakli to rolnik oceniający swoje plony — cierpliwość, ocena wyników i długoterminowa inwestycja.'
      },
      {
        question: 'Ósemka Pentakli przedstawia:',
        options: ['Odpoczywającego', 'Rzemieślnika pilnie rzeźbiącego monety', 'Kupca', 'Podróżnika'],
        correctIndex: 1,
        explanation: 'Ósemka Pentakli to rzemieślnik pilnie pracujący nad monetami — oddanie, doskonalenie umiejętności i pracowitość.'
      },
      {
        question: 'As Mieczy symbolizuje:',
        options: ['Porażkę mentalną', 'Nowy intelektualny początek, jasność i prawdę', 'Koniec myślenia', 'Emocjonalne otwarcie'],
        correctIndex: 1,
        explanation: 'As Mieczy to przebicie — nowy intelektualny przełom, jasność umysłu, prawda i zwycięstwo idei.'
      }
    ],
    practicalTasks: [
      {
        title: 'Porównanie czterech Asów',
        description: 'Połóż cztery Asy obok siebie i porównaj ich energię.',
        steps: [
          'Wyłóż Asy Różdżek, Pucharów, Mieczy i Pentakli.',
          'Dla każdego Asa zapisz: żywioł, sferę życia, emocję i kolor dominujący.',
          'Wylosuj jeden As "na dziś" — jak jego energia może wpłynąć na Twój dzień?',
          'Wieczorem oceń trafność interpretacji.'
        ]
      },
      {
        title: 'Narracja Mieczy',
        description: 'Ułóż Miecze od Asa do 10 i opowiedz historię umysłu.',
        steps: [
          'Rozłóż karty Mieczy od Asa do Dziesiątki.',
          'Opisz podróż mentalną, jaką widzisz w progresji.',
          'Gdzie jest punkt zwrotny? Gdzie dno?',
          'Jak historia Mieczy różni się od historii Pucharów?'
        ]
      }
    ],
    caseStudy: {
      title: 'Czytanie o finansach',
      scenario: 'Piotr pyta o swoją sytuację finansową. Wyciąga Piątkę Pentakli w teraźniejszości i Dziewiątkę Pentakli w przyszłości.',
      questions: [
        'Jak interpretujesz tę progresję od Piątki do Dziewiątki?',
        'Jakie praktyczne wskazówki możesz dać Piotrowi?',
        'Jakich kart szukałbyś jako dodatkowego kontekstu?'
      ],
      sampleAnalysis: 'Przejście od Piątki do Dziewiątki Pentakli to bardzo obiecujący sygnał — od trudności materialnych do dostatku i niezależności. Wskazuje, że obecne problemy są tymczasowe, ale wymagają wysiłku. Warto zapytać, jakie zasoby Piotr pomija (jak postacie na Piątce Pentakli nie widzą kościoła za sobą). Jako kontekst warto wyciągnąć kartę "rady" — co przyspieszy tę transformację.'
    },
    reflection: 'Która maść Małych Arkan jest dla Ciebie najtrudniejsza w interpretacji? Dlaczego? Czy ma to związek z Twoim osobistym stosunkiem do danego żywiołu?'
  },
  {
    afterLesson: 35,
    moduleIndex: 7,
    title: 'Ćwiczenia: Karty dworskie',
    quiz: [
      {
        question: 'Karty dworskie mogą reprezentować:',
        options: ['Wyłącznie inne osoby', 'Osoby, aspekty osobowości lub sytuacje', 'Wyłącznie wydarzenia', 'Wyłącznie uczucia'],
        correctIndex: 1,
        explanation: 'Karty dworskie są wielowarstwowe — mogą oznaczać realne osoby, aspekty naszej osobowości lub jakość energii w sytuacji.'
      },
      {
        question: 'Paź tradycyjnie symbolizuje:',
        options: ['Mistrzostwo i władzę', 'Wiadomość, ucznia lub nowy początek', 'Dojrzałość i doświadczenie', 'Autorytet i kontrolę'],
        correctIndex: 1,
        explanation: 'Paź to młoda energia — uczeń, wiadomość, nowy początek lub ciekawość.'
      },
      {
        question: 'Rycerz reprezentuje energię:',
        options: ['Statyczną i spokojną', 'Dynamiczną, działanie i ruch', 'Pasywną i refleksyjną', 'Destrukcyjną'],
        correctIndex: 1,
        explanation: 'Rycerze to energia w ruchu — akcja, pościg, podróż, dynamiczne działanie.'
      },
      {
        question: 'Królowa w Tarocie symbolizuje:',
        options: ['Zewnętrzną władzę', 'Wewnętrzne opanowanie żywiołu, receptywność', 'Bierność i słabość', 'Wyłącznie kobiety'],
        correctIndex: 1,
        explanation: 'Królowa reprezentuje wewnętrzne opanowanie żywiołu — receptywna, intuicyjna mądrość.'
      },
      {
        question: 'Król w Tarocie reprezentuje:',
        options: ['Wyłącznie mężczyzn', 'Zewnętrzne opanowanie żywiołu, autorytet', 'Dziecięcą radość', 'Podróże i przygody'],
        correctIndex: 1,
        explanation: 'Król to zewnętrzne opanowanie żywiołu — autorytet, doświadczenie i zdolność zarządzania.'
      },
      {
        question: 'Rycerz Pucharów jest kojarzony z:',
        options: ['Agresywnym wojownikiem', 'Romantykiem, artystą i marzycielskim kochankiem', 'Surowym dyktatorem', 'Chciwym kupcem'],
        correctIndex: 1,
        explanation: 'Rycerz Pucharów to romantyk, artysta — niesie puchar jak Świętego Graala, podążając za marzeniami serca.'
      },
      {
        question: 'Królowa Mieczy symbolizuje:',
        options: ['Emocjonalną wrażliwość', 'Jasność umysłu, niezależność i bezpośredniość', 'Materialny sukces', 'Twórczą pasję'],
        correctIndex: 1,
        explanation: 'Królowa Mieczy to mistrzyni intelektu — jasna komunikacja, niezależność myślenia i bezpośredniość.'
      },
      {
        question: 'Paź Pentakli najczęściej oznacza:',
        options: ['Wiadomość o finansach lub nową szansę materialną', 'Konflikty rodzinne', 'Podróże duchowe', 'Koniec nauki'],
        correctIndex: 0,
        explanation: 'Paź Pentakli to wiadomość finansowa, nowa szansa edukacyjna lub początek praktycznego projektu.'
      },
      {
        question: 'Ile kart dworskich jest w całej talii?',
        options: ['8', '12', '16', '20'],
        correctIndex: 2,
        explanation: '16 kart dworskich: 4 masti × 4 rangi (Paź, Rycerz, Królowa, Król).'
      },
      {
        question: 'Król Różdżek symbolizuje osobę:',
        options: ['Zimną i wyrachowaną', 'Charyzmatyczną, wizjonerską i przedsiębiorczą', 'Cichą i wycofaną', 'Niezdecydowaną'],
        correctIndex: 1,
        explanation: 'Król Różdżek to lider z wizją — charyzmatyczny, odważny, przedsiębiorczy, inspirujący innych.'
      },
      {
        question: 'Rycerz Różdżek symbolizuje:',
        options: ['Ostrożność', 'Impulsywną akcję, pasję i przygodę', 'Nudę', 'Wycofanie'],
        correctIndex: 1,
        explanation: 'Rycerz Różdżek to ogień ognia — impulsywny, pełen pasji, gotowy do natychmiastowego działania i przygody.'
      },
      {
        question: 'Rycerz Mieczy symbolizuje:',
        options: ['Spokojną refleksję', 'Szybkie, zdecydowane działanie intelektualne', 'Lenistwo', 'Emocjonalność'],
        correctIndex: 1,
        explanation: 'Rycerz Mieczy pędzi na koniu z uniesionym mieczem — symbolizuje szybkie działanie, ambicję i determinację umysłową.'
      },
      {
        question: 'Rycerz Pentakli symbolizuje:',
        options: ['Pośpiech', 'Cierpliwy, metodyczny postęp ku celowi', 'Lekkomyślność', 'Duchowość'],
        correctIndex: 1,
        explanation: 'Rycerz Pentakli jedzie powoli na ciężkim koniu — symbolizuje cierpliwy, wytrwały i metodyczny postęp w sprawach materialnych.'
      },
      {
        question: 'Królowa Pucharów jest uważana za kartę:',
        options: ['Chłodnej logiki', 'Najgłębszej empatii i intuicji emocjonalnej', 'Materialnego sukcesu', 'Konfliktu'],
        correctIndex: 1,
        explanation: 'Królowa Pucharów to mistrzyni empatii — głęboka intuicja emocjonalna, współczucie i zrozumienie uczuć.'
      },
      {
        question: 'Królowa Różdżek symbolizuje osobę:',
        options: ['Zimną i wycofaną', 'Ciepłą, charyzmatyczną i pełną energii twórczej', 'Niezdecydowaną', 'Materialną'],
        correctIndex: 1,
        explanation: 'Królowa Różdżek to kobieta pełna ciepła i energii — charyzmatyczna, twórcza, niezależna i inspirująca.'
      },
      {
        question: 'Królowa Pentakli symbolizuje:',
        options: ['Duchowość', 'Praktyczną opiekuńczość, stabilność i dostatek', 'Intelektualną analizę', 'Impulsywność'],
        correctIndex: 1,
        explanation: 'Królowa Pentakli to opiekunka domu — praktyczna, zasobna, troskliwa i związana z naturą i obfitością.'
      },
      {
        question: 'Król Pucharów symbolizuje:',
        options: ['Brak emocji', 'Emocjonalną dojrzałość, dyplomację i spokojną mądrość', 'Agresję', 'Impulsywność'],
        correctIndex: 1,
        explanation: 'Król Pucharów to dojrzały władca emocji — dyplomata, doradca, spokojny i opanowany w uczuciach.'
      },
      {
        question: 'Król Mieczy symbolizuje:',
        options: ['Emocjonalność', 'Autorytet intelektualny, sprawiedliwość i jasny osąd', 'Lenistwo', 'Twórczą pasję'],
        correctIndex: 1,
        explanation: 'Król Mieczy to mistrz intelektu — sprawiedliwy, analityczny, autorytatywny w myśleniu i komunikacji.'
      },
      {
        question: 'Król Pentakli symbolizuje:',
        options: ['Ubóstwo', 'Materialny sukces, stabilność i mądre zarządzanie', 'Duchowe poszukiwania', 'Impulsywne wydatki'],
        correctIndex: 1,
        explanation: 'Król Pentakli to lider w sprawach materialnych — bogaty, stabilny, praktyczny i mądrze zarządzający zasobami.'
      },
      {
        question: 'Paź Pucharów symbolizuje:',
        options: ['Doświadczonego tarocistę', 'Nowe uczucie, ofertę miłosną lub twórczą inspirację', 'Zakończenie relacji', 'Konflikt'],
        correctIndex: 1,
        explanation: 'Paź Pucharów to młody posłaniec emocji — nowe uczucie, romantyczna propozycja lub twórcza iskra inspiracji.'
      }
    ],
    practicalTasks: [
      {
        title: 'Portrety dworskie',
        description: 'Przypisz karty dworskie do osób, które znasz.',
        steps: [
          'Wyłóż wszystkie 16 kart dworskich.',
          'Przypisz 4 z nich do osób z Twojego życia — kto pasuje?',
          'Zapisz dlaczego dana karta pasuje do danej osoby.',
          'Którą kartę dworską wybrałbyś/wybrałabyś dla siebie?'
        ]
      },
      {
        title: 'Hierarchia żywiołów',
        description: 'Porównaj cztery rangi w jednej masti.',
        steps: [
          'Wybierz jedną maść i ułóż Pazia, Rycerza, Królową i Króla.',
          'Opisz, jak dojrzewa energia żywiołu od Pazia do Króla.',
          'Podaj po jednym przykładzie z życia dla każdej rangi.',
          'Jak ta progresja odnosi się do Twojego rozwoju?'
        ]
      }
    ],
    caseStudy: {
      title: 'Dużo kart dworskich w rozkładzie',
      scenario: 'W rozkładzie Krzyża Celtyckiego dla Magdy pojawiają się 4 karty dworskie: Królowa Pucharów, Rycerz Mieczy, Paź Różdżek i Król Pentakli. Magda pyta o relacje w pracy.',
      questions: [
        'Co oznacza duża liczba kart dworskich w rozkładzie?',
        'Jak zidentyfikować, która karta to Magda, a które to inne osoby?',
        'Jak energetyczne interakcje między tymi kartami wpływają na interpretację?'
      ],
      sampleAnalysis: 'Dominacja kart dworskich wskazuje, że sytuacja Magdy zależy głównie od dynamiki międzyludzkiej. Królowa Pucharów to prawdopodobnie sama Magda (empatyczna, emocjonalna). Rycerz Mieczy może być agresywnym współpracownikiem, Paź Różdżek — nowym stażystą z pomysłami, a Król Pentakli — stabilnym szefem. Interpretacja powinna skupić się na relacjach i komunikacji między tymi energiami.'
    },
    reflection: 'Którą kartą dworską jesteś najczęściej? Czy zmienia się to w zależności od sytuacji? Przypomnij sobie moment, gdy byłeś/aś Paziem (początkujący) i Królem/Królową (ekspert) — jak się różniły te doświadczenia?'
  },
  {
    afterLesson: 40,
    moduleIndex: 8,
    title: 'Ćwiczenia: Karty odwrócone i numerologia',
    quiz: [
      {
        question: 'Karta odwrócona może oznaczać:',
        options: ['Zawsze coś złego', 'Zablokowaną, opóźnioną lub uwewnętrznioną energię karty', 'Zawsze coś dobrego', 'To samo co karta prosta'],
        correctIndex: 1,
        explanation: 'Odwrócenie może wskazywać na blokadę, opóźnienie, uwewnętrznienie lub osłabienie energii karty — nie zawsze jest negatywne.'
      },
      {
        question: 'Jakie są główne podejścia do interpretacji kart odwróconych?',
        options: ['Jest tylko jedno podejście', 'Blokada, przeciwieństwo, uwewnętrznienie, opóźnienie', 'Odwrócone karty się ignoruje', 'Odwrócone oznaczają zawsze chorobę'],
        correctIndex: 1,
        explanation: 'Istnieje kilka podejść: karta jako blokada energii, przeciwieństwo, uwewnętrznienie lub opóźnienie manifestacji.'
      },
      {
        question: 'Numer 1 (As) w numerologii Tarota symbolizuje:',
        options: ['Zakończenie', 'Początek, potencjał i jedność', 'Równowagę', 'Konflikt'],
        correctIndex: 1,
        explanation: 'Jedynka/As to czysty potencjał, nasienie, początek nowego cyklu.'
      },
      {
        question: 'Numer 5 w Tarocie najczęściej symbolizuje:',
        options: ['Harmonię i spokój', 'Konflikt, zmianę i wyzwanie', 'Zakończenie cyklu', 'Materialny sukces'],
        correctIndex: 1,
        explanation: 'Piątki to karty kryzysu, konfliktu i wyzwań — zaburzenie stabilności czwórek.'
      },
      {
        question: 'Numer 10 w Tarocie oznacza:',
        options: ['Początek', 'Zakończenie cyklu i przejście do nowego', 'Połowę drogi', 'Stagnację'],
        correctIndex: 1,
        explanation: 'Dziesiątka to zakończenie cyklu danej masti — pełnia, ale i gotowość na nowy początek (1+0=1).'
      },
      {
        question: 'Czy trzeba używać kart odwróconych w czytaniu?',
        options: ['Tak, to obowiązkowe', 'Nie, to osobisty wybór czytelnika', 'Tak, inaczej czytanie jest niepełne', 'Tylko zaawansowani mogą'],
        correctIndex: 1,
        explanation: 'Używanie kart odwróconych to kwestia osobistego stylu i preferencji — wielu świetnych tarocistów ich nie używa.'
      },
      {
        question: 'Numer 3 w numerologii Tarota symbolizuje:',
        options: ['Dualizm', 'Twórczą ekspresję i wzrost', 'Zakończenie', 'Izolację'],
        correctIndex: 1,
        explanation: 'Trójka to twórcza ekspresja — synteza jedynki i dwójki, owoc, wzrost, ekspansja.'
      },
      {
        question: 'Odwrócony Słońce może oznaczać:',
        options: ['Całkowitą ciemność', 'Opóźnioną radość lub tymczasowy pesymizm', 'Śmierć', 'To samo co proste Słońce'],
        correctIndex: 1,
        explanation: 'Odwrócone Słońce nie jest katastrofą — może wskazywać na chwilowy pesymizm, opóźnioną radość lub wewnętrzne szczęście.'
      },
      {
        question: 'Numer 7 w Tarocie jest związany z:',
        options: ['Stabilnością', 'Refleksją, oceną i wewnętrznym poszukiwaniem', 'Impulsywnym działaniem', 'Partnerstwem'],
        correctIndex: 1,
        explanation: 'Siódemka to karta refleksji, oceny sytuacji i wewnętrznego poszukiwania — pauza przed dalszym działaniem.'
      },
      {
        question: 'Jak tasować karty, aby otrzymać odwrócone?',
        options: ['Nie ma na to sposobu', 'Obracać losowe karty o 180° podczas tasowania', 'Kupić specjalną talię', 'Odwrócone karty pojawiają się same'],
        correctIndex: 1,
        explanation: 'Najprostszą metodą jest losowe obracanie części kart o 180° podczas tasowania lub podział i odwrócenie części talii.'
      },
      {
        question: 'Odwrócona Wieża może oznaczać:',
        options: ['To samo co prosta', 'Uniknięcie katastrofy lub wewnętrzną transformację', 'Zawsze katastrofę', 'Budowę domu'],
        correctIndex: 1,
        explanation: 'Odwrócona Wieża może wskazywać na uniknięcie nagłego zniszczenia lub wewnętrzną transformację bez dramatycznych zewnętrznych wydarzeń.'
      },
      {
        question: 'Numer 2 w numerologii Tarota symbolizuje:',
        options: ['Początek', 'Dualność, równowagę i partnerstwo', 'Zakończenie', 'Chaos'],
        correctIndex: 1,
        explanation: 'Dwójka to dualność — partnerstwo, równowaga, wybór między dwiema opcjami i współpraca.'
      },
      {
        question: 'Numer 4 w Tarocie symbolizuje:',
        options: ['Chaos', 'Stabilność, fundament i strukturę', 'Konflikty', 'Transformację'],
        correctIndex: 1,
        explanation: 'Czwórka to stabilność i fundament — porządek, bezpieczeństwo i solidna baza (jak cztery ściany domu).'
      },
      {
        question: 'Numer 6 w Tarocie symbolizuje:',
        options: ['Konflikt', 'Harmonię, komunikację i wzajemność', 'Izolację', 'Zakończenie'],
        correctIndex: 1,
        explanation: 'Szóstka to harmonia i wzajemność — dawanie i otrzymywanie, komunikacja i równowaga po kryzysie piątki.'
      },
      {
        question: 'Numer 8 w Tarocie symbolizuje:',
        options: ['Początek', 'Ruch, władzę i osiągnięcia', 'Stagnację', 'Koniec'],
        correctIndex: 1,
        explanation: 'Ósemka to ruch i władza — dynamika, postęp, siła i zbliżanie się do celu.'
      },
      {
        question: 'Numer 9 w Tarocie symbolizuje:',
        options: ['Początek', 'Bliskie zakończenie, kulminację i samotne osiągnięcie', 'Partnerstwo', 'Konflikt'],
        correctIndex: 1,
        explanation: 'Dziewiątka to prawie-zakończenie — kulminacja cyklu, samodzielne osiągnięcie i wewnętrzna pełnia.'
      },
      {
        question: 'Odwrócony Pustelnik może oznaczać:',
        options: ['Większą mądrość', 'Izolację, samotność lub odrzucenie dobrych rad', 'To samo co prosty', 'Podróż grupową'],
        correctIndex: 1,
        explanation: 'Odwrócony Pustelnik może wskazywać na nadmierną izolację, samotność lub niechęć do przyjęcia mądrości od innych.'
      },
      {
        question: 'Odwrócony Mag może symbolizować:',
        options: ['Większą moc', 'Manipulację, oszustwo lub niewykorzystany potencjał', 'To samo co prosty', 'Szczęście'],
        correctIndex: 1,
        explanation: 'Odwrócony Mag to ciemna strona umiejętności — manipulacja, oszustwo lub marnowanie talentu i potencjału.'
      },
      {
        question: 'Czy odwrócona karta jest zawsze negatywna?',
        options: ['Tak, zawsze', 'Nie — może wskazywać na uwewnętrznioną lub łagodniejszą energię', 'Tak, oznacza pecha', 'Nie ma znaczenia'],
        correctIndex: 1,
        explanation: 'Odwrócenie nie jest automatycznie negatywne — może oznaczać łagodniejszą wersję energii lub jej wewnętrzny wymiar.'
      },
      {
        question: 'Redukcja numerologiczna karty XVI (Wieża) to:',
        options: ['6', '7', '8', '1+6=7'],
        correctIndex: 1,
        explanation: 'Redukcja numerologiczna XVI: 1+6=7. Siódemka to refleksja i wewnętrzne poszukiwanie — Wieża zmusza do głębokiej refleksji.'
      }
    ],
    practicalTasks: [
      {
        title: 'Praca z odwróceniami',
        description: 'Przećwicz interpretację kart prostych i odwróconych.',
        steps: [
          'Wylosuj 5 kart z talii.',
          'Dla każdej napisz interpretację w pozycji prostej.',
          'Odwróć każdą kartę i napisz interpretację odwróconą.',
          'Porównaj — jak zmienia się przekaz karty?',
          'Którą metodę interpretacji odwróceń (blokada/przeciwieństwo/uwewnętrznienie) stosujesz intuicyjnie?'
        ]
      },
      {
        title: 'Wzorce numerologiczne',
        description: 'Znajdź wzorce numerologiczne w rozkładzie.',
        steps: [
          'Wylosuj 10 kart i ułóż je w rozkładzie.',
          'Zapisz numery wszystkich kart.',
          'Czy powtarzają się jakieś numery? Co to oznacza?',
          'Dodaj wartości numeryczne wszystkich kart i zredukuj do jednej cyfry — jaki jest "temat numerologiczny" czytania?'
        ]
      }
    ],
    caseStudy: {
      title: 'Dużo odwróconych kart',
      scenario: 'W czytaniu dla Pawła 5 z 7 kart wypada odwróconych. Paweł pyta o nowy biznes. Wśród odwróconych jest As Różdżek, Cesarz, Trójka Pentakli, Rycerz Różdżek i Gwiazda.',
      questions: [
        'Co oznacza dominacja kart odwróconych w całym rozkładzie?',
        'Jak interpretujesz odwróconego Asa Różdżek w kontekście nowego biznesu?',
        'Jaką radę dasz Pawłowi na podstawie tego rozkładu?'
      ],
      sampleAnalysis: 'Dominacja odwróceń wskazuje na wewnętrzne blokady lub niedojrzałość planu. Odwrócony As Różdżek sugeruje, że pomysł biznesowy jest jeszcze niedopracowany. Odwrócony Cesarz — brak struktury i planowania. Odwrócona Trójka Pentakli — problemy z zespołem lub umiejętnościami. Rada: nie rezygnuj z pomysłu, ale poświęć więcej czasu na przygotowanie. Energia jest tam, ale potrzebuje kanalizacji.'
    },
    reflection: 'Jaki jest Twój osobisty stosunek do kart odwróconych? Czy je używasz? Jeśli tak — która metoda interpretacji jest Ci najbliższa? Jeśli nie — dlaczego? Nie ma złej odpowiedzi.'
  },
  {
    afterLesson: 45,
    moduleIndex: 9,
    title: 'Ćwiczenia: Podstawowe rozkłady',
    quiz: [
      {
        question: 'Najprostszy rozkład Tarota to:',
        options: ['Krzyż Celtycki', 'Jedna karta', 'Gwiazda Dawida', 'Drzewo Życia'],
        correctIndex: 1,
        explanation: 'Rozkład jednej karty to najprostszy i najszybszy sposób na uzyskanie odpowiedzi — idealna karta dnia.'
      },
      {
        question: 'Rozkład trzech kart najczęściej reprezentuje:',
        options: ['Trzy życzenia', 'Przeszłość, teraźniejszość i przyszłość', 'Trzy osoby', 'Trzy problemy'],
        correctIndex: 1,
        explanation: 'Klasyczny rozkład trzech kart to Przeszłość-Teraźniejszość-Przyszłość, choć istnieją warianty (umysł-ciało-duch, sytuacja-wyzwanie-rada).'
      },
      {
        question: 'Ile kart liczy tradycyjny Krzyż Celtycki?',
        options: ['5', '7', '10', '12'],
        correctIndex: 2,
        explanation: 'Krzyż Celtycki składa się z 10 kart i jest jednym z najpopularniejszych i najbardziej kompleksowych rozkładów.'
      },
      {
        question: 'Pierwsza karta w Krzyżu Celtyckim reprezentuje:',
        options: ['Przyszłość', 'Obecną sytuację (serce sprawy)', 'Przeszłość', 'Radę'],
        correctIndex: 1,
        explanation: 'Pierwsza karta w Krzyżu Celtyckim to "serce sprawy" — centralna kwestia pytania.'
      },
      {
        question: 'Karta "krzyżująca" w Krzyżu Celtyckim oznacza:',
        options: ['Przyszłość', 'Wyzwanie lub przeszkodę', 'Marzenie pytającego', 'Przeszłość'],
        correctIndex: 1,
        explanation: 'Karta krzyżująca (numer 2) leży w poprzek pierwszej i symbolizuje wyzwanie, przeszkodę lub wpływ krzyżujący.'
      },
      {
        question: 'Przed czytaniem warto:',
        options: ['Nic nie robić', 'Sformułować jasne pytanie i oczyścić umysł', 'Zjeść obfity posiłek', 'Zaprosić jak najwięcej osób'],
        correctIndex: 1,
        explanation: 'Jasne pytanie i skupiony umysł to fundament dobrego czytania — bez tego interpretacja będzie rozmyta.'
      },
      {
        question: 'Rozkład "Podkowa" składa się z:',
        options: ['3 kart', '5 kart', '7 kart', '9 kart'],
        correctIndex: 2,
        explanation: 'Rozkład Podkowy to 7 kart ułożonych w kształt łuku — od przeszłości po wynik.'
      },
      {
        question: 'Karta znacząca (significator) to:',
        options: ['Karta losowa', 'Karta wybrana celowo do reprezentowania pytającego', 'Pierwsza karta talii', 'Ostatnia karta rozkładu'],
        correctIndex: 1,
        explanation: 'Significator to karta świadomie wybrana, aby reprezentować pytającego lub temat czytania — nie jest obowiązkowa.'
      },
      {
        question: 'Co robić, gdy karta w rozkładzie "nie ma sensu"?',
        options: ['Wyciągnąć nową kartę na jej miejsce', 'Zastanowić się głębiej lub poprosić o kartę wyjaśniającą', 'Zignorować ją', 'Zakończyć czytanie'],
        correctIndex: 1,
        explanation: 'Gdy karta wydaje się nie pasować, warto zastanowić się głębiej — może wskazywać na aspekt, który pomijamy. Można też wyciągnąć kartę wyjaśniającą.'
      },
      {
        question: 'Czy można czytać karty dla siebie?',
        options: ['Nie, to zabronione', 'Tak, ale wymaga to praktyki obiektywności', 'Tylko w sytuacjach awaryjnych', 'Tylko Wielkie Arkana'],
        correctIndex: 1,
        explanation: 'Czytanie dla siebie jest jak najbardziej możliwe i zalecane do nauki, ale wymaga praktykowania obiektywności i unikania nadinterpretacji.'
      },
      {
        question: 'Co oznacza "karta wyjaśniająca" (clarifier)?',
        options: ['Nowa talia', 'Dodatkowa karta wyciągnięta w celu pogłębienia interpretacji', 'Karta dnia', 'Signifikator'],
        correctIndex: 1,
        explanation: 'Karta wyjaśniająca (clarifier) to dodatkowa karta wyciągana, gdy jakaś pozycja w rozkładzie wymaga pogłębienia lub jest niejasna.'
      },
      {
        question: 'Rozkład "Tak/Nie" najczęściej wykorzystuje:',
        options: ['10 kart', '1 kartę z interpretacją prostej/odwróconej pozycji', 'Całą talię', '5 kart'],
        correctIndex: 1,
        explanation: 'Rozkład Tak/Nie to najczęściej jedna karta — prosta = tak, odwrócona = nie (lub analiza pozytywności/negatywności karty).'
      },
      {
        question: 'W rozkładzie "Przeszłość-Teraźniejszość-Przyszłość", karta środkowa oznacza:',
        options: ['Marzenie', 'Obecną sytuację i aktualną energię', 'Radę', 'Wynik końcowy'],
        correctIndex: 1,
        explanation: 'Środkowa karta (Teraźniejszość) reprezentuje obecną sytuację, aktualne energie i bieżące wyzwanie.'
      },
      {
        question: 'Co to jest "pozycja rady" w rozkładzie?',
        options: ['Karta, która mówi co się stanie', 'Karta wskazująca najlepsze działanie lub podejście', 'Karta przeszłości', 'Signifikator'],
        correctIndex: 1,
        explanation: 'Pozycja rady to karta sugerująca najlepszy kierunek działania lub podejście do sytuacji.'
      },
      {
        question: 'Kiedy warto użyć rozkładu jednej karty zamiast złożonego?',
        options: ['Nigdy', 'Na proste, konkretne pytania lub jako codzienna praktyka', 'Tylko na początku nauki', 'Tylko dla zaawansowanych'],
        correctIndex: 1,
        explanation: 'Rozkład jednej karty jest idealny na szybkie, konkretne pytania, jako karta dnia lub gdy potrzebujemy klarownej, prostej odpowiedzi.'
      },
      {
        question: 'Pozycja 6 w Krzyżu Celtyckim (nad kartą centralną) reprezentuje:',
        options: ['Przeszłość', 'Najbliższą przyszłość', 'Wynik końcowy', 'Strach'],
        correctIndex: 1,
        explanation: 'Pozycja 6 (nad centrum) to najbliższa przyszłość — to, co zbliża się w najbliższym czasie.'
      },
      {
        question: 'Pozycja 10 w Krzyżu Celtyckim reprezentuje:',
        options: ['Przeszłość', 'Serce sprawy', 'Wynik końcowy / potencjalną przyszłość', 'Lęki'],
        correctIndex: 2,
        explanation: 'Pozycja 10 to wynik końcowy — potencjalna przyszłość, ku której zmierzają wszystkie energie rozkładu.'
      },
      {
        question: 'Rozkład "Relacja" (relationship spread) najczęściej ma:',
        options: ['1 kartę', '3-7 kart pokazujących perspektywy obu stron', '10 kart', '22 karty'],
        correctIndex: 1,
        explanation: 'Rozkłady relacyjne zwykle mają 3-7 kart, uwzględniając perspektywy obu partnerów, ich interakcję i potencjał.'
      },
      {
        question: 'Co to jest "tasowanie intencyjne"?',
        options: ['Tasowanie bez pytania', 'Tasowanie z jasnym pytaniem/intencją w umyśle', 'Tasowanie cudzą talią', 'Tasowanie jedną ręką'],
        correctIndex: 1,
        explanation: 'Tasowanie intencyjne to praktyka tasowania kart z jasno sformułowanym pytaniem lub intencją w umyśle — podnosi jakość czytania.'
      },
      {
        question: 'Czy w jednym rozkładzie mogą pojawić się karty z tej samej masti dominujące?',
        options: ['Nie, to niemożliwe', 'Tak — dominacja masti wskazuje na przeważający temat', 'Tak, ale to błąd', 'Tylko Wielkie Arkana'],
        correctIndex: 1,
        explanation: 'Dominacja jednej masti w rozkładzie jest znacząca — wskazuje na główny temat (np. wiele Pucharów = emocje, relacje).'
      }
    ],
    practicalTasks: [
      {
        title: 'Tygodniowy Krzyż Celtycki',
        description: 'Wykonaj pełny rozkład Krzyża Celtyckiego i zinterpretuj go.',
        steps: [
          'Sformułuj jasne pytanie dotyczące obecnej sytuacji życiowej.',
          'Przetasuj karty i ułóż Krzyż Celtycki (10 kart).',
          'Zinterpretuj każdą pozycję osobno, a potem jako całość.',
          'Zapisz interpretację w dzienniku.',
          'Po tygodniu wróć do notatki i oceń trafność.'
        ]
      },
      {
        title: 'Porównanie rozkładów',
        description: 'Zadaj to samo pytanie w trzech różnych rozkładach.',
        steps: [
          'Wybierz pytanie dotyczące bieżącej sytuacji.',
          'Najpierw wyciągnij 1 kartę i zinterpretuj.',
          'Przetasuj i ułóż rozkład 3 kart.',
          'Przetasuj i ułóż Krzyż Celtycki.',
          'Porównaj — jak różne rozkłady uzupełniają obraz?'
        ]
      }
    ],
    caseStudy: {
      title: 'Pełne czytanie Krzyżem Celtyckim',
      scenario: 'Ewa pyta o kierunek kariery. W Krzyżu Celtyckim wypadają: 1) Ósemka Pentakli, 2) Siódemka Pucharów odwr., 3) Cesarzowa, 4) Wieża, 5) Rycerz Różdżek, 6) Dziesiątka Pucharów. Pozostałe 4 karty to: 7) Pustelnik, 8) Trójka Pentakli, 9) As Mieczy, 10) Świat.',
      questions: [
        'Jaki jest centralny temat tego czytania?',
        'Jak Wieża w fundamencie wpływa na sytuację?',
        'Jaki jest ostateczny wynik (karta 10 — Świat)?'
      ],
      sampleAnalysis: 'Ósemka Pentakli jako serce sprawy wskazuje na ciężką pracę i doskonalenie umiejętności. Odwrócona Siódemka Pucharów jako wyzwanie sugeruje, że Ewa musi przestać marzyć i zacząć działać. Wieża w fundamencie wskazuje na wcześniejsze traumatyczne doświadczenie zawodowe. Świat jako wynik to doskonały znak — spełnienie i zamknięcie cyklu. Całość mówi: ciężka praca się opłaci, ale trzeba odpuścić stare iluzje.'
    },
    reflection: 'Który rozkład jest Twoim ulubionym i dlaczego? Czy preferujesz prostsze (1-3 karty) czy bardziej rozbudowane (Krzyż Celtycki)? Jak to się zmienia w zależności od tematu pytania?'
  },
  {
    afterLesson: 50,
    moduleIndex: 10,
    title: 'Ćwiczenia: Praca intuicyjna',
    quiz: [
      {
        question: 'Czym różni się intuicyjne czytanie od podręcznikowego?',
        options: ['Niczym', 'Intuicyjne bazuje na osobistych wrażeniach, a nie wyuczonych znaczeniach', 'Intuicyjne jest gorsze', 'Intuicyjne ignoruje symbolikę'],
        correctIndex: 1,
        explanation: 'Intuicyjne czytanie kładzie nacisk na osobiste wrażenia, wizje i odczucia, a nie tylko na wyuczone z podręcznika znaczenia.'
      },
      {
        question: 'Medytacja z kartą polega na:',
        options: ['Zapamiętywaniu znaczeń', 'Wizualizacji wejścia w obraz karty i obserwacji', 'Modlitwie do karty', 'Spaleniu karty'],
        correctIndex: 1,
        explanation: 'Medytacja z kartą to wizualizacyjne "wejście" w obraz karty — obserwacja sceny, dialog z postaciami, odczuwanie atmosfery.'
      },
      {
        question: 'Dziennik tarotowy służy do:',
        options: ['Tylko zapisywania snów', 'Śledzenia czytań, refleksji i rozwoju intuicji', 'Rysowania kart', 'Prowadzenia kalendarza'],
        correctIndex: 1,
        explanation: 'Dziennik tarotowy to narzędzie do zapisywania czytań, refleksji, postępów i budowania osobistej bazy wiedzy.'
      },
      {
        question: 'W pracy z klientem najważniejsza jest:',
        options: ['Efektowna prezentacja', 'Empatia, etyka i szacunek dla klienta', 'Dokładne przepowiadanie przyszłości', 'Straszenie dla efektu'],
        correctIndex: 1,
        explanation: 'Empatia, etyka i szacunek to fundamenty profesjonalnej pracy z Tarotem — budują zaufanie i bezpieczeństwo klienta.'
      },
      {
        question: 'Kiedy należy odmówić czytania?',
        options: ['Nigdy', 'Gdy klient jest nieletni, w kryzysie psychicznym lub gdy naruszałoby to etykę', 'Tylko w niedziele', 'Gdy nie lubimy klienta'],
        correctIndex: 1,
        explanation: 'Tarocista powinien odmówić czytania w sytuacjach zagrożenia dobra klienta — np. osoba w kryzysie potrzebuje terapeuty, nie tarocisty.'
      },
      {
        question: 'Jak rozwijać intuicję tarotową?',
        options: ['Wystarczy przeczytać jedną książkę', 'Regularną praktyką, medytacją i prowadzeniem dziennika', 'Kupić droższą talię', 'Intuicji nie da się rozwinąć'],
        correctIndex: 1,
        explanation: 'Intuicja to umiejętność, którą można rozwijać — regularna praktyka, medytacja i refleksja to klucz.'
      },
      {
        question: '"Karta dnia" to praktyka polegająca na:',
        options: ['Losowaniu całej talii', 'Codziennym losowaniu jednej karty i refleksji nad nią', 'Kupowaniu karty codziennie', 'Medytacji bez kart'],
        correctIndex: 1,
        explanation: 'Karta dnia to codzienna praktyka — rano losujemy kartę, wieczorem oceniamy, jak jej energia przejawiła się w ciągu dnia.'
      },
      {
        question: 'Wypalenie tarocisty (burnout) można rozpoznać po:',
        options: ['Zwiększonej energii', 'Niechęci do kart, emocjonalnym wyczerpaniu i spadku trafności', 'Lepszych interpretacjach', 'Częstszym czytaniu'],
        correctIndex: 1,
        explanation: 'Wypalenie objawia się niechęcią do pracy z kartami, emocjonalnym wyczerpaniem i poczuciem, że czytania straciły głębię.'
      },
      {
        question: 'Etyczna granica tarocisty wobec zdrowia to:',
        options: ['Można diagnozować choroby', 'Nigdy nie stawiać diagnoz medycznych i kierować do specjalistów', 'Można przepisywać zioła', 'Można zastąpić lekarza'],
        correctIndex: 1,
        explanation: 'Tarocista NIGDY nie diagnozuje chorób ani nie zastępuje lekarza — może jedynie sugerować dbanie o zdrowie i skierować do specjalisty.'
      },
      {
        question: 'Po ukończeniu kursu podstawowego, jakim tarocistą chcesz być?',
        options: ['Nie ma to znaczenia', 'Świadomym, etycznym i ciągle rozwijającym się', 'Takim, który wie wszystko', 'Takim, który czyta tylko dla pieniędzy'],
        correctIndex: 1,
        explanation: 'Droga tarocisty to ciągły rozwój — świadomość, etyka i pokora wobec mądrości kart to wartości, które prowadzą najdalej.'
      },
      {
        question: 'Co to jest "czytanie na zimno" (cold reading)?',
        options: ['Czytanie w zimnym pomieszczeniu', 'Nieetyczna technika odczytywania mowy ciała klienta zamiast kart', 'Czytanie zimą', 'Czytanie dla nieznajomego'],
        correctIndex: 1,
        explanation: 'Cold reading to manipulacyjna technika bazująca na mowie ciała i ogólnikach — etyczny tarocista nie powinien jej stosować.'
      },
      {
        question: 'Jak radzić sobie z "trudnym" klientem, który kwestionuje czytanie?',
        options: ['Kłócić się', 'Słuchać z szacunkiem, wyjaśnić metodę i zaakceptować, że Tarot nie jest dla każdego', 'Ignorować go', 'Zmienić interpretację'],
        correctIndex: 1,
        explanation: 'Profesjonalny tarocista słucha z szacunkiem, wyjaśnia swoją metodę i akceptuje prawo klienta do sceptycyzmu.'
      },
      {
        question: 'Czym jest "zakotwiczenie" (grounding) przed czytaniem?',
        options: ['Stawianiem talii na ziemi', 'Ćwiczeniem uziemienia i centrowania energii przed sesją', 'Czytaniem na podłodze', 'Niczym ważnym'],
        correctIndex: 1,
        explanation: 'Grounding to praktyka centrowania i uziemienia przed sesją — oddech, wizualizacja korzeni, oczyszczenie umysłu z własnych problemów.'
      },
      {
        question: 'Jak często należy oczyszczać talię?',
        options: ['Nigdy', 'Według intuicji — po trudnych czytaniach lub regularnie', 'Codziennie obowiązkowo', 'Raz w roku'],
        correctIndex: 1,
        explanation: 'Oczyszczanie talii to osobista praktyka — wielu tarocistów robi to po trudnych sesjach, inni regularnie. Metody: tasowanie, kadzidło, światło księżyca.'
      },
      {
        question: 'Co to jest "projekcja" w kontekście czytania Tarota?',
        options: ['Rzucanie kart', 'Nieświadome przenoszenie własnych emocji na interpretację', 'Prezentacja kart klientowi', 'Rodzaj rozkładu'],
        correctIndex: 1,
        explanation: 'Projekcja to psychologiczny mechanizm przenoszenia własnych uczuć i doświadczeń na interpretację kart — należy jej być świadomym.'
      },
      {
        question: 'Czy tarocista powinien zapisywać swoje czytania?',
        options: ['Nie, to strata czasu', 'Tak — prowadzenie dziennika to klucz do rozwoju', 'Tylko na początku nauki', 'Tylko płatne sesje'],
        correctIndex: 1,
        explanation: 'Regularne zapisywanie czytań w dzienniku pozwala śledzić postępy, rozpoznawać wzorce i uczyć się na doświadczeniu.'
      },
      {
        question: 'Co robić, gdy klient płacze podczas czytania?',
        options: ['Ignorować i kontynuować', 'Dać przestrzeń, okazać empatię i zapytać czy chce kontynuować', 'Natychmiast zakończyć sesję', 'Powiedzieć, żeby się nie martwił'],
        correctIndex: 1,
        explanation: 'Profesjonalny tarocista daje klientowi przestrzeń na emocje, okazuje empatię i pyta, czy chce kontynuować lub potrzebuje przerwy.'
      },
      {
        question: 'Jaka jest różnica między wróżbiarstwem a doradztwem tarotowym?',
        options: ['Żadna', 'Wróżbiarstwo "przepowiada", doradztwo wspiera samopoznanie i refleksję', 'Doradztwo jest gorsze', 'Wróżbiarstwo jest dokładniejsze'],
        correctIndex: 1,
        explanation: 'Nowoczesne doradztwo tarotowe skupia się na samopoznaniu, refleksji i wsparciu decyzji — nie na przewidywaniu przyszłości jako faktu.'
      },
      {
        question: 'Czy można łączyć Tarot z innymi narzędziami (astrologia, numerologia)?',
        options: ['Nie, to zabronione', 'Tak — wiele tradycji łączy Tarot z astrologią, kabałą i numerologią', 'Tylko z astrologią', 'To osłabia czytanie'],
        correctIndex: 1,
        explanation: 'Łączenie Tarota z astrologią, numerologią czy kabałą jest tradycyjną i wzbogacającą praktyką, która pogłębia interpretację.'
      },
      {
        question: 'Co oznacza termin "spreader\'s block" (blok tarocisty)?',
        options: ['Rodzaj rozkładu', 'Okres, gdy czytania nie płyną naturalnie i brakuje inspiracji', 'Nowa talia', 'Blokada fizyczna'],
        correctIndex: 1,
        explanation: 'Blok tarocisty to okres twórczej stagnacji — czytania nie płyną, brakuje intuicji. Rozwiązanie: przerwa, medytacja, nowa talia.'
      }
    ],
    practicalTasks: [
      {
        title: '30-dniowe wyzwanie Karty Dnia',
        description: 'Przez miesiąc codziennie losuj kartę dnia i prowadź dziennik.',
        steps: [
          'Każdego ranka wylosuj jedną kartę.',
          'Zapisz: datę, kartę, pierwsze wrażenie, intencję na dzień.',
          'Wieczorem zapisz: jak karta przejawiła się w ciągu dnia.',
          'Po 30 dniach przejrzyj dziennik — jakie wzorce zauważasz?',
          'Które karty pojawiały się najczęściej? Co to może oznaczać?'
        ]
      },
      {
        title: 'Czytanie intuicyjne bez podręcznika',
        description: 'Przeprowadź czytanie opierając się wyłącznie na intuicji.',
        steps: [
          'Sformułuj pytanie i wylosuj 3 karty.',
          'NIE sprawdzaj znaczeń w podręczniku.',
          'Opisz, co widzisz na każdej karcie — kolory, postacie, emocje.',
          'Zbuduj narrację łączącą trzy karty.',
          'Dopiero teraz sprawdź podręcznikowe znaczenia — jak bardzo się pokrywają z Twoją intuicją?'
        ]
      },
      {
        title: 'Rytuał zamknięcia kursu',
        description: 'Stwórz osobisty rytuał świętujący ukończenie kursu.',
        steps: [
          'Wybierz kartę, która reprezentuje Twój początek nauki.',
          'Wybierz kartę, która reprezentuje Cię teraz.',
          'Wybierz kartę, która reprezentuje Twoją przyszłość jako tarocisty.',
          'Zapisz przesłanie tych trzech kart jako "motto" na dalszą drogę.'
        ]
      }
    ],
    caseStudy: {
      title: 'Pierwsza sesja dla nieznajomej osoby',
      scenario: 'Dostajesz prośbę o czytanie od nieznajomej osoby — Agnieszki. Pisze, że czuje się zagubiona i chce wiedzieć "co przyniesie przyszłość". Jest to Twoje pierwsze czytanie dla obcej osoby.',
      questions: [
        'Jak przygotowujesz się do sesji?',
        'Jakie pytania zadasz Agnieszce przed czytaniem?',
        'Jakie etyczne zasady ustalisz na początku?',
        'Jak poradzisz sobie z nerwami?'
      ],
      sampleAnalysis: 'Przygotowanie obejmuje: oczyszczenie przestrzeni, medytację i sprawdzenie swojego stanu emocjonalnego. Pytania do Agnieszki: "Na czym chcesz się skupić?" i "Czy miałaś wcześniej kontakt z Tarotem?". Ustalenie zasad: Tarot to narzędzie refleksji, nie wyrocznia; nie przepowiadam śmierci ani chorób; masz prawo zakończyć sesję w dowolnym momencie. Na nerwy: pamiętaj, że karty mówią — Ty jesteś kanałem, nie źródłem.'
    },
    reflection: 'Spójrz wstecz na swoją podróż z Tarotem — od pierwszej lekcji do teraz. Co zmieniło się w Twoim rozumieniu kart? Co zaskoczyło Cię najbardziej? Jakim tarocistą chcesz być za rok? Napisz list do przyszłego siebie.'
  }
];
