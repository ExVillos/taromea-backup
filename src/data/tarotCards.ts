export interface TarotCard {
  id: string;
  name: string;
  namePl: string;
  arcana: 'Major' | 'Minor';
  suit?: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
  number?: number;
  keywords: string[];
  meanings: {
    upright: string;
    reversed: string;
  };
  psychologicalWarning: boolean;
  imageSymbol: string;
}

export const majorArcana: TarotCard[] = [
  {
    id: 'the_fool',
    name: 'The Fool',
    namePl: 'Głupiec',
    arcana: 'Major',
    keywords: ['nowy początek', 'spontaniczność', 'wolność', 'niewinność'],
    meanings: {
      upright: 'Nowy etap życia, otwartość na przygody, spontaniczność, wiara w siebie',
      reversed: 'Nieodpowiedzialność, brak planu, naiwność, ryzykowne decyzje'
    },
    psychologicalWarning: false,
    imageSymbol: '🃏'
  },
  {
    id: 'the_magician',
    name: 'The Magician',
    namePl: 'Mag',
    arcana: 'Major',
    keywords: ['manifestacja', 'siła woli', 'umiejętności', 'działanie'],
    meanings: {
      upright: 'Moc tworzenia, wykorzystanie talentów, inicjatywa, przekształcanie marzeń w rzeczywistość',
      reversed: 'Manipulacja, niewykorzystany potencjał, oszustwo, brak pewności siebie'
    },
    psychologicalWarning: false,
    imageSymbol: '🎩'
  },
  {
    id: 'the_high_priestess',
    name: 'The High Priestess',
    namePl: 'Arcykapłanka',
    arcana: 'Major',
    keywords: ['intuicja', 'tajemnica', 'podświadomość', 'mądrość'],
    meanings: {
      upright: 'Głęboka intuicja, ukryta wiedza, duchowe zrozumienie, cierpliwość',
      reversed: 'Ignorowanie intuicji, sekretność, powierzchowność, zagubienie wewnętrzne'
    },
    psychologicalWarning: false,
    imageSymbol: '🌙'
  },
  {
    id: 'the_empress',
    name: 'The Empress',
    namePl: 'Cesarzowa',
    arcana: 'Major',
    keywords: ['płodność', 'natura', 'obfitość', 'macierzyństwo'],
    meanings: {
      upright: 'Obfitość, kreatywność, płodność, troska, piękno natury',
      reversed: 'Zależność od innych, zaniedbanie siebie, blokada twórcza'
    },
    psychologicalWarning: false,
    imageSymbol: '👑'
  },
  {
    id: 'the_emperor',
    name: 'The Emperor',
    namePl: 'Cesarz',
    arcana: 'Major',
    keywords: ['autorytet', 'struktura', 'kontrola', 'ojcostwo'],
    meanings: {
      upright: 'Stabilność, przywództwo, autorytet, dyscyplina, ochrona',
      reversed: 'Tyrania, sztywność, brak elastyczności, nadmierna kontrola'
    },
    psychologicalWarning: false,
    imageSymbol: '🏛️'
  },
  {
    id: 'the_hierophant',
    name: 'The Hierophant',
    namePl: 'Hierofant',
    arcana: 'Major',
    keywords: ['tradycja', 'duchowość', 'nauczanie', 'rytuał'],
    meanings: {
      upright: 'Tradycyjne wartości, duchowe przewodnictwo, edukacja, mentorstwo',
      reversed: 'Bunt przeciw tradycji, nowe podejście, wewnętrzna prawda'
    },
    psychologicalWarning: false,
    imageSymbol: '⛪'
  },
  {
    id: 'the_lovers',
    name: 'The Lovers',
    namePl: 'Kochankowie',
    arcana: 'Major',
    keywords: ['miłość', 'harmonia', 'wybory', 'związki'],
    meanings: {
      upright: 'Prawdziwa miłość, harmonia w związku, ważne wybory, wartości',
      reversed: 'Dysharmonia, trudne wybory, konflikt wartości, nielojalność'
    },
    psychologicalWarning: false,
    imageSymbol: '💕'
  },
  {
    id: 'the_chariot',
    name: 'The Chariot',
    namePl: 'Rydwan',
    arcana: 'Major',
    keywords: ['determinacja', 'zwycięstwo', 'siła woli', 'kontrola'],
    meanings: {
      upright: 'Triumf, determinacja, pokonywanie przeszkód, ambicja',
      reversed: 'Brak kierunku, agresja, utrata kontroli, porażka'
    },
    psychologicalWarning: false,
    imageSymbol: '🏎️'
  },
  {
    id: 'strength',
    name: 'Strength',
    namePl: 'Siła',
    arcana: 'Major',
    keywords: ['odwaga', 'cierpliwość', 'wewnętrzna siła', 'opanowanie'],
    meanings: {
      upright: 'Wewnętrzna siła, odwaga, cierpliwość, współczucie, opanowanie emocji',
      reversed: 'Niepewność, słabość, brak wiary w siebie, agresja'
    },
    psychologicalWarning: false,
    imageSymbol: '🦁'
  },
  {
    id: 'the_hermit',
    name: 'The Hermit',
    namePl: 'Pustelnik',
    arcana: 'Major',
    keywords: ['refleksja', 'samotność', 'poszukiwanie', 'mądrość'],
    meanings: {
      upright: 'Wewnętrzne poszukiwania, medytacja, przewodnictwo, mądrość życiowa',
      reversed: 'Izolacja, samotność, odrzucenie pomocy, zagubienie'
    },
    psychologicalWarning: false,
    imageSymbol: '🏔️'
  },
  {
    id: 'wheel_of_fortune',
    name: 'Wheel of Fortune',
    namePl: 'Koło Fortuny',
    arcana: 'Major',
    keywords: ['los', 'cykle', 'zmiana', 'przeznaczenie'],
    meanings: {
      upright: 'Zmiana losu, nowe możliwości, cykle życia, szczęście',
      reversed: 'Pech, opór przed zmianą, zewnętrzne siły, stagnacja'
    },
    psychologicalWarning: false,
    imageSymbol: '🎡'
  },
  {
    id: 'justice',
    name: 'Justice',
    namePl: 'Sprawiedliwość',
    arcana: 'Major',
    keywords: ['równowaga', 'prawda', 'prawo', 'karma'],
    meanings: {
      upright: 'Sprawiedliwość, prawda, równowaga, konsekwencje działań',
      reversed: 'Niesprawiedliwość, brak odpowiedzialności, nierównowaga'
    },
    psychologicalWarning: false,
    imageSymbol: '⚖️'
  },
  {
    id: 'the_hanged_man',
    name: 'The Hanged Man',
    namePl: 'Wisielec',
    arcana: 'Major',
    keywords: ['poświęcenie', 'nowa perspektywa', 'cierpliwość', 'wstrzymanie'],
    meanings: {
      upright: 'Nowa perspektywa, poświęcenie, cierpliwość, wewnętrzna przemiana',
      reversed: 'Opór, stagnacja, bezcelowe poświęcenie, niecierpliwość'
    },
    psychologicalWarning: false,
    imageSymbol: '🙃'
  },
  {
    id: 'death',
    name: 'Death',
    namePl: 'Śmierć',
    arcana: 'Major',
    keywords: ['transformacja', 'koniec', 'przemiana', 'odrodzenie'],
    meanings: {
      upright: 'Głęboka transformacja, koniec etapu, odrodzenie, nowy początek',
      reversed: 'Opór przed zmianą, stagnacja, strach przed nieznanym'
    },
    psychologicalWarning: true,
    imageSymbol: '🦋'
  },
  {
    id: 'temperance',
    name: 'Temperance',
    namePl: 'Umiarkowanie',
    arcana: 'Major',
    keywords: ['równowaga', 'harmonia', 'cierpliwość', 'integracja'],
    meanings: {
      upright: 'Harmonia, równowaga, cierpliwość, uzdrowienie, integracja',
      reversed: 'Skrajności, brak równowagi, niecierpliwość, konflikt wewnętrzny'
    },
    psychologicalWarning: false,
    imageSymbol: '⚗️'
  },
  {
    id: 'the_devil',
    name: 'The Devil',
    namePl: 'Diabeł',
    arcana: 'Major',
    keywords: ['uzależnienie', 'materializm', 'cień', 'ograniczenia'],
    meanings: {
      upright: 'Uzależnienia, materializm, ograniczające przekonania, cień',
      reversed: 'Uwolnienie, przełamanie ograniczeń, odzyskanie kontroli'
    },
    psychologicalWarning: true,
    imageSymbol: '⛓️'
  },
  {
    id: 'the_tower',
    name: 'The Tower',
    namePl: 'Wieża',
    arcana: 'Major',
    keywords: ['nagła zmiana', 'zniszczenie', 'objawienie', 'kryzys'],
    meanings: {
      upright: 'Nagła zmiana, upadek starych struktur, objawienie prawdy, kryzys prowadzący do wzrostu',
      reversed: 'Unikanie kryzysu, strach przed zmianą, osobista transformacja'
    },
    psychologicalWarning: true,
    imageSymbol: '⚡'
  },
  {
    id: 'the_star',
    name: 'The Star',
    namePl: 'Gwiazda',
    arcana: 'Major',
    keywords: ['nadzieja', 'inspiracja', 'spokój', 'odnowa'],
    meanings: {
      upright: 'Nadzieja, inspiracja, duchowa odnowa, spokój wewnętrzny',
      reversed: 'Brak wiary, rozczarowanie, odłączenie od duchowości'
    },
    psychologicalWarning: false,
    imageSymbol: '⭐'
  },
  {
    id: 'the_moon',
    name: 'The Moon',
    namePl: 'Księżyc',
    arcana: 'Major',
    keywords: ['iluzje', 'podświadomość', 'lęki', 'intuicja'],
    meanings: {
      upright: 'Iluzje, lęki, podświadomość, intuicja, nieznane',
      reversed: 'Ujawnienie prawdy, pokonanie lęków, jasność'
    },
    psychologicalWarning: true,
    imageSymbol: '🌕'
  },
  {
    id: 'the_sun',
    name: 'The Sun',
    namePl: 'Słońce',
    arcana: 'Major',
    keywords: ['radość', 'sukces', 'witalność', 'pozytywność'],
    meanings: {
      upright: 'Radość, sukces, optymizm, witalność, jasność',
      reversed: 'Tymczasowe przyćmienie, nadmierny optymizm, opóźniony sukces'
    },
    psychologicalWarning: false,
    imageSymbol: '☀️'
  },
  {
    id: 'judgement',
    name: 'Judgement',
    namePl: 'Sąd',
    arcana: 'Major',
    keywords: ['odrodzenie', 'rozliczenie', 'powołanie', 'absolucja'],
    meanings: {
      upright: 'Odrodzenie, rozliczenie z przeszłością, powołanie, duchowe przebudzenie',
      reversed: 'Wątpliwości, brak samorefleksji, ignorowanie powołania'
    },
    psychologicalWarning: false,
    imageSymbol: '📯'
  },
  {
    id: 'the_world',
    name: 'The World',
    namePl: 'Świat',
    arcana: 'Major',
    keywords: ['spełnienie', 'zakończenie', 'integracja', 'sukces'],
    meanings: {
      upright: 'Spełnienie, zakończenie cyklu, osiągnięcie celów, harmonia',
      reversed: 'Niedokończone sprawy, brak zamknięcia, opóźnienia'
    },
    psychologicalWarning: false,
    imageSymbol: '🌍'
  }
];

