import { Language } from '@/contexts/LanguageContext';

// Card name translations for Major Arcana
export const majorArcanaTranslations: Record<string, Record<Language, { name: string; keywords: string[]; upright: string; reversed: string }>> = {
  'the_fool': {
    pl: { name: 'Głupiec', keywords: ['nowy początek', 'spontaniczność', 'wolność', 'niewinność'], upright: 'Nowy etap życia, otwartość na przygody, spontaniczność, wiara w siebie', reversed: 'Nieodpowiedzialność, brak planu, naiwność, ryzykowne decyzje' },
    en: { name: 'The Fool', keywords: ['new beginnings', 'spontaneity', 'freedom', 'innocence'], upright: 'A new stage in life, openness to adventures, spontaneity, self-confidence', reversed: 'Irresponsibility, lack of plan, naivety, risky decisions' },
    de: { name: 'Der Narr', keywords: ['Neuanfang', 'Spontaneität', 'Freiheit', 'Unschuld'], upright: 'Neuer Lebensabschnitt, Offenheit für Abenteuer, Spontaneität, Selbstvertrauen', reversed: 'Verantwortungslosigkeit, Planlosigkeit, Naivität, riskante Entscheidungen' },
    nl: { name: 'De Dwaas', keywords: ['nieuw begin', 'spontaniteit', 'vrijheid', 'onschuld'], upright: 'Nieuwe levensfase, openheid voor avontuur, spontaniteit, zelfvertrouwen', reversed: 'Onverantwoordelijkheid, gebrek aan plan, naïviteit, riskante beslissingen' },
    ru: { name: 'Шут', keywords: ['новое начало', 'спонтанность', 'свобода', 'невинность'], upright: 'Новый этап жизни, открытость приключениям, спонтанность, вера в себя', reversed: 'Безответственность, отсутствие плана, наивность, рискованные решения' },
    uk: { name: 'Блазень', keywords: ['новий початок', 'спонтанність', 'свобода', 'невинність'], upright: 'Новий етап життя, відкритість пригодам, спонтанність, віра в себе', reversed: 'Безвідповідальність, відсутність плану, наївність, ризиковані рішення' },
    pt: { name: 'O Louco', keywords: ['novo começo', 'espontaneidade', 'liberdade', 'inocência'], upright: 'Nova fase na vida, abertura a aventuras, espontaneidade, autoconfiança', reversed: 'Irresponsabilidade, falta de plano, ingenuidade, decisões arriscadas' },
    it: { name: 'Il Matto', keywords: ['nuovo inizio', 'spontaneità', 'libertà', 'innocenza'], upright: 'Nuova fase della vita, apertura alle avventure, spontaneità, fiducia in sé', reversed: 'Irresponsabilità, mancanza di piano, ingenuità, decisioni rischiose' },
    es: { name: 'El Loco', keywords: ['nuevo comienzo', 'espontaneidad', 'libertad', 'inocencia'], upright: 'Nueva etapa de vida, apertura a aventuras, espontaneidad, confianza en uno mismo', reversed: 'Irresponsabilidad, falta de plan, ingenuidad, decisiones arriesgadas' },
    fr: { name: 'Le Mat', keywords: ['nouveau départ', 'spontanéité', 'liberté', 'innocence'], upright: 'Nouvelle étape de vie, ouverture aux aventures, spontanéité, confiance en soi', reversed: 'Irresponsabilité, manque de plan, naïveté, décisions risquées' },
    sv: { name: 'Dåren', keywords: ['ny början', 'spontanitet', 'frihet', 'oskuld'], upright: 'Ny fas i livet, öppenhet för äventyr, spontanitet, självförtroende', reversed: 'Ansvarslöshet, brist på plan, naivitet, riskabla beslut' },
    no: { name: 'Narren', keywords: ['ny begynnelse', 'spontanitet', 'frihet', 'uskyld'], upright: 'Ny fase i livet, åpenhet for eventyr, spontanitet, selvtillit', reversed: 'Uansvarlighet, mangel på plan, naivitet, risikable beslutninger' },
  },
  'the_magician': {
    pl: { name: 'Mag', keywords: ['manifestacja', 'siła woli', 'umiejętności', 'działanie'], upright: 'Moc tworzenia, wykorzystanie talentów, inicjatywa, przekształcanie marzeń w rzeczywistość', reversed: 'Manipulacja, niewykorzystany potencjał, oszustwo, brak pewności siebie' },
    en: { name: 'The Magician', keywords: ['manifestation', 'willpower', 'skills', 'action'], upright: 'Power of creation, using talents, initiative, turning dreams into reality', reversed: 'Manipulation, untapped potential, deception, lack of confidence' },
    de: { name: 'Der Magier', keywords: ['Manifestation', 'Willenskraft', 'Fähigkeiten', 'Handlung'], upright: 'Schöpferkraft, Talente nutzen, Initiative, Träume verwirklichen', reversed: 'Manipulation, ungenutztes Potenzial, Täuschung, Selbstzweifel' },
    nl: { name: 'De Magiër', keywords: ['manifestatie', 'wilskracht', 'vaardigheden', 'actie'], upright: 'Scheppingskracht, talenten gebruiken, initiatief, dromen waarmaken', reversed: 'Manipulatie, onbenut potentieel, bedrog, gebrek aan zelfvertrouwen' },
    ru: { name: 'Маг', keywords: ['проявление', 'сила воли', 'навыки', 'действие'], upright: 'Сила созидания, использование талантов, инициатива, превращение мечты в реальность', reversed: 'Манипуляция, нереализованный потенциал, обман, неуверенность' },
    uk: { name: 'Маг', keywords: ['прояв', 'сила волі', 'навички', 'дія'], upright: 'Сила творення, використання талантів, ініціатива, перетворення мрій на реальність', reversed: 'Маніпуляція, нереалізований потенціал, обман, невпевненість у собі' },
    pt: { name: 'O Mago', keywords: ['manifestação', 'força de vontade', 'habilidades', 'ação'], upright: 'Poder de criação, usar talentos, iniciativa, transformar sonhos em realidade', reversed: 'Manipulação, potencial não utilizado, engano, falta de confiança' },
    it: { name: 'Il Mago', keywords: ['manifestazione', 'forza di volontà', 'abilità', 'azione'], upright: 'Potere creativo, usare i talenti, iniziativa, trasformare i sogni in realtà', reversed: 'Manipolazione, potenziale inutilizzato, inganno, mancanza di fiducia' },
    es: { name: 'El Mago', keywords: ['manifestación', 'fuerza de voluntad', 'habilidades', 'acción'], upright: 'Poder de creación, usar talentos, iniciativa, convertir sueños en realidad', reversed: 'Manipulación, potencial sin usar, engaño, falta de confianza' },
    fr: { name: 'Le Magicien', keywords: ['manifestation', 'volonté', 'compétences', 'action'], upright: 'Pouvoir créatif, utiliser ses talents, initiative, transformer les rêves en réalité', reversed: 'Manipulation, potentiel inexploité, tromperie, manque de confiance' },
    sv: { name: 'Magikern', keywords: ['manifestation', 'viljestyrka', 'färdigheter', 'handling'], upright: 'Skaparkraft, använda talanger, initiativ, förverkliga drömmar', reversed: 'Manipulation, outnyttjad potential, bedrägeri, brist på självförtroende' },
    no: { name: 'Magikeren', keywords: ['manifestasjon', 'viljestyrke', 'ferdigheter', 'handling'], upright: 'Skaperkraft, bruke talenter, initiativ, gjøre drømmer til virkelighet', reversed: 'Manipulasjon, uutnyttet potensial, bedrag, manglende selvtillit' },
  },
  'the_high_priestess': {
    pl: { name: 'Arcykapłanka', keywords: ['intuicja', 'tajemnica', 'podświadomość', 'mądrość'], upright: 'Głęboka intuicja, ukryta wiedza, duchowe zrozumienie, cierpliwość', reversed: 'Ignorowanie intuicji, sekretność, powierzchowność, zagubienie wewnętrzne' },
    en: { name: 'The High Priestess', keywords: ['intuition', 'mystery', 'subconscious', 'wisdom'], upright: 'Deep intuition, hidden knowledge, spiritual understanding, patience', reversed: 'Ignoring intuition, secrecy, superficiality, inner confusion' },
    de: { name: 'Die Hohepriesterin', keywords: ['Intuition', 'Geheimnis', 'Unterbewusstsein', 'Weisheit'], upright: 'Tiefe Intuition, verborgenes Wissen, spirituelles Verständnis, Geduld', reversed: 'Intuition ignorieren, Geheimniskrämerei, Oberflächlichkeit, innere Verwirrung' },
    nl: { name: 'De Hogepriesteres', keywords: ['intuïtie', 'mysterie', 'onderbewustzijn', 'wijsheid'], upright: 'Diepe intuïtie, verborgen kennis, spiritueel begrip, geduld', reversed: 'Intuïtie negeren, geheimhouding, oppervlakkigheid, innerlijke verwarring' },
    ru: { name: 'Верховная Жрица', keywords: ['интуиция', 'тайна', 'подсознание', 'мудрость'], upright: 'Глубокая интуиция, скрытые знания, духовное понимание, терпение', reversed: 'Игнорирование интуиции, скрытность, поверхностность, внутренняя растерянность' },
    uk: { name: 'Верховна Жриця', keywords: ['інтуїція', 'таємниця', 'підсвідомість', 'мудрість'], upright: 'Глибока інтуїція, приховані знання, духовне розуміння, терпіння', reversed: 'Ігнорування інтуїції, таємничість, поверховість, внутрішня розгубленість' },
    pt: { name: 'A Sacerdotisa', keywords: ['intuição', 'mistério', 'subconsciente', 'sabedoria'], upright: 'Intuição profunda, conhecimento oculto, compreensão espiritual, paciência', reversed: 'Ignorar a intuição, segredo, superficialidade, confusão interior' },
    it: { name: 'La Papessa', keywords: ['intuizione', 'mistero', 'subconscio', 'saggezza'], upright: 'Intuizione profonda, conoscenza nascosta, comprensione spirituale, pazienza', reversed: 'Ignorare l\'intuizione, segretezza, superficialità, confusione interiore' },
    es: { name: 'La Sacerdotisa', keywords: ['intuición', 'misterio', 'subconsciente', 'sabiduría'], upright: 'Intuición profunda, conocimiento oculto, comprensión espiritual, paciencia', reversed: 'Ignorar la intuición, secretismo, superficialidad, confusión interna' },
    fr: { name: 'La Papesse', keywords: ['intuition', 'mystère', 'subconscient', 'sagesse'], upright: 'Intuition profonde, savoir caché, compréhension spirituelle, patience', reversed: 'Ignorer l\'intuition, secret, superficialité, confusion intérieure' },
    sv: { name: 'Översteprästinnan', keywords: ['intuition', 'mysterium', 'undermedvetande', 'visdom'], upright: 'Djup intuition, dold kunskap, andlig förståelse, tålamod', reversed: 'Ignorera intuition, hemlighetsmakeri, ytlighet, inre förvirring' },
    no: { name: 'Ypperstepresten', keywords: ['intuisjon', 'mysterium', 'underbevissthet', 'visdom'], upright: 'Dyp intuisjon, skjult kunnskap, åndelig forståelse, tålmodighet', reversed: 'Ignorere intuisjon, hemmelighetskremmeri, overfladiskhet, indre forvirring' },
  },
  'the_empress': {
    pl: { name: 'Cesarzowa', keywords: ['płodność', 'natura', 'obfitość', 'macierzyństwo'], upright: 'Obfitość, kreatywność, płodność, troska, piękno natury', reversed: 'Zależność od innych, zaniedbanie siebie, blokada twórcza' },
    en: { name: 'The Empress', keywords: ['fertility', 'nature', 'abundance', 'motherhood'], upright: 'Abundance, creativity, fertility, care, beauty of nature', reversed: 'Dependence on others, self-neglect, creative block' },
    de: { name: 'Die Kaiserin', keywords: ['Fruchtbarkeit', 'Natur', 'Fülle', 'Mutterschaft'], upright: 'Fülle, Kreativität, Fruchtbarkeit, Fürsorge, Naturschönheit', reversed: 'Abhängigkeit von anderen, Selbstvernachlässigung, kreative Blockade' },
    nl: { name: 'De Keizerin', keywords: ['vruchtbaarheid', 'natuur', 'overvloed', 'moederschap'], upright: 'Overvloed, creativiteit, vruchtbaarheid, zorg, schoonheid van de natuur', reversed: 'Afhankelijkheid van anderen, zelfverwaarlozing, creatieve blokkade' },
    ru: { name: 'Императрица', keywords: ['плодородие', 'природа', 'изобилие', 'материнство'], upright: 'Изобилие, творчество, плодородие, забота, красота природы', reversed: 'Зависимость от других, пренебрежение собой, творческий блок' },
    uk: { name: 'Імператриця', keywords: ['родючість', 'природа', 'достаток', 'материнство'], upright: 'Достаток, творчість, родючість, турбота, краса природи', reversed: 'Залежність від інших, нехтування собою, творчий блок' },
    pt: { name: 'A Imperatriz', keywords: ['fertilidade', 'natureza', 'abundância', 'maternidade'], upright: 'Abundância, criatividade, fertilidade, cuidado, beleza da natureza', reversed: 'Dependência dos outros, auto-negligência, bloqueio criativo' },
    it: { name: 'L\'Imperatrice', keywords: ['fertilità', 'natura', 'abbondanza', 'maternità'], upright: 'Abbondanza, creatività, fertilità, cura, bellezza della natura', reversed: 'Dipendenza dagli altri, trascurare se stessi, blocco creativo' },
    es: { name: 'La Emperatriz', keywords: ['fertilidad', 'naturaleza', 'abundancia', 'maternidad'], upright: 'Abundancia, creatividad, fertilidad, cuidado, belleza de la naturaleza', reversed: 'Dependencia de otros, descuido personal, bloqueo creativo' },
    fr: { name: 'L\'Impératrice', keywords: ['fertilité', 'nature', 'abondance', 'maternité'], upright: 'Abondance, créativité, fertilité, soin, beauté de la nature', reversed: 'Dépendance aux autres, négligence de soi, blocage créatif' },
    sv: { name: 'Kejsarinnan', keywords: ['fertilitet', 'natur', 'överflöd', 'moderskap'], upright: 'Överflöd, kreativitet, fertilitet, omsorg, naturens skönhet', reversed: 'Beroende av andra, försumma sig själv, kreativ blockering' },
    no: { name: 'Keiserinnen', keywords: ['fruktbarhet', 'natur', 'overflod', 'moderskap'], upright: 'Overflod, kreativitet, fruktbarhet, omsorg, naturens skjønnhet', reversed: 'Avhengighet av andre, forsømme seg selv, kreativ blokkering' },
  },
  'the_emperor': {
    pl: { name: 'Cesarz', keywords: ['autorytet', 'struktura', 'kontrola', 'ojcostwo'], upright: 'Stabilność, przywództwo, autorytet, dyscyplina, ochrona', reversed: 'Tyrania, sztywność, brak elastyczności, nadmierna kontrola' },
    en: { name: 'The Emperor', keywords: ['authority', 'structure', 'control', 'fatherhood'], upright: 'Stability, leadership, authority, discipline, protection', reversed: 'Tyranny, rigidity, inflexibility, excessive control' },
    de: { name: 'Der Kaiser', keywords: ['Autorität', 'Struktur', 'Kontrolle', 'Vaterschaft'], upright: 'Stabilität, Führung, Autorität, Disziplin, Schutz', reversed: 'Tyrannei, Starrheit, Unflexibilität, übermäßige Kontrolle' },
    nl: { name: 'De Keizer', keywords: ['autoriteit', 'structuur', 'controle', 'vaderschap'], upright: 'Stabiliteit, leiderschap, autoriteit, discipline, bescherming', reversed: 'Tirannie, starheid, onflexibiliteit, buitensporige controle' },
    ru: { name: 'Император', keywords: ['власть', 'структура', 'контроль', 'отцовство'], upright: 'Стабильность, лидерство, авторитет, дисциплина, защита', reversed: 'Тирания, жёсткость, негибкость, чрезмерный контроль' },
    uk: { name: 'Імператор', keywords: ['влада', 'структура', 'контроль', 'батьківство'], upright: 'Стабільність, лідерство, авторитет, дисципліна, захист', reversed: 'Тиранія, жорсткість, негнучкість, надмірний контроль' },
    pt: { name: 'O Imperador', keywords: ['autoridade', 'estrutura', 'controle', 'paternidade'], upright: 'Estabilidade, liderança, autoridade, disciplina, proteção', reversed: 'Tirania, rigidez, inflexibilidade, controle excessivo' },
    it: { name: 'L\'Imperatore', keywords: ['autorità', 'struttura', 'controllo', 'paternità'], upright: 'Stabilità, leadership, autorità, disciplina, protezione', reversed: 'Tirannia, rigidità, inflessibilità, controllo eccessivo' },
    es: { name: 'El Emperador', keywords: ['autoridad', 'estructura', 'control', 'paternidad'], upright: 'Estabilidad, liderazgo, autoridad, disciplina, protección', reversed: 'Tiranía, rigidez, inflexibilidad, control excesivo' },
    fr: { name: 'L\'Empereur', keywords: ['autorité', 'structure', 'contrôle', 'paternité'], upright: 'Stabilité, leadership, autorité, discipline, protection', reversed: 'Tyrannie, rigidité, inflexibilité, contrôle excessif' },
    sv: { name: 'Kejsaren', keywords: ['auktoritet', 'struktur', 'kontroll', 'faderskap'], upright: 'Stabilitet, ledarskap, auktoritet, disciplin, skydd', reversed: 'Tyranni, stelbenthet, oflexibilitet, överdriven kontroll' },
    no: { name: 'Keiseren', keywords: ['autoritet', 'struktur', 'kontroll', 'farskap'], upright: 'Stabilitet, lederskap, autoritet, disiplin, beskyttelse', reversed: 'Tyranni, stivhet, ufleksibilitet, overdreven kontroll' },
  },
  'the_hierophant': {
    pl: { name: 'Hierofant', keywords: ['tradycja', 'duchowość', 'nauczanie', 'rytuał'], upright: 'Tradycyjne wartości, duchowe przewodnictwo, edukacja, mentorstwo', reversed: 'Bunt przeciw tradycji, nowe podejście, wewnętrzna prawda' },
    en: { name: 'The Hierophant', keywords: ['tradition', 'spirituality', 'teaching', 'ritual'], upright: 'Traditional values, spiritual guidance, education, mentorship', reversed: 'Rebellion against tradition, new approach, inner truth' },
    de: { name: 'Der Hierophant', keywords: ['Tradition', 'Spiritualität', 'Lehre', 'Ritual'], upright: 'Traditionelle Werte, spirituelle Führung, Bildung, Mentorschaft', reversed: 'Rebellion gegen Tradition, neuer Ansatz, innere Wahrheit' },
    nl: { name: 'De Hogepriester', keywords: ['traditie', 'spiritualiteit', 'onderwijs', 'ritueel'], upright: 'Traditionele waarden, spirituele begeleiding, onderwijs, mentorschap', reversed: 'Opstand tegen traditie, nieuwe benadering, innerlijke waarheid' },
    ru: { name: 'Иерофант', keywords: ['традиция', 'духовность', 'учение', 'ритуал'], upright: 'Традиционные ценности, духовное руководство, образование, наставничество', reversed: 'Бунт против традиций, новый подход, внутренняя правда' },
    uk: { name: 'Ієрофант', keywords: ['традиція', 'духовність', 'навчання', 'ритуал'], upright: 'Традиційні цінності, духовне керівництво, освіта, наставництво', reversed: 'Бунт проти традиції, новий підхід, внутрішня правда' },
    pt: { name: 'O Hierofante', keywords: ['tradição', 'espiritualidade', 'ensino', 'ritual'], upright: 'Valores tradicionais, orientação espiritual, educação, mentoria', reversed: 'Rebelião contra tradição, nova abordagem, verdade interior' },
    it: { name: 'Il Gerofante', keywords: ['tradizione', 'spiritualità', 'insegnamento', 'rituale'], upright: 'Valori tradizionali, guida spirituale, educazione, tutoraggio', reversed: 'Ribellione contro la tradizione, nuovo approccio, verità interiore' },
    es: { name: 'El Hierofante', keywords: ['tradición', 'espiritualidad', 'enseñanza', 'ritual'], upright: 'Valores tradicionales, guía espiritual, educación, mentoría', reversed: 'Rebelión contra la tradición, nuevo enfoque, verdad interior' },
    fr: { name: 'Le Hiérophante', keywords: ['tradition', 'spiritualité', 'enseignement', 'rituel'], upright: 'Valeurs traditionnelles, guidance spirituelle, éducation, mentorat', reversed: 'Rébellion contre la tradition, nouvelle approche, vérité intérieure' },
    sv: { name: 'Hierofanten', keywords: ['tradition', 'andlighet', 'undervisning', 'ritual'], upright: 'Traditionella värden, andlig vägledning, utbildning, mentorskap', reversed: 'Uppror mot tradition, nytt tillvägagångssätt, inre sanning' },
    no: { name: 'Hierofanten', keywords: ['tradisjon', 'åndelighet', 'undervisning', 'ritual'], upright: 'Tradisjonelle verdier, åndelig veiledning, utdanning, mentorskap', reversed: 'Opprør mot tradisjon, ny tilnærming, indre sannhet' },
  },
  'the_lovers': {
    pl: { name: 'Kochankowie', keywords: ['miłość', 'harmonia', 'wybory', 'związki'], upright: 'Prawdziwa miłość, harmonia w związku, ważne wybory, wartości', reversed: 'Dysharmonia, trudne wybory, konflikt wartości, nielojalność' },
    en: { name: 'The Lovers', keywords: ['love', 'harmony', 'choices', 'relationships'], upright: 'True love, harmony in relationship, important choices, values', reversed: 'Disharmony, difficult choices, conflict of values, disloyalty' },
    de: { name: 'Die Liebenden', keywords: ['Liebe', 'Harmonie', 'Entscheidungen', 'Beziehungen'], upright: 'Wahre Liebe, Harmonie in der Beziehung, wichtige Entscheidungen, Werte', reversed: 'Disharmonie, schwierige Entscheidungen, Wertekonflikt, Untreue' },
    nl: { name: 'De Geliefden', keywords: ['liefde', 'harmonie', 'keuzes', 'relaties'], upright: 'Ware liefde, harmonie in relatie, belangrijke keuzes, waarden', reversed: 'Disharmonie, moeilijke keuzes, waardenconflict, ontrouw' },
    ru: { name: 'Влюблённые', keywords: ['любовь', 'гармония', 'выборы', 'отношения'], upright: 'Истинная любовь, гармония в отношениях, важные выборы, ценности', reversed: 'Дисгармония, трудные выборы, конфликт ценностей, нелояльность' },
    uk: { name: 'Закохані', keywords: ['любов', 'гармонія', 'вибори', 'стосунки'], upright: 'Справжня любов, гармонія у стосунках, важливі вибори, цінності', reversed: 'Дисгармонія, важкі вибори, конфлікт цінностей, нелояльність' },
    pt: { name: 'Os Amantes', keywords: ['amor', 'harmonia', 'escolhas', 'relacionamentos'], upright: 'Amor verdadeiro, harmonia no relacionamento, escolhas importantes, valores', reversed: 'Desarmonia, escolhas difíceis, conflito de valores, deslealdade' },
    it: { name: 'Gli Amanti', keywords: ['amore', 'armonia', 'scelte', 'relazioni'], upright: 'Vero amore, armonia nella relazione, scelte importanti, valori', reversed: 'Disarmonia, scelte difficili, conflitto di valori, slealtà' },
    es: { name: 'Los Enamorados', keywords: ['amor', 'armonía', 'elecciones', 'relaciones'], upright: 'Amor verdadero, armonía en la relación, elecciones importantes, valores', reversed: 'Desarmonía, elecciones difíciles, conflicto de valores, deslealtad' },
    fr: { name: 'Les Amoureux', keywords: ['amour', 'harmonie', 'choix', 'relations'], upright: 'Véritable amour, harmonie en couple, choix importants, valeurs', reversed: 'Dysharmonie, choix difficiles, conflit de valeurs, déloyauté' },
    sv: { name: 'Älskarna', keywords: ['kärlek', 'harmoni', 'val', 'relationer'], upright: 'Sann kärlek, harmoni i förhållandet, viktiga val, värderingar', reversed: 'Disharmoni, svåra val, värdekonflikt, illojalitet' },
    no: { name: 'Elskerne', keywords: ['kjærlighet', 'harmoni', 'valg', 'forhold'], upright: 'Sann kjærlighet, harmoni i forholdet, viktige valg, verdier', reversed: 'Disharmoni, vanskelige valg, verdikonflikt, illojalitet' },
  },
  'the_chariot': {
    pl: { name: 'Rydwan', keywords: ['determinacja', 'zwycięstwo', 'siła woli', 'kontrola'], upright: 'Triumf, determinacja, pokonywanie przeszkód, ambicja', reversed: 'Brak kierunku, agresja, utrata kontroli, porażka' },
    en: { name: 'The Chariot', keywords: ['determination', 'victory', 'willpower', 'control'], upright: 'Triumph, determination, overcoming obstacles, ambition', reversed: 'Lack of direction, aggression, loss of control, defeat' },
    de: { name: 'Der Wagen', keywords: ['Entschlossenheit', 'Sieg', 'Willenskraft', 'Kontrolle'], upright: 'Triumph, Entschlossenheit, Hindernisse überwinden, Ehrgeiz', reversed: 'Orientierungslosigkeit, Aggression, Kontrollverlust, Niederlage' },
    nl: { name: 'De Strijdwagen', keywords: ['vastberadenheid', 'overwinning', 'wilskracht', 'controle'], upright: 'Triomf, vastberadenheid, obstakels overwinnen, ambitie', reversed: 'Gebrek aan richting, agressie, controleverlies, nederlaag' },
    ru: { name: 'Колесница', keywords: ['решимость', 'победа', 'сила воли', 'контроль'], upright: 'Триумф, решимость, преодоление препятствий, амбиции', reversed: 'Отсутствие направления, агрессия, потеря контроля, поражение' },
    uk: { name: 'Колісниця', keywords: ['рішучість', 'перемога', 'сила волі', 'контроль'], upright: 'Тріумф, рішучість, подолання перешкод, амбіції', reversed: 'Відсутність напрямку, агресія, втрата контролю, поразка' },
    pt: { name: 'O Carro', keywords: ['determinação', 'vitória', 'força de vontade', 'controle'], upright: 'Triunfo, determinação, superar obstáculos, ambição', reversed: 'Falta de direção, agressão, perda de controle, derrota' },
    it: { name: 'Il Carro', keywords: ['determinazione', 'vittoria', 'forza di volontà', 'controllo'], upright: 'Trionfo, determinazione, superare ostacoli, ambizione', reversed: 'Mancanza di direzione, aggressione, perdita di controllo, sconfitta' },
    es: { name: 'El Carro', keywords: ['determinación', 'victoria', 'fuerza de voluntad', 'control'], upright: 'Triunfo, determinación, superar obstáculos, ambición', reversed: 'Falta de dirección, agresión, pérdida de control, derrota' },
    fr: { name: 'Le Chariot', keywords: ['détermination', 'victoire', 'volonté', 'contrôle'], upright: 'Triomphe, détermination, surmonter les obstacles, ambition', reversed: 'Manque de direction, agression, perte de contrôle, défaite' },
    sv: { name: 'Triumfvagnen', keywords: ['beslutsamhet', 'seger', 'viljestyrka', 'kontroll'], upright: 'Triumf, beslutsamhet, övervinna hinder, ambition', reversed: 'Brist på riktning, aggression, tappa kontroll, nederlag' },
    no: { name: 'Vognen', keywords: ['besluttsomhet', 'seier', 'viljestyrke', 'kontroll'], upright: 'Triumf, besluttsomhet, overvinne hindringer, ambisjon', reversed: 'Mangel på retning, aggresjon, tap av kontroll, nederlag' },
  },
  'strength': {
    pl: { name: 'Siła', keywords: ['odwaga', 'cierpliwość', 'wewnętrzna siła', 'opanowanie'], upright: 'Wewnętrzna siła, odwaga, cierpliwość, współczucie, opanowanie emocji', reversed: 'Niepewność, słabość, brak wiary w siebie, agresja' },
    en: { name: 'Strength', keywords: ['courage', 'patience', 'inner strength', 'composure'], upright: 'Inner strength, courage, patience, compassion, emotional control', reversed: 'Insecurity, weakness, self-doubt, aggression' },
    de: { name: 'Die Kraft', keywords: ['Mut', 'Geduld', 'innere Stärke', 'Gelassenheit'], upright: 'Innere Stärke, Mut, Geduld, Mitgefühl, emotionale Kontrolle', reversed: 'Unsicherheit, Schwäche, Selbstzweifel, Aggression' },
    nl: { name: 'Kracht', keywords: ['moed', 'geduld', 'innerlijke kracht', 'kalmte'], upright: 'Innerlijke kracht, moed, geduld, compassie, emotionele controle', reversed: 'Onzekerheid, zwakte, zelfvertrouwen, agressie' },
    ru: { name: 'Сила', keywords: ['мужество', 'терпение', 'внутренняя сила', 'самообладание'], upright: 'Внутренняя сила, мужество, терпение, сострадание, контроль эмоций', reversed: 'Неуверенность, слабость, неверие в себя, агрессия' },
    uk: { name: 'Сила', keywords: ['мужність', 'терпіння', 'внутрішня сила', 'самовладання'], upright: 'Внутрішня сила, мужність, терпіння, співчуття, контроль емоцій', reversed: 'Невпевненість, слабкість, невіра в себе, агресія' },
    pt: { name: 'A Força', keywords: ['coragem', 'paciência', 'força interior', 'compostura'], upright: 'Força interior, coragem, paciência, compaixão, controle emocional', reversed: 'Insegurança, fraqueza, dúvida de si, agressão' },
    it: { name: 'La Forza', keywords: ['coraggio', 'pazienza', 'forza interiore', 'compostezza'], upright: 'Forza interiore, coraggio, pazienza, compassione, controllo emotivo', reversed: 'Insicurezza, debolezza, dubbio di sé, aggressione' },
    es: { name: 'La Fuerza', keywords: ['coraje', 'paciencia', 'fuerza interior', 'compostura'], upright: 'Fuerza interior, coraje, paciencia, compasión, control emocional', reversed: 'Inseguridad, debilidad, duda de uno mismo, agresión' },
    fr: { name: 'La Force', keywords: ['courage', 'patience', 'force intérieure', 'maîtrise'], upright: 'Force intérieure, courage, patience, compassion, contrôle émotionnel', reversed: 'Insécurité, faiblesse, doute de soi, agression' },
    sv: { name: 'Styrkan', keywords: ['mod', 'tålamod', 'inre styrka', 'behärskning'], upright: 'Inre styrka, mod, tålamod, medkänsla, känslokontroll', reversed: 'Osäkerhet, svaghet, självtvivel, aggression' },
    no: { name: 'Styrke', keywords: ['mot', 'tålmodighet', 'indre styrke', 'ro'], upright: 'Indre styrke, mot, tålmodighet, medfølelse, emosjonell kontroll', reversed: 'Usikkerhet, svakhet, selvtvil, aggresjon' },
  },
  'the_hermit': {
    pl: { name: 'Pustelnik', keywords: ['refleksja', 'samotność', 'poszukiwanie', 'mądrość'], upright: 'Wewnętrzne poszukiwania, medytacja, przewodnictwo, mądrość życiowa', reversed: 'Izolacja, samotność, odrzucenie pomocy, zagubienie' },
    en: { name: 'The Hermit', keywords: ['reflection', 'solitude', 'searching', 'wisdom'], upright: 'Inner searching, meditation, guidance, life wisdom', reversed: 'Isolation, loneliness, rejection of help, being lost' },
    de: { name: 'Der Eremit', keywords: ['Reflexion', 'Einsamkeit', 'Suche', 'Weisheit'], upright: 'Innere Suche, Meditation, Führung, Lebensweisheit', reversed: 'Isolation, Einsamkeit, Ablehnung von Hilfe, Verlorenheit' },
    nl: { name: 'De Kluizenaar', keywords: ['reflectie', 'eenzaamheid', 'zoeken', 'wijsheid'], upright: 'Innerlijke zoektocht, meditatie, begeleiding, levenswijsheid', reversed: 'Isolatie, eenzaamheid, afwijzing van hulp, verdwalen' },
    ru: { name: 'Отшельник', keywords: ['размышление', 'уединение', 'поиск', 'мудрость'], upright: 'Внутренний поиск, медитация, руководство, жизненная мудрость', reversed: 'Изоляция, одиночество, отказ от помощи, потерянность' },
    uk: { name: 'Відлюдник', keywords: ['роздуми', 'самотність', 'пошук', 'мудрість'], upright: 'Внутрішній пошук, медитація, керівництво, життєва мудрість', reversed: 'Ізоляція, самотність, відмова від допомоги, розгубленість' },
    pt: { name: 'O Eremita', keywords: ['reflexão', 'solidão', 'busca', 'sabedoria'], upright: 'Busca interior, meditação, orientação, sabedoria de vida', reversed: 'Isolamento, solidão, rejeição de ajuda, estar perdido' },
    it: { name: 'L\'Eremita', keywords: ['riflessione', 'solitudine', 'ricerca', 'saggezza'], upright: 'Ricerca interiore, meditazione, guida, saggezza di vita', reversed: 'Isolamento, solitudine, rifiuto di aiuto, essere perso' },
    es: { name: 'El Ermitaño', keywords: ['reflexión', 'soledad', 'búsqueda', 'sabiduría'], upright: 'Búsqueda interior, meditación, guía, sabiduría de vida', reversed: 'Aislamiento, soledad, rechazo de ayuda, estar perdido' },
    fr: { name: 'L\'Ermite', keywords: ['réflexion', 'solitude', 'recherche', 'sagesse'], upright: 'Recherche intérieure, méditation, guidance, sagesse de vie', reversed: 'Isolement, solitude, rejet de l\'aide, égarement' },
    sv: { name: 'Eremiten', keywords: ['reflektion', 'ensamhet', 'sökande', 'visdom'], upright: 'Inre sökande, meditation, vägledning, livsvisdom', reversed: 'Isolering, ensamhet, avvisande av hjälp, vilsenhet' },
    no: { name: 'Eremitten', keywords: ['refleksjon', 'ensomhet', 'søken', 'visdom'], upright: 'Indre søken, meditasjon, veiledning, livsvisdom', reversed: 'Isolasjon, ensomhet, avvisning av hjelp, fortapthet' },
  },
  'wheel_of_fortune': {
    pl: { name: 'Koło Fortuny', keywords: ['los', 'cykle', 'zmiana', 'przeznaczenie'], upright: 'Zmiana losu, nowe możliwości, cykle życia, szczęście', reversed: 'Pech, opór przed zmianą, zewnętrzne siły, stagnacja' },
    en: { name: 'Wheel of Fortune', keywords: ['fate', 'cycles', 'change', 'destiny'], upright: 'Change of fate, new opportunities, life cycles, luck', reversed: 'Bad luck, resistance to change, external forces, stagnation' },
    de: { name: 'Das Rad des Schicksals', keywords: ['Schicksal', 'Zyklen', 'Wandel', 'Bestimmung'], upright: 'Schicksalswende, neue Möglichkeiten, Lebenszyklen, Glück', reversed: 'Pech, Widerstand gegen Veränderung, äußere Kräfte, Stagnation' },
    nl: { name: 'Het Rad van Fortuin', keywords: ['lot', 'cycli', 'verandering', 'bestemming'], upright: 'Lotswending, nieuwe kansen, levenscycli, geluk', reversed: 'Pech, weerstand tegen verandering, externe krachten, stagnatie' },
    ru: { name: 'Колесо Фортуны', keywords: ['судьба', 'циклы', 'перемена', 'предназначение'], upright: 'Изменение судьбы, новые возможности, жизненные циклы, удача', reversed: 'Неудача, сопротивление переменам, внешние силы, застой' },
    uk: { name: 'Колесо Фортуни', keywords: ['доля', 'цикли', 'зміна', 'призначення'], upright: 'Зміна долі, нові можливості, життєві цикли, удача', reversed: 'Невдача, опір змінам, зовнішні сили, застій' },
    pt: { name: 'A Roda da Fortuna', keywords: ['destino', 'ciclos', 'mudança', 'fado'], upright: 'Mudança de destino, novas oportunidades, ciclos de vida, sorte', reversed: 'Azar, resistência à mudança, forças externas, estagnação' },
    it: { name: 'La Ruota della Fortuna', keywords: ['destino', 'cicli', 'cambiamento', 'fato'], upright: 'Cambio di destino, nuove opportunità, cicli di vita, fortuna', reversed: 'Sfortuna, resistenza al cambiamento, forze esterne, stagnazione' },
    es: { name: 'La Rueda de la Fortuna', keywords: ['destino', 'ciclos', 'cambio', 'sino'], upright: 'Cambio de destino, nuevas oportunidades, ciclos de vida, suerte', reversed: 'Mala suerte, resistencia al cambio, fuerzas externas, estancamiento' },
    fr: { name: 'La Roue de Fortune', keywords: ['destin', 'cycles', 'changement', 'destinée'], upright: 'Changement de destin, nouvelles opportunités, cycles de vie, chance', reversed: 'Malchance, résistance au changement, forces extérieures, stagnation' },
    sv: { name: 'Lyckohjulet', keywords: ['öde', 'cykler', 'förändring', 'ödet'], upright: 'Ödets vändning, nya möjligheter, livscykler, tur', reversed: 'Otur, motstånd mot förändring, yttre krafter, stagnation' },
    no: { name: 'Lykkehjulet', keywords: ['skjebne', 'sykluser', 'forandring', 'bestemmelse'], upright: 'Skjebnens vending, nye muligheter, livssykluser, flaks', reversed: 'Uflaks, motstand mot forandring, ytre krefter, stagnasjon' },
  },
  'justice': {
    pl: { name: 'Sprawiedliwość', keywords: ['równowaga', 'prawda', 'prawo', 'karma'], upright: 'Sprawiedliwość, prawda, równowaga, konsekwencje działań', reversed: 'Niesprawiedliwość, brak odpowiedzialności, nierównowaga' },
    en: { name: 'Justice', keywords: ['balance', 'truth', 'law', 'karma'], upright: 'Justice, truth, balance, consequences of actions', reversed: 'Injustice, lack of responsibility, imbalance' },
    de: { name: 'Die Gerechtigkeit', keywords: ['Gleichgewicht', 'Wahrheit', 'Gesetz', 'Karma'], upright: 'Gerechtigkeit, Wahrheit, Gleichgewicht, Konsequenzen von Handlungen', reversed: 'Ungerechtigkeit, Verantwortungslosigkeit, Ungleichgewicht' },
    nl: { name: 'Gerechtigheid', keywords: ['balans', 'waarheid', 'wet', 'karma'], upright: 'Gerechtigheid, waarheid, balans, gevolgen van acties', reversed: 'Onrechtvaardigheid, gebrek aan verantwoordelijkheid, onbalans' },
    ru: { name: 'Справедливость', keywords: ['баланс', 'правда', 'закон', 'карма'], upright: 'Справедливость, правда, баланс, последствия действий', reversed: 'Несправедливость, безответственность, дисбаланс' },
    uk: { name: 'Справедливість', keywords: ['баланс', 'правда', 'закон', 'карма'], upright: 'Справедливість, правда, баланс, наслідки дій', reversed: 'Несправедливість, безвідповідальність, дисбаланс' },
    pt: { name: 'A Justiça', keywords: ['equilíbrio', 'verdade', 'lei', 'karma'], upright: 'Justiça, verdade, equilíbrio, consequências das ações', reversed: 'Injustiça, falta de responsabilidade, desequilíbrio' },
    it: { name: 'La Giustizia', keywords: ['equilibrio', 'verità', 'legge', 'karma'], upright: 'Giustizia, verità, equilibrio, conseguenze delle azioni', reversed: 'Ingiustizia, mancanza di responsabilità, squilibrio' },
    es: { name: 'La Justicia', keywords: ['equilibrio', 'verdad', 'ley', 'karma'], upright: 'Justicia, verdad, equilibrio, consecuencias de las acciones', reversed: 'Injusticia, falta de responsabilidad, desequilibrio' },
    fr: { name: 'La Justice', keywords: ['équilibre', 'vérité', 'loi', 'karma'], upright: 'Justice, vérité, équilibre, conséquences des actes', reversed: 'Injustice, irresponsabilité, déséquilibre' },
    sv: { name: 'Rättvisan', keywords: ['balans', 'sanning', 'lag', 'karma'], upright: 'Rättvisa, sanning, balans, konsekvenser av handlingar', reversed: 'Orättvisa, ansvarslöshet, obalans' },
    no: { name: 'Rettferdighet', keywords: ['balanse', 'sannhet', 'lov', 'karma'], upright: 'Rettferdighet, sannhet, balanse, konsekvenser av handlinger', reversed: 'Urettferdighet, manglende ansvar, ubalanse' },
  },
  'the_hanged_man': {
    pl: { name: 'Wisielec', keywords: ['poświęcenie', 'nowa perspektywa', 'cierpliwość', 'wstrzymanie'], upright: 'Nowa perspektywa, poświęcenie, cierpliwość, wewnętrzna przemiana', reversed: 'Opór, stagnacja, bezcelowe poświęcenie, niecierpliwość' },
    en: { name: 'The Hanged Man', keywords: ['sacrifice', 'new perspective', 'patience', 'suspension'], upright: 'New perspective, sacrifice, patience, inner transformation', reversed: 'Resistance, stagnation, pointless sacrifice, impatience' },
    de: { name: 'Der Gehängte', keywords: ['Opfer', 'neue Perspektive', 'Geduld', 'Aufschub'], upright: 'Neue Perspektive, Opfer, Geduld, innere Wandlung', reversed: 'Widerstand, Stagnation, sinnloses Opfer, Ungeduld' },
    nl: { name: 'De Gehangene', keywords: ['opoffering', 'nieuw perspectief', 'geduld', 'opschorting'], upright: 'Nieuw perspectief, opoffering, geduld, innerlijke transformatie', reversed: 'Weerstand, stagnatie, zinloze opoffering, ongeduld' },
    ru: { name: 'Повешенный', keywords: ['жертва', 'новая перспектива', 'терпение', 'пауза'], upright: 'Новая перспектива, жертва, терпение, внутренняя трансформация', reversed: 'Сопротивление, застой, бесцельная жертва, нетерпение' },
    uk: { name: 'Повішений', keywords: ['жертва', 'нова перспектива', 'терпіння', 'призупинення'], upright: 'Нова перспектива, жертва, терпіння, внутрішня трансформація', reversed: 'Опір, застій, безцільна жертва, нетерпіння' },
    pt: { name: 'O Enforcado', keywords: ['sacrifício', 'nova perspectiva', 'paciência', 'suspensão'], upright: 'Nova perspectiva, sacrifício, paciência, transformação interior', reversed: 'Resistência, estagnação, sacrifício inútil, impaciência' },
    it: { name: 'L\'Appeso', keywords: ['sacrificio', 'nuova prospettiva', 'pazienza', 'sospensione'], upright: 'Nuova prospettiva, sacrificio, pazienza, trasformazione interiore', reversed: 'Resistenza, stagnazione, sacrificio inutile, impazienza' },
    es: { name: 'El Colgado', keywords: ['sacrificio', 'nueva perspectiva', 'paciencia', 'suspensión'], upright: 'Nueva perspectiva, sacrificio, paciencia, transformación interior', reversed: 'Resistencia, estancamiento, sacrificio inútil, impaciencia' },
    fr: { name: 'Le Pendu', keywords: ['sacrifice', 'nouvelle perspective', 'patience', 'suspension'], upright: 'Nouvelle perspective, sacrifice, patience, transformation intérieure', reversed: 'Résistance, stagnation, sacrifice inutile, impatience' },
    sv: { name: 'Den Hängde', keywords: ['uppoffring', 'nytt perspektiv', 'tålamod', 'uppehåll'], upright: 'Nytt perspektiv, uppoffring, tålamod, inre transformation', reversed: 'Motstånd, stagnation, meningslös uppoffring, otålighet' },
    no: { name: 'Den Hengte', keywords: ['offer', 'nytt perspektiv', 'tålmodighet', 'pause'], upright: 'Nytt perspektiv, offer, tålmodighet, indre transformasjon', reversed: 'Motstand, stagnasjon, meningsløst offer, utålmodighet' },
  },
  'death': {
    pl: { name: 'Śmierć', keywords: ['transformacja', 'koniec', 'przemiana', 'odrodzenie'], upright: 'Głęboka transformacja, koniec etapu, odrodzenie, nowy początek', reversed: 'Opór przed zmianą, stagnacja, strach przed nieznanym' },
    en: { name: 'Death', keywords: ['transformation', 'ending', 'change', 'rebirth'], upright: 'Deep transformation, end of a phase, rebirth, new beginning', reversed: 'Resistance to change, stagnation, fear of the unknown' },
    de: { name: 'Der Tod', keywords: ['Transformation', 'Ende', 'Wandel', 'Wiedergeburt'], upright: 'Tiefe Transformation, Ende einer Phase, Wiedergeburt, Neuanfang', reversed: 'Widerstand gegen Veränderung, Stagnation, Angst vor dem Unbekannten' },
    nl: { name: 'De Dood', keywords: ['transformatie', 'einde', 'verandering', 'wedergeboorte'], upright: 'Diepe transformatie, einde van een fase, wedergeboorte, nieuw begin', reversed: 'Weerstand tegen verandering, stagnatie, angst voor het onbekende' },
    ru: { name: 'Смерть', keywords: ['трансформация', 'конец', 'перемена', 'перерождение'], upright: 'Глубокая трансформация, конец этапа, перерождение, новое начало', reversed: 'Сопротивление переменам, застой, страх неизвестного' },
    uk: { name: 'Смерть', keywords: ['трансформація', 'кінець', 'зміна', 'переродження'], upright: 'Глибока трансформація, кінець етапу, переродження, новий початок', reversed: 'Опір змінам, застій, страх невідомого' },
    pt: { name: 'A Morte', keywords: ['transformação', 'fim', 'mudança', 'renascimento'], upright: 'Transformação profunda, fim de uma fase, renascimento, novo começo', reversed: 'Resistência à mudança, estagnação, medo do desconhecido' },
    it: { name: 'La Morte', keywords: ['trasformazione', 'fine', 'cambiamento', 'rinascita'], upright: 'Profonda trasformazione, fine di una fase, rinascita, nuovo inizio', reversed: 'Resistenza al cambiamento, stagnazione, paura dell\'ignoto' },
    es: { name: 'La Muerte', keywords: ['transformación', 'final', 'cambio', 'renacimiento'], upright: 'Transformación profunda, fin de una etapa, renacimiento, nuevo comienzo', reversed: 'Resistencia al cambio, estancamiento, miedo a lo desconocido' },
    fr: { name: 'La Mort', keywords: ['transformation', 'fin', 'changement', 'renaissance'], upright: 'Transformation profonde, fin d\'une phase, renaissance, nouveau départ', reversed: 'Résistance au changement, stagnation, peur de l\'inconnu' },
    sv: { name: 'Döden', keywords: ['transformation', 'slut', 'förändring', 'pånyttfödelse'], upright: 'Djup transformation, slut på en fas, pånyttfödelse, ny början', reversed: 'Motstånd mot förändring, stagnation, rädsla för det okända' },
    no: { name: 'Døden', keywords: ['transformasjon', 'slutt', 'forandring', 'gjenfødelse'], upright: 'Dyp transformasjon, slutten på en fase, gjenfødelse, ny begynnelse', reversed: 'Motstand mot forandring, stagnasjon, frykt for det ukjente' },
  },
  'temperance': {
    pl: { name: 'Umiarkowanie', keywords: ['równowaga', 'harmonia', 'cierpliwość', 'integracja'], upright: 'Harmonia, równowaga, cierpliwość, uzdrowienie, integracja', reversed: 'Skrajności, brak równowagi, niecierpliwość, konflikt wewnętrzny' },
    en: { name: 'Temperance', keywords: ['balance', 'harmony', 'patience', 'integration'], upright: 'Harmony, balance, patience, healing, integration', reversed: 'Extremes, imbalance, impatience, inner conflict' },
    de: { name: 'Mäßigkeit', keywords: ['Gleichgewicht', 'Harmonie', 'Geduld', 'Integration'], upright: 'Harmonie, Gleichgewicht, Geduld, Heilung, Integration', reversed: 'Extreme, Ungleichgewicht, Ungeduld, innerer Konflikt' },
    nl: { name: 'Gematigdheid', keywords: ['balans', 'harmonie', 'geduld', 'integratie'], upright: 'Harmonie, balans, geduld, genezing, integratie', reversed: 'Extremen, onbalans, ongeduld, innerlijk conflict' },
    ru: { name: 'Умеренность', keywords: ['баланс', 'гармония', 'терпение', 'интеграция'], upright: 'Гармония, баланс, терпение, исцеление, интеграция', reversed: 'Крайности, дисбаланс, нетерпение, внутренний конфликт' },
    uk: { name: 'Помірність', keywords: ['баланс', 'гармонія', 'терпіння', 'інтеграція'], upright: 'Гармонія, баланс, терпіння, зцілення, інтеграція', reversed: 'Крайнощі, дисбаланс, нетерпіння, внутрішній конфлікт' },
    pt: { name: 'A Temperança', keywords: ['equilíbrio', 'harmonia', 'paciência', 'integração'], upright: 'Harmonia, equilíbrio, paciência, cura, integração', reversed: 'Extremos, desequilíbrio, impaciência, conflito interior' },
    it: { name: 'La Temperanza', keywords: ['equilibrio', 'armonia', 'pazienza', 'integrazione'], upright: 'Armonia, equilibrio, pazienza, guarigione, integrazione', reversed: 'Estremi, squilibrio, impazienza, conflitto interiore' },
    es: { name: 'La Templanza', keywords: ['equilibrio', 'armonía', 'paciencia', 'integración'], upright: 'Armonía, equilibrio, paciencia, sanación, integración', reversed: 'Extremos, desequilibrio, impaciencia, conflicto interior' },
    fr: { name: 'La Tempérance', keywords: ['équilibre', 'harmonie', 'patience', 'intégration'], upright: 'Harmonie, équilibre, patience, guérison, intégration', reversed: 'Extrêmes, déséquilibre, impatience, conflit intérieur' },
    sv: { name: 'Måttfullheten', keywords: ['balans', 'harmoni', 'tålamod', 'integration'], upright: 'Harmoni, balans, tålamod, helande, integration', reversed: 'Extremer, obalans, otålighet, inre konflikt' },
    no: { name: 'Måtehold', keywords: ['balanse', 'harmoni', 'tålmodighet', 'integrasjon'], upright: 'Harmoni, balanse, tålmodighet, helbredelse, integrasjon', reversed: 'Ekstremer, ubalanse, utålmodighet, indre konflikt' },
  },
  'the_devil': {
    pl: { name: 'Diabeł', keywords: ['uzależnienie', 'materializm', 'cień', 'ograniczenia'], upright: 'Uzależnienia, materializm, ograniczające przekonania, cień', reversed: 'Uwolnienie, przełamanie ograniczeń, odzyskanie kontroli' },
    en: { name: 'The Devil', keywords: ['addiction', 'materialism', 'shadow', 'limitations'], upright: 'Addictions, materialism, limiting beliefs, shadow', reversed: 'Liberation, breaking free, regaining control' },
    de: { name: 'Der Teufel', keywords: ['Sucht', 'Materialismus', 'Schatten', 'Grenzen'], upright: 'Süchte, Materialismus, einschränkende Überzeugungen, Schatten', reversed: 'Befreiung, Grenzen durchbrechen, Kontrolle wiedererlangen' },
    nl: { name: 'De Duivel', keywords: ['verslaving', 'materialisme', 'schaduw', 'beperkingen'], upright: 'Verslavingen, materialisme, beperkende overtuigingen, schaduw', reversed: 'Bevrijding, doorbreken, controle terugwinnen' },
    ru: { name: 'Дьявол', keywords: ['зависимость', 'материализм', 'тень', 'ограничения'], upright: 'Зависимости, материализм, ограничивающие убеждения, тень', reversed: 'Освобождение, преодоление ограничений, возвращение контроля' },
    uk: { name: 'Диявол', keywords: ['залежність', 'матеріалізм', 'тінь', 'обмеження'], upright: 'Залежності, матеріалізм, обмежуючі переконання, тінь', reversed: 'Звільнення, подолання обмежень, повернення контролю' },
    pt: { name: 'O Diabo', keywords: ['vício', 'materialismo', 'sombra', 'limitações'], upright: 'Vícios, materialismo, crenças limitantes, sombra', reversed: 'Libertação, quebrar correntes, retomar o controle' },
    it: { name: 'Il Diavolo', keywords: ['dipendenza', 'materialismo', 'ombra', 'limitazioni'], upright: 'Dipendenze, materialismo, credenze limitanti, ombra', reversed: 'Liberazione, rompere le catene, riprendere il controllo' },
    es: { name: 'El Diablo', keywords: ['adicción', 'materialismo', 'sombra', 'limitaciones'], upright: 'Adicciones, materialismo, creencias limitantes, sombra', reversed: 'Liberación, romper cadenas, recuperar el control' },
    fr: { name: 'Le Diable', keywords: ['addiction', 'matérialisme', 'ombre', 'limitations'], upright: 'Addictions, matérialisme, croyances limitantes, ombre', reversed: 'Libération, briser les chaînes, reprendre le contrôle' },
    sv: { name: 'Djävulen', keywords: ['beroende', 'materialism', 'skugga', 'begränsningar'], upright: 'Beroenden, materialism, begränsande övertygelser, skugga', reversed: 'Befrielse, bryta sig fri, återfå kontroll' },
    no: { name: 'Djevelen', keywords: ['avhengighet', 'materialisme', 'skygge', 'begrensninger'], upright: 'Avhengigheter, materialisme, begrensende overbevisninger, skygge', reversed: 'Frigjøring, bryte fri, gjenvinne kontroll' },
  },
  'the_tower': {
    pl: { name: 'Wieża', keywords: ['nagła zmiana', 'zniszczenie', 'objawienie', 'kryzys'], upright: 'Nagła zmiana, upadek starych struktur, objawienie prawdy, kryzys prowadzący do wzrostu', reversed: 'Unikanie kryzysu, strach przed zmianą, osobista transformacja' },
    en: { name: 'The Tower', keywords: ['sudden change', 'destruction', 'revelation', 'crisis'], upright: 'Sudden change, collapse of old structures, truth revealed, crisis leading to growth', reversed: 'Avoiding crisis, fear of change, personal transformation' },
    de: { name: 'Der Turm', keywords: ['plötzliche Veränderung', 'Zerstörung', 'Offenbarung', 'Krise'], upright: 'Plötzliche Veränderung, Zusammenbruch alter Strukturen, Wahrheitsenthüllung, Krise als Wachstum', reversed: 'Krise vermeiden, Angst vor Veränderung, persönliche Transformation' },
    nl: { name: 'De Toren', keywords: ['plotselinge verandering', 'vernietiging', 'openbaring', 'crisis'], upright: 'Plotselinge verandering, ineenstorting van oude structuren, waarheid onthuld, crisis als groei', reversed: 'Crisis vermijden, angst voor verandering, persoonlijke transformatie' },
    ru: { name: 'Башня', keywords: ['внезапная перемена', 'разрушение', 'откровение', 'кризис'], upright: 'Внезапная перемена, крушение старых структур, откровение правды, кризис как рост', reversed: 'Избегание кризиса, страх перемен, личная трансформация' },
    uk: { name: 'Вежа', keywords: ['раптова зміна', 'руйнування', 'відкриття', 'криза'], upright: 'Раптова зміна, крах старих структур, відкриття правди, криза як зростання', reversed: 'Уникання кризи, страх змін, особиста трансформація' },
    pt: { name: 'A Torre', keywords: ['mudança súbita', 'destruição', 'revelação', 'crise'], upright: 'Mudança súbita, colapso de estruturas antigas, revelação da verdade, crise como crescimento', reversed: 'Evitar crise, medo de mudança, transformação pessoal' },
    it: { name: 'La Torre', keywords: ['cambiamento improvviso', 'distruzione', 'rivelazione', 'crisi'], upright: 'Cambiamento improvviso, crollo di vecchie strutture, verità rivelata, crisi come crescita', reversed: 'Evitare la crisi, paura del cambiamento, trasformazione personale' },
    es: { name: 'La Torre', keywords: ['cambio súbito', 'destrucción', 'revelación', 'crisis'], upright: 'Cambio súbito, colapso de estructuras antiguas, verdad revelada, crisis como crecimiento', reversed: 'Evitar la crisis, miedo al cambio, transformación personal' },
    fr: { name: 'La Tour', keywords: ['changement soudain', 'destruction', 'révélation', 'crise'], upright: 'Changement soudain, effondrement des anciennes structures, vérité révélée, crise comme croissance', reversed: 'Éviter la crise, peur du changement, transformation personnelle' },
    sv: { name: 'Tornet', keywords: ['plötslig förändring', 'förstörelse', 'uppenbarelse', 'kris'], upright: 'Plötslig förändring, kollaps av gamla strukturer, sanning avslöjad, kris som tillväxt', reversed: 'Undvika kris, rädsla för förändring, personlig transformation' },
    no: { name: 'Tårnet', keywords: ['plutselig forandring', 'ødeleggelse', 'åpenbaring', 'krise'], upright: 'Plutselig forandring, kollaps av gamle strukturer, sannhet avslørt, krise som vekst', reversed: 'Unngå krise, frykt for forandring, personlig transformasjon' },
  },
  'the_star': {
    pl: { name: 'Gwiazda', keywords: ['nadzieja', 'inspiracja', 'spokój', 'odnowa'], upright: 'Nadzieja, inspiracja, duchowa odnowa, spokój wewnętrzny', reversed: 'Brak wiary, rozczarowanie, odłączenie od duchowości' },
    en: { name: 'The Star', keywords: ['hope', 'inspiration', 'serenity', 'renewal'], upright: 'Hope, inspiration, spiritual renewal, inner peace', reversed: 'Lack of faith, disappointment, disconnect from spirituality' },
    de: { name: 'Der Stern', keywords: ['Hoffnung', 'Inspiration', 'Ruhe', 'Erneuerung'], upright: 'Hoffnung, Inspiration, spirituelle Erneuerung, innerer Frieden', reversed: 'Mangel an Glauben, Enttäuschung, Abkopplung von Spiritualität' },
    nl: { name: 'De Ster', keywords: ['hoop', 'inspiratie', 'sereniteit', 'vernieuwing'], upright: 'Hoop, inspiratie, spirituele vernieuwing, innerlijke vrede', reversed: 'Gebrek aan geloof, teleurstelling, ontkoppeling van spiritualiteit' },
    ru: { name: 'Звезда', keywords: ['надежда', 'вдохновение', 'покой', 'обновление'], upright: 'Надежда, вдохновение, духовное обновление, внутренний покой', reversed: 'Неверие, разочарование, отключение от духовности' },
    uk: { name: 'Зірка', keywords: ['надія', 'натхнення', 'спокій', 'оновлення'], upright: 'Надія, натхнення, духовне оновлення, внутрішній спокій', reversed: 'Невіра, розчарування, відключення від духовності' },
    pt: { name: 'A Estrela', keywords: ['esperança', 'inspiração', 'serenidade', 'renovação'], upright: 'Esperança, inspiração, renovação espiritual, paz interior', reversed: 'Falta de fé, decepção, desconexão da espiritualidade' },
    it: { name: 'La Stella', keywords: ['speranza', 'ispirazione', 'serenità', 'rinnovamento'], upright: 'Speranza, ispirazione, rinnovamento spirituale, pace interiore', reversed: 'Mancanza di fede, delusione, disconnessione dalla spiritualità' },
    es: { name: 'La Estrella', keywords: ['esperanza', 'inspiración', 'serenidad', 'renovación'], upright: 'Esperanza, inspiración, renovación espiritual, paz interior', reversed: 'Falta de fe, decepción, desconexión de la espiritualidad' },
    fr: { name: 'L\'Étoile', keywords: ['espoir', 'inspiration', 'sérénité', 'renouveau'], upright: 'Espoir, inspiration, renouveau spirituel, paix intérieure', reversed: 'Manque de foi, déception, déconnexion de la spiritualité' },
    sv: { name: 'Stjärnan', keywords: ['hopp', 'inspiration', 'stillhet', 'förnyelse'], upright: 'Hopp, inspiration, andlig förnyelse, inre frid', reversed: 'Brist på tro, besvikelse, avskildhet från andlighet' },
    no: { name: 'Stjernen', keywords: ['håp', 'inspirasjon', 'ro', 'fornyelse'], upright: 'Håp, inspirasjon, åndelig fornyelse, indre fred', reversed: 'Mangel på tro, skuffelse, frakobling fra åndelighet' },
  },
  'the_moon': {
    pl: { name: 'Księżyc', keywords: ['iluzje', 'podświadomość', 'lęki', 'intuicja'], upright: 'Iluzje, lęki, podświadomość, intuicja, nieznane', reversed: 'Ujawnienie prawdy, pokonanie lęków, jasność' },
    en: { name: 'The Moon', keywords: ['illusions', 'subconscious', 'fears', 'intuition'], upright: 'Illusions, fears, subconscious, intuition, the unknown', reversed: 'Truth revealed, overcoming fears, clarity' },
    de: { name: 'Der Mond', keywords: ['Illusionen', 'Unterbewusstsein', 'Ängste', 'Intuition'], upright: 'Illusionen, Ängste, Unterbewusstsein, Intuition, das Unbekannte', reversed: 'Wahrheit enthüllt, Ängste überwinden, Klarheit' },
    nl: { name: 'De Maan', keywords: ['illusies', 'onderbewustzijn', 'angsten', 'intuïtie'], upright: 'Illusies, angsten, onderbewustzijn, intuïtie, het onbekende', reversed: 'Waarheid onthuld, angsten overwinnen, helderheid' },
    ru: { name: 'Луна', keywords: ['иллюзии', 'подсознание', 'страхи', 'интуиция'], upright: 'Иллюзии, страхи, подсознание, интуиция, неизвестное', reversed: 'Раскрытие правды, преодоление страхов, ясность' },
    uk: { name: 'Місяць', keywords: ['ілюзії', 'підсвідомість', 'страхи', 'інтуїція'], upright: 'Ілюзії, страхи, підсвідомість, інтуїція, невідоме', reversed: 'Розкриття правди, подолання страхів, ясність' },
    pt: { name: 'A Lua', keywords: ['ilusões', 'subconsciente', 'medos', 'intuição'], upright: 'Ilusões, medos, subconsciente, intuição, o desconhecido', reversed: 'Verdade revelada, superar medos, clareza' },
    it: { name: 'La Luna', keywords: ['illusioni', 'subconscio', 'paure', 'intuizione'], upright: 'Illusioni, paure, subconscio, intuizione, l\'ignoto', reversed: 'Verità rivelata, superare le paure, chiarezza' },
    es: { name: 'La Luna', keywords: ['ilusiones', 'subconsciente', 'miedos', 'intuición'], upright: 'Ilusiones, miedos, subconsciente, intuición, lo desconocido', reversed: 'Verdad revelada, superar miedos, claridad' },
    fr: { name: 'La Lune', keywords: ['illusions', 'subconscient', 'peurs', 'intuition'], upright: 'Illusions, peurs, subconscient, intuition, l\'inconnu', reversed: 'Vérité révélée, surmonter les peurs, clarté' },
    sv: { name: 'Månen', keywords: ['illusioner', 'undermedvetande', 'rädslor', 'intuition'], upright: 'Illusioner, rädslor, undermedvetande, intuition, det okända', reversed: 'Sanning avslöjad, övervinna rädslor, klarhet' },
    no: { name: 'Månen', keywords: ['illusjoner', 'underbevissthet', 'frykt', 'intuisjon'], upright: 'Illusjoner, frykt, underbevissthet, intuisjon, det ukjente', reversed: 'Sannhet avslørt, overvinne frykt, klarhet' },
  },
  'the_sun': {
    pl: { name: 'Słońce', keywords: ['radość', 'sukces', 'witalność', 'pozytywność'], upright: 'Radość, sukces, optymizm, witalność, jasność', reversed: 'Tymczasowe przyćmienie, nadmierny optymizm, opóźniony sukces' },
    en: { name: 'The Sun', keywords: ['joy', 'success', 'vitality', 'positivity'], upright: 'Joy, success, optimism, vitality, clarity', reversed: 'Temporary setback, excessive optimism, delayed success' },
    de: { name: 'Die Sonne', keywords: ['Freude', 'Erfolg', 'Vitalität', 'Positivität'], upright: 'Freude, Erfolg, Optimismus, Vitalität, Klarheit', reversed: 'Vorübergehender Rückschlag, übermäßiger Optimismus, verzögerter Erfolg' },
    nl: { name: 'De Zon', keywords: ['vreugde', 'succes', 'vitaliteit', 'positiviteit'], upright: 'Vreugde, succes, optimisme, vitaliteit, helderheid', reversed: 'Tijdelijke tegenslag, te veel optimisme, vertraagd succes' },
    ru: { name: 'Солнце', keywords: ['радость', 'успех', 'жизненность', 'позитивность'], upright: 'Радость, успех, оптимизм, жизненность, ясность', reversed: 'Временная неудача, чрезмерный оптимизм, отложенный успех' },
    uk: { name: 'Сонце', keywords: ['радість', 'успіх', 'життєвість', 'позитивність'], upright: 'Радість, успіх, оптимізм, життєвість, ясність', reversed: 'Тимчасова невдача, надмірний оптимізм, відкладений успіх' },
    pt: { name: 'O Sol', keywords: ['alegria', 'sucesso', 'vitalidade', 'positividade'], upright: 'Alegria, sucesso, otimismo, vitalidade, clareza', reversed: 'Revés temporário, otimismo excessivo, sucesso atrasado' },
    it: { name: 'Il Sole', keywords: ['gioia', 'successo', 'vitalità', 'positività'], upright: 'Gioia, successo, ottimismo, vitalità, chiarezza', reversed: 'Battuta d\'arresto temporanea, eccessivo ottimismo, successo ritardato' },
    es: { name: 'El Sol', keywords: ['alegría', 'éxito', 'vitalidad', 'positividad'], upright: 'Alegría, éxito, optimismo, vitalidad, claridad', reversed: 'Revés temporal, optimismo excesivo, éxito retrasado' },
    fr: { name: 'Le Soleil', keywords: ['joie', 'succès', 'vitalité', 'positivité'], upright: 'Joie, succès, optimisme, vitalité, clarté', reversed: 'Revers temporaire, optimisme excessif, succès retardé' },
    sv: { name: 'Solen', keywords: ['glädje', 'framgång', 'vitalitet', 'positivitet'], upright: 'Glädje, framgång, optimism, vitalitet, klarhet', reversed: 'Tillfällig motgång, överdriven optimism, försenad framgång' },
    no: { name: 'Solen', keywords: ['glede', 'suksess', 'vitalitet', 'positivitet'], upright: 'Glede, suksess, optimisme, vitalitet, klarhet', reversed: 'Midlertidig tilbakeslag, overdreven optimisme, forsinket suksess' },
  },
  'judgement': {
    pl: { name: 'Sąd', keywords: ['odrodzenie', 'rozliczenie', 'powołanie', 'absolucja'], upright: 'Odrodzenie, rozliczenie z przeszłością, powołanie, duchowe przebudzenie', reversed: 'Wątpliwości, brak samorefleksji, ignorowanie powołania' },
    en: { name: 'Judgement', keywords: ['rebirth', 'reckoning', 'calling', 'absolution'], upright: 'Rebirth, reckoning with the past, calling, spiritual awakening', reversed: 'Doubt, lack of self-reflection, ignoring your calling' },
    de: { name: 'Das Gericht', keywords: ['Wiedergeburt', 'Abrechnung', 'Berufung', 'Absolution'], upright: 'Wiedergeburt, Abrechnung mit der Vergangenheit, Berufung, spirituelles Erwachen', reversed: 'Zweifel, mangelnde Selbstreflexion, Berufung ignorieren' },
    nl: { name: 'Het Oordeel', keywords: ['wedergeboorte', 'afrekening', 'roeping', 'absolutie'], upright: 'Wedergeboorte, afrekening met het verleden, roeping, spiritueel ontwaken', reversed: 'Twijfel, gebrek aan zelfreflectie, roeping negeren' },
    ru: { name: 'Суд', keywords: ['возрождение', 'расплата', 'призвание', 'отпущение'], upright: 'Возрождение, расплата с прошлым, призвание, духовное пробуждение', reversed: 'Сомнения, отсутствие самоанализа, игнорирование призвания' },
    uk: { name: 'Суд', keywords: ['відродження', 'розрахунок', 'покликання', 'відпущення'], upright: 'Відродження, розрахунок з минулим, покликання, духовне пробудження', reversed: 'Сумніви, відсутність самоаналізу, ігнорування покликання' },
    pt: { name: 'O Julgamento', keywords: ['renascimento', 'acerto', 'chamado', 'absolvição'], upright: 'Renascimento, acerto com o passado, chamado, despertar espiritual', reversed: 'Dúvida, falta de autorreflexão, ignorar o chamado' },
    it: { name: 'Il Giudizio', keywords: ['rinascita', 'resa dei conti', 'vocazione', 'assoluzione'], upright: 'Rinascita, resa dei conti col passato, vocazione, risveglio spirituale', reversed: 'Dubbio, mancanza di autoriflessione, ignorare la vocazione' },
    es: { name: 'El Juicio', keywords: ['renacimiento', 'ajuste', 'llamado', 'absolución'], upright: 'Renacimiento, ajuste con el pasado, llamado, despertar espiritual', reversed: 'Duda, falta de autorreflexión, ignorar el llamado' },
    fr: { name: 'Le Jugement', keywords: ['renaissance', 'règlement', 'appel', 'absolution'], upright: 'Renaissance, règlement avec le passé, appel, éveil spirituel', reversed: 'Doute, manque d\'introspection, ignorer son appel' },
    sv: { name: 'Domen', keywords: ['pånyttfödelse', 'uppgörelse', 'kallelse', 'absolution'], upright: 'Pånyttfödelse, uppgörelse med det förflutna, kallelse, andligt uppvaknande', reversed: 'Tvivel, brist på självreflektion, ignorera sin kallelse' },
    no: { name: 'Dommen', keywords: ['gjenfødelse', 'oppgjør', 'kall', 'absolusjon'], upright: 'Gjenfødelse, oppgjør med fortiden, kall, åndelig oppvåkning', reversed: 'Tvil, mangel på selvrefleksjon, ignorere kallet' },
  },
  'the_world': {
    pl: { name: 'Świat', keywords: ['spełnienie', 'zakończenie', 'integracja', 'sukces'], upright: 'Spełnienie, zakończenie cyklu, osiągnięcie celów, harmonia', reversed: 'Niedokończone sprawy, brak zamknięcia, opóźnienia' },
    en: { name: 'The World', keywords: ['fulfillment', 'completion', 'integration', 'success'], upright: 'Fulfillment, completion of a cycle, achieving goals, harmony', reversed: 'Unfinished business, lack of closure, delays' },
    de: { name: 'Die Welt', keywords: ['Erfüllung', 'Abschluss', 'Integration', 'Erfolg'], upright: 'Erfüllung, Abschluss eines Zyklus, Zielerreichung, Harmonie', reversed: 'Unerledigte Angelegenheiten, fehlender Abschluss, Verzögerungen' },
    nl: { name: 'De Wereld', keywords: ['vervulling', 'voltooiing', 'integratie', 'succes'], upright: 'Vervulling, voltooiing van een cyclus, doelen bereiken, harmonie', reversed: 'Onafgemaakte zaken, gebrek aan afsluiting, vertragingen' },
    ru: { name: 'Мир', keywords: ['исполнение', 'завершение', 'интеграция', 'успех'], upright: 'Исполнение, завершение цикла, достижение целей, гармония', reversed: 'Незавершённые дела, отсутствие закрытия, задержки' },
    uk: { name: 'Світ', keywords: ['здійснення', 'завершення', 'інтеграція', 'успіх'], upright: 'Здійснення, завершення циклу, досягнення цілей, гармонія', reversed: 'Незавершені справи, відсутність закриття, затримки' },
    pt: { name: 'O Mundo', keywords: ['realização', 'conclusão', 'integração', 'sucesso'], upright: 'Realização, conclusão de um ciclo, alcançar objetivos, harmonia', reversed: 'Assuntos inacabados, falta de encerramento, atrasos' },
    it: { name: 'Il Mondo', keywords: ['realizzazione', 'completamento', 'integrazione', 'successo'], upright: 'Realizzazione, completamento di un ciclo, raggiungimento degli obiettivi, armonia', reversed: 'Questioni in sospeso, mancanza di chiusura, ritardi' },
    es: { name: 'El Mundo', keywords: ['realización', 'finalización', 'integración', 'éxito'], upright: 'Realización, finalización de un ciclo, logro de metas, armonía', reversed: 'Asuntos pendientes, falta de cierre, retrasos' },
    fr: { name: 'Le Monde', keywords: ['accomplissement', 'achèvement', 'intégration', 'succès'], upright: 'Accomplissement, fin d\'un cycle, atteinte des objectifs, harmonie', reversed: 'Affaires non terminées, manque de clôture, retards' },
    sv: { name: 'Världen', keywords: ['uppfyllelse', 'fullbordan', 'integration', 'framgång'], upright: 'Uppfyllelse, fullbordan av en cykel, uppnå mål, harmoni', reversed: 'Oavslutade affärer, brist på avslut, förseningar' },
    no: { name: 'Verden', keywords: ['oppfyllelse', 'fullføring', 'integrasjon', 'suksess'], upright: 'Oppfyllelse, fullføring av en syklus, oppnå mål, harmoni', reversed: 'Uavsluttede saker, mangel på avslutning, forsinkelser' },
  },
};

