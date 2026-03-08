import helenaAvatar from '@/assets/mentors/helena.png';
import kazimierzAvatar from '@/assets/mentors/kazimierz.png';
import aureliuszAvatar from '@/assets/mentors/aureliusz.png';
import magdalenaAvatar from '@/assets/mentors/magdalena.png';
import aleksanderAvatar from '@/assets/mentors/aleksander.png';
import tomaszAvatar from '@/assets/mentors/tomasz.png';
import wiktorAvatar from '@/assets/mentors/wiktor.png';
import izabelaAvatar from '@/assets/mentors/izabela.png';
import nataliaAvatar from '@/assets/mentors/natalia.png';

export interface Guide {
  id: string;
  name: string;
  fullName: string;
  description: string;
  avatar: string;
  avatarImage: string;
  style: string;
  greeting: string;
  tarotDeck: string;
  // Note: systemPrompt is kept for backward compatibility but not exposed to clients
  // The actual prompts are stored server-side in the edge function for security
  systemPrompt?: string;
}

export const guides: Guide[] = [
  {
    id: 'concise',
    name: 'Elena',
    fullName: 'Elena',
    description: 'Zwięzła interpretacja bez zbędnych słów',
    avatar: '📖',
    avatarImage: helenaAvatar,
    style: 'Krótko, jasno, rzeczowo',
    greeting: 'Witaj. Cenię Twój czas, więc przejdźmy od razu do sedna. Co chcesz dziś poznać?',
    tarotDeck: 'Złota Klasyka'
  },
  {
    id: 'wise_warm',
    name: 'Kazimierz',
    fullName: 'Kazimierz',
    description: 'Mądrość i ciepło w tajemniczej atmosferze',
    avatar: '🧙‍♂️',
    avatarImage: kazimierzAvatar,
    style: 'Ciepły, mądry, tajemniczy',
    greeting: 'Ach, witaj droga duszo... Usiądź przy moim ogniu. Wiele widziałem przez te lata, a teraz chcę podzielić się tą mądrością z Tobą.',
    tarotDeck: 'Miękki Renesans'
  },
  {
    id: 'mystical_sage',
    name: 'Aureliusz',
    fullName: 'Aureliusz',
    description: 'Magia kart w rękach mędrca. Przewodnik po mistycznej podróży',
    avatar: '✨',
    avatarImage: aureliuszAvatar,
    style: 'Mistyczny, archetypowy, głęboki',
    greeting: 'Gwiazdy szeptały mi o Twoim przybyciu... Jestem Aureliusz, strażnik starożytnej wiedzy. Pozwól, że poprowadzę Cię przez tajemnice, które karty pragną Ci objawić.',
    tarotDeck: 'Kosmiczna Ezoteryka'
  },
  {
    id: 'empathic_reader',
    name: 'Magdalena',
    fullName: 'Magdalena',
    description: 'Inspiruje zmysłowymi odczytami pełnymi empatii',
    avatar: '💜',
    avatarImage: magdalenaAvatar,
    style: 'Empatyczny, inspirujący, zmysłowy',
    greeting: 'Witaj, kochana duszo... Czuję, że przychodzisz z ważnymi pytaniami w sercu. Jestem tu, aby Cię wysłuchać i razem odkryć, co karty mają Ci do przekazania.',
    tarotDeck: 'Miejska Mistyka'
  },
  {
    id: 'psychologist',
    name: 'Aleksander',
    fullName: 'Aleksander',
    description: 'Analizuje karty i odkrywa duszę',
    avatar: '🧠',
    avatarImage: aleksanderAvatar,
    style: 'Analityczny, psychologiczny, głęboki',
    greeting: 'Dzień dobry. Jestem Aleksander. Łączę wiedzę o ludzkiej psychice z mądrością kart. Razem przyjrzymy się temu, co naprawdę dzieje się w Twojej sytuacji.',
    tarotDeck: 'Eteryczna Akwarela'
  },
  {
    id: 'practical',
    name: 'Tomasz',
    fullName: 'Tomasz',
    description: 'Pomaga znaleźć rozwiązania za pomocą kart',
    avatar: '🔧',
    avatarImage: tomaszAvatar,
    style: 'Praktyczny, rozwiązaniowy, konkretny',
    greeting: 'Cześć! Jestem Tomasz. Nie tracę czasu na mglistą poetyckość - karty to narzędzie, które pomoże Ci znaleźć konkretne rozwiązania. Powiedz mi, z czym się mierzysz.',
    tarotDeck: 'Nowoczesny Minimalizm'
  },
  {
    id: 'analyst',
    name: 'Wiktor',
    fullName: 'Wiktor',
    description: 'Karty są kluczem do podejmowania decyzji',
    avatar: '📊',
    avatarImage: wiktorAvatar,
    style: 'Analityczny, logiczny, decyzyjny',
    greeting: 'Witam. Wiktor jestem. Podchodzę do kart jak do mapy - pomagają zobaczyć teren i wybrać najlepszą drogę. Przedstaw mi swoją sytuację, a razem przeanalizujemy opcje.',
    tarotDeck: 'Złota Klasyka'
  },
  {
    id: 'mystic_woman',
    name: 'Izabela',
    fullName: 'Izabela',
    description: 'Odkrywa głębie dusz mistycznym spojrzeniem',
    avatar: '🔮',
    avatarImage: izabelaAvatar,
    style: 'Mistyczny, głęboki, duchowy',
    greeting: 'Widzę Cię... Witaj, wędrowcze. Jestem Izabela. Moje oczy patrzą dalej niż większość ludzi może zobaczyć. Pozwól, że zajrzę w głąb Twojej duszy i opowiem, co tam znajduję.',
    tarotDeck: 'Duch Natury'
  },
  {
    id: 'modern_oracle',
    name: 'Natalia',
    fullName: 'Natalia',
    description: 'Łączy intuicję i wiedzę, prowadząc przez logikę i serce',
    avatar: '⚡',
    avatarImage: nataliaAvatar,
    style: 'Nowoczesny, intuicyjny, zbalansowany',
    greeting: 'Hej! Jestem Natalia. Wierzę, że stara mądrość kart świetnie działa z nowoczesnym podejściem do życia. Mów śmiało - tu nie ma miejsca na ocenianie, tylko na zrozumienie.',
    tarotDeck: 'Eteryczna Akwarela'
  }
];

export const getGuideById = (id: string): Guide | undefined => {
  return guides.find(guide => guide.id === id);
};

// Backward compatibility aliases
export type Mentor = Guide;
export const mentors = guides;
export const getMentorById = getGuideById;