export const minorArcanaSuits: { suit: TarotCard['suit']; namePl: string; element: string; symbol: string }[] = [
  { suit: 'Wands', namePl: 'Różdżki', element: 'Ogień', symbol: '🔥' },
  { suit: 'Cups', namePl: 'Kielichy', element: 'Woda', symbol: '💧' },
  { suit: 'Swords', namePl: 'Miecze', element: 'Powietrze', symbol: '💨' },
  { suit: 'Pentacles', namePl: 'Pentakle', element: 'Ziemia', symbol: '🌍' }
];

const cardNumbers = [
  { number: 1, name: 'Ace', namePl: 'As' },
  { number: 2, name: 'Two', namePl: 'Dwójka' },
  { number: 3, name: 'Three', namePl: 'Trójka' },
  { number: 4, name: 'Four', namePl: 'Czwórka' },
  { number: 5, name: 'Five', namePl: 'Piątka' },
  { number: 6, name: 'Six', namePl: 'Szóstka' },
  { number: 7, name: 'Seven', namePl: 'Siódemka' },
  { number: 8, name: 'Eight', namePl: 'Ósemka' },
  { number: 9, name: 'Nine', namePl: 'Dziewiątka' },
  { number: 10, name: 'Ten', namePl: 'Dziesiątka' },
  { number: 11, name: 'Page', namePl: 'Paź' },
  { number: 12, name: 'Knight', namePl: 'Rycerz' },
  { number: 13, name: 'Queen', namePl: 'Królowa' },
  { number: 14, name: 'King', namePl: 'Król' }
];