// Suit name translations
export const suitTranslations: Record<string, Record<Language, string>> = {
  'Wands': {
    pl: 'Różdżki', en: 'Wands', de: 'Stäbe', nl: 'Staven', ru: 'Жезлы', uk: 'Жезли',
    pt: 'Paus', it: 'Bastoni', es: 'Bastos', fr: 'Bâtons', sv: 'Stavar', no: 'Staver'
  },
  'Cups': {
    pl: 'Kielichy', en: 'Cups', de: 'Kelche', nl: 'Bekers', ru: 'Кубки', uk: 'Кубки',
    pt: 'Copas', it: 'Coppe', es: 'Copas', fr: 'Coupes', sv: 'Bägare', no: 'Beger'
  },
  'Swords': {
    pl: 'Miecze', en: 'Swords', de: 'Schwerter', nl: 'Zwaarden', ru: 'Мечи', uk: 'Мечі',
    pt: 'Espadas', it: 'Spade', es: 'Espadas', fr: 'Épées', sv: 'Svärd', no: 'Sverd'
  },
  'Pentacles': {
    pl: 'Pentakle', en: 'Pentacles', de: 'Münzen', nl: 'Pentakels', ru: 'Пентакли', uk: 'Пентаклі',
    pt: 'Ouros', it: 'Denari', es: 'Oros', fr: 'Deniers', sv: 'Pentakler', no: 'Pentakler'
  }
};

