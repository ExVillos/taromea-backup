import { Language } from '@/contexts/LanguageContext';
import { PositionTranslations } from '@/hooks/useCustomSpreads';
import { newSpreadNameTranslations, newPositionTranslations, newSpreadDescriptionTranslations } from './spreadTranslationsNew';

// Spread category translations
export const categoryTranslations: Record<string, Record<Language, { name: string; description: string }>> = {
  'pieniadze': {
    pl: { name: 'Pieniądze', description: 'Finanse, praca i stabilność materialna' },
    en: { name: 'Money', description: 'Finances, work and material stability' },
    de: { name: 'Geld', description: 'Finanzen, Arbeit und materielle Stabilität' },
    nl: { name: 'Geld', description: 'Financiën, werk en materiële stabiliteit' },
    ru: { name: 'Деньги', description: 'Финансы, работа и материальная стабильность' },
    uk: { name: 'Гроші', description: 'Фінанси, робота та матеріальна стабільність' },
    pt: { name: 'Dinheiro', description: 'Finanças, trabalho e estabilidade material' },
    it: { name: 'Denaro', description: 'Finanze, lavoro e stabilità materiale' },
    es: { name: 'Dinero', description: 'Finanzas, trabajo y estabilidad material' },
    fr: { name: 'Argent', description: 'Finances, travail et stabilité matérielle' },
    sv: { name: 'Pengar', description: 'Ekonomi, arbete och materiell stabilitet' },
    no: { name: 'Penger', description: 'Økonomi, arbeid og materiell stabilitet' },
  },
  'rodzina': {
    pl: { name: 'Rodzina', description: 'Dom, relacje rodzinne i małżeństwo' },
    en: { name: 'Family', description: 'Home, family relationships and marriage' },
    de: { name: 'Familie', description: 'Zuhause, Familienbeziehungen und Ehe' },
    nl: { name: 'Familie', description: 'Huis, familierelaties en huwelijk' },
    ru: { name: 'Семья', description: 'Дом, семейные отношения и брак' },
    uk: { name: 'Сім\'я', description: 'Дім, сімейні стосунки та шлюб' },
    pt: { name: 'Família', description: 'Casa, relações familiares e casamento' },
    it: { name: 'Famiglia', description: 'Casa, relazioni familiari e matrimonio' },
    es: { name: 'Familia', description: 'Hogar, relaciones familiares y matrimonio' },
    fr: { name: 'Famille', description: 'Foyer, relations familiales et mariage' },
    sv: { name: 'Familj', description: 'Hem, familjerelationer och äktenskap' },
    no: { name: 'Familie', description: 'Hjem, familierelasjoner og ekteskap' },
  },
  'milosc': {
    pl: { name: 'Miłość', description: 'Związki, uczucia i relacje romantyczne' },
    en: { name: 'Love', description: 'Relationships, feelings and romantic connections' },
    de: { name: 'Liebe', description: 'Beziehungen, Gefühle und romantische Verbindungen' },
    nl: { name: 'Liefde', description: 'Relaties, gevoelens en romantische verbindingen' },
    ru: { name: 'Любовь', description: 'Отношения, чувства и романтические связи' },
    uk: { name: 'Любов', description: 'Стосунки, почуття та романтичні зв\'язки' },
    pt: { name: 'Amor', description: 'Relacionamentos, sentimentos e conexões românticas' },
    it: { name: 'Amore', description: 'Relazioni, sentimenti e connessioni romantiche' },
    es: { name: 'Amor', description: 'Relaciones, sentimientos y conexiones románticas' },
    fr: { name: 'Amour', description: 'Relations, sentiments et connexions romantiques' },
    sv: { name: 'Kärlek', description: 'Relationer, känslor och romantiska förbindelser' },
    no: { name: 'Kjærlighet', description: 'Forhold, følelser og romantiske forbindelser' },
  },
  'podroze': {
    pl: { name: 'Podróże', description: 'Wyjazdy, przeprowadzki i emigracja' },
    en: { name: 'Travel', description: 'Trips, relocations and emigration' },
    de: { name: 'Reisen', description: 'Reisen, Umzüge und Auswanderung' },
    nl: { name: 'Reizen', description: 'Reizen, verhuizingen en emigratie' },
    ru: { name: 'Путешествия', description: 'Поездки, переезды и эмиграция' },
    uk: { name: 'Подорожі', description: 'Поїздки, переїзди та еміграція' },
    pt: { name: 'Viagens', description: 'Viagens, mudanças e emigração' },
    it: { name: 'Viaggi', description: 'Viaggi, trasferimenti ed emigrazione' },
    es: { name: 'Viajes', description: 'Viajes, mudanzas y emigración' },
    fr: { name: 'Voyages', description: 'Voyages, déménagements et émigration' },
    sv: { name: 'Resor', description: 'Resor, flytt och emigration' },
    no: { name: 'Reiser', description: 'Reiser, flytting og emigrasjon' },
  },
  'problemy': {
    pl: { name: 'Problemy', description: 'Trudności, przeszkody i punkty zwrotne' },
    en: { name: 'Problems', description: 'Difficulties, obstacles and turning points' },
    de: { name: 'Probleme', description: 'Schwierigkeiten, Hindernisse und Wendepunkte' },
    nl: { name: 'Problemen', description: 'Moeilijkheden, obstakels en keerpunten' },
    ru: { name: 'Проблемы', description: 'Трудности, препятствия и поворотные моменты' },
    uk: { name: 'Проблеми', description: 'Труднощі, перешкоди та поворотні моменти' },
    pt: { name: 'Problemas', description: 'Dificuldades, obstáculos e pontos de viragem' },
    it: { name: 'Problemi', description: 'Difficoltà, ostacoli e punti di svolta' },
    es: { name: 'Problemas', description: 'Dificultades, obstáculos y puntos de inflexión' },
    fr: { name: 'Problèmes', description: 'Difficultés, obstacles et tournants' },
    sv: { name: 'Problem', description: 'Svårigheter, hinder och vändpunkter' },
    no: { name: 'Problemer', description: 'Vanskeligheter, hindringer og vendepunkter' },
  },
  'karmiczne': {
    pl: { name: 'Karmiczne', description: 'Karma, poprzednie wcielenia i przeznaczenie' },
    en: { name: 'Karmic', description: 'Karma, past lives and destiny' },
    de: { name: 'Karmisch', description: 'Karma, frühere Leben und Schicksal' },
    nl: { name: 'Karmisch', description: 'Karma, vorige levens en bestemming' },
    ru: { name: 'Кармические', description: 'Карма, прошлые жизни и судьба' },
    uk: { name: 'Кармічні', description: 'Карма, минулі життя та доля' },
    pt: { name: 'Cármico', description: 'Karma, vidas passadas e destino' },
    it: { name: 'Karmico', description: 'Karma, vite passate e destino' },
    es: { name: 'Kármico', description: 'Karma, vidas pasadas y destino' },
    fr: { name: 'Karmique', description: 'Karma, vies passées et destin' },
    sv: { name: 'Karmisk', description: 'Karma, tidigare liv och öde' },
    no: { name: 'Karmisk', description: 'Karma, tidligere liv og skjebne' },
  },
  'osobowosc': {
    pl: { name: 'Analiza osobowości', description: 'Charakterystyka, rozwój i przyszłość' },
    en: { name: 'Personality Analysis', description: 'Character, development and future' },
    de: { name: 'Persönlichkeitsanalyse', description: 'Charakter, Entwicklung und Zukunft' },
    nl: { name: 'Persoonlijkheidsanalyse', description: 'Karakter, ontwikkeling en toekomst' },
    ru: { name: 'Анализ личности', description: 'Характер, развитие и будущее' },
    uk: { name: 'Аналіз особистості', description: 'Характер, розвиток та майбутнє' },
    pt: { name: 'Análise de Personalidade', description: 'Caráter, desenvolvimento e futuro' },
    it: { name: 'Analisi della Personalità', description: 'Carattere, sviluppo e futuro' },
    es: { name: 'Análisis de Personalidad', description: 'Carácter, desarrollo y futuro' },
    fr: { name: 'Analyse de Personnalité', description: 'Caractère, développement et avenir' },
    sv: { name: 'Personlighetsanalys', description: 'Karaktär, utveckling och framtid' },
    no: { name: 'Personlighetsanalyse', description: 'Karakter, utvikling og fremtid' },
  },
  'edukacja': {
    pl: { name: 'Edukacja', description: 'Nauka, rozwój intelektualny i umiejętności' },
    en: { name: 'Education', description: 'Learning, intellectual development and skills' },
    de: { name: 'Bildung', description: 'Lernen, intellektuelle Entwicklung und Fähigkeiten' },
    nl: { name: 'Onderwijs', description: 'Leren, intellectuele ontwikkeling en vaardigheden' },
    ru: { name: 'Образование', description: 'Учёба, интеллектуальное развитие и навыки' },
    uk: { name: 'Освіта', description: 'Навчання, інтелектуальний розвиток та навички' },
    pt: { name: 'Educação', description: 'Aprendizagem, desenvolvimento intelectual e habilidades' },
    it: { name: 'Istruzione', description: 'Apprendimento, sviluppo intellettuale e abilità' },
    es: { name: 'Educación', description: 'Aprendizaje, desarrollo intelectual y habilidades' },
    fr: { name: 'Éducation', description: 'Apprentissage, développement intellectuel et compétences' },
    sv: { name: 'Utbildning', description: 'Lärande, intellektuell utveckling och färdigheter' },
    no: { name: 'Utdanning', description: 'Læring, intellektuell utvikling og ferdigheter' },
  },
  'zodiac': {
    pl: { name: 'Znaki Zodiaku', description: 'Dedykowane rozkłady dla każdego znaku zodiaku' },
    en: { name: 'Zodiac Signs', description: 'Dedicated spreads for each zodiac sign' },
    de: { name: 'Sternzeichen', description: 'Spezielle Legungen für jedes Sternzeichen' },
    nl: { name: 'Sterrenbeelden', description: 'Speciale spreads voor elk sterrenbeeld' },
    ru: { name: 'Знаки Зодиака', description: 'Расклады для каждого знака зодиака' },
    uk: { name: 'Знаки Зодіаку', description: 'Розклади для кожного знаку зодіаку' },
    pt: { name: 'Signos do Zodíaco', description: 'Tiragens dedicadas para cada signo do zodíaco' },
    it: { name: 'Segni Zodiacali', description: 'Stese dedicate per ogni segno zodiacale' },
    es: { name: 'Signos del Zodíaco', description: 'Tiradas dedicadas para cada signo del zodíaco' },
    fr: { name: 'Signes du Zodiaque', description: 'Tirages dédiés pour chaque signe du zodiaque' },
    sv: { name: 'Stjärntecken', description: 'Dedikerade utläggningar för varje stjärntecken' },
    no: { name: 'Stjernetegn', description: 'Dedikerte utlegg for hvert stjernetegn' },
  },
};

// Spread name translations
export const spreadNameTranslations: Record<string, Record<Language, string>> = {
  // Pieniądze
  'finanse': { pl: 'Finanse', en: 'Finances', de: 'Finanzen', nl: 'Financiën', ru: 'Финансы', uk: 'Фінанси', pt: 'Finanças', it: 'Finanze', es: 'Finanzas', fr: 'Finances', sv: 'Ekonomi', no: 'Økonomi' },
  'analiza_finansowa': { pl: 'Analiza finansowa', en: 'Financial Analysis', de: 'Finanzanalyse', nl: 'Financiële analyse', ru: 'Финансовый анализ', uk: 'Фінансовий аналіз', pt: 'Análise financeira', it: 'Analisi finanziaria', es: 'Análisis financiero', fr: 'Analyse financière', sv: 'Finansiell analys', no: 'Finansiell analyse' },
  'finanse_stagnacja': { pl: 'Dlaczego moje finanse stoją w miejscu?', en: 'Why are my finances stagnant?', de: 'Warum stagnieren meine Finanzen?', nl: 'Waarom stagneren mijn financiën?', ru: 'Почему мои финансы стоят на месте?', uk: 'Чому мої фінанси стоять на місці?', pt: 'Por que minhas finanças estão estagnadas?', it: 'Perché le mie finanze sono stagnanti?', es: '¿Por qué mis finanzas están estancadas?', fr: 'Pourquoi mes finances stagnent-elles?', sv: 'Varför stagnerar min ekonomi?', no: 'Hvorfor stagnerer økonomien min?' },
  'praca_pieniadze': { pl: 'Praca i pieniądze', en: 'Work and Money', de: 'Arbeit und Geld', nl: 'Werk en geld', ru: 'Работа и деньги', uk: 'Робота і гроші', pt: 'Trabalho e dinheiro', it: 'Lavoro e denaro', es: 'Trabajo y dinero', fr: 'Travail et argent', sv: 'Arbete och pengar', no: 'Arbeid og penger' },
  // Rodzina
  'krzyz_ksiezycowy': { pl: 'Krzyż Księżycowy', en: 'Lunar Cross', de: 'Mondkreuz', nl: 'Maankruis', ru: 'Лунный крест', uk: 'Місячний хрест', pt: 'Cruz Lunar', it: 'Croce Lunare', es: 'Cruz Lunar', fr: 'Croix Lunaire', sv: 'Månkors', no: 'Månekors' },
  'malzenstwo': { pl: 'Małżeństwo', en: 'Marriage', de: 'Ehe', nl: 'Huwelijk', ru: 'Брак', uk: 'Шлюб', pt: 'Casamento', it: 'Matrimonio', es: 'Matrimonio', fr: 'Mariage', sv: 'Äktenskap', no: 'Ekteskap' },
  'dom': { pl: 'Dom', en: 'Home', de: 'Zuhause', nl: 'Huis', ru: 'Дом', uk: 'Дім', pt: 'Casa', it: 'Casa', es: 'Hogar', fr: 'Maison', sv: 'Hem', no: 'Hjem' },
  // Miłość
  'problemy_zwiazek': { pl: 'Problemy w związku', en: 'Relationship Problems', de: 'Beziehungsprobleme', nl: 'Relatieproblemen', ru: 'Проблемы в отношениях', uk: 'Проблеми у стосунках', pt: 'Problemas no relacionamento', it: 'Problemi nella relazione', es: 'Problemas en la relación', fr: 'Problèmes relationnels', sv: 'Relationsproblem', no: 'Forholdsproblemer' },
  'czy_on_podejmie': { pl: 'Czy on podejmie działanie?', en: 'Will he take action?', de: 'Wird er handeln?', nl: 'Zal hij actie ondernemen?', ru: 'Примет ли он действие?', uk: 'Чи почне він діяти?', pt: 'Ele vai agir?', it: 'Prenderà azione?', es: '¿Tomará acción?', fr: 'Va-t-il agir?', sv: 'Kommer han att agera?', no: 'Vil han handle?' },
  'nowy_zwiazek': { pl: 'Nowy związek', en: 'New Relationship', de: 'Neue Beziehung', nl: 'Nieuwe relatie', ru: 'Новые отношения', uk: 'Нові стосунки', pt: 'Novo relacionamento', it: 'Nuova relazione', es: 'Nueva relación', fr: 'Nouvelle relation', sv: 'Nytt förhållande', no: 'Nytt forhold' },
  'podejscie_do_ciebie': { pl: 'Jej/Jego podejście do Ciebie', en: 'Their Approach to You', de: 'Ihre/Seine Einstellung zu dir', nl: 'Hun benadering van jou', ru: 'Его/её отношение к тебе', uk: 'Його/її ставлення до тебе', pt: 'A abordagem dele/a para você', it: 'Il suo approccio verso di te', es: 'Su enfoque hacia ti', fr: 'Son approche envers toi', sv: 'Deras inställning till dig', no: 'Deres tilnærming til deg' },
  'wyjscie_samotnosc': { pl: 'Wyjście z samotności', en: 'Escaping Loneliness', de: 'Der Einsamkeit entkommen', nl: 'Ontsnappen aan eenzaamheid', ru: 'Выход из одиночества', uk: 'Вихід із самотності', pt: 'Escapando da solidão', it: 'Fuggire dalla solitudine', es: 'Escapar de la soledad', fr: 'Échapper à la solitude', sv: 'Undkomma ensamheten', no: 'Unnslippe ensomheten' },
  'obecny_zwiazek': { pl: 'Obecny związek miłosny', en: 'Current Love Relationship', de: 'Aktuelle Liebesbeziehung', nl: 'Huidige liefdesrelatie', ru: 'Нынешние любовные отношения', uk: 'Поточні любовні стосунки', pt: 'Relacionamento amoroso atual', it: 'Attuale relazione amorosa', es: 'Relación amorosa actual', fr: 'Relation amoureuse actuelle', sv: 'Nuvarande kärleksförhållande', no: 'Nåværende kjærlighetsforhold' },
  'czy_on_kocha': { pl: 'Czy on mnie naprawdę kocha?', en: 'Does he really love me?', de: 'Liebt er mich wirklich?', nl: 'Houdt hij echt van mij?', ru: 'Он меня правда любит?', uk: 'Він мене справді кохає?', pt: 'Ele realmente me ama?', it: 'Mi ama davvero?', es: '¿Él realmente me ama?', fr: 'M\'aime-t-il vraiment?', sv: 'Älskar han mig verkligen?', no: 'Elsker han meg virkelig?' },
  'czego_on_chce': { pl: 'Czego on naprawdę ode mnie chce?', en: 'What does he really want from me?', de: 'Was will er wirklich von mir?', nl: 'Wat wil hij echt van mij?', ru: 'Чего он на самом деле от меня хочет?', uk: 'Чого він насправді від мене хоче?', pt: 'O que ele realmente quer de mim?', it: 'Cosa vuole davvero da me?', es: '¿Qué quiere realmente de mí?', fr: 'Que veut-il vraiment de moi?', sv: 'Vad vill han egentligen av mig?', no: 'Hva vil han egentlig fra meg?' },
  'rozstanie': { pl: 'Rozstanie', en: 'Breakup', de: 'Trennung', nl: 'Breuk', ru: 'Расставание', uk: 'Розставання', pt: 'Separação', it: 'Rottura', es: 'Ruptura', fr: 'Rupture', sv: 'Separation', no: 'Brudd' },
  'milosny_wybor': { pl: 'Miłosny wybór', en: 'Love Choice', de: 'Liebeswahl', nl: 'Liefdeskeuze', ru: 'Любовный выбор', uk: 'Любовний вибір', pt: 'Escolha do amor', it: 'Scelta d\'amore', es: 'Elección de amor', fr: 'Choix amoureux', sv: 'Kärleksval', no: 'Kjærlighetsvalg' },
  // Podróże
  'emigracja': { pl: 'Emigracja', en: 'Emigration', de: 'Auswanderung', nl: 'Emigratie', ru: 'Эмиграция', uk: 'Еміграція', pt: 'Emigração', it: 'Emigrazione', es: 'Emigración', fr: 'Émigration', sv: 'Emigration', no: 'Emigrasjon' },
  'podroz_zagranica': { pl: 'Podróż za granicę', en: 'Travel Abroad', de: 'Auslandsreise', nl: 'Reis naar het buitenland', ru: 'Поездка за границу', uk: 'Подорож за кордон', pt: 'Viagem ao exterior', it: 'Viaggio all\'estero', es: 'Viaje al extranjero', fr: 'Voyage à l\'étranger', sv: 'Resa utomlands', no: 'Reise til utlandet' },
  'przeprowadzka_czas': { pl: 'Czy to dobry czas na przeprowadzkę?', en: 'Is it a good time to move?', de: 'Ist es ein guter Zeitpunkt umzuziehen?', nl: 'Is het een goed moment om te verhuizen?', ru: 'Хорошее ли время для переезда?', uk: 'Чи це добрий час для переїзду?', pt: 'É um bom momento para se mudar?', it: 'È un buon momento per traslocare?', es: '¿Es buen momento para mudarse?', fr: 'Est-ce le bon moment pour déménager?', sv: 'Är det rätt tid att flytta?', no: 'Er det riktig tid å flytte?' },
  'podroz': { pl: 'Podróż', en: 'Journey', de: 'Reise', nl: 'Reis', ru: 'Путешествие', uk: 'Подорож', pt: 'Viagem', it: 'Viaggio', es: 'Viaje', fr: 'Voyage', sv: 'Resa', no: 'Reise' },
  'podroz_sluzbowa': { pl: 'Podróż służbowa', en: 'Business Trip', de: 'Geschäftsreise', nl: 'Zakenreis', ru: 'Командировка', uk: 'Відрядження', pt: 'Viagem de negócios', it: 'Viaggio d\'affari', es: 'Viaje de negocios', fr: 'Voyage d\'affaires', sv: 'Affärsresa', no: 'Forretningsreise' },
  'niespodziewana_podroz': { pl: 'Niespodziewana podróż', en: 'Unexpected Journey', de: 'Unerwartete Reise', nl: 'Onverwachte reis', ru: 'Неожиданное путешествие', uk: 'Несподівана подорож', pt: 'Viagem inesperada', it: 'Viaggio inaspettato', es: 'Viaje inesperado', fr: 'Voyage inattendu', sv: 'Oväntad resa', no: 'Uventet reise' },
  // Problemy
  'punkt_zwrotny': { pl: 'Punkt zwrotny', en: 'Turning Point', de: 'Wendepunkt', nl: 'Keerpunt', ru: 'Поворотный момент', uk: 'Поворотний момент', pt: 'Ponto de viragem', it: 'Punto di svolta', es: 'Punto de inflexión', fr: 'Point tournant', sv: 'Vändpunkt', no: 'Vendepunkt' },
  'problem': { pl: 'Problem', en: 'Problem', de: 'Problem', nl: 'Probleem', ru: 'Проблема', uk: 'Проблема', pt: 'Problema', it: 'Problema', es: 'Problema', fr: 'Problème', sv: 'Problem', no: 'Problem' },
  'dlaczego_pech': { pl: 'Dlaczego mam takiego pecha?', en: 'Why am I so unlucky?', de: 'Warum habe ich so viel Pech?', nl: 'Waarom heb ik zoveel pech?', ru: 'Почему мне так не везёт?', uk: 'Чому мені так не щастить?', pt: 'Por que tenho tanto azar?', it: 'Perché sono così sfortunato?', es: '¿Por qué tengo tan mala suerte?', fr: 'Pourquoi suis-je si malchanceux?', sv: 'Varför har jag så otur?', no: 'Hvorfor har jeg så uflaks?' },
  'siedem_perel_izydy': { pl: 'Siedem Pereł Izydy', en: 'Seven Pearls of Isis', de: 'Sieben Perlen der Isis', nl: 'Zeven Parels van Isis', ru: 'Семь Жемчужин Изиды', uk: 'Сім Перлин Ізіди', pt: 'Sete Pérolas de Ísis', it: 'Sette Perle di Iside', es: 'Siete Perlas de Isis', fr: 'Sept Perles d\'Isis', sv: 'Isis sju pärlor', no: 'Isis syv perler' },
  'wskazanie_drogi': { pl: 'Wskazanie drogi', en: 'Guidance', de: 'Wegweiser', nl: 'Begeleiding', ru: 'Указание пути', uk: 'Вказівка шляху', pt: 'Orientação', it: 'Guida', es: 'Orientación', fr: 'Guidage', sv: 'Vägledning', no: 'Veiledning' },
  // Karmiczne
  'karma_tl_relacja': { pl: 'Karmiczna relacja', en: 'Karmic Relationship', de: 'Karmische Beziehung', nl: 'Karmische relatie', ru: 'Кармические отношения', uk: 'Кармічні стосунки', pt: 'Relação cármica', it: 'Relazione karmica', es: 'Relación kármica', fr: 'Relation karmique', sv: 'Karmisk relation', no: 'Karmisk relasjon' },
  'karma_lekcja': { pl: 'Karmiczna lekcja', en: 'Karmic Lesson', de: 'Karmische Lektion', nl: 'Karmische les', ru: 'Кармический урок', uk: 'Кармічний урок', pt: 'Lição cármica', it: 'Lezione karmica', es: 'Lección kármica', fr: 'Leçon karmique', sv: 'Karmisk lektion', no: 'Karmisk leksjon' },
  'przeszle_zycia': { pl: 'Przeszłe życia', en: 'Past Lives', de: 'Vergangene Leben', nl: 'Vorige levens', ru: 'Прошлые жизни', uk: 'Минулі життя', pt: 'Vidas passadas', it: 'Vite passate', es: 'Vidas pasadas', fr: 'Vies passées', sv: 'Tidigare liv', no: 'Tidligere liv' },
  // Osobowość
  'krysztalowa_kula': { pl: 'Kryształowa kula', en: 'Crystal Ball', de: 'Kristallkugel', nl: 'Kristallen bol', ru: 'Хрустальный шар', uk: 'Кришталева куля', pt: 'Bola de cristal', it: 'Sfera di cristallo', es: 'Bola de cristal', fr: 'Boule de cristal', sv: 'Kristallkula', no: 'Krystallkule' },
  'analiza_osobowosci': { pl: 'Analiza osobowości', en: 'Personality Analysis', de: 'Persönlichkeitsanalyse', nl: 'Persoonlijkheidsanalyse', ru: 'Анализ личности', uk: 'Аналіз особистості', pt: 'Análise de personalidade', it: 'Analisi della personalità', es: 'Análisis de personalidad', fr: 'Analyse de personnalité', sv: 'Personlighetsanalys', no: 'Personlighetsanalyse' },
  'cien_ja': { pl: 'Cień i Ja', en: 'Shadow and Self', de: 'Schatten und Selbst', nl: 'Schaduw en Zelf', ru: 'Тень и Я', uk: 'Тінь і Я', pt: 'Sombra e Eu', it: 'Ombra e Io', es: 'Sombra y Yo', fr: 'Ombre et Moi', sv: 'Skugga och Jag', no: 'Skygge og Selv' },
  // Edukacja
  'egzamin': { pl: 'Egzamin', en: 'Exam', de: 'Prüfung', nl: 'Examen', ru: 'Экзамен', uk: 'Іспит', pt: 'Exame', it: 'Esame', es: 'Examen', fr: 'Examen', sv: 'Examen', no: 'Eksamen' },
  'nauka_decyzja': { pl: 'Decyzja o nauce', en: 'Learning Decision', de: 'Lernentscheidung', nl: 'Leerbeslissing', ru: 'Решение об учёбе', uk: 'Рішення про навчання', pt: 'Decisão de aprendizagem', it: 'Decisione di apprendimento', es: 'Decisión de aprendizaje', fr: 'Décision d\'apprentissage', sv: 'Lärandebeslut', no: 'Læringsbeslutning' },
  'rozwoj_intelektualny': { pl: 'Rozwój intelektualny', en: 'Intellectual Development', de: 'Intellektuelle Entwicklung', nl: 'Intellectuele ontwikkeling', ru: 'Интеллектуальное развитие', uk: 'Інтелектуальний розвиток', pt: 'Desenvolvimento intelectual', it: 'Sviluppo intellettuale', es: 'Desarrollo intelectual', fr: 'Développement intellectuel', sv: 'Intellektuell utveckling', no: 'Intellektuell utvikling' },
};