const suitMeanings: Record<string, { keywords: string[]; upright: string; reversed: string }[]> = {
  Wands: [
    { keywords: ['nowy początek', 'inspiracja'], upright: 'Nowa energia, inspiracja, potencjał', reversed: 'Opóźnienia, brak kierunku' },
    { keywords: ['planowanie', 'decyzje'], upright: 'Planowanie przyszłości, odwaga', reversed: 'Strach przed nieznanym, niezdecydowanie' },
    { keywords: ['ekspansja', 'możliwości'], upright: 'Rozwój, nowe horyzonty', reversed: 'Przeszkody, opóźnienia' },
    { keywords: ['świętowanie', 'dom'], upright: 'Harmonia, osiągnięcie stabilności', reversed: 'Brak harmonii, przejście' },
    { keywords: ['konflikt', 'rywalizacja'], upright: 'Zdrowa rywalizacja, wyzwania', reversed: 'Unikanie konfliktów, chaos' },
    { keywords: ['zwycięstwo', 'sukces'], upright: 'Uznanie, triumf', reversed: 'Brak uznania, wątpliwości' },
    { keywords: ['obrona', 'wytrwałość'], upright: 'Odwaga w obliczu wyzwań', reversed: 'Przytłoczenie, poddanie się' },
    { keywords: ['szybkie działanie', 'postęp'], upright: 'Szybki rozwój, momentum', reversed: 'Opóźnienia, frustracja' },
    { keywords: ['wytrwałość', 'granice'], upright: 'Siła w trudnościach', reversed: 'Paranoja, defensywność' },
    { keywords: ['odpowiedzialność', 'ciężar'], upright: 'Nadmiar obowiązków, determinacja', reversed: 'Delegowanie, odpuszczanie' },
    { keywords: ['ciekawość', 'wiadomości'], upright: 'Nowe pomysły, entuzjazm', reversed: 'Brak kierunku, rozproszenie' },
    { keywords: ['pasja', 'przygoda'], upright: 'Energia, dążenie do celów', reversed: 'Niecierpliwość, impulsywność' },
    { keywords: ['pewność', 'charyzma'], upright: 'Pewność siebie, determinacja', reversed: 'Wymagająca natura, tyrania' },
    { keywords: ['wizja', 'przywództwo'], upright: 'Wizjonerskie przywództwo, honor', reversed: 'Impulsywność, niecierpliwość' }
  ],
  Cups: [
    { keywords: ['miłość', 'nowe uczucia'], upright: 'Nowa miłość, intuicja', reversed: 'Blokada emocjonalna, puste uczucia' },
    { keywords: ['partnerstwo', 'harmonia'], upright: 'Zjednoczenie, wzajemność', reversed: 'Brak równowagi, konflikty' },
    { keywords: ['świętowanie', 'przyjaźń'], upright: 'Radość, przyjaźń, wspólnota', reversed: 'Nadmiar, rozproszona energia' },
    { keywords: ['apatia', 'kontemplacja'], upright: 'Refleksja, medytacja', reversed: 'Nowe możliwości, działanie' },
    { keywords: ['żal', 'strata'], upright: 'Smutek, rozczarowanie', reversed: 'Akceptacja, nadchodzące nadzieje' },
    { keywords: ['nostalgia', 'przeszłość'], upright: 'Wspomnienia, niewinność', reversed: 'Życie przeszłością, idealizacja' },
    { keywords: ['iluzje', 'wybory'], upright: 'Marzenia, fantazje, możliwości', reversed: 'Jasność, podejmowanie decyzji' },
    { keywords: ['porzucenie', 'poszukiwanie'], upright: 'Zostawienie za sobą, duchowa podróż', reversed: 'Strach przed zmianą, stagnacja' },
    { keywords: ['spełnienie', 'satysfakcja'], upright: 'Zadowolenie, spełnienie marzeń', reversed: 'Chciwość, niezadowolenie' },
    { keywords: ['harmonia', 'rodzina'], upright: 'Szczęście rodzinne, emocjonalna stabilność', reversed: 'Rozłąka, konflikty rodzinne' },
    { keywords: ['twórczość', 'intuicja'], upright: 'Twórcza wizja, emocjonalne przesłanie', reversed: 'Emocjonalna niedojrzałość' },
    { keywords: ['romantyzm', 'propozycje'], upright: 'Romantyczne gesty, propozycje', reversed: 'Rozczarowanie, nierealne oczekiwania' },
    { keywords: ['współczucie', 'intuicja'], upright: 'Emocjonalna mądrość, opiekuńczość', reversed: 'Zależność emocjonalna, manipulacja' },
    { keywords: ['emocjonalna równowaga', 'dyplomacja'], upright: 'Emocjonalna dojrzałość, życzliwość', reversed: 'Emocjonalna manipulacja, niestabilność' }
  ],
  Swords: [
    { keywords: ['jasność', 'przełom'], upright: 'Przełom umysłowy, jasność', reversed: 'Zamieszanie, brutalna prawda' },
    { keywords: ['decyzja', 'impas'], upright: 'Trudna decyzja, równowaga', reversed: 'Brak informacji, unikanie' },
    { keywords: ['smutek', 'ból'], upright: 'Ból serca, smutek', reversed: 'Uzdrowienie, przebaczenie' },
    { keywords: ['odpoczynek', 'wycofanie'], upright: 'Potrzeba odpoczynku, regeneracja', reversed: 'Niecierpliwość, powrót do działania' },
    { keywords: ['konflikt', 'porażka'], upright: 'Konflikt, różnice zdań', reversed: 'Rozwiązanie, pojednanie' },
    { keywords: ['przejście', 'zmiana'], upright: 'Podróż, przejście przez trudności', reversed: 'Opóźnienia, trudności w podróży' },
    { keywords: ['oszustwo', 'strategia'], upright: 'Spryt, strategia, ryzyko', reversed: 'Wyznanie, powrót skradzionych rzeczy' },
    { keywords: ['ograniczenia', 'bezsilność'], upright: 'Poczucie uwięzienia, ograniczenia', reversed: 'Uwolnienie, nowa perspektywa' },
    { keywords: ['niepokój', 'koszmary'], upright: 'Lęk, niepokój, stres', reversed: 'Nadzieja, przezwyciężanie lęków' },
    { keywords: ['zdrada', 'koniec'], upright: 'Bolesny koniec, zdrada', reversed: 'Uzdrowienie, przetrwanie' },
    { keywords: ['ciekawość', 'informacje'], upright: 'Szukanie prawdy, czujność', reversed: 'Plotki, szpiegostwo' },
    { keywords: ['działanie', 'pośpiech'], upright: 'Szybkie działanie, ambicja', reversed: 'Impulsywność, pośpiech' },
    { keywords: ['niezależność', 'percepcja'], upright: 'Niezależne myślenie, prawda', reversed: 'Zimne serce, surowość' },
    { keywords: ['autorytet', 'jasność'], upright: 'Autorytet intelektualny, sprawiedliwość', reversed: 'Tyrania, manipulacja' }
  ],
  Pentacles: [
    { keywords: ['nowy początek', 'możliwość'], upright: 'Nowa szansa finansowa, manifestacja', reversed: 'Utracona szansa, brak planowania' },
    { keywords: ['równowaga', 'adaptacja'], upright: 'Żonglowanie obowiązkami, elastyczność', reversed: 'Dezorganizacja, nadmiar obowiązków' },
    { keywords: ['praca zespołowa', 'mistrzostwo'], upright: 'Współpraca, rozwijanie umiejętności', reversed: 'Brak motywacji, kiepska jakość' },
    { keywords: ['oszczędność', 'kontrola'], upright: 'Oszczędzanie, bezpieczeństwo finansowe', reversed: 'Skąpstwo, materializm' },
    { keywords: ['trudności', 'bieda'], upright: 'Trudności finansowe, izolacja', reversed: 'Poprawa, końce kłopotów' },
    { keywords: ['hojność', 'dawanie'], upright: 'Hojność, dzielenie się bogactwem', reversed: 'Długi, niesprawiedliwość' },
    { keywords: ['cierpliwość', 'inwestycja'], upright: 'Długoterminowa wizja, cierpliwość', reversed: 'Niecierpliwość, złe inwestycje' },
    { keywords: ['mistrzostwo', 'pracowitość'], upright: 'Doskonalenie umiejętności, poświęcenie', reversed: 'Perfekcjonizm, brak pasji' },
    { keywords: ['luksus', 'niezależność'], upright: 'Sukces finansowy, samowystarczalność', reversed: 'Powierzchowność, nadmierne wydatki' },
    { keywords: ['bogactwo', 'dziedzictwo'], upright: 'Bogactwo rodzinne, stabilność', reversed: 'Problemy rodzinne, utrata fortuny' },
    { keywords: ['studia', 'możliwości'], upright: 'Nowe możliwości, pragmatyzm', reversed: 'Brak postępu, niecierpliwość' },
    { keywords: ['ciężka praca', 'wytrwałość'], upright: 'Wytrwałość, metodyczne podejście', reversed: 'Perfekcjonizm, pracoholizm' },
    { keywords: ['obfitość', 'bezpieczeństwo'], upright: 'Komfort materialny, niezależność', reversed: 'Nadmierna zależność, materializm' },
    { keywords: ['sukces', 'osiągnięcia'], upright: 'Sukces w biznesie, mądrość finansowa', reversed: 'Nieudane przedsięwzięcia, korupcja' }
  ]
};