// Card rank translations
export const rankTranslations: Record<number, Record<Language, string>> = {
  1: { pl: 'As', en: 'Ace', de: 'Ass', nl: 'Aas', ru: 'Туз', uk: 'Туз', pt: 'Ás', it: 'Asso', es: 'As', fr: 'As', sv: 'Ess', no: 'Ess' },
  2: { pl: 'Dwójka', en: 'Two', de: 'Zwei', nl: 'Twee', ru: 'Двойка', uk: 'Двійка', pt: 'Dois', it: 'Due', es: 'Dos', fr: 'Deux', sv: 'Två', no: 'To' },
  3: { pl: 'Trójka', en: 'Three', de: 'Drei', nl: 'Drie', ru: 'Тройка', uk: 'Трійка', pt: 'Três', it: 'Tre', es: 'Tres', fr: 'Trois', sv: 'Tre', no: 'Tre' },
  4: { pl: 'Czwórka', en: 'Four', de: 'Vier', nl: 'Vier', ru: 'Четвёрка', uk: 'Четвірка', pt: 'Quatro', it: 'Quattro', es: 'Cuatro', fr: 'Quatre', sv: 'Fyra', no: 'Fire' },
  5: { pl: 'Piątka', en: 'Five', de: 'Fünf', nl: 'Vijf', ru: 'Пятёрка', uk: 'П\'ятірка', pt: 'Cinco', it: 'Cinque', es: 'Cinco', fr: 'Cinq', sv: 'Fem', no: 'Fem' },
  6: { pl: 'Szóstka', en: 'Six', de: 'Sechs', nl: 'Zes', ru: 'Шестёрка', uk: 'Шістка', pt: 'Seis', it: 'Sei', es: 'Seis', fr: 'Six', sv: 'Sex', no: 'Seks' },
  7: { pl: 'Siódemka', en: 'Seven', de: 'Sieben', nl: 'Zeven', ru: 'Семёрка', uk: 'Сімка', pt: 'Sete', it: 'Sette', es: 'Siete', fr: 'Sept', sv: 'Sju', no: 'Sju' },
  8: { pl: 'Ósemka', en: 'Eight', de: 'Acht', nl: 'Acht', ru: 'Восьмёрка', uk: 'Вісімка', pt: 'Oito', it: 'Otto', es: 'Ocho', fr: 'Huit', sv: 'Åtta', no: 'Åtte' },
  9: { pl: 'Dziewiątka', en: 'Nine', de: 'Neun', nl: 'Negen', ru: 'Девятка', uk: 'Дев\'ятка', pt: 'Nove', it: 'Nove', es: 'Nueve', fr: 'Neuf', sv: 'Nio', no: 'Ni' },
  10: { pl: 'Dziesiątka', en: 'Ten', de: 'Zehn', nl: 'Tien', ru: 'Десятка', uk: 'Десятка', pt: 'Dez', it: 'Dieci', es: 'Diez', fr: 'Dix', sv: 'Tio', no: 'Ti' },
  11: { pl: 'Paź', en: 'Page', de: 'Bube', nl: 'Page', ru: 'Паж', uk: 'Паж', pt: 'Valete', it: 'Fante', es: 'Sota', fr: 'Valet', sv: 'Knekt', no: 'Knekt' },
  12: { pl: 'Rycerz', en: 'Knight', de: 'Ritter', nl: 'Ridder', ru: 'Рыцарь', uk: 'Лицар', pt: 'Cavaleiro', it: 'Cavaliere', es: 'Caballero', fr: 'Cavalier', sv: 'Riddare', no: 'Ridder' },
  13: { pl: 'Królowa', en: 'Queen', de: 'Königin', nl: 'Koningin', ru: 'Королева', uk: 'Королева', pt: 'Rainha', it: 'Regina', es: 'Reina', fr: 'Reine', sv: 'Drottning', no: 'Dronning' },
  14: { pl: 'Król', en: 'King', de: 'König', nl: 'Koning', ru: 'Король', uk: 'Король', pt: 'Rei', it: 'Re', es: 'Rey', fr: 'Roi', sv: 'Kung', no: 'Konge' },
};

