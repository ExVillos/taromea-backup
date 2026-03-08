export interface SpreadPosition {
  index: number;
  title: string;
  description: string;
}

export interface Spread {
  id: string;
  categoryId: string;
  name: string;
  cardCount: number;
  positions: SpreadPosition[];
}

export interface SpreadCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const spreadCategories: SpreadCategory[] = [
  {
    id: 'milosc',
    name: 'Miłość',
    description: 'Związki, uczucia i relacje romantyczne',
    icon: '❤️',
    color: 'from-rose-500 to-pink-600'
  },
  {
    id: 'rodzina',
    name: 'Rodzina',
    description: 'Dom, relacje rodzinne i małżeństwo',
    icon: '👨‍👩‍👧‍👦',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'karmiczne',
    name: 'Karmiczne',
    description: 'Karma, poprzednie wcielenia i przeznaczenie',
    icon: '♾️',
    color: 'from-indigo-500 to-purple-600'
  },
  {
    id: 'pieniadze',
    name: 'Pieniądze',
    description: 'Finanse, praca i stabilność materialna',
    icon: '💰',
    color: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'problemy',
    name: 'Problemy',
    description: 'Trudności, przeszkody i punkty zwrotne',
    icon: '🔮',
    color: 'from-purple-500 to-violet-600'
  },
  {
    id: 'osobowosc',
    name: 'Analiza osobowości',
    description: 'Charakterystyka, rozwój i przyszłość',
    icon: '🧘',
    color: 'from-orange-500 to-amber-600'
  },
  {
    id: 'podroze',
    name: 'Podróże',
    description: 'Wyjazdy, przeprowadzki i emigracja',
    icon: '✈️',
    color: 'from-sky-500 to-blue-600'
  },
  {
    id: 'edukacja',
    name: 'Edukacja',
    description: 'Nauka, rozwój intelektualny i umiejętności',
    icon: '📚',
    color: 'from-cyan-500 to-teal-600'
  },
  {
    id: 'zodiac',
    name: 'Znaki Zodiaku',
    description: 'Dedykowane rozkłady dla każdego znaku zodiaku',
    icon: '♈',
    color: 'from-indigo-500 to-amber-500'
  }
];