export const generateMinorArcana = (): TarotCard[] => {
  const cards: TarotCard[] = [];
  
  minorArcanaSuits.forEach(({ suit, namePl: suitNamePl, symbol }) => {
    cardNumbers.forEach(({ number, name, namePl }, index) => {
      const meanings = suitMeanings[suit!][index];
      const isPsychologicalWarning = (suit === 'Swords' && (number === 9 || number === 10)) || 
                                      (suit === 'Cups' && number === 5);
      
      cards.push({
        id: `${name.toLowerCase()}_of_${suit!.toLowerCase()}`,
        name: `${name} of ${suit}`,
        namePl: `${namePl} ${suitNamePl}`,
        arcana: 'Minor',
        suit: suit,
        number,
        keywords: meanings.keywords,
        meanings: {
          upright: meanings.upright,
          reversed: meanings.reversed
        },
        psychologicalWarning: isPsychologicalWarning,
        imageSymbol: symbol
      });
    });
  });
  
  return cards;
};

export const allTarotCards: TarotCard[] = [...majorArcana, ...generateMinorArcana()];

export const getCardById = (id: string): TarotCard | undefined => {
  return allTarotCards.find(card => card.id === id);
};

export const drawRandomCards = (count: number, excludeIds: string[] = []): TarotCard[] => {
  const availableCards = allTarotCards.filter(card => !excludeIds.includes(card.id));
  const shuffled = [...availableCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