// Orientation translations
export const orientationTranslations: Record<'upright' | 'reversed', Record<Language, string>> = {
  upright: {
    pl: 'prosta', en: 'upright', de: 'aufrecht', nl: 'rechtop', ru: 'прямая', uk: 'пряма',
    pt: 'direita', it: 'dritta', es: 'derecha', fr: 'droite', sv: 'upprätt', no: 'oppreist'
  },
  reversed: {
    pl: 'odwrócona', en: 'reversed', de: 'umgekehrt', nl: 'omgekeerd', ru: 'перевёрнутая', uk: 'перевернута',
    pt: 'invertida', it: 'rovesciata', es: 'invertida', fr: 'renversée', sv: 'omvänd', no: 'omvendt'
  }
};

// Helper to format minor arcana card name
export function getMinorArcanaName(rank: number, suit: string, language: Language): string {
  const rankName = rankTranslations[rank]?.[language] || rankTranslations[rank]?.en || '';
  const suitName = suitTranslations[suit]?.[language] || suitTranslations[suit]?.en || suit;
  return `${rankName} ${suitName}`;
}

// Import TarotCard type for getFullCardTranslation
import type { TarotCard } from './tarotCards';
import { getMinorArcanaMeaning } from './minorArcanaTranslations';

// Get full card translation (Major or Minor Arcana)
export function getFullCardTranslation(card: TarotCard, language: Language): { name: string; keywords: string[]; upright: string; reversed: string } {
  if (card.arcana === 'Major') {
    const translation = majorArcanaTranslations[card.id];
    if (translation && translation[language]) {
      return translation[language];
    }
    // Fallback to English, then Polish data
    if (translation?.en) return translation.en;
    return { name: card.name, keywords: card.keywords, upright: card.meanings.upright, reversed: card.meanings.reversed };
  } else {
    // Minor Arcana - build translated name and get translated meanings
    const name = getMinorArcanaName(card.number || 1, card.suit || 'Wands', language);
    const translatedMeaning = getMinorArcanaMeaning(card.suit || 'Wands', card.number || 1, language);
    
    if (translatedMeaning) {
      return {
        name,
        keywords: translatedMeaning.keywords,
        upright: translatedMeaning.upright,
        reversed: translatedMeaning.reversed
      };
    }
    
    // Fallback to original meanings
    return {
      name,
      keywords: card.keywords,
      upright: card.meanings.upright,
      reversed: card.meanings.reversed
    };
  }
}

// Legacy function for backwards compatibility
export function getCardTranslation(cardId: string, language: Language) {
  const translation = majorArcanaTranslations[cardId];
  if (translation) {
    return translation[language] || translation.en;
  }
  return null;
}