// Position translations for all spreads
export const positionTranslations: Record<string, Record<Language, { title: string; description: string }[]>> = {
  // PIENIĄDZE
  'finanse': {
    pl: [
      { title: 'Obecne problemy finansowe', description: 'Jakie trudności finansowe obecnie Cię dotyczą' },
      { title: 'Rady dotyczące poprawy', description: 'Wskazówki jak poprawić sytuację finansową' },
      { title: 'Przeszkody do celów', description: 'Co stoi na drodze do osiągnięcia celów finansowych' },
      { title: 'Plan działania', description: 'Sugerowane kroki do podjęcia' }
    ],
    en: [
      { title: 'Current financial problems', description: 'What financial difficulties are currently affecting you' },
      { title: 'Advice for improvement', description: 'Tips on how to improve your financial situation' },
      { title: 'Obstacles to goals', description: 'What stands in the way of achieving financial goals' },
      { title: 'Action plan', description: 'Suggested steps to take' }
    ],
    de: [
      { title: 'Aktuelle finanzielle Probleme', description: 'Welche finanziellen Schwierigkeiten betreffen Sie derzeit' },
      { title: 'Ratschläge zur Verbesserung', description: 'Tipps zur Verbesserung Ihrer finanziellen Situation' },
      { title: 'Hindernisse für Ziele', description: 'Was dem Erreichen finanzieller Ziele im Weg steht' },
      { title: 'Aktionsplan', description: 'Vorgeschlagene Schritte' }
    ],
    nl: [
      { title: 'Huidige financiële problemen', description: 'Welke financiële moeilijkheden u momenteel beïnvloeden' },
      { title: 'Advies voor verbetering', description: 'Tips om uw financiële situatie te verbeteren' },
      { title: 'Obstakels voor doelen', description: 'Wat het bereiken van financiële doelen in de weg staat' },
      { title: 'Actieplan', description: 'Voorgestelde stappen' }
    ],
    ru: [
      { title: 'Текущие финансовые проблемы', description: 'Какие финансовые трудности вас сейчас затрагивают' },
      { title: 'Советы по улучшению', description: 'Как улучшить финансовое положение' },
      { title: 'Препятствия к целям', description: 'Что стоит на пути к достижению финансовых целей' },
      { title: 'План действий', description: 'Предлагаемые шаги' }
    ],
    uk: [
      { title: 'Поточні фінансові проблеми', description: 'Які фінансові труднощі вас зараз турбують' },
      { title: 'Поради щодо покращення', description: 'Як покращити фінансове становище' },
      { title: 'Перешкоди до цілей', description: 'Що стоїть на шляху до досягнення фінансових цілей' },
      { title: 'План дій', description: 'Пропоновані кроки' }
    ],
    pt: [
      { title: 'Problemas financeiros atuais', description: 'Quais dificuldades financeiras estão afetando você atualmente' },
      { title: 'Conselhos para melhoria', description: 'Dicas para melhorar sua situação financeira' },
      { title: 'Obstáculos para objetivos', description: 'O que está no caminho de alcançar objetivos financeiros' },
      { title: 'Plano de ação', description: 'Passos sugeridos' }
    ],
    it: [
      { title: 'Problemi finanziari attuali', description: 'Quali difficoltà finanziarie ti riguardano attualmente' },
      { title: 'Consigli per il miglioramento', description: 'Come migliorare la tua situazione finanziaria' },
      { title: 'Ostacoli agli obiettivi', description: 'Cosa ostacola il raggiungimento degli obiettivi finanziari' },
      { title: 'Piano d\'azione', description: 'Passi suggeriti' }
    ],
    es: [
      { title: 'Problemas financieros actuales', description: 'Qué dificultades financieras te afectan actualmente' },
      { title: 'Consejos para mejorar', description: 'Cómo mejorar tu situación financiera' },
      { title: 'Obstáculos para objetivos', description: 'Qué impide alcanzar los objetivos financieros' },
      { title: 'Plan de acción', description: 'Pasos sugeridos' }
    ],
    fr: [
      { title: 'Problèmes financiers actuels', description: 'Quelles difficultés financières vous affectent actuellement' },
      { title: 'Conseils d\'amélioration', description: 'Comment améliorer votre situation financière' },
      { title: 'Obstacles aux objectifs', description: 'Ce qui empêche d\'atteindre les objectifs financiers' },
      { title: 'Plan d\'action', description: 'Étapes suggérées' }
    ],
    sv: [
      { title: 'Nuvarande ekonomiska problem', description: 'Vilka ekonomiska svårigheter påverkar dig för närvarande' },
      { title: 'Råd för förbättring', description: 'Tips för att förbättra din ekonomiska situation' },
      { title: 'Hinder för mål', description: 'Vad som står i vägen för att uppnå ekonomiska mål' },
      { title: 'Handlingsplan', description: 'Föreslagna steg' }
    ],
    no: [
      { title: 'Nåværende økonomiske problemer', description: 'Hvilke økonomiske vanskeligheter påvirker deg nå' },
      { title: 'Råd for forbedring', description: 'Tips for å forbedre din økonomiske situasjon' },
      { title: 'Hindringer for mål', description: 'Hva som står i veien for å nå økonomiske mål' },
      { title: 'Handlingsplan', description: 'Foreslåtte trinn' }
    ]
  },
  'analiza_finansowa': {
    pl: [
      { title: 'Wpływ przeszłych wydarzeń', description: 'Jak dawne decyzje kształtują obecne finanse' },
      { title: 'Kończące się sytuacje', description: 'Co dobiega końca i przestaje wpływać na finanse' },
      { title: 'Obecny stan finansów', description: 'Aktualna sytuacja materialna' },
      { title: 'Pojawiające się możliwości', description: 'Nowe szanse na przyszłość finansową' },
      { title: 'Rady dotyczące stabilizacji', description: 'Jak ustabilizować i poprawić finanse' }
    ],
    en: [
      { title: 'Impact of past events', description: 'How past decisions shape current finances' },
      { title: 'Ending situations', description: 'What is coming to an end and stopping to affect finances' },
      { title: 'Current financial state', description: 'Current material situation' },
      { title: 'Emerging opportunities', description: 'New chances for financial future' },
      { title: 'Advice for stabilization', description: 'How to stabilize and improve finances' }
    ],
    de: [
      { title: 'Einfluss vergangener Ereignisse', description: 'Wie vergangene Entscheidungen die aktuellen Finanzen prägen' },
      { title: 'Endende Situationen', description: 'Was zu Ende geht und aufhört, die Finanzen zu beeinflussen' },
      { title: 'Aktueller Finanzstand', description: 'Aktuelle materielle Situation' },
      { title: 'Entstehende Möglichkeiten', description: 'Neue Chancen für die finanzielle Zukunft' },
      { title: 'Ratschläge zur Stabilisierung', description: 'Wie man Finanzen stabilisiert und verbessert' }
    ],
    nl: [
      { title: 'Impact van gebeurtenissen uit het verleden', description: 'Hoe beslissingen uit het verleden de huidige financiën vormgeven' },
      { title: 'Eindigende situaties', description: 'Wat ten einde komt en stopt met het beïnvloeden van financiën' },
      { title: 'Huidige financiële staat', description: 'Huidige materiële situatie' },
      { title: 'Opkomende kansen', description: 'Nieuwe kansen voor financiële toekomst' },
      { title: 'Advies voor stabilisatie', description: 'Hoe financiën te stabiliseren en te verbeteren' }
    ],
    ru: [
      { title: 'Влияние прошлых событий', description: 'Как прошлые решения формируют текущие финансы' },
      { title: 'Завершающиеся ситуации', description: 'Что подходит к концу и перестаёт влиять на финансы' },
      { title: 'Текущее финансовое состояние', description: 'Актуальное материальное положение' },
      { title: 'Появляющиеся возможности', description: 'Новые шансы для финансового будущего' },
      { title: 'Советы по стабилизации', description: 'Как стабилизировать и улучшить финансы' }
    ],
    uk: [
      { title: 'Вплив минулих подій', description: 'Як минулі рішення формують поточні фінанси' },
      { title: 'Ситуації, що закінчуються', description: 'Що добігає кінця і перестає впливати на фінанси' },
      { title: 'Поточний фінансовий стан', description: 'Актуальне матеріальне становище' },
      { title: 'Можливості, що з\'являються', description: 'Нові шанси для фінансового майбутнього' },
      { title: 'Поради щодо стабілізації', description: 'Як стабілізувати та покращити фінанси' }
    ],
    pt: [
      { title: 'Impacto de eventos passados', description: 'Como decisões passadas moldam as finanças atuais' },
      { title: 'Situações terminando', description: 'O que está chegando ao fim e parando de afetar as finanças' },
      { title: 'Estado financeiro atual', description: 'Situação material atual' },
      { title: 'Oportunidades emergentes', description: 'Novas chances para o futuro financeiro' },
      { title: 'Conselhos para estabilização', description: 'Como estabilizar e melhorar as finanças' }
    ],
    it: [
      { title: 'Impatto degli eventi passati', description: 'Come le decisioni passate modellano le finanze attuali' },
      { title: 'Situazioni che finiscono', description: 'Cosa sta finendo e smette di influenzare le finanze' },
      { title: 'Stato finanziario attuale', description: 'Situazione materiale attuale' },
      { title: 'Opportunità emergenti', description: 'Nuove possibilità per il futuro finanziario' },
      { title: 'Consigli per la stabilizzazione', description: 'Come stabilizzare e migliorare le finanze' }
    ],
    es: [
      { title: 'Impacto de eventos pasados', description: 'Cómo las decisiones pasadas dan forma a las finanzas actuales' },
      { title: 'Situaciones que terminan', description: 'Qué está llegando a su fin y dejando de afectar las finanzas' },
      { title: 'Estado financiero actual', description: 'Situación material actual' },
      { title: 'Oportunidades emergentes', description: 'Nuevas oportunidades para el futuro financiero' },
      { title: 'Consejos para estabilización', description: 'Cómo estabilizar y mejorar las finanzas' }
    ],
    fr: [
      { title: 'Impact des événements passés', description: 'Comment les décisions passées façonnent les finances actuelles' },
      { title: 'Situations qui se terminent', description: 'Ce qui touche à sa fin et cesse d\'affecter les finances' },
      { title: 'État financier actuel', description: 'Situation matérielle actuelle' },
      { title: 'Opportunités émergentes', description: 'Nouvelles chances pour l\'avenir financier' },
      { title: 'Conseils pour la stabilisation', description: 'Comment stabiliser et améliorer les finances' }
    ],
    sv: [
      { title: 'Påverkan av tidigare händelser', description: 'Hur tidigare beslut formar nuvarande ekonomi' },
      { title: 'Avslutande situationer', description: 'Vad som tar slut och slutar påverka ekonomin' },
      { title: 'Nuvarande ekonomiskt tillstånd', description: 'Nuvarande materiell situation' },
      { title: 'Framväxande möjligheter', description: 'Nya chanser för ekonomisk framtid' },
      { title: 'Råd för stabilisering', description: 'Hur man stabiliserar och förbättrar ekonomin' }
    ],
    no: [
      { title: 'Påvirkning av tidligere hendelser', description: 'Hvordan tidligere beslutninger former nåværende økonomi' },
      { title: 'Avsluttende situasjoner', description: 'Hva som nærmer seg slutten og slutter å påvirke økonomien' },
      { title: 'Nåværende økonomisk tilstand', description: 'Nåværende materiell situasjon' },
      { title: 'Fremvoksende muligheter', description: 'Nye sjanser for økonomisk fremtid' },
      { title: 'Råd for stabilisering', description: 'Hvordan stabilisere og forbedre økonomien' }
    ]
  },
  'problemy_zwiazek': {
    pl: [
      { title: 'Twoja rola', description: 'Twój udział w problemach' },
      { title: 'Rola partnera', description: 'Udział partnera w sytuacji' },
      { title: 'Twoja decyzja', description: 'Co możesz zdecydować' },
      { title: 'Decyzja partnera', description: 'Co może zdecydować partner' },
      { title: 'Inne rozwiązania', description: 'Alternatywne możliwości' },
      { title: 'Ratowanie związku', description: 'Jak można naprawić relację' },
      { title: 'Czy warto ratować?', description: 'Ocena sensu dalszych starań' }
    ],
    en: [
      { title: 'Your role', description: 'Your part in the problems' },
      { title: 'Partner\'s role', description: 'Partner\'s part in the situation' },
      { title: 'Your decision', description: 'What you can decide' },
      { title: 'Partner\'s decision', description: 'What the partner can decide' },
      { title: 'Other solutions', description: 'Alternative possibilities' },
      { title: 'Saving the relationship', description: 'How to fix the relationship' },
      { title: 'Is it worth saving?', description: 'Assessment of further efforts' }
    ],
    de: [
      { title: 'Deine Rolle', description: 'Dein Anteil an den Problemen' },
      { title: 'Rolle des Partners', description: 'Anteil des Partners an der Situation' },
      { title: 'Deine Entscheidung', description: 'Was du entscheiden kannst' },
      { title: 'Entscheidung des Partners', description: 'Was der Partner entscheiden kann' },
      { title: 'Andere Lösungen', description: 'Alternative Möglichkeiten' },
      { title: 'Beziehung retten', description: 'Wie man die Beziehung reparieren kann' },
      { title: 'Lohnt es sich zu retten?', description: 'Bewertung weiterer Bemühungen' }
    ],
    nl: [
      { title: 'Jouw rol', description: 'Jouw aandeel in de problemen' },
      { title: 'Rol van partner', description: 'Aandeel van partner in de situatie' },
      { title: 'Jouw beslissing', description: 'Wat jij kunt beslissen' },
      { title: 'Beslissing van partner', description: 'Wat de partner kan beslissen' },
      { title: 'Andere oplossingen', description: 'Alternatieve mogelijkheden' },
      { title: 'Relatie redden', description: 'Hoe de relatie te herstellen' },
      { title: 'Is het de moeite waard?', description: 'Beoordeling van verdere inspanningen' }
    ],
    ru: [
      { title: 'Твоя роль', description: 'Твой вклад в проблемы' },
      { title: 'Роль партнёра', description: 'Вклад партнёра в ситуацию' },
      { title: 'Твоё решение', description: 'Что ты можешь решить' },
      { title: 'Решение партнёра', description: 'Что может решить партнёр' },
      { title: 'Другие решения', description: 'Альтернативные возможности' },
      { title: 'Спасение отношений', description: 'Как можно исправить отношения' },
      { title: 'Стоит ли спасать?', description: 'Оценка смысла дальнейших усилий' }
    ],
    uk: [
      { title: 'Твоя роль', description: 'Твій внесок у проблеми' },
      { title: 'Роль партнера', description: 'Внесок партнера в ситуацію' },
      { title: 'Твоє рішення', description: 'Що ти можеш вирішити' },
      { title: 'Рішення партнера', description: 'Що може вирішити партнер' },
      { title: 'Інші рішення', description: 'Альтернативні можливості' },
      { title: 'Порятунок стосунків', description: 'Як можна виправити стосунки' },
      { title: 'Чи варто рятувати?', description: 'Оцінка сенсу подальших зусиль' }
    ],
    pt: [
      { title: 'Seu papel', description: 'Sua parte nos problemas' },
      { title: 'Papel do parceiro', description: 'Parte do parceiro na situação' },
      { title: 'Sua decisão', description: 'O que você pode decidir' },
      { title: 'Decisão do parceiro', description: 'O que o parceiro pode decidir' },
      { title: 'Outras soluções', description: 'Possibilidades alternativas' },
      { title: 'Salvando o relacionamento', description: 'Como consertar o relacionamento' },
      { title: 'Vale a pena salvar?', description: 'Avaliação de esforços futuros' }
    ],
    it: [
      { title: 'Il tuo ruolo', description: 'La tua parte nei problemi' },
      { title: 'Ruolo del partner', description: 'Parte del partner nella situazione' },
      { title: 'La tua decisione', description: 'Cosa puoi decidere' },
      { title: 'Decisione del partner', description: 'Cosa può decidere il partner' },
      { title: 'Altre soluzioni', description: 'Possibilità alternative' },
      { title: 'Salvare la relazione', description: 'Come riparare la relazione' },
      { title: 'Vale la pena salvare?', description: 'Valutazione degli sforzi futuri' }
    ],
    es: [
      { title: 'Tu papel', description: 'Tu parte en los problemas' },
      { title: 'Papel del compañero', description: 'Parte del compañero en la situación' },
      { title: 'Tu decisión', description: 'Qué puedes decidir' },
      { title: 'Decisión del compañero', description: 'Qué puede decidir el compañero' },
      { title: 'Otras soluciones', description: 'Posibilidades alternativas' },
      { title: 'Salvar la relación', description: 'Cómo arreglar la relación' },
      { title: '¿Vale la pena salvar?', description: 'Evaluación de esfuerzos futuros' }
    ],
    fr: [
      { title: 'Ton rôle', description: 'Ta part dans les problèmes' },
      { title: 'Rôle du partenaire', description: 'Part du partenaire dans la situation' },
      { title: 'Ta décision', description: 'Ce que tu peux décider' },
      { title: 'Décision du partenaire', description: 'Ce que le partenaire peut décider' },
      { title: 'Autres solutions', description: 'Possibilités alternatives' },
      { title: 'Sauver la relation', description: 'Comment réparer la relation' },
      { title: 'Vaut-il la peine de sauver?', description: 'Évaluation des efforts futurs' }
    ],
    sv: [
      { title: 'Din roll', description: 'Din del i problemen' },
      { title: 'Partnerns roll', description: 'Partnerns del i situationen' },
      { title: 'Ditt beslut', description: 'Vad du kan besluta' },
      { title: 'Partnerns beslut', description: 'Vad partnern kan besluta' },
      { title: 'Andra lösningar', description: 'Alternativa möjligheter' },
      { title: 'Rädda relationen', description: 'Hur man kan laga relationen' },
      { title: 'Är det värt att rädda?', description: 'Bedömning av framtida ansträngningar' }
    ],
    no: [
      { title: 'Din rolle', description: 'Din del i problemene' },
      { title: 'Partnerens rolle', description: 'Partnerens del i situasjonen' },
      { title: 'Din beslutning', description: 'Hva du kan bestemme' },
      { title: 'Partnerens beslutning', description: 'Hva partneren kan bestemme' },
      { title: 'Andre løsninger', description: 'Alternative muligheter' },
      { title: 'Redde forholdet', description: 'Hvordan reparere forholdet' },
      { title: 'Er det verdt å redde?', description: 'Vurdering av fremtidige anstrengelser' }
    ]
  },
  'nowy_zwiazek': {
    pl: [
      { title: 'Twoje pragnienie', description: 'Czego szukasz w nowym związku' },
      { title: 'Nowy partner', description: 'Charakterystyka potencjalnego partnera' },
      { title: 'Satysfakcja', description: 'Czy związek przyniesie zadowolenie' },
      { title: 'Twój wkład', description: 'Co możesz wnieść do relacji' },
      { title: 'Rada', description: 'Wskazówka dla nowego związku' }
    ],
    en: [
      { title: 'Your desire', description: 'What you are looking for in a new relationship' },
      { title: 'New partner', description: 'Characteristics of a potential partner' },
      { title: 'Satisfaction', description: 'Whether the relationship will bring satisfaction' },
      { title: 'Your contribution', description: 'What you can bring to the relationship' },
      { title: 'Advice', description: 'Guidance for the new relationship' }
    ],
    de: [
      { title: 'Dein Verlangen', description: 'Was du in einer neuen Beziehung suchst' },
      { title: 'Neuer Partner', description: 'Eigenschaften eines potenziellen Partners' },
      { title: 'Zufriedenheit', description: 'Ob die Beziehung Zufriedenheit bringt' },
      { title: 'Dein Beitrag', description: 'Was du zur Beziehung beitragen kannst' },
      { title: 'Rat', description: 'Hinweis für die neue Beziehung' }
    ],
    nl: [
      { title: 'Jouw verlangen', description: 'Wat je zoekt in een nieuwe relatie' },
      { title: 'Nieuwe partner', description: 'Kenmerken van een potentiële partner' },
      { title: 'Tevredenheid', description: 'Of de relatie tevredenheid brengt' },
      { title: 'Jouw bijdrage', description: 'Wat je kunt bijdragen aan de relatie' },
      { title: 'Advies', description: 'Begeleiding voor de nieuwe relatie' }
    ],
    ru: [
      { title: 'Твоё желание', description: 'Что ты ищешь в новых отношениях' },
      { title: 'Новый партнёр', description: 'Характеристики потенциального партнёра' },
      { title: 'Удовлетворение', description: 'Принесут ли отношения удовлетворение' },
      { title: 'Твой вклад', description: 'Что ты можешь привнести в отношения' },
      { title: 'Совет', description: 'Подсказка для новых отношений' }
    ],
    uk: [
      { title: 'Твоє бажання', description: 'Що ти шукаєш у нових стосунках' },
      { title: 'Новий партнер', description: 'Характеристики потенційного партнера' },
      { title: 'Задоволення', description: 'Чи принесуть стосунки задоволення' },
      { title: 'Твій внесок', description: 'Що ти можеш привнести у стосунки' },
      { title: 'Порада', description: 'Підказка для нових стосунків' }
    ],
    pt: [
      { title: 'Seu desejo', description: 'O que você procura em um novo relacionamento' },
      { title: 'Novo parceiro', description: 'Características de um potencial parceiro' },
      { title: 'Satisfação', description: 'Se o relacionamento trará satisfação' },
      { title: 'Sua contribuição', description: 'O que você pode trazer para o relacionamento' },
      { title: 'Conselho', description: 'Orientação para o novo relacionamento' }
    ],
    it: [
      { title: 'Il tuo desiderio', description: 'Cosa cerchi in una nuova relazione' },
      { title: 'Nuovo partner', description: 'Caratteristiche di un potenziale partner' },
      { title: 'Soddisfazione', description: 'Se la relazione porterà soddisfazione' },
      { title: 'Il tuo contributo', description: 'Cosa puoi portare alla relazione' },
      { title: 'Consiglio', description: 'Guida per la nuova relazione' }
    ],
    es: [
      { title: 'Tu deseo', description: 'Lo que buscas en una nueva relación' },
      { title: 'Nuevo compañero', description: 'Características de un potencial compañero' },
      { title: 'Satisfacción', description: 'Si la relación traerá satisfacción' },
      { title: 'Tu contribución', description: 'Lo que puedes aportar a la relación' },
      { title: 'Consejo', description: 'Orientación para la nueva relación' }
    ],
    fr: [
      { title: 'Ton désir', description: 'Ce que tu recherches dans une nouvelle relation' },
      { title: 'Nouveau partenaire', description: 'Caractéristiques d\'un partenaire potentiel' },
      { title: 'Satisfaction', description: 'Si la relation apportera satisfaction' },
      { title: 'Ta contribution', description: 'Ce que tu peux apporter à la relation' },
      { title: 'Conseil', description: 'Guide pour la nouvelle relation' }
    ],
    sv: [
      { title: 'Din önskan', description: 'Vad du söker i ett nytt förhållande' },
      { title: 'Ny partner', description: 'Egenskaper hos en potentiell partner' },
      { title: 'Tillfredsställelse', description: 'Om förhållandet kommer ge tillfredsställelse' },
      { title: 'Ditt bidrag', description: 'Vad du kan bidra med till förhållandet' },
      { title: 'Råd', description: 'Vägledning för det nya förhållandet' }
    ],
    no: [
      { title: 'Ditt ønske', description: 'Hva du leter etter i et nytt forhold' },
      { title: 'Ny partner', description: 'Egenskaper ved en potensiell partner' },
      { title: 'Tilfredshet', description: 'Om forholdet vil bringe tilfredshet' },
      { title: 'Ditt bidrag', description: 'Hva du kan bidra med til forholdet' },
      { title: 'Råd', description: 'Veiledning for det nye forholdet' }
    ]
  },
  // RODZINA
  'malzenstwo': {
    pl: [
      { title: 'Prawdopodobieństwo ślubu', description: 'Szanse na zawarcie małżeństwa' },
      { title: 'Przygotowania', description: 'Stan przygotowań do ślubu' },
      { title: 'Charakterystyka ceremonii', description: 'Jaka będzie ceremonia' },
      { title: 'Atmosfera uroczystości', description: 'Emocje i klimat uroczystości' },
      { title: 'Stan emocjonalny', description: 'Twoje uczucia podczas ceremonii' },
      { title: 'Perspektywy po ślubie', description: 'Przyszłość po ślubie' }
    ],
    en: [
      { title: 'Likelihood of marriage', description: 'Chances of getting married' },
      { title: 'Preparations', description: 'State of wedding preparations' },
      { title: 'Ceremony characteristics', description: 'What the ceremony will be like' },
      { title: 'Ceremony atmosphere', description: 'Emotions and mood of the celebration' },
      { title: 'Emotional state', description: 'Your feelings during the ceremony' },
      { title: 'Post-wedding prospects', description: 'Future after the wedding' }
    ],
    de: [
      { title: 'Wahrscheinlichkeit der Hochzeit', description: 'Chancen zu heiraten' },
      { title: 'Vorbereitungen', description: 'Stand der Hochzeitsvorbereitungen' },
      { title: 'Zeremoniecharakteristik', description: 'Wie die Zeremonie sein wird' },
      { title: 'Atmosphäre der Feier', description: 'Emotionen und Stimmung' },
      { title: 'Emotionaler Zustand', description: 'Deine Gefühle während der Zeremonie' },
      { title: 'Perspektiven nach der Hochzeit', description: 'Zukunft nach der Hochzeit' }
    ],
    nl: [
      { title: 'Waarschijnlijkheid van huwelijk', description: 'Kansen om te trouwen' },
      { title: 'Voorbereidingen', description: 'Stand van huwelijksvoorbereidingen' },
      { title: 'Kenmerken ceremonie', description: 'Hoe de ceremonie zal zijn' },
      { title: 'Sfeer viering', description: 'Emoties en stemming' },
      { title: 'Emotionele staat', description: 'Je gevoelens tijdens de ceremonie' },
      { title: 'Vooruitzichten na huwelijk', description: 'Toekomst na de bruiloft' }
    ],
    ru: [
      { title: 'Вероятность свадьбы', description: 'Шансы на брак' },
      { title: 'Подготовка', description: 'Состояние подготовки к свадьбе' },
      { title: 'Характеристика церемонии', description: 'Какой будет церемония' },
      { title: 'Атмосфера торжества', description: 'Эмоции и настроение' },
      { title: 'Эмоциональное состояние', description: 'Ваши чувства во время церемонии' },
      { title: 'Перспективы после свадьбы', description: 'Будущее после свадьбы' }
    ],
    uk: [
      { title: 'Ймовірність весілля', description: 'Шанси на шлюб' },
      { title: 'Підготовка', description: 'Стан підготовки до весілля' },
      { title: 'Характеристика церемонії', description: 'Якою буде церемонія' },
      { title: 'Атмосфера свята', description: 'Емоції та настрій' },
      { title: 'Емоційний стан', description: 'Ваші почуття під час церемонії' },
      { title: 'Перспективи після весілля', description: 'Майбутнє після весілля' }
    ],
    pt: [
      { title: 'Probabilidade de casamento', description: 'Chances de casar' },
      { title: 'Preparativos', description: 'Estado dos preparativos' },
      { title: 'Características da cerimônia', description: 'Como será a cerimônia' },
      { title: 'Atmosfera da celebração', description: 'Emoções e clima' },
      { title: 'Estado emocional', description: 'Seus sentimentos durante a cerimônia' },
      { title: 'Perspectivas pós-casamento', description: 'Futuro após o casamento' }
    ],
    it: [
      { title: 'Probabilità di matrimonio', description: 'Possibilità di sposarsi' },
      { title: 'Preparativi', description: 'Stato dei preparativi' },
      { title: 'Caratteristiche cerimonia', description: 'Come sarà la cerimonia' },
      { title: 'Atmosfera celebrazione', description: 'Emozioni e umore' },
      { title: 'Stato emotivo', description: 'I tuoi sentimenti durante la cerimonia' },
      { title: 'Prospettive post-matrimonio', description: 'Futuro dopo il matrimonio' }
    ],
    es: [
      { title: 'Probabilidad de matrimonio', description: 'Posibilidades de casarse' },
      { title: 'Preparativos', description: 'Estado de los preparativos' },
      { title: 'Características de la ceremonia', description: 'Cómo será la ceremonia' },
      { title: 'Atmósfera de la celebración', description: 'Emociones y ambiente' },
      { title: 'Estado emocional', description: 'Tus sentimientos durante la ceremonia' },
      { title: 'Perspectivas post-boda', description: 'Futuro después de la boda' }
    ],
    fr: [
      { title: 'Probabilité de mariage', description: 'Chances de se marier' },
      { title: 'Préparatifs', description: 'État des préparatifs' },
      { title: 'Caractéristiques de la cérémonie', description: 'Comment sera la cérémonie' },
      { title: 'Atmosphère de la célébration', description: 'Émotions et ambiance' },
      { title: 'État émotionnel', description: 'Vos sentiments pendant la cérémonie' },
      { title: 'Perspectives post-mariage', description: 'Avenir après le mariage' }
    ],
    sv: [
      { title: 'Sannolikhet för äktenskap', description: 'Chanser att gifta sig' },
      { title: 'Förberedelser', description: 'Status för förberedelser' },
      { title: 'Ceremoniens egenskaper', description: 'Hur ceremonin kommer att vara' },
      { title: 'Stämning vid firandet', description: 'Känslor och stämning' },
      { title: 'Känslomässigt tillstånd', description: 'Dina känslor under ceremonin' },
      { title: 'Framtidsutsikter efter bröllop', description: 'Framtid efter bröllopet' }
    ],
    no: [
      { title: 'Sannsynlighet for ekteskap', description: 'Sjanser for å gifte seg' },
      { title: 'Forberedelser', description: 'Status for forberedelser' },
      { title: 'Seremonikarakteristikk', description: 'Hvordan seremonien vil være' },
      { title: 'Stemning ved feiringen', description: 'Følelser og stemning' },
      { title: 'Følelsesmessig tilstand', description: 'Dine følelser under seremonien' },
      { title: 'Fremtidsutsikter etter bryllup', description: 'Fremtid etter bryllupet' }
    ]
  },
  'dom': {
    pl: [
      { title: 'Stosunek do domu', description: 'Twoje uczucia względem miejsca zamieszkania' },
      { title: 'Stan materialny', description: 'Kondycja fizyczna mieszkania' },
      { title: 'Potrzeba remontu', description: 'Czy potrzebne są modernizacje' },
      { title: 'Stan sprzętu', description: 'Kondycja urządzeń domowych' },
      { title: 'Zmiany strukturalne', description: 'Potencjalne większe zmiany' },
      { title: 'Perspektywy przeprowadzki', description: 'Możliwość zmiany miejsca zamieszkania' }
    ],
    en: [
      { title: 'Attitude towards home', description: 'Your feelings about your residence' },
      { title: 'Material condition', description: 'Physical condition of the dwelling' },
      { title: 'Need for renovation', description: 'Whether modernizations are needed' },
      { title: 'Equipment condition', description: 'Condition of household appliances' },
      { title: 'Structural changes', description: 'Potential major changes' },
      { title: 'Moving prospects', description: 'Possibility of changing residence' }
    ],
    de: [
      { title: 'Einstellung zum Zuhause', description: 'Ihre Gefühle zu Ihrem Wohnsitz' },
      { title: 'Materieller Zustand', description: 'Physischer Zustand der Wohnung' },
      { title: 'Renovierungsbedarf', description: 'Ob Modernisierungen nötig sind' },
      { title: 'Gerätezustand', description: 'Zustand der Haushaltsgeräte' },
      { title: 'Strukturelle Änderungen', description: 'Mögliche größere Änderungen' },
      { title: 'Umzugsaussichten', description: 'Möglichkeit eines Wohnungswechsels' }
    ],
    nl: [
      { title: 'Houding tegenover huis', description: 'Je gevoelens over je woning' },
      { title: 'Materiële staat', description: 'Fysieke staat van de woning' },
      { title: 'Behoefte aan renovatie', description: 'Of moderniseringen nodig zijn' },
      { title: 'Staat apparatuur', description: 'Staat van huishoudelijke apparaten' },
      { title: 'Structurele veranderingen', description: 'Mogelijke grote veranderingen' },
      { title: 'Verhuisvooruitzichten', description: 'Mogelijkheid om te verhuizen' }
    ],
    ru: [
      { title: 'Отношение к дому', description: 'Ваши чувства к месту проживания' },
      { title: 'Материальное состояние', description: 'Физическое состояние жилья' },
      { title: 'Необходимость ремонта', description: 'Нужны ли модернизации' },
      { title: 'Состояние оборудования', description: 'Состояние бытовой техники' },
      { title: 'Структурные изменения', description: 'Возможные крупные изменения' },
      { title: 'Перспективы переезда', description: 'Возможность смены жилья' }
    ],
    uk: [
      { title: 'Ставлення до дому', description: 'Ваші почуття до місця проживання' },
      { title: 'Матеріальний стан', description: 'Фізичний стан житла' },
      { title: 'Потреба в ремонті', description: 'Чи потрібні модернізації' },
      { title: 'Стан обладнання', description: 'Стан побутової техніки' },
      { title: 'Структурні зміни', description: 'Можливі великі зміни' },
      { title: 'Перспективи переїзду', description: 'Можливість зміни житла' }
    ],
    pt: [
      { title: 'Atitude em relação à casa', description: 'Seus sentimentos sobre sua residência' },
      { title: 'Condição material', description: 'Condição física da moradia' },
      { title: 'Necessidade de renovação', description: 'Se modernizações são necessárias' },
      { title: 'Condição dos equipamentos', description: 'Condição dos eletrodomésticos' },
      { title: 'Mudanças estruturais', description: 'Possíveis grandes mudanças' },
      { title: 'Perspectivas de mudança', description: 'Possibilidade de mudar de residência' }
    ],
    it: [
      { title: 'Atteggiamento verso casa', description: 'I tuoi sentimenti sulla tua residenza' },
      { title: 'Condizione materiale', description: 'Condizione fisica dell abitazione' },
      { title: 'Necessità di ristrutturazione', description: 'Se sono necessarie modernizzazioni' },
      { title: 'Condizione attrezzature', description: 'Condizione degli elettrodomestici' },
      { title: 'Cambiamenti strutturali', description: 'Possibili grandi cambiamenti' },
      { title: 'Prospettive di trasloco', description: 'Possibilità di cambiare residenza' }
    ],
    es: [
      { title: 'Actitud hacia el hogar', description: 'Tus sentimientos sobre tu residencia' },
      { title: 'Condición material', description: 'Condición física de la vivienda' },
      { title: 'Necesidad de renovación', description: 'Si se necesitan modernizaciones' },
      { title: 'Condición del equipo', description: 'Condición de los electrodomésticos' },
      { title: 'Cambios estructurales', description: 'Posibles cambios importantes' },
      { title: 'Perspectivas de mudanza', description: 'Posibilidad de cambiar de residencia' }
    ],
    fr: [
      { title: 'Attitude envers la maison', description: 'Vos sentiments sur votre résidence' },
      { title: 'État matériel', description: 'État physique du logement' },
      { title: 'Besoin de rénovation', description: 'Si des modernisations sont nécessaires' },
      { title: 'État des équipements', description: 'État des appareils ménagers' },
      { title: 'Changements structurels', description: 'Changements majeurs possibles' },
      { title: 'Perspectives de déménagement', description: 'Possibilité de changer de résidence' }
    ],
    sv: [
      { title: 'Inställning till hemmet', description: 'Dina känslor om din bostad' },
      { title: 'Materiellt tillstånd', description: 'Fysiskt tillstånd för bostaden' },
      { title: 'Behov av renovering', description: 'Om moderniseringar behövs' },
      { title: 'Utrustningens tillstånd', description: 'Tillstånd för hushållsapparater' },
      { title: 'Strukturella förändringar', description: 'Möjliga stora förändringar' },
      { title: 'Flyttutsikter', description: 'Möjlighet att byta bostad' }
    ],
    no: [
      { title: 'Holdning til hjemmet', description: 'Dine følelser om boligen din' },
      { title: 'Materiell tilstand', description: 'Fysisk tilstand for boligen' },
      { title: 'Behov for renovering', description: 'Om moderniseringer er nødvendige' },
      { title: 'Utstyrets tilstand', description: 'Tilstand for husholdningsapparater' },
      { title: 'Strukturelle endringer', description: 'Mulige store endringer' },
      { title: 'Flytteutsikter', description: 'Mulighet for å bytte bolig' }
    ]
  },
  // PODRÓŻE
  'emigracja': {
    pl: [
      { title: 'Czy wyjazd się odbędzie', description: 'Prawdopodobieństwo emigracji' },
      { title: 'Dokumentacja', description: 'Stan formalności i dokumentów' },
      { title: 'Pomoc', description: 'Kto może pomóc' },
      { title: 'Charakter podróży', description: 'Jaki będzie wyjazd' },
      { title: 'Adaptacja', description: 'Jak przebiegnie przystosowanie' }
    ],
    en: [
      { title: 'Will the departure happen', description: 'Probability of emigration' },
      { title: 'Documentation', description: 'State of formalities and documents' },
      { title: 'Help', description: 'Who can help' },
      { title: 'Nature of the journey', description: 'What the trip will be like' },
      { title: 'Adaptation', description: 'How the adjustment will go' }
    ],
    de: [
      { title: 'Wird die Abreise stattfinden', description: 'Wahrscheinlichkeit der Auswanderung' },
      { title: 'Dokumentation', description: 'Stand der Formalitäten und Dokumente' },
      { title: 'Hilfe', description: 'Wer helfen kann' },
      { title: 'Art der Reise', description: 'Wie die Reise sein wird' },
      { title: 'Anpassung', description: 'Wie die Eingewöhnung verlaufen wird' }
    ],
    nl: [
      { title: 'Zal het vertrek plaatsvinden', description: 'Waarschijnlijkheid van emigratie' },
      { title: 'Documentatie', description: 'Stand van formaliteiten en documenten' },
      { title: 'Hulp', description: 'Wie kan helpen' },
      { title: 'Aard van de reis', description: 'Hoe de reis zal zijn' },
      { title: 'Aanpassing', description: 'Hoe de aanpassing zal verlopen' }
    ],
    ru: [
      { title: 'Состоится ли отъезд', description: 'Вероятность эмиграции' },
      { title: 'Документация', description: 'Состояние формальностей и документов' },
      { title: 'Помощь', description: 'Кто может помочь' },
      { title: 'Характер поездки', description: 'Какой будет поездка' },
      { title: 'Адаптация', description: 'Как пройдёт привыкание' }
    ],
    uk: [
      { title: 'Чи відбудеться виїзд', description: 'Ймовірність еміграції' },
      { title: 'Документація', description: 'Стан формальностей і документів' },
      { title: 'Допомога', description: 'Хто може допомогти' },
      { title: 'Характер подорожі', description: 'Якою буде поїздка' },
      { title: 'Адаптація', description: 'Як пройде пристосування' }
    ],
    pt: [
      { title: 'A partida acontecerá', description: 'Probabilidade de emigração' },
      { title: 'Documentação', description: 'Estado das formalidades e documentos' },
      { title: 'Ajuda', description: 'Quem pode ajudar' },
      { title: 'Natureza da viagem', description: 'Como será a viagem' },
      { title: 'Adaptação', description: 'Como será a adaptação' }
    ],
    it: [
      { title: 'La partenza avverrà', description: 'Probabilità di emigrazione' },
      { title: 'Documentazione', description: 'Stato delle formalità e documenti' },
      { title: 'Aiuto', description: 'Chi può aiutare' },
      { title: 'Natura del viaggio', description: 'Come sarà il viaggio' },
      { title: 'Adattamento', description: 'Come andrà l adattamento' }
    ],
    es: [
      { title: 'Se realizará la partida', description: 'Probabilidad de emigración' },
      { title: 'Documentación', description: 'Estado de formalidades y documentos' },
      { title: 'Ayuda', description: 'Quién puede ayudar' },
      { title: 'Naturaleza del viaje', description: 'Cómo será el viaje' },
      { title: 'Adaptación', description: 'Cómo será la adaptación' }
    ],
    fr: [
      { title: 'Le départ aura-t-il lieu', description: 'Probabilité d emigration' },
      { title: 'Documentation', description: 'État des formalités et documents' },
      { title: 'Aide', description: 'Qui peut aider' },
      { title: 'Nature du voyage', description: 'Comment sera le voyage' },
      { title: 'Adaptation', description: 'Comment se passera l adaptation' }
    ],
    sv: [
      { title: 'Kommer avresan att ske', description: 'Sannolikhet för emigration' },
      { title: 'Dokumentation', description: 'Status för formaliteter och dokument' },
      { title: 'Hjälp', description: 'Vem kan hjälpa' },
      { title: 'Resans natur', description: 'Hur resan kommer att vara' },
      { title: 'Anpassning', description: 'Hur anpassningen kommer att gå' }
    ],
    no: [
      { title: 'Vil avreisen finne sted', description: 'Sannsynlighet for emigrasjon' },
      { title: 'Dokumentasjon', description: 'Status for formaliteter og dokumenter' },
      { title: 'Hjelp', description: 'Hvem kan hjelpe' },
      { title: 'Reisens natur', description: 'Hvordan reisen vil være' },
      { title: 'Tilpasning', description: 'Hvordan tilpasningen vil gå' }
    ]
  },
  // PROBLEMY
  'punkt_zwrotny': {
    pl: [
      { title: 'Główna siła napędowa', description: 'Co inicjuje zmiany' },
      { title: 'Dodatkowa siła', description: 'Co podsyca zmiany' },
      { title: 'Czynnik pozytywny', description: 'Co wspiera sytuację' },
      { title: 'Czynnik trudności', description: 'Co przeszkadza' },
      { title: 'Bieżący wpływ', description: 'Natychmiastowy efekt' },
      { title: 'Karta przeznaczenia', description: 'Ostateczny wynik' }
    ],
    en: [
      { title: 'Main driving force', description: 'What initiates changes' },
      { title: 'Additional force', description: 'What fuels changes' },
      { title: 'Positive factor', description: 'What supports the situation' },
      { title: 'Difficulty factor', description: 'What hinders' },
      { title: 'Current influence', description: 'Immediate effect' },
      { title: 'Destiny card', description: 'Final outcome' }
    ],
    de: [
      { title: 'Hauptantriebskraft', description: 'Was Veränderungen initiiert' },
      { title: 'Zusätzliche Kraft', description: 'Was Veränderungen antreibt' },
      { title: 'Positiver Faktor', description: 'Was die Situation unterstützt' },
      { title: 'Schwierigkeitsfaktor', description: 'Was hindert' },
      { title: 'Aktueller Einfluss', description: 'Sofortige Wirkung' },
      { title: 'Schicksalskarte', description: 'Endgültiges Ergebnis' }
    ],
    nl: [
      { title: 'Belangrijkste drijvende kracht', description: 'Wat veranderingen initieert' },
      { title: 'Extra kracht', description: 'Wat veranderingen voedt' },
      { title: 'Positieve factor', description: 'Wat de situatie ondersteunt' },
      { title: 'Moeilijkheidsfactor', description: 'Wat hindert' },
      { title: 'Huidige invloed', description: 'Onmiddellijk effect' },
      { title: 'Lotskaart', description: 'Eindresultaat' }
    ],
    ru: [
      { title: 'Главная движущая сила', description: 'Что инициирует изменения' },
      { title: 'Дополнительная сила', description: 'Что подпитывает изменения' },
      { title: 'Позитивный фактор', description: 'Что поддерживает ситуацию' },
      { title: 'Фактор трудности', description: 'Что мешает' },
      { title: 'Текущее влияние', description: 'Немедленный эффект' },
      { title: 'Карта судьбы', description: 'Окончательный результат' }
    ],
    uk: [
      { title: 'Головна рушійна сила', description: 'Що ініціює зміни' },
      { title: 'Додаткова сила', description: 'Що підживлює зміни' },
      { title: 'Позитивний фактор', description: 'Що підтримує ситуацію' },
      { title: 'Фактор труднощів', description: 'Що заважає' },
      { title: 'Поточний вплив', description: 'Негайний ефект' },
      { title: 'Карта долі', description: 'Остаточний результат' }
    ],
    pt: [
      { title: 'Principal força motriz', description: 'O que inicia as mudanças' },
      { title: 'Força adicional', description: 'O que alimenta as mudanças' },
      { title: 'Fator positivo', description: 'O que apoia a situação' },
      { title: 'Fator de dificuldade', description: 'O que atrapalha' },
      { title: 'Influência atual', description: 'Efeito imediato' },
      { title: 'Carta do destino', description: 'Resultado final' }
    ],
    it: [
      { title: 'Forza trainante principale', description: 'Cosa inizia i cambiamenti' },
      { title: 'Forza aggiuntiva', description: 'Cosa alimenta i cambiamenti' },
      { title: 'Fattore positivo', description: 'Cosa supporta la situazione' },
      { title: 'Fattore di difficoltà', description: 'Cosa ostacola' },
      { title: 'Influenza attuale', description: 'Effetto immediato' },
      { title: 'Carta del destino', description: 'Risultato finale' }
    ],
    es: [
      { title: 'Principal fuerza impulsora', description: 'Qué inicia los cambios' },
      { title: 'Fuerza adicional', description: 'Qué alimenta los cambios' },
      { title: 'Factor positivo', description: 'Qué apoya la situación' },
      { title: 'Factor de dificultad', description: 'Qué obstaculiza' },
      { title: 'Influencia actual', description: 'Efecto inmediato' },
      { title: 'Carta del destino', description: 'Resultado final' }
    ],
    fr: [
      { title: 'Force motrice principale', description: 'Ce qui initie les changements' },
      { title: 'Force supplémentaire', description: 'Ce qui alimente les changements' },
      { title: 'Facteur positif', description: 'Ce qui soutient la situation' },
      { title: 'Facteur de difficulté', description: 'Ce qui gêne' },
      { title: 'Influence actuelle', description: 'Effet immédiat' },
      { title: 'Carte du destin', description: 'Résultat final' }
    ],
    sv: [
      { title: 'Huvudsaklig drivkraft', description: 'Vad som initierar förändringar' },
      { title: 'Ytterligare kraft', description: 'Vad som driver förändringar' },
      { title: 'Positiv faktor', description: 'Vad som stöder situationen' },
      { title: 'Svårighetsfaktor', description: 'Vad som hindrar' },
      { title: 'Nuvarande inflytande', description: 'Omedelbar effekt' },
      { title: 'Ödeskort', description: 'Slutligt resultat' }
    ],
    no: [
      { title: 'Hovedsakelig drivkraft', description: 'Hva som initierer endringer' },
      { title: 'Ekstra kraft', description: 'Hva som driver endringer' },
      { title: 'Positiv faktor', description: 'Hva som støtter situasjonen' },
      { title: 'Vanskelighetsfaktor', description: 'Hva som hindrer' },
      { title: 'Nåværende innflytelse', description: 'Umiddelbar effekt' },
      { title: 'Skjebnekort', description: 'Endelig resultat' }
    ]
  },
  // OSOBOWOŚĆ
  'siedem_czakr': {
    pl: [
      { title: 'Ideały i marzenia', description: 'Korona - plany życiowe' },
      { title: 'Kluczowe kwestie', description: 'Trzecie oko - teraźniejszość i przyszłość' },
      { title: 'Sposoby osiągania celów', description: 'Gardło - wyrażanie osobowości' },
      { title: 'Stan emocjonalny', description: 'Serce - uczucia' },
      { title: 'Wyrażanie uczuć', description: 'Splot słoneczny - ekspresja' },
      { title: 'Zdrowie i dobrostan', description: 'Sakralna - energia życiowa' },
      { title: 'Energia seksualna', description: 'Podstawy - temperament' }
    ],
    en: [
      { title: 'Ideals and dreams', description: 'Crown - life plans' },
      { title: 'Key issues', description: 'Third eye - present and future' },
      { title: 'Ways of achieving goals', description: 'Throat - expressing personality' },
      { title: 'Emotional state', description: 'Heart - feelings' },
      { title: 'Expressing feelings', description: 'Solar plexus - expression' },
      { title: 'Health and well-being', description: 'Sacral - life energy' },
      { title: 'Sexual energy', description: 'Root - temperament' }
    ],
    de: [
      { title: 'Ideale und Träume', description: 'Krone - Lebenspläne' },
      { title: 'Schlüsselfragen', description: 'Drittes Auge - Gegenwart und Zukunft' },
      { title: 'Wege zur Zielerreichung', description: 'Hals - Persönlichkeitsausdruck' },
      { title: 'Emotionaler Zustand', description: 'Herz - Gefühle' },
      { title: 'Gefühle ausdrücken', description: 'Solarplexus - Ausdruck' },
      { title: 'Gesundheit und Wohlbefinden', description: 'Sakral - Lebensenergie' },
      { title: 'Sexuelle Energie', description: 'Wurzel - Temperament' }
    ],
    nl: [
      { title: 'Idealen en dromen', description: 'Kroon - levensplannen' },
      { title: 'Belangrijke kwesties', description: 'Derde oog - heden en toekomst' },
      { title: 'Manieren om doelen te bereiken', description: 'Keel - persoonlijkheidsexpressie' },
      { title: 'Emotionele staat', description: 'Hart - gevoelens' },
      { title: 'Gevoelens uiten', description: 'Zonnevlecht - expressie' },
      { title: 'Gezondheid en welzijn', description: 'Sacraal - levensenergie' },
      { title: 'Seksuele energie', description: 'Wortel - temperament' }
    ],
    ru: [
      { title: 'Идеалы и мечты', description: 'Корона - жизненные планы' },
      { title: 'Ключевые вопросы', description: 'Третий глаз - настоящее и будущее' },
      { title: 'Способы достижения целей', description: 'Горло - выражение личности' },
      { title: 'Эмоциональное состояние', description: 'Сердце - чувства' },
      { title: 'Выражение чувств', description: 'Солнечное сплетение - экспрессия' },
      { title: 'Здоровье и благополучие', description: 'Сакральная - жизненная энергия' },
      { title: 'Сексуальная энергия', description: 'Корень - темперамент' }
    ],
    uk: [
      { title: 'Ідеали та мрії', description: 'Корона - життєві плани' },
      { title: 'Ключові питання', description: 'Третє око - сьогодення і майбутнє' },
      { title: 'Способи досягнення цілей', description: 'Горло - вираження особистості' },
      { title: 'Емоційний стан', description: 'Серце - почуття' },
      { title: 'Вираження почуттів', description: 'Сонячне сплетіння - експресія' },
      { title: 'Здоров\'я та добробут', description: 'Сакральна - життєва енергія' },
      { title: 'Сексуальна енергія', description: 'Корінь - темперамент' }
    ],
    pt: [
      { title: 'Ideais e sonhos', description: 'Coroa - planos de vida' },
      { title: 'Questões-chave', description: 'Terceiro olho - presente e futuro' },
      { title: 'Formas de alcançar objetivos', description: 'Garganta - expressão da personalidade' },
      { title: 'Estado emocional', description: 'Coração - sentimentos' },
      { title: 'Expressão de sentimentos', description: 'Plexo solar - expressão' },
      { title: 'Saúde e bem-estar', description: 'Sacral - energia vital' },
      { title: 'Energia sexual', description: 'Raiz - temperamento' }
    ],
    it: [
      { title: 'Ideali e sogni', description: 'Corona - piani di vita' },
      { title: 'Questioni chiave', description: 'Terzo occhio - presente e futuro' },
      { title: 'Modi per raggiungere obiettivi', description: 'Gola - espressione della personalità' },
      { title: 'Stato emotivo', description: 'Cuore - sentimenti' },
      { title: 'Espressione dei sentimenti', description: 'Plesso solare - espressione' },
      { title: 'Salute e benessere', description: 'Sacrale - energia vitale' },
      { title: 'Energia sessuale', description: 'Radice - temperamento' }
    ],
    es: [
      { title: 'Ideales y sueños', description: 'Corona - planes de vida' },
      { title: 'Cuestiones clave', description: 'Tercer ojo - presente y futuro' },
      { title: 'Formas de alcanzar metas', description: 'Garganta - expresión de personalidad' },
      { title: 'Estado emocional', description: 'Corazón - sentimientos' },
      { title: 'Expresión de sentimientos', description: 'Plexo solar - expresión' },
      { title: 'Salud y bienestar', description: 'Sacral - energía vital' },
      { title: 'Energía sexual', description: 'Raíz - temperamento' }
    ],
    fr: [
      { title: 'Idéaux et rêves', description: 'Couronne - plans de vie' },
      { title: 'Questions clés', description: 'Troisième oeil - présent et avenir' },
      { title: 'Moyens d\'atteindre les objectifs', description: 'Gorge - expression de la personnalité' },
      { title: 'État émotionnel', description: 'Coeur - sentiments' },
      { title: 'Expression des sentiments', description: 'Plexus solaire - expression' },
      { title: 'Santé et bien-être', description: 'Sacré - énergie vitale' },
      { title: 'Énergie sexuelle', description: 'Racine - tempérament' }
    ],
    sv: [
      { title: 'Ideal och drömmar', description: 'Krona - livsplaner' },
      { title: 'Nyckelfrågor', description: 'Tredje ögat - nutid och framtid' },
      { title: 'Sätt att nå mål', description: 'Hals - personlighetsuttryck' },
      { title: 'Känslomässigt tillstånd', description: 'Hjärta - känslor' },
      { title: 'Uttryck av känslor', description: 'Solarplexus - uttryck' },
      { title: 'Hälsa och välbefinnande', description: 'Sakral - livsenergi' },
      { title: 'Sexuell energi', description: 'Rot - temperament' }
    ],
    no: [
      { title: 'Idealer og drømmer', description: 'Krone - livsplaner' },
      { title: 'Nøkkelspørsmål', description: 'Tredje øye - nåtid og fremtid' },
      { title: 'Måter å nå mål', description: 'Hals - personlighetsuttrykk' },
      { title: 'Følelsesmessig tilstand', description: 'Hjerte - følelser' },
      { title: 'Uttrykk av følelser', description: 'Solarplexus - uttrykk' },
      { title: 'Helse og velvære', description: 'Sakral - livsenergi' },
      { title: 'Seksuell energi', description: 'Rot - temperament' }
    ]
  },
  // KARMICZNE
  'obciazenie_karma': {
    pl: [
      { title: 'Źródło problemów', description: 'Korzenie z przeszłości' },
      { title: 'Wpływ karmy teraz', description: 'Jak karma działa obecnie' },
      { title: 'Rady rozwiązania', description: 'Jak rozwiązać problem' },
      { title: 'Zasoby i pomocnicy', description: 'Kto może pomóc' },
      { title: 'Wyniki wysiłków', description: 'Efekty przezwyciężenia karmy' }
    ],
    en: [
      { title: 'Source of problems', description: 'Roots from the past' },
      { title: 'Karma influence now', description: 'How karma works currently' },
      { title: 'Resolution advice', description: 'How to solve the problem' },
      { title: 'Resources and helpers', description: 'Who can help' },
      { title: 'Results of efforts', description: 'Effects of overcoming karma' }
    ],
    de: [
      { title: 'Quelle der Probleme', description: 'Wurzeln aus der Vergangenheit' },
      { title: 'Karma-Einfluss jetzt', description: 'Wie Karma derzeit wirkt' },
      { title: 'Lösungsratschläge', description: 'Wie man das Problem löst' },
      { title: 'Ressourcen und Helfer', description: 'Wer helfen kann' },
      { title: 'Ergebnisse der Bemühungen', description: 'Effekte der Karma-Überwindung' }
    ],
    nl: [
      { title: 'Bron van problemen', description: 'Wortels uit het verleden' },
      { title: 'Karma-invloed nu', description: 'Hoe karma momenteel werkt' },
      { title: 'Oplossingsadvies', description: 'Hoe het probleem op te lossen' },
      { title: 'Hulpbronnen en helpers', description: 'Wie kan helpen' },
      { title: 'Resultaten van inspanningen', description: 'Effecten van karma overwinnen' }
    ],
    ru: [
      { title: 'Источник проблем', description: 'Корни из прошлого' },
      { title: 'Влияние кармы сейчас', description: 'Как карма действует в настоящее время' },
      { title: 'Советы по разрешению', description: 'Как решить проблему' },
      { title: 'Ресурсы и помощники', description: 'Кто может помочь' },
      { title: 'Результаты усилий', description: 'Эффекты преодоления кармы' }
    ],
    uk: [
      { title: 'Джерело проблем', description: 'Коріння з минулого' },
      { title: 'Вплив карми зараз', description: 'Як карма діє наразі' },
      { title: 'Поради щодо вирішення', description: 'Як вирішити проблему' },
      { title: 'Ресурси та помічники', description: 'Хто може допомогти' },
      { title: 'Результати зусиль', description: 'Ефекти подолання карми' }
    ],
    pt: [
      { title: 'Fonte dos problemas', description: 'Raízes do passado' },
      { title: 'Influência do karma agora', description: 'Como o karma funciona atualmente' },
      { title: 'Conselho de resolução', description: 'Como resolver o problema' },
      { title: 'Recursos e ajudantes', description: 'Quem pode ajudar' },
      { title: 'Resultados dos esforços', description: 'Efeitos de superar o karma' }
    ],
    it: [
      { title: 'Fonte dei problemi', description: 'Radici dal passato' },
      { title: 'Influenza del karma ora', description: 'Come funziona il karma attualmente' },
      { title: 'Consigli per la risoluzione', description: 'Come risolvere il problema' },
      { title: 'Risorse e aiutanti', description: 'Chi può aiutare' },
      { title: 'Risultati degli sforzi', description: 'Effetti del superamento del karma' }
    ],
    es: [
      { title: 'Fuente de problemas', description: 'Raíces del pasado' },
      { title: 'Influencia del karma ahora', description: 'Cómo funciona el karma actualmente' },
      { title: 'Consejo de resolución', description: 'Cómo resolver el problema' },
      { title: 'Recursos y ayudantes', description: 'Quién puede ayudar' },
      { title: 'Resultados de los esfuerzos', description: 'Efectos de superar el karma' }
    ],
    fr: [
      { title: 'Source des problèmes', description: 'Racines du passé' },
      { title: 'Influence du karma maintenant', description: 'Comment le karma fonctionne actuellement' },
      { title: 'Conseils de résolution', description: 'Comment résoudre le problème' },
      { title: 'Ressources et aides', description: 'Qui peut aider' },
      { title: 'Résultats des efforts', description: 'Effets de surmonter le karma' }
    ],
    sv: [
      { title: 'Källa till problem', description: 'Rötter från det förflutna' },
      { title: 'Karmiskt inflytande nu', description: 'Hur karma fungerar för närvarande' },
      { title: 'Råd för lösning', description: 'Hur man löser problemet' },
      { title: 'Resurser och hjälpare', description: 'Vem kan hjälpa' },
      { title: 'Resultat av ansträngningar', description: 'Effekter av att övervinna karma' }
    ],
    no: [
      { title: 'Kilde til problemer', description: 'Røtter fra fortiden' },
      { title: 'Karmisk innflytelse nå', description: 'Hvordan karma fungerer for øyeblikket' },
      { title: 'Råd for løsning', description: 'Hvordan løse problemet' },
      { title: 'Ressurser og hjelpere', description: 'Hvem kan hjelpe' },
      { title: 'Resultater av innsats', description: 'Effekter av å overvinne karma' }
    ]
  },
  // RODZINA - Krzyż Księżycowy
  'krzyz_ksiezycowy': {
    pl: [
      { title: 'Powiększenie rodziny', description: 'Oczekiwanie na nowego członka rodziny' },
      { title: 'Wizyty krewnych', description: 'Prawdopodobieństwo wizyt rodziny lub przyjaciół' },
      { title: 'Atmosfera rodzinna', description: 'Ogólny klimat w rodzinie' },
      { title: 'Potrzebujący pomocy', description: 'Członek rodziny wymagający wsparcia' },
      { title: 'Dalsi krewni', description: 'Relacje z dalszą rodziną' },
      { title: 'Relacje z małżonkiem', description: 'Stan związku małżeńskiego' },
      { title: 'Relacje z dziećmi', description: 'Dynamika relacji z dziećmi' }
    ],
    en: [
      { title: 'Family expansion', description: 'Expecting a new family member' },
      { title: 'Relatives\' visits', description: 'Likelihood of visits from family or friends' },
      { title: 'Family atmosphere', description: 'General climate in the family' },
      { title: 'One needing help', description: 'Family member requiring support' },
      { title: 'Distant relatives', description: 'Relationships with extended family' },
      { title: 'Relationship with spouse', description: 'State of marital relationship' },
      { title: 'Relationship with children', description: 'Dynamics of relationship with children' }
    ],
    de: [
      { title: 'Familienzuwachs', description: 'Erwartung eines neuen Familienmitglieds' },
      { title: 'Besuche von Verwandten', description: 'Wahrscheinlichkeit von Besuchen' },
      { title: 'Familienatmosphäre', description: 'Allgemeines Klima in der Familie' },
      { title: 'Hilfsbedürftiger', description: 'Familienmitglied, das Unterstützung braucht' },
      { title: 'Entfernte Verwandte', description: 'Beziehungen zur erweiterten Familie' },
      { title: 'Beziehung zum Ehepartner', description: 'Zustand der Ehe' },
      { title: 'Beziehung zu Kindern', description: 'Dynamik der Beziehung zu Kindern' }
    ],
    nl: [
      { title: 'Gezinsuitbreiding', description: 'Verwachting van een nieuw gezinslid' },
      { title: 'Bezoeken van familie', description: 'Waarschijnlijkheid van bezoeken' },
      { title: 'Gezinssfeer', description: 'Algemeen klimaat in het gezin' },
      { title: 'Degene die hulp nodig heeft', description: 'Familielid dat ondersteuning nodig heeft' },
      { title: 'Verre familieleden', description: 'Relaties met uitgebreide familie' },
      { title: 'Relatie met echtgenoot', description: 'Staat van het huwelijk' },
      { title: 'Relatie met kinderen', description: 'Dynamiek van de relatie met kinderen' }
    ],
    ru: [
      { title: 'Пополнение семьи', description: 'Ожидание нового члена семьи' },
      { title: 'Визиты родственников', description: 'Вероятность визитов семьи или друзей' },
      { title: 'Семейная атмосфера', description: 'Общий климат в семье' },
      { title: 'Нуждающийся в помощи', description: 'Член семьи, нуждающийся в поддержке' },
      { title: 'Дальние родственники', description: 'Отношения с расширенной семьёй' },
      { title: 'Отношения с супругом', description: 'Состояние брачных отношений' },
      { title: 'Отношения с детьми', description: 'Динамика отношений с детьми' }
    ],
    uk: [
      { title: 'Поповнення сім\'ї', description: 'Очікування нового члена сім\'ї' },
      { title: 'Візити родичів', description: 'Ймовірність візитів сім\'ї чи друзів' },
      { title: 'Сімейна атмосфера', description: 'Загальний клімат у сім\'ї' },
      { title: 'Той, хто потребує допомоги', description: 'Член сім\'ї, який потребує підтримки' },
      { title: 'Далекі родичі', description: 'Стосунки з розширеною сім\'єю' },
      { title: 'Стосунки з чоловіком/дружиною', description: 'Стан шлюбних стосунків' },
      { title: 'Стосунки з дітьми', description: 'Динаміка стосунків з дітьми' }
    ],
    pt: [
      { title: 'Expansão familiar', description: 'Esperando um novo membro da família' },
      { title: 'Visitas de parentes', description: 'Probabilidade de visitas de família ou amigos' },
      { title: 'Atmosfera familiar', description: 'Clima geral na família' },
      { title: 'Quem precisa de ajuda', description: 'Membro da família que precisa de apoio' },
      { title: 'Parentes distantes', description: 'Relacionamentos com família estendida' },
      { title: 'Relacionamento com cônjuge', description: 'Estado do relacionamento conjugal' },
      { title: 'Relacionamento com filhos', description: 'Dinâmica do relacionamento com filhos' }
    ],
    it: [
      { title: 'Espansione familiare', description: 'Aspettando un nuovo membro della famiglia' },
      { title: 'Visite dei parenti', description: 'Probabilità di visite da famiglia o amici' },
      { title: 'Atmosfera familiare', description: 'Clima generale in famiglia' },
      { title: 'Chi ha bisogno di aiuto', description: 'Membro della famiglia che ha bisogno di supporto' },
      { title: 'Parenti lontani', description: 'Relazioni con la famiglia allargata' },
      { title: 'Relazione con il coniuge', description: 'Stato della relazione matrimoniale' },
      { title: 'Relazione con i figli', description: 'Dinamica della relazione con i figli' }
    ],
    es: [
      { title: 'Expansión familiar', description: 'Esperando un nuevo miembro de la familia' },
      { title: 'Visitas de familiares', description: 'Probabilidad de visitas de familia o amigos' },
      { title: 'Atmósfera familiar', description: 'Clima general en la familia' },
      { title: 'Quien necesita ayuda', description: 'Miembro de la familia que necesita apoyo' },
      { title: 'Parientes lejanos', description: 'Relaciones con la familia extendida' },
      { title: 'Relación con el cónyuge', description: 'Estado de la relación matrimonial' },
      { title: 'Relación con los hijos', description: 'Dinámica de la relación con los hijos' }
    ],
    fr: [
      { title: 'Expansion familiale', description: 'En attente d\'un nouveau membre de la famille' },
      { title: 'Visites de proches', description: 'Probabilité de visites de famille ou d\'amis' },
      { title: 'Atmosphère familiale', description: 'Climat général dans la famille' },
      { title: 'Celui qui a besoin d\'aide', description: 'Membre de la famille ayant besoin de soutien' },
      { title: 'Parents éloignés', description: 'Relations avec la famille élargie' },
      { title: 'Relation avec le conjoint', description: 'État de la relation conjugale' },
      { title: 'Relation avec les enfants', description: 'Dynamique de la relation avec les enfants' }
    ],
    sv: [
      { title: 'Familjeexpansion', description: 'Förväntar sig en ny familjemedlem' },
      { title: 'Släktbesök', description: 'Sannolikhet för besök från familj eller vänner' },
      { title: 'Familjeatmosfär', description: 'Allmänt klimat i familjen' },
      { title: 'Den som behöver hjälp', description: 'Familjemedlem som behöver stöd' },
      { title: 'Avlägsna släktingar', description: 'Relationer med utökad familj' },
      { title: 'Relation med make/maka', description: 'Status för äktenskapsrelation' },
      { title: 'Relation med barn', description: 'Dynamik i relationen med barn' }
    ],
    no: [
      { title: 'Familieøkning', description: 'Forventning om nytt familiemedlem' },
      { title: 'Slektsbesøk', description: 'Sannsynlighet for besøk fra familie eller venner' },
      { title: 'Familieatmosfære', description: 'Generelt klima i familien' },
      { title: 'Den som trenger hjelp', description: 'Familiemedlem som trenger støtte' },
      { title: 'Fjerne slektninger', description: 'Relasjoner med utvidet familie' },
      { title: 'Forhold til ektefelle', description: 'Status for ekteskapelig forhold' },
      { title: 'Forhold til barn', description: 'Dynamikk i forholdet til barn' }
    ]
  },
  // OSOBOWOŚĆ - Triada
  'triada': {
    pl: [
      { title: 'Obecne skupienie', description: 'Na czym się koncentrujesz' },
      { title: 'Wpływ przeszłości', description: 'Co wciąż oddziałuje' },
      { title: 'Nadchodzące zmiany', description: 'Co się zmieni' },
      { title: 'Cechy intelektualne', description: 'Twoje umiejętności umysłowe' },
      { title: 'Pomoc od bliskich', description: 'Wsparcie rodziny/przyjaciół' },
      { title: 'Cechy temperamentu', description: 'Twój charakter' },
      { title: 'Cechy wspierające rozwój', description: 'Co pomaga Ci rosnąć' }
    ],
    en: [
      { title: 'Current focus', description: 'What you are concentrating on' },
      { title: 'Past influence', description: 'What still affects you' },
      { title: 'Upcoming changes', description: 'What will change' },
      { title: 'Intellectual traits', description: 'Your mental abilities' },
      { title: 'Help from loved ones', description: 'Support from family/friends' },
      { title: 'Temperament traits', description: 'Your character' },
      { title: 'Growth-supporting traits', description: 'What helps you grow' }
    ],
    de: [
      { title: 'Aktueller Fokus', description: 'Worauf Sie sich konzentrieren' },
      { title: 'Einfluss der Vergangenheit', description: 'Was Sie noch beeinflusst' },
      { title: 'Kommende Veränderungen', description: 'Was sich ändern wird' },
      { title: 'Intellektuelle Eigenschaften', description: 'Ihre geistigen Fähigkeiten' },
      { title: 'Hilfe von Nahestehenden', description: 'Unterstützung von Familie/Freunden' },
      { title: 'Temperamenteigenschaften', description: 'Ihr Charakter' },
      { title: 'Wachstumsfördernde Eigenschaften', description: 'Was Ihnen beim Wachsen hilft' }
    ],
    nl: [
      { title: 'Huidige focus', description: 'Waar je je op concentreert' },
      { title: 'Invloed uit het verleden', description: 'Wat je nog steeds beïnvloedt' },
      { title: 'Aankomende veranderingen', description: 'Wat zal veranderen' },
      { title: 'Intellectuele eigenschappen', description: 'Je mentale vaardigheden' },
      { title: 'Hulp van dierbaren', description: 'Steun van familie/vrienden' },
      { title: 'Temperamenteigenschappen', description: 'Je karakter' },
      { title: 'Groeiondersteunende eigenschappen', description: 'Wat je helpt groeien' }
    ],
    ru: [
      { title: 'Текущий фокус', description: 'На чём вы сосредоточены' },
      { title: 'Влияние прошлого', description: 'Что всё ещё влияет на вас' },
      { title: 'Предстоящие изменения', description: 'Что изменится' },
      { title: 'Интеллектуальные черты', description: 'Ваши умственные способности' },
      { title: 'Помощь от близких', description: 'Поддержка семьи/друзей' },
      { title: 'Черты темперамента', description: 'Ваш характер' },
      { title: 'Черты, поддерживающие рост', description: 'Что помогает вам расти' }
    ],
    uk: [
      { title: 'Поточний фокус', description: 'На чому ви зосереджені' },
      { title: 'Вплив минулого', description: 'Що все ще впливає на вас' },
      { title: 'Майбутні зміни', description: 'Що зміниться' },
      { title: 'Інтелектуальні риси', description: 'Ваші розумові здібності' },
      { title: 'Допомога від близьких', description: 'Підтримка сім\'ї/друзів' },
      { title: 'Риси темпераменту', description: 'Ваш характер' },
      { title: 'Риси, що підтримують зростання', description: 'Що допомагає вам рости' }
    ],
    pt: [
      { title: 'Foco atual', description: 'No que você está se concentrando' },
      { title: 'Influência do passado', description: 'O que ainda afeta você' },
      { title: 'Mudanças que vêm', description: 'O que vai mudar' },
      { title: 'Traços intelectuais', description: 'Suas habilidades mentais' },
      { title: 'Ajuda de entes queridos', description: 'Apoio de família/amigos' },
      { title: 'Traços de temperamento', description: 'Seu caráter' },
      { title: 'Traços que apoiam o crescimento', description: 'O que ajuda você a crescer' }
    ],
    it: [
      { title: 'Focus attuale', description: 'Su cosa ti stai concentrando' },
      { title: 'Influenza del passato', description: 'Cosa ti influenza ancora' },
      { title: 'Cambiamenti in arrivo', description: 'Cosa cambierà' },
      { title: 'Tratti intellettuali', description: 'Le tue abilità mentali' },
      { title: 'Aiuto dai cari', description: 'Supporto da famiglia/amici' },
      { title: 'Tratti del temperamento', description: 'Il tuo carattere' },
      { title: 'Tratti che supportano la crescita', description: 'Cosa ti aiuta a crescere' }
    ],
    es: [
      { title: 'Enfoque actual', description: 'En qué te estás concentrando' },
      { title: 'Influencia del pasado', description: 'Qué todavía te afecta' },
      { title: 'Cambios que vienen', description: 'Qué cambiará' },
      { title: 'Rasgos intelectuales', description: 'Tus habilidades mentales' },
      { title: 'Ayuda de seres queridos', description: 'Apoyo de familia/amigos' },
      { title: 'Rasgos de temperamento', description: 'Tu carácter' },
      { title: 'Rasgos que apoyan el crecimiento', description: 'Qué te ayuda a crecer' }
    ],
    fr: [
      { title: 'Focus actuel', description: 'Sur quoi vous vous concentrez' },
      { title: 'Influence du passé', description: 'Ce qui vous affecte encore' },
      { title: 'Changements à venir', description: 'Ce qui va changer' },
      { title: 'Traits intellectuels', description: 'Vos capacités mentales' },
      { title: 'Aide des proches', description: 'Soutien de la famille/amis' },
      { title: 'Traits de tempérament', description: 'Votre caractère' },
      { title: 'Traits favorisant la croissance', description: 'Ce qui vous aide à grandir' }
    ],
    sv: [
      { title: 'Nuvarande fokus', description: 'Vad du koncentrerar dig på' },
      { title: 'Påverkan från det förflutna', description: 'Vad som fortfarande påverkar dig' },
      { title: 'Kommande förändringar', description: 'Vad som kommer att förändras' },
      { title: 'Intellektuella egenskaper', description: 'Dina mentala förmågor' },
      { title: 'Hjälp från nära och kära', description: 'Stöd från familj/vänner' },
      { title: 'Temperamentsegenskaper', description: 'Din karaktär' },
      { title: 'Tillväxtstödjande egenskaper', description: 'Vad som hjälper dig växa' }
    ],
    no: [
      { title: 'Nåværende fokus', description: 'Hva du konsentrerer deg om' },
      { title: 'Påvirkning fra fortiden', description: 'Hva som fortsatt påvirker deg' },
      { title: 'Kommende endringer', description: 'Hva som vil endre seg' },
      { title: 'Intellektuelle egenskaper', description: 'Dine mentale evner' },
      { title: 'Hjelp fra kjære', description: 'Støtte fra familie/venner' },
      { title: 'Temperamentsegenskaper', description: 'Din karakter' },
      { title: 'Vekststøttende egenskaper', description: 'Hva som hjelper deg å vokse' }
    ]
  },
  // EDUKACJA - Romb Merkurego
  'romb_merkurego': {
    pl: [
      { title: 'Sukces w edukacji', description: 'Początek/kontynuacja nauki' },
      { title: 'Ukryte talenty', description: 'Zdolności do rozwoju' },
      { title: 'Unikanie problemów', description: 'Jak unikać trudności' },
      { title: 'Czynniki utrudniające', description: 'Przeszkody intelektualne' },
      { title: 'Poszerzanie horyzontów', description: 'Potrzeba rozwoju' },
      { title: 'Realizacja pomysłów', description: 'Wdrażanie koncepcji' },
      { title: 'Gotowość koncepcji', description: 'Czy pomysły są gotowe' }
    ],
    en: [
      { title: 'Success in education', description: 'Beginning/continuation of learning' },
      { title: 'Hidden talents', description: 'Abilities to develop' },
      { title: 'Avoiding problems', description: 'How to avoid difficulties' },
      { title: 'Hindering factors', description: 'Intellectual obstacles' },
      { title: 'Broadening horizons', description: 'Need for development' },
      { title: 'Realizing ideas', description: 'Implementing concepts' },
      { title: 'Readiness of concepts', description: 'Whether ideas are ready' }
    ],
    de: [
      { title: 'Erfolg in der Bildung', description: 'Beginn/Fortsetzung des Lernens' },
      { title: 'Verborgene Talente', description: 'Fähigkeiten zur Entwicklung' },
      { title: 'Probleme vermeiden', description: 'Wie man Schwierigkeiten vermeidet' },
      { title: 'Hindernisfaktoren', description: 'Intellektuelle Hindernisse' },
      { title: 'Horizont erweitern', description: 'Entwicklungsbedarf' },
      { title: 'Ideen verwirklichen', description: 'Konzepte umsetzen' },
      { title: 'Bereitschaft der Konzepte', description: 'Ob Ideen bereit sind' }
    ],
    nl: [
      { title: 'Succes in onderwijs', description: 'Begin/voortzetting van leren' },
      { title: 'Verborgen talenten', description: 'Vaardigheden om te ontwikkelen' },
      { title: 'Problemen vermijden', description: 'Hoe moeilijkheden te vermijden' },
      { title: 'Belemmerende factoren', description: 'Intellectuele obstakels' },
      { title: 'Horizonnen verbreden', description: 'Behoefte aan ontwikkeling' },
      { title: 'Ideeën realiseren', description: 'Concepten implementeren' },
      { title: 'Gereedheid van concepten', description: 'Of ideeën klaar zijn' }
    ],
    ru: [
      { title: 'Успех в образовании', description: 'Начало/продолжение обучения' },
      { title: 'Скрытые таланты', description: 'Способности для развития' },
      { title: 'Избегание проблем', description: 'Как избежать трудностей' },
      { title: 'Мешающие факторы', description: 'Интеллектуальные препятствия' },
      { title: 'Расширение горизонтов', description: 'Потребность в развитии' },
      { title: 'Реализация идей', description: 'Внедрение концепций' },
      { title: 'Готовность концепций', description: 'Готовы ли идеи' }
    ],
    uk: [
      { title: 'Успіх в освіті', description: 'Початок/продовження навчання' },
      { title: 'Приховані таланти', description: 'Здібності для розвитку' },
      { title: 'Уникнення проблем', description: 'Як уникнути труднощів' },
      { title: 'Перешкоджаючі фактори', description: 'Інтелектуальні перешкоди' },
      { title: 'Розширення горизонтів', description: 'Потреба в розвитку' },
      { title: 'Реалізація ідей', description: 'Впровадження концепцій' },
      { title: 'Готовність концепцій', description: 'Чи готові ідеї' }
    ],
    pt: [
      { title: 'Sucesso na educação', description: 'Início/continuação do aprendizado' },
      { title: 'Talentos ocultos', description: 'Habilidades para desenvolver' },
      { title: 'Evitando problemas', description: 'Como evitar dificuldades' },
      { title: 'Fatores que dificultam', description: 'Obstáculos intelectuais' },
      { title: 'Ampliando horizontes', description: 'Necessidade de desenvolvimento' },
      { title: 'Realizando ideias', description: 'Implementando conceitos' },
      { title: 'Prontidão dos conceitos', description: 'Se as ideias estão prontas' }
    ],
    it: [
      { title: 'Successo nell\'istruzione', description: 'Inizio/continuazione dell\'apprendimento' },
      { title: 'Talenti nascosti', description: 'Abilità da sviluppare' },
      { title: 'Evitare problemi', description: 'Come evitare difficoltà' },
      { title: 'Fattori ostacolanti', description: 'Ostacoli intellettuali' },
      { title: 'Ampliare gli orizzonti', description: 'Bisogno di sviluppo' },
      { title: 'Realizzare idee', description: 'Implementare concetti' },
      { title: 'Prontezza dei concetti', description: 'Se le idee sono pronte' }
    ],
    es: [
      { title: 'Éxito en la educación', description: 'Inicio/continuación del aprendizaje' },
      { title: 'Talentos ocultos', description: 'Habilidades para desarrollar' },
      { title: 'Evitando problemas', description: 'Cómo evitar dificultades' },
      { title: 'Factores que dificultan', description: 'Obstáculos intelectuales' },
      { title: 'Ampliando horizontes', description: 'Necesidad de desarrollo' },
      { title: 'Realizando ideas', description: 'Implementando conceptos' },
      { title: 'Preparación de conceptos', description: 'Si las ideas están listas' }
    ],
    fr: [
      { title: 'Succès dans l\'éducation', description: 'Début/continuation de l\'apprentissage' },
      { title: 'Talents cachés', description: 'Capacités à développer' },
      { title: 'Éviter les problèmes', description: 'Comment éviter les difficultés' },
      { title: 'Facteurs entravants', description: 'Obstacles intellectuels' },
      { title: 'Élargir les horizons', description: 'Besoin de développement' },
      { title: 'Réaliser des idées', description: 'Mettre en œuvre des concepts' },
      { title: 'Préparation des concepts', description: 'Si les idées sont prêtes' }
    ],
    sv: [
      { title: 'Framgång i utbildning', description: 'Början/fortsättning av lärande' },
      { title: 'Dolda talanger', description: 'Förmågor att utveckla' },
      { title: 'Undvika problem', description: 'Hur man undviker svårigheter' },
      { title: 'Hindrande faktorer', description: 'Intellektuella hinder' },
      { title: 'Bredda horisonter', description: 'Behov av utveckling' },
      { title: 'Förverkliga idéer', description: 'Implementera koncept' },
      { title: 'Beredskap av koncept', description: 'Om idéerna är redo' }
    ],
    no: [
      { title: 'Suksess i utdanning', description: 'Begynnelse/fortsettelse av læring' },
      { title: 'Skjulte talenter', description: 'Evner å utvikle' },
      { title: 'Unngå problemer', description: 'Hvordan unngå vanskeligheter' },
      { title: 'Hindrende faktorer', description: 'Intellektuelle hindringer' },
      { title: 'Utvide horisonter', description: 'Behov for utvikling' },
      { title: 'Realisere ideer', description: 'Implementere konsepter' },
      { title: 'Beredskap av konsepter', description: 'Om ideene er klare' }
    ]
  },
  // PROBLEMY - Piramida
  'piramida': {
    pl: [
      { title: 'Główny problem', description: 'Centralne pytanie' },
      { title: 'Możliwości i czynniki', description: 'Zewnętrzne wpływy' },
      { title: 'Przeszkody i rozwiązania', description: 'Jak przezwyciężyć' },
      { title: 'Niezbędne działania', description: 'Co należy zrobić' },
      { title: 'Przewidywany rozwój', description: 'Ostateczna decyzja' }
    ],
    en: [
      { title: 'Main problem', description: 'Central question' },
      { title: 'Possibilities and factors', description: 'External influences' },
      { title: 'Obstacles and solutions', description: 'How to overcome' },
      { title: 'Necessary actions', description: 'What needs to be done' },
      { title: 'Expected development', description: 'Final decision' }
    ],
    de: [
      { title: 'Hauptproblem', description: 'Zentrale Frage' },
      { title: 'Möglichkeiten und Faktoren', description: 'Externe Einflüsse' },
      { title: 'Hindernisse und Lösungen', description: 'Wie überwinden' },
      { title: 'Notwendige Maßnahmen', description: 'Was getan werden muss' },
      { title: 'Erwartete Entwicklung', description: 'Endgültige Entscheidung' }
    ],
    nl: [
      { title: 'Hoofdprobleem', description: 'Centrale vraag' },
      { title: 'Mogelijkheden en factoren', description: 'Externe invloeden' },
      { title: 'Obstakels en oplossingen', description: 'Hoe te overwinnen' },
      { title: 'Noodzakelijke acties', description: 'Wat er gedaan moet worden' },
      { title: 'Verwachte ontwikkeling', description: 'Definitieve beslissing' }
    ],
    ru: [
      { title: 'Главная проблема', description: 'Центральный вопрос' },
      { title: 'Возможности и факторы', description: 'Внешние влияния' },
      { title: 'Препятствия и решения', description: 'Как преодолеть' },
      { title: 'Необходимые действия', description: 'Что нужно сделать' },
      { title: 'Ожидаемое развитие', description: 'Окончательное решение' }
    ],
    uk: [
      { title: 'Головна проблема', description: 'Центральне питання' },
      { title: 'Можливості та фактори', description: 'Зовнішні впливи' },
      { title: 'Перешкоди та рішення', description: 'Як подолати' },
      { title: 'Необхідні дії', description: 'Що потрібно зробити' },
      { title: 'Очікуваний розвиток', description: 'Остаточне рішення' }
    ],
    pt: [
      { title: 'Problema principal', description: 'Questão central' },
      { title: 'Possibilidades e fatores', description: 'Influências externas' },
      { title: 'Obstáculos e soluções', description: 'Como superar' },
      { title: 'Ações necessárias', description: 'O que precisa ser feito' },
      { title: 'Desenvolvimento esperado', description: 'Decisão final' }
    ],
    it: [
      { title: 'Problema principale', description: 'Questione centrale' },
      { title: 'Possibilità e fattori', description: 'Influenze esterne' },
      { title: 'Ostacoli e soluzioni', description: 'Come superare' },
      { title: 'Azioni necessarie', description: 'Cosa deve essere fatto' },
      { title: 'Sviluppo atteso', description: 'Decisione finale' }
    ],
    es: [
      { title: 'Problema principal', description: 'Pregunta central' },
      { title: 'Posibilidades y factores', description: 'Influencias externas' },
      { title: 'Obstáculos y soluciones', description: 'Cómo superar' },
      { title: 'Acciones necesarias', description: 'Lo que debe hacerse' },
      { title: 'Desarrollo esperado', description: 'Decisión final' }
    ],
    fr: [
      { title: 'Problème principal', description: 'Question centrale' },
      { title: 'Possibilités et facteurs', description: 'Influences externes' },
      { title: 'Obstacles et solutions', description: 'Comment surmonter' },
      { title: 'Actions nécessaires', description: 'Ce qui doit être fait' },
      { title: 'Développement attendu', description: 'Décision finale' }
    ],
    sv: [
      { title: 'Huvudproblem', description: 'Central fråga' },
      { title: 'Möjligheter och faktorer', description: 'Externa influenser' },
      { title: 'Hinder och lösningar', description: 'Hur man övervinner' },
      { title: 'Nödvändiga åtgärder', description: 'Vad som behöver göras' },
      { title: 'Förväntad utveckling', description: 'Slutgiltigt beslut' }
    ],
    no: [
      { title: 'Hovedproblem', description: 'Sentralt spørsmål' },
      { title: 'Muligheter og faktorer', description: 'Eksterne påvirkninger' },
      { title: 'Hindringer og løsninger', description: 'Hvordan overvinne' },
      { title: 'Nødvendige handlinger', description: 'Hva som må gjøres' },
      { title: 'Forventet utvikling', description: 'Endelig beslutning' }
    ]
  },
  // PROBLEMY - Nieskończoność
  'nieskonczonosc': {
    pl: [
      { title: 'Sytuacja obecna', description: 'Stan w chwili obecnej' },
      { title: 'Nadzieje i obawy', description: 'Twoje oczekiwania i lęki' },
      { title: 'Przeszkody', description: 'Wewnętrzne i zewnętrzne blokady' },
      { title: 'Punkt wyjścia', description: 'Rozwój sytuacji' },
      { title: 'Co to da', description: 'Korzyści z rozwiązania' },
      { title: 'Ostateczny wynik', description: 'Finał sprawy' }
    ],
    en: [
      { title: 'Current situation', description: 'State at present' },
      { title: 'Hopes and fears', description: 'Your expectations and anxieties' },
      { title: 'Obstacles', description: 'Internal and external blockages' },
      { title: 'Starting point', description: 'Development of situation' },
      { title: 'What it will bring', description: 'Benefits from resolution' },
      { title: 'Final outcome', description: 'Conclusion of the matter' }
    ],
    de: [
      { title: 'Aktuelle Situation', description: 'Gegenwärtiger Zustand' },
      { title: 'Hoffnungen und Ängste', description: 'Ihre Erwartungen und Sorgen' },
      { title: 'Hindernisse', description: 'Innere und äußere Blockaden' },
      { title: 'Ausgangspunkt', description: 'Entwicklung der Situation' },
      { title: 'Was es bringen wird', description: 'Vorteile aus der Lösung' },
      { title: 'Endergebnis', description: 'Abschluss der Angelegenheit' }
    ],
    nl: [
      { title: 'Huidige situatie', description: 'Huidige staat' },
      { title: 'Hoop en angst', description: 'Je verwachtingen en zorgen' },
      { title: 'Obstakels', description: 'Interne en externe blokkades' },
      { title: 'Uitgangspunt', description: 'Ontwikkeling van situatie' },
      { title: 'Wat het zal brengen', description: 'Voordelen van oplossing' },
      { title: 'Eindresultaat', description: 'Conclusie van de zaak' }
    ],
    ru: [
      { title: 'Текущая ситуация', description: 'Состояние на данный момент' },
      { title: 'Надежды и страхи', description: 'Ваши ожидания и тревоги' },
      { title: 'Препятствия', description: 'Внутренние и внешние блокировки' },
      { title: 'Отправная точка', description: 'Развитие ситуации' },
      { title: 'Что это даст', description: 'Преимущества от решения' },
      { title: 'Конечный результат', description: 'Завершение дела' }
    ],
    uk: [
      { title: 'Поточна ситуація', description: 'Стан на даний момент' },
      { title: 'Надії та страхи', description: 'Ваші очікування та тривоги' },
      { title: 'Перешкоди', description: 'Внутрішні та зовнішні блокування' },
      { title: 'Вихідна точка', description: 'Розвиток ситуації' },
      { title: 'Що це дасть', description: 'Переваги від вирішення' },
      { title: 'Кінцевий результат', description: 'Завершення справи' }
    ],
    pt: [
      { title: 'Situação atual', description: 'Estado no momento' },
      { title: 'Esperanças e medos', description: 'Suas expectativas e ansiedades' },
      { title: 'Obstáculos', description: 'Bloqueios internos e externos' },
      { title: 'Ponto de partida', description: 'Desenvolvimento da situação' },
      { title: 'O que trará', description: 'Benefícios da resolução' },
      { title: 'Resultado final', description: 'Conclusão do assunto' }
    ],
    it: [
      { title: 'Situazione attuale', description: 'Stato attuale' },
      { title: 'Speranze e paure', description: 'Le tue aspettative e ansie' },
      { title: 'Ostacoli', description: 'Blocchi interni ed esterni' },
      { title: 'Punto di partenza', description: 'Sviluppo della situazione' },
      { title: 'Cosa porterà', description: 'Benefici dalla risoluzione' },
      { title: 'Risultato finale', description: 'Conclusione della questione' }
    ],
    es: [
      { title: 'Situación actual', description: 'Estado en el presente' },
      { title: 'Esperanzas y miedos', description: 'Tus expectativas y ansiedades' },
      { title: 'Obstáculos', description: 'Bloqueos internos y externos' },
      { title: 'Punto de partida', description: 'Desarrollo de la situación' },
      { title: 'Qué traerá', description: 'Beneficios de la resolución' },
      { title: 'Resultado final', description: 'Conclusión del asunto' }
    ],
    fr: [
      { title: 'Situation actuelle', description: 'État présent' },
      { title: 'Espoirs et craintes', description: 'Vos attentes et anxiétés' },
      { title: 'Obstacles', description: 'Blocages internes et externes' },
      { title: 'Point de départ', description: 'Développement de la situation' },
      { title: 'Ce que cela apportera', description: 'Bénéfices de la résolution' },
      { title: 'Résultat final', description: 'Conclusion de l\'affaire' }
    ],
    sv: [
      { title: 'Nuvarande situation', description: 'Nuvarande tillstånd' },
      { title: 'Hopp och rädslor', description: 'Dina förväntningar och farhågor' },
      { title: 'Hinder', description: 'Interna och externa blockeringar' },
      { title: 'Utgångspunkt', description: 'Utveckling av situationen' },
      { title: 'Vad det kommer ge', description: 'Fördelar från lösningen' },
      { title: 'Slutresultat', description: 'Avslutning av ärendet' }
    ],
    no: [
      { title: 'Nåværende situasjon', description: 'Tilstand for øyeblikket' },
      { title: 'Håp og frykt', description: 'Dine forventninger og bekymringer' },
      { title: 'Hindringer', description: 'Interne og eksterne blokkeringer' },
      { title: 'Utgangspunkt', description: 'Utvikling av situasjonen' },
      { title: 'Hva det vil bringe', description: 'Fordeler fra løsningen' },
      { title: 'Endelig resultat', description: 'Avslutning av saken' }
    ]
  },
  // Remaining spreads - finanse_stagnacja
  'finanse_stagnacja': {
    pl: [
      { title: 'Co powstrzymuje rozwój', description: 'Główne blokady rozwoju finansowego' },
      { title: 'Przeoczone możliwości', description: 'Szanse, które mogłeś przegapić' },
      { title: 'Jak zwiększyć dochody', description: 'Możliwe sposoby na zwiększenie przychodów' },
      { title: 'Czego unikać', description: 'Działania, których lepiej się wystrzegać' },
      { title: 'Rezultat rad Tarota', description: 'Co się stanie, jeśli posłuchasz rad' }
    ],
    en: [
      { title: 'What blocks development', description: 'Main blocks to financial growth' },
      { title: 'Overlooked opportunities', description: 'Chances you might have missed' },
      { title: 'How to increase income', description: 'Possible ways to boost revenue' },
      { title: 'What to avoid', description: 'Actions better to avoid' },
      { title: 'Result of Tarot advice', description: 'What happens if you follow the advice' }
    ],
    de: [
      { title: 'Was die Entwicklung blockiert', description: 'Hauptblockaden für finanzielles Wachstum' },
      { title: 'Übersehene Möglichkeiten', description: 'Chancen, die Sie verpasst haben könnten' },
      { title: 'Wie man das Einkommen steigert', description: 'Mögliche Wege zur Umsatzsteigerung' },
      { title: 'Was zu vermeiden ist', description: 'Handlungen, die besser zu vermeiden sind' },
      { title: 'Ergebnis des Tarot-Rats', description: 'Was passiert, wenn Sie dem Rat folgen' }
    ],
    nl: [
      { title: 'Wat ontwikkeling blokkeert', description: 'Belangrijkste belemmeringen voor financiële groei' },
      { title: 'Gemiste kansen', description: 'Kansen die je misschien hebt gemist' },
      { title: 'Hoe inkomen te verhogen', description: 'Mogelijke manieren om inkomsten te verhogen' },
      { title: 'Wat te vermijden', description: 'Acties die beter vermeden kunnen worden' },
      { title: 'Resultaat van Tarot-advies', description: 'Wat er gebeurt als je het advies opvolgt' }
    ],
    ru: [
      { title: 'Что блокирует развитие', description: 'Основные блокировки финансового роста' },
      { title: 'Упущенные возможности', description: 'Шансы, которые вы могли упустить' },
      { title: 'Как увеличить доход', description: 'Возможные способы увеличения дохода' },
      { title: 'Чего избегать', description: 'Действия, которых лучше избегать' },
      { title: 'Результат советов Таро', description: 'Что произойдёт, если последуете советам' }
    ],
    uk: [
      { title: 'Що блокує розвиток', description: 'Основні блокування фінансового зростання' },
      { title: 'Пропущені можливості', description: 'Шанси, які ви могли пропустити' },
      { title: 'Як збільшити дохід', description: 'Можливі способи збільшення доходу' },
      { title: 'Чого уникати', description: 'Дії, яких краще уникати' },
      { title: 'Результат порад Таро', description: 'Що станеться, якщо прислухаєтесь до порад' }
    ],
    pt: [
      { title: 'O que bloqueia o desenvolvimento', description: 'Principais bloqueios ao crescimento financeiro' },
      { title: 'Oportunidades perdidas', description: 'Chances que você pode ter perdido' },
      { title: 'Como aumentar a renda', description: 'Formas possíveis de aumentar a receita' },
      { title: 'O que evitar', description: 'Ações que é melhor evitar' },
      { title: 'Resultado do conselho do Tarot', description: 'O que acontece se seguir o conselho' }
    ],
    it: [
      { title: 'Cosa blocca lo sviluppo', description: 'Principali blocchi alla crescita finanziaria' },
      { title: 'Opportunità trascurate', description: 'Possibilità che potresti aver perso' },
      { title: 'Come aumentare il reddito', description: 'Modi possibili per aumentare le entrate' },
      { title: 'Cosa evitare', description: 'Azioni da evitare' },
      { title: 'Risultato del consiglio dei Tarocchi', description: 'Cosa succede se segui il consiglio' }
    ],
    es: [
      { title: 'Qué bloquea el desarrollo', description: 'Principales bloqueos al crecimiento financiero' },
      { title: 'Oportunidades pasadas por alto', description: 'Posibilidades que podrías haber perdido' },
      { title: 'Cómo aumentar los ingresos', description: 'Formas posibles de aumentar los ingresos' },
      { title: 'Qué evitar', description: 'Acciones que es mejor evitar' },
      { title: 'Resultado del consejo del Tarot', description: 'Qué pasa si sigues el consejo' }
    ],
    fr: [
      { title: 'Ce qui bloque le développement', description: 'Principaux blocages à la croissance financière' },
      { title: 'Opportunités négligées', description: 'Chances que vous avez peut-être manquées' },
      { title: 'Comment augmenter les revenus', description: 'Moyens possibles d\'augmenter les revenus' },
      { title: 'Ce qu\'il faut éviter', description: 'Actions à éviter' },
      { title: 'Résultat du conseil du Tarot', description: 'Ce qui se passe si vous suivez le conseil' }
    ],
    sv: [
      { title: 'Vad som blockerar utveckling', description: 'Huvudsakliga blockeringar för ekonomisk tillväxt' },
      { title: 'Förbisedda möjligheter', description: 'Chanser du kan ha missat' },
      { title: 'Hur man ökar inkomsten', description: 'Möjliga sätt att öka intäkterna' },
      { title: 'Vad man ska undvika', description: 'Handlingar som bör undvikas' },
      { title: 'Resultat av Tarot-råd', description: 'Vad som händer om du följer rådet' }
    ],
    no: [
      { title: 'Hva som blokkerer utvikling', description: 'Hovedblokkering for økonomisk vekst' },
      { title: 'Oversette muligheter', description: 'Sjanser du kan ha gått glipp av' },
      { title: 'Hvordan øke inntekten', description: 'Mulige måter å øke inntektene på' },
      { title: 'Hva man bør unngå', description: 'Handlinger som bør unngås' },
      { title: 'Resultat av Tarot-råd', description: 'Hva som skjer hvis du følger rådet' }
    ]
  },
  // praca_pieniadze
  'praca_pieniadze': {
    pl: [
      { title: 'Wpływ przeszłości na pracę', description: 'Jak przeszłość kształtuje obecną sytuację zawodową' },
      { title: 'Obecny stan w pracy', description: 'Aktualna sytuacja zawodowa' },
      { title: 'Satysfakcja i wpływ finansowy', description: 'Zadowolenie z pracy i jej wpływ na finanse' },
      { title: 'Możliwości rozwoju', description: 'Potencjalne zmiany i awanse' },
      { title: 'Ogólny wpływ na życie', description: 'Jak praca wpływa na całokształt życia' }
    ],
    en: [
      { title: 'Past influence on work', description: 'How the past shapes current work situation' },
      { title: 'Current work status', description: 'Current professional situation' },
      { title: 'Satisfaction and financial impact', description: 'Job satisfaction and its financial impact' },
      { title: 'Growth opportunities', description: 'Potential changes and promotions' },
      { title: 'Overall life impact', description: 'How work affects life overall' }
    ],
    de: [
      { title: 'Vergangener Einfluss auf Arbeit', description: 'Wie die Vergangenheit die aktuelle Arbeitssituation prägt' },
      { title: 'Aktueller Arbeitsstatus', description: 'Aktuelle berufliche Situation' },
      { title: 'Zufriedenheit und finanzielle Auswirkung', description: 'Arbeitszufriedenheit und finanzielle Auswirkungen' },
      { title: 'Wachstumsmöglichkeiten', description: 'Mögliche Veränderungen und Beförderungen' },
      { title: 'Gesamte Lebensauswirkung', description: 'Wie Arbeit das Leben insgesamt beeinflusst' }
    ],
    nl: [
      { title: 'Invloed van het verleden op werk', description: 'Hoe het verleden de huidige werksituatie vormgeeft' },
      { title: 'Huidige werkstatus', description: 'Huidige professionele situatie' },
      { title: 'Tevredenheid en financiële impact', description: 'Werktevredenheid en financiële impact' },
      { title: 'Groeimogelijkheden', description: 'Mogelijke veranderingen en promoties' },
      { title: 'Algehele levensimpact', description: 'Hoe werk het leven in het algemeen beïnvloedt' }
    ],
    ru: [
      { title: 'Влияние прошлого на работу', description: 'Как прошлое формирует текущую рабочую ситуацию' },
      { title: 'Текущий рабочий статус', description: 'Текущая профессиональная ситуация' },
      { title: 'Удовлетворённость и финансовое влияние', description: 'Удовлетворённость работой и её финансовое влияние' },
      { title: 'Возможности роста', description: 'Потенциальные изменения и повышения' },
      { title: 'Общее влияние на жизнь', description: 'Как работа влияет на жизнь в целом' }
    ],
    uk: [
      { title: 'Вплив минулого на роботу', description: 'Як минуле формує поточну робочу ситуацію' },
      { title: 'Поточний робочий статус', description: 'Поточна професійна ситуація' },
      { title: 'Задоволеність та фінансовий вплив', description: 'Задоволеність роботою та її фінансовий вплив' },
      { title: 'Можливості зростання', description: 'Потенційні зміни та підвищення' },
      { title: 'Загальний вплив на життя', description: 'Як робота впливає на життя в цілому' }
    ],
    pt: [
      { title: 'Influência do passado no trabalho', description: 'Como o passado molda a situação de trabalho atual' },
      { title: 'Status de trabalho atual', description: 'Situação profissional atual' },
      { title: 'Satisfação e impacto financeiro', description: 'Satisfação no trabalho e seu impacto financeiro' },
      { title: 'Oportunidades de crescimento', description: 'Possíveis mudanças e promoções' },
      { title: 'Impacto geral na vida', description: 'Como o trabalho afeta a vida em geral' }
    ],
    it: [
      { title: 'Influenza del passato sul lavoro', description: 'Come il passato modella la situazione lavorativa attuale' },
      { title: 'Stato lavorativo attuale', description: 'Situazione professionale attuale' },
      { title: 'Soddisfazione e impatto finanziario', description: 'Soddisfazione lavorativa e il suo impatto finanziario' },
      { title: 'Opportunità di crescita', description: 'Possibili cambiamenti e promozioni' },
      { title: 'Impatto sulla vita complessiva', description: 'Come il lavoro influenza la vita in generale' }
    ],
    es: [
      { title: 'Influencia del pasado en el trabajo', description: 'Cómo el pasado moldea la situación laboral actual' },
      { title: 'Estado laboral actual', description: 'Situación profesional actual' },
      { title: 'Satisfacción e impacto financiero', description: 'Satisfacción laboral y su impacto financiero' },
      { title: 'Oportunidades de crecimiento', description: 'Posibles cambios y promociones' },
      { title: 'Impacto general en la vida', description: 'Cómo el trabajo afecta la vida en general' }
    ],
    fr: [
      { title: 'Influence du passé sur le travail', description: 'Comment le passé façonne la situation de travail actuelle' },
      { title: 'Statut de travail actuel', description: 'Situation professionnelle actuelle' },
      { title: 'Satisfaction et impact financier', description: 'Satisfaction au travail et son impact financier' },
      { title: 'Opportunités de croissance', description: 'Changements et promotions possibles' },
      { title: 'Impact global sur la vie', description: 'Comment le travail affecte la vie en général' }
    ],
    sv: [
      { title: 'Förflutets påverkan på arbete', description: 'Hur det förflutna formar den nuvarande arbetssituationen' },
      { title: 'Nuvarande arbetsstatus', description: 'Nuvarande professionell situation' },
      { title: 'Tillfredsställelse och ekonomisk påverkan', description: 'Arbetstillfredsställelse och dess ekonomiska påverkan' },
      { title: 'Tillväxtmöjligheter', description: 'Möjliga förändringar och befordringar' },
      { title: 'Övergripande livspåverkan', description: 'Hur arbetet påverkar livet i allmänhet' }
    ],
    no: [
      { title: 'Fortidens påvirkning på arbeid', description: 'Hvordan fortiden former nåværende arbeidssituasjon' },
      { title: 'Nåværende arbeidsstatus', description: 'Nåværende profesjonell situasjon' },
      { title: 'Tilfredshet og økonomisk påvirkning', description: 'Arbeidstilfredshet og dens økonomiske påvirkning' },
      { title: 'Vekstmuligheter', description: 'Mulige endringer og forfremmelser' },
      { title: 'Samlet livspåvirkning', description: 'Hvordan arbeid påvirker livet generelt' }
    ]
  },
  // Other remaining spreads - siedem_perel_izydy
  'siedem_perel_izydy': {
    pl: [
      { title: 'Tło problemu', description: 'Głębokie przyczyny' },
      { title: 'Stan obecny', description: 'Problem teraz' },
      { title: 'Zakończenie', description: 'Rozwiązanie problemu' },
      { title: 'Bliska przyszłość', description: 'Najbliższy rozwój' },
      { title: 'Wpływ otoczenia', description: 'Jak inni postrzegają sprawę' },
      { title: 'Przeszkody do pokonania', description: 'Co trzeba przezwyciężyć' },
      { title: 'Końcowy wynik', description: 'Wpływ na przyszłość' }
    ],
    en: [
      { title: 'Problem background', description: 'Deep causes' },
      { title: 'Current state', description: 'The problem now' },
      { title: 'Resolution', description: 'Solution to the problem' },
      { title: 'Near future', description: 'Immediate development' },
      { title: 'Environment influence', description: 'How others perceive the matter' },
      { title: 'Obstacles to overcome', description: 'What needs to be overcome' },
      { title: 'Final result', description: 'Impact on the future' }
    ],
    de: [
      { title: 'Problemhintergrund', description: 'Tiefe Ursachen' },
      { title: 'Aktueller Zustand', description: 'Das Problem jetzt' },
      { title: 'Lösung', description: 'Lösung des Problems' },
      { title: 'Nahe Zukunft', description: 'Unmittelbare Entwicklung' },
      { title: 'Umwelteinfluss', description: 'Wie andere die Sache sehen' },
      { title: 'Zu überwindende Hindernisse', description: 'Was überwunden werden muss' },
      { title: 'Endergebnis', description: 'Auswirkung auf die Zukunft' }
    ],
    nl: [
      { title: 'Achtergrond van het probleem', description: 'Diepe oorzaken' },
      { title: 'Huidige staat', description: 'Het probleem nu' },
      { title: 'Oplossing', description: 'Oplossing van het probleem' },
      { title: 'Nabije toekomst', description: 'Onmiddellijke ontwikkeling' },
      { title: 'Invloed van omgeving', description: 'Hoe anderen de zaak zien' },
      { title: 'Te overwinnen obstakels', description: 'Wat overwonnen moet worden' },
      { title: 'Eindresultaat', description: 'Impact op de toekomst' }
    ],
    ru: [
      { title: 'Фон проблемы', description: 'Глубокие причины' },
      { title: 'Текущее состояние', description: 'Проблема сейчас' },
      { title: 'Решение', description: 'Решение проблемы' },
      { title: 'Ближайшее будущее', description: 'Непосредственное развитие' },
      { title: 'Влияние окружения', description: 'Как другие видят дело' },
      { title: 'Препятствия для преодоления', description: 'Что нужно преодолеть' },
      { title: 'Конечный результат', description: 'Влияние на будущее' }
    ],
    uk: [
      { title: 'Фон проблеми', description: 'Глибокі причини' },
      { title: 'Поточний стан', description: 'Проблема зараз' },
      { title: 'Вирішення', description: 'Розв\'язання проблеми' },
      { title: 'Близьке майбутнє', description: 'Негайний розвиток' },
      { title: 'Вплив оточення', description: 'Як інші бачать справу' },
      { title: 'Перешкоди для подолання', description: 'Що потрібно подолати' },
      { title: 'Кінцевий результат', description: 'Вплив на майбутнє' }
    ],
    pt: [
      { title: 'Fundo do problema', description: 'Causas profundas' },
      { title: 'Estado atual', description: 'O problema agora' },
      { title: 'Resolução', description: 'Solução do problema' },
      { title: 'Futuro próximo', description: 'Desenvolvimento imediato' },
      { title: 'Influência do ambiente', description: 'Como outros veem o assunto' },
      { title: 'Obstáculos a superar', description: 'O que precisa ser superado' },
      { title: 'Resultado final', description: 'Impacto no futuro' }
    ],
    it: [
      { title: 'Background del problema', description: 'Cause profonde' },
      { title: 'Stato attuale', description: 'Il problema ora' },
      { title: 'Risoluzione', description: 'Soluzione del problema' },
      { title: 'Futuro prossimo', description: 'Sviluppo immediato' },
      { title: 'Influenza dell\'ambiente', description: 'Come gli altri vedono la questione' },
      { title: 'Ostacoli da superare', description: 'Cosa deve essere superato' },
      { title: 'Risultato finale', description: 'Impatto sul futuro' }
    ],
    es: [
      { title: 'Trasfondo del problema', description: 'Causas profundas' },
      { title: 'Estado actual', description: 'El problema ahora' },
      { title: 'Resolución', description: 'Solución del problema' },
      { title: 'Futuro cercano', description: 'Desarrollo inmediato' },
      { title: 'Influencia del entorno', description: 'Cómo otros ven el asunto' },
      { title: 'Obstáculos a superar', description: 'Qué debe superarse' },
      { title: 'Resultado final', description: 'Impacto en el futuro' }
    ],
    fr: [
      { title: 'Contexte du problème', description: 'Causes profondes' },
      { title: 'État actuel', description: 'Le problème maintenant' },
      { title: 'Résolution', description: 'Solution au problème' },
      { title: 'Avenir proche', description: 'Développement immédiat' },
      { title: 'Influence de l\'environnement', description: 'Comment les autres voient l\'affaire' },
      { title: 'Obstacles à surmonter', description: 'Ce qui doit être surmonté' },
      { title: 'Résultat final', description: 'Impact sur l\'avenir' }
    ],
    sv: [
      { title: 'Problemets bakgrund', description: 'Djupa orsaker' },
      { title: 'Nuvarande tillstånd', description: 'Problemet nu' },
      { title: 'Lösning', description: 'Lösning på problemet' },
      { title: 'Nära framtid', description: 'Omedelbar utveckling' },
      { title: 'Omgivningens inflytande', description: 'Hur andra ser på saken' },
      { title: 'Hinder att övervinna', description: 'Vad som behöver övervinnas' },
      { title: 'Slutresultat', description: 'Påverkan på framtiden' }
    ],
    no: [
      { title: 'Problemets bakgrunn', description: 'Dype årsaker' },
      { title: 'Nåværende tilstand', description: 'Problemet nå' },
      { title: 'Løsning', description: 'Løsning på problemet' },
      { title: 'Nær fremtid', description: 'Umiddelbar utvikling' },
      { title: 'Omgivelsenes innflytelse', description: 'Hvordan andre ser på saken' },
      { title: 'Hindringer å overvinne', description: 'Hva som må overvinnes' },
      { title: 'Endelig resultat', description: 'Påvirkning på fremtiden' }
    ]
  },
  // bramy_zycia (Karmic)
  'bramy_zycia': {
    pl: [
      { title: 'Wpływ przeszłości', description: 'Co kształtuje teraźniejszość' },
      { title: 'Przeniesiona karma', description: 'Wpływ na bieżące wydarzenia' },
      { title: 'Prawdziwy cel życia', description: 'Twoje przeznaczenie' },
      { title: 'Misja życiowa', description: 'Do czego jesteś powołany/a' },
      { title: 'Tworzona karma', description: 'Konsekwencje bieżących działań' },
      { title: 'Przyszłe konsekwencje', description: 'Karmiczne lekcje' },
      { title: 'Główne przeszkody', description: 'Blokady i pomoc' }
    ],
    en: [
      { title: 'Past influence', description: 'What shapes the present' },
      { title: 'Transferred karma', description: 'Impact on current events' },
      { title: 'True life purpose', description: 'Your destiny' },
      { title: 'Life mission', description: 'What you are called to do' },
      { title: 'Karma being created', description: 'Consequences of current actions' },
      { title: 'Future consequences', description: 'Karmic lessons' },
      { title: 'Main obstacles', description: 'Blockages and help' }
    ],
    de: [
      { title: 'Einfluss der Vergangenheit', description: 'Was die Gegenwart prägt' },
      { title: 'Übertragenes Karma', description: 'Auswirkung auf aktuelle Ereignisse' },
      { title: 'Wahrer Lebenszweck', description: 'Ihr Schicksal' },
      { title: 'Lebensmission', description: 'Wozu Sie berufen sind' },
      { title: 'Geschaffenes Karma', description: 'Konsequenzen aktueller Handlungen' },
      { title: 'Zukünftige Konsequenzen', description: 'Karmische Lektionen' },
      { title: 'Haupthindernisse', description: 'Blockaden und Hilfe' }
    ],
    nl: [
      { title: 'Invloed van het verleden', description: 'Wat het heden vormgeeft' },
      { title: 'Overgedragen karma', description: 'Impact op huidige gebeurtenissen' },
      { title: 'Ware levensdoel', description: 'Je bestemming' },
      { title: 'Levensmissie', description: 'Waartoe je geroepen bent' },
      { title: 'Karma dat gecreëerd wordt', description: 'Gevolgen van huidige acties' },
      { title: 'Toekomstige gevolgen', description: 'Karmische lessen' },
      { title: 'Belangrijkste obstakels', description: 'Blokkades en hulp' }
    ],
    ru: [
      { title: 'Влияние прошлого', description: 'Что формирует настоящее' },
      { title: 'Перенесённая карма', description: 'Влияние на текущие события' },
      { title: 'Истинная цель жизни', description: 'Ваша судьба' },
      { title: 'Жизненная миссия', description: 'К чему вы призваны' },
      { title: 'Создаваемая карма', description: 'Последствия текущих действий' },
      { title: 'Будущие последствия', description: 'Кармические уроки' },
      { title: 'Главные препятствия', description: 'Блокировки и помощь' }
    ],
    uk: [
      { title: 'Вплив минулого', description: 'Що формує сьогодення' },
      { title: 'Перенесена карма', description: 'Вплив на поточні події' },
      { title: 'Справжня мета життя', description: 'Ваша доля' },
      { title: 'Життєва місія', description: 'До чого ви покликані' },
      { title: 'Створювана карма', description: 'Наслідки поточних дій' },
      { title: 'Майбутні наслідки', description: 'Кармічні уроки' },
      { title: 'Головні перешкоди', description: 'Блокування та допомога' }
    ],
    pt: [
      { title: 'Influência do passado', description: 'O que molda o presente' },
      { title: 'Karma transferido', description: 'Impacto em eventos atuais' },
      { title: 'Verdadeiro propósito de vida', description: 'Seu destino' },
      { title: 'Missão de vida', description: 'Para o que você é chamado' },
      { title: 'Karma sendo criado', description: 'Consequências de ações atuais' },
      { title: 'Consequências futuras', description: 'Lições cármicas' },
      { title: 'Principais obstáculos', description: 'Bloqueios e ajuda' }
    ],
    it: [
      { title: 'Influenza del passato', description: 'Cosa modella il presente' },
      { title: 'Karma trasferito', description: 'Impatto sugli eventi attuali' },
      { title: 'Vero scopo della vita', description: 'Il tuo destino' },
      { title: 'Missione di vita', description: 'A cosa sei chiamato' },
      { title: 'Karma in creazione', description: 'Conseguenze delle azioni attuali' },
      { title: 'Conseguenze future', description: 'Lezioni karmiche' },
      { title: 'Ostacoli principali', description: 'Blocchi e aiuto' }
    ],
    es: [
      { title: 'Influencia del pasado', description: 'Qué moldea el presente' },
      { title: 'Karma transferido', description: 'Impacto en eventos actuales' },
      { title: 'Verdadero propósito de vida', description: 'Tu destino' },
      { title: 'Misión de vida', description: 'Para qué estás llamado' },
      { title: 'Karma siendo creado', description: 'Consecuencias de acciones actuales' },
      { title: 'Consecuencias futuras', description: 'Lecciones kármicas' },
      { title: 'Principales obstáculos', description: 'Bloqueos y ayuda' }
    ],
    fr: [
      { title: 'Influence du passé', description: 'Ce qui façonne le présent' },
      { title: 'Karma transféré', description: 'Impact sur les événements actuels' },
      { title: 'Vrai but de vie', description: 'Votre destinée' },
      { title: 'Mission de vie', description: 'Ce à quoi vous êtes appelé' },
      { title: 'Karma créé', description: 'Conséquences des actions actuelles' },
      { title: 'Conséquences futures', description: 'Leçons karmiques' },
      { title: 'Obstacles principaux', description: 'Blocages et aide' }
    ],
    sv: [
      { title: 'Det förflutnas påverkan', description: 'Vad som formar nuet' },
      { title: 'Överförd karma', description: 'Påverkan på aktuella händelser' },
      { title: 'Verkligt livssyfte', description: 'Din öde' },
      { title: 'Livsuppdrag', description: 'Vad du är kallad till' },
      { title: 'Karma som skapas', description: 'Konsekvenser av nuvarande handlingar' },
      { title: 'Framtida konsekvenser', description: 'Karmiska lektioner' },
      { title: 'Huvudhinder', description: 'Blockeringar och hjälp' }
    ],
    no: [
      { title: 'Fortidens påvirkning', description: 'Hva som former nåtiden' },
      { title: 'Overført karma', description: 'Påvirkning på nåværende hendelser' },
      { title: 'Sann livsformål', description: 'Din skjebne' },
      { title: 'Livsoppdrag', description: 'Hva du er kalt til' },
      { title: 'Karma som skapes', description: 'Konsekvenser av nåværende handlinger' },
      { title: 'Fremtidige konsekvenser', description: 'Karmiske leksjoner' },
      { title: 'Hovedhindringer', description: 'Blokkeringer og hjelp' }
    ]
  },
  // poprzednie_wcielenie (Karmic)
  'poprzednie_wcielenie': {
    pl: [
      { title: 'Wpływ wcieleń', description: 'Ogólny wpływ na teraźniejszość' },
      { title: 'Pierwszy motyw', description: 'Powtarzający się temat' },
      { title: 'Drugi motyw', description: 'Kolejny powtarzający się temat' },
      { title: 'Warunki ostatniej inkarnacji', description: 'Główne okoliczności' },
      { title: 'Kluczowe okoliczności', description: 'Ważne wydarzenia' },
      { title: 'Przeniesione lekcje', description: 'Wiedza z poprzedniego życia' },
      { title: 'Główne pytanie', description: 'Co wymaga uwagi teraz' }
    ],
    en: [
      { title: 'Incarnations influence', description: 'General impact on the present' },
      { title: 'First motif', description: 'Recurring theme' },
      { title: 'Second motif', description: 'Another recurring theme' },
      { title: 'Last incarnation conditions', description: 'Main circumstances' },
      { title: 'Key circumstances', description: 'Important events' },
      { title: 'Transferred lessons', description: 'Knowledge from past life' },
      { title: 'Main question', description: 'What requires attention now' }
    ],
    de: [
      { title: 'Einfluss der Inkarnationen', description: 'Allgemeiner Einfluss auf die Gegenwart' },
      { title: 'Erstes Motiv', description: 'Wiederkehrendes Thema' },
      { title: 'Zweites Motiv', description: 'Ein weiteres wiederkehrendes Thema' },
      { title: 'Bedingungen der letzten Inkarnation', description: 'Hauptumstände' },
      { title: 'Schlüsselumstände', description: 'Wichtige Ereignisse' },
      { title: 'Übertragene Lektionen', description: 'Wissen aus dem früheren Leben' },
      { title: 'Hauptfrage', description: 'Was jetzt Aufmerksamkeit erfordert' }
    ],
    nl: [
      { title: 'Invloed van incarnaties', description: 'Algemene impact op het heden' },
      { title: 'Eerste motief', description: 'Terugkerend thema' },
      { title: 'Tweede motief', description: 'Nog een terugkerend thema' },
      { title: 'Omstandigheden laatste incarnatie', description: 'Belangrijkste omstandigheden' },
      { title: 'Belangrijke omstandigheden', description: 'Belangrijke gebeurtenissen' },
      { title: 'Overgedragen lessen', description: 'Kennis uit het vorige leven' },
      { title: 'Hoofdvraag', description: 'Wat nu aandacht vereist' }
    ],
    ru: [
      { title: 'Влияние воплощений', description: 'Общее влияние на настоящее' },
      { title: 'Первый мотив', description: 'Повторяющаяся тема' },
      { title: 'Второй мотив', description: 'Ещё одна повторяющаяся тема' },
      { title: 'Условия последнего воплощения', description: 'Основные обстоятельства' },
      { title: 'Ключевые обстоятельства', description: 'Важные события' },
      { title: 'Перенесённые уроки', description: 'Знания из прошлой жизни' },
      { title: 'Главный вопрос', description: 'Что требует внимания сейчас' }
    ],
    uk: [
      { title: 'Вплив втілень', description: 'Загальний вплив на сьогодення' },
      { title: 'Перший мотив', description: 'Повторювана тема' },
      { title: 'Другий мотив', description: 'Ще одна повторювана тема' },
      { title: 'Умови останнього втілення', description: 'Основні обставини' },
      { title: 'Ключові обставини', description: 'Важливі події' },
      { title: 'Перенесені уроки', description: 'Знання з минулого життя' },
      { title: 'Головне питання', description: 'Що потребує уваги зараз' }
    ],
    pt: [
      { title: 'Influência das encarnações', description: 'Impacto geral no presente' },
      { title: 'Primeiro motivo', description: 'Tema recorrente' },
      { title: 'Segundo motivo', description: 'Outro tema recorrente' },
      { title: 'Condições da última encarnação', description: 'Circunstâncias principais' },
      { title: 'Circunstâncias-chave', description: 'Eventos importantes' },
      { title: 'Lições transferidas', description: 'Conhecimento da vida passada' },
      { title: 'Pergunta principal', description: 'O que requer atenção agora' }
    ],
    it: [
      { title: 'Influenza delle incarnazioni', description: 'Impatto generale sul presente' },
      { title: 'Primo motivo', description: 'Tema ricorrente' },
      { title: 'Secondo motivo', description: 'Un altro tema ricorrente' },
      { title: 'Condizioni dell\'ultima incarnazione', description: 'Circostanze principali' },
      { title: 'Circostanze chiave', description: 'Eventi importanti' },
      { title: 'Lezioni trasferite', description: 'Conoscenza dalla vita passata' },
      { title: 'Domanda principale', description: 'Cosa richiede attenzione ora' }
    ],
    es: [
      { title: 'Influencia de encarnaciones', description: 'Impacto general en el presente' },
      { title: 'Primer motivo', description: 'Tema recurrente' },
      { title: 'Segundo motivo', description: 'Otro tema recurrente' },
      { title: 'Condiciones de la última encarnación', description: 'Circunstancias principales' },
      { title: 'Circunstancias clave', description: 'Eventos importantes' },
      { title: 'Lecciones transferidas', description: 'Conocimiento de la vida pasada' },
      { title: 'Pregunta principal', description: 'Qué requiere atención ahora' }
    ],
    fr: [
      { title: 'Influence des incarnations', description: 'Impact général sur le présent' },
      { title: 'Premier motif', description: 'Thème récurrent' },
      { title: 'Deuxième motif', description: 'Un autre thème récurrent' },
      { title: 'Conditions de la dernière incarnation', description: 'Circonstances principales' },
      { title: 'Circonstances clés', description: 'Événements importants' },
      { title: 'Leçons transférées', description: 'Connaissances de la vie passée' },
      { title: 'Question principale', description: 'Ce qui nécessite attention maintenant' }
    ],
    sv: [
      { title: 'Inkarnationernas påverkan', description: 'Allmän påverkan på nuet' },
      { title: 'Första motivet', description: 'Återkommande tema' },
      { title: 'Andra motivet', description: 'Ett annat återkommande tema' },
      { title: 'Villkor för senaste inkarnationen', description: 'Huvudsakliga omständigheter' },
      { title: 'Nyckelomständigheter', description: 'Viktiga händelser' },
      { title: 'Överförda lektioner', description: 'Kunskap från tidigare liv' },
      { title: 'Huvudfråga', description: 'Vad som kräver uppmärksamhet nu' }
    ],
    no: [
      { title: 'Inkarnasjonenes påvirkning', description: 'Generell påvirkning på nåtiden' },
      { title: 'Første motiv', description: 'Tilbakevendende tema' },
      { title: 'Andre motiv', description: 'Et annet tilbakevendende tema' },
      { title: 'Vilkår for siste inkarnasjon', description: 'Hovedomstendigheter' },
      { title: 'Nøkkelomstendigheter', description: 'Viktige hendelser' },
      { title: 'Overførte leksjoner', description: 'Kunnskap fra tidligere liv' },
      { title: 'Hovedspørsmål', description: 'Hva som krever oppmerksomhet nå' }
    ]
  },
  // przyszlosc (Osobowosc)
  'przyszlosc': {
    pl: [
      { title: 'Wpływ przeszłości', description: 'Co kształtuje przyszłość' },
      { title: 'Niedawne wydarzenia', description: 'Co właśnie się wydarzyło' },
      { title: 'Obecny stan', description: 'Gdzie jesteś teraz' },
      { title: 'Przyszłe perspektywy', description: 'Co nadchodzi' },
      { title: 'Długoterminowa przyszłość', description: 'Daleka przyszłość' }
    ],
    en: [
      { title: 'Past influence', description: 'What shapes the future' },
      { title: 'Recent events', description: 'What just happened' },
      { title: 'Current state', description: 'Where you are now' },
      { title: 'Future prospects', description: 'What is coming' },
      { title: 'Long-term future', description: 'Distant future' }
    ],
    de: [
      { title: 'Einfluss der Vergangenheit', description: 'Was die Zukunft prägt' },
      { title: 'Jüngste Ereignisse', description: 'Was gerade passiert ist' },
      { title: 'Aktueller Zustand', description: 'Wo Sie jetzt sind' },
      { title: 'Zukunftsaussichten', description: 'Was kommt' },
      { title: 'Langfristige Zukunft', description: 'Ferne Zukunft' }
    ],
    nl: [
      { title: 'Invloed van het verleden', description: 'Wat de toekomst vormgeeft' },
      { title: 'Recente gebeurtenissen', description: 'Wat er net is gebeurd' },
      { title: 'Huidige staat', description: 'Waar je nu bent' },
      { title: 'Toekomstperspectieven', description: 'Wat er komt' },
      { title: 'Langetermijn toekomst', description: 'Verre toekomst' }
    ],
    ru: [
      { title: 'Влияние прошлого', description: 'Что формирует будущее' },
      { title: 'Недавние события', description: 'Что только что произошло' },
      { title: 'Текущее состояние', description: 'Где вы сейчас' },
      { title: 'Будущие перспективы', description: 'Что грядёт' },
      { title: 'Долгосрочное будущее', description: 'Далёкое будущее' }
    ],
    uk: [
      { title: 'Вплив минулого', description: 'Що формує майбутнє' },
      { title: 'Недавні події', description: 'Що щойно сталося' },
      { title: 'Поточний стан', description: 'Де ви зараз' },
      { title: 'Майбутні перспективи', description: 'Що наближається' },
      { title: 'Довгострокове майбутнє', description: 'Далеке майбутнє' }
    ],
    pt: [
      { title: 'Influência do passado', description: 'O que molda o futuro' },
      { title: 'Eventos recentes', description: 'O que acabou de acontecer' },
      { title: 'Estado atual', description: 'Onde você está agora' },
      { title: 'Perspectivas futuras', description: 'O que está vindo' },
      { title: 'Futuro de longo prazo', description: 'Futuro distante' }
    ],
    it: [
      { title: 'Influenza del passato', description: 'Cosa modella il futuro' },
      { title: 'Eventi recenti', description: 'Cosa è appena successo' },
      { title: 'Stato attuale', description: 'Dove sei ora' },
      { title: 'Prospettive future', description: 'Cosa sta arrivando' },
      { title: 'Futuro a lungo termine', description: 'Futuro lontano' }
    ],
    es: [
      { title: 'Influencia del pasado', description: 'Qué moldea el futuro' },
      { title: 'Eventos recientes', description: 'Qué acaba de pasar' },
      { title: 'Estado actual', description: 'Dónde estás ahora' },
      { title: 'Perspectivas futuras', description: 'Qué viene' },
      { title: 'Futuro a largo plazo', description: 'Futuro lejano' }
    ],
    fr: [
      { title: 'Influence du passé', description: 'Ce qui façonne l\'avenir' },
      { title: 'Événements récents', description: 'Ce qui vient de se passer' },
      { title: 'État actuel', description: 'Où vous êtes maintenant' },
      { title: 'Perspectives futures', description: 'Ce qui arrive' },
      { title: 'Avenir à long terme', description: 'Futur lointain' }
    ],
    sv: [
      { title: 'Det förflutnas påverkan', description: 'Vad som formar framtiden' },
      { title: 'Senaste händelser', description: 'Vad som just hände' },
      { title: 'Nuvarande tillstånd', description: 'Var du är nu' },
      { title: 'Framtidsutsikter', description: 'Vad som kommer' },
      { title: 'Långsiktig framtid', description: 'Avlägsen framtid' }
    ],
    no: [
      { title: 'Fortidens påvirkning', description: 'Hva som former fremtiden' },
      { title: 'Nylige hendelser', description: 'Hva som nettopp skjedde' },
      { title: 'Nåværende tilstand', description: 'Hvor du er nå' },
      { title: 'Fremtidsutsikter', description: 'Hva som kommer' },
      { title: 'Langsiktig fremtid', description: 'Fjern fremtid' }
    ]
  },
  // rozwoj_intelektualny (Edukacja)
  'rozwoj_intelektualny': {
    pl: [
      { title: 'Nauki humanistyczne', description: 'Umiejętności w humanistyce' },
      { title: 'Nauki ścisłe', description: 'Potencjał w naukach ścisłych' },
      { title: 'Nauki przyrodnicze', description: 'Możliwości w przyrodzie' },
      { title: 'Zdolności intelektualne', description: 'Przegląd umiejętności' },
      { title: 'Podejście do nauki', description: 'Najlepszy styl uczenia się' },
      { title: 'Wyniki nauczania', description: 'Przewidywane korzyści' }
    ],
    en: [
      { title: 'Humanities', description: 'Skills in humanities' },
      { title: 'Exact sciences', description: 'Potential in exact sciences' },
      { title: 'Natural sciences', description: 'Possibilities in nature' },
      { title: 'Intellectual abilities', description: 'Skills overview' },
      { title: 'Learning approach', description: 'Best learning style' },
      { title: 'Learning outcomes', description: 'Expected benefits' }
    ],
    de: [
      { title: 'Geisteswissenschaften', description: 'Fähigkeiten in Geisteswissenschaften' },
      { title: 'Exakte Wissenschaften', description: 'Potenzial in exakten Wissenschaften' },
      { title: 'Naturwissenschaften', description: 'Möglichkeiten in der Natur' },
      { title: 'Intellektuelle Fähigkeiten', description: 'Fähigkeiten-Überblick' },
      { title: 'Lernansatz', description: 'Bester Lernstil' },
      { title: 'Lernergebnisse', description: 'Erwartete Vorteile' }
    ],
    nl: [
      { title: 'Humaniora', description: 'Vaardigheden in geesteswetenschappen' },
      { title: 'Exacte wetenschappen', description: 'Potentieel in exacte wetenschappen' },
      { title: 'Natuurwetenschappen', description: 'Mogelijkheden in de natuur' },
      { title: 'Intellectuele vaardigheden', description: 'Vaardigheden overzicht' },
      { title: 'Leerbenadering', description: 'Beste leerstijl' },
      { title: 'Leerresultaten', description: 'Verwachte voordelen' }
    ],
    ru: [
      { title: 'Гуманитарные науки', description: 'Навыки в гуманитарных науках' },
      { title: 'Точные науки', description: 'Потенциал в точных науках' },
      { title: 'Естественные науки', description: 'Возможности в естествознании' },
      { title: 'Интеллектуальные способности', description: 'Обзор навыков' },
      { title: 'Подход к обучению', description: 'Лучший стиль обучения' },
      { title: 'Результаты обучения', description: 'Ожидаемые преимущества' }
    ],
    uk: [
      { title: 'Гуманітарні науки', description: 'Навички в гуманітарних науках' },
      { title: 'Точні науки', description: 'Потенціал у точних науках' },
      { title: 'Природничі науки', description: 'Можливості в природознавстві' },
      { title: 'Інтелектуальні здібності', description: 'Огляд навичок' },
      { title: 'Підхід до навчання', description: 'Найкращий стиль навчання' },
      { title: 'Результати навчання', description: 'Очікувані переваги' }
    ],
    pt: [
      { title: 'Humanidades', description: 'Habilidades em humanidades' },
      { title: 'Ciências exatas', description: 'Potencial em ciências exatas' },
      { title: 'Ciências naturais', description: 'Possibilidades em natureza' },
      { title: 'Habilidades intelectuais', description: 'Visão geral de habilidades' },
      { title: 'Abordagem de aprendizado', description: 'Melhor estilo de aprendizado' },
      { title: 'Resultados de aprendizado', description: 'Benefícios esperados' }
    ],
    it: [
      { title: 'Scienze umane', description: 'Abilità nelle scienze umane' },
      { title: 'Scienze esatte', description: 'Potenziale nelle scienze esatte' },
      { title: 'Scienze naturali', description: 'Possibilità nella natura' },
      { title: 'Abilità intellettuali', description: 'Panoramica delle abilità' },
      { title: 'Approccio all\'apprendimento', description: 'Miglior stile di apprendimento' },
      { title: 'Risultati dell\'apprendimento', description: 'Benefici attesi' }
    ],
    es: [
      { title: 'Humanidades', description: 'Habilidades en humanidades' },
      { title: 'Ciencias exactas', description: 'Potencial en ciencias exactas' },
      { title: 'Ciencias naturales', description: 'Posibilidades en naturaleza' },
      { title: 'Habilidades intelectuales', description: 'Visión general de habilidades' },
      { title: 'Enfoque de aprendizaje', description: 'Mejor estilo de aprendizaje' },
      { title: 'Resultados de aprendizaje', description: 'Beneficios esperados' }
    ],
    fr: [
      { title: 'Sciences humaines', description: 'Compétences en sciences humaines' },
      { title: 'Sciences exactes', description: 'Potentiel en sciences exactes' },
      { title: 'Sciences naturelles', description: 'Possibilités dans la nature' },
      { title: 'Capacités intellectuelles', description: 'Aperçu des compétences' },
      { title: 'Approche d\'apprentissage', description: 'Meilleur style d\'apprentissage' },
      { title: 'Résultats d\'apprentissage', description: 'Bénéfices attendus' }
    ],
    sv: [
      { title: 'Humaniora', description: 'Färdigheter inom humaniora' },
      { title: 'Exakta vetenskaper', description: 'Potential inom exakta vetenskaper' },
      { title: 'Naturvetenskaper', description: 'Möjligheter inom natur' },
      { title: 'Intellektuella förmågor', description: 'Översikt av färdigheter' },
      { title: 'Inlärningsmetod', description: 'Bästa inlärningsstil' },
      { title: 'Inlärningsresultat', description: 'Förväntade fördelar' }
    ],
    no: [
      { title: 'Humaniora', description: 'Ferdigheter i humaniora' },
      { title: 'Eksakte vitenskaper', description: 'Potensial i eksakte vitenskaper' },
      { title: 'Naturvitenskaper', description: 'Muligheter i naturen' },
      { title: 'Intellektuelle evner', description: 'Oversikt over ferdigheter' },
      { title: 'Læringstilnærming', description: 'Beste læringsstil' },
      { title: 'Læringsresultater', description: 'Forventede fordeler' }
    ]
  },
  // MIŁOŚĆ - czy_on_podejmie
  'czy_on_podejmie': {
    pl: [
      { title: 'Jego uczucia teraz', description: 'Co on obecnie do Ciebie czuje' },
      { title: 'Co go blokuje', description: 'Przeszkody w podjęciu działania' },
      { title: 'Co go skłoni', description: 'Co mogłoby go zmotywować' },
      { title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ],
    en: [
      { title: 'His feelings now', description: 'What he currently feels for you' },
      { title: 'What blocks him', description: 'Obstacles to taking action' },
      { title: 'What will motivate him', description: 'What could motivate him' },
      { title: 'Tarot advice', description: 'Guidance from the cards' }
    ],
    de: [
      { title: 'Seine Gefühle jetzt', description: 'Was er derzeit für dich empfindet' },
      { title: 'Was ihn blockiert', description: 'Hindernisse für Handlungen' },
      { title: 'Was ihn motivieren wird', description: 'Was ihn motivieren könnte' },
      { title: 'Tarot-Rat', description: 'Hinweis von den Karten' }
    ],
    nl: [
      { title: 'Zijn gevoelens nu', description: 'Wat hij momenteel voor je voelt' },
      { title: 'Wat hem blokkeert', description: 'Obstakels voor actie' },
      { title: 'Wat hem zal motiveren', description: 'Wat hem zou kunnen motiveren' },
      { title: 'Tarot-advies', description: 'Begeleiding van de kaarten' }
    ],
    ru: [
      { title: 'Его чувства сейчас', description: 'Что он сейчас к тебе чувствует' },
      { title: 'Что его блокирует', description: 'Препятствия для действия' },
      { title: 'Что его побудит', description: 'Что могло бы его мотивировать' },
      { title: 'Совет Таро', description: 'Подсказка от карт' }
    ],
    uk: [
      { title: 'Його почуття зараз', description: 'Що він зараз до тебе відчуває' },
      { title: 'Що його блокує', description: 'Перешкоди для дії' },
      { title: 'Що його спонукає', description: 'Що могло б його мотивувати' },
      { title: 'Порада Таро', description: 'Підказка від карт' }
    ],
    pt: [
      { title: 'Os sentimentos dele agora', description: 'O que ele sente por você atualmente' },
      { title: 'O que o bloqueia', description: 'Obstáculos para agir' },
      { title: 'O que o motivará', description: 'O que poderia motivá-lo' },
      { title: 'Conselho do Tarot', description: 'Orientação das cartas' }
    ],
    it: [
      { title: 'I suoi sentimenti ora', description: 'Cosa prova per te attualmente' },
      { title: 'Cosa lo blocca', description: 'Ostacoli all\'azione' },
      { title: 'Cosa lo motiverà', description: 'Cosa potrebbe motivarlo' },
      { title: 'Consiglio dei Tarocchi', description: 'Guida dalle carte' }
    ],
    es: [
      { title: 'Sus sentimientos ahora', description: 'Qué siente por ti actualmente' },
      { title: 'Qué lo bloquea', description: 'Obstáculos para actuar' },
      { title: 'Qué lo motivará', description: 'Qué podría motivarlo' },
      { title: 'Consejo del Tarot', description: 'Orientación de las cartas' }
    ],
    fr: [
      { title: 'Ses sentiments maintenant', description: 'Ce qu\'il ressent pour toi actuellement' },
      { title: 'Ce qui le bloque', description: 'Obstacles à l\'action' },
      { title: 'Ce qui le motivera', description: 'Ce qui pourrait le motiver' },
      { title: 'Conseil du Tarot', description: 'Guidance des cartes' }
    ],
    sv: [
      { title: 'Hans känslor nu', description: 'Vad han känner för dig just nu' },
      { title: 'Vad som blockerar honom', description: 'Hinder för handling' },
      { title: 'Vad som kommer motivera honom', description: 'Vad som kunde motivera honom' },
      { title: 'Tarot-råd', description: 'Vägledning från korten' }
    ],
    no: [
      { title: 'Hans følelser nå', description: 'Hva han føler for deg nå' },
      { title: 'Hva som blokkerer ham', description: 'Hindringer for handling' },
      { title: 'Hva som vil motivere ham', description: 'Hva som kunne motivere ham' },
      { title: 'Tarot-råd', description: 'Veiledning fra kortene' }
    ]
  },
  // MIŁOŚĆ - podejscie_do_ciebie
  'podejscie_do_ciebie': {
    pl: [
      { title: 'Opinia o Tobie', description: 'Co myśli o Tobie' },
      { title: 'Uczucia', description: 'Co czuje do Ciebie' },
      { title: 'Demonstrowane podejście', description: 'Jak się zachowuje' },
      { title: 'Prawdziwe podejście', description: 'Jakie jest naprawdę' },
      { title: 'Cele', description: 'Jakie ma zamiary' },
      { title: 'Przyszłe zachowanie', description: 'Jak będzie się zachowywać' },
      { title: 'Perspektywy', description: 'Przyszłość tej relacji' }
    ],
    en: [
      { title: 'Opinion about you', description: 'What they think about you' },
      { title: 'Feelings', description: 'What they feel for you' },
      { title: 'Demonstrated approach', description: 'How they behave' },
      { title: 'True approach', description: 'What it really is' },
      { title: 'Goals', description: 'What are their intentions' },
      { title: 'Future behavior', description: 'How they will behave' },
      { title: 'Prospects', description: 'Future of this relationship' }
    ],
    de: [
      { title: 'Meinung über dich', description: 'Was sie über dich denken' },
      { title: 'Gefühle', description: 'Was sie für dich empfinden' },
      { title: 'Gezeigtes Verhalten', description: 'Wie sie sich verhalten' },
      { title: 'Wahre Haltung', description: 'Was es wirklich ist' },
      { title: 'Ziele', description: 'Was sind ihre Absichten' },
      { title: 'Zukünftiges Verhalten', description: 'Wie sie sich verhalten werden' },
      { title: 'Perspektiven', description: 'Zukunft dieser Beziehung' }
    ],
    nl: [
      { title: 'Mening over jou', description: 'Wat ze van je denken' },
      { title: 'Gevoelens', description: 'Wat ze voor je voelen' },
      { title: 'Getoond gedrag', description: 'Hoe ze zich gedragen' },
      { title: 'Ware benadering', description: 'Wat het echt is' },
      { title: 'Doelen', description: 'Wat zijn hun intenties' },
      { title: 'Toekomstig gedrag', description: 'Hoe ze zich zullen gedragen' },
      { title: 'Vooruitzichten', description: 'Toekomst van deze relatie' }
    ],
    ru: [
      { title: 'Мнение о тебе', description: 'Что думает о тебе' },
      { title: 'Чувства', description: 'Что чувствует к тебе' },
      { title: 'Демонстрируемое отношение', description: 'Как себя ведёт' },
      { title: 'Истинное отношение', description: 'Каково оно на самом деле' },
      { title: 'Цели', description: 'Каковы намерения' },
      { title: 'Будущее поведение', description: 'Как будет себя вести' },
      { title: 'Перспективы', description: 'Будущее этих отношений' }
    ],
    uk: [
      { title: 'Думка про тебе', description: 'Що думає про тебе' },
      { title: 'Почуття', description: 'Що відчуває до тебе' },
      { title: 'Демонстроване ставлення', description: 'Як поводиться' },
      { title: 'Справжнє ставлення', description: 'Яке воно насправді' },
      { title: 'Цілі', description: 'Які наміри' },
      { title: 'Майбутня поведінка', description: 'Як буде поводитися' },
      { title: 'Перспективи', description: 'Майбутнє цих стосунків' }
    ],
    pt: [
      { title: 'Opinião sobre você', description: 'O que pensam de você' },
      { title: 'Sentimentos', description: 'O que sentem por você' },
      { title: 'Abordagem demonstrada', description: 'Como se comportam' },
      { title: 'Abordagem verdadeira', description: 'O que realmente é' },
      { title: 'Objetivos', description: 'Quais são suas intenções' },
      { title: 'Comportamento futuro', description: 'Como vão se comportar' },
      { title: 'Perspectivas', description: 'Futuro deste relacionamento' }
    ],
    it: [
      { title: 'Opinione su di te', description: 'Cosa pensano di te' },
      { title: 'Sentimenti', description: 'Cosa provano per te' },
      { title: 'Approccio dimostrato', description: 'Come si comportano' },
      { title: 'Vero approccio', description: 'Qual è la realtà' },
      { title: 'Obiettivi', description: 'Quali sono le loro intenzioni' },
      { title: 'Comportamento futuro', description: 'Come si comporteranno' },
      { title: 'Prospettive', description: 'Futuro di questa relazione' }
    ],
    es: [
      { title: 'Opinión sobre ti', description: 'Qué piensan de ti' },
      { title: 'Sentimientos', description: 'Qué sienten por ti' },
      { title: 'Enfoque demostrado', description: 'Cómo se comportan' },
      { title: 'Enfoque verdadero', description: 'Cuál es la realidad' },
      { title: 'Objetivos', description: 'Cuáles son sus intenciones' },
      { title: 'Comportamiento futuro', description: 'Cómo se comportarán' },
      { title: 'Perspectivas', description: 'Futuro de esta relación' }
    ],
    fr: [
      { title: 'Opinion sur toi', description: 'Ce qu\'ils pensent de toi' },
      { title: 'Sentiments', description: 'Ce qu\'ils ressentent pour toi' },
      { title: 'Approche démontrée', description: 'Comment ils se comportent' },
      { title: 'Vraie approche', description: 'Quelle est la réalité' },
      { title: 'Objectifs', description: 'Quelles sont leurs intentions' },
      { title: 'Comportement futur', description: 'Comment ils se comporteront' },
      { title: 'Perspectives', description: 'Avenir de cette relation' }
    ],
    sv: [
      { title: 'Åsikt om dig', description: 'Vad de tycker om dig' },
      { title: 'Känslor', description: 'Vad de känner för dig' },
      { title: 'Visat beteende', description: 'Hur de beter sig' },
      { title: 'Sann approach', description: 'Vad det verkligen är' },
      { title: 'Mål', description: 'Vilka är deras avsikter' },
      { title: 'Framtida beteende', description: 'Hur de kommer att bete sig' },
      { title: 'Utsikter', description: 'Framtiden för detta förhållande' }
    ],
    no: [
      { title: 'Mening om deg', description: 'Hva de tenker om deg' },
      { title: 'Følelser', description: 'Hva de føler for deg' },
      { title: 'Vist tilnærming', description: 'Hvordan de oppfører seg' },
      { title: 'Sann tilnærming', description: 'Hva det virkelig er' },
      { title: 'Mål', description: 'Hva er deres intensjoner' },
      { title: 'Fremtidig oppførsel', description: 'Hvordan de vil oppføre seg' },
      { title: 'Utsikter', description: 'Fremtiden til dette forholdet' }
    ]
  },
  // MIŁOŚĆ - wyjscie_samotnosc
  'wyjscie_samotnosc': {
    pl: [
      { title: 'Przyczyny samotności', description: 'Dlaczego jesteś sam/sama' },
      { title: 'Gotowość do związku', description: 'Czy jesteś gotowy/a' },
      { title: 'Odpowiedni partner', description: 'Jaki partner będzie odpowiedni' },
      { title: 'Co pomoże w spotkaniu', description: 'Jak spotkać odpowiednią osobę' },
      { title: 'Przeszkody', description: 'Co może stanąć na drodze' }
    ],
    en: [
      { title: 'Causes of loneliness', description: 'Why you are alone' },
      { title: 'Readiness for relationship', description: 'Whether you are ready' },
      { title: 'Suitable partner', description: 'What partner will be suitable' },
      { title: 'What will help meet someone', description: 'How to meet the right person' },
      { title: 'Obstacles', description: 'What may stand in the way' }
    ],
    de: [
      { title: 'Ursachen der Einsamkeit', description: 'Warum du allein bist' },
      { title: 'Bereitschaft für Beziehung', description: 'Ob du bereit bist' },
      { title: 'Geeigneter Partner', description: 'Welcher Partner geeignet ist' },
      { title: 'Was hilft jemanden zu treffen', description: 'Wie man die richtige Person trifft' },
      { title: 'Hindernisse', description: 'Was im Weg stehen könnte' }
    ],
    nl: [
      { title: 'Oorzaken van eenzaamheid', description: 'Waarom je alleen bent' },
      { title: 'Gereedheid voor relatie', description: 'Of je klaar bent' },
      { title: 'Geschikte partner', description: 'Welke partner geschikt is' },
      { title: 'Wat helpt bij ontmoeten', description: 'Hoe de juiste persoon te ontmoeten' },
      { title: 'Obstakels', description: 'Wat in de weg kan staan' }
    ],
    ru: [
      { title: 'Причины одиночества', description: 'Почему ты одинок/а' },
      { title: 'Готовность к отношениям', description: 'Готов/а ли ты' },
      { title: 'Подходящий партнёр', description: 'Какой партнёр подойдёт' },
      { title: 'Что поможет встретить', description: 'Как встретить нужного человека' },
      { title: 'Препятствия', description: 'Что может помешать' }
    ],
    uk: [
      { title: 'Причини самотності', description: 'Чому ти сам/сама' },
      { title: 'Готовність до стосунків', description: 'Чи готовий/а ти' },
      { title: 'Відповідний партнер', description: 'Який партнер підійде' },
      { title: 'Що допоможе зустріти', description: 'Як зустріти потрібну людину' },
      { title: 'Перешкоди', description: 'Що може стати на заваді' }
    ],
    pt: [
      { title: 'Causas da solidão', description: 'Por que você está sozinho/a' },
      { title: 'Prontidão para relacionamento', description: 'Se você está pronto/a' },
      { title: 'Parceiro adequado', description: 'Qual parceiro será adequado' },
      { title: 'O que ajudará a conhecer', description: 'Como conhecer a pessoa certa' },
      { title: 'Obstáculos', description: 'O que pode atrapalhar' }
    ],
    it: [
      { title: 'Cause della solitudine', description: 'Perché sei solo/a' },
      { title: 'Prontezza per una relazione', description: 'Se sei pronto/a' },
      { title: 'Partner adatto', description: 'Quale partner sarà adatto' },
      { title: 'Cosa aiuterà a incontrare', description: 'Come incontrare la persona giusta' },
      { title: 'Ostacoli', description: 'Cosa potrebbe ostacolare' }
    ],
    es: [
      { title: 'Causas de la soledad', description: 'Por qué estás solo/a' },
      { title: 'Preparación para relación', description: 'Si estás listo/a' },
      { title: 'Pareja adecuada', description: 'Qué pareja será adecuada' },
      { title: 'Qué ayudará a conocer', description: 'Cómo conocer a la persona correcta' },
      { title: 'Obstáculos', description: 'Qué puede interponerse' }
    ],
    fr: [
      { title: 'Causes de la solitude', description: 'Pourquoi tu es seul/e' },
      { title: 'Préparation pour une relation', description: 'Si tu es prêt/e' },
      { title: 'Partenaire convenable', description: 'Quel partenaire conviendra' },
      { title: 'Ce qui aidera à rencontrer', description: 'Comment rencontrer la bonne personne' },
      { title: 'Obstacles', description: 'Ce qui peut se mettre en travers' }
    ],
    sv: [
      { title: 'Orsaker till ensamhet', description: 'Varför du är ensam' },
      { title: 'Beredskap för relation', description: 'Om du är redo' },
      { title: 'Lämplig partner', description: 'Vilken partner som passar' },
      { title: 'Vad som hjälper att träffa', description: 'Hur man träffar rätt person' },
      { title: 'Hinder', description: 'Vad som kan stå i vägen' }
    ],
    no: [
      { title: 'Årsaker til ensomhet', description: 'Hvorfor du er alene' },
      { title: 'Beredskap for forhold', description: 'Om du er klar' },
      { title: 'Passende partner', description: 'Hvilken partner som passer' },
      { title: 'Hva som hjelper å møte', description: 'Hvordan møte riktig person' },
      { title: 'Hindringer', description: 'Hva som kan stå i veien' }
    ]
  },
  // MIŁOŚĆ - obecny_zwiazek
  'obecny_zwiazek': {
    pl: [
      { title: 'Wizja siebie', description: 'Jak widzisz siebie w związku' },
      { title: 'Wizja partnera', description: 'Jak widzisz partnera' },
      { title: 'Co połączyło', description: 'Co was do siebie przyciągnęło' },
      { title: 'Co teraz trzyma', description: 'Co utrzymuje wasz związek' },
      { title: 'Przyszłość', description: 'Dokąd zmierza związek' }
    ],
    en: [
      { title: 'Vision of yourself', description: 'How you see yourself in the relationship' },
      { title: 'Vision of partner', description: 'How you see your partner' },
      { title: 'What connected you', description: 'What attracted you to each other' },
      { title: 'What holds now', description: 'What maintains your relationship' },
      { title: 'Future', description: 'Where the relationship is heading' }
    ],
    de: [
      { title: 'Selbstbild', description: 'Wie du dich in der Beziehung siehst' },
      { title: 'Partnerbild', description: 'Wie du deinen Partner siehst' },
      { title: 'Was euch verband', description: 'Was euch zueinander zog' },
      { title: 'Was jetzt hält', description: 'Was eure Beziehung aufrechterhält' },
      { title: 'Zukunft', description: 'Wohin die Beziehung geht' }
    ],
    nl: [
      { title: 'Zelfbeeld', description: 'Hoe je jezelf ziet in de relatie' },
      { title: 'Beeld van partner', description: 'Hoe je je partner ziet' },
      { title: 'Wat jullie verbond', description: 'Wat jullie naar elkaar trok' },
      { title: 'Wat nu houdt', description: 'Wat jullie relatie in stand houdt' },
      { title: 'Toekomst', description: 'Waar de relatie naartoe gaat' }
    ],
    ru: [
      { title: 'Видение себя', description: 'Как ты видишь себя в отношениях' },
      { title: 'Видение партнёра', description: 'Как ты видишь партнёра' },
      { title: 'Что связало', description: 'Что вас притянуло друг к другу' },
      { title: 'Что сейчас держит', description: 'Что поддерживает ваши отношения' },
      { title: 'Будущее', description: 'Куда идут отношения' }
    ],
    uk: [
      { title: 'Бачення себе', description: 'Як ти бачиш себе у стосунках' },
      { title: 'Бачення партнера', description: 'Як ти бачиш партнера' },
      { title: 'Що з\'єднало', description: 'Що вас притягнуло одне до одного' },
      { title: 'Що тепер тримає', description: 'Що підтримує ваші стосунки' },
      { title: 'Майбутнє', description: 'Куди йдуть стосунки' }
    ],
    pt: [
      { title: 'Visão de si mesmo', description: 'Como você se vê no relacionamento' },
      { title: 'Visão do parceiro', description: 'Como você vê seu parceiro' },
      { title: 'O que conectou', description: 'O que os atraiu um ao outro' },
      { title: 'O que mantém agora', description: 'O que mantém o relacionamento' },
      { title: 'Futuro', description: 'Para onde o relacionamento está indo' }
    ],
    it: [
      { title: 'Visione di te stesso', description: 'Come ti vedi nella relazione' },
      { title: 'Visione del partner', description: 'Come vedi il tuo partner' },
      { title: 'Cosa vi ha unito', description: 'Cosa vi ha attratto l\'uno verso l\'altro' },
      { title: 'Cosa tiene ora', description: 'Cosa mantiene la vostra relazione' },
      { title: 'Futuro', description: 'Dove sta andando la relazione' }
    ],
    es: [
      { title: 'Visión de ti mismo', description: 'Cómo te ves en la relación' },
      { title: 'Visión del compañero', description: 'Cómo ves a tu pareja' },
      { title: 'Qué los conectó', description: 'Qué los atrajo el uno al otro' },
      { title: 'Qué mantiene ahora', description: 'Qué mantiene la relación' },
      { title: 'Futuro', description: 'Hacia dónde va la relación' }
    ],
    fr: [
      { title: 'Vision de toi-même', description: 'Comment tu te vois dans la relation' },
      { title: 'Vision du partenaire', description: 'Comment tu vois ton partenaire' },
      { title: 'Ce qui vous a connecté', description: 'Ce qui vous a attiré l\'un vers l\'autre' },
      { title: 'Ce qui tient maintenant', description: 'Ce qui maintient votre relation' },
      { title: 'Avenir', description: 'Où va la relation' }
    ],
    sv: [
      { title: 'Vision av dig själv', description: 'Hur du ser dig själv i förhållandet' },
      { title: 'Vision av partnern', description: 'Hur du ser din partner' },
      { title: 'Vad som förband er', description: 'Vad som drog er till varandra' },
      { title: 'Vad som håller nu', description: 'Vad som upprätthåller ert förhållande' },
      { title: 'Framtid', description: 'Vart förhållandet är på väg' }
    ],
    no: [
      { title: 'Visjon av deg selv', description: 'Hvordan du ser deg selv i forholdet' },
      { title: 'Visjon av partneren', description: 'Hvordan du ser partneren din' },
      { title: 'Hva som forbandt dere', description: 'Hva som trakk dere til hverandre' },
      { title: 'Hva som holder nå', description: 'Hva som opprettholder forholdet' },
      { title: 'Fremtid', description: 'Hvor forholdet er på vei' }
    ]
  },
  // MIŁOŚĆ - czy_on_kocha
  'czy_on_kocha': {
    pl: [
      { title: 'Jego uczucia', description: 'Co naprawdę do Ciebie czuje' },
      { title: 'Co ukrywa', description: 'Jakie ma sekrety' },
      { title: 'Intencje', description: 'Jakie ma zamiary' },
      { title: 'Blokady relacji', description: 'Co blokuje waszą relację' },
      { title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ],
    en: [
      { title: 'His feelings', description: 'What he really feels for you' },
      { title: 'What he hides', description: 'What secrets he has' },
      { title: 'Intentions', description: 'What are his intentions' },
      { title: 'Relationship blocks', description: 'What blocks your relationship' },
      { title: 'Tarot advice', description: 'Guidance from the cards' }
    ],
    de: [
      { title: 'Seine Gefühle', description: 'Was er wirklich für dich empfindet' },
      { title: 'Was er verbirgt', description: 'Welche Geheimnisse er hat' },
      { title: 'Absichten', description: 'Was sind seine Absichten' },
      { title: 'Beziehungsblockaden', description: 'Was eure Beziehung blockiert' },
      { title: 'Tarot-Rat', description: 'Hinweis von den Karten' }
    ],
    nl: [
      { title: 'Zijn gevoelens', description: 'Wat hij echt voor je voelt' },
      { title: 'Wat hij verbergt', description: 'Welke geheimen hij heeft' },
      { title: 'Intenties', description: 'Wat zijn intenties zijn' },
      { title: 'Relatieblokkades', description: 'Wat jullie relatie blokkeert' },
      { title: 'Tarot-advies', description: 'Begeleiding van de kaarten' }
    ],
    ru: [
      { title: 'Его чувства', description: 'Что он на самом деле к тебе чувствует' },
      { title: 'Что он скрывает', description: 'Какие у него секреты' },
      { title: 'Намерения', description: 'Каковы его намерения' },
      { title: 'Блоки в отношениях', description: 'Что блокирует ваши отношения' },
      { title: 'Совет Таро', description: 'Подсказка от карт' }
    ],
    uk: [
      { title: 'Його почуття', description: 'Що він насправді до тебе відчуває' },
      { title: 'Що він приховує', description: 'Які в нього секрети' },
      { title: 'Наміри', description: 'Які його наміри' },
      { title: 'Блоки у стосунках', description: 'Що блокує ваші стосунки' },
      { title: 'Порада Таро', description: 'Підказка від карт' }
    ],
    pt: [
      { title: 'Os sentimentos dele', description: 'O que ele realmente sente por você' },
      { title: 'O que ele esconde', description: 'Quais segredos ele tem' },
      { title: 'Intenções', description: 'Quais são suas intenções' },
      { title: 'Bloqueios no relacionamento', description: 'O que bloqueia seu relacionamento' },
      { title: 'Conselho do Tarot', description: 'Orientação das cartas' }
    ],
    it: [
      { title: 'I suoi sentimenti', description: 'Cosa prova veramente per te' },
      { title: 'Cosa nasconde', description: 'Quali segreti ha' },
      { title: 'Intenzioni', description: 'Quali sono le sue intenzioni' },
      { title: 'Blocchi nella relazione', description: 'Cosa blocca la vostra relazione' },
      { title: 'Consiglio dei Tarocchi', description: 'Guida dalle carte' }
    ],
    es: [
      { title: 'Sus sentimientos', description: 'Qué siente realmente por ti' },
      { title: 'Qué oculta', description: 'Qué secretos tiene' },
      { title: 'Intenciones', description: 'Cuáles son sus intenciones' },
      { title: 'Bloqueos en la relación', description: 'Qué bloquea su relación' },
      { title: 'Consejo del Tarot', description: 'Orientación de las cartas' }
    ],
    fr: [
      { title: 'Ses sentiments', description: 'Ce qu\'il ressent vraiment pour toi' },
      { title: 'Ce qu\'il cache', description: 'Quels secrets il a' },
      { title: 'Intentions', description: 'Quelles sont ses intentions' },
      { title: 'Blocages dans la relation', description: 'Ce qui bloque votre relation' },
      { title: 'Conseil du Tarot', description: 'Guidance des cartes' }
    ],
    sv: [
      { title: 'Hans känslor', description: 'Vad han verkligen känner för dig' },
      { title: 'Vad han döljer', description: 'Vilka hemligheter han har' },
      { title: 'Avsikter', description: 'Vilka är hans avsikter' },
      { title: 'Relationsblock', description: 'Vad som blockerar ert förhållande' },
      { title: 'Tarot-råd', description: 'Vägledning från korten' }
    ],
    no: [
      { title: 'Hans følelser', description: 'Hva han virkelig føler for deg' },
      { title: 'Hva han skjuler', description: 'Hvilke hemmeligheter han har' },
      { title: 'Intensjoner', description: 'Hva er hans intensjoner' },
      { title: 'Relasjonsblokkering', description: 'Hva som blokkerer forholdet' },
      { title: 'Tarot-råd', description: 'Veiledning fra kortene' }
    ]
  },
  // MIŁOŚĆ - czego_on_chce
  'czego_on_chce': {
    pl: [
      { title: 'Obecne uczucia', description: 'Co teraz do Ciebie czuje' },
      { title: 'Intencje', description: 'Jakie ma zamiary' },
      { title: 'Co go powstrzymuje', description: 'Dlaczego nie działa' },
      { title: 'Rada Tarota', description: 'Wskazówka od kart' }
    ],
    en: [
      { title: 'Current feelings', description: 'What he feels for you now' },
      { title: 'Intentions', description: 'What are his intentions' },
      { title: 'What holds him back', description: 'Why he doesn\'t act' },
      { title: 'Tarot advice', description: 'Guidance from the cards' }
    ],
    de: [
      { title: 'Aktuelle Gefühle', description: 'Was er jetzt für dich empfindet' },
      { title: 'Absichten', description: 'Was sind seine Absichten' },
      { title: 'Was ihn zurückhält', description: 'Warum er nicht handelt' },
      { title: 'Tarot-Rat', description: 'Hinweis von den Karten' }
    ],
    nl: [
      { title: 'Huidige gevoelens', description: 'Wat hij nu voor je voelt' },
      { title: 'Intenties', description: 'Wat zijn intenties zijn' },
      { title: 'Wat hem tegenhoudt', description: 'Waarom hij niet handelt' },
      { title: 'Tarot-advies', description: 'Begeleiding van de kaarten' }
    ],
    ru: [
      { title: 'Текущие чувства', description: 'Что он сейчас к тебе чувствует' },
      { title: 'Намерения', description: 'Каковы его намерения' },
      { title: 'Что его сдерживает', description: 'Почему не действует' },
      { title: 'Совет Таро', description: 'Подсказка от карт' }
    ],
    uk: [
      { title: 'Поточні почуття', description: 'Що він зараз до тебе відчуває' },
      { title: 'Наміри', description: 'Які його наміри' },
      { title: 'Що його стримує', description: 'Чому не діє' },
      { title: 'Порада Таро', description: 'Підказка від карт' }
    ],
    pt: [
      { title: 'Sentimentos atuais', description: 'O que ele sente por você agora' },
      { title: 'Intenções', description: 'Quais são suas intenções' },
      { title: 'O que o impede', description: 'Por que não age' },
      { title: 'Conselho do Tarot', description: 'Orientação das cartas' }
    ],
    it: [
      { title: 'Sentimenti attuali', description: 'Cosa prova per te ora' },
      { title: 'Intenzioni', description: 'Quali sono le sue intenzioni' },
      { title: 'Cosa lo trattiene', description: 'Perché non agisce' },
      { title: 'Consiglio dei Tarocchi', description: 'Guida dalle carte' }
    ],
    es: [
      { title: 'Sentimientos actuales', description: 'Qué siente por ti ahora' },
      { title: 'Intenciones', description: 'Cuáles son sus intenciones' },
      { title: 'Qué lo detiene', description: 'Por qué no actúa' },
      { title: 'Consejo del Tarot', description: 'Orientación de las cartas' }
    ],
    fr: [
      { title: 'Sentiments actuels', description: 'Ce qu\'il ressent pour toi maintenant' },
      { title: 'Intentions', description: 'Quelles sont ses intentions' },
      { title: 'Ce qui le retient', description: 'Pourquoi il n\'agit pas' },
      { title: 'Conseil du Tarot', description: 'Guidance des cartes' }
    ],
    sv: [
      { title: 'Nuvarande känslor', description: 'Vad han känner för dig nu' },
      { title: 'Avsikter', description: 'Vilka är hans avsikter' },
      { title: 'Vad som håller honom tillbaka', description: 'Varför han inte agerar' },
      { title: 'Tarot-råd', description: 'Vägledning från korten' }
    ],
    no: [
      { title: 'Nåværende følelser', description: 'Hva han føler for deg nå' },
      { title: 'Intensjoner', description: 'Hva er hans intensjoner' },
      { title: 'Hva som holder ham tilbake', description: 'Hvorfor han ikke handler' },
      { title: 'Tarot-råd', description: 'Veiledning fra kortene' }
    ]
  },
  // MIŁOŚĆ - rozstanie
  'rozstanie': {
    pl: [
      { title: 'Obecna sytuacja', description: 'Stan waszej relacji' },
      { title: 'Twoje pragnienie', description: 'Czego naprawdę chcesz' },
      { title: 'Za rozstaniem', description: 'Argumenty za zakończeniem' },
      { title: 'Przeciw rozstaniu', description: 'Argumenty za pozostaniem' },
      { title: 'Co robić', description: 'Sugerowane działanie' },
      { title: 'Rezultat', description: 'Prawdopodobny wynik' }
    ],
    en: [
      { title: 'Current situation', description: 'State of your relationship' },
      { title: 'Your desire', description: 'What you really want' },
      { title: 'For breakup', description: 'Arguments for ending' },
      { title: 'Against breakup', description: 'Arguments for staying' },
      { title: 'What to do', description: 'Suggested action' },
      { title: 'Result', description: 'Likely outcome' }
    ],
    de: [
      { title: 'Aktuelle Situation', description: 'Zustand eurer Beziehung' },
      { title: 'Dein Wunsch', description: 'Was du wirklich willst' },
      { title: 'Für Trennung', description: 'Argumente für das Ende' },
      { title: 'Gegen Trennung', description: 'Argumente fürs Bleiben' },
      { title: 'Was tun', description: 'Vorgeschlagene Handlung' },
      { title: 'Ergebnis', description: 'Wahrscheinliches Ergebnis' }
    ],
    nl: [
      { title: 'Huidige situatie', description: 'Staat van jullie relatie' },
      { title: 'Je verlangen', description: 'Wat je echt wilt' },
      { title: 'Voor scheiding', description: 'Argumenten voor beëindigen' },
      { title: 'Tegen scheiding', description: 'Argumenten voor blijven' },
      { title: 'Wat te doen', description: 'Voorgestelde actie' },
      { title: 'Resultaat', description: 'Waarschijnlijk resultaat' }
    ],
    ru: [
      { title: 'Текущая ситуация', description: 'Состояние ваших отношений' },
      { title: 'Твоё желание', description: 'Чего ты на самом деле хочешь' },
      { title: 'За расставание', description: 'Аргументы за окончание' },
      { title: 'Против расставания', description: 'Аргументы за то, чтобы остаться' },
      { title: 'Что делать', description: 'Предлагаемое действие' },
      { title: 'Результат', description: 'Вероятный исход' }
    ],
    uk: [
      { title: 'Поточна ситуація', description: 'Стан ваших стосунків' },
      { title: 'Твоє бажання', description: 'Чого ти насправді хочеш' },
      { title: 'За розставання', description: 'Аргументи за закінчення' },
      { title: 'Проти розставання', description: 'Аргументи за те, щоб залишитися' },
      { title: 'Що робити', description: 'Пропонована дія' },
      { title: 'Результат', description: 'Ймовірний результат' }
    ],
    pt: [
      { title: 'Situação atual', description: 'Estado do seu relacionamento' },
      { title: 'Seu desejo', description: 'O que você realmente quer' },
      { title: 'A favor da separação', description: 'Argumentos para terminar' },
      { title: 'Contra a separação', description: 'Argumentos para ficar' },
      { title: 'O que fazer', description: 'Ação sugerida' },
      { title: 'Resultado', description: 'Resultado provável' }
    ],
    it: [
      { title: 'Situazione attuale', description: 'Stato della vostra relazione' },
      { title: 'Il tuo desiderio', description: 'Cosa vuoi davvero' },
      { title: 'Per la separazione', description: 'Argomenti per finire' },
      { title: 'Contro la separazione', description: 'Argomenti per restare' },
      { title: 'Cosa fare', description: 'Azione suggerita' },
      { title: 'Risultato', description: 'Risultato probabile' }
    ],
    es: [
      { title: 'Situación actual', description: 'Estado de su relación' },
      { title: 'Tu deseo', description: 'Lo que realmente quieres' },
      { title: 'A favor de la separación', description: 'Argumentos para terminar' },
      { title: 'Contra la separación', description: 'Argumentos para quedarse' },
      { title: 'Qué hacer', description: 'Acción sugerida' },
      { title: 'Resultado', description: 'Resultado probable' }
    ],
    fr: [
      { title: 'Situation actuelle', description: 'État de votre relation' },
      { title: 'Ton désir', description: 'Ce que tu veux vraiment' },
      { title: 'Pour la séparation', description: 'Arguments pour mettre fin' },
      { title: 'Contre la séparation', description: 'Arguments pour rester' },
      { title: 'Que faire', description: 'Action suggérée' },
      { title: 'Résultat', description: 'Résultat probable' }
    ],
    sv: [
      { title: 'Nuvarande situation', description: 'Status för ert förhållande' },
      { title: 'Din önskan', description: 'Vad du verkligen vill' },
      { title: 'För separation', description: 'Argument för att avsluta' },
      { title: 'Mot separation', description: 'Argument för att stanna' },
      { title: 'Vad man ska göra', description: 'Föreslagen åtgärd' },
      { title: 'Resultat', description: 'Troligt resultat' }
    ],
    no: [
      { title: 'Nåværende situasjon', description: 'Status for forholdet' },
      { title: 'Ditt ønske', description: 'Hva du virkelig vil' },
      { title: 'For brudd', description: 'Argumenter for å avslutte' },
      { title: 'Mot brudd', description: 'Argumenter for å bli' },
      { title: 'Hva man skal gjøre', description: 'Foreslått handling' },
      { title: 'Resultat', description: 'Sannsynlig resultat' }
    ]
  },
  // MIŁOŚĆ - milosny_wybor
  'milosny_wybor': {
    pl: [
      { title: 'Co trzyma w starym', description: 'Dlaczego zostajesz w obecnym związku' },
      { title: 'Co przyciąga do nowego', description: 'Co kusi w nowym związku' },
      { title: 'Co zrobić', description: 'Sugerowany wybór' },
      { title: 'Jak to zrobić', description: 'Sposób realizacji decyzji' },
      { title: 'Rezultat', description: 'Prawdopodobny wynik' }
    ],
    en: [
      { title: 'What keeps you in the old', description: 'Why you stay in the current relationship' },
      { title: 'What attracts to the new', description: 'What tempts in the new relationship' },
      { title: 'What to do', description: 'Suggested choice' },
      { title: 'How to do it', description: 'Way to implement the decision' },
      { title: 'Result', description: 'Likely outcome' }
    ],
    de: [
      { title: 'Was dich im Alten hält', description: 'Warum du in der aktuellen Beziehung bleibst' },
      { title: 'Was zum Neuen zieht', description: 'Was in der neuen Beziehung reizt' },
      { title: 'Was tun', description: 'Vorgeschlagene Wahl' },
      { title: 'Wie es tun', description: 'Art der Umsetzung' },
      { title: 'Ergebnis', description: 'Wahrscheinliches Ergebnis' }
    ],
    nl: [
      { title: 'Wat je in het oude houdt', description: 'Waarom je in de huidige relatie blijft' },
      { title: 'Wat aantrekt naar het nieuwe', description: 'Wat verleidt in de nieuwe relatie' },
      { title: 'Wat te doen', description: 'Voorgestelde keuze' },
      { title: 'Hoe het te doen', description: 'Manier om de beslissing uit te voeren' },
      { title: 'Resultaat', description: 'Waarschijnlijk resultaat' }
    ],
    ru: [
      { title: 'Что держит в старом', description: 'Почему ты остаёшься в нынешних отношениях' },
      { title: 'Что притягивает к новому', description: 'Что манит в новых отношениях' },
      { title: 'Что делать', description: 'Предлагаемый выбор' },
      { title: 'Как это сделать', description: 'Способ реализации решения' },
      { title: 'Результат', description: 'Вероятный исход' }
    ],
    uk: [
      { title: 'Що тримає у старому', description: 'Чому ти залишаєшся в нинішніх стосунках' },
      { title: 'Що притягує до нового', description: 'Що манить у нових стосунках' },
      { title: 'Що робити', description: 'Пропонований вибір' },
      { title: 'Як це зробити', description: 'Спосіб реалізації рішення' },
      { title: 'Результат', description: 'Ймовірний результат' }
    ],
    pt: [
      { title: 'O que te mantém no antigo', description: 'Por que você fica no relacionamento atual' },
      { title: 'O que atrai para o novo', description: 'O que tenta no novo relacionamento' },
      { title: 'O que fazer', description: 'Escolha sugerida' },
      { title: 'Como fazer', description: 'Forma de implementar a decisão' },
      { title: 'Resultado', description: 'Resultado provável' }
    ],
    it: [
      { title: 'Cosa ti tiene nel vecchio', description: 'Perché rimani nella relazione attuale' },
      { title: 'Cosa attrae verso il nuovo', description: 'Cosa tenta nella nuova relazione' },
      { title: 'Cosa fare', description: 'Scelta suggerita' },
      { title: 'Come farlo', description: 'Modo per attuare la decisione' },
      { title: 'Risultato', description: 'Risultato probabile' }
    ],
    es: [
      { title: 'Qué te mantiene en lo viejo', description: 'Por qué te quedas en la relación actual' },
      { title: 'Qué atrae hacia lo nuevo', description: 'Qué tienta en la nueva relación' },
      { title: 'Qué hacer', description: 'Elección sugerida' },
      { title: 'Cómo hacerlo', description: 'Manera de implementar la decisión' },
      { title: 'Resultado', description: 'Resultado probable' }
    ],
    fr: [
      { title: 'Ce qui te retient dans l\'ancien', description: 'Pourquoi tu restes dans la relation actuelle' },
      { title: 'Ce qui attire vers le nouveau', description: 'Ce qui tente dans la nouvelle relation' },
      { title: 'Que faire', description: 'Choix suggéré' },
      { title: 'Comment le faire', description: 'Façon de mettre en œuvre la décision' },
      { title: 'Résultat', description: 'Résultat probable' }
    ],
    sv: [
      { title: 'Vad som håller dig kvar i det gamla', description: 'Varför du stannar i det nuvarande förhållandet' },
      { title: 'Vad som lockar till det nya', description: 'Vad som frestar i det nya förhållandet' },
      { title: 'Vad man ska göra', description: 'Föreslaget val' },
      { title: 'Hur man gör det', description: 'Sätt att genomföra beslutet' },
      { title: 'Resultat', description: 'Troligt resultat' }
    ],
    no: [
      { title: 'Hva som holder deg i det gamle', description: 'Hvorfor du blir i det nåværende forholdet' },
      { title: 'Hva som tiltrekker til det nye', description: 'Hva som frister i det nye forholdet' },
      { title: 'Hva man skal gjøre', description: 'Foreslått valg' },
      { title: 'Hvordan gjøre det', description: 'Måte å gjennomføre beslutningen' },
      { title: 'Resultat', description: 'Sannsynlig resultat' }
    ]
  }
};

// Helper function to get translated position
// Priority: 1) Dynamic DB translations, 2) Static file translations, 3) English fallback, 4) Polish default
export function getTranslatedPosition(
  spreadId: string, 
  positionIndex: number, 
  language: Language, 
  fallback: { 
    title: string; 
    description: string;
    titles?: PositionTranslations;
    descriptions?: PositionTranslations;
  }
): { title: string; description: string } {
  // 1. Check dynamic translations from database (stored in position object)
  if (language !== 'pl' && fallback.titles?.[language as keyof PositionTranslations]) {
    return {
      title: fallback.titles[language as keyof PositionTranslations]!,
      description: fallback.descriptions?.[language as keyof PositionTranslations] || fallback.description
    };
  }
  
  // 2. Check static translations from file (including new translations)
  const allPositionTranslations = { ...positionTranslations, ...newPositionTranslations };
  const spreadPositions = allPositionTranslations[spreadId];
  if (spreadPositions && spreadPositions[language] && spreadPositions[language][positionIndex]) {
    return spreadPositions[language][positionIndex];
  }
  
  // 3. Fallback to English (static file)
  if (spreadPositions && spreadPositions.en && spreadPositions.en[positionIndex]) {
    return spreadPositions.en[positionIndex];
  }
  
  // 4. Return Polish default
  return { title: fallback.title, description: fallback.description };
}

// Spread descriptions - explains what each spread is for
export const spreadDescriptionTranslations: Record<string, Record<Language, string>> = {
  // PIENIĄDZE
  'finanse': {
    pl: 'Ten rozkład pomoże Ci zrozumieć obecne problemy finansowe, otrzymać rady dotyczące poprawy sytuacji oraz poznać przeszkody stojące na drodze do Twoich celów finansowych.',
    en: 'This spread helps you understand current financial problems, receive advice for improvement, and identify obstacles to your financial goals.',
    de: 'Dieser Spread hilft Ihnen, aktuelle finanzielle Probleme zu verstehen, Ratschläge zur Verbesserung zu erhalten und Hindernisse für Ihre finanziellen Ziele zu identifizieren.',
    nl: 'Deze spread helpt je huidige financiële problemen te begrijpen, advies te krijgen voor verbetering en obstakels voor je financiële doelen te identificeren.',
    ru: 'Этот расклад поможет вам понять текущие финансовые проблемы, получить советы по улучшению ситуации и выявить препятствия на пути к вашим финансовым целям.',
    uk: 'Цей розклад допоможе вам зрозуміти поточні фінансові проблеми, отримати поради щодо покращення ситуації та виявити перешкоди на шляху до ваших фінансових цілей.',
    pt: 'Esta tiragem ajuda a entender problemas financeiros atuais, receber conselhos para melhorar e identificar obstáculos para seus objetivos financeiros.',
    it: 'Questa stesa ti aiuta a comprendere i problemi finanziari attuali, ricevere consigli per migliorare e identificare gli ostacoli ai tuoi obiettivi finanziari.',
    es: 'Esta tirada te ayuda a entender los problemas financieros actuales, recibir consejos para mejorar e identificar obstáculos para tus metas financieras.',
    fr: 'Ce tirage vous aide à comprendre les problèmes financiers actuels, recevoir des conseils pour vous améliorer et identifier les obstacles à vos objectifs financiers.',
    sv: 'Denna spridning hjälper dig förstå aktuella ekonomiska problem, få råd för förbättring och identifiera hinder för dina ekonomiska mål.',
    no: 'Denne spredningen hjelper deg å forstå nåværende økonomiske problemer, motta råd for forbedring og identifisere hindringer for dine økonomiske mål.'
  },
  'analiza_finansowa': {
    pl: 'Odkryj jak przeszłe decyzje wpływają na obecne finanse, co dobiega końca i jakie nowe możliwości finansowe się pojawiają.',
    en: 'Discover how past decisions affect current finances, what is ending, and what new financial opportunities are emerging.',
    de: 'Entdecken Sie, wie vergangene Entscheidungen die aktuellen Finanzen beeinflussen, was endet und welche neuen finanziellen Möglichkeiten entstehen.',
    nl: 'Ontdek hoe beslissingen uit het verleden de huidige financiën beïnvloeden, wat eindigt en welke nieuwe financiële kansen ontstaan.',
    ru: 'Узнайте, как прошлые решения влияют на текущие финансы, что заканчивается и какие новые финансовые возможности появляются.',
    uk: 'Дізнайтеся, як минулі рішення впливають на поточні фінанси, що закінчується і які нові фінансові можливості з\'являються.',
    pt: 'Descubra como decisões passadas afetam as finanças atuais, o que está terminando e quais novas oportunidades financeiras estão surgindo.',
    it: 'Scopri come le decisioni passate influenzano le finanze attuali, cosa sta finendo e quali nuove opportunità finanziarie stanno emergendo.',
    es: 'Descubre cómo las decisiones pasadas afectan las finanzas actuales, qué está terminando y qué nuevas oportunidades financieras están surgiendo.',
    fr: 'Découvrez comment les décisions passées affectent les finances actuelles, ce qui se termine et quelles nouvelles opportunités financières émergent.',
    sv: 'Upptäck hur tidigare beslut påverkar nuvarande ekonomi, vad som tar slut och vilka nya ekonomiska möjligheter som uppstår.',
    no: 'Oppdag hvordan tidligere beslutninger påvirker nåværende økonomi, hva som tar slutt og hvilke nye økonomiske muligheter som dukker opp.'
  },
  'finanse_stagnacja': {
    pl: 'Zrozum co powstrzymuje rozwój Twoich finansów, jakie możliwości mogłeś przeoczyć i jak zwiększyć swoje dochody.',
    en: 'Understand what is holding back your financial growth, what opportunities you may have overlooked, and how to increase your income.',
    de: 'Verstehen Sie, was Ihr finanzielles Wachstum zurückhält, welche Möglichkeiten Sie übersehen haben könnten und wie Sie Ihr Einkommen steigern können.',
    nl: 'Begrijp wat je financiële groei tegenhoudt, welke kansen je mogelijk hebt gemist en hoe je je inkomen kunt verhogen.',
    ru: 'Поймите, что сдерживает ваш финансовый рост, какие возможности вы могли упустить и как увеличить свой доход.',
    uk: 'Зрозумійте, що стримує ваш фінансовий розвиток, які можливості ви могли пропустити і як збільшити свій дохід.',
    pt: 'Entenda o que está impedindo seu crescimento financeiro, quais oportunidades você pode ter perdido e como aumentar sua renda.',
    it: 'Comprendi cosa sta frenando la tua crescita finanziaria, quali opportunità potresti aver perso e come aumentare il tuo reddito.',
    es: 'Entiende qué está frenando tu crecimiento financiero, qué oportunidades puedes haber pasado por alto y cómo aumentar tus ingresos.',
    fr: 'Comprenez ce qui freine votre croissance financière, quelles opportunités vous avez pu manquer et comment augmenter vos revenus.',
    sv: 'Förstå vad som håller tillbaka din ekonomiska tillväxt, vilka möjligheter du kan ha missat och hur du kan öka din inkomst.',
    no: 'Forstå hva som holder tilbake din økonomiske vekst, hvilke muligheter du kan ha oversett og hvordan du kan øke inntekten din.'
  },
  'praca_pieniadze': {
    pl: 'Poznaj wpływ przeszłości na Twoją karierę, obecną sytuację zawodową oraz możliwości rozwoju i awansu.',
    en: 'Learn about the impact of the past on your career, current work situation, and opportunities for growth and advancement.',
    de: 'Erfahren Sie mehr über die Auswirkungen der Vergangenheit auf Ihre Karriere, Ihre aktuelle Arbeitssituation und Möglichkeiten für Wachstum und Aufstieg.',
    nl: 'Leer over de impact van het verleden op je carrière, huidige werksituatie en kansen voor groei en vooruitgang.',
    ru: 'Узнайте о влиянии прошлого на вашу карьеру, текущую рабочую ситуацию и возможности для роста и продвижения.',
    uk: 'Дізнайтеся про вплив минулого на вашу кар\'єру, поточну робочу ситуацію та можливості для зростання та просування.',
    pt: 'Aprenda sobre o impacto do passado em sua carreira, situação atual de trabalho e oportunidades de crescimento e avanço.',
    it: 'Scopri l\'impatto del passato sulla tua carriera, la situazione lavorativa attuale e le opportunità di crescita e avanzamento.',
    es: 'Aprende sobre el impacto del pasado en tu carrera, situación laboral actual y oportunidades de crecimiento y avance.',
    fr: 'Découvrez l\'impact du passé sur votre carrière, votre situation professionnelle actuelle et les opportunités de croissance et d\'avancement.',
    sv: 'Lär dig om det förflutnas inverkan på din karriär, nuvarande arbetssituation och möjligheter till tillväxt och avancemang.',
    no: 'Lær om fortidens innvirkning på karrieren din, nåværende arbeidssituasjon og muligheter for vekst og fremgang.'
  },
  // RODZINA
  'krzyz_ksiezycowy': {
    pl: 'Kompleksowy wgląd w życie rodzinne: oczekiwanie na powiększenie rodziny, atmosfera w domu, relacje z małżonkiem i dziećmi.',
    en: 'Comprehensive insight into family life: expecting family growth, home atmosphere, relationships with spouse and children.',
    de: 'Umfassender Einblick in das Familienleben: Erwartung von Familienzuwachs, Atmosphäre zu Hause, Beziehungen zu Ehepartner und Kindern.',
    nl: 'Uitgebreid inzicht in het gezinsleven: verwachte gezinsuitbreiding, sfeer thuis, relaties met partner en kinderen.',
    ru: 'Комплексный взгляд на семейную жизнь: ожидание пополнения, атмосфера дома, отношения с супругом и детьми.',
    uk: 'Комплексний погляд на сімейне життя: очікування поповнення, атмосфера вдома, стосунки з партнером та дітьми.',
    pt: 'Visão abrangente da vida familiar: expectativa de crescimento familiar, atmosfera em casa, relacionamentos com cônjuge e filhos.',
    it: 'Visione completa della vita familiare: attesa di crescita familiare, atmosfera in casa, relazioni con coniuge e figli.',
    es: 'Visión integral de la vida familiar: expectativa de crecimiento familiar, atmósfera en casa, relaciones con cónyuge e hijos.',
    fr: 'Aperçu complet de la vie familiale: attente d\'agrandissement familial, atmosphère à la maison, relations avec conjoint et enfants.',
    sv: 'Omfattande insikt i familjelivet: förväntan om familjetillväxt, atmosfär hemma, relationer med make/maka och barn.',
    no: 'Omfattende innsikt i familielivet: forventning om familievekst, atmosfære hjemme, forhold til ektefelle og barn.'
  },
  'malzenstwo': {
    pl: 'Wszystko o ślubie: prawdopodobieństwo zawarcia małżeństwa, przygotowania, charakterystyka ceremonii i perspektywy po ślubie.',
    en: 'Everything about marriage: probability of getting married, preparations, ceremony characteristics, and prospects after the wedding.',
    de: 'Alles über die Ehe: Wahrscheinlichkeit zu heiraten, Vorbereitungen, Zeremonieeigenschaften und Aussichten nach der Hochzeit.',
    nl: 'Alles over het huwelijk: kans op trouwen, voorbereidingen, kenmerken van de ceremonie en vooruitzichten na de bruiloft.',
    ru: 'Всё о браке: вероятность заключения брака, подготовка, характеристика церемонии и перспективы после свадьбы.',
    uk: 'Все про шлюб: ймовірність одруження, підготовка, характеристика церемонії та перспективи після весілля.',
    pt: 'Tudo sobre casamento: probabilidade de casar, preparativos, características da cerimônia e perspectivas após o casamento.',
    it: 'Tutto sul matrimonio: probabilità di sposarsi, preparativi, caratteristiche della cerimonia e prospettive dopo le nozze.',
    es: 'Todo sobre el matrimonio: probabilidad de casarse, preparativos, características de la ceremonia y perspectivas después de la boda.',
    fr: 'Tout sur le mariage: probabilité de se marier, préparatifs, caractéristiques de la cérémonie et perspectives après le mariage.',
    sv: 'Allt om äktenskap: sannolikhet att gifta sig, förberedelser, ceremoniegenskaper och utsikter efter bröllopet.',
    no: 'Alt om ekteskap: sannsynlighet for å gifte seg, forberedelser, seremonikarakteristikker og utsikter etter bryllupet.'
  },
  'dom': {
    pl: 'Analiza Twojego miejsca zamieszkania: stosunek do domu, stan materialny, potrzeba remontu i możliwość przeprowadzki.',
    en: 'Analysis of your living space: relationship with home, material condition, need for renovation, and possibility of moving.',
    de: 'Analyse Ihres Wohnraums: Beziehung zum Zuhause, materieller Zustand, Renovierungsbedarf und Umzugsmöglichkeit.',
    nl: 'Analyse van je woonruimte: relatie met thuis, materiële toestand, renovatiebehoefte en mogelijkheid tot verhuizen.',
    ru: 'Анализ вашего жилья: отношение к дому, материальное состояние, необходимость ремонта и возможность переезда.',
    uk: 'Аналіз вашого житла: ставлення до дому, матеріальний стан, потреба в ремонті та можливість переїзду.',
    pt: 'Análise do seu espaço de vida: relação com a casa, condição material, necessidade de reforma e possibilidade de mudança.',
    it: 'Analisi del tuo spazio abitativo: rapporto con la casa, condizione materiale, necessità di ristrutturazione e possibilità di trasferimento.',
    es: 'Análisis de tu espacio vital: relación con el hogar, condición material, necesidad de reforma y posibilidad de mudanza.',
    fr: 'Analyse de votre espace de vie: relation avec la maison, état matériel, besoin de rénovation et possibilité de déménagement.',
    sv: 'Analys av ditt boende: relation till hemmet, materiellt skick, renoveringsbehov och möjlighet att flytta.',
    no: 'Analyse av boligen din: forhold til hjemmet, materiell tilstand, renoveringsbehov og mulighet for å flytte.'
  },
  // MIŁOŚĆ
  'problemy_zwiazek': {
    pl: 'Głęboka analiza problemów w związku: Twoja rola, rola partnera, możliwe rozwiązania i czy warto ratować relację.',
    en: 'Deep analysis of relationship problems: your role, partner\'s role, possible solutions, and whether the relationship is worth saving.',
    de: 'Tiefgehende Analyse von Beziehungsproblemen: Ihre Rolle, die Rolle des Partners, mögliche Lösungen und ob die Beziehung es wert ist, gerettet zu werden.',
    nl: 'Diepgaande analyse van relatieproblemen: jouw rol, de rol van je partner, mogelijke oplossingen en of de relatie het redden waard is.',
    ru: 'Глубокий анализ проблем в отношениях: ваша роль, роль партнёра, возможные решения и стоит ли спасать отношения.',
    uk: 'Глибокий аналіз проблем у стосунках: ваша роль, роль партнера, можливі рішення та чи варто рятувати стосунки.',
    pt: 'Análise profunda dos problemas no relacionamento: seu papel, papel do parceiro, soluções possíveis e se vale a pena salvar a relação.',
    it: 'Analisi profonda dei problemi nella relazione: il tuo ruolo, il ruolo del partner, possibili soluzioni e se vale la pena salvare la relazione.',
    es: 'Análisis profundo de los problemas en la relación: tu papel, el papel de tu pareja, posibles soluciones y si vale la pena salvar la relación.',
    fr: 'Analyse approfondie des problèmes relationnels: votre rôle, le rôle du partenaire, solutions possibles et si la relation vaut la peine d\'être sauvée.',
    sv: 'Djup analys av relationsproblem: din roll, partnerns roll, möjliga lösningar och om relationen är värd att rädda.',
    no: 'Dyp analyse av forholdsproblemer: din rolle, partnerens rolle, mulige løsninger og om forholdet er verdt å redde.'
  },
  'czy_on_podejmie': {
    pl: 'Dowiedz się co on do Ciebie czuje, co go blokuje przed działaniem i co mogłoby go zmotywować.',
    en: 'Find out what he feels for you, what is blocking him from taking action, and what could motivate him.',
    de: 'Finden Sie heraus, was er für Sie empfindet, was ihn davon abhält zu handeln und was ihn motivieren könnte.',
    nl: 'Ontdek wat hij voor je voelt, wat hem tegenhoudt om actie te ondernemen en wat hem zou kunnen motiveren.',
    ru: 'Узнайте, что он к вам чувствует, что мешает ему действовать и что могло бы его мотивировать.',
    uk: 'Дізнайтеся, що він до вас відчуває, що блокує його від дій і що могло б його мотивувати.',
    pt: 'Descubra o que ele sente por você, o que o está impedindo de agir e o que poderia motivá-lo.',
    it: 'Scopri cosa prova per te, cosa lo blocca dall\'agire e cosa potrebbe motivarlo.',
    es: 'Descubre qué siente por ti, qué le bloquea para actuar y qué podría motivarlo.',
    fr: 'Découvrez ce qu\'il ressent pour vous, ce qui le bloque pour agir et ce qui pourrait le motiver.',
    sv: 'Ta reda på vad han känner för dig, vad som hindrar honom från att agera och vad som kan motivera honom.',
    no: 'Finn ut hva han føler for deg, hva som blokkerer ham fra å handle og hva som kan motivere ham.'
  },
  'nowy_zwiazek': {
    pl: 'Wgląd w nowy związek: czego szukasz, charakterystyka potencjalnego partnera i czy związek przyniesie satysfakcję.',
    en: 'Insight into a new relationship: what you\'re looking for, characteristics of a potential partner, and whether the relationship will bring satisfaction.',
    de: 'Einblick in eine neue Beziehung: wonach Sie suchen, Eigenschaften eines potenziellen Partners und ob die Beziehung Zufriedenheit bringen wird.',
    nl: 'Inzicht in een nieuwe relatie: waar je naar zoekt, kenmerken van een potentiële partner en of de relatie voldoening zal brengen.',
    ru: 'Взгляд на новые отношения: что вы ищете, характеристики потенциального партнёра и принесут ли отношения удовлетворение.',
    uk: 'Погляд на нові стосунки: що ви шукаєте, характеристики потенційного партнера та чи принесуть стосунки задоволення.',
    pt: 'Visão sobre um novo relacionamento: o que você procura, características de um parceiro potencial e se o relacionamento trará satisfação.',
    it: 'Visione su una nuova relazione: cosa cerchi, caratteristiche di un potenziale partner e se la relazione porterà soddisfazione.',
    es: 'Visión sobre una nueva relación: qué buscas, características de un potencial compañero y si la relación traerá satisfacción.',
    fr: 'Aperçu d\'une nouvelle relation: ce que vous recherchez, caractéristiques d\'un partenaire potentiel et si la relation apportera satisfaction.',
    sv: 'Insikt i en ny relation: vad du letar efter, egenskaper hos en potentiell partner och om relationen kommer att ge tillfredsställelse.',
    no: 'Innsikt i et nytt forhold: hva du leter etter, egenskaper hos en potensiell partner og om forholdet vil gi tilfredsstillelse.'
  },
  'podejscie_do_ciebie': {
    pl: 'Poznaj prawdziwe uczucia i zamiary tej osoby: co myśli, co czuje, jak się zachowuje i jakie są perspektywy waszej relacji.',
    en: 'Learn the true feelings and intentions of this person: what they think, feel, how they behave, and what the prospects of your relationship are.',
    de: 'Erfahren Sie die wahren Gefühle und Absichten dieser Person: was sie denkt, fühlt, wie sie sich verhält und welche Aussichten Ihre Beziehung hat.',
    nl: 'Leer de ware gevoelens en intenties van deze persoon kennen: wat ze denken, voelen, hoe ze zich gedragen en wat de vooruitzichten voor jullie relatie zijn.',
    ru: 'Узнайте истинные чувства и намерения этого человека: что он думает, чувствует, как себя ведёт и каковы перспективы ваших отношений.',
    uk: 'Дізнайтеся справжні почуття та наміри цієї людини: що вона думає, відчуває, як поводиться та які перспективи ваших стосунків.',
    pt: 'Conheça os verdadeiros sentimentos e intenções dessa pessoa: o que pensa, sente, como se comporta e quais são as perspectivas do seu relacionamento.',
    it: 'Scopri i veri sentimenti e intenzioni di questa persona: cosa pensa, prova, come si comporta e quali sono le prospettive della vostra relazione.',
    es: 'Conoce los verdaderos sentimientos e intenciones de esta persona: qué piensa, siente, cómo se comporta y cuáles son las perspectivas de vuestra relación.',
    fr: 'Découvrez les vrais sentiments et intentions de cette personne: ce qu\'elle pense, ressent, comment elle se comporte et quelles sont les perspectives de votre relation.',
    sv: 'Lär dig de verkliga känslorna och avsikterna hos denna person: vad de tänker, känner, hur de beter sig och vilka utsikterna för er relation är.',
    no: 'Lær de sanne følelsene og intensjonene til denne personen: hva de tenker, føler, hvordan de oppfører seg og hva utsiktene for forholdet deres er.'
  },
  'wyjscie_samotnosc': {
    pl: 'Zrozum przyczyny samotności, sprawdź swoją gotowość do związku i dowiedz się jak spotkać odpowiednią osobę.',
    en: 'Understand the causes of loneliness, check your readiness for a relationship, and learn how to meet the right person.',
    de: 'Verstehen Sie die Ursachen der Einsamkeit, prüfen Sie Ihre Bereitschaft für eine Beziehung und erfahren Sie, wie Sie die richtige Person treffen.',
    nl: 'Begrijp de oorzaken van eenzaamheid, controleer je bereidheid voor een relatie en leer hoe je de juiste persoon kunt ontmoeten.',
    ru: 'Поймите причины одиночества, проверьте свою готовность к отношениям и узнайте, как встретить подходящего человека.',
    uk: 'Зрозумійте причини самотності, перевірте свою готовність до стосунків і дізнайтеся, як зустріти відповідну людину.',
    pt: 'Entenda as causas da solidão, verifique sua prontidão para um relacionamento e aprenda como encontrar a pessoa certa.',
    it: 'Comprendi le cause della solitudine, verifica la tua prontezza per una relazione e scopri come incontrare la persona giusta.',
    es: 'Entiende las causas de la soledad, verifica tu preparación para una relación y aprende cómo conocer a la persona adecuada.',
    fr: 'Comprenez les causes de la solitude, vérifiez votre préparation pour une relation et apprenez comment rencontrer la bonne personne.',
    sv: 'Förstå orsakerna till ensamhet, kontrollera din beredskap för en relation och lär dig hur du träffar rätt person.',
    no: 'Forstå årsakene til ensomhet, sjekk din beredskap for et forhold og lær hvordan du møter rett person.'
  },
  'obecny_zwiazek': {
    pl: 'Analiza obecnego związku: jak widzisz siebie i partnera, co was połączyło i dokąd zmierza wasza relacja.',
    en: 'Analysis of your current relationship: how you see yourself and your partner, what brought you together, and where your relationship is heading.',
    de: 'Analyse Ihrer aktuellen Beziehung: wie Sie sich selbst und Ihren Partner sehen, was Sie zusammengebracht hat und wohin Ihre Beziehung führt.',
    nl: 'Analyse van je huidige relatie: hoe je jezelf en je partner ziet, wat jullie bij elkaar bracht en waar jullie relatie naartoe gaat.',
    ru: 'Анализ ваших нынешних отношений: как вы видите себя и партнёра, что вас объединило и куда движутся ваши отношения.',
    uk: 'Аналіз ваших поточних стосунків: як ви бачите себе та партнера, що вас об\'єднало і куди рухаються ваші стосунки.',
    pt: 'Análise do seu relacionamento atual: como você vê a si mesmo e seu parceiro, o que os uniu e para onde seu relacionamento está indo.',
    it: 'Analisi della tua relazione attuale: come vedi te stesso e il tuo partner, cosa vi ha unito e dove sta andando la vostra relazione.',
    es: 'Análisis de tu relación actual: cómo te ves a ti mismo y a tu pareja, qué os unió y hacia dónde va vuestra relación.',
    fr: 'Analyse de votre relation actuelle: comment vous vous voyez vous-même et votre partenaire, ce qui vous a réunis et où va votre relation.',
    sv: 'Analys av ditt nuvarande förhållande: hur du ser dig själv och din partner, vad som förde er samman och vart ert förhållande är på väg.',
    no: 'Analyse av ditt nåværende forhold: hvordan du ser deg selv og partneren din, hva som brakte dere sammen og hvor forholdet deres er på vei.'
  },
  'czy_on_kocha': {
    pl: 'Odkryj prawdę o jego uczuciach: co naprawdę do Ciebie czuje, co ukrywa, jakie ma intencje i co blokuje waszą relację.',
    en: 'Discover the truth about his feelings: what he really feels for you, what he\'s hiding, his intentions, and what\'s blocking your relationship.',
    de: 'Entdecken Sie die Wahrheit über seine Gefühle: was er wirklich für Sie empfindet, was er verbirgt, seine Absichten und was Ihre Beziehung blockiert.',
    nl: 'Ontdek de waarheid over zijn gevoelens: wat hij echt voor je voelt, wat hij verbergt, zijn intenties en wat jullie relatie blokkeert.',
    ru: 'Откройте правду о его чувствах: что он действительно к вам испытывает, что скрывает, каковы его намерения и что блокирует ваши отношения.',
    uk: 'Відкрийте правду про його почуття: що він насправді до вас відчуває, що приховує, які його наміри і що блокує ваші стосунки.',
    pt: 'Descubra a verdade sobre os sentimentos dele: o que ele realmente sente por você, o que está escondendo, suas intenções e o que está bloqueando seu relacionamento.',
    it: 'Scopri la verità sui suoi sentimenti: cosa prova davvero per te, cosa nasconde, le sue intenzioni e cosa blocca la vostra relazione.',
    es: 'Descubre la verdad sobre sus sentimientos: qué siente realmente por ti, qué está ocultando, sus intenciones y qué está bloqueando vuestra relación.',
    fr: 'Découvrez la vérité sur ses sentiments: ce qu\'il ressent vraiment pour vous, ce qu\'il cache, ses intentions et ce qui bloque votre relation.',
    sv: 'Upptäck sanningen om hans känslor: vad han verkligen känner för dig, vad han döljer, hans avsikter och vad som blockerar ert förhållande.',
    no: 'Oppdag sannheten om hans følelser: hva han virkelig føler for deg, hva han skjuler, hans intensjoner og hva som blokkerer forholdet deres.'
  },
  'czego_on_chce': {
    pl: 'Dowiedz się czego on naprawdę od Ciebie chce: jego obecne uczucia, intencje i co go powstrzymuje przed działaniem.',
    en: 'Find out what he really wants from you: his current feelings, intentions, and what\'s holding him back from taking action.',
    de: 'Finden Sie heraus, was er wirklich von Ihnen will: seine aktuellen Gefühle, Absichten und was ihn davon abhält zu handeln.',
    nl: 'Ontdek wat hij echt van je wil: zijn huidige gevoelens, intenties en wat hem tegenhoudt om actie te ondernemen.',
    ru: 'Узнайте, чего он действительно от вас хочет: его текущие чувства, намерения и что удерживает его от действий.',
    uk: 'Дізнайтеся, чого він насправді від вас хоче: його поточні почуття, наміри і що його утримує від дій.',
    pt: 'Descubra o que ele realmente quer de você: seus sentimentos atuais, intenções e o que o está impedindo de agir.',
    it: 'Scopri cosa vuole davvero da te: i suoi sentimenti attuali, intenzioni e cosa lo trattiene dall\'agire.',
    es: 'Descubre qué quiere realmente de ti: sus sentimientos actuales, intenciones y qué le impide actuar.',
    fr: 'Découvrez ce qu\'il veut vraiment de vous: ses sentiments actuels, ses intentions et ce qui le retient d\'agir.',
    sv: 'Ta reda på vad han verkligen vill från dig: hans nuvarande känslor, avsikter och vad som håller honom tillbaka från att agera.',
    no: 'Finn ut hva han virkelig vil fra deg: hans nåværende følelser, intensjoner og hva som holder ham tilbake fra å handle.'
  },
  'rozstanie': {
    pl: 'Rozkład pomoże Ci podjąć decyzję o rozstaniu: obecna sytuacja, argumenty za i przeciw, i prawdopodobny rezultat.',
    en: 'This spread helps you make a decision about breaking up: current situation, arguments for and against, and the probable outcome.',
    de: 'Dieser Spread hilft Ihnen, eine Entscheidung über die Trennung zu treffen: aktuelle Situation, Argumente dafür und dagegen und das wahrscheinliche Ergebnis.',
    nl: 'Deze spread helpt je een beslissing te nemen over het beëindigen: huidige situatie, argumenten voor en tegen, en het waarschijnlijke resultaat.',
    ru: 'Этот расклад поможет вам принять решение о расставании: текущая ситуация, аргументы за и против, и вероятный результат.',
    uk: 'Цей розклад допоможе вам прийняти рішення про розставання: поточна ситуація, аргументи за і проти, та ймовірний результат.',
    pt: 'Esta tiragem ajuda você a tomar uma decisão sobre o término: situação atual, argumentos a favor e contra, e o resultado provável.',
    it: 'Questa stesa ti aiuta a prendere una decisione sulla rottura: situazione attuale, argomenti a favore e contro, e il risultato probabile.',
    es: 'Esta tirada te ayuda a tomar una decisión sobre la ruptura: situación actual, argumentos a favor y en contra, y el resultado probable.',
    fr: 'Ce tirage vous aide à prendre une décision sur la rupture: situation actuelle, arguments pour et contre, et le résultat probable.',
    sv: 'Denna spridning hjälper dig att fatta ett beslut om uppbrott: nuvarande situation, argument för och emot, och det sannolika resultatet.',
    no: 'Denne spredningen hjelper deg å ta en beslutning om brudd: nåværende situasjon, argumenter for og imot, og det sannsynlige resultatet.'
  },
  'milosny_wybor': {
    pl: 'Stoisz przed wyborem między dwoma osobami? Ten rozkład pomoże Ci zrozumieć co Cię trzyma w obecnym związku i co przyciąga do nowego.',
    en: 'Are you facing a choice between two people? This spread helps you understand what keeps you in the current relationship and what attracts you to the new one.',
    de: 'Stehen Sie vor der Wahl zwischen zwei Personen? Dieser Spread hilft Ihnen zu verstehen, was Sie in der aktuellen Beziehung hält und was Sie zur neuen anzieht.',
    nl: 'Sta je voor een keuze tussen twee mensen? Deze spread helpt je te begrijpen wat je in de huidige relatie houdt en wat je naar de nieuwe trekt.',
    ru: 'Вы стоите перед выбором между двумя людьми? Этот расклад поможет понять, что держит вас в нынешних отношениях и что привлекает к новым.',
    uk: 'Ви стоїте перед вибором між двома людьми? Цей розклад допоможе зрозуміти, що тримає вас у поточних стосунках і що приваблює до нових.',
    pt: 'Você está enfrentando uma escolha entre duas pessoas? Esta tiragem ajuda a entender o que te mantém no relacionamento atual e o que te atrai para o novo.',
    it: 'Stai affrontando una scelta tra due persone? Questa stesa ti aiuta a capire cosa ti tiene nella relazione attuale e cosa ti attrae verso la nuova.',
    es: 'Estás enfrentando una elección entre dos personas? Esta tirada te ayuda a entender qué te mantiene en la relación actual y qué te atrae hacia la nueva.',
    fr: 'Vous faites face à un choix entre deux personnes? Ce tirage vous aide à comprendre ce qui vous retient dans la relation actuelle et ce qui vous attire vers la nouvelle.',
    sv: 'Står du inför ett val mellan två personer? Denna spridning hjälper dig att förstå vad som håller dig i det nuvarande förhållandet och vad som lockar dig till det nya.',
    no: 'Står du overfor et valg mellom to personer? Denne spredningen hjelper deg å forstå hva som holder deg i det nåværende forholdet og hva som tiltrekker deg til det nye.'
  },
  // PODRÓŻE
  'emigracja': {
    pl: 'Wszystko o emigracji: prawdopodobieństwo wyjazdu, stan dokumentów, kto może pomóc i jak przebiegnie adaptacja.',
    en: 'Everything about emigration: probability of departure, document status, who can help, and how adaptation will proceed.',
    de: 'Alles über Auswanderung: Wahrscheinlichkeit der Abreise, Dokumentenstatus, wer helfen kann und wie die Anpassung verlaufen wird.',
    nl: 'Alles over emigratie: kans op vertrek, documentstatus, wie kan helpen en hoe de aanpassing zal verlopen.',
    ru: 'Всё об эмиграции: вероятность отъезда, состояние документов, кто может помочь и как пройдёт адаптация.',
    uk: 'Все про еміграцію: ймовірність від\'їзду, стан документів, хто може допомогти і як пройде адаптація.',
    pt: 'Tudo sobre emigração: probabilidade de partida, status dos documentos, quem pode ajudar e como será a adaptação.',
    it: 'Tutto sull\'emigrazione: probabilità di partenza, stato dei documenti, chi può aiutare e come procederà l\'adattamento.',
    es: 'Todo sobre la emigración: probabilidad de partida, estado de documentos, quién puede ayudar y cómo será la adaptación.',
    fr: 'Tout sur l\'émigration: probabilité de départ, état des documents, qui peut aider et comment se passera l\'adaptation.',
    sv: 'Allt om emigration: sannolikhet för avresa, dokumentstatus, vem som kan hjälpa och hur anpassningen kommer att gå.',
    no: 'Alt om emigrasjon: sannsynlighet for avreise, dokumentstatus, hvem som kan hjelpe og hvordan tilpasningen vil forløpe.'
  },
  'podroz_zagranica': {
    pl: 'Planowana podróż zagraniczna: czy dojdzie do skutku, potencjalne trudności, charakter podróży i efekty na przyszłość.',
    en: 'Planned trip abroad: will it happen, potential difficulties, nature of the journey, and effects on the future.',
    de: 'Geplante Auslandsreise: wird sie stattfinden, mögliche Schwierigkeiten, Art der Reise und Auswirkungen auf die Zukunft.',
    nl: 'Geplande reis naar het buitenland: zal het gebeuren, mogelijke moeilijkheden, aard van de reis en effecten op de toekomst.',
    ru: 'Планируемая поездка за границу: состоится ли она, потенциальные трудности, характер путешествия и влияние на будущее.',
    uk: 'Планована поїздка за кордон: чи відбудеться, потенційні труднощі, характер подорожі та вплив на майбутнє.',
    pt: 'Viagem planejada ao exterior: acontecerá, dificuldades potenciais, natureza da viagem e efeitos no futuro.',
    it: 'Viaggio pianificato all\'estero: avverrà, difficoltà potenziali, natura del viaggio ed effetti sul futuro.',
    es: 'Viaje planificado al extranjero: sucederá, dificultades potenciales, naturaleza del viaje y efectos en el futuro.',
    fr: 'Voyage prévu à l\'étranger: aura-t-il lieu, difficultés potentielles, nature du voyage et effets sur l\'avenir.',
    sv: 'Planerad resa utomlands: kommer det att ske, potentiella svårigheter, resans natur och effekter på framtiden.',
    no: 'Planlagt reise til utlandet: vil det skje, potensielle vanskeligheter, reisens natur og effekter på fremtiden.'
  },
  'przeprowadzka_czas': {
    pl: 'Zastanawiasz się nad przeprowadzką? Poznaj korzyści, trudności i wpływ na życie prywatne.',
    en: 'Considering moving? Learn about the benefits, difficulties, and impact on your personal life.',
    de: 'Denken Sie über einen Umzug nach? Erfahren Sie mehr über die Vorteile, Schwierigkeiten und Auswirkungen auf Ihr Privatleben.',
    nl: 'Overweeg je te verhuizen? Leer over de voordelen, moeilijkheden en impact op je privéleven.',
    ru: 'Думаете о переезде? Узнайте о преимуществах, трудностях и влиянии на личную жизнь.',
    uk: 'Думаєте про переїзд? Дізнайтеся про переваги, труднощі та вплив на особисте життя.',
    pt: 'Considerando se mudar? Aprenda sobre os benefícios, dificuldades e impacto na sua vida pessoal.',
    it: 'Stai pensando di trasferirti? Scopri i vantaggi, le difficoltà e l\'impatto sulla tua vita personale.',
    es: 'Considerando mudarte? Aprende sobre los beneficios, dificultades e impacto en tu vida personal.',
    fr: 'Vous envisagez de déménager? Découvrez les avantages, les difficultés et l\'impact sur votre vie personnelle.',
    sv: 'Överväger du att flytta? Lär dig om fördelarna, svårigheterna och inverkan på ditt privatliv.',
    no: 'Vurderer du å flytte? Lær om fordelene, vanskelighetene og innvirkningen på privatlivet ditt.'
  },
  'podroz': {
    pl: 'Ogólna podróż: cel, przebieg drogi, korzyści, spotkania i finał podróży.',
    en: 'General journey: destination, travel progress, benefits, encounters, and journey\'s end.',
    de: 'Allgemeine Reise: Ziel, Reiseverlauf, Vorteile, Begegnungen und Reiseende.',
    nl: 'Algemene reis: bestemming, reisvoortgang, voordelen, ontmoetingen en einde van de reis.',
    ru: 'Общее путешествие: цель, ход поездки, выгоды, встречи и финал путешествия.',
    uk: 'Загальна подорож: мета, хід поїздки, вигоди, зустрічі та фінал подорожі.',
    pt: 'Viagem geral: destino, progresso da viagem, benefícios, encontros e fim da jornada.',
    it: 'Viaggio generale: destinazione, progresso del viaggio, benefici, incontri e fine del viaggio.',
    es: 'Viaje general: destino, progreso del viaje, beneficios, encuentros y fin del viaje.',
    fr: 'Voyage général: destination, progression du voyage, avantages, rencontres et fin du voyage.',
    sv: 'Allmän resa: destination, resframsteg, fördelar, möten och resans slut.',
    no: 'Generell reise: destinasjon, reisefremgang, fordeler, møter og reisens slutt.'
  },
  'podroz_sluzbowa': {
    pl: 'Podróż służbowa: potencjalne zagrożenia, błędy których unikać, główny cel i jak się zachowywać.',
    en: 'Business trip: potential dangers, mistakes to avoid, main purpose, and how to behave.',
    de: 'Geschäftsreise: potenzielle Gefahren, zu vermeidende Fehler, Hauptzweck und wie man sich verhalten sollte.',
    nl: 'Zakenreis: potentiële gevaren, te vermijden fouten, hoofddoel en hoe je je moet gedragen.',
    ru: 'Командировка: потенциальные опасности, ошибки которых следует избегать, главная цель и как себя вести.',
    uk: 'Відрядження: потенційні небезпеки, помилки яких слід уникати, головна мета і як себе поводити.',
    pt: 'Viagem de negócios: perigos potenciais, erros a evitar, propósito principal e como se comportar.',
    it: 'Viaggio d\'affari: pericoli potenziali, errori da evitare, scopo principale e come comportarsi.',
    es: 'Viaje de negocios: peligros potenciales, errores a evitar, propósito principal y cómo comportarse.',
    fr: 'Voyage d\'affaires: dangers potentiels, erreurs à éviter, objectif principal et comment se comporter.',
    sv: 'Affärsresa: potentiella faror, misstag att undvika, huvudsyfte och hur man bör uppföra sig.',
    no: 'Forretningsreise: potensielle farer, feil å unngå, hovedformål og hvordan man skal oppføre seg.'
  },
  'niespodziewana_podroz': {
    pl: 'Niespodziewana propozycja podróży? Dowiedz się czy warto jechać, jak przebiega droga i co zyskasz.',
    en: 'Unexpected travel offer? Find out if it\'s worth going, how the journey will unfold, and what you\'ll gain.',
    de: 'Unerwartetes Reiseangebot? Finden Sie heraus, ob es sich lohnt zu fahren, wie die Reise verlaufen wird und was Sie gewinnen.',
    nl: 'Onverwacht reisaanbod? Ontdek of het de moeite waard is om te gaan, hoe de reis zal verlopen en wat je zult winnen.',
    ru: 'Неожиданное предложение путешествия? Узнайте, стоит ли ехать, как пройдёт поездка и что вы получите.',
    uk: 'Несподівана пропозиція подорожі? Дізнайтеся, чи варто їхати, як пройде поїздка і що ви отримаєте.',
    pt: 'Oferta de viagem inesperada? Descubra se vale a pena ir, como a jornada se desenrolará e o que você ganhará.',
    it: 'Offerta di viaggio inaspettata? Scopri se vale la pena andare, come si svolgerà il viaggio e cosa guadagnerai.',
    es: 'Oferta de viaje inesperada? Descubre si vale la pena ir, cómo se desarrollará el viaje y qué ganarás.',
    fr: 'Offre de voyage inattendue? Découvrez si ça vaut le coup d\'y aller, comment le voyage se déroulera et ce que vous gagnerez.',
    sv: 'Oväntat reseerbjudande? Ta reda på om det är värt att åka, hur resan kommer att utvecklas och vad du kommer att vinna.',
    no: 'Uventet reisetilbud? Finn ut om det er verdt å dra, hvordan reisen vil forløpe og hva du vil vinne.'
  },
  // PROBLEMY
  'punkt_zwrotny': {
    pl: 'Stoisz przed punktem zwrotnym w życiu. Poznaj siły napędowe zmian, co wspiera sytuację i jaki będzie wynik.',
    en: 'You\'re facing a turning point in life. Learn about the driving forces of change, what supports the situation, and what the outcome will be.',
    de: 'Sie stehen vor einem Wendepunkt im Leben. Erfahren Sie mehr über die treibenden Kräfte des Wandels, was die Situation unterstützt und wie das Ergebnis sein wird.',
    nl: 'Je staat voor een keerpunt in je leven. Leer over de drijvende krachten van verandering, wat de situatie ondersteunt en wat het resultaat zal zijn.',
    ru: 'Вы стоите перед переломным моментом в жизни. Узнайте о движущих силах перемен, что поддерживает ситуацию и каким будет результат.',
    uk: 'Ви стоїте перед поворотним моментом у житті. Дізнайтеся про рушійні сили змін, що підтримує ситуацію і яким буде результат.',
    pt: 'Você está enfrentando um ponto de virada na vida. Aprenda sobre as forças motrizes da mudança, o que apoia a situação e qual será o resultado.',
    it: 'Stai affrontando un punto di svolta nella vita. Scopri le forze trainanti del cambiamento, cosa sostiene la situazione e quale sarà il risultato.',
    es: 'Estás enfrentando un punto de inflexión en la vida. Aprende sobre las fuerzas impulsoras del cambio, qué apoya la situación y cuál será el resultado.',
    fr: 'Vous faites face à un tournant dans la vie. Découvrez les forces motrices du changement, ce qui soutient la situation et quel sera le résultat.',
    sv: 'Du står inför en vändpunkt i livet. Lär dig om de drivande krafterna för förändring, vad som stöder situationen och vad resultatet kommer att bli.',
    no: 'Du står overfor et vendepunkt i livet. Lær om de drivende kreftene for endring, hva som støtter situasjonen og hva resultatet vil bli.'
  },
  'problem': {
    pl: 'Analiza problemu: korzenie z przeszłości, jak się zaczął, co przeszkadza lub pomaga, i jak się zakończy.',
    en: 'Problem analysis: roots from the past, how it started, what hinders or helps, and how it will end.',
    de: 'Problemanalyse: Wurzeln aus der Vergangenheit, wie es begann, was hindert oder hilft, und wie es enden wird.',
    nl: 'Probleemanalyse: wortels uit het verleden, hoe het begon, wat hindert of helpt, en hoe het zal eindigen.',
    ru: 'Анализ проблемы: корни из прошлого, как началось, что мешает или помогает, и как закончится.',
    uk: 'Аналіз проблеми: коріння з минулого, як почалося, що заважає або допомагає, і як закінчиться.',
    pt: 'Análise do problema: raízes do passado, como começou, o que atrapalha ou ajuda, e como vai terminar.',
    it: 'Analisi del problema: radici dal passato, come è iniziato, cosa ostacola o aiuta, e come finirà.',
    es: 'Análisis del problema: raíces del pasado, cómo empezó, qué obstaculiza o ayuda, y cómo terminará.',
    fr: 'Analyse du problème: racines du passé, comment ça a commencé, ce qui entrave ou aide, et comment ça se terminera.',
    sv: 'Problemanalys: rötter från det förflutna, hur det började, vad som hindrar eller hjälper, och hur det kommer att sluta.',
    no: 'Problemanalyse: røtter fra fortiden, hvordan det startet, hva som hindrer eller hjelper, og hvordan det vil ende.'
  },
  'dlaczego_pech': {
    pl: 'Czujesz się pechowy? Poznaj główną przyczynę, co robisz źle, zewnętrzne czynniki i jak odwrócić los.',
    en: 'Feeling unlucky? Learn the main cause, what you\'re doing wrong, external factors, and how to turn your luck around.',
    de: 'Fühlen Sie sich unglücklich? Erfahren Sie die Hauptursache, was Sie falsch machen, externe Faktoren und wie Sie Ihr Glück wenden können.',
    nl: 'Voel je je ongelukkig? Leer de hoofdoorzaak, wat je verkeerd doet, externe factoren en hoe je je geluk kunt keren.',
    ru: 'Чувствуете себя неудачником? Узнайте главную причину, что вы делаете неправильно, внешние факторы и как изменить судьбу.',
    uk: 'Відчуваєте себе невдахою? Дізнайтеся головну причину, що ви робите неправильно, зовнішні фактори і як змінити долю.',
    pt: 'Sentindo-se sem sorte? Aprenda a causa principal, o que está fazendo de errado, fatores externos e como virar sua sorte.',
    it: 'Ti senti sfortunato? Scopri la causa principale, cosa stai sbagliando, i fattori esterni e come cambiare la tua fortuna.',
    es: 'Te sientes sin suerte? Aprende la causa principal, qué estás haciendo mal, factores externos y cómo cambiar tu suerte.',
    fr: 'Vous vous sentez malchanceux? Découvrez la cause principale, ce que vous faites de mal, les facteurs externes et comment renverser votre chance.',
    sv: 'Känner du dig oturlig? Lär dig huvudorsaken, vad du gör fel, externa faktorer och hur du vänder din tur.',
    no: 'Føler du deg uheldig? Lær hovedårsaken, hva du gjør feil, eksterne faktorer og hvordan du snur flaksen din.'
  },
  'siedem_perel_izydy': {
    pl: 'Mistyczny rozkład Siedmiu Pereł Izydy: głębokie przyczyny problemu, jego rozwój, wpływ otoczenia i końcowy wynik.',
    en: 'Mystical Seven Pearls of Isis spread: deep causes of the problem, its development, environmental influence, and final outcome.',
    de: 'Mystischer Sieben Perlen der Isis Spread: tiefe Ursachen des Problems, seine Entwicklung, Umwelteinfluss und Endergebnis.',
    nl: 'Mystieke Zeven Parels van Isis spread: diepe oorzaken van het probleem, de ontwikkeling, invloed van de omgeving en eindresultaat.',
    ru: 'Мистический расклад Семь Жемчужин Изиды: глубокие причины проблемы, её развитие, влияние окружения и конечный результат.',
    uk: 'Містичний розклад Сім Перлин Ізіди: глибокі причини проблеми, її розвиток, вплив оточення та кінцевий результат.',
    pt: 'Tiragem mística das Sete Pérolas de Ísis: causas profundas do problema, seu desenvolvimento, influência ambiental e resultado final.',
    it: 'Stesa mistica delle Sette Perle di Iside: cause profonde del problema, il suo sviluppo, influenza ambientale e risultato finale.',
    es: 'Tirada mística de las Siete Perlas de Isis: causas profundas del problema, su desarrollo, influencia ambiental y resultado final.',
    fr: 'Tirage mystique des Sept Perles d\'Isis: causes profondes du problème, son développement, influence environnementale et résultat final.',
    sv: 'Mystisk Isis sju pärlor spridning: djupa orsaker till problemet, dess utveckling, miljöpåverkan och slutresultat.',
    no: 'Mystisk Isis syv perler spredning: dype årsaker til problemet, dets utvikling, miljøpåvirkning og sluttresultat.'
  },
  'jesli_sie_poddam': {
    pl: 'Myślisz o poddaniu się? Poznaj swój obecny stan emocjonalny, konsekwencje rezygnacji i ukrytą szansę blisko Ciebie.',
    en: 'Thinking of giving up? Learn about your current emotional state, consequences of giving up, and a hidden opportunity near you.',
    de: 'Denken Sie daran aufzugeben? Erfahren Sie mehr über Ihren aktuellen emotionalen Zustand, die Folgen des Aufgebens und eine versteckte Chance in Ihrer Nähe.',
    nl: 'Denk je erover op te geven? Leer over je huidige emotionele toestand, gevolgen van opgeven en een verborgen kans in je buurt.',
    ru: 'Думаете сдаться? Узнайте о своём текущем эмоциональном состоянии, последствиях отказа и скрытой возможности рядом.',
    uk: 'Думаєте здатися? Дізнайтеся про свій поточний емоційний стан, наслідки відмови та приховану можливість поруч.',
    pt: 'Pensando em desistir? Aprenda sobre seu estado emocional atual, consequências de desistir e uma oportunidade oculta perto de você.',
    it: 'Stai pensando di arrenderti? Scopri il tuo stato emotivo attuale, le conseguenze dell\'arrendersi e un\'opportunità nascosta vicino a te.',
    es: 'Pensando en rendirte? Aprende sobre tu estado emocional actual, consecuencias de rendirte y una oportunidad oculta cerca de ti.',
    fr: 'Vous pensez à abandonner? Découvrez votre état émotionnel actuel, les conséquences de l\'abandon et une opportunité cachée près de vous.',
    sv: 'Tänker du på att ge upp? Lär dig om ditt nuvarande känslomässiga tillstånd, konsekvenser av att ge upp och en dold möjlighet nära dig.',
    no: 'Tenker du på å gi opp? Lær om din nåværende følelsesmessige tilstand, konsekvenser av å gi opp og en skjult mulighet nær deg.'
  },
  'piramida': {
    pl: 'Rozkład Piramidy: główny problem, zewnętrzne wpływy, przeszkody, niezbędne działania i przewidywany rozwój sytuacji.',
    en: 'Pyramid spread: main problem, external influences, obstacles, necessary actions, and predicted development.',
    de: 'Pyramiden-Spread: Hauptproblem, externe Einflüsse, Hindernisse, notwendige Maßnahmen und vorhergesagte Entwicklung.',
    nl: 'Piramide spread: hoofdprobleem, externe invloeden, obstakels, noodzakelijke acties en voorspelde ontwikkeling.',
    ru: 'Расклад Пирамида: главная проблема, внешние влияния, препятствия, необходимые действия и предсказанное развитие.',
    uk: 'Розклад Піраміда: головна проблема, зовнішні впливи, перешкоди, необхідні дії та передбачений розвиток.',
    pt: 'Tiragem da Pirâmide: problema principal, influências externas, obstáculos, ações necessárias e desenvolvimento previsto.',
    it: 'Stesa della Piramide: problema principale, influenze esterne, ostacoli, azioni necessarie e sviluppo previsto.',
    es: 'Tirada de la Pirámide: problema principal, influencias externas, obstáculos, acciones necesarias y desarrollo previsto.',
    fr: 'Tirage de la Pyramide: problème principal, influences externes, obstacles, actions nécessaires et développement prévu.',
    sv: 'Pyramid spridning: huvudproblem, externa influenser, hinder, nödvändiga åtgärder och förutspådd utveckling.',
    no: 'Pyramide spredning: hovedproblem, eksterne påvirkninger, hindringer, nødvendige handlinger og forutsagt utvikling.'
  },
  'nieskonczonosc': {
    pl: 'Rozkład Nieskończoności: obecna sytuacja, nadzieje i obawy, przeszkody, rozwój, korzyści i ostateczny wynik.',
    en: 'Infinity spread: current situation, hopes and fears, obstacles, development, benefits, and final outcome.',
    de: 'Unendlichkeits-Spread: aktuelle Situation, Hoffnungen und Ängste, Hindernisse, Entwicklung, Vorteile und Endergebnis.',
    nl: 'Oneindigheid spread: huidige situatie, hoop en angsten, obstakels, ontwikkeling, voordelen en eindresultaat.',
    ru: 'Расклад Бесконечность: текущая ситуация, надежды и страхи, препятствия, развитие, выгоды и конечный результат.',
    uk: 'Розклад Нескінченність: поточна ситуація, надії та страхи, перешкоди, розвиток, вигоди та кінцевий результат.',
    pt: 'Tiragem do Infinito: situação atual, esperanças e medos, obstáculos, desenvolvimento, benefícios e resultado final.',
    it: 'Stesa dell\'Infinito: situazione attuale, speranze e paure, ostacoli, sviluppo, benefici e risultato finale.',
    es: 'Tirada del Infinito: situación actual, esperanzas y miedos, obstáculos, desarrollo, beneficios y resultado final.',
    fr: 'Tirage de l\'Infini: situation actuelle, espoirs et peurs, obstacles, développement, avantages et résultat final.',
    sv: 'Oändlighets spridning: nuvarande situation, hopp och rädslor, hinder, utveckling, fördelar och slutresultat.',
    no: 'Uendelig spredning: nåværende situasjon, håp og frykt, hindringer, utvikling, fordeler og sluttresultat.'
  },
  'dlaczego_nie_udaje': {
    pl: 'Dlaczego nic Ci się nie udaje? Poznaj główną przyczynę, błędy, co zmienić i jak odwrócić los.',
    en: 'Why is nothing working out for you? Learn the main cause, mistakes, what to change, and how to turn things around.',
    de: 'Warum klappt nichts für Sie? Erfahren Sie die Hauptursache, Fehler, was Sie ändern müssen und wie Sie die Dinge wenden können.',
    nl: 'Waarom lukt niets voor je? Leer de hoofdoorzaak, fouten, wat te veranderen en hoe je de zaken kunt keren.',
    ru: 'Почему у вас ничего не получается? Узнайте главную причину, ошибки, что изменить и как изменить ситуацию.',
    uk: 'Чому у вас нічого не виходить? Дізнайтеся головну причину, помилки, що змінити і як змінити ситуацію.',
    pt: 'Por que nada está funcionando para você? Aprenda a causa principal, erros, o que mudar e como virar a situação.',
    it: 'Perché niente funziona per te? Scopri la causa principale, gli errori, cosa cambiare e come cambiare le cose.',
    es: 'Por qué nada funciona para ti? Aprende la causa principal, errores, qué cambiar y cómo cambiar las cosas.',
    fr: 'Pourquoi rien ne marche pour vous? Découvrez la cause principale, les erreurs, ce qu\'il faut changer et comment renverser la situation.',
    sv: 'Varför fungerar ingenting för dig? Lär dig huvudorsaken, misstag, vad du ska ändra och hur du vänder på saker.',
    no: 'Hvorfor fungerer ingenting for deg? Lær hovedårsaken, feil, hva du skal endre og hvordan du snur ting rundt.'
  },
  // KARMICZNE
  'obciazenie_karma': {
    pl: 'Rozkład karmiczny: źródło problemów z przeszłości, wpływ karmy teraz, rady jak rozwiązać i wyniki wysiłków.',
    en: 'Karmic spread: source of problems from the past, how karma affects you now, advice on resolution, and results of efforts.',
    de: 'Karmischer Spread: Quelle der Probleme aus der Vergangenheit, wie Karma Sie jetzt beeinflusst, Ratschläge zur Lösung und Ergebnisse der Bemühungen.',
    nl: 'Karmische spread: bron van problemen uit het verleden, hoe karma je nu beïnvloedt, advies over oplossing en resultaten van inspanningen.',
    ru: 'Кармический расклад: источник проблем из прошлого, как карма влияет сейчас, советы по решению и результаты усилий.',
    uk: 'Кармічний розклад: джерело проблем з минулого, як карма впливає зараз, поради щодо вирішення та результати зусиль.',
    pt: 'Tiragem cármica: fonte de problemas do passado, como o karma afeta você agora, conselhos sobre resolução e resultados dos esforços.',
    it: 'Stesa karmica: fonte di problemi dal passato, come il karma ti influenza ora, consigli sulla risoluzione e risultati degli sforzi.',
    es: 'Tirada kármica: fuente de problemas del pasado, cómo el karma te afecta ahora, consejos sobre resolución y resultados de los esfuerzos.',
    fr: 'Tirage karmique: source des problèmes du passé, comment le karma vous affecte maintenant, conseils sur la résolution et résultats des efforts.',
    sv: 'Karmisk spridning: källa till problem från det förflutna, hur karma påverkar dig nu, råd om lösning och resultat av ansträngningar.',
    no: 'Karmisk spredning: kilde til problemer fra fortiden, hvordan karma påvirker deg nå, råd om løsning og resultater av innsats.'
  },
  'bramy_zycia': {
    pl: 'Bramy Życia: wpływ przeszłości, przeniesiona karma, prawdziwy cel życia, misja, tworzona karma i główne przeszkody.',
    en: 'Gates of Life: influence of the past, transferred karma, true life purpose, mission, karma being created, and main obstacles.',
    de: 'Tore des Lebens: Einfluss der Vergangenheit, übertragenes Karma, wahrer Lebenszweck, Mission, entstehendes Karma und Haupthindernisse.',
    nl: 'Poorten des Levens: invloed van het verleden, overgedragen karma, ware levensdoel, missie, karma dat wordt gecreëerd en belangrijkste obstakels.',
    ru: 'Врата Жизни: влияние прошлого, перенесённая карма, истинная цель жизни, миссия, создаваемая карма и главные препятствия.',
    uk: 'Брами Життя: вплив минулого, перенесена карма, справжня мета життя, місія, карма що створюється та головні перешкоди.',
    pt: 'Portões da Vida: influência do passado, karma transferido, verdadeiro propósito de vida, missão, karma sendo criado e principais obstáculos.',
    it: 'Porte della Vita: influenza del passato, karma trasferito, vero scopo della vita, missione, karma in creazione e ostacoli principali.',
    es: 'Puertas de la Vida: influencia del pasado, karma transferido, verdadero propósito de vida, misión, karma siendo creado y obstáculos principales.',
    fr: 'Portes de la Vie: influence du passé, karma transféré, vrai but de la vie, mission, karma en création et obstacles principaux.',
    sv: 'Livets portar: inflytande från det förflutna, överfört karma, sant livssyfte, mission, karma som skapas och huvudhinder.',
    no: 'Livets porter: innflytelse fra fortiden, overført karma, sant livsformål, misjon, karma som skapes og hovedhindringer.'
  },
  'poprzednie_wcielenie': {
    pl: 'Poprzednie wcielenie: wpływ wcieleń na teraźniejszość, powtarzające się motywy, okoliczności ostatniej inkarnacji i przeniesione lekcje.',
    en: 'Previous incarnation: influence of incarnations on the present, recurring themes, circumstances of the last incarnation, and transferred lessons.',
    de: 'Frühere Inkarnation: Einfluss der Inkarnationen auf die Gegenwart, wiederkehrende Themen, Umstände der letzten Inkarnation und übertragene Lektionen.',
    nl: 'Vorige incarnatie: invloed van incarnaties op het heden, terugkerende thema\'s, omstandigheden van de laatste incarnatie en overgedragen lessen.',
    ru: 'Предыдущее воплощение: влияние воплощений на настоящее, повторяющиеся темы, обстоятельства последней инкарнации и перенесённые уроки.',
    uk: 'Попереднє втілення: вплив втілень на сьогодення, повторювані теми, обставини останньої інкарнації та перенесені уроки.',
    pt: 'Encarnação anterior: influência das encarnações no presente, temas recorrentes, circunstâncias da última encarnação e lições transferidas.',
    it: 'Incarnazione precedente: influenza delle incarnazioni sul presente, temi ricorrenti, circostanze dell\'ultima incarnazione e lezioni trasferite.',
    es: 'Encarnación anterior: influencia de las encarnaciones en el presente, temas recurrentes, circunstancias de la última encarnación y lecciones transferidas.',
    fr: 'Incarnation précédente: influence des incarnations sur le présent, thèmes récurrents, circonstances de la dernière incarnation et leçons transférées.',
    sv: 'Tidigare inkarnation: inkarnationernas inflytande på nutiden, återkommande teman, omständigheter kring den senaste inkarnationen och överförda lektioner.',
    no: 'Tidligere inkarnasjon: innflytelse av inkarnasjoner på nåtiden, tilbakevendende temaer, omstendigheter rundt den siste inkarnasjonen og overførte leksjoner.'
  },
  // OSOBOWOŚĆ
  'triada': {
    pl: 'Triada: Twoje obecne skupienie, wpływ przeszłości, nadchodzące zmiany, cechy intelektualne i temperament.',
    en: 'Triad: your current focus, influence of the past, upcoming changes, intellectual traits, and temperament.',
    de: 'Triade: Ihr aktueller Fokus, Einfluss der Vergangenheit, bevorstehende Veränderungen, intellektuelle Eigenschaften und Temperament.',
    nl: 'Triade: je huidige focus, invloed van het verleden, aankomende veranderingen, intellectuele eigenschappen en temperament.',
    ru: 'Триада: ваш текущий фокус, влияние прошлого, предстоящие изменения, интеллектуальные черты и темперамент.',
    uk: 'Тріада: ваш поточний фокус, вплив минулого, майбутні зміни, інтелектуальні риси та темперамент.',
    pt: 'Tríade: seu foco atual, influência do passado, mudanças futuras, traços intelectuais e temperamento.',
    it: 'Triade: il tuo focus attuale, influenza del passato, cambiamenti in arrivo, tratti intellettuali e temperamento.',
    es: 'Tríada: tu enfoque actual, influencia del pasado, cambios próximos, rasgos intelectuales y temperamento.',
    fr: 'Triade: votre focus actuel, influence du passé, changements à venir, traits intellectuels et tempérament.',
    sv: 'Triad: ditt nuvarande fokus, inflytande från det förflutna, kommande förändringar, intellektuella egenskaper och temperament.',
    no: 'Triade: ditt nåværende fokus, innflytelse fra fortiden, kommende endringer, intellektuelle egenskaper og temperament.'
  },
  'przyszlosc': {
    pl: 'Rozkład Przyszłości: wpływ przeszłości, niedawne wydarzenia, obecny stan, przyszłe perspektywy i daleka przyszłość.',
    en: 'Future spread: influence of the past, recent events, current state, future prospects, and distant future.',
    de: 'Zukunfts-Spread: Einfluss der Vergangenheit, jüngste Ereignisse, aktueller Zustand, Zukunftsaussichten und ferne Zukunft.',
    nl: 'Toekomst spread: invloed van het verleden, recente gebeurtenissen, huidige staat, toekomstperspectieven en verre toekomst.',
    ru: 'Расклад Будущее: влияние прошлого, недавние события, текущее состояние, перспективы и далёкое будущее.',
    uk: 'Розклад Майбутнє: вплив минулого, недавні події, поточний стан, перспективи та далеке майбутнє.',
    pt: 'Tiragem do Futuro: influência do passado, eventos recentes, estado atual, perspectivas futuras e futuro distante.',
    it: 'Stesa del Futuro: influenza del passato, eventi recenti, stato attuale, prospettive future e futuro lontano.',
    es: 'Tirada del Futuro: influencia del pasado, eventos recientes, estado actual, perspectivas futuras y futuro distante.',
    fr: 'Tirage du Futur: influence du passé, événements récents, état actuel, perspectives futures et futur lointain.',
    sv: 'Framtids spridning: inflytande från det förflutna, senaste händelser, nuvarande tillstånd, framtidsutsikter och avlägsen framtid.',
    no: 'Fremtids spredning: innflytelse fra fortiden, nylige hendelser, nåværende tilstand, fremtidsutsikter og fjern fremtid.'
  },
  'kabalistyczny_krzyz': {
    pl: 'Kabalistyczny Krzyż: Twój wewnętrzny stan, wpływ doświadczeń, jak widzą Cię inni, możliwości i długoterminowe trendy.',
    en: 'Kabbalistic Cross: your inner state, influence of experiences, how others see you, opportunities, and long-term trends.',
    de: 'Kabbalistisches Kreuz: Ihr innerer Zustand, Einfluss von Erfahrungen, wie andere Sie sehen, Möglichkeiten und langfristige Trends.',
    nl: 'Kabbalistisch Kruis: je innerlijke staat, invloed van ervaringen, hoe anderen je zien, kansen en langetermijntrends.',
    ru: 'Каббалистический Крест: ваше внутреннее состояние, влияние опыта, как вас видят другие, возможности и долгосрочные тенденции.',
    uk: 'Кабалістичний Хрест: ваш внутрішній стан, вплив досвіду, як вас бачать інші, можливості та довгострокові тенденції.',
    pt: 'Cruz Cabalística: seu estado interior, influência de experiências, como os outros te veem, oportunidades e tendências de longo prazo.',
    it: 'Croce Cabbalistica: il tuo stato interiore, influenza delle esperienze, come gli altri ti vedono, opportunità e tendenze a lungo termine.',
    es: 'Cruz Cabalística: tu estado interior, influencia de experiencias, cómo te ven los demás, oportunidades y tendencias a largo plazo.',
    fr: 'Croix Kabbalistique: votre état intérieur, influence des expériences, comment les autres vous voient, opportunités et tendances à long terme.',
    sv: 'Kabbalistiskt kors: ditt inre tillstånd, inflytande av erfarenheter, hur andra ser dig, möjligheter och långsiktiga trender.',
    no: 'Kabbalistisk kors: din indre tilstand, innflytelse av erfaringer, hvordan andre ser deg, muligheter og langsiktige trender.'
  },
  'prokrastynacja': {
    pl: 'Prosty rozkład o prokrastynacji: dlaczego odkładasz sprawy na później i jak odzyskać motywację.',
    en: 'Simple procrastination spread: why you put things off and how to regain motivation.',
    de: 'Einfacher Prokrastinations-Spread: warum Sie Dinge aufschieben und wie Sie die Motivation wiedererlangen.',
    nl: 'Eenvoudige uitstel spread: waarom je dingen uitstelt en hoe je motivatie terugkrijgt.',
    ru: 'Простой расклад о прокрастинации: почему вы откладываете дела и как вернуть мотивацию.',
    uk: 'Простий розклад про прокрастинацію: чому ви відкладаєте справи і як повернути мотивацію.',
    pt: 'Tiragem simples sobre procrastinação: por que você adia as coisas e como recuperar a motivação.',
    it: 'Stesa semplice sulla procrastinazione: perché rimandi le cose e come ritrovare la motivazione.',
    es: 'Tirada simple sobre procrastinación: por qué pospones las cosas y cómo recuperar la motivación.',
    fr: 'Tirage simple sur la procrastination: pourquoi vous repoussez les choses et comment retrouver la motivation.',
    sv: 'Enkel uppskjutnings spridning: varför du skjuter upp saker och hur du återfår motivation.',
    no: 'Enkel utsettelse spredning: hvorfor du utsetter ting og hvordan du gjenvinner motivasjon.'
  },
  'siedem_czakr': {
    pl: 'Siedem Czakr: Twoje ideały, kluczowe kwestie, sposoby osiągania celów, stan emocjonalny, zdrowie i energia.',
    en: 'Seven Chakras: your ideals, key issues, ways to achieve goals, emotional state, health, and energy.',
    de: 'Sieben Chakren: Ihre Ideale, Schlüsselthemen, Wege zur Zielerreichung, emotionaler Zustand, Gesundheit und Energie.',
    nl: 'Zeven Chakra\'s: je idealen, belangrijke kwesties, manieren om doelen te bereiken, emotionele staat, gezondheid en energie.',
    ru: 'Семь Чакр: ваши идеалы, ключевые вопросы, способы достижения целей, эмоциональное состояние, здоровье и энергия.',
    uk: 'Сім Чакр: ваші ідеали, ключові питання, способи досягнення цілей, емоційний стан, здоров\'я та енергія.',
    pt: 'Sete Chakras: seus ideais, questões-chave, maneiras de atingir metas, estado emocional, saúde e energia.',
    it: 'Sette Chakra: i tuoi ideali, questioni chiave, modi per raggiungere obiettivi, stato emotivo, salute ed energia.',
    es: 'Siete Chakras: tus ideales, cuestiones clave, maneras de lograr metas, estado emocional, salud y energía.',
    fr: 'Sept Chakras: vos idéaux, questions clés, façons d\'atteindre les objectifs, état émotionnel, santé et énergie.',
    sv: 'Sju Chakran: dina ideal, nyckelfrågor, sätt att uppnå mål, känslomässigt tillstånd, hälsa och energi.',
    no: 'Syv Chakraer: dine idealer, nøkkelspørsmål, måter å nå mål, følelsesmessig tilstand, helse og energi.'
  },
  // EDUKACJA
  'romb_merkurego': {
    pl: 'Romb Merkurego: sukces w edukacji, ukryte talenty, unikanie problemów, przeszkody i realizacja pomysłów.',
    en: 'Mercury\'s Rhombus: success in education, hidden talents, avoiding problems, obstacles, and implementing ideas.',
    de: 'Merkurs Rhombus: Erfolg in der Bildung, verborgene Talente, Probleme vermeiden, Hindernisse und Ideen umsetzen.',
    nl: 'Mercurius\' Ruit: succes in onderwijs, verborgen talenten, problemen vermijden, obstakels en ideeën implementeren.',
    ru: 'Ромб Меркурия: успех в образовании, скрытые таланты, избежание проблем, препятствия и реализация идей.',
    uk: 'Ромб Меркурія: успіх в освіті, приховані таланти, уникнення проблем, перешкоди та реалізація ідей.',
    pt: 'Losango de Mercúrio: sucesso na educação, talentos ocultos, evitar problemas, obstáculos e implementar ideias.',
    it: 'Rombo di Mercurio: successo nell\'istruzione, talenti nascosti, evitare problemi, ostacoli e implementare idee.',
    es: 'Rombo de Mercurio: éxito en educación, talentos ocultos, evitar problemas, obstáculos e implementar ideas.',
    fr: 'Losange de Mercure: succès dans l\'éducation, talents cachés, éviter les problèmes, obstacles et mettre en œuvre des idées.',
    sv: 'Merkurius romb: framgång i utbildning, dolda talanger, undvika problem, hinder och implementera idéer.',
    no: 'Merkurs rombe: suksess i utdanning, skjulte talenter, unngå problemer, hindringer og implementere ideer.'
  },
  'rozwoj_intelektualny': {
    pl: 'Rozwój intelektualny: potencjał w naukach humanistycznych, ścisłych i przyrodniczych, najlepszy styl uczenia się.',
    en: 'Intellectual development: potential in humanities, sciences, and natural sciences, best learning style.',
    de: 'Intellektuelle Entwicklung: Potenzial in Geisteswissenschaften, exakten Wissenschaften und Naturwissenschaften, bester Lernstil.',
    nl: 'Intellectuele ontwikkeling: potentieel in geesteswetenschappen, exacte wetenschappen en natuurwetenschappen, beste leerstijl.',
    ru: 'Интеллектуальное развитие: потенциал в гуманитарных, точных и естественных науках, лучший стиль обучения.',
    uk: 'Інтелектуальний розвиток: потенціал в гуманітарних, точних та природничих науках, найкращий стиль навчання.',
    pt: 'Desenvolvimento intelectual: potencial em humanidades, ciências exatas e naturais, melhor estilo de aprendizagem.',
    it: 'Sviluppo intellettuale: potenziale nelle scienze umane, esatte e naturali, miglior stile di apprendimento.',
    es: 'Desarrollo intelectual: potencial en humanidades, ciencias exactas y naturales, mejor estilo de aprendizaje.',
    fr: 'Développement intellectuel: potentiel en sciences humaines, exactes et naturelles, meilleur style d\'apprentissage.',
    sv: 'Intellektuell utveckling: potential inom humaniora, exakta vetenskaper och naturvetenskap, bästa inlärningsstil.',
    no: 'Intellektuell utvikling: potensial i humaniora, eksakte vitenskaper og naturvitenskap, beste læringsstil.'
  },
  'mistyczny_krag_neptuna': {
    pl: 'Mistyczny Krąg Neptuna: odpowiednie miejsce nauki ezoterycznej, zdolności ezoteryczne, intuicja, energia do praktyk i ezoteryka jako zawód.',
    en: 'Mystical Circle of Neptune: suitable place for esoteric learning, esoteric abilities, intuition, energy for practices, and esotericism as a profession.',
    de: 'Mystischer Kreis des Neptun: geeigneter Ort für esoterisches Lernen, esoterische Fähigkeiten, Intuition, Energie für Praktiken und Esoterik als Beruf.',
    nl: 'Mystieke Cirkel van Neptunus: geschikte plaats voor esoterisch leren, esoterische vermogens, intuïtie, energie voor praktijken en esoterie als beroep.',
    ru: 'Мистический Круг Нептуна: подходящее место для эзотерического обучения, эзотерические способности, интуиция, энергия для практик и эзотерика как профессия.',
    uk: 'Містичне Коло Нептуна: підходяще місце для езотеричного навчання, езотеричні здібності, інтуїція, енергія для практик та езотерика як професія.',
    pt: 'Círculo Místico de Netuno: lugar adequado para aprendizado esotérico, habilidades esotéricas, intuição, energia para práticas e esoterismo como profissão.',
    it: 'Cerchio Mistico di Nettuno: luogo adatto per l\'apprendimento esoterico, abilità esoteriche, intuizione, energia per le pratiche e esoterismo come professione.',
    es: 'Círculo Místico de Neptuno: lugar adecuado para el aprendizaje esotérico, habilidades esotéricas, intuición, energía para prácticas y esoterismo como profesión.',
    fr: 'Cercle Mystique de Neptune: lieu approprié pour l\'apprentissage ésotérique, capacités ésotériques, intuition, énergie pour les pratiques et ésotérisme comme profession.',
    sv: 'Mystiska cirkeln av Neptunus: lämplig plats för esoteriskt lärande, esoteriska förmågor, intuition, energi för praktiker och esoterism som yrke.',
    no: 'Mystisk sirkel av Neptun: egnet sted for esoterisk læring, esoteriske evner, intuisjon, energi for praksiser og esoterisme som yrke.'
  }
};

// Helper function to get translated spread description
export function getTranslatedSpreadDescription(spreadId: string, language: Language): string {
  const descriptions = spreadDescriptionTranslations[spreadId];
  if (descriptions) {
    return descriptions[language] || descriptions.en || descriptions.pl || '';
  }
  return '';
}

// UI labels for SpreadView
export const spreadUITranslations: Record<string, Record<Language, string>> = {
  'aboutThisSpread': { pl: 'O tym rozkładzie', en: 'About this spread', de: 'Über diesen Spread', nl: 'Over deze spread', ru: 'Об этом раскладе', uk: 'Про цей розклад', pt: 'Sobre esta tiragem', it: 'Informazioni su questa stesa', es: 'Sobre esta tirada', fr: 'À propos de ce tirage', sv: 'Om denna spridning', no: 'Om denne spredningen' },
  'startReading': { pl: 'Rozpocznij rozkład', en: 'Start reading', de: 'Lesung starten', nl: 'Begin met lezen', ru: 'Начать расклад', uk: 'Почати розклад', pt: 'Iniciar leitura', it: 'Inizia la lettura', es: 'Comenzar lectura', fr: 'Commencer la lecture', sv: 'Börja läsning', no: 'Start lesing' },
  'askQuestion': { pl: 'Określ swoją intencję', en: 'Set your intention', de: 'Legen Sie Ihre Absicht fest', nl: 'Stel je intentie', ru: 'Определите своё намерение', uk: 'Визначте свій намір', pt: 'Defina sua intenção', it: 'Definisci la tua intenzione', es: 'Define tu intención', fr: 'Définissez votre intention', sv: 'Ställ in din avsikt', no: 'Sett din intensjon' },
  'focusIntention': { pl: 'Skoncentruj się na swojej intencji', en: 'Focus on your intention', de: 'Konzentrieren Sie sich auf Ihre Absicht', nl: 'Focus op je intentie', ru: 'Сосредоточьтесь на своём намерении', uk: 'Зосередьтеся на своєму намірі', pt: 'Concentre-se em sua intenção', it: 'Concentrati sulla tua intenzione', es: 'Concéntrate en tu intención', fr: 'Concentrez-vous sur votre intention', sv: 'Fokusera på din avsikt', no: 'Fokuser på din intensjon' },
  'questionPlaceholder': { pl: 'Opisz swoją intencję na ten rozkład...', en: 'Describe your intention for this spread...', de: 'Beschreiben Sie Ihre Absicht für diese Legung...', nl: 'Beschrijf je intentie voor deze spread...', ru: 'Опишите своё намерение для этого расклада...', uk: 'Опишіть свій намір для цього розкладу...', pt: 'Descreva sua intenção para esta tiragem...', it: 'Descrivi la tua intenzione per questa stesa...', es: 'Describe tu intención para esta tirada...', fr: 'Décrivez votre intention pour ce tirage...', sv: 'Beskriv din avsikt för denna spridning...', no: 'Beskriv din intensjon for denne spredningen...' },
  'positionsInSpread': { pl: 'Pozycje w rozkładzie', en: 'Positions in spread', de: 'Positionen im Spread', nl: 'Posities in de spread', ru: 'Позиции в раскладе', uk: 'Позиції в розкладі', pt: 'Posições na tiragem', it: 'Posizioni nella stesa', es: 'Posiciones en la tirada', fr: 'Positions dans le tirage', sv: 'Positioner i spridningen', no: 'Posisjoner i spredningen' },
  'next': { pl: 'Dalej', en: 'Next', de: 'Weiter', nl: 'Volgende', ru: 'Далее', uk: 'Далі', pt: 'Próximo', it: 'Avanti', es: 'Siguiente', fr: 'Suivant', sv: 'Nästa', no: 'Neste' },
  'chooseMentor': { pl: 'Wybierz Przewodnika Duchowego', en: 'Choose a Spiritual Guide', de: 'Wählen Sie einen spirituellen Führer', nl: 'Kies een spirituele gids', ru: 'Выберите духовного наставника', uk: 'Виберіть духовного наставника', pt: 'Escolha um Guia Espiritual', it: 'Scegli una Guida Spirituale', es: 'Elige un Guía Espiritual', fr: 'Choisissez un Guide Spirituel', sv: 'Välj en andlig guide', no: 'Velg en åndelig veileder' },
  'mentorUniqueStyle': { pl: 'Każdy Przewodnik ma unikalny sposób odczytywania kart', en: 'Each Guide has a unique way of reading cards', de: 'Jeder Führer hat eine einzigartige Art, Karten zu lesen', nl: 'Elke gids heeft een unieke manier om kaarten te lezen', ru: 'У каждого наставника уникальный способ чтения карт', uk: 'Кожен наставник має унікальний спосіб читання карт', pt: 'Cada Guia tem uma forma única de ler as cartas', it: 'Ogni Guida ha un modo unico di leggere le carte', es: 'Cada Guía tiene una forma única de leer las cartas', fr: 'Chaque Guide a une façon unique de lire les cartes', sv: 'Varje guide har ett unikt sätt att läsa kort', no: 'Hver veileder har en unik måte å lese kort på' },
  'proceedToCards': { pl: 'Przejdź do kart', en: 'Proceed to cards', de: 'Zu den Karten', nl: 'Ga naar kaarten', ru: 'Перейти к картам', uk: 'Перейти до карт', pt: 'Ir para as cartas', it: 'Vai alle carte', es: 'Ir a las cartas', fr: 'Aller aux cartes', sv: 'Gå till korten', no: 'Gå til kortene' },
  'prepareYourself': { pl: 'Przygotuj się', en: 'Prepare yourself', de: 'Bereiten Sie sich vor', nl: 'Bereid je voor', ru: 'Приготовьтесь', uk: 'Приготуйтеся', pt: 'Prepare-se', it: 'Preparati', es: 'Prepárate', fr: 'Préparez-vous', sv: 'Förbered dig', no: 'Forbered deg' },
  'closeEyes': { pl: 'Zamknij oczy, weź głęboki oddech i skoncentruj się na swojej intencji', en: 'Close your eyes, take a deep breath and focus on your intention', de: 'Schließen Sie die Augen, atmen Sie tief ein und konzentrieren Sie sich auf Ihre Absicht', nl: 'Sluit je ogen, haal diep adem en concentreer je op je intentie', ru: 'Закройте глаза, сделайте глубокий вдох и сосредоточьтесь на своём намерении', uk: 'Закрийте очі, зробіть глибокий вдих і зосередьтеся на своєму намірі', pt: 'Feche os olhos, respire fundo e concentre-se na sua intenção', it: 'Chiudi gli occhi, fai un respiro profondo e concentrati sulla tua intenzione', es: 'Cierra los ojos, respira profundo y concéntrate en tu intención', fr: 'Fermez les yeux, respirez profondément et concentrez-vous sur votre intention', sv: 'Stäng ögonen, ta ett djupt andetag och fokusera på din avsikt', no: 'Lukk øynene, ta et dypt pust og fokuser på intensjonen din' },
  'revealCards': { pl: 'Odkryj', en: 'Reveal', de: 'Aufdecken', nl: 'Onthul', ru: 'Открыть', uk: 'Відкрити', pt: 'Revelar', it: 'Rivela', es: 'Revelar', fr: 'Révéler', sv: 'Avslöja', no: 'Avslør' },
  'cards': { pl: 'kart', en: 'cards', de: 'Karten', nl: 'kaarten', ru: 'карт', uk: 'карт', pt: 'cartas', it: 'carte', es: 'cartas', fr: 'cartes', sv: 'kort', no: 'kort' },
  'yourCards': { pl: 'Twoje karty', en: 'Your cards', de: 'Deine Karten', nl: 'Jouw kaarten', ru: 'Ваши карты', uk: 'Ваші карти', pt: 'Suas cartas', it: 'Le tue carte', es: 'Tus cartas', fr: 'Vos cartes', sv: 'Dina kort', no: 'Dine kort' },
  'touchToReveal': { pl: 'Dotknij kartę, aby ją odkryć', en: 'Touch a card to reveal it', de: 'Berühren Sie eine Karte, um sie aufzudecken', nl: 'Raak een kaart aan om te onthullen', ru: 'Коснитесь карты, чтобы открыть', uk: 'Торкніться карти, щоб відкрити', pt: 'Toque em uma carta para revelá-la', it: 'Tocca una carta per rivelarla', es: 'Toca una carta para revelarla', fr: 'Touchez une carte pour la révéler', sv: 'Tryck på ett kort för att avslöja det', no: 'Trykk på et kort for å avsløre det' },
  'revealAll': { pl: 'Odkryj wszystkie', en: 'Reveal all', de: 'Alle aufdecken', nl: 'Onthul alle', ru: 'Открыть все', uk: 'Відкрити всі', pt: 'Revelar todas', it: 'Rivela tutte', es: 'Revelar todas', fr: 'Révéler toutes', sv: 'Avslöja alla', no: 'Avslør alle' },
  'revealNext': { pl: 'Odkryj następną', en: 'Reveal next', de: 'Nächste aufdecken', nl: 'Volgende onthullen', ru: 'Открыть следующую', uk: 'Відкрити наступну', pt: 'Revelar próxima', it: 'Rivela prossima', es: 'Revelar siguiente', fr: 'Révéler suivante', sv: 'Avslöja nästa', no: 'Avslør neste' },
  'startInterpretation': { pl: 'Rozpocznij interpretację', en: 'Start interpretation', de: 'Interpretation starten', nl: 'Start interpretatie', ru: 'Начать интерпретацию', uk: 'Почати інтерпретацію', pt: 'Iniciar interpretação', it: 'Inizia interpretazione', es: 'Iniciar interpretación', fr: 'Commencer l\'interprétation', sv: 'Starta tolkning', no: 'Start tolkning' },
  'spiritualGuide': { pl: 'Przewodnik Duchowy', en: 'Spiritual Guide', de: 'Spiritueller Führer', nl: 'Spirituele gids', ru: 'Духовный наставник', uk: 'Духовний наставник', pt: 'Guia Espiritual', it: 'Guida Spirituale', es: 'Guía Espiritual', fr: 'Guide Spirituel', sv: 'Andlig guide', no: 'Åndelig veileder' },
  'askFollowUp': { pl: 'Zadaj dodatkowe pytanie...', en: 'Ask a follow-up question...', de: 'Stellen Sie eine Folgefrage...', nl: 'Stel een vervolgvraag...', ru: 'Задайте дополнительный вопрос...', uk: 'Задайте додаткове питання...', pt: 'Faça uma pergunta de acompanhamento...', it: 'Fai una domanda di follow-up...', es: 'Haz una pregunta de seguimiento...', fr: 'Posez une question de suivi...', sv: 'Ställ en uppföljningsfråga...', no: 'Still et oppfølgingsspørsmål...' },
  'newSpread': { pl: 'Nowy rozkład', en: 'New spread', de: 'Neuer Spread', nl: 'Nieuwe spread', ru: 'Новый расклад', uk: 'Новий розклад', pt: 'Nova tiragem', it: 'Nuova stesa', es: 'Nueva tirada', fr: 'Nouveau tirage', sv: 'Ny spridning', no: 'Ny spredning' },
  'saveToJournal': { pl: 'Zapisz do dziennika', en: 'Save to journal', de: 'Im Tagebuch speichern', nl: 'Opslaan in dagboek', ru: 'Сохранить в дневник', uk: 'Зберегти в щоденник', pt: 'Salvar no diário', it: 'Salva nel diario', es: 'Guardar en diario', fr: 'Enregistrer dans le journal', sv: 'Spara i dagboken', no: 'Lagre i dagboken' },
  'saved': { pl: 'Zapisano', en: 'Saved', de: 'Gespeichert', nl: 'Opgeslagen', ru: 'Сохранено', uk: 'Збережено', pt: 'Salvo', it: 'Salvato', es: 'Guardado', fr: 'Enregistré', sv: 'Sparat', no: 'Lagret' },
  'generalQuestion': { pl: 'Ogólna intencja', en: 'General intention', de: 'Allgemeine Absicht', nl: 'Algemene intentie', ru: 'Общее намерение', uk: 'Загальний намір', pt: 'Intenção geral', it: 'Intenzione generale', es: 'Intención general', fr: 'Intention générale', sv: 'Allmän avsikt', no: 'Generell intensjon' },
  'position': { pl: 'Pozycja', en: 'Position', de: 'Position', nl: 'Positie', ru: 'Позиция', uk: 'Позиція', pt: 'Posição', it: 'Posizione', es: 'Posición', fr: 'Position', sv: 'Position', no: 'Posisjon' },
  'yourFollowUp': { pl: 'Twoje dodatkowe pytanie:', en: 'Your follow-up question:', de: 'Ihre Folgefrage:', nl: 'Uw vervolgvraag:', ru: 'Ваш дополнительный вопрос:', uk: 'Ваше додаткове питання:', pt: 'Sua pergunta de acompanhamento:', it: 'La tua domanda di follow-up:', es: 'Tu pregunta de seguimiento:', fr: 'Votre question de suivi:', sv: 'Din uppföljningsfråga:', no: 'Ditt oppfølgingsspørsmål:' },
  'spreadSaved': { pl: 'Rozkład został zapisany w dzienniku', en: 'Spread saved to journal', de: 'Spread im Tagebuch gespeichert', nl: 'Spread opgeslagen in dagboek', ru: 'Расклад сохранён в дневнике', uk: 'Розклад збережено в щоденнику', pt: 'Tiragem salva no diário', it: 'Stesa salvata nel diario', es: 'Tirada guardada en diario', fr: 'Tirage enregistré dans le journal', sv: 'Spridning sparad i dagboken', no: 'Spredning lagret i dagboken' },
  'drawCards': { pl: 'Wylosuj', en: 'Draw', de: 'Ziehen', nl: 'Trek', ru: 'Вытянуть', uk: 'Витягнути', pt: 'Tirar', it: 'Pesca', es: 'Sacar', fr: 'Tirer', sv: 'Dra', no: 'Trekk' },
  'cardsRevealing': { pl: 'Karty są odkrywane...', en: 'Cards are being revealed...', de: 'Karten werden aufgedeckt...', nl: 'Kaarten worden onthuld...', ru: 'Карты раскрываются...', uk: 'Карти розкриваються...', pt: 'As cartas estão sendo reveladas...', it: 'Le carte stanno per essere rivelate...', es: 'Las cartas se están revelando...', fr: 'Les cartes sont révélées...', sv: 'Korten avslöjas...', no: 'Kortene avsløres...' },
  'allCardsRevealed': { pl: 'Wszystkie karty odkryte', en: 'All cards revealed', de: 'Alle Karten aufgedeckt', nl: 'Alle kaarten onthuld', ru: 'Все карты раскрыты', uk: 'Всі карти розкриті', pt: 'Todas as cartas reveladas', it: 'Tutte le carte rivelate', es: 'Todas las cartas reveladas', fr: 'Toutes les cartes révélées', sv: 'Alla kort avslöjade', no: 'Alle kort avslørt' },
  'revealing': { pl: 'Odkrywanie', en: 'Revealing', de: 'Aufdecken', nl: 'Onthullen', ru: 'Раскрытие', uk: 'Розкриття', pt: 'Revelando', it: 'Rivelando', es: 'Revelando', fr: 'Révélation', sv: 'Avslöjar', no: 'Avslører' },
  'validatingIntention': { pl: 'Sprawdzam intencję...', en: 'Validating intention...', de: 'Absicht wird überprüft...', nl: 'Intentie wordt gecontroleerd...', ru: 'Проверка намерения...', uk: 'Перевірка наміру...', pt: 'Validando intenção...', it: 'Verifica dell\'intenzione...', es: 'Validando intención...', fr: 'Validation de l\'intention...', sv: 'Validerar avsikt...', no: 'Validerer intensjon...' },
  'intentionInvalid': { pl: 'Intencja wymaga poprawy', en: 'Intention needs improvement', de: 'Absicht muss verbessert werden', nl: 'Intentie moet verbeterd worden', ru: 'Намерение требует улучшения', uk: 'Намір потребує покращення', pt: 'Intenção precisa melhorar', it: 'L\'intenzione ha bisogno di miglioramenti', es: 'La intención necesita mejora', fr: 'L\'intention doit être améliorée', sv: 'Avsikten behöver förbättras', no: 'Intensjonen trenger forbedring' },
  'intentionValid': { pl: 'Intencja zaakceptowana', en: 'Intention accepted', de: 'Absicht akzeptiert', nl: 'Intentie geaccepteerd', ru: 'Намерение принято', uk: 'Намір прийнято', pt: 'Intenção aceita', it: 'Intenzione accettata', es: 'Intención aceptada', fr: 'Intention acceptée', sv: 'Avsikt accepterad', no: 'Intensjon akseptert' },
};

// Helper function to get translated category
export function getTranslatedCategory(categoryId: string, language: Language) {
  const translation = categoryTranslations[categoryId];
  if (translation) {
    return translation[language] || translation.en;
  }
  return { name: categoryId, description: '' };
}

// Combined spread name translations (existing + new)
const allSpreadNameTranslations = {
  ...spreadNameTranslations,
  ...newSpreadNameTranslations,
};

// Helper function to get translated spread name
export function getTranslatedSpreadName(spreadId: string, language: Language, fallback: string) {
  const translation = allSpreadNameTranslations[spreadId];
  if (translation) {
    return translation[language] || translation.en || fallback;
  }
  return fallback;
}

// Helper function to get UI translation
export function getSpreadUI(key: string, language: Language): string {
  const translation = spreadUITranslations[key];
  if (translation) {
    return translation[language] || translation.en || key;
  }
  return key;
}
