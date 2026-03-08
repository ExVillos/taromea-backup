/**
 * Spanish (ES) Card Symbolism Translations
 * Complete translations for all 78 tarot cards
 */

import type { CardSymbolismTranslations } from './types';

const esTranslations: CardSymbolismTranslations = {
  // ============================================================================
  // MAJOR ARCANA (22 cards)
  // ============================================================================
  
  the_fool: {
    symbolism: 'Un joven al borde de un precipicio simboliza la inocencia y la disposición para saltar a lo desconocido. El perro blanco representa el instinto y la lealtad, y el bolso en el palo - el equipaje de experiencias que llevamos. Las montañas en el fondo son desafíos que nos esperan. La rosa blanca en la mano significa pureza de intención.',
    contexts: {
      love: 'Amor espontáneo sin cálculos — esta carta te invita a abrir el corazón a experiencias emocionales completamente nuevas. Si estás en pareja, aporta frescura y olvida viejos rencores. Para solteros, es tiempo de encuentros inesperados que pueden cambiar tu perspectiva sobre las relaciones. Confía en el proceso — las mejores conexiones nacen de la autenticidad y la valentía de ser tú mismo.',
      career: 'Momento perfecto para un nuevo proyecto o cambio de carrera audaz. Tu entusiasmo y enfoque fresco serán tu mayor ventaja competitiva. No temas los caminos poco convencionales — a menudo llevan a los mayores éxitos. La energía del Loco favorece startups, freelancing y cualquier iniciativa donde la creatividad supere a la experiencia.',
      spiritual: 'Comienzo de un viaje espiritual transformador. Confía en tu voz interior y permítete experimentar con diferentes prácticas y tradiciones. La curiosidad infantil lleva a descubrimientos profundos que la mente racional nunca alcanzaría. Medita al aire libre, practica la atención plena y deja que el universo te guíe sin mapa predefinido.',
      health: 'Tiempo para un enfoque completamente nuevo de la salud. Las actividades espontáneas y el movimiento al aire libre traerán grandes beneficios. Prueba deportes que nunca hayas considerado, explora nuevas dietas o terapias alternativas. Tu cuerpo responde positivamente a la novedad y la aventura — rompe la rutina y observa cómo florece tu vitalidad.'
    },
    numerology: '0 - Número del potencial infinito, vacío antes de la creación, comienzo puro sin limitaciones.',
    timing: 'Primavera, nuevos comienzos, cuando el sol despierta a la vida.'
  },

  the_magician: {
    symbolism: 'El Mago está junto a una mesa con símbolos de los cuatro elementos: varita (fuego), copa (agua), espada (aire), pentáculo (tierra). El signo de infinito sobre la cabeza simboliza potencial infinito. Una mano apunta al cielo, la otra a la tierra - "como es arriba, es abajo". Rosas rojas y blancas significan pasión y pureza.',
    contexts: {
      love: 'Tienes todas las herramientas para crear la relación de tus sueños — comunicación, intención y carisma. El Mago te recuerda que el amor se manifiesta activamente, no pasivamente. Si buscas pareja, proyecta claramente lo que deseas. En pareja, usa tu creatividad para reavivar la chispa y construir nuevos rituales juntos.',
      career: 'Tus habilidades están listas para ser utilizadas al máximo. Es el momento de tomar la iniciativa y transformar ideas en realidad concreta. El éxito depende enteramente de tus acciones — tienes los cuatro elementos a tu disposición. Presenta proyectos, negocia ascensos, lanza iniciativas. La energía del Mago convierte lo imposible en posible.',
      spiritual: 'Conectas los mundos espirituales y materiales como un canal divino. La meditación y la práctica espiritual fortalecerán tu poder de manifestación. Trabaja con afirmaciones, visualización creativa y rituales conscientes. Recuerda: "Como es arriba, es abajo" — tu mundo interior crea tu realidad exterior.',
      health: 'Tienes el poder de influir profundamente en tu salud. Un enfoque holístico que combine mente, cuerpo y espíritu traerá los mejores resultados. Explora técnicas como yoga, chi kung o meditación activa. Tu voluntad y enfoque mental son herramientas poderosas de autocuración que debes activar conscientemente.'
    },
    numerology: '1 - Número del comienzo, iniciativa, unidad y poder creativo. Primer paso en la manifestación.',
    timing: 'Miércoles, día de Mercurio, cuando la comunicación y la acción son más fuertes.'
  },

  the_high_priestess: {
    symbolism: 'La Suma Sacerdotisa se sienta entre dos pilares - negro (Boaz) y blanco (Jakin), simbolizando dualidad. Sostiene un rollo de la Torá, parcialmente oculto, representando conocimiento oculto. La luna a sus pies enfatiza la conexión con la intuición y el subconsciente. El velo con granadas significa fertilidad y misterio.',
    contexts: {
      love: 'Confía en la intuición en asuntos del corazón — la Sacerdotisa sabe que no todo necesita ser dicho en voz alta. Algunos lazos son más profundos que las palabras y el misterio puede ser muy atractivo. Para solteros, alguien puede estar interesado sin mostrarlo abiertamente. En pareja, cultiva el espacio sagrado entre ambos y respeta los silencios.',
      career: 'Escucha tu voz interior al tomar decisiones profesionales. La información que buscas puede estar oculta bajo la superficie — investiga más profundo antes de actuar. No reveles todos tus planes aún; la discreción es tu aliada. Confía en tu intuición cuando los datos no son suficientes para decidir.',
      spiritual: 'Tiempo para profundizar la espiritualidad a través de la meditación silenciosa y la escucha de tu sabiduría interior. Los sueños pueden llevar mensajes importantes — lleva un diario de sueños. Explora el tarot, la astrología o prácticas contemplativas. El conocimiento más profundo viene del silencio, no de los libros.',
      health: 'Presta atención a las señales sutiles del cuerpo — a menudo sabe más que la mente racional. Las prácticas de atención plena, meditación y respiración consciente ayudarán en la sanación. Considera ciclos hormonales y lunares en tu bienestar. El descanso y la introspección son tan curativos como cualquier medicina.'
    },
    numerology: '2 - Número de dualidad, equilibrio y receptividad. Unión de opuestos.',
    timing: 'Lunes, día de la Luna, luna llena o nueva.'
  },

  the_empress: {
    symbolism: 'La Emperatriz se sienta en un trono en medio de naturaleza exuberante, rodeada de oro y trigo maduro. La corona de doce estrellas representa los doce signos del zodiaco. El símbolo de Venus en el escudo indica amor, belleza y fertilidad. El arroyo simboliza el flujo de emociones y vida.',
    contexts: {
      love: 'Abundancia de amor y ternura envuelve tu vida sentimental. La Emperatriz invita a profundizar la intimidad, nutrir la relación con gestos de cariño y celebrar la sensualidad. Para solteros, un nuevo amor puede llegar de forma natural y orgánica. La energía maternal y nutritiva de esta carta favorece la fertilidad y la creación de lazos profundos.',
      career: 'La creatividad será tu mayor aliada profesional. Los proyectos creativos florecerán y las buenas relaciones con compañeros fortalecerán tu posición. Es momento de embellecer tu espacio de trabajo, invertir en branding o lanzar productos estéticos. La abundancia llega cuando trabajas con pasión y amor por lo que haces.',
      spiritual: 'Conexión profunda con la naturaleza y la energía de la Madre Tierra. Realiza rituales de fertilidad y abundancia, trabaja con cristales y hierbas. Celebra tu feminidad sagrada independientemente de tu género. La creatividad es tu forma más pura de expresión espiritual — crea arte, cocina, cultiva jardines.',
      health: 'La salud florece bajo la influencia de la Emperatriz. Es tiempo de fertilidad, vitalidad y sensualidad plena. El contacto con la naturaleza sana cuerpo y alma — camina descalzo, abraza árboles, nada en aguas naturales. Nutre tu cuerpo con alimentos frescos y orgánicos, y celebra cada aspecto de tu bienestar físico.'
    },
    numerology: '3 - Número de creatividad, expresión y fertilidad. Síntesis de la dualidad en nueva forma.',
    timing: 'Viernes, día de Venus, primavera y verano.'
  },

  the_emperor: {
    symbolism: 'El Emperador se sienta en un trono de piedra decorado con cabezas de carnero (signo de Aries - liderazgo). Sostiene un ankh (símbolo de vida) y un orbe (poder). Las montañas en el fondo simbolizan estabilidad y permanencia de su autoridad. La túnica roja significa pasión y poder de acción.',
    contexts: {
      love: 'Estabilidad y seguridad marcan tu vida sentimental. El Emperador ofrece una relación protectora y sólida, pero cuidado con el control excesivo o la rigidez emocional. La estructura fortalece el amor cuando se combina con ternura. En pareja, establece límites saludables. Solteros, busca alguien maduro y responsable.',
      career: 'Liderazgo y autoridad definen tu momento profesional. Es tiempo de construir estructura, organizar equipos y establecer sistemas eficientes. Tu disciplina y determinación traerán resultados tangibles. No temas tomar el mando — la gente necesita dirección clara y tú puedes proporcionarla con confianza.',
      spiritual: 'Disciplina espiritual y práctica regular son esenciales ahora. Las estructuras espirituales — horarios de meditación, rituales matutinos, diarios — aceleran tu desarrollo. Busca el equilibrio entre control y flujo, entre voluntad y rendición. El padre interior sabio te guía hacia la maestría.',
      health: 'Enfoque sistemático y disciplinado de la salud. Establece rutinas de ejercicio regulares, planifica tus comidas y construye un cuerpo fuerte mediante la constancia. La disciplina del Emperador aplicada a la salud produce resultados duraderos. Consulta profesionales y sigue sus indicaciones al pie de la letra.'
    },
    numerology: '4 - Número de estabilidad, estructura y fundamentos. Cuatro direcciones, cuatro elementos.',
    timing: 'Martes, día de Marte, o cuando el Sol está en Aries.'
  },

  the_hierophant: {
    symbolism: 'El Hierofante se sienta en un trono entre dos columnas, simbolizando tradición y conocimiento. Dos llaves a sus pies representan las llaves del reino celestial - conocimiento exotérico y esotérico. Tres discípulos a sus pies indican la transmisión de sabiduría. La triple corona simboliza poder sobre tres mundos.',
    contexts: {
      love: 'Valores tradicionales y compromiso formal definen tu vida amorosa. Es tiempo de formalizar la relación — bodas, compromisos o rituales de unión. Busca consejo de parejas veteranas o consejeros matrimoniales. La conexión espiritual con tu pareja añade una dimensión sagrada al amor cotidiano.',
      career: 'Mentoría y educación formal abren puertas profesionales. Busca un maestro experimentado o conviértete en mentor para otros. Las instituciones establecidas y los caminos de carrera tradicionales ofrecen seguridad y crecimiento. Considera certificaciones, títulos o formación especializada para avanzar.',
      spiritual: 'Conexión profunda con una tradición espiritual establecida. Los estudios religiosos, filosóficos o esotéricos formales enriquecen tu camino. Encontrar un maestro, guía o comunidad espiritual acelera tu crecimiento. El Hierofante te recuerda que la sabiduría se transmite de generación en generación.',
      health: 'Medicina tradicional y métodos probados por el tiempo son tu mejor opción. Consulta con expertos reconocidos y sigue protocolos establecidos. La dimensión espiritual de la salud — oración, bendiciones, rituales de sanación — complementa perfectamente el tratamiento convencional. Busca sanadores con formación sólida.'
    },
    numerology: '5 - Número de cambio y adaptación dentro de la tradición. Puente entre material y espiritual.',
    timing: 'Cuando el Sol está en Tauro, o durante fiestas religiosas.'
  },

  the_lovers: {
    symbolism: 'Adán y Eva están ante el Ángel Rafael, simbolizando sanación y unidad. Detrás de Eva el árbol con la serpiente (conocimiento), detrás de Adán el árbol de la vida. La montaña en el fondo representa aspiraciones espirituales. Elección entre dos caminos - consciencia o inconsciencia.',
    contexts: {
      love: 'Amor profundo y asociación armoniosa que trasciende lo superficial. Los Enamorados señalan una elección crucial en asuntos del corazón — seguir la pasión o la razón. La unión de almas y cuerpos alcanza su punto más alto. Para solteros, una conexión magnética e irresistible puede aparecer, cambiando todo tu panorama emocional.',
      career: 'Una decisión profesional importante se presenta ante ti — asociaciones de negocios, fusiones o la elección entre valores personales y beneficios económicos. Elige con el corazón y la razón a la vez. Las colaboraciones basadas en afinidad genuina producen los mejores resultados. Alinea tu carrera con tus valores más profundos.',
      spiritual: 'Integración de opuestos dentro de ti mismo — masculino y femenino, luz y sombra, razón e intuición. La elección de tu camino espiritual define esta etapa. Conéctate con el amor divino que habita en todas las relaciones. Practica la unión sagrada interior y descubre que el amor es la fuerza espiritual más poderosa.',
      health: 'Equilibrio entre mente y cuerpo es fundamental ahora. Las elecciones nutricionales y de estilo de vida que hagas determinarán tu bienestar futuro. El poder sanador del amor — tanto propio como de otros — actúa como medicina poderosa. Practica actividades en pareja, baila, y nutre las relaciones que alimentan tu salud.'
    },
    numerology: '6 - Número de armonía, amor y responsabilidad. Elección y consecuencias.',
    timing: 'Cuando el Sol está en Géminis, o durante decisiones importantes de vida.'
  },

  the_chariot: {
    symbolism: 'Un guerrero en armadura conduce un carro tirado por dos esfinges - negra y blanca, simbolizando fuerzas opuestas. El dosel con estrellas representa protección celestial. La ciudad detrás es el mundo de comodidad abandonado. Carro sin riendas - control a través de la voluntad, no la fuerza.',
    contexts: {
      love: 'Determinación imparable en la conquista del amor. El Carro te impulsa a superar obstáculos juntos con tu pareja, avanzando unidos hacia metas compartidas. Pero ten cuidado con el control emocional excesivo — dirigir no es dominar. Para solteros, tu confianza y determinación resultan magnéticamente atractivas.',
      career: 'Victoria y éxito profesional rotundos. Promoción, triunfo en un proyecto o reconocimiento público están en el horizonte. Tu determinación inquebrantable te lleva directamente a la meta. Aprovecha este impulso para avanzar en negociaciones, competiciones y presentaciones. El Carro no conoce la derrota.',
      spiritual: 'Control sobre fuerzas internas conflictivas — deseos contra deberes, ego contra alma. La disciplina espiritual del guerrero combina voluntad con rendición. Tu viaje espiritual avanza rápidamente cuando canalizas tu energía con propósito. Practica la meditación en movimiento y transforma obstáculos en maestros.',
      health: 'Voluntad fuerte y determinada para superar cualquier desafío de salud. Los deportes competitivos, el ejercicio intenso y la actividad física vigorosa te benefician enormemente. Tu energía y vitalidad están en su punto máximo — canalízalas constructivamente. La disciplina en la rutina de salud produce victorias duraderas.'
    },
    numerology: '7 - Número de victoria espiritual, misticismo y poder interior.',
    timing: 'Cuando el Sol está en Cáncer, o durante emprendimientos importantes.'
  },

  strength: {
    symbolism: 'Una mujer abriendo suavemente la mandíbula de un león simboliza el control sobre los instintos animales a través de la gentileza, no la violencia. El signo de infinito sobre su cabeza muestra poder interior ilimitado. Las vestiduras blancas representan pureza de intención. La corona de flores simboliza la belleza del autocontrol.',
    contexts: {
      love: 'La fuerza gentil transforma las relaciones. La paciencia y la comprensión profunda conquistan corazones que la agresión nunca alcanzaría. Doma tus propias pasiones sin reprimirlas — canalízalas con amor. En pareja, la ternura constante supera cualquier crisis. Para solteros, tu fortaleza interior resulta irresistiblemente atractiva.',
      career: 'La fuerza interior supera los desafíos profesionales más difíciles. La persistencia gentil es más efectiva que la agresión en negociaciones y liderazgo. La resistencia emocional y la paciencia llevan al éxito sostenible. Lidera con compasión, no con miedo — tu equipo responderá con lealtad y excelencia.',
      spiritual: 'Dominio sobre los instintos inferiores a través de la compasión, no la represión. La fuerza espiritual más grande nace de abrazar tu sombra con amor. Integra el animal interior — tu naturaleza salvaje contiene sabiduría ancestral. Practica la compasión hacia ti mismo como primer paso hacia la iluminación.',
      health: 'La fuerza interior es tu mayor aliada en la recuperación. Las terapias gentiles — yoga, tai chi, masaje — y la paciencia producen resultados duraderos. Doma los hábitos poco saludables con amor propio, no con castigo. Tu cuerpo responde mejor a la gentileza persistente que a la disciplina brutal.'
    },
    numerology: '8 - Número de fuerza, infinito y equilibrio entre material y espiritual.',
    timing: 'Cuando el Sol está en Leo, o cuando se necesita fuerza interior.'
  },

  the_hermit: {
    symbolism: 'Un anciano sabio en la cima de una montaña con una linterna que contiene la estrella de seis puntas. La linterna ilumina solo unos pocos pasos - la sabiduría viene gradualmente. El bastón simboliza apoyo y autoridad. Las túnicas grises muestran neutralidad y desapego de las cosas mundanas.',
    contexts: {
      love: 'Tiempo sagrado para reflexionar sobre tus relaciones desde la soledad contemplativa. El Ermitaño sugiere que la claridad emocional viene del silencio interior, no de las conversaciones interminables. Busca un significado más profundo en el amor — ¿qué necesitas realmente? A veces alejarse temporalmente fortalece el vínculo más que cualquier gesto.',
      career: 'Tiempo para la autorreflexión profunda sobre tu camino profesional. El Ermitaño favorece la mentoría, compartir sabiduría y el trabajo solitario de alto nivel. Un retiro estratégico te permite reorientarte y encontrar tu verdadera vocación. La sabiduría que acumulas en soledad se convierte en tu mayor activo profesional.',
      spiritual: 'Búsqueda espiritual profunda a través de la meditación, el silencio y la contemplación. Es el momento ideal para retiros, ayunos espirituales y trabajo interior intenso. Busca tu verdad personal más allá de las enseñanzas externas. La linterna del Ermitaño ilumina solo el siguiente paso — confía en ese ritmo gradual.',
      health: 'Tiempo esencial para descanso y regeneración profunda. El silencio, la meditación y el alejamiento del ruido social promueven una sanación integral. El trabajo interior — procesar emociones, resolver conflictos internos — se refleja directamente en la salud exterior. Practica la soledad terapéutica y escucha lo que tu cuerpo te dice en el silencio.'
    },
    numerology: '9 - Número de completitud, sabiduría y fin de un ciclo.',
    timing: 'Cuando el Sol está en Virgo, o durante tiempos de reflexión.'
  },

  wheel_of_fortune: {
    symbolism: 'La rueda giratoria con cuatro figuras: Esfinge (estabilidad), Serpiente (descenso), Anubis (ascenso) y cuatro letras hebreas YHVH. Las cuatro criaturas en las esquinas representan signos zodiacales fijos. La rueda simboliza ciclos eternos de cambio.',
    contexts: {
      love: 'Punto de inflexión decisivo en el amor — la Rueda gira y el destino actúa. Las personas que necesitas conocer aparecerán en tu vida como por magia. Acepta los cambios y fluye con ellos en lugar de resistir. Si una relación termina, otra mejor está en camino. Los ciclos del amor siempre traen renovación.',
      career: 'Suerte y giros inesperados transforman tu panorama profesional. Nuevas oportunidades surgen aparentemente de la nada — estate preparado para aprovecharlas rápidamente. La Rueda favorece cambios de sector, ascensos inesperados y golpes de suerte financiera. Lo que sube puede bajar, así que construye bases sólidas durante los tiempos prósperos.',
      spiritual: 'Comprensión profunda de los ciclos kármicos que gobiernan tu existencia. La Rueda de la Vida gira sin cesar — soltar y confiar en el plan divino es la lección central. Observa los patrones que se repiten en tu vida y descubre las lecciones que traen. El karma no es castigo sino oportunidad de evolución.',
      health: 'Cambios significativos en tu estado de salud están en marcha. Observa los ciclos naturales de tu cuerpo y trabaja con ellos, no contra ellos. Adapta tu rutina a los ritmos estacionales, lunares y circadianos. Lo que hoy parece un retroceso puede ser la preparación para un avance en tu bienestar general.'
    },
    numerology: '10 - Número de completitud y nuevo comienzo. Ciclo completo que se repite.',
    timing: 'Cuando Júpiter está favorable, o durante grandes cambios de vida.'
  },

  justice: {
    symbolism: 'Una figura en un trono sostiene una espada (racionalidad y decisión) y una balanza (equilibrio y justicia). Pilares detrás simbolizan dualidad y ley. La cortina púrpura representa compasión detrás de la ley. La corona muestra autoridad de la justicia.',
    contexts: {
      love: 'Justicia y equilibrio son esenciales en tus relaciones ahora. Asuntos legales como divorcio, matrimonio o acuerdos de custodia pueden estar presentes. El karma en el amor se manifiesta — recibes lo que has dado. Busca la equidad en la distribución de responsabilidades y asegúrate de que ambos miembros de la pareja reciban trato justo.',
      career: 'Asuntos legales, contratos y acuerdos formales dominan tu vida profesional. El trato justo en el trabajo — salarios equitativos, condiciones justas — es fundamental. Las consecuencias de acciones pasadas se manifiestan ahora, para bien o para mal. Actúa con integridad absoluta y la Justicia te favorecerá.',
      spiritual: 'El equilibrio kármico se ajusta en tu vida. La responsabilidad total por tus acciones es la lección espiritual más importante ahora. Comprender las leyes espirituales de causa y efecto te libera del victimismo. Practica el perdón consciente y la rectificación donde sea posible.',
      health: 'Restaurar el equilibrio en todos los niveles — físico, emocional, mental. La ley de causa y efecto en la salud es clara: lo que siembras, cosechas. Trata tu cuerpo con la justicia y el respeto que merece. Busca la raíz de los desequilibrios en lugar de tratar solo los síntomas.'
    },
    numerology: '11 - Número maestro de perspicacia espiritual y justicia kármica.',
    timing: 'Cuando el Sol está en Libra, o en asuntos legales.'
  },

  the_hanged_man: {
    symbolism: 'Un hombre cuelga boca abajo de un árbol en forma de T, una pierna cruzada sobre la otra. Su rostro muestra paz, no sufrimiento. El halo muestra iluminación a través de nueva perspectiva. La postura recuerda al ahorcado de la mitología nórdica - sacrificio por sabiduría.',
    contexts: {
      love: 'Pausa necesaria en la relación para ver las cosas desde una perspectiva completamente diferente. El Colgado invita a soltar expectativas rígidas sobre cómo debería ser el amor. A veces rendirse es la forma más alta de amor. La espera y la pasividad aparente pueden revelar verdades que la acción nunca descubriría.',
      career: 'Pausa en la carrera o reorientación fundamental de prioridades. Las nuevas visiones del trabajo surgen cuando dejas de forzar resultados. El sacrificio a corto plazo — un paso atrás, un año sabático — puede generar ganancias extraordinarias a largo plazo. Mira tu situación profesional desde un ángulo invertido.',
      spiritual: 'Transformación espiritual profunda a través de la meditación, la rendición y el soltar. El sacrificio del ego por una comprensión superior es el camino del Colgado. Como Odín colgado del árbol, la sabiduría llega cuando dejas de buscarla activamente. Practica la no-acción sagrada y permite que la iluminación te encuentre.',
      health: 'Pausa esencial para la regeneración profunda del cuerpo y la mente. La inversión de viejos hábitos — hacer lo opuesto a lo habitual — puede producir resultados sorprendentes. Nuevas perspectivas sobre la salud emergen cuando dejas de luchar contra los síntomas. Practica la inversión física (yoga invertido) y la relajación profunda.'
    },
    numerology: '12 - Número del sacrificio y completitud. 1+2=3 - Creatividad a través de la rendición.',
    timing: 'Cuando Neptuno está activo, o en tiempos de pausas necesarias.'
  },

  death: {
    symbolism: 'Esqueleto en caballo blanco lleva una bandera negra con rosa blanca (pureza y transformación). Varias figuras ante él muestran diferentes reacciones al cambio. El sol sale entre los pilares - nueva luz después del fin. El río simboliza el flujo de la vida.',
    contexts: {
      love: 'Fin de un capítulo importante en tu historia de amor — la Muerte no significa destrucción sino transformación profunda. Soltar patrones obsoletos, relaciones que ya no sirven o formas de amar que te limitan abre espacio para algo infinitamente mejor. La transformación de la relación es necesaria para que ambos evolucionen.',
      career: 'Fin de un trabajo, un rol o una fase completa de tu carrera. La Muerte profesional es renacimiento — la transformación trae oportunidades que jamás habrías imaginado. Supera el miedo al cambio y abraza lo desconocido. Los sectores que mueren dan paso a industrias nuevas y emocionantes.',
      spiritual: 'Muerte del ego y renacimiento espiritual profundo. La transformación radical de la consciencia te espera al otro lado del miedo. Soltar viejas creencias, identidades y apegos es el precio de la evolución. Como la serpiente que muda su piel, emerge una versión más auténtica y luminosa de ti mismo.',
      health: 'Fin definitivo de viejos hábitos que ya no te sirven. La transformación hacia un estilo de vida más saludable comienza con la muerte de lo viejo. Renovación y regeneración celular están en marcha — tu cuerpo se renueva constantemente. Apoya este proceso con desintoxicación, ayuno consciente y nuevos rituales de bienestar.'
    },
    numerology: '13 - Número de transformación y transición. Suerte a través de soltar.',
    timing: 'Cuando Plutón está activo, o durante grandes transiciones de vida.'
  },

  temperance: {
    symbolism: 'Un ángel vierte agua entre dos copas, mezclando opuestos. Un pie en tierra, uno en agua - equilibrio entre material y emoción. El triángulo en el pecho simboliza el espíritu. El camino lleva a las montañas - metas a largo plazo alcanzadas a través de la paciencia.',
    contexts: {
      love: 'Armonía y equilibrio definen tus relaciones ahora. Los compromisos y el entendimiento mutuo crean una base sólida para el crecimiento compartido. La paciencia lleva a una conexión más profunda y satisfactoria. La Templanza enseña que mezclar diferencias con respeto crea algo más hermoso que la uniformidad.',
      career: 'Equilibrio entre trabajo y vida personal es esencial para tu éxito a largo plazo. La cooperación, el trabajo en equipo y la diplomacia producen mejores resultados que la competencia feroz. Ten paciencia con proyectos que requieren tiempo de maduración. La Templanza favorece la planificación cuidadosa sobre la prisa.',
      spiritual: 'Integración alquímica de opuestos dentro de tu alma — luz y oscuridad, acción y contemplación, fe y razón. La moderación en el camino espiritual previene el agotamiento y el fanatismo. Practica la mezcla consciente de diferentes tradiciones y técnicas. El ángel de la Templanza te guía hacia el equilibrio perfecto.',
      health: 'Equilibrio en dieta, ejercicio y estilo de vida es la clave de tu bienestar. La moderación en todo — ni exceso ni defecto — produce los mejores resultados de salud. La sanación holística que integra cuerpo, mente y espíritu es más efectiva que cualquier enfoque parcial. Practica la hidroterapia y la mezcla de terapias complementarias.'
    },
    numerology: '14 - Número de equilibrio e integración. 1+4=5 - Cambio a través de la armonía.',
    timing: 'Cuando el Sol está en Sagitario, o cuando se necesita equilibrio.'
  },

  the_devil: {
    symbolism: 'Baphomet sentado en un pedestal al que están encadenadas dos figuras desnudas - pero las cadenas están sueltas. La antorcha invertida muestra valores invertidos. La estrella de seis puntas está al revés - espiritualidad al servicio de lo material. La mano levantada muestra el signo de la oscuridad.',
    contexts: {
      love: 'Dependencia emocional y vínculos poco saludables dominan tu panorama amoroso. La pasión intensa puede cruzar la línea hacia la obsesión o el control. Es tiempo de reconocer patrones tóxicos — codependencia, celos destructivos, manipulación — y decidir si las cadenas son reales o autoimpuestas. La liberación comienza con la honestidad.',
      career: 'Materialismo, codicia o sentirte atrapado en un trabajo insatisfactorio que solo persigues por dinero. Las cadenas de expectativas sociales y ambición desmedida te mantienen prisionero de una carrera sin alma. Reconoce qué te ata y pregúntate si el precio que pagas vale la recompensa. La libertad profesional comienza con la consciencia.',
      spiritual: 'El Diablo ilumina la sombra y el lado oscuro de tu psique que prefieres ignorar. Adicciones, apegos y comportamientos compulsivos necesitan ser enfrentados con honestidad radical. La liberación viene a través de la consciencia — las cadenas están flojas y puedes quitártelas cuando quieras. El trabajo con la sombra es el camino más directo al crecimiento.',
      health: 'Adicciones y hábitos dañinos requieren atención urgente — alcohol, tabaco, comida, pantallas o cualquier sustancia que controle tu vida. Los apegos físicos debilitan tu cuerpo y tu mente. La liberación comienza con el reconocimiento honesto del problema. Busca ayuda profesional y grupos de apoyo — no tienes que luchar solo contra el Diablo.'
    },
    numerology: '15 - Número de prueba y materialismo. 1+5=6 - Distorsión de la armonía.',
    timing: 'Cuando Saturno está desafiante, o en temas de adicción.'
  },

  the_tower: {
    symbolism: 'Una torre es golpeada por un rayo, llamas salen por las ventanas. Dos figuras caen - ego y construcciones falsas. La corona que cae simboliza pérdida de estatus e ilusiones. 22 llamas representan los 22 caminos de la Cábala.',
    contexts: {
      love: 'Cambios repentinos e inesperados sacuden tu relación hasta los cimientos. Las ilusiones románticas son destruidas por la verdad que sale a la luz — infidelidades, mentiras o incompatibilidades fundamentales se revelan. Aunque doloroso, este colapso libera espacio para construir algo auténtico. La Torre destruye lo falso para que lo real pueda emerger.',
      career: 'Pérdida repentina de trabajo, reestructuración corporativa o colapso de un negocio. El ego profesional se derrumba junto con las falsas seguridades. Pero la liberación a través de la destrucción de lo viejo abre puertas que nunca habrías considerado. La Torre es brutal pero honesta — después de la caída, la reconstrucción es más sólida.',
      spiritual: 'Iluminación repentina que destruye todas las construcciones mentales falsas. La destrucción del ego espiritual — creencias rígidas, falsa superioridad, ilusiones de control — es dolorosa pero liberadora. Como el rayo que golpea la torre, la verdad llega sin avisar y transforma todo. Rinde la resistencia y permite la demolición sagrada.',
      health: 'Crisis de salud repentinas que no pueden ser ignoradas — el cuerpo envía señales fuertes y urgentes. La necesidad de cambios radicales e inmediatos es clara. Accidentes, diagnósticos inesperados o colapsos físicos son llamadas de atención. Responde con acción decisiva y no pospongas las transformaciones que tu cuerpo exige.'
    },
    numerology: '16 - Número de cambio repentino. 1+6=7 - Lección espiritual a través de crisis.',
    timing: 'Cuando Marte o Urano están desafiantes, o durante eventos repentinos.'
  },

  the_star: {
    symbolism: 'Una mujer desnuda vierte agua en un estanque y en la tierra - poder nutritivo. Ocho estrellas en el cielo simbolizan esperanza y orden cósmico. La gran estrella es la estrella del alma. La desnudez muestra vulnerabilidad y apertura. El pájaro en el árbol es el yo espiritual.',
    contexts: {
      love: 'Esperanza renovada y sanación profunda en el amor después de períodos oscuros. La Estrella brilla sobre tus relaciones trayendo calma, apertura y vulnerabilidad que llevan a una conexión más profunda. Para solteros, la esperanza de encontrar un amor verdadero se renueva. La autenticidad y la transparencia emocional son ahora tus mejores aliadas.',
      career: 'Esperanza brillante después de tiempos difíciles en tu carrera. La inspiración creativa y la visión a largo plazo regresan con fuerza renovada. Persigue tus sueños profesionales más ambiciosos — la Estrella indica que el universo apoya tus aspiraciones. Comparte tu visión con otros y encontrarás colaboradores entusiastas.',
      spiritual: 'Conexión cósmica profunda y guía estelar iluminan tu camino espiritual. La esperanza y la fe inquebrantable en el camino sostienen tu práctica. Recibe sabiduría de las estrellas a través de meditación nocturna, contemplación del cielo y trabajo con la astrología. La Estrella es el faro que guía al navegante espiritual en la oscuridad.',
      health: 'Sanación y recuperación extraordinarias están en marcha. La esperanza genuina fortalece el sistema inmunológico y acelera la regeneración. Después de la tormenta de la Torre, la calma de la Estrella restaura cuerpo y alma. Practica terapias con agua, baños curativos y tratamientos que nutran tanto el cuerpo como el espíritu.'
    },
    numerology: '17 - Número de esperanza y renovación espiritual. 1+7=8 - Fuerza a través de la fe.',
    timing: 'Cuando el Sol está en Acuario, o después de tiempos difíciles.'
  },

  the_moon: {
    symbolism: 'La luna llena entre dos torres, un camino lleva a lo desconocido. Un perro y un lobo aúllan a la luna - naturaleza domesticada y salvaje. Un cangrejo emerge del agua - el inconsciente emerge. Gotas caen de la luna - energía cósmica fluye hacia abajo.',
    contexts: {
      love: 'Incertidumbre y emociones ocultas nublan tu panorama sentimental. La Luna advierte sobre ilusiones y posibles engaños — no todo es lo que parece en el amor. Confía en tu instinto pero procede con cautela. Los miedos inconscientes pueden sabotear relaciones sanas. Ilumina las sombras con comunicación honesta antes de tomar decisiones.',
      career: 'Confusión e incertidumbre dominan tu entorno laboral. Agendas ocultas, engaños y política de oficina crean un ambiente nebuloso. Usa tu intuición para navegar a través de la niebla profesional. No firmes contratos sin leer la letra pequeña y desconfía de ofertas que parecen demasiado buenas para ser verdad.',
      spiritual: 'Trabajo inconsciente profundo y revelador está en marcha. Los sueños y visiones nocturnas llevan mensajes cruciales — lleva un diario de sueños. La noche oscura del alma, aunque aterradora, puede conducir a la iluminación más profunda. Explora tu psique a través de la terapia, el arte o la meditación con la luna.',
      health: 'Cuida especialmente tu salud emocional y mental. Las influencias hormonales y cíclicas afectan profundamente tu bienestar — observa los patrones. El sueño de calidad y la atención a los sueños son herramientas de sanación poderosas. Los trastornos del ánimo, la ansiedad y los miedos irracionales requieren atención profesional compasiva.'
    },
    numerology: '18 - Número de ilusión y emociones profundas. 1+8=9 - Completitud a través del sentimiento.',
    timing: 'Cuando la luna está llena o nueva, o en confusión emocional.'
  },

  the_sun: {
    symbolism: 'Un niño monta un caballo blanco bajo un sol radiante. Los girasoles se vuelven hacia la luz. El estandarte rojo simboliza fuerza vital y alegría. El muro en el fondo muestra protección y límites de la consciencia. El niño representa inocencia y renacimiento.',
    contexts: {
      love: 'Alegría radiante y realización plena en el amor. El Sol ilumina tus relaciones con despreocupación infantil, juego y felicidad genuina. El éxito en la pareja es evidente para todos — vuestra felicidad brilla e inspira a otros. Para solteros, la confianza y el optimismo atraen al amor como un imán. Celebra el amor en todas sus formas.',
      career: 'Éxito brillante y reconocimiento público coronan tu esfuerzo profesional. El optimismo contagioso que irradias trae resultados extraordinarios y abre puertas. La claridad sobre tu camino profesional es total — sabes exactamente quién eres y qué ofreces. Los proyectos creativos brillan y la prosperidad fluye naturalmente.',
      spiritual: 'Iluminación gozosa y expansión de consciencia. La alegría no es un obstáculo espiritual sino el camino más directo hacia lo divino. Sanar al niño interior — su inocencia, su capacidad de asombro, su risa — es tu práctica espiritual más importante ahora. El Sol interior brilla cuando dejas de buscar la luz fuera de ti.',
      health: 'Vitalidad desbordante y energía radiante caracterizan tu estado de salud. El sol, la naturaleza y las actividades al aire libre son tu mejor medicina. La actitud positiva y la alegría genuina fortalecen el sistema inmunológico y promueven la salud integral. Practica deportes al aire libre, toma el sol conscientemente y ríe abundantemente.'
    },
    numerology: '19 - Número de éxito y realización. 1+9=10=1 - Nuevo comienzo a través de la completitud.',
    timing: 'Cuando el Sol está en Leo, o en tiempos de alegría y éxito.'
  },

  judgement: {
    symbolism: 'El Arcángel Gabriel toca la trompeta del Juicio Final. La gente se levanta de los ataúdes - resurrección espiritual. Las montañas en el fondo simbolizan desafíos superados. La cruz roja en la bandera muestra integración de cuerpo y espíritu.',
    contexts: {
      love: 'Reunión y reconciliación transforman tus relaciones. El Juicio eleva el amor a un nivel superior de consciencia y compromiso. Seguir el llamado del corazón con valentía te lleva a relaciones kármicas significativas. Ex parejas pueden reaparecer para resolver asuntos pendientes. El perdón profundo libera y renueva los vínculos.',
      career: 'El llamado a tu verdadera vocación resuena con fuerza irresistible. El renacimiento profesional está aquí — reconoce el propósito superior en tu trabajo y alinea tu carrera con tu misión de vida. Cambios radicales de profesión, reinvenciones o el descubrimiento de tu verdadero talento definen este período transformador.',
      spiritual: 'Despertar espiritual profundo y llamado divino resuenan en tu ser. La completitud del karma — resolver deudas ancestrales y personales — te libera para ascender a niveles superiores de consciencia. El Juicio Final interior separa lo esencial de lo superfluo. Responde al llamado con todo tu ser y renace espiritualmente.',
      health: 'Sanación milagrosa en todos los niveles — físico, emocional, mental y espiritual. Soltar viejos patrones de enfermedad, creencias limitantes sobre tu cuerpo y herencias generacionales de sufrimiento. La regeneración y renovación celular están activas. Terapias de renacimiento, trabajo respiratorio profundo y rituales de purificación potencian la curación.'
    },
    numerology: '20 - Número de renacimiento y llamado superior. 2+0=2 - La dualidad es trascendida.',
    timing: 'Cuando Plutón o Júpiter están activos, o en grandes decisiones de vida.'
  },

  the_world: {
    symbolism: 'Una figura bailando dentro de una corona de laurel, rodeada de cuatro seres vivos (ángel, águila, león, toro). Las varitas muestran dominio sobre ambos mundos. La corona es infinita - completitud de un ciclo. Las fajas púrpura conectan arriba y abajo.',
    contexts: {
      love: 'Completitud y realización absoluta en el amor. El Mundo representa la pareja del alma — una relación donde ambos se complementan perfectamente. La integración de todos los aspectos de una relación — pasión, amistad, respeto, crecimiento — crea una unión trascendente. Para solteros, la plenitud interior atrae al compañero ideal.',
      career: 'Éxito total y completitud profesional. El logro de metas ambiciosas y el dominio en tu campo se manifiestan gloriosamente. El Mundo celebra la culminación de años de esfuerzo y dedicación. Reconocimiento internacional, expansión global o la satisfacción profunda de haber cumplido tu misión profesional coronan este ciclo.',
      spiritual: 'Consciencia cósmica y unidad con todo lo que existe. El fin de un viaje espiritual completo te prepara para el próximo ciclo de evolución. La danza del Mundo representa la integración perfecta de todos los aspectos del ser. Has completado un ciclo kármico importante — celebra y prepárate para bailar en espirales más amplias.',
      health: 'Salud holística en su máxima expresión — todas las áreas de tu bienestar están en equilibrio perfecto. El bienestar completo abarca cuerpo, mente, emociones y espíritu en armonía. Celebra tu salud con gratitud y comparte tus conocimientos con otros. El Mundo te recuerda que la salud verdadera es integración, no perfección.'
    },
    numerology: '21 - Número de completitud y realización. 2+1=3 - Creación a través de integración.',
    timing: 'Cuando Saturno completa un ciclo, o en grandes conclusiones de vida.'
  },

  // ============================================================================
  // MINOR ARCANA - WANDS (14 cards)
  // ============================================================================

  ace_of_wands: {
    symbolism: 'Una mano desde una nube sostiene una vara floreciente. Las hojas caen como semillas de nuevas posibilidades. En el fondo un castillo en una colina - metas distantes. El paisaje es fértil y listo para nuevo crecimiento.',
    contexts: {
      love: 'Nuevo comienzo apasionado en el amor — una chispa que enciende un romance ardiente y transformador. La atracción física y emocional es intensa e irresistible. Para solteros, una nueva persona puede aparecer como un relámpago. En pareja, la pasión se renueva con fuerza volcánica. Atrévete a dar el primer paso sin miedo.',
      career: 'Nueva oportunidad de carrera emocionante que despierta tu espíritu emprendedor. La inspiración creativa fluye abundantemente — captura cada idea. Es el momento perfecto para lanzar proyectos, iniciar negocios o reinventarte profesionalmente. La energía del As de Bastos transforma la visión en acción con entusiasmo contagioso.',
      spiritual: 'Inspiración espiritual poderosa y nueva energía vital despiertan tu ser interior. Un impulso creativo divino desciende sobre ti, activando tu fuerza de voluntad y propósito. Nuevas prácticas espirituales, descubrimientos filosóficos o experiencias místicas marcan este inicio. La llama interior se enciende con claridad y dirección.',
      health: 'Nueva energía y vitalidad extraordinarias inundan tu cuerpo. La motivación para alcanzar metas de salud ambiciosas es ahora irresistible. El fuego de la fuerza vital se activa — canalízalo en ejercicio intenso, deportes nuevos o aventuras al aire libre. Tu cuerpo responde con entusiasmo a cada nueva iniciativa de bienestar.'
    },
    numerology: '1 - Comienzo puro e impulso creativo. Semilla del fuego.',
    timing: 'Primavera, especialmente cuando Marte está activo, o en nuevas empresas.'
  },

  two_of_wands: {
    symbolism: 'Una figura sostiene un globo y mira más allá del castillo. Dos varas flanquean - una en la mano, una fija. El mar y tierras distantes simbolizan posibilidades. La figura está en la encrucijada entre seguridad y aventura.',
    contexts: {
      love: 'Planificando el futuro juntos con visión y ambición compartida. Una relación a distancia es posible y puede prosperar con planificación adecuada. Si dudas entre dos personas, evalúa quién comparte realmente tu visión de vida. El Dos de Bastos favorece las relaciones con potencial de crecimiento mutuo.',
      career: 'Planificación estratégica y visión a largo plazo definen tu momento profesional. La expansión, el crecimiento internacional y las asociaciones estratégicas están favorecidos. Es tiempo de mirar más allá de tu zona de confort y explorar territorios nuevos. Tu ambición es tu brújula — sigue su dirección con confianza.',
      spiritual: 'Visión amplia y clara para tu camino espiritual se desarrolla. Estás entre dos mundos — lo conocido y lo por descubrir. Desarrolla una perspectiva global de la espiritualidad que integre diferentes tradiciones y culturas. El viaje espiritual te llama hacia horizontes más amplios — responde con valentía.',
      health: 'Planificación de salud a largo plazo con visión estratégica. Equilibra descanso y actividad según tus metas futuras. Actúa con previsión — invierte ahora en hábitos que den frutos durante décadas. Considera planes de salud preventiva y establece rutinas sostenibles que puedas mantener durante años.'
    },
    numerology: '2 - Equilibrio y asociación. Decisión entre dos caminos.',
    timing: 'Cuando Marte está en Aries, o durante fases de planificación.'
  },

  three_of_wands: {
    symbolism: 'Una figura está en un acantilado observando barcos en el mar. Tres varas están firmemente en el suelo. El sol brilla dorado - el éxito se perfila. Los barcos llevan mercancía - las inversiones dan fruto.',
    contexts: {
      love: 'La relación se desarrolla positivamente con ambas partes en la misma sintonía. Las visiones compartidas del futuro fortalecen el vínculo y crean expectativas realistas. Los primeros frutos del esfuerzo compartido se muestran. La confianza mutua crece y se expande como los barcos que navegan hacia nuevos horizontes.',
      career: 'Los negocios se expanden con éxito visible — los primeros resultados de tus inversiones e iniciativas se materializan. Oportunidades internacionales y de crecimiento se presentan. Mantén la visión amplia y la paciencia — los barcos están en camino con mercancías valiosas. Tu liderazgo visionario atrae colaboradores y recursos.',
      spiritual: 'Tu visión espiritual se materializa gradualmente en tu vida cotidiana. Estás en el camino correcto y las confirmaciones del universo llegan regularmente. La perspectiva amplia y la paciencia son tus aliadas en el desarrollo espiritual. Observa desde la altura de tu consciencia expandida y confía en el proceso.',
      health: 'Progresos de salud visibles y alentadores recompensan tu esfuerzo. Estás en el camino correcto con tus hábitos — los resultados a largo plazo comienzan a manifestarse. La expansión de tu bienestar abarca nuevas áreas — viajes de salud, tratamientos internacionales o enfoques globales del bienestar enriquecen tu experiencia.'
    },
    numerology: '3 - Expansión y crecimiento. Primeros frutos de la creatividad.',
    timing: 'Cuando el Sol está en Aries, o durante fases de crecimiento.'
  },

  four_of_wands: {
    symbolism: 'Cuatro varas con guirnaldas forman una puerta festiva. En el fondo gente celebrando y un castillo. Flores y frutas simbolizan cosecha y abundancia. El paisaje es pacífico y festivo.',
    contexts: {
      love: 'Celebración del amor en su máxima expresión — bodas, compromisos, aniversarios o el gozo de construir un hogar juntos. La felicidad doméstica y la armonía reinan en tu vida sentimental. Los rituales de celebración fortalecen el vínculo. Comparte tu alegría con familia y amigos — el amor se multiplica cuando se celebra.',
      career: 'Celebrar hitos profesionales importantes con tu equipo. El espíritu de camaradería y armonía en el trabajo crea un ambiente excepcional. La finalización exitosa de un proyecto merece reconocimiento festivo. El Cuatro de Bastos marca momentos de estabilidad y satisfacción profesional que deben ser honrados.',
      spiritual: 'La comunidad espiritual te sostiene y celebra contigo. Practicar la gratitud por las bendiciones recibidas amplifica la abundancia. Los rituales de celebración — fiestas sagradas, ceremonias de gratitud, danzas rituales — nutren el alma colectiva. La conexión con otros en lo sagrado multiplica la alegría espiritual.',
      health: 'Tiempo para celebrar y disfrutar plenamente de la vida — la salud social es fundamental para el bienestar integral. El equilibrio se logra a través de la alegría compartida, las reuniones festivas y la conexión humana. Tu cuerpo se nutre de la felicidad — la risa, la música y la danza son medicinas poderosas.'
    },
    numerology: '4 - Estabilidad y fundamento. Base segura para celebrar.',
    timing: 'En celebraciones e hitos, especialmente en primavera.'
  },

  five_of_wands: {
    symbolism: 'Cinco figuras luchan con varas - pero es más deporte que guerra. Ropa diferente muestra perspectivas diferentes. El conflicto es creativo, no destructivo. Energía y dinamismo marcan la escena.',
    contexts: {
      love: 'Conflictos y competencia marcan tu vida amorosa, pero son más deportivos que destructivos. La rivalidad juguetona puede añadir chispa, pero las confrontaciones apasionadas necesitan límites. Diferentes perspectivas sobre la relación generan fricción creativa — úsala para crecer juntos en lugar de alejarse.',
      career: 'Competencia intensa en el lugar de trabajo con opiniones diferentes chocando. Los conflictos creativos, bien gestionados, llevan a la innovación y soluciones originales. Múltiples personas compiten por la misma posición o proyecto. Destaca por la calidad de tus ideas, no por la agresividad de tu enfoque.',
      spiritual: 'Conflictos y luchas internas entre diferentes aspectos de tu ser. El crecimiento espiritual a menudo viene a través del desafío y la fricción. Supera las luchas del ego reconociendo que todas las voces interiores merecen ser escuchadas. La integración de perspectivas opuestas produce sabiduría práctica.',
      health: 'Canaliza tu energía competitiva en deportes y actividad física intensa. La competencia sana motiva y empuja tus límites. Reduce el estrés acumulado a través del movimiento vigoroso — artes marciales, deportes de equipo o entrenamiento de alta intensidad. El conflicto interno se disuelve cuando el cuerpo se mueve.'
    },
    numerology: '5 - Cambio y desafío. Energía dinámica.',
    timing: 'En competencias o desafíos, especialmente en verano.'
  },

  six_of_wands: {
    symbolism: 'Un jinete lleva una corona de laurel y es celebrado por una multitud. Su caballo está decorado con guirnaldas verdes. Seis varas se alzan - reconocimiento público. La escena irradia triunfo y éxito.',
    contexts: {
      love: 'Reconocimiento público y orgullo mutuo definen tu relación. El Seis de Bastos celebra el éxito en el amor — tu pareja te admira y tú brillas con ella. La victoria sentimental es visible para todos. Para solteros, tu confianza y carisma atraen admiradores — disfruta del momento triunfal.',
      career: 'Triunfo profesional rotundo y reconocimiento merecido. Tu posición de liderazgo se consolida y el éxito público amplifica tu influencia. Los colegas y superiores celebran tus logros. El Seis de Bastos marca el momento de gloria — aprovéchalo para negociar mejoras y expandir tu alcance.',
      spiritual: 'Reconocimiento espiritual por tu desarrollo y contribución a otros. Ser un ejemplo inspirador para los que te rodean conlleva responsabilidad. Mantener la humildad en medio del éxito espiritual es la prueba más difícil. La verdadera victoria es servir a otros con tu luz sin perder la autenticidad.',
      health: 'Metas de salud alcanzadas con éxito — celebra tus logros físicos y mentales con orgullo legítimo. La motivación a través del reconocimiento — compartir tus progresos, recibir felicitaciones — refuerza los hábitos positivos. Tu vitalidad es evidente y contagiosa. Inspira a otros con tu ejemplo de bienestar.'
    },
    numerology: '6 - Armonía y reconocimiento. Equilibrio en el éxito.',
    timing: 'En victorias y reconocimientos, especialmente cuando Leo está activo.'
  },

  seven_of_wands: {
    symbolism: 'Una figura en terreno elevado se defiende con una vara contra seis desde abajo. Falta un zapato - defensa apresurada. La posición es ventajosa pero desafiante. Determinación en el rostro.',
    contexts: {
      love: 'Defender tu relación contra presiones externas — familia, ex parejas o circunstancias adversas. Los desafíos ponen a prueba la solidez de tu vínculo, pero tu posición elevada te da ventaja. Mantenerte firme en tus convicciones sobre el amor demuestra la profundidad de tu compromiso.',
      career: 'Defender tu posición profesional contra competidores y desafiantes. Mostrar coraje y determinación cuando otros cuestionan tu autoridad o tus logros. El Siete de Bastos requiere vigilancia constante — no bajes la guardia. Tu ventaja estratégica es tu experiencia y la posición que has construido con esfuerzo.',
      spiritual: 'Defender tus convicciones espirituales contra la oposición externa o las dudas internas. La prueba espiritual fortalece tu fe cuando la superas con integridad. Resistir la presión social para abandonar tu camino demuestra la autenticidad de tu práctica. La defensa de lo sagrado es en sí misma un acto sagrado.',
      health: 'Defender activamente tu salud contra amenazas — enfermedades, tentaciones, hábitos negativos que intentan regresar. Luchar contra la enfermedad requiere toda tu fuerza de voluntad y determinación. No cedas terreno ganado en tu bienestar. La vigilancia constante sobre tus hábitos protege las victorias de salud que has logrado.'
    },
    numerology: '7 - Defensa y prueba. Fuerza interior requerida.',
    timing: 'En desafíos y defensa, especialmente cuando Marte está activo.'
  },

  eight_of_wands: {
    symbolism: 'Ocho varas vuelan por el aire sobre un paisaje con un río. Sin figuras humanas - energía pura en movimiento. Las varas apuntan hacia abajo - aterrizaje a la vista. Cambio rápido.',
    contexts: {
      love: 'Desarrollo rápido y emocionante en el amor — mensajes del ser amado, declaraciones súbitas o viajes románticos. Las relaciones a distancia reciben noticias positivas. La comunicación fluye velozmente entre los corazones. Todo se acelera — disfruta del vértigo sin intentar frenar lo que el universo pone en movimiento.',
      career: 'Progreso profesional veloz e imparable. Noticias, comunicaciones y viajes de trabajo se suceden rápidamente. Los proyectos avanzan a velocidad vertiginosa — mantén el ritmo sin perder calidad. El Ocho de Bastos favorece las negociaciones rápidas, los cierres de acuerdos y las decisiones ágiles.',
      spiritual: 'Recibir mensajes espirituales con rapidez y claridad. Percepciones súbitas e inspiraciones divinas llegan como flechas de luz. El flujo de energía espiritual se intensifica — medita para canalizarlo constructivamente. La sincronicidad se multiplica — presta atención a las señales que el universo envía a velocidad creciente.',
      health: 'Recuperación rápida y sorprendente de dolencias o cirugías. La energía vital regresa con fuerza renovada y comienza una fase intensamente activa. Tu metabolismo se acelera — aprovéchalo para establecer nuevos hábitos de ejercicio. El movimiento rápido — correr, nadar, ciclismo — canaliza esta energía vibrante.'
    },
    numerology: '8 - Movimiento rápido y manifestación. Energía en acción.',
    timing: 'En desarrollos rápidos, especialmente a finales de otoño.'
  },

  nine_of_wands: {
    symbolism: 'Una figura herida se apoya en una vara, rodeada de ocho más. Los vendajes muestran batallas pasadas. La mirada vigilante muestra preparación. La figura está agotada pero no derrotada.',
    contexts: {
      love: 'Continuar adelante después de decepciones amorosas requiere valentía. El Nueve de Bastos te anima a superar la desconfianza nacida de heridas pasadas — el último obstáculo antes de la felicidad está frente a ti. No te rindas cuando estás tan cerca de la meta. Las cicatrices emocionales son prueba de tu resistencia, no de tu debilidad.',
      career: 'Persistencia heroica a pesar del agotamiento profesional. Moviliza tus últimas reservas de fuerza — la meta está casi al alcance. El Nueve de Bastos aparece cuando estás a punto de abandonar, recordándote todo lo que has logrado. La resistencia y la determinación en los momentos finales definen a los verdaderos triunfadores.',
      spiritual: 'Resistencia espiritual en los momentos de mayor prueba. No rendirse después de las dificultades es la marca del buscador auténtico. Mantén la vigilancia espiritual — los desafíos más difíciles aparecen justo antes del avance. Tu experiencia acumulada en el camino es tu mayor fortaleza. Confía en la sabiduría de tus cicatrices.',
      health: 'Recuperación después de una enfermedad larga o agotadora — tu cuerpo ha luchado valientemente. La paciencia en el proceso de sanación es esencial ahora. No fuerces la recuperación — permite que tu cuerpo establezca su propio ritmo. Las últimas fases de curación requieren más descanso y menos ambición. Casi has llegado.'
    },
    numerology: '9 - Resistencia y resiliencia. Cerca de la completitud.',
    timing: 'En fases de perseverancia, especialmente cuando Saturno está activo.'
  },

  ten_of_wands: {
    symbolism: 'Una figura lleva diez varas pesadas hacia una ciudad. La espalda está doblada bajo la carga. La meta está cerca, pero la carga es grande. Las varas bloquean la vista.',
    contexts: {
      love: 'La relación se siente como una carga pesada — demasiadas responsabilidades, obligaciones y expectativas aplastan la espontaneidad. Delegar y compartir el peso emocional es urgente. El Diez de Bastos advierte que cargar todo solo destruye el amor. Pide ayuda, establece límites y recuerda que el amor debe nutrir, no agotar.',
      career: 'Sobrecarga laboral extrema con demasiadas tareas y responsabilidades simultáneas. El riesgo de burnout es real e inminente. Establecer prioridades claras y aprender a delegar es crucial para sobrevivir profesionalmente. El Diez de Bastos señala que estás llevando cargas que no te corresponden — suelta lo que puedas.',
      spiritual: 'Sobrecarga espiritual por asumir demasiados compromisos, prácticas o responsabilidades en tu camino. Aprender a soltar es la lección más importante ahora. El peso de las obligaciones espirituales puede convertirse en una prisión. Simplifica tu práctica — a veces menos es infinitamente más.',
      health: 'Agotamiento físico severo por sobrecarga del sistema nervioso, muscular y emocional. El descanso es urgentemente necesario — tu cuerpo no puede sostener este ritmo. Dolores de espalda, tensión muscular crónica y fatiga extrema son señales claras. Delega responsabilidades, toma vacaciones y prioriza la recuperación sobre el rendimiento.'
    },
    numerology: '10 - Completitud y sobrecarga. Fin de un ciclo.',
    timing: 'En sobrecarga, especialmente al final de proyectos.'
  },

  page_of_wands: {
    symbolism: 'Una persona joven sostiene una vara y la observa con curiosidad. El desierto en el fondo muestra potencial para crecimiento. La decoración de plumas muestra creatividad. La postura es expectante y aventurera.',
    contexts: {
      love: 'Nuevos intereses románticos despiertan tu curiosidad — coqueteos juguetones, mensajes sorpresa y aventuras emocionales marcan este período. El entusiasmo juvenil por el amor es contagioso y atractivo. Para solteros, explora sin comprometerte demasiado pronto. En pareja, aporta frescura y diversión a la rutina.',
      career: 'Nuevas ideas creativas y entusiasmo por aprender definen tu momento profesional. Como pasante o principiante en un nuevo campo, tu curiosidad es tu mayor activo. Explora oportunidades sin miedo al fracaso — cada experiencia es aprendizaje. El Paje de Bastos anuncia noticias profesionales que encienden tu pasión.',
      spiritual: 'Curiosidad espiritual insaciable que te lleva a explorar nuevos caminos, tradiciones y prácticas. Como principiante entusiasta, absorbes conocimiento con la mente abierta de un niño. Cada descubrimiento espiritual te llena de asombro y energía. Prueba diferentes técnicas de meditación, lee ampliamente y experimenta sin prejuicios.',
      health: 'Nueva energía juvenil y entusiasmo por probar actividades físicas diferentes. Explorar deportes que nunca has considerado — escalada, surf, danza — renueva tu vitalidad. La curiosidad sobre nutrición y bienestar te lleva a descubrimientos saludables. Tu cuerpo responde con alegría a la variedad y la aventura.'
    },
    numerology: 'Paje - Mensajero y principiante. Nuevas posibilidades se anuncian.',
    timing: 'En primavera o en nuevas empresas.'
  },

  knight_of_wands: {
    symbolism: 'Un caballero en un caballo encabritado, vara en mano. Salamandras en la ropa - elemento fuego. El desierto con pirámides muestra tierras extranjeras. Pasión y aventura marcan la figura.',
    contexts: {
      love: 'Amante apasionado pero potencialmente fugaz — el Caballero de Bastos trae aventura, emoción y sentimientos impulsivos al amor. La atracción es intensa pero puede carecer de profundidad si no se cultiva. Para solteros, un romance torbellino está en el horizonte. En pareja, inyecta aventura y espontaneidad en la rutina.',
      career: 'Cambios profesionales rápidos, proyectos aventureros y disposición al riesgo calculado definen este período. El Caballero de Bastos favorece viajes de negocios, oportunidades internacionales y emprendimientos audaces. Tu energía y carisma abren puertas — actúa mientras el hierro está caliente pero no quemes puentes.',
      spiritual: 'Aventuras espirituales emocionantes te esperan — peregrinajes, retiros en lugares exóticos, encuentros con maestros de diferentes tradiciones. El espíritu peregrino busca inspiración en tierras lejanas y experiencias nuevas. Tu búsqueda espiritual es apasionada e intensa — canaliza esa energía sin dispersarte demasiado.',
      health: 'Energía desbordante y actitud aventurera hacia el cuerpo. Los deportes de aventura, los viajes activos y la acción física intensa te benefician enormemente. Cuidado con la impulsividad — los accidentes pueden ocurrir cuando actúas sin pensar. Canaliza tu energía abundante en actividades que desafíen tus límites de forma segura.'
    },
    numerology: 'Caballero - Acción y movimiento. Energía en movimiento.',
    timing: 'En acciones rápidas, especialmente cuando Marte está activo.'
  },

  queen_of_wands: {
    symbolism: 'Una reina segura de sí misma sentada en un trono con leones y girasoles. Un gato negro a sus pies muestra poder intuitivo. La vara en su mano simboliza creatividad y poder. Su mirada es cálida pero determinada.',
    contexts: {
      love: 'Pareja apasionada, segura de sí misma e independiente que no pierde su identidad en la relación. El amor cálido y generoso de la Reina de Bastos ilumina todo a su alrededor. Su presencia magnética atrae admiradores naturalmente. En pareja, mantener la independencia y la pasión personal enriquece la relación enormemente.',
      career: 'Mujer de negocios exitosa o líder carismática con talento creativo excepcional. El liderazgo natural de la Reina de Bastos combina visión, carisma e influencia para inspirar equipos. Tu presencia en reuniones y presentaciones es magnética. Emprende con confianza — tu energía creativa convierte ideas en imperios.',
      spiritual: 'Líder espiritual que combina intuición profunda con fuerza de voluntad inquebrantable. La feminidad sagrada se expresa a través de la creatividad, la pasión y el poder personal. Tu presencia espiritual inspira y transforma a quienes te rodean. Practica la alquimia de convertir pasión en propósito y deseo en devoción.',
      health: 'Vitalidad fuerte y sensación corporal segura y poderosa. La energía y alegría de vivir de la Reina de Bastos son contagiosas. Tu relación con tu cuerpo es de celebración y confianza. Practica ejercicios que combinen fuerza con gracia — danza, yoga dinámico, artes marciales. Tu fuego interior mantiene tu salud radiante.'
    },
    numerology: 'Reina - Madurez y dominio. Fuego interior dominado.',
    timing: 'Cuando Leo o Aries está activo, o en tareas de liderazgo.'
  },

  king_of_wands: {
    symbolism: 'Un rey poderoso en un trono con salamandras y leones. Una vara en la mano muestra autoridad y visión. La mirada está dirigida hacia adelante - orientación al futuro. Su presencia irradia capacidad de liderazgo.',
    contexts: {
      love: 'Pareja apasionada, generosa y profundamente leal que lidera con el ejemplo en la relación. El Rey de Bastos ofrece protección, visión compartida y un amor que inspira crecimiento mutuo. Su presencia dominante puede ser intensa — busca equilibrio entre liderar y compartir el poder. La relación florece cuando ambos brillan.',
      career: 'Empresario exitoso o líder visionario con disposición calculada al riesgo. El Rey de Bastos domina su campo con carisma, visión estratégica y acción decisiva. Tu liderazgo inspira lealtad y excelencia en tu equipo. Es momento de tomar decisiones audaces, expandir horizontes y dejar tu marca en la industria.',
      spiritual: 'Líder espiritual maduro con visión clara y fuerza de voluntad para materializar su misión. El dominio sobre el ego permite que la sabiduría guíe la acción. Tu presencia espiritual es una antorcha que ilumina el camino de otros. Usa tu poder con responsabilidad — la verdadera maestría es servicio, no dominio.',
      health: 'Constitución física fuerte y fuerza de voluntad excepcional para mantener la salud óptima. El liderazgo sobre tu propio cuerpo — disciplina, consistencia, determinación — produce resultados extraordinarios. Tu energía vital es abundante — distribúyela sabiamente entre trabajo, ejercicio y descanso. La vitalidad del Rey requiere gestión inteligente.'
    },
    numerology: 'Rey - Dominio supremo. Visión y liderazgo.',
    timing: 'En tareas de liderazgo, especialmente cuando Leo está activo.'
  },

  // ============================================================================
  // MINOR ARCANA - CUPS (14 cards)
  // ============================================================================

  ace_of_cups: {
    symbolism: 'Una mano desde una nube sostiene una copa desbordante. Cinco corrientes de agua simbolizan los cinco sentidos y emociones desbordantes. La paloma con la hostia muestra amor divino. Flores de loto en el agua representan despertar espiritual.',
    contexts: {
      love: 'Nuevo comienzo emocional desbordante — el As de Copas trae amor incondicional, sentimientos profundos y apertura del corazón. Para solteros, un amor transformador está por llegar. En pareja, la renovación emocional inunda la relación con frescura y ternura. Permítete sentir sin reservas — este es el momento de abrirte completamente.',
      career: 'Nuevo comienzo creativo que llena tu profesión de realización emocional y satisfacción profunda. Las decisiones intuitivas guían tu camino profesional con sabiduría del corazón. Proyectos artísticos, terapéuticos o humanitarios florecen bajo esta energía. Tu trabajo se convierte en expresión de tu alma.',
      spiritual: 'Despertar espiritual a través del amor divino que inunda tu ser. La apertura del chakra del corazón permite recibir gracia y compasión cósmica. Practica la meditación del corazón, la oración contemplativa y los rituales de agua sagrada. El amor incondicional es la puerta principal hacia la iluminación.',
      health: 'Sanación emocional profunda que restaura el equilibrio interior. Fortalecer el corazón y la circulación a través de prácticas amorosas — meditación, yoga del corazón, hidroterapia. Practicar el amor propio como medicina fundamental. El perdón — a ti mismo y a otros — libera bloqueos que afectan la salud física.'
    },
    numerology: '1 - Comienzo emocional puro. Fuente del amor.',
    timing: 'En nuevos comienzos emocionales, especialmente en verano.'
  },

  two_of_cups: {
    symbolism: 'Dos figuras intercambian copas bajo una cabeza de león alada (Caduceo). Rosas rojas y lirios blancos muestran pasión y pureza. La conexión es igualitaria y armoniosa.',
    contexts: {
      love: 'Asociación profunda y conexión del alma que trasciende lo ordinario. El Dos de Copas celebra el compromiso igualitario, la atracción mutua y la armonía perfecta entre dos personas. Para solteros, una conexión significativa está por manifestarse. En pareja, el vínculo se profundiza hacia niveles de intimidad previamente desconocidos.',
      career: 'Asociación de negocios armoniosa y colaboración basada en respeto mutuo. Los cierres de contratos y acuerdos se realizan con satisfacción para ambas partes. El Dos de Copas en lo profesional favorece fusiones, alianzas estratégicas y relaciones laborales que combinan afinidad personal con objetivos compartidos.',
      spiritual: 'Asociación espiritual sagrada que une dos almas en propósito común. La conexión sagrada entre maestro y estudiante, entre compañeros de camino o entre el yo humano y lo divino se fortalece. Integrar la dualidad interior — razón e intuición, acción y contemplación — produce armonía profunda.',
      health: 'Sanación a través de relaciones nutritivas y apoyo emocional genuino. El equilibrio emocional se restaura cuando compartes tus cargas con alguien de confianza. Las terapias de pareja, los grupos de apoyo y las amistades sanadoras contribuyen enormemente a tu bienestar. La conexión humana auténtica es medicina para el alma.'
    },
    numerology: '2 - Asociación y dualidad. Dos se vuelven uno.',
    timing: 'En nuevas asociaciones, especialmente cuando Venus está activa.'
  },

  three_of_cups: {
    symbolism: 'Tres mujeres levantan sus copas en un brindis. Frutas y flores las rodean - cosecha y abundancia. Bailan en círculo - alegría y comunidad. Los colores son vivos y festivos.',
    contexts: {
      love: 'Alegría desbordante y celebración del amor en comunidad. Las amistades leales apoyan tu vida sentimental y crean un entorno festivo. Los tiempos sociales traen encuentros románticos inesperados. El Tres de Copas celebra el amor en todas sus formas — romántico, fraternal, comunitario — con brindis y risas compartidas.',
      career: 'Trabajo en equipo excepcional y celebración de éxitos compartidos. La colaboración creativa entre colegas produce resultados brillantes. Celebrar con el equipo fortalece los lazos profesionales y motiva nuevos logros. Los proyectos grupales florecen bajo esta energía festiva y cooperativa.',
      spiritual: 'Comunidad espiritual vibrante que celebra la conexión y la alegría compartida. Compartir tu camino con otros multiplicará tus bendiciones. Practicar la gratitud en grupo — círculos de meditación, ceremonias, rituales festivos — amplifica la energía espiritual. La alegría colectiva es una de las frecuencias espirituales más elevadas.',
      health: 'La salud social es fundamental — la alegría compartida, la risa y la conexión humana son medicina poderosa. Las reuniones festivas con personas queridas nutren cuerpo y alma simultáneamente. La comunidad fortalece la resiliencia ante la enfermedad. Participa en actividades grupales que combinen movimiento con diversión.'
    },
    numerology: '3 - Alegría y creatividad. Síntesis en comunidad.',
    timing: 'En celebraciones y reuniones, especialmente en otoño.'
  },

  four_of_cups: {
    symbolism: 'Una figura sentada bajo un árbol, brazos cruzados, tres copas frente a ella. Una mano desde una nube ofrece una cuarta copa que es ignorada. Contemplación e insatisfacción marcan la escena.',
    contexts: {
      love: 'Insatisfacción emocional y apatía en la relación — las nuevas posibilidades de amor se pasan por alto mientras te enfocas en lo que falta. El vacío interior no se llena con otra persona sino con autoconocimiento. El Cuatro de Copas invita a examinar si tu insatisfacción es real o un producto de expectativas irrealistas.',
      career: 'Aburrimiento y estancamiento profesional — las ofertas y oportunidades se ignoran por apatía o exceso de confort. Es tiempo de reflexión profunda sobre qué realmente quieres de tu carrera. La mano que ofrece la cuarta copa representa oportunidades que no ves por estar mirando en la dirección equivocada.',
      spiritual: 'Apatía espiritual que requiere ir hacia adentro en lugar de buscar nuevas técnicas externas. Descubrir nuevas perspectivas desde la quietud y la contemplación. El desencanto espiritual puede ser una etapa necesaria de maduración — no huyas de la sequedad, explórala. La meditación profunda revela lo que la actividad oculta.',
      health: 'Agotamiento emocional y falta de motivación para cuidar tu bienestar. El cuerpo refleja el estado del alma — cuando el espíritu está apático, el cuerpo se resiente. Es tiempo de trabajo interior antes de buscar soluciones externas. Reconecta con lo que te hace sentir vivo y deja que esa chispa renueve tu vitalidad.'
    },
    numerology: '4 - La estabilidad se convierte en estancamiento. Contemplación necesaria.',
    timing: 'En insatisfacción, especialmente cuando la Luna está en Cáncer.'
  },

  five_of_cups: {
    symbolism: 'Una figura encapuchada llora sobre tres copas derramadas. Dos copas de pie detrás de ella no son notadas. Un río y un puente en el fondo muestran el camino adelante. El cielo es gris.',
    contexts: {
      love: 'Duelo y pérdida en el amor que oscurecen tu perspectiva. El enfoque obsesivo en lo negativo — las tres copas derramadas — te impide ver las dos que permanecen de pie detrás de ti. La reconciliación es posible si cambias tu punto de vista. El Cinco de Copas enseña que el duelo es necesario pero no debe convertirse en tu identidad.',
      career: 'Decepción y pérdida profesional que duelen profundamente. Lo que queda — habilidades, experiencia, contactos — se pasa por alto en medio del dolor. Es tiempo de hacer duelo brevemente y luego seguir adelante con determinación. Cada fracaso profesional contiene semillas de éxito futuro — búscalas entre los escombros.',
      spiritual: 'Procesar el duelo espiritual con honestidad y compasión hacia ti mismo. Aprender a soltar lo que ya no puede ser es la lección más difícil del alma. No perder la esperanza cuando la oscuridad parece absoluta — el puente detrás de ti lleva a tierras más luminosas. El dolor consciente es transformación, el dolor negado es prisión.',
      health: 'El duelo emocional no procesado pesa sobre el cuerpo — sistema inmunológico debilitado, tensión crónica, insomnio. Permitir el proceso de duelo con su ritmo natural es esencial para la salud. Enfocarse en lo que queda — la vida, las capacidades, las relaciones — restaura gradualmente la vitalidad. Busca apoyo terapéutico profesional.'
    },
    numerology: '5 - Pérdida y cambio. A través del duelo hacia la renovación.',
    timing: 'En pérdidas, especialmente en otoño o invierno.'
  },

  six_of_cups: {
    symbolism: 'Un niño le da a otro una taza llena de flores. Una casa antigua y jardín simbolizan nostalgia. La escena es cálida e inocente. Seis copas con flores blancas están distribuidas.',
    contexts: {
      love: 'Recuerdos de infancia y nostalgia tiñen tu vida sentimental de dulzura. La reunión con un viejo amor o la reconexión con sentimientos inocentes del pasado marca este período. El afecto puro y desinteresado — como el de la infancia — es la forma más sanadora de amar. Regresa a la sencillez emocional.',
      career: 'Retomar viejos contactos profesionales o perseguir sueños de infancia que abandonaste prematuramente. Las memorias creativas de tu pasado contienen claves para tu éxito futuro. Un antiguo colega o mentor puede reaparecer con una oferta valiosa. Los negocios familiares o las profesiones vocacionales de la infancia te llaman.',
      spiritual: 'Sanar al niño interior es la práctica espiritual más importante ahora. Integrar el pasado — con sus heridas y sus regalos — te libera para vivir plenamente el presente. Reencontrar la inocencia y el asombro que tenías de niño rejuvenece tu espíritu. Visita lugares de tu infancia como peregrinaje sagrado del alma.',
      health: 'Sanación a través de reconectar con los placeres simples de la infancia — jugar, reír sin motivo, correr por el puro placer. Procesar experiencias infantiles no resueltas libera tensiones crónicas almacenadas en el cuerpo. Disfrutar de la comida casera, los baños largos y las siestas sin culpa restaura una vitalidad olvidada.'
    },
    numerology: '6 - Armonía a través del recuerdo. Conectar pasado y presente.',
    timing: 'En reuniones, especialmente en el entorno de la infancia.'
  },

  seven_of_cups: {
    symbolism: 'Una silueta contempla siete copas en las nubes, llenas de símbolos: rostro, serpiente, castillo, joyas, corona de laurel, dragón, luz. Ilusión y fantasía dominan. La elección es confusa.',
    contexts: {
      love: 'Fantasías románticas y expectativas irrealistas nublan tu juicio sentimental. Demasiadas opciones — personas, estilos de relación, fantasías — crean parálisis. El Siete de Copas invita a encontrar claridad distinguiendo entre lo que realmente deseas y lo que solo es una ilusión seductora. Baja de las nubes al corazón.',
      career: 'Muchas posibilidades profesionales pero confusión paralizante sobre cuál elegir. Los sueños grandiosos chocan con la realidad práctica. Es momento de tomar una decisión concreta y comprometerte con ella. El Siete de Copas advierte contra perseguir múltiples caminos simultáneamente — elige uno y profundiza.',
      spiritual: 'Ilusión espiritual y materialismo espiritual — la trampa de confundir experiencias excitantes con verdadero crecimiento. Distinguir entre deseos del ego y llamados del alma requiere discernimiento agudo. Practica la visión clara a través de la meditación, el ayuno de estímulos y la honestidad radical contigo mismo.',
      health: 'Fantasías sobre soluciones mágicas de salud — dietas milagrosas, suplementos maravillosos, curas instantáneas — pueden distraerte de lo que realmente funciona. Establece metas de salud realistas y alcanzables. Las adicciones a sustancias, pantallas o comportamientos son posibles. Busca la verdad sobre tu cuerpo, no la ilusión cómoda.'
    },
    numerology: '7 - Ilusión y elección. Muchas posibilidades, una verdad.',
    timing: 'En confusión y decisiones, especialmente cuando Neptuno está activo.'
  },

  eight_of_cups: {
    symbolism: 'Una figura camina alejándose de ocho copas apiladas hacia las montañas. La luna ilumina el camino. Un hueco en las copas muestra que algo falta. El viaje comienza de noche.',
    contexts: {
      love: 'Dejar una relación que ya no nutre tu alma en busca de algo más auténtico y profundo. El viaje emocional del Ocho de Copas es solitario pero necesario. Seguir los llamados interiores del corazón aunque signifique abandonar la comodidad. La valentía de partir es también un acto de amor propio.',
      career: 'Dejar el éxito material atrás en busca de un significado más profundo en tu trabajo. El Ocho de Copas aparece cuando logras todo lo que pensabas querer y descubres que no es suficiente. Un nuevo comienzo profesional motivado por propósito, no por dinero, transforma tu relación con el trabajo.',
      spiritual: 'Búsqueda espiritual profunda que requiere dejar atrás lo material, lo cómodo y lo familiar. El peregrinaje — físico o metafórico — es tu camino ahora. Caminar bajo la luna hacia lo desconocido con fe ciega es el acto espiritual más valiente. Soltar lo que ya conoces para descubrir lo que aún no imaginas.',
      health: 'Cambiar radicalmente tu estilo de vida dejando atrás hábitos, entornos o relaciones que perjudican tu salud. Nuevos caminos hacia la sanación se abren cuando abandonas lo familiar pero dañino. Un cambio de ambiente — mudanza, viaje, retiro — puede ser exactamente lo que tu cuerpo y mente necesitan para regenerarse.'
    },
    numerology: '8 - Soltar por meta superior. Transición y búsqueda.',
    timing: 'En despedidas y nuevos comienzos, especialmente de noche.'
  },

  nine_of_cups: {
    symbolism: 'Una figura satisfecha sentada frente a nueve copas dispuestas como trofeos. La sonrisa muestra auto-satisfacción. La postura es abierta y relajada. La carta de los deseos del tarot.',
    contexts: {
      love: 'Los deseos del corazón se hacen realidad — la realización emocional plena corona tu vida sentimental. El Nueve de Copas es la carta de los deseos cumplidos en el amor. El amor propio y la satisfacción interior atraen relaciones igualmente satisfactorias. Disfruta este momento de plenitud emocional sin culpa ni miedo.',
      career: 'Los deseos profesionales se cumplen con creces — promociones, reconocimiento, abundancia financiera. El éxito sabe dulce y mereces disfrutarlo. La auto-satisfacción legítima por tus logros refuerza tu confianza para emprender nuevas metas. El Nueve de Copas celebra el trabajo bien hecho y las recompensas merecidas.',
      spiritual: 'Manifestar deseos espirituales profundos se vuelve posible. Practicar la gratitud por todas las bendiciones recibidas amplifica la abundancia interior. La riqueza espiritual — paz, sabiduría, compasión — es tu mayor tesoro. El Nueve de Copas recuerda que la verdadera satisfacción viene de dentro, no de fuera.',
      health: 'Los deseos de salud se cumplen satisfactoriamente — metas de fitness alcanzadas, diagnósticos positivos, vitalidad restaurada. Disfrutar tu cuerpo con placer y gratitud es la mejor medicina. El bienestar integral florece cuando te permites sentirte bien sin reservas. Celebra cada victoria de salud con alegría genuina.'
    },
    numerology: '9 - Cumplimiento de deseos. Cerca de la completitud.',
    timing: 'En cumplimiento de deseos, especialmente cuando Júpiter está activo.'
  },

  ten_of_cups: {
    symbolism: 'Una pareja con brazos extendidos bajo un arcoíris de diez copas. Los niños bailan junto a ellos. Una casa acogedora y paisaje verde. Armonía familiar perfecta y realización emocional.',
    contexts: {
      love: 'Armonía familiar perfecta y felicidad duradera — el Diez de Copas es la carta del final feliz en el amor. La relación alcanza su plenitud con compromiso, confianza y alegría compartida. El arcoíris de las diez copas bendice la unión con promesa de abundancia emocional. Para solteros, la familia soñada se acerca.',
      career: 'Trabajo soñado que equilibra perfectamente vida profesional y personal. Tu equipo funciona como una familia — con apoyo mutuo, respeto y objetivos compartidos. La satisfacción profesional a largo plazo se logra cuando el trabajo tiene significado más allá del salario. El Diez de Copas celebra la armonía total entre vocación y vida.',
      spiritual: 'Familia espiritual que crea el cielo en la tierra a través del amor compartido. El amor divino se manifiesta en las relaciones cotidianas — cada abrazo, cada comida compartida, cada momento de conexión es sagrado. La completitud espiritual no es un estado solitario sino una experiencia comunitaria de amor incondicional.',
      health: 'Salud familiar integral donde el entorno de apoyo amoroso nutre el bienestar de todos. El bienestar holístico se extiende a cada miembro de la familia. La alegría familiar, los rituales compartidos y la seguridad emocional crean las condiciones ideales para una salud floreciente a largo plazo.'
    },
    numerology: '10 - Realización emocional completa. Felicidad.',
    timing: 'En alegría familiar, especialmente en fiestas.'
  },

  page_of_cups: {
    symbolism: 'Una persona joven sostiene una copa de la cual asoma un pez. Sorpresa y asombro en el rostro. La ropa es floreada y fluida. El mar en el fondo. Mensajes emocionales.',
    contexts: {
      love: 'Noticias románticas sorprendentes y amor joven lleno de inocencia y asombro. Las sorpresas emocionales — declaraciones inesperadas, regalos del corazón, coincidencias románticas — llenan este período. El Paje de Copas trae mensajes del mundo de los sentimientos. Mantente abierto a lo inesperado y mágico en el amor.',
      career: 'Ideas creativas frescas y percepciones intuitivas sobre nuevos proyectos emocionales. El Paje de Copas anuncia oportunidades en campos artísticos, terapéuticos o de cuidado. Tu sensibilidad es un activo profesional, no una debilidad. Nuevas ofertas llegan envueltas en inspiración — acéptalas con entusiasmo.',
      spiritual: 'Mensajes espirituales llegan de formas inesperadas — sincronicidades, sueños vívidos, encuentros significativos. Las habilidades mediúmnicas e intuitivas despiertan o se fortalecen. La apertura a lo invisible y lo misterioso enriquece tu camino. Como el pez que asoma de la copa, la realidad espiritual emerge sorpresivamente.',
      health: 'Sensibilidad emocional aumentada que afecta tu bienestar físico. Prestar atención a las señales sutiles del cuerpo — emociones atrapadas, intuiciones sobre la salud. La sanación intuitiva a través de escuchar profundamente lo que tu cuerpo comunica puede revelar las raíces de malestares crónicos.'
    },
    numerology: 'Paje - Mensajero emocional. Nuevos sentimientos se anuncian.',
    timing: 'En noticias emocionales, especialmente en primavera.'
  },

  knight_of_cups: {
    symbolism: 'Un caballero en un caballo blanco sostiene una copa con cuidado. Su casco tiene alas - fantasía e inspiración. El agua fluye suavemente. El caballero se mueve lenta y deliberadamente.',
    contexts: {
      love: 'Pretendiente romántico encantador que se acerca con elegancia y devoción. Una propuesta de matrimonio o declaración formal de amor es posible. El Caballero de Copas seduce con poesía, belleza y gestos caballerosos. Para solteros, un admirador soñador busca conquistar tu corazón. En pareja, el romanticismo se renueva con gestos memorables.',
      career: 'Ofertas creativas atractivas y negociaciones diplomáticas que avanzan con elegancia. Los proyectos artísticos — música, escritura, diseño, cine — reciben impulso especial. El Caballero de Copas favorece las profesiones donde la sensibilidad y la estética son ventajas competitivas. Presenta tus ideas con belleza y emoción.',
      spiritual: 'Búsqueda espiritual romántica e idealista — el Grial sagrado se busca con devoción y pasión. La espiritualidad romántica encuentra lo divino en la belleza, el arte y el amor humano. Tu camino espiritual se enriquece con poesía mística, música sacra y contemplación de la belleza. El amor es tu camino hacia Dios.',
      health: 'Sanación gentil y terapias basadas en belleza y armonía. Los métodos artísticos de curación — musicoterapia, arteterapia, danzaterapia — producen resultados excepcionales ahora. La sanación emocional a través de expresiones creativas libera bloqueos profundos. Trata tu cuerpo como una obra de arte merecedora de cuidado exquisito.'
    },
    numerology: 'Caballero - Acción romántica. Sentimientos en movimiento.',
    timing: 'En gestos románticos, especialmente cuando Venus está activa.'
  },

  queen_of_cups: {
    symbolism: 'Una reina soñadora sentada junto al agua sosteniendo una copa ornamentada. Sirenas en el trono muestran profundidad emocional. Su mirada está dirigida hacia adentro. Piedras a sus pies tocan el agua.',
    contexts: {
      love: 'Pareja empática, intuitiva y profundamente compasiva que ofrece amor incondicional. La sabiduría emocional de la Reina de Copas sana heridas del corazón con su presencia amorosa. Su capacidad de sentir lo que otros sienten crea conexiones extraordinariamente profundas. En relaciones, aporta comprensión que trasciende las palabras.',
      career: 'Liderazgo creativo guiado por la intuición y la inteligencia emocional. Las decisiones intuitivas en los negocios producen resultados sorprendentemente acertados. Las profesiones de sanación, counseling, arte y cuidado están especialmente favorecidas. Tu capacidad de leer a las personas es tu mayor ventaja competitiva.',
      spiritual: 'Habilidades mediúmnicas y empáticas alcanzan su plenitud. La maestría emocional permite navegar las profundidades del inconsciente con gracia. Vivir la compasión como práctica diaria — no como ideal abstracto — transforma tu espiritualidad. La Reina de Copas encarna la sabiduría femenina de las aguas profundas.',
      health: 'Sanadora emocional natural cuya presencia alivia el sufrimiento ajeno. Los elementos de agua — baños, natación, hidroterapia — benefician enormemente tu salud. El trabajo corporal intuitivo — escuchar al cuerpo con empatía profunda — revela las necesidades reales de tu organismo. Tu sensibilidad emocional es una herramienta de diagnóstico.'
    },
    numerology: 'Reina - Madurez emocional. Maestría de sentimientos.',
    timing: 'En asuntos emocionales, especialmente cuando la Luna está activa.'
  },

  king_of_cups: {
    symbolism: 'Un rey sentado en un trono en el mar tormentoso, pero permanece calmado. Los peces saltan a su alrededor. Sostiene copa y cetro - control emocional. El barco en el fondo muestra viaje y comercio.',
    contexts: {
      love: 'Pareja emocionalmente estable y sabia que ofrece consejo certero y amor maduro. El Rey de Copas mantiene la calma en las tormentas emocionales y proporciona un puerto seguro para los sentimientos. Su amor es profundo, constante y confiable. En relaciones, aporta estabilidad emocional sin reprimir la sensibilidad.',
      career: 'Inteligencia emocional excepcional aplicada a los negocios — el Rey de Copas lidera con diplomacia, empatía y visión estratégica. Las empresas creativas prosperan bajo su dirección equilibrada. Tu capacidad de mantener la calma en crisis profesionales te distingue como líder. Los negocios internacionales y las negociaciones complejas se resuelven con gracia.',
      spiritual: 'Madurez espiritual plena con maestría sobre las emociones — ni represión ni desbordamiento, sino flujo consciente. La sabiduría compasiva del Rey de Copas integra cabeza y corazón en perfecta armonía. Tu presencia espiritual es como un océano profundo — calmado en la superficie, infinitamente rico en las profundidades.',
      health: 'Estabilidad emocional que se traduce en salud robusta y equilibrada. Permanecer calmado en las tormentas de la vida protege tu sistema nervioso y cardiovascular. La sabiduría sobre el cuerpo — saber cuándo actuar y cuándo descansar — es tu mejor medicina. Tu equilibrio emocional es la base de tu bienestar físico.'
    },
    numerology: 'Rey - Maestría emocional suprema. Liderazgo sabio.',
    timing: 'En liderazgo emocional, especialmente cuando Neptuno está activo.'
  },

  // ============================================================================
  // MINOR ARCANA - SWORDS (14 cards)
  // ============================================================================

  ace_of_swords: {
    symbolism: 'Una mano desde una nube sostiene una espada erguida, coronada con corona de laurel y ramas de olivo. Las montañas en el fondo muestran desafíos. La corona simboliza victoria a través del intelecto.',
    contexts: {
      love: 'Claridad mental absoluta en el amor — la verdad sobre tus sentimientos y tu relación se revela con fuerza. La comunicación honesta y directa corta a través de la confusión emocional. Un avance significativo en la relación llega cuando ambos se atreven a hablar sin filtros. La verdad libera aunque inicialmente duela.',
      career: 'Nuevas ideas brillantes y avances intelectuales transforman tu panorama profesional. La claridad mental te permite ver soluciones que antes estaban ocultas. La verdad sale a la luz en asuntos laborales — úsala a tu favor. El As de Espadas favorece decisiones rápidas, presentaciones contundentes y negociaciones directas.',
      spiritual: 'Iluminación mental súbita que corta a través de la ilusión y revela la verdad desnuda. Reconocer la verdad sobre ti mismo — tus motivaciones, tus miedos, tus deseos auténticos — es el primer paso hacia la libertad espiritual. Los avances mentales producen transformaciones profundas cuando se integran con el corazón.',
      health: 'Claridad diagnóstica sobre tu estado de salud — los resultados médicos son precisos y reveladores. Las intervenciones quirúrgicas están favorecidas. La agudeza mental y la capacidad de tomar decisiones informadas sobre tu salud son tus mayores aliadas. Corta de raíz los hábitos dañinos con determinación intelectual.'
    },
    numerology: '1 - Comienzo intelectual puro. Semilla de la verdad.',
    timing: 'En avances y percepciones, especialmente en primavera.'
  },

  two_of_swords: {
    symbolism: 'Una figura con los ojos vendados sostiene dos espadas cruzadas. La luna brilla sobre el agua. Rocas en el fondo muestran obstáculos. La postura es defensiva e indecisa.',
    contexts: {
      love: 'Punto muerto emocional donde corazón y mente están en conflicto irreconciliable. Evitas tomar una decisión sobre la relación por miedo a las consecuencias. El Dos de Espadas indica que la indecisión prolongada causa más daño que cualquier elección. Quita la venda de los ojos y enfrenta la realidad sentimental.',
      career: 'Estancamiento profesional por una decisión importante que no te atreves a tomar. Falta información crucial o tienes miedo de las consecuencias. El Dos de Espadas recomienda buscar perspectivas externas, recopilar datos y confiar en tu intuición cuando la lógica no basta. La parálisis es peor que una decisión imperfecta.',
      spiritual: 'Conflicto interno entre creencias opuestas que bloquea tu progreso espiritual. La verdad está temporalmente oculta detrás del velo de la indecisión. La meditación profunda, especialmente la contemplación silenciosa, puede revelar el camino correcto. A veces la respuesta no es elegir un lado sino integrar ambos.',
      health: 'Ignorar síntomas o evitar diagnósticos por miedo a la verdad. El Dos de Espadas en salud urge a buscar una segunda opinión y enfrentar la realidad médica. Los problemas psicosomáticos — dolores de cabeza, tensión en hombros — reflejan el conflicto interior no resuelto. La decisión de actuar es el primer paso hacia la sanación.'
    },
    numerology: '2 - Dualidad y bloqueo. Decisión entre dos caminos.',
    timing: 'En bloqueos de decisión, especialmente en luna nueva.'
  },

  three_of_swords: {
    symbolism: 'Tres espadas atraviesan un corazón rojo. Lluvia y nubes grises en el fondo. El dolor es obvio y profundo. Símbolo del dolor de corazón y duelo.',
    contexts: {
      love: 'Dolor de corazón profundo, separación o traición que atraviesa el alma. Las verdades dolorosas sobre la relación salen a la luz de forma inevitable. El Tres de Espadas no permite la negación — el dolor debe ser sentido para ser superado. La sanación comienza cuando aceptas el sufrimiento sin resistirlo ni evitarlo.',
      career: 'Decepciones profesionales amargas y críticas que hieren profundamente. Proyectos queridos fracasan o reciben rechazos inesperados. Las noticias difíciles en el trabajo requieren fortaleza emocional. Sin embargo, cada herida profesional contiene una lección valiosa — examina qué puedes aprender de este dolor.',
      spiritual: 'La apertura del corazón a través del dolor es paradójicamente uno de los caminos espirituales más poderosos. El sufrimiento consciente como maestro desarrolla compasión genuina hacia ti mismo y los demás. Cada espada que atraviesa el corazón también lo abre más. La empatía profunda nace de las heridas propias.',
      health: 'Problemas cardíacos y cardiovasculares pueden manifestarse — presta atención a la salud del corazón. El dolor emocional no procesado se somatiza en el pecho, los pulmones y el sistema circulatorio. Procesar el duelo activamente — terapia, escritura, llanto — es esencial para prevenir complicaciones físicas.'
    },
    numerology: '3 - El dolor como crecimiento. A través del sufrimiento a la sabiduría.',
    timing: 'En separaciones y dolor de corazón, especialmente en invierno.'
  },

  four_of_swords: {
    symbolism: 'Una figura caballeresca yace en una tumba. Tres espadas cuelgan en la pared, una yace bajo la figura. Una vidriera muestra una escena de bendición. Descanso y recuperación después de la batalla.',
    contexts: {
      love: 'Pausa necesaria en la relación para reflexionar, sanar heridas y recuperar perspectiva. El Cuatro de Espadas recomienda un tiempo de silencio antes de tomar decisiones sentimentales importantes. La sanación emocional requiere espacio y soledad temporal. Un nuevo comienzo será posible después de este descanso consciente.',
      career: 'Descanso profesional absolutamente necesario — vacaciones, baja, retiro o simplemente desconectar del trabajo. El Cuatro de Espadas aparece cuando el agotamiento mental amenaza tu rendimiento. Re-estrategizar desde la calma produce mejores resultados que forzar la productividad. Tu mente necesita recuperarse para brillar de nuevo.',
      spiritual: 'Meditación profunda, paz interior y retiro contemplativo definen tu momento espiritual. El sueño sagrado — recibir guía espiritual durante el descanso — es posible. La claridad espiritual llega en el silencio absoluto, no en la búsqueda frenética. Permítete el lujo sagrado de no hacer nada y simplemente ser.',
      health: 'Descanso y recuperación son imperativos médicos — hospitalización, convalecencia o reposo domiciliario pueden ser necesarios. Tu cuerpo se regenera más eficientemente cuando le proporcionas quietud total. El sueño reparador, la meditación y la reducción drástica de estímulos aceleran cualquier proceso de curación.'
    },
    numerology: '4 - Estabilidad a través del descanso. Pausa como fundamento.',
    timing: 'En agotamiento y necesidad de recuperación, especialmente después de crisis.'
  },

  five_of_swords: {
    symbolism: 'Una figura recoge cinco espadas mientras otros dos se alejan decepcionados. Nubes tormentosas en el cielo. La victoria se siente hueca. Conflictos y pérdidas.',
    contexts: {
      love: 'Peleas destructivas y heridas emocionales que dejan cicatrices profundas. La victoria pírrica en discusiones — ganar el argumento pero perder el amor — es el peligro principal. La relación está en juego si no cambias de estrategia. El Cinco de Espadas advierte que ganar a cualquier precio en el amor significa perder lo que más importa.',
      career: 'Competencia despiadada y conflictos laborales donde todos pierden algo. Ganar a cualquier precio profesional genera enemigos y destruye reputaciones. La victoria pírrica en el trabajo deja un sabor amargo y aliados perdidos. Evalúa si la batalla vale la pena antes de entrar — a veces retirarse es la verdadera victoria.',
      spiritual: 'Las luchas del ego — necesidad de tener razón, superioridad espiritual, competencia con otros buscadores — obstaculizan el verdadero crecimiento. ¿Cuál es el costo real de tus victorias espirituales? Aprender humildad después de conflictos es la lección central. El ego espiritual es el último y más sutil obstáculo.',
      health: 'Estrés severo causado por conflictos interpersonales que afecta sistema nervioso, digestión e inmunidad. El agotamiento por luchas constantes deteriora la salud rápidamente. Establecer límites claros y retirarte de batallas innecesarias es medicina para tu cuerpo. La paz no es debilidad sino supervivencia inteligente.'
    },
    numerology: '5 - Conflicto y cambio. Victoria con pérdidas.',
    timing: 'En conflictos y peleas, especialmente cuando Marte está activo.'
  },

  six_of_swords: {
    symbolism: 'Una figura rema un bote con una mujer y un niño. Seis espadas están en la proa. El agua se calma en el otro lado. Transición a mejores tiempos.',
    contexts: {
      love: 'Transición hacia aguas emocionales más tranquilas después de un período turbulento. Dejar las dificultades atrás — conflictos, traumas, relaciones tóxicas — es necesario para sanar. El Seis de Espadas promete que la orilla opuesta es más pacífica. La sanación comienza con el primer paso hacia lo desconocido.',
      career: 'Cambio de trabajo, mudanza profesional o transición hacia un entorno laboral más saludable. Dejar una situación difícil requiere coraje, pero el destino es mejor que el origen. Un nuevo comienzo en otro lugar — geográfico o profesional — trae la paz que necesitas para prosperar.',
      spiritual: 'Viaje espiritual de transición — dejar atrás viejos patrones mentales, creencias limitantes y entornos tóxicos. La travesía puede ser incómoda pero el destino es la paz interior. Las espadas en la proa recuerdan que llevas tus lecciones contigo. El viaje espiritual no es huida sino evolución consciente.',
      health: 'Recuperación gradual después de una enfermedad o crisis de salud. El cambio de entorno — clima, aire, paisaje — contribuye significativamente a la sanación. Un viaje de salud o una mudanza pueden ser exactamente lo que tu cuerpo necesita. La transición hacia hábitos más saludables progresa suavemente.'
    },
    numerology: '6 - Armonía a través de la transición. Reencontrar equilibrio.',
    timing: 'En transiciones y viajes, especialmente sobre agua.'
  },

  seven_of_swords: {
    symbolism: 'Una figura se escabulle con cinco espadas, dos quedan atrás. El campamento en el fondo. Sonrisa astuta. Engaño y estrategia.',
    contexts: {
      love: 'Engaño y deshonestidad amenazan la relación. Los secretos — propios o de la pareja — corroen la confianza. La precaución es aconsejada antes de entregar el corazón completamente. El Siete de Espadas urge a verificar sospechas con tacto pero determinación. La verdad es preferible a la ilusión cómoda.',
      career: 'Acción estratégica e independiente que puede rayar en lo poco ético. El fraude, la competencia desleal o los atajos profesionales son tentaciones presentes. Trabajar independientemente puede ser más seguro que confiar en otros ahora. El Siete de Espadas favorece la discreción pero advierte contra la deshonestidad.',
      spiritual: 'Engañarse a uno mismo espiritualmente — pretender avances que no has logrado, adoptar poses espirituales o evitar la verdad incómoda. Buscar la verdad con honestidad radical es el antídoto. Reconocer tu sombra — los aspectos que prefieres ocultar — es más valioso que cualquier logro espiritual aparente.',
      health: 'Problemas de salud ocultos o no diagnosticados que operan bajo la superficie. Buscar una segunda opinión médica es prudente. La prevención y los chequeos regulares revelan lo que no quieres ver. El Siete de Espadas en salud advierte contra ignorar señales sutiles o minimizar síntomas por conveniencia.'
    },
    numerology: '7 - Estrategia y engaño. Actuar solo.',
    timing: 'En secretos y estrategias, especialmente cuando Mercurio está retrógrado.'
  },

  eight_of_swords: {
    symbolism: 'Una figura atada y con los ojos vendados está rodeada de ocho espadas. Las ataduras están flojas. Agua a sus pies. El castillo en el fondo es alcanzable.',
    contexts: {
      love: 'Sentirse atrapado en la relación por limitaciones autoimpuestas — miedos, creencias, baja autoestima. Las cadenas están más flojas de lo que crees y la ayuda está disponible. El Ocho de Espadas revela que tu prisión emocional es mental, no real. La liberación comienza cuando reconoces que tú mismo sostienes las cadenas.',
      career: 'Sentirse impotente y atrapado en una situación profesional que parece no tener salida. El rol de víctima laboral es tentador pero falso — las soluciones existen si cambias de perspectiva. El Ocho de Espadas muestra que los obstáculos son principalmente mentales. Pide ayuda, busca mentor, cambia el enfoque.',
      spiritual: 'Cautiverio mental por miedos, dogmas y creencias limitantes que paralizan tu crecimiento espiritual. El miedo al cambio, al juicio o a lo desconocido te mantiene inmóvil. La liberación viene a través de la percepción clara — las espadas no te tocan, solo te rodean. La meditación de la observación disuelve las prisiones mentales.',
      health: 'Sentirse enfermo o limitado por condiciones que tienen un fuerte componente psicológico. Los bloqueos mentales sobre la salud — "nunca mejoraré", "mi cuerpo es débil" — se convierten en profecías autocumplidas. La autocuración es más posible de lo que crees. Terapia cognitiva, hipnoterapia y reprogramación mental pueden liberar tu salud.'
    },
    numerology: '8 - Restricciones autoimpuestas. Liberación posible.',
    timing: 'En sentimientos de impotencia, especialmente cuando Saturno está activo.'
  },

  nine_of_swords: {
    symbolism: 'Una figura se sienta erguida en la cama, rostro entre las manos. Nueve espadas cuelgan en la pared. Noche y oscuridad. La colcha muestra símbolos astrológicos. Miedo y pesadillas.',
    contexts: {
      love: 'Preocupaciones y miedos intensos sobre la relación que roban el sueño. Las pesadillas sobre pérdida, traición o soledad magnifican problemas que pueden ser manejables. El Nueve de Espadas indica que hablar abiertamente sobre tus miedos con tu pareja o un terapeuta aliviará enormemente la angustia nocturna.',
      career: 'Ansiedades y preocupaciones profesionales que se intensifican en la oscuridad de la noche. El insomnio causado por estrés laboral deteriora tu rendimiento y tu salud. Ganar perspectiva sobre la situación real — no la imaginada — es esencial. El Nueve de Espadas exagera los problemas — busca la verdad objetiva.',
      spiritual: 'La noche oscura del alma donde los miedos más profundos emergen sin filtro. Confrontar estos miedos con oración, meditación o apoyo espiritual es el camino hacia la liberación. El sufrimiento mental antes del amanecer espiritual es intenso pero temporal. La fe en que la luz regresará sostiene al buscador en la oscuridad.',
      health: 'Insomnio, ansiedad crónica y salud mental deteriorada requieren atención urgente. Cuidar tu bienestar psicológico es tan importante como el físico. La ayuda profesional — psicoterapia, medicación si es necesaria, técnicas de relajación — es indispensable. El Nueve de Espadas advierte que la mente puede enfermar al cuerpo si no se atiende.'
    },
    numerology: '9 - Pico de la ansiedad. Justo antes del avance.',
    timing: 'En miedos e insomnio, especialmente de noche.'
  },

  ten_of_swords: {
    symbolism: 'Una figura yace en el suelo con diez espadas en la espalda. Cielo negro, pero el sol sale. El mar está calmado. El punto más bajo ha sido alcanzado.',
    contexts: {
      love: 'Fin definitivo de una relación — el fondo ha sido tocado y solo queda ascender. El Diez de Espadas marca el final absoluto de un ciclo amoroso doloroso. Aunque la escena es dramática, el sol naciente promete un nuevo comienzo. Suelta completamente lo que ha terminado para poder renacer emocionalmente.',
      career: 'Colapso profesional total — despido, bancarrota o fracaso absoluto de un proyecto. El punto más bajo ha sido alcanzado. Paradójicamente, esta destrucción completa libera para construir algo completamente nuevo. Un nuevo comienzo radical es no solo posible sino inevitable. El Diez de Espadas es el fin que precede al renacimiento.',
      spiritual: 'Muerte completa del ego y rendición absoluta a lo Superior. El renacimiento espiritual viene después de la destrucción total de las ilusiones. La rendición no es derrota sino la victoria más grande — soltar todo control permite que lo divino actúe. El amanecer detrás de la oscuridad promete iluminación.',
      health: 'El punto más bajo de salud ha sido alcanzado — todo debe cambiar radicalmente. La recuperación comienza desde cero con nuevos hábitos, nuevos médicos y nueva mentalidad. El Diez de Espadas, aunque dramático, indica que lo peor ya pasó. La regeneración es posible cuando aceptas la situación completamente y actúas con determinación.'
    },
    numerology: '10 - Fin del ciclo. Caída más profunda antes del ascenso.',
    timing: 'En colapsos totales, pero la esperanza está cerca.'
  },

  page_of_swords: {
    symbolism: 'Una persona joven sostiene una espada y mira con vigilancia. El viento sopla fuerte. Los pájaros vuelan en el cielo. La postura es lista para la batalla y curiosa.',
    contexts: {
      love: 'Comunicación curiosa y vigilante en el amor — el Paje de Espadas observa, pregunta y analiza antes de comprometerse emocionalmente. Las noticias y conversaciones sobre la relación traen información valiosa. Para solteros, la conexión intelectual precede a la emocional. En pareja, la honestidad refrescante renueva la dinámica.',
      career: 'Nuevas ideas estimulantes y ganas insaciables de aprender definen tu momento profesional. Las noticias sobre oportunidades laborales llegan — mantente alerta y receptivo. El Paje de Espadas favorece la investigación, los estudios y la recopilación de información estratégica. Tu curiosidad intelectual es tu mayor ventaja competitiva.',
      spiritual: 'Curiosidad espiritual insaciable que hace preguntas incómodas pero necesarias. Buscar la verdad con la mente abierta de un principiante — sin prejuicios ni dogmas — produce descubrimientos genuinos. El Paje de Espadas no acepta respuestas superficiales. Cuestiona, investiga y verifica antes de adoptar cualquier creencia.',
      health: 'Vigilancia activa sobre tu salud — recopilar información, investigar síntomas y buscar diagnósticos precisos. El Paje de Espadas favorece los chequeos preventivos y la educación sobre tu propio cuerpo. Tu curiosidad sobre la salud te lleva a descubrir enfoques y tratamientos que otros pasan por alto.'
    },
    numerology: 'Paje - Mensajero intelectual. Nueva información.',
    timing: 'En nueva información, especialmente cuando Mercurio está activo.'
  },

  knight_of_swords: {
    symbolism: 'Un caballero carga en su caballo con espada levantada. Las nubes muestran tormenta. Los pájaros vuelan asustados. Acción rápida y agresiva.',
    contexts: {
      love: 'Romance tormentoso e intenso con decisiones impulsivas que pueden crear drama innecesario. La confrontación directa en el amor — declaraciones apasionadas, rupturas dramáticas, reconciliaciones impulsivas — marca este período. El Caballero de Espadas actúa primero y piensa después en asuntos del corazón.',
      career: 'Acción profesional rápida y decidida — el Caballero de Espadas no espera permiso para avanzar. El enfoque agresivo en negociaciones y la toma de riesgos calculados pueden producir resultados extraordinarios. Pero la impulsividad excesiva puede crear enemigos. Actúa con velocidad pero también con estrategia.',
      spiritual: 'Guerra mental contra las ilusiones y los miedos que bloquean tu crecimiento. Luchar por la verdad con valentía intelectual — cuestionar autoridades, desafiar dogmas, defender tus convicciones — es tu camino ahora. El coraje espiritual del Caballero no conoce la cobardía ante la verdad incómoda.',
      health: 'Intervenciones médicas rápidas y decisivas — cirugías, tratamientos de emergencia o cambios drásticos en el régimen de salud. La acción inmediata puede ser necesaria. El tratamiento agresivo de condiciones que requieren urgencia está favorecido. No pospongas lo que tu cuerpo necesita ahora — actúa con determinación.'
    },
    numerology: 'Caballero - Intelecto en acción. Movimiento rápido.',
    timing: 'En acciones urgentes, especialmente cuando Marte está activo.'
  },

  queen_of_swords: {
    symbolism: 'Una reina sentada en un trono con mariposas y ángeles. Su espada apunta hacia arriba. Una mano está extendida. Nubes la rodean. Sabiduría clara y objetiva.',
    contexts: {
      love: 'Pareja independiente, inteligente y emocionalmente clara que establece límites saludables con elegancia. La comunicación directa y honesta — sin manipulación ni juegos — define la relación. La Reina de Espadas valora la verdad por encima de la comodidad emocional. Su amor es lúcido, respetuoso y profundamente justo.',
      career: 'Liderazgo intelectual agudo con decisiones objetivas basadas en hechos, no en emociones. La comunicación clara y precisa es tu herramienta más poderosa. La Reina de Espadas excela en derecho, consultoría, análisis y cualquier campo que requiera pensamiento crítico. Tu independencia de criterio es respetada por colegas y superiores.',
      spiritual: 'Hablar la verdad con claridad y compasión es tu práctica espiritual más importante. La sabiduría de la Reina de Espadas combina intelecto agudo con percepción espiritual profunda. El desapego saludable de las emociones turbulentas permite ver la realidad tal como es. La verdad dicha con amor transforma.',
      health: 'Diagnóstico claro y evaluación objetiva de tu estado de salud. Tomar decisiones médicas basadas en el intelecto, no en el miedo o la esperanza ciega. La Reina de Espadas favorece un enfoque analítico — investigar opciones, comparar tratamientos, consultar especialistas. La claridad mental produce las mejores decisiones de salud.'
    },
    numerology: 'Reina - Madurez del intelecto. Sabiduría clara.',
    timing: 'En decisiones importantes, especialmente con energía de Libra.'
  },

  king_of_swords: {
    symbolism: 'Un rey sentado en un trono con mariposas, sostiene una espada erguida. Los árboles detrás están quietos. La mirada es severa y objetiva. Autoridad intelectual suprema.',
    contexts: {
      love: 'Pareja intelectual y emocionalmente contenida que puede parecer distante pero es profundamente leal. Las reglas claras y la comunicación directa son fundamentales en la relación. El Rey de Espadas ama con la mente tanto como con el corazón. Su compromiso, aunque no siempre expresivo, es inquebrantable.',
      career: 'Liderazgo supremo a través del intelecto, la lógica y la autoridad moral. Los asuntos legales, contratos complejos y decisiones estratégicas de alto nivel están favorecidos. El Rey de Espadas es respetado por su objetividad y justicia. Tu capacidad de analizar situaciones complejas y comunicar decisiones claras te posiciona como autoridad.',
      spiritual: 'Verdad y justicia como principios espirituales inquebrantables. La maestría mental — control del pensamiento, claridad de percepción, sabiduría práctica — define tu logro espiritual. Compartir tu sabiduría con discernimiento, eligiendo cuándo hablar y cuándo callar, es el arte del Rey de Espadas.',
      health: 'Consultar a los mejores especialistas disponibles para obtener diagnósticos claros y precisos. Las decisiones racionales sobre tratamientos, basadas en evidencia y no en miedo, producen los mejores resultados. El Rey de Espadas aplica la lógica a la salud — análisis de datos, seguimiento de métricas, evaluación objetiva del progreso.'
    },
    numerology: 'Rey - Maestría intelectual suprema. Autoridad.',
    timing: 'En asuntos legales y liderazgo.'
  },

  // ============================================================================
  // MINOR ARCANA - PENTACLES (14 cards)
  // ============================================================================

  ace_of_pentacles: {
    symbolism: 'Una mano desde una nube sostiene un pentáculo dorado. Un jardín bajo un arco, montañas a lo lejos. El camino lleva a través del jardín. Nuevas posibilidades materiales.',
    contexts: {
      love: 'Comienzo sólido y prometedor en el amor con bases materiales estables. La seguridad financiera y la estabilidad práctica fortalecen la relación. La inversión de tiempo, energía y recursos en la pareja produce resultados duraderos. El As de Pentáculos favorece mudanzas juntos, compras compartidas y proyectos de hogar.',
      career: 'Nueva oportunidad de carrera con fundamentos sólidos — un puesto estable, una posibilidad financiera real o el inicio de un negocio viable. Fundar una empresa o invertir en formación profesional está especialmente favorecido. El As de Pentáculos transforma las oportunidades en prosperidad tangible cuando se combina con trabajo duro.',
      spiritual: 'Espiritualidad encarnada en la vida diaria — el cuerpo como templo sagrado, el trabajo como práctica espiritual, la naturaleza como altar. La manifestación espiritual comienza cuando conviertes tus intenciones en acciones concretas. Grounding, meditación caminando y rituales con elementos naturales fortalecen tu conexión tierra-espíritu.',
      health: 'Nueva rutina de salud con bases sólidas y prácticas — un programa de ejercicio realista, un plan nutricional sostenible. La conciencia corporal aumenta significativamente. Invertir en tu salud ahora — membresías, equipamiento, consultas — produce dividendos a largo plazo. Tu cuerpo es tu posesión más valiosa, trátalo como tal.'
    },
    numerology: '1 - Comienzo material. Semilla de prosperidad.',
    timing: 'En nuevas oportunidades financieras, especialmente en primavera.'
  },

  two_of_pentacles: {
    symbolism: 'Una figura hace malabares con dos pentáculos conectados por un signo de infinito. Barcos en mar tormentoso en el fondo. La postura es juguetona y equilibrada.',
    contexts: {
      love: 'Equilibrio difícil entre la relación y otras áreas de tu vida — trabajo, amigos, hogar. La flexibilidad y la adaptación constante son necesarias para mantener todo en movimiento. Las prioridades deben ser revisadas regularmente. El Dos de Pentáculos enseña que el amor no existe en vacío sino en equilibrio con toda tu vida.',
      career: 'Malabarear múltiples proyectos, responsabilidades y plazos simultáneamente. La flexibilidad y el ajuste financiero constante son requeridos. El Dos de Pentáculos favorece a quienes pueden adaptarse rápidamente a cambios inesperados. La gestión del tiempo y los recursos es tu habilidad más valiosa en este período.',
      spiritual: 'Equilibrio entre vida espiritual y material — ni ascetismo extremo ni materialismo vacío. El flujo de la vida requiere adaptación constante entre contemplación y acción. La danza del Dos de Pentáculos enseña que la espiritualidad se vive en movimiento, no en inmovilidad. Fluye con los ciclos sin resistirte.',
      health: 'Equilibrio en el estilo de vida mediante adaptabilidad constante y gestión inteligente del estrés. Tu cuerpo necesita variedad — alterna ejercicio intenso con descanso, comida nutritiva con placeres ocasionales. La rigidez en la rutina de salud es tan perjudicial como la falta de rutina. Sé flexible pero consistente.'
    },
    numerology: '2 - Equilibrio y malabarismo. Adaptación en el flujo.',
    timing: 'En cambios y adaptaciones, especialmente en otoño.'
  },

  three_of_pentacles: {
    symbolism: 'Un artesano muestra su trabajo a un monje y una noble en una catedral. Tres pentáculos están tallados en la piedra. Colaboración y habilidad.',
    contexts: {
      love: 'Construir una relación sólida juntos mediante trabajo en equipo, comunicación y esfuerzo compartido. El reconocimiento mutuo de habilidades y contribuciones fortalece el vínculo. El Tres de Pentáculos celebra las parejas que construyen algo duradero — un hogar, una familia, un proyecto de vida — con maestría artesanal.',
      career: 'Maestría profesional y colaboración excepcional producen resultados de alta calidad. El reconocimiento de tus habilidades únicas por parte de colegas y superiores eleva tu posición. El trabajo en equipo donde cada miembro aporta su especialidad crea proyectos extraordinarios. Tu artesanía profesional merece compensación justa.',
      spiritual: 'Trabajo espiritual en comunidad con otros buscadores produce resultados que la práctica solitaria no alcanza. Las comunidades de aprendizaje, los grupos de estudio y las sanghas espirituales aceleran el crecimiento. La maestría espiritual se demuestra en la calidad de tu servicio a otros, no en tus experiencias internas.',
      health: 'Un equipo de profesionales de salud especializados — médico, nutricionista, entrenador, terapeuta — produce los mejores resultados cuando trabajan coordinadamente. El tratamiento especializado y multidisciplinar aborda tu bienestar desde todos los ángulos. La salud es un oficio que requiere expertos.'
    },
    numerology: '3 - Creatividad y colaboración. La maestría surge.',
    timing: 'En trabajo de equipo y reconocimiento, especialmente en proyectos.'
  },

  four_of_pentacles: {
    symbolism: 'Una figura sentada con cuatro pentáculos - en la cabeza, bajo los pies, sostenido contra el pecho. La ciudad está en el fondo. Aferrado y controlando.',
    contexts: {
      love: 'Aferrarse posesivamente a la relación por miedo a la pérdida sofoca el amor. La seguridad emocional a costa del crecimiento mutuo crea estancamiento. El Cuatro de Pentáculos advierte que controlar al otro es la forma más rápida de perderlo. Aprende a soltar el control y confía en la fortaleza del vínculo.',
      career: 'Control financiero excesivo y aferrarse a posiciones por miedo al cambio. La estabilidad es valiosa pero no a costa de la innovación y el crecimiento. El Cuatro de Pentáculos favorece el ahorro y la prudencia financiera pero advierte contra la avaricia que impide invertir en el futuro.',
      spiritual: 'Enfoque excesivo en lo material que bloquea el crecimiento espiritual. Aprender a soltar — posesiones, control, certezas — es la lección del Cuatro de Pentáculos. Desarrollar generosidad como práctica espiritual libera energía estancada. Lo que aferras con fuerza te posee a ti tanto como tú lo posees.',
      health: 'Control corporal rígido y aferrarse a viejos patrones de salud que ya no sirven. La rigidez física — tensión muscular crónica, mandíbula apretada, puños cerrados — refleja la rigidez mental. Aprende a soltar la tensión acumulada a través de estiramientos, masajes profundos y prácticas de relajación progresiva.'
    },
    numerology: '4 - Estabilidad y control. Aferrarse como seguridad.',
    timing: 'En decisiones financieras, especialmente en consolidación.'
  },

  five_of_pentacles: {
    symbolism: 'Dos figuras empobrecidas caminan en la nieve pasando una vidriera iluminada de iglesia. Cinco pentáculos en la ventana. Pobreza y exclusión, pero la ayuda está cerca.',
    contexts: {
      love: 'Tiempos difíciles en la relación con sentimiento de aislamiento y escasez emocional. Las dificultades financieras pueden generar tensión en la pareja. Buscar ayuda — terapia de pareja, apoyo familiar, consejería — es esencial. El Cinco de Pentáculos recuerda que la ayuda existe pero debes atreverte a pedirla.',
      career: 'Dificultades financieras significativas — pérdida de trabajo, deudas o escasez. El Cinco de Pentáculos aparece en momentos de precariedad económica pero recuerda que el apoyo está disponible — beneficios sociales, redes profesionales, formación gratuita. La vidriera iluminada simboliza las puertas que no has tocado aún.',
      spiritual: 'Sentirse abandonado por Dios o el universo durante tiempos oscuros. La ayuda espiritual está mucho más cerca de lo que piensas — en la oración, en la comunidad, en la naturaleza. La humildad que nace de la carencia puede ser el catalizador de la transformación espiritual más profunda. No camines solo en la nieve.',
      health: 'Problemas de salud agravados por dificultades financieras o falta de acceso a atención médica. Buscar apoyo — servicios sociales, organizaciones benéficas, programas comunitarios — es urgente. No estar solo con tus problemas de salud es fundamental para la recuperación. La comunidad de apoyo es tan importante como la medicina.'
    },
    numerology: '5 - Pérdida y cambio. Tiempo difícil pero instructivo.',
    timing: 'En dificultades financieras, especialmente en invierno.'
  },

  six_of_pentacles: {
    symbolism: 'Una figura acomodada pesa monedas y las da a los necesitados. Seis pentáculos están distribuidos. La balanza simboliza justicia. Dar y recibir.',
    contexts: {
      love: 'Dar y recibir en equilibrio justo define la dinámica de tu relación. La generosidad emocional — tiempo, atención, apoyo — fluye en ambas direcciones. El Seis de Pentáculos advierte contra desequilibrios de poder donde uno siempre da y el otro siempre recibe. El amor sano es un intercambio equitativo.',
      career: 'Pago justo por trabajo realizado y generosidad profesional — compartir conocimiento, mentorizar, apoyar a colegas. El Seis de Pentáculos favorece tanto donar como recibir ayuda financiera o profesional. Las negociaciones salariales y los acuerdos comerciales alcanzan resultados justos para todas las partes.',
      spiritual: 'El karma del dar generosamente regresa multiplicado. La generosidad como práctica espiritual activa — no como obligación sino como gozo — transforma tu relación con la abundancia. El equilibrio entre dar y recibir es la danza del universo. Practica la caridad consciente sin esperar retribución.',
      health: 'Acceso a recursos de salud — financieros, profesionales, emocionales — mejora tu bienestar. Recibir ayuda sin vergüenza cuando la necesitas y dar apoyo cuando puedes es el equilibrio saludable. La justicia en la distribución de recursos de salud — descanso equitativo, alimentación compartida — beneficia a todo tu entorno.'
    },
    numerology: '6 - Armonía a través de compartir. Equilibrio en dar.',
    timing: 'En caridad y justicia, especialmente en fiestas.'
  },

  seven_of_pentacles: {
    symbolism: 'Un granjero se apoya en una azada y contempla su cosecha de siete pentáculos. Las plantas aún no están completamente maduras. Paciencia y reflexión.',
    contexts: {
      love: 'Evaluar la relación con honestidad — ¿está creciendo o estancada? Las perspectivas a largo plazo deben ser revisadas con paciencia y realismo. El Siete de Pentáculos aparece cuando has invertido mucho en el amor y quieres ver resultados. La cosecha emocional no se puede apresurar — confía en el proceso y sigue cultivando.',
      career: 'Revisar inversiones profesionales — tiempo, dinero, energía — y evaluar si están dando los frutos esperados. La planificación a largo plazo requiere paciencia y ajustes periódicos. El Siete de Pentáculos favorece la reflexión estratégica sobre el rumbo de tu carrera. Los proyectos que parecen estancados pueden estar germinando bajo tierra.',
      spiritual: 'Evaluar tu práctica espiritual con honestidad — ¿estás creciendo realmente o solo acumulando técnicas? El crecimiento espiritual a largo plazo requiere paciencia y compromiso sostenido. La cosecha espiritual llega en su propio tiempo, no en el tuyo. Confía en las semillas que has plantado y sigue regando con constancia.',
      health: 'Salud a largo plazo requiere evaluación honesta de tus hábitos actuales. Los resultados de cambios saludables toman tiempo — no abandones prematuramente una rutina que aún no ha dado frutos visibles. La paciencia con tu cuerpo es fundamental. Los chequeos regulares permiten monitorear el progreso invisible de tu bienestar.'
    },
    numerology: '7 - Evaluación y paciencia. La cosecha aún no está madura.',
    timing: 'En inversiones a largo plazo, especialmente a finales de verano.'
  },

  eight_of_pentacles: {
    symbolism: 'Un artesano talla pentáculos en un banco de trabajo. Seis pentáculos terminados cuelgan de un árbol. Diligencia y dedicación. Ciudad y camino en el fondo.',
    contexts: {
      love: 'Trabajar activamente en mejorar la relación — desarrollar habilidades de comunicación, resolver conflictos y crecer juntos. La dedicación diaria y constante al amor produce resultados extraordinarios con el tiempo. El Ocho de Pentáculos celebra la artesanía del amor — cada pequeño esfuerzo consciente perfecciona el vínculo.',
      career: 'Desarrollar habilidades profesionales a través de formación, aprendizaje continuo y práctica disciplinada. La maestría se alcanza mediante repetición consciente y perfeccionamiento constante. El Ocho de Pentáculos favorece cursos, certificaciones, mentorías y cualquier inversión en tu capital humano. La excelencia es un hábito, no un accidente.',
      spiritual: 'Disciplina espiritual diaria — meditación regular, práctica constante, estudio sistemático — produce transformaciones profundas con el tiempo. El oficio del alma requiere la misma dedicación que cualquier maestría artesanal. Cada sesión de práctica, por modesta que sea, contribuye a tu evolución. La consistencia supera a la intensidad.',
      health: 'Trabajar en tu salud con dedicación artesanal — perfeccionar tu rutina de ejercicio, afinar tu nutrición, desarrollar hábitos de sueño óptimos. La práctica diligente y constante produce los mejores resultados a largo plazo. Tu cuerpo es tu obra maestra en progreso — trátalo con la atención de un artesano perfeccionista.'
    },
    numerology: '8 - Diligencia y maestría. La práctica hace al maestro.',
    timing: 'En formación y aprendizaje, especialmente en nuevas habilidades.'
  },

  nine_of_pentacles: {
    symbolism: 'Una mujer elegante en un jardín exuberante con nueve pentáculos. Un halcón en su mano. Uvas y abundancia la rodean. Prosperidad e independencia.',
    contexts: {
      love: 'Independencia emocional y autosuficiencia definen tu vida amorosa. El Nueve de Pentáculos celebra a quien está completo en sí mismo — el amor llega como complemento, no como necesidad. El lujo de disfrutar tu propia compañía es un regalo. En pareja, mantener tu individualidad y tus logros personales enriquece la relación.',
      career: 'Éxito financiero logrado a través de esfuerzo personal y dedicación. El autoempleo, la independencia profesional y el disfrute legítimo de los frutos de tu trabajo definen este momento. El Nueve de Pentáculos celebra la prosperidad merecida — disfrútala sin culpa. Tu jardín profesional florece porque lo has cultivado con esmero.',
      spiritual: 'Prosperidad espiritual alcanzada a través de años de práctica y dedicación. Practicar la gratitud profunda por las bendiciones acumuladas amplifica tu abundancia interior. El arraigo en la tierra — caminar descalzo, trabajar con las manos, cultivar plantas — conecta tu riqueza espiritual con la realidad material.',
      health: 'Bienestar pleno y merecido — tu inversión en autocuidado da frutos visibles. El lujo de tratamientos de spa, alimentación gourmet saludable y un estilo de vida refinado nutre cuerpo y alma. La recuperación en entornos hermosos y tranquilos acelera cualquier proceso de sanación. Mereces sentirte extraordinariamente bien.'
    },
    numerology: '9 - Realización e independencia. Prosperidad alcanzada.',
    timing: 'En prosperidad y disfrute, especialmente en otoño.'
  },

  ten_of_pentacles: {
    symbolism: 'Una familia acomodada frente a una finca. Diez pentáculos forman el Árbol de la Vida. Perros juegan. Riqueza generacional y herencia.',
    contexts: {
      love: 'Fundar una familia y construir estabilidad a largo plazo con tradiciones, rituales y valores compartidos. El Diez de Pentáculos celebra la herencia emocional — el amor que se transmite de generación en generación. La relación alcanza una madurez que beneficia no solo a la pareja sino a toda la familia extendida.',
      career: 'Legado profesional duradero — empresa familiar, herencia financiera o éxito que trasciende generaciones. El Diez de Pentáculos marca la culminación del éxito financiero a largo plazo. Tu trabajo no solo te beneficia a ti sino a las generaciones futuras. Planifica la sucesión y la preservación de tu patrimonio con sabiduría.',
      spiritual: 'Herencia espiritual ancestral — la sabiduría de tus antepasados fluye a través de ti. Honrar las tradiciones familiares, investigar tus raíces espirituales y transmitir conocimiento sagrado a las nuevas generaciones es tu misión. El Diez de Pentáculos conecta pasado, presente y futuro en una cadena de sabiduría ininterrumpida.',
      health: 'Salud familiar integral donde los factores genéticos, los hábitos heredados y el bienestar generacional se entrelazan. Investigar tu historial médico familiar proporciona información valiosa para la prevención. El bienestar a largo plazo se construye con hábitos que beneficien no solo a ti sino a toda tu familia.'
    },
    numerology: '10 - Prosperidad completa. Generacional.',
    timing: 'En asuntos familiares y herencia.'
  },

  page_of_pentacles: {
    symbolism: 'Una persona joven sostiene un pentáculo y lo estudia. Paisaje verde y campos arados. Disposición para aprender y nuevas posibilidades.',
    contexts: {
      love: 'Nuevos enfoques prácticos y realistas en el amor — el Paje de Pentáculos busca estabilidad y seguridad emocional con paciencia juvenil. Aprender a amar de forma madura y consistente es la lección. Para solteros, una persona confiable y trabajadora puede entrar en tu vida sin fanfarria pero con gran potencial.',
      career: 'Nueva oportunidad de carrera práctica — estudios, formación profesional o un puesto de entrada con gran potencial de crecimiento. El Paje de Pentáculos favorece los comienzos modestos pero sólidos. Tu disposición para aprender, trabajar duro y empezar desde abajo es tu mayor fortaleza. Los pasos pequeños llevan a destinos grandes.',
      spiritual: 'Aprender espiritualidad encarnada en la vida cotidiana — encontrar lo sagrado en las tareas mundanas, en la naturaleza y en el cuerpo. La conciencia corporal y el arraigo son tus prácticas espirituales más importantes ahora. El Paje de Pentáculos enseña que la tierra misma es maestra espiritual para quien sabe escucharla.',
      health: 'Nueva rutina de salud con pasos prácticos y alcanzables. Aprender sobre tu cuerpo — nutrición, fisiología, anatomía básica — te empodera para tomar mejores decisiones. El Paje de Pentáculos favorece los pequeños cambios sostenibles sobre las revoluciones drásticas. Empieza con un hábito nuevo y constrúyelo gradualmente.'
    },
    numerology: 'Paje - Mensajero material. Nuevas posibilidades.',
    timing: 'En nuevas oportunidades de aprendizaje, especialmente en otoño.'
  },

  knight_of_pentacles: {
    symbolism: 'Un caballero en un caballo pesado sostiene un pentáculo. El caballo está quieto. Campos arados en el fondo. Resistencia y fiabilidad.',
    contexts: {
      love: 'Pareja fiel, confiable y dedicada que avanza lentamente pero con seguridad absoluta. El amor práctico del Caballero de Pentáculos se demuestra con acciones cotidianas, no con grandes gestos dramáticos. Su lealtad es inquebrantable aunque su expresión emocional sea contenida. La constancia es su mayor declaración de amor.',
      career: 'Trabajo duro, resistencia y fiabilidad excepcional definen tu perfil profesional. El progreso es lento pero seguro — cada paso está firmemente plantado. El Caballero de Pentáculos es el empleado ideal — puntual, dedicado, meticuloso. Tu paciencia y persistencia producen resultados que la prisa nunca alcanzaría.',
      spiritual: 'Práctica espiritual constante y arraigada en la realidad cotidiana. La paciencia en el camino espiritual es tu mayor virtud. El Caballero de Pentáculos enseña que la iluminación no llega en un relámpago sino paso a paso, día tras día. El arraigo profundo en la tierra sostiene tu crecimiento hacia el cielo.',
      health: 'Rutina de salud constante, disciplinada y sostenible a lo largo del tiempo. El progreso es lento pero seguro y duradero — los resultados se acumulan mes tras mes. El Caballero de Pentáculos favorece los programas de entrenamiento gradual, las dietas sostenibles y los hábitos que se mantienen durante décadas, no semanas.'
    },
    numerology: 'Caballero - Acción práctica. Lento y seguro.',
    timing: 'En proyectos a largo plazo, especialmente con energía de Tauro.'
  },

  queen_of_pentacles: {
    symbolism: 'Una reina sentada en un trono con frutas y conejos. Sostiene un pentáculo con amor. Naturaleza exuberante la rodea. Cuidado práctico y prosperidad.',
    contexts: {
      love: 'Pareja cariñosa y práctica que crea un hogar cálido, seguro y abundante. El amor hogareño de la Reina de Pentáculos nutre a todos los que entran en su esfera. La estabilidad financiera y emocional que ofrece es un regalo invaluable. Su amor se expresa cocinando, cuidando, organizando y creando belleza cotidiana.',
      career: 'Empresaria exitosa con liderazgo práctico que combina visión de negocios con cuidado genuino por las personas. La prosperidad llega a través del servicio excelente, la atención al detalle y la creación de valor real. La Reina de Pentáculos excela en hospitalidad, gastronomía, bienes raíces, salud y bienestar.',
      spiritual: 'Energía de Madre Tierra que encuentra lo sagrado en cada aspecto de la vida cotidiana — cocinar es alquimia, limpiar es purificación, cuidar es oración. La sabiduría práctica de la Reina de Pentáculos enseña que la espiritualidad más profunda se vive en la cocina, el jardín y junto a la cama de quien sufre.',
      health: 'Cuidado de salud práctico, natural y holístico. La nutrición consciente — alimentos frescos, orgánicos, preparados con amor — es tu mejor medicina. El contacto con la naturaleza sana profundamente. La conciencia corporal de la Reina de Pentáculos es instintiva y sabia — confía en lo que tu cuerpo te dice que necesita.'
    },
    numerology: 'Reina - Madurez práctica. Maestría de la materia.',
    timing: 'En asuntos hogareños, especialmente cuando Venus está en signos de tierra.'
  },

  king_of_pentacles: {
    symbolism: 'Un rey sentado en un trono con toros, sostiene cetro y pentáculo. Su manto muestra uvas. La ciudad y jardines alrededor muestran su riqueza. Maestría material suprema.',
    contexts: {
      love: 'Pareja próspera, estable y generosa que ofrece seguridad material y emocional inquebrantable. El Rey de Pentáculos es el proveedor por excelencia — confiable, leal y abundante. Su amor se demuestra con hechos concretos, no con palabras vacías. La relación con él es un refugio seguro en un mundo incierto.',
      career: 'Hombre de negocios extraordinariamente exitoso o líder empresarial con maestría financiera completa. El Rey de Pentáculos lidera por el ejemplo — su ética de trabajo, su visión a largo plazo y su integridad financiera inspiran a todos. Tu dominio del mundo material te posiciona como referente en tu industria.',
      spiritual: 'Espiritualidad y materia unidos en perfecta armonía — la riqueza material al servicio del crecimiento espiritual. La sabiduría práctica del Rey de Pentáculos enseña que la generosidad genuina nace de la abundancia, no de la carencia. Usa tu prosperidad para servir, tu éxito para inspirar y tu estabilidad para sostener a otros.',
      health: 'Acceso a la mejor atención médica y recursos de bienestar disponibles. La prosperidad permite invertir en salud de primer nivel — los mejores profesionales, las mejores instalaciones, la mejor nutrición. La maestría corporal del Rey de Pentáculos viene de décadas de cuidado constante y disciplinado. Tu cuerpo refleja tu éxito.'
    },
    numerology: 'Rey - Maestría material suprema. Prosperidad.',
    timing: 'En picos financieros y éxito empresarial.'
  }
};

export default esTranslations;