export const spreads: Spread[] = [
  // PIENIĄDZE
  {
    id: 'finanse',
    categoryId: 'pieniadze',
    name: 'Finanse',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Obecne problemy finansowe', description: 'Jakie trudności finansowe obecnie Cię dotyczą' },
      { index: 2, title: 'Rady dotyczące poprawy', description: 'Wskazówki jak poprawić sytuację finansową' },
      { index: 3, title: 'Przeszkody do celów', description: 'Co stoi na drodze do osiągnięcia celów finansowych' },
      { index: 4, title: 'Plan działania', description: 'Sugerowane kroki do podjęcia' }
    ]
  },
  {
    id: 'analiza_finansowa',
    categoryId: 'pieniadze',
    name: 'Analiza finansowa',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Wpływ przeszłych wydarzeń', description: 'Jak dawne decyzje kształtują obecne finanse' },
      { index: 2, title: 'Kończące się sytuacje', description: 'Co dobiega końca i przestaje wpływać na finanse' },
      { index: 3, title: 'Obecny stan finansów', description: 'Aktualna sytuacja materialna' },
      { index: 4, title: 'Pojawiające się możliwości', description: 'Nowe szanse na przyszłość finansową' },
      { index: 5, title: 'Rady dotyczące stabilizacji', description: 'Jak ustabilizować i poprawić finanse' }
    ]
  },
  {
    id: 'finanse_stagnacja',
    categoryId: 'pieniadze',
    name: 'Dlaczego moje finanse stoją w miejscu?',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Co powstrzymuje rozwój', description: 'Główne blokady rozwoju finansowego' },
      { index: 2, title: 'Przeoczone możliwości', description: 'Szanse, które mogłeś przegapić' },
      { index: 3, title: 'Jak zwiększyć dochody', description: 'Możliwe sposoby na zwiększenie przychodów' },
      { index: 4, title: 'Czego unikać', description: 'Działania, których lepiej się wystrzegać' },
      { index: 5, title: 'Rezultat rad Tarota', description: 'Co się stanie, jeśli posłuchasz rad' }
    ]
  },
  {
    id: 'praca_pieniadze',
    categoryId: 'pieniadze',
    name: 'Praca i pieniądze',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Wpływ przeszłości na pracę', description: 'Jak przeszłość kształtuje obecną sytuację zawodową' },
      { index: 2, title: 'Obecny stan w pracy', description: 'Aktualna sytuacja zawodowa' },
      { index: 3, title: 'Satysfakcja i wpływ finansowy', description: 'Zadowolenie z pracy i jej wpływ na finanse' },
      { index: 4, title: 'Możliwości rozwoju', description: 'Potencjalne zmiany i awanse' },
      { index: 5, title: 'Ogólny wpływ na życie', description: 'Jak praca wpływa na całokształt życia' }
    ]
  },

  // RODZINA
  {
    id: 'krzyz_ksiezycowy',
    categoryId: 'rodzina',
    name: 'Krzyż Księżycowy',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Powiększenie rodziny', description: 'Oczekiwanie na nowego członka rodziny' },
      { index: 2, title: 'Wizyty krewnych', description: 'Prawdopodobieństwo wizyt rodziny lub przyjaciół' },
      { index: 3, title: 'Atmosfera rodzinna', description: 'Ogólny klimat w rodzinie' },
      { index: 4, title: 'Potrzebujący pomocy', description: 'Członek rodziny wymagający wsparcia' },
      { index: 5, title: 'Dalsi krewni', description: 'Relacje z dalszą rodziną' },
      { index: 6, title: 'Relacje z małżonkiem', description: 'Stan związku małżeńskiego' },
      { index: 7, title: 'Relacje z dziećmi', description: 'Dynamika relacji z dziećmi' }
    ]
  },
  {
    id: 'malzenstwo',
    categoryId: 'rodzina',
    name: 'Małżeństwo',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Prawdopodobieństwo ślubu', description: 'Szanse na zawarcie małżeństwa' },
      { index: 2, title: 'Przygotowania', description: 'Stan przygotowań do ślubu' },
      { index: 3, title: 'Charakterystyka ceremonii', description: 'Jaka będzie ceremonia' },
      { index: 4, title: 'Atmosfera uroczystości', description: 'Emocje i klimat uroczystości' },
      { index: 5, title: 'Stan emocjonalny', description: 'Twoje uczucia podczas ceremonii' },
      { index: 6, title: 'Perspektywy po ślubie', description: 'Przyszłość po ślubie' }
    ]
  },
  {
    id: 'dom',
    categoryId: 'rodzina',
    name: 'Dom',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Stosunek do domu', description: 'Twoje uczucia względem miejsca zamieszkania' },
      { index: 2, title: 'Stan materialny', description: 'Kondycja fizyczna mieszkania' },
      { index: 3, title: 'Potrzeba remontu', description: 'Czy potrzebne są modernizacje' },
      { index: 4, title: 'Stan sprzętu', description: 'Kondycja urządzeń domowych' },
      { index: 5, title: 'Zmiany strukturalne', description: 'Potencjalne większe zmiany' },
      { index: 6, title: 'Perspektywy przeprowadzki', description: 'Możliwość zmiany miejsca zamieszkania' }
    ]
  },

  // MIŁOŚĆ
  {
    id: 'problemy_zwiazek',
    categoryId: 'milosc',
    name: 'Problemy w związku',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Twoja rola', description: 'Twój udział w problemach' },
      { index: 2, title: 'Rola partnera', description: 'Udział partnera w sytuacji' },
      { index: 3, title: 'Twoja decyzja', description: 'Co możesz zdecydować' },
      { index: 4, title: 'Decyzja partnera', description: 'Co może zdecydować partner' },
      { index: 5, title: 'Inne rozwiązania', description: 'Alternatywne możliwości' },
      { index: 6, title: 'Ratowanie związku', description: 'Jak można naprawić relację' },
      { index: 7, title: 'Czy warto ratować?', description: 'Ocena sensu dalszych starań' }
    ]
  },
  {
    id: 'czy_on_podejmie',
    categoryId: 'milosc',
    name: 'Czy on podejmie działanie?',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Jego uczucia teraz', description: 'Co on obecnie do Ciebie czuje' },
      { index: 2, title: 'Co go blokuje', description: 'Przeszkody w podjęciu działania' },
      { index: 3, title: 'Co go skłoni', description: 'Co mogłoby go zmotywować' },
      { index: 4, title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ]
  },
  {
    id: 'nowy_zwiazek',
    categoryId: 'milosc',
    name: 'Nowy związek',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Twoje pragnienie', description: 'Czego szukasz w nowym związku' },
      { index: 2, title: 'Nowy partner', description: 'Charakterystyka potencjalnego partnera' },
      { index: 3, title: 'Satysfakcja', description: 'Czy związek przyniesie zadowolenie' },
      { index: 4, title: 'Twój wkład', description: 'Co możesz wnieść do relacji' },
      { index: 5, title: 'Rada', description: 'Wskazówka dla nowego związku' }
    ]
  },
  {
    id: 'podejscie_do_ciebie',
    categoryId: 'milosc',
    name: 'Jej/Jego podejście do Ciebie',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Opinia o Tobie', description: 'Co myśli o Tobie' },
      { index: 2, title: 'Uczucia', description: 'Co czuje do Ciebie' },
      { index: 3, title: 'Demonstrowane podejście', description: 'Jak się zachowuje' },
      { index: 4, title: 'Prawdziwe podejście', description: 'Jakie jest naprawdę' },
      { index: 5, title: 'Cele', description: 'Jakie ma zamiary' },
      { index: 6, title: 'Przyszłe zachowanie', description: 'Jak będzie się zachowywać' },
      { index: 7, title: 'Perspektywy', description: 'Przyszłość tej relacji' }
    ]
  },
  {
    id: 'wyjscie_samotnosc',
    categoryId: 'milosc',
    name: 'Wyjście z samotności',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Przyczyny samotności', description: 'Dlaczego jesteś sam/sama' },
      { index: 2, title: 'Gotowość do związku', description: 'Czy jesteś gotowy/a' },
      { index: 3, title: 'Odpowiedni partner', description: 'Jaki partner będzie odpowiedni' },
      { index: 4, title: 'Co pomoże w spotkaniu', description: 'Jak spotkać odpowiednią osobę' },
      { index: 5, title: 'Przeszkody', description: 'Co może stanąć na drodze' }
    ]
  },
  {
    id: 'obecny_zwiazek',
    categoryId: 'milosc',
    name: 'Obecny związek miłosny',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Wizja siebie', description: 'Jak widzisz siebie w związku' },
      { index: 2, title: 'Wizja partnera', description: 'Jak widzisz partnera' },
      { index: 3, title: 'Co połączyło', description: 'Co was do siebie przyciągnęło' },
      { index: 4, title: 'Co teraz trzyma', description: 'Co utrzymuje wasz związek' },
      { index: 5, title: 'Przyszłość', description: 'Dokąd zmierza związek' }
    ]
  },
  {
    id: 'czy_on_kocha',
    categoryId: 'milosc',
    name: 'Czy on mnie naprawdę kocha?',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Jego uczucia', description: 'Co naprawdę do Ciebie czuje' },
      { index: 2, title: 'Co ukrywa', description: 'Jakie ma sekrety' },
      { index: 3, title: 'Intencje', description: 'Jakie ma zamiary' },
      { index: 4, title: 'Blokady relacji', description: 'Co blokuje waszą relację' },
      { index: 5, title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ]
  },
  {
    id: 'czego_on_chce',
    categoryId: 'milosc',
    name: 'Czego on naprawdę ode mnie chce?',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Obecne uczucia', description: 'Co teraz do Ciebie czuje' },
      { index: 2, title: 'Intencje', description: 'Jakie ma zamiary' },
      { index: 3, title: 'Co go powstrzymuje', description: 'Dlaczego nie działa' },
      { index: 4, title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ]
  },
  {
    id: 'rozstanie',
    categoryId: 'milosc',
    name: 'Rozstanie',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Obecna sytuacja', description: 'Stan waszej relacji' },
      { index: 2, title: 'Twoje pragnienie', description: 'Czego naprawdę chcesz' },
      { index: 3, title: 'Za rozstaniem', description: 'Argumenty za zakończeniem' },
      { index: 4, title: 'Przeciw rozstaniu', description: 'Argumenty za pozostaniem' },
      { index: 5, title: 'Co robić', description: 'Sugerowane działanie' },
      { index: 6, title: 'Rezultat', description: 'Prawdopodobny wynik' }
    ]
  },
  {
    id: 'milosny_wybor',
    categoryId: 'milosc',
    name: 'Miłosny wybór',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Co trzyma w starym', description: 'Dlaczego zostajesz w obecnym związku' },
      { index: 2, title: 'Co przyciąga do nowego', description: 'Co kusi w nowym związku' },
      { index: 3, title: 'Co zrobić', description: 'Sugerowany wybór' },
      { index: 4, title: 'Jak to zrobić', description: 'Sposób realizacji decyzji' },
      { index: 5, title: 'Rezultat', description: 'Prawdopodobny wynik' }
    ]
  },

  // PODRÓŻE
  {
    id: 'emigracja',
    categoryId: 'podroze',
    name: 'Emigracja',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Czy wyjazd się odbędzie', description: 'Prawdopodobieństwo emigracji' },
      { index: 2, title: 'Dokumentacja', description: 'Stan formalności i dokumentów' },
      { index: 3, title: 'Pomoc', description: 'Kto może pomóc' },
      { index: 4, title: 'Charakter podróży', description: 'Jaki będzie wyjazd' },
      { index: 5, title: 'Adaptacja', description: 'Jak przebiegnie przystosowanie' }
    ]
  },
  {
    id: 'podroz_zagranica',
    categoryId: 'podroze',
    name: 'Podróż za granicę',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Prawdopodobieństwo wyjazdu', description: 'Czy podróż dojdzie do skutku' },
      { index: 2, title: 'Przeszkody', description: 'Potencjalne trudności' },
      { index: 3, title: 'Charakter podróży', description: 'Jaki będzie wyjazd' },
      { index: 4, title: 'Warunki początkowe', description: 'Start podróży' },
      { index: 5, title: 'Długoterminowa przyszłość', description: 'Efekty podróży na przyszłość' }
    ]
  },
  {
    id: 'przeprowadzka_czas',
    categoryId: 'podroze',
    name: 'Czy to dobry czas na przeprowadzkę?',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Korzyści z przeprowadzki', description: 'Co zyskasz na zmianie' },
      { index: 2, title: 'Trudności', description: 'Z czym się zmierzysz' },
      { index: 3, title: 'Wpływ na życie prywatne', description: 'Jak zmiana wpłynie na relacje' },
      { index: 4, title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ]
  },
  {
    id: 'podroz',
    categoryId: 'podroze',
    name: 'Podróż',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Cel podróży', description: 'Dokąd zmierzasz' },
      { index: 2, title: 'Droga', description: 'Jaka będzie podróż' },
      { index: 3, title: 'Korzyści', description: 'Co zyskasz' },
      { index: 4, title: 'Spotkania', description: 'Kogo spotkasz' },
      { index: 5, title: 'Przyjazd', description: 'Jak zakończy się podróż' }
    ]
  },
  {
    id: 'podroz_sluzbowa',
    categoryId: 'podroze',
    name: 'Podróż służbowa',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Niebezpieczeństwa', description: 'Potencjalne zagrożenia' },
      { index: 2, title: 'Błędy', description: 'Czego unikać' },
      { index: 3, title: 'Niepowodzenia', description: 'Możliwe porażki' },
      { index: 4, title: 'Sedno sprawy', description: 'Główny cel wyjazdu' },
      { index: 5, title: 'Rada zachowania', description: 'Jak się zachowywać' }
    ]
  },
  {
    id: 'niespodziewana_podroz',
    categoryId: 'podroze',
    name: 'Niespodziewana podróż',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Czy warto jechać', description: 'Sens wyjazdu' },
      { index: 2, title: 'Droga i trudności', description: 'Przebieg podróży' },
      { index: 3, title: 'Korzyści', description: 'Co zyskasz' },
      { index: 4, title: 'Spotkania', description: 'Kogo spotkasz' },
      { index: 5, title: 'Przyjazd', description: 'Finał podróży' }
    ]
  },

  // PROBLEMY
  {
    id: 'punkt_zwrotny',
    categoryId: 'problemy',
    name: 'Punkt zwrotny',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Główna siła napędowa', description: 'Co inicjuje zmiany' },
      { index: 2, title: 'Dodatkowa siła', description: 'Co podsyca zmiany' },
      { index: 3, title: 'Czynnik pozytywny', description: 'Co wspiera sytuację' },
      { index: 4, title: 'Czynnik trudności', description: 'Co przeszkadza' },
      { index: 5, title: 'Bieżący wpływ', description: 'Natychmiastowy efekt' },
      { index: 6, title: 'Karta przeznaczenia', description: 'Ostateczny wynik' }
    ]
  },
  {
    id: 'problem',
    categoryId: 'problemy',
    name: 'Problem',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Wpływy z przeszłości', description: 'Korzenie problemu' },
      { index: 2, title: 'Początek', description: 'Jak zaczął się problem' },
      { index: 3, title: 'Przeszkody/wsparcie', description: 'Co przeszkadza lub pomaga' },
      { index: 4, title: 'Zakończenie i rezultat', description: 'Jak problem się zakończy' }
    ]
  },
  {
    id: 'dlaczego_pech',
    categoryId: 'problemy',
    name: 'Dlaczego mam takiego pecha?',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Główna przyczyna pecha', description: 'Źródło niepowodzeń' },
      { index: 2, title: 'Co robię źle', description: 'Twoje błędy' },
      { index: 3, title: 'Zewnętrzne czynniki', description: 'Wpływy zewnętrzne' },
      { index: 4, title: 'Jak odwrócić los', description: 'Sposób na zmianę' },
      { index: 5, title: 'Rezultat rad Tarota', description: 'Co się stanie po zastosowaniu rad' }
    ]
  },
  {
    id: 'siedem_perel_izydy',
    categoryId: 'problemy',
    name: 'Siedem Pereł Izydy',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Tło problemu', description: 'Głębokie przyczyny' },
      { index: 2, title: 'Stan obecny', description: 'Problem teraz' },
      { index: 3, title: 'Zakończenie', description: 'Rozwiązanie problemu' },
      { index: 4, title: 'Bliska przyszłość', description: 'Najbliższy rozwój' },
      { index: 5, title: 'Wpływ otoczenia', description: 'Jak inni postrzegają sprawę' },
      { index: 6, title: 'Przeszkody do pokonania', description: 'Co trzeba przezwyciężyć' },
      { index: 7, title: 'Końcowy wynik', description: 'Wpływ na przyszłość' }
    ]
  },
  {
    id: 'jesli_sie_poddam',
    categoryId: 'problemy',
    name: 'Co się stanie, jeśli się poddam?',
    cardCount: 4,
    positions: [
      { index: 1, title: 'Jak się czuję', description: 'Twój obecny stan emocjonalny' },
      { index: 2, title: 'Jeśli odpuszczę', description: 'Konsekwencje poddania się' },
      { index: 3, title: 'Cicha szansa blisko', description: 'Ukryta możliwość' },
      { index: 4, title: 'Rada kart', description: 'Wskazówka na teraz' }
    ]
  },
  {
    id: 'piramida',
    categoryId: 'problemy',
    name: 'Piramida',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Główny problem', description: 'Centralne pytanie' },
      { index: 2, title: 'Możliwości i czynniki', description: 'Zewnętrzne wpływy' },
      { index: 3, title: 'Przeszkody i rozwiązania', description: 'Jak przezwyciężyć' },
      { index: 4, title: 'Niezbędne działania', description: 'Co należy zrobić' },
      { index: 5, title: 'Przewidywany rozwój', description: 'Ostateczna decyzja' }
    ]
  },
  {
    id: 'nieskonczonosc',
    categoryId: 'problemy',
    name: 'Nieskończoność',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Sytuacja obecna', description: 'Stan w chwili obecnej' },
      { index: 2, title: 'Nadzieje i obawy', description: 'Twoje oczekiwania i lęki' },
      { index: 3, title: 'Przeszkody', description: 'Wewnętrzne i zewnętrzne blokady' },
      { index: 4, title: 'Punkt wyjścia', description: 'Rozwój sytuacji' },
      { index: 5, title: 'Co to da', description: 'Korzyści z rozwiązania' },
      { index: 6, title: 'Ostateczny wynik', description: 'Finał sprawy' }
    ]
  },
  {
    id: 'dlaczego_nie_udaje',
    categoryId: 'problemy',
    name: 'Dlaczego nic mi się nie udaje?',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Główna przyczyna', description: 'Źródło problemów' },
      { index: 2, title: 'Popełniane błędy', description: 'Co robisz źle' },
      { index: 3, title: 'Co zmienić', description: 'Niezbędne zmiany' },
      { index: 4, title: 'Jak odwrócić los', description: 'Sposób na poprawę' },
      { index: 5, title: 'Rezultat działania', description: 'Co przyniesie zmiana' }
    ]
  },

  // KARMICZNE
  {
    id: 'obciazenie_karma',
    categoryId: 'karmiczne',
    name: 'Obciążenie Karmą',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Źródło problemów', description: 'Korzenie z przeszłości' },
      { index: 2, title: 'Wpływ karmy teraz', description: 'Jak karma działa obecnie' },
      { index: 3, title: 'Rady rozwiązania', description: 'Jak rozwiązać problem' },
      { index: 4, title: 'Zasoby i pomocnicy', description: 'Kto może pomóc' },
      { index: 5, title: 'Wyniki wysiłków', description: 'Efekty przezwyciężenia karmy' }
    ]
  },
  {
    id: 'bramy_zycia',
    categoryId: 'karmiczne',
    name: 'Bramy Życia',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Wpływ przeszłości', description: 'Co kształtuje teraźniejszość' },
      { index: 2, title: 'Przeniesiona karma', description: 'Wpływ na bieżące wydarzenia' },
      { index: 3, title: 'Prawdziwy cel życia', description: 'Twoje przeznaczenie' },
      { index: 4, title: 'Misja życiowa', description: 'Do czego jesteś powołany/a' },
      { index: 5, title: 'Tworzona karma', description: 'Konsekwencje bieżących działań' },
      { index: 6, title: 'Przyszłe konsekwencje', description: 'Karmiczne lekcje' },
      { index: 7, title: 'Główne przeszkody', description: 'Blokady i pomoc' }
    ]
  },
  {
    id: 'poprzednie_wcielenie',
    categoryId: 'karmiczne',
    name: 'Poprzednie wcielenie',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Wpływ wcieleń', description: 'Ogólny wpływ na teraźniejszość' },
      { index: 2, title: 'Pierwszy motyw', description: 'Powtarzający się temat' },
      { index: 3, title: 'Drugi motyw', description: 'Kolejny powtarzający się temat' },
      { index: 4, title: 'Warunki ostatniej inkarnacji', description: 'Główne okoliczności' },
      { index: 5, title: 'Kluczowe okoliczności', description: 'Ważne wydarzenia' },
      { index: 6, title: 'Przeniesione lekcje', description: 'Wiedza z poprzedniego życia' },
      { index: 7, title: 'Główne pytanie', description: 'Co wymaga uwagi teraz' }
    ]
  },

  // OSOBOWOŚĆ
  {
    id: 'triada',
    categoryId: 'osobowosc',
    name: 'Triada',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Obecne skupienie', description: 'Na czym się koncentrujesz' },
      { index: 2, title: 'Wpływ przeszłości', description: 'Co wciąż oddziałuje' },
      { index: 3, title: 'Nadchodzące zmiany', description: 'Co się zmieni' },
      { index: 4, title: 'Cechy intelektualne', description: 'Twoje umiejętności umysłowe' },
      { index: 5, title: 'Pomoc od bliskich', description: 'Wsparcie rodziny/przyjaciół' },
      { index: 6, title: 'Cechy temperamentu', description: 'Twój charakter' },
      { index: 7, title: 'Cechy wspierające rozwój', description: 'Co pomaga Ci rosnąć' }
    ]
  },
  {
    id: 'przyszlosc',
    categoryId: 'osobowosc',
    name: 'Przyszłość',
    cardCount: 5,
    positions: [
      { index: 1, title: 'Wpływ przeszłości', description: 'Co kształtuje przyszłość' },
      { index: 2, title: 'Niedawne wydarzenia', description: 'Co właśnie się wydarzyło' },
      { index: 3, title: 'Obecny stan', description: 'Gdzie jesteś teraz' },
      { index: 4, title: 'Przyszłe perspektywy', description: 'Co nadchodzi' },
      { index: 5, title: 'Długoterminowa przyszłość', description: 'Daleka przyszłość' }
    ]
  },
  {
    id: 'kabalistyczny_krzyz',
    categoryId: 'osobowosc',
    name: 'Kabalistyczny Krzyż',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Wewnętrzny stan', description: 'Twoje emocje' },
      { index: 2, title: 'Wpływ doświadczeń', description: 'Jak przeszłość oddziałuje' },
      { index: 3, title: 'Zewnętrzne zachowanie', description: 'Jak widzą Cię inni' },
      { index: 4, title: 'Nadchodzące możliwości', description: 'Perspektywy' },
      { index: 5, title: 'Przyszłe zmiany', description: 'Transformacje' },
      { index: 6, title: 'Długoterminowe trendy', description: 'Rozwój w przyszłości' },
      { index: 7, title: 'Obecny stan', description: 'Interakcja z otoczeniem' }
    ]
  },
  {
    id: 'prokrastynacja',
    categoryId: 'osobowosc',
    name: 'Jak przestać odkładać wszystko na później?',
    cardCount: 2,
    positions: [
      { index: 1, title: 'Dlaczego odkładam', description: 'Przyczyna prokrastynacji' },
      { index: 2, title: 'Jak odzyskać motywację', description: 'Sposób na zmianę' }
    ]
  },
  {
    id: 'siedem_czakr',
    categoryId: 'osobowosc',
    name: 'Siedem Czakr',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Ideały i marzenia', description: 'Korona - plany życiowe' },
      { index: 2, title: 'Kluczowe kwestie', description: 'Trzecie oko - teraźniejszość i przyszłość' },
      { index: 3, title: 'Sposoby osiągania celów', description: 'Gardło - wyrażanie osobowości' },
      { index: 4, title: 'Stan emocjonalny', description: 'Serce - uczucia' },
      { index: 5, title: 'Wyrażanie uczuć', description: 'Splot słoneczny - ekspresja' },
      { index: 6, title: 'Zdrowie i dobrostan', description: 'Sakralna - energia życiowa' },
      { index: 7, title: 'Energia seksualna', description: 'Podstawy - temperament' }
    ]
  },

  // EDUKACJA
  {
    id: 'romb_merkurego',
    categoryId: 'edukacja',
    name: 'Romb Merkurego',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Sukces w edukacji', description: 'Początek/kontynuacja nauki' },
      { index: 2, title: 'Ukryte talenty', description: 'Zdolności do rozwoju' },
      { index: 3, title: 'Unikanie problemów', description: 'Jak unikać trudności' },
      { index: 4, title: 'Czynniki utrudniające', description: 'Przeszkody intelektualne' },
      { index: 5, title: 'Poszerzanie horyzontów', description: 'Potrzeba rozwoju' },
      { index: 6, title: 'Realizacja pomysłów', description: 'Wdrażanie koncepcji' },
      { index: 7, title: 'Gotowość koncepcji', description: 'Czy pomysły są gotowe' }
    ]
  },
  {
    id: 'rozwoj_intelektualny',
    categoryId: 'edukacja',
    name: 'Rozwój intelektualny',
    cardCount: 6,
    positions: [
      { index: 1, title: 'Nauki humanistyczne', description: 'Umiejętności w humanistyce' },
      { index: 2, title: 'Nauki ścisłe', description: 'Potencjał w naukach ścisłych' },
      { index: 3, title: 'Nauki przyrodnicze', description: 'Możliwości w przyrodzie' },
      { index: 4, title: 'Zdolności intelektualne', description: 'Przegląd umiejętności' },
      { index: 5, title: 'Podejście do nauki', description: 'Najlepszy styl uczenia się' },
      { index: 6, title: 'Wyniki nauczania', description: 'Przewidywane korzyści' }
    ]
  },
  {
    id: 'mistyczny_krag_neptuna',
    categoryId: 'edukacja',
    name: 'Mistyczny Krąg Neptuna',
    cardCount: 7,
    positions: [
      { index: 1, title: 'Szukanie instytucji', description: 'Odpowiednie miejsce nauki ezoterycznej' },
      { index: 2, title: 'Zdolności ezoteryczne', description: 'Twoje ukryte talenty' },
      { index: 3, title: 'Poziom intuicji', description: 'Rozwój szóstego zmysłu' },
      { index: 4, title: 'Energia do praktyk', description: 'Moc do praktyk okultystycznych' },
      { index: 5, title: 'Wyniki od początku', description: 'Oczekiwane efekty nauki' },
      { index: 6, title: 'Praktyki jako zawód', description: 'Ezoteryka jako profesja' },
      { index: 7, title: 'Cechy mentora', description: 'Charakterystyka nauczyciela' }
    ]
  }
];

export const getSpreadsByCategory = (categoryId: string): Spread[] => {
  return spreads.filter(spread => spread.categoryId === categoryId);
};

export const getSpreadById = (spreadId: string): Spread | undefined => {
  return spreads.find(spread => spread.id === spreadId);
};

export const getCategoryById = (categoryId: string): SpreadCategory | undefined => {
  return spreadCategories.find(cat => cat.id === categoryId);
};
