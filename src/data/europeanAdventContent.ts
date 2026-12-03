import { AdventDayEntry } from './adventContent';
import { ChristmasSweetRecipe } from './christmasRecipes';

/**
 * 25 coordenadas orgánicas y ampliamente espaciadas sobre la aldea victoriana europea,
 * garantizando una separación mínima de 15-18% entre ventanas en escritorio, tablet y móvil.
 */
export const EUROPEAN_ADVENT_DAYS: AdventDayEntry[] = [
  {
    id: 'eu-day-1',
    day: 1,
    storyTitle: 'La primera llama en la corona de invierno',
    treasureName: 'Corona de Adviento',
    treasureSubtitle: 'Cuatro velas sobre ramas perennes de abeto',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Capilla de San Martín',
      provinceOrRegion: 'Hamburgo, Alemania (1839)',
      architecturalDetail: 'Vitral ojival iluminado sobre la puerta de roble',
      x: 10,
      y: 18,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Pasá, cerrá la puerta tras de vos para que no entre la escarcha. Hoy, primero de diciembre, encendemos la primera vela sobre el abeto verde.»',
    mainStory: [
      'En el invierno de 1839, en la ciudad portuaria de Hamburgo, el pastor protestante Johann Hinrich Wichern cuidaba a un grupo de niños huérfanos en una antigua granja llamada Rauhes Haus. A medida que los días se acortaban y la niebla helada cubría el río Elba, los pequeños le preguntaban cada mañana cuántos días faltaban todavía para la llegada de la Navidad.',
      'Wichern tomó entonces una vieja rueda de madera de un carruaje, la cubrió con ramas frescas de abeto perenne y colocó sobre ella veinticuatro velas: pequeñas velas rojas para los días de la semana y cuatro grandes velas blancas para los domingos de Adviento. Cada atardecer, al reunirse alrededor del hogar, encendían una nueva llama.',
      'Con el paso de las décadas, aquella rueda de madera se transformó en la corona de cuatro velas que hoy preside las mesas europeas. Su forma circular, sin principio ni fin, recuerda el ciclo eterno de las estaciones y la promesa de que la luz siempre regresa aún en la noche más larga del invierno.'
    ],
    symbolMeaning:
      'El círculo de ramas siempre verdes simboliza la vida que persiste bajo la nieve; las cuatro velas marcan la progresión gradual de la luz semana tras semana hasta la Nochebuena.',
    historicalCuriosity:
      'La primera corona de Adviento documentada en 1839 en el Rauhes Haus de Hamburgo tenía 24 velas en total (20 rojas diarias y 4 blancas dominicales) antes de simplificarse a las 4 velas actuales.',
    contemplativeInvitation:
      'Encendé una tras otra las cuatro velas de la corona para iluminar la penumbra del invierno.',
    interactiveType: 'advent_wreath_candles',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Johann Hinrich Wichern, fundación Rauhes Haus, Hamburgo, Alemania (1839).'
      },
      {
        category: 'Relato bíblico',
        detail: 'Juan 1:5 — «La luz resplandece en las tinieblas, y las tinieblas no prevalecieron contra ella.»'
      }
    ]
  },
  {
    id: 'eu-day-2',
    day: 2,
    storyTitle: 'El secreto del bosque que nunca pierde sus hojas',
    treasureName: 'Rama de Pino Perenne',
    treasureSubtitle: 'Agujas de abeto con piña escarchada',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Invernadero Botánico de la Aldea',
      provinceOrRegion: 'Alsacia y Selva Negra',
      architecturalDetail: 'Cúpula de hierro forjado y cristal empañado',
      x: 28,
      y: 16,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Mirá esta rama de abeto recién traída del bosque: mientras los robles y los hayas duermen desnudos, el pino conserva intacto su vestido esmeralda.»',
    mainStory: [
      'Mucho antes de que los salones victorianos se llenaran de cintas y esferas de cristal, los habitantes de los bosques del norte europeo miraban con asombro a las coníferas durante el mes de diciembre. Cuando el hielo cubría los valles, solo el abeto, el pino, el acebo y la hiedra mantenían su verdor.',
      'En los registros medievales de Alsacia, hacia el año 1539 en la catedral de Estrasburgo, ya se documentaba la costumbre de llevar árboles perennes al interior de los hogares y templos para decorarlos con manzanas rojas, nueces doradas y obleas.',
      'Colocar una rama verde junto a la ventana era un pacto silencioso con la primavera futura: la certeza de que debajo de la corteza helada la savia seguía latiendo.'
    ],
    symbolMeaning:
      'La rama perenne representa la resiliencia del espíritu, la esperanza inquebrantable y la continuidad de la vida en medio del invierno.',
    historicalCuriosity:
      'Los archivos municipales de Estrasburgo y Friburgo conservan ordenanzas forestales del siglo XVI que limitaban a un solo árbol de Navidad por familia para proteger los bosques de abetos.',
    contemplativeInvitation:
      'Explorá el herbario de invierno y descubrí el simbolismo botánico de cada especie navideña.',
    interactiveType: 'victorian_tree_decorator',
    illustrationUrl: '/src/assets/images/victorian_christmas_tree_parlor_1796141559661.jpg',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Archivos capitulares de la Catedral de Estrasburgo, Alsacia (1539).'
      }
    ]
  },
  {
    id: 'eu-day-3',
    day: 3,
    storyTitle: 'Las veinticuatro pequeñas puertas de Múnich',
    treasureName: 'Calendario Antiguo',
    treasureSubtitle: 'Litografía alemana con ventanitas troqueladas',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Imprenta y Litografía de la Plaza',
      provinceOrRegion: 'Múnich, Baviera (1908)',
      architecturalDetail: 'Escaparate con grabados iluminados a mano',
      x: 48,
      y: 18,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En mi escritorio guardo una reproducción del primer calendario impreso por Gerhard Lang en Múnich. Su madre fue quien tuvo la idea original.»',
    mainStory: [
      'Cuando Gerhard Lang era un niño pequeño en la región alemana de Suabia a finales del siglo XIX, su madre confeccionaba para él un cartón sobre el cual cosía veinticuatro pequeños bizcochos especiados, uno para cada mañana de diciembre.',
      'Convertido ya en impresor en Múnich, en 1908 Lang decidió transformar aquel recuerdo materno en una lámina litográfica llamada "En la Tierra del Niño Jesús". Al principio eran dos hojas: una con poemas y otra con veinticuatro pequeñas ilustraciones a color que los niños recortaban y pegaban cada día.',
      'Pocos años después, hacia 1920, Lang incorporó las pequeñas puertas troqueladas que se abrían sobre paisajes nevados, dando origen a la tradición de abrir ventanas hacia el misterio de la Navidad.'
    ],
    symbolMeaning:
      'El calendario de Adviento convierte la espera en un camino consciente: nos enseña que la belleza reside en saber aguardar día a día.',
    historicalCuriosity:
      'El primer calendario impreso con ventanitas abatibles fue producido por la editorial Reichhold & Lang en Múnich antes de que la escasez de cartón en la Segunda Guerra Mundial interrumpiera su tirada temporalmente.',
    contemplativeInvitation:
      'Guardá en tu memoria esta crónica sobre el arte de esperar con paciencia.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Gerhard Lang, Imprenta Reichhold & Lang, Múnich, Alemania (1908).'
      }
    ]
  },
  {
    id: 'eu-day-4',
    day: 4,
    storyTitle: 'Las ramas de cerezo de Santa Bárbara',
    treasureName: 'Pluma Blanca y Rama en Flor',
    treasureSubtitle: 'Brote invernal que florece en Nochebuena',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Torre del Reloj Antiguo',
      provinceOrRegion: 'Renania y Bohemia',
      architecturalDetail: 'Balcón de piedra junto al carillón',
      x: 68,
      y: 16,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Hoy, cuatro de diciembre, las familias cortan una ramita aparentemente seca de cerezo y la ponen en agua tibia junto a la chimenea.»',
    mainStory: [
      'Según una antigua tradición centroeuropea conocida como Barbarazweig, el 4 de diciembre se recoge del jardín una rama desnuda de cerezo, manzano o forsitia y se la coloca en un jarrón con agua dentro de la casa.',
      'Durante veinte días la rama parece dormida, pero al recibir el calor suave del hogar comienza a despertar en silencio. Justo en la mañana del 24 de diciembre, mientras afuera cae la nieve, los capullos blancos se abren sobre la mesa navideña.',
      'Para los antiguos aldeanos, aquel florecimiento en pleno invierno era un recordatorio palpable de que la belleza puede brotar en el momento más inesperado.'
    ],
    symbolMeaning:
      'Simboliza la promesa silenciosa que germina en lo oculto y florece cuando llega su tiempo.',
    historicalCuriosity:
      'La tradición de las ramas de Santa Bárbara está documentada en crónicas renanas y bávaras desde el siglo XV.',
    contemplativeInvitation:
      'Sellá este recuerdo de esperanza silenciosa en tu cuaderno de invierno.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Leyenda y folclore',
        detail: 'Tradición centroeuropea del Barbarazweig (4 al 24 de diciembre).'
      }
    ]
  },
  {
    id: 'eu-day-5',
    day: 5,
    storyTitle: 'La víspera de los zuecos junto al hogar',
    treasureName: 'Zueco en Miniatura',
    treasureSubtitle: 'Pequeño zapato de madera con zanahoria y heno',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Posada del Viajero del Norte',
      provinceOrRegion: 'Países Bajos y Flandes',
      architecturalDetail: 'Chimenea de ladrillo con zuecos alineados',
      x: 88,
      y: 18,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Esta noche del cinco de diciembre, los niños holandeses y flamencos lustran sus zapatos de madera y dejan un puñado de heno junto a la chimenea.»',
    mainStory: [
      'En los Países Bajos y Bélgica, la noche del 5 de diciembre se celebra Pakjesavond, la víspera de San Nicolás o Sinterklaas. Antes de ir a dormir, los niños colocan sus zuecos junto al hogar con una zanahoria o un poco de avena para el caballo blanco del anciano obispo.',
      'Mientras el viento sopla sobre los canales congelados, se cantan antiguos himnos junto al fuego y se comparten galletas especiadas llamadas Speculoos y letras de chocolate con la inicial de cada miembro de la familia.',
      'Por la mañana, el heno ha desaparecido y en su lugar descansan mandarinas frescas, nueces y pequeños obsequios envueltos con poemas afectuosos.'
    ],
    symbolMeaning:
      'El zapato vacío junto al hogar simboliza la humildad de quien se prepara para recibir y compartir.',
    historicalCuriosity:
      'El lienzo "La fiesta de San Nicolás" pintado por Jan Steen hacia 1665 en Ámsterdam retrata con exactitud los zapatos llenos de dulces y juguetes de esta noche.',
    contemplativeInvitation:
      'Recorré el mapa de las tradiciones invernales de Europa.',
    interactiveType: 'european_traditions_map',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Jan Steen, "La fiesta de San Nicolás" (c. 1665), Rijksmuseum, Ámsterdam.'
      }
    ]
  },
  {
    id: 'eu-day-6',
    day: 6,
    storyTitle: 'El obispo de Mira y las tres bolsas de oro',
    treasureName: 'Tres Monedas de Oro',
    treasureSubtitle: 'El regalo anónimo dejado en la ventana',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Casa de la Moneda y Archivo',
      provinceOrRegion: 'Mira, Licia (Siglo IV)',
      architecturalDetail: 'Ventana baja con herrajes de bronce',
      x: 14,
      y: 34,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«La verdadera historia de los regalos navideños nació hace diecisiete siglos en un puerto del Mediterráneo, de la mano de un hombre que prefería dar en secreto.»',
    mainStory: [
      'En el siglo IV vivió en la ciudad marítima de Mira, en Asia Menor, el obispo Nicolás, recordado por su generosidad silenciosa hacia los marineros y las familias empobrecidas. Cuenta la crónica que un vecino había perdido toda su fortuna y no tenía dote para sus tres hijas.',
      'Para ahorrarle la vergüenza de la limosna pública, Nicolás acudió de noche bajo la lluvia y arrojó por la ventana entreabierta tres pequeñas bolsas con monedas de oro, que cayeron dentro de las medias y zapatos puestos a secar junto a la chimenea.',
      'De aquel gesto anónimo del 6 de diciembre nació la tradición universal de colgar medias junto al fuego y dejar regalos sin esperar aplausos.'
    ],
    symbolMeaning:
      'Las tres monedas doradas representan la generosidad desinteresada que cuida la dignidad de quien recibe.',
    historicalCuriosity:
      'Las naranjas y mandarinas que tradicionalmente se colocan en las medias navideñas evocan aquellas tres esferas de oro de San Nicolás de Mira.',
    contemplativeInvitation:
      'Escribí en el pergamino un gesto de bondad silenciosa que quieras regalar este diciembre.',
    interactiveType: 'final_village_nativity_light',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Vida de San Nicolás de Mira (c. 270 – 6 de diciembre de 343).'
      }
    ]
  },
  {
    id: 'eu-day-7',
    day: 7,
    storyTitle: 'La rama dorada suspendida en el umbral',
    treasureName: 'Rama de Muérdago',
    treasureSubtitle: 'Hojas verdes y bayas perladas de invierno',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Puente de Piedra del Arroyo',
      provinceOrRegion: 'Inglaterra y Bretaña',
      architecturalDetail: 'Arco de entrada adornado con muérdago',
      x: 34,
      y: 33,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En los dinteles de nuestra aldea colgamos un ramillete de muérdago con sus pequeñas perlas blancas: bajo su sombra, toda enemistad debe quedar afuera.»',
    mainStory: [
      'El muérdago es una planta misteriosa que no hunde sus raíces en la tierra, sino que crece suspendida en lo alto de las ramas de los viejos robles y manzanos, dando sus frutos blancos precisamente en diciembre.',
      'Para los antiguos pueblos celtas y escandinavos, era un emblema de tregua: si dos adversarios se encontraban debajo de un roble con muérdago en el bosque, debían bajar sus armas y guardar paz hasta el día siguiente.',
      'De esa costumbre ancestral nació el hábito de colgar una rama de muérdago en la puerta de las casas durante la Navidad como sello de reconciliación y bienvenida.'
    ],
    symbolMeaning:
      'El muérdago simboliza la tregua, el perdón y la paz que abraza a quienes cruzan el umbral del hogar.',
    historicalCuriosity:
      'Washington Irving describió en 1820 en "The Sketch Book" cómo en las casas de campo inglesas se retiraba una baya blanca del muérdago por cada saludo de paz.',
    contemplativeInvitation:
      'Consultá el herbario de las plantas sagradas del invierno europeo.',
    interactiveType: 'victorian_tree_decorator',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Washington Irving, "Christmas Eve", The Sketch Book of Geoffrey Crayon (1820).'
      }
    ]
  },
  {
    id: 'eu-day-8',
    day: 8,
    storyTitle: 'El lirio blanco de la Anunciación',
    treasureName: 'Lirio Blanco',
    treasureSubtitle: 'Flor de pureza en los retablos medievales',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Claustro de los Manuscritos',
      provinceOrRegion: 'Florencia y Sevilla',
      architecturalDetail: 'Rosetón gótico con vitrales azules y oro',
      x: 54,
      y: 34,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En los antiguos códices iluminados que custodio en la biblioteca, el anuncio de la Navidad siempre va acompañado por un lirio blanco pintado con pan de oro.»',
    mainStory: [
      'El 8 de diciembre las campanas repican en las catedrales e iglesias históricas marcando el corazón espiritual del tiempo de preparación navideña. En la pintura del Renacimiento, desde Fra Angelico hasta Leonardo da Vinci, el ángel Gabriel sostiene siempre una vara de azucena o lirio blanco.',
      'Los maestros iluminadores de la Edad Media molían lapislázuli para el manto azul y aplicaban láminas de oro bruñido para capturar la luz de las velas sobre el pergamino.',
      'Ese lirio blanco en medio del invierno recordaba la disponibilidad del corazón humano para acoger el misterio.'
    ],
    symbolMeaning:
      'El lirio blanco representa la pureza de intención, la serenidad interior y la apertura al misterio.',
    historicalCuriosity:
      'En los talleres medievales, el pigmento azul ultramar usado en los manuscritos navideños era más valioso que el oro y provenía de minas de Afganistán.',
    contemplativeInvitation:
      'Contemplá este símbolo de serenidad y guardalo en tu colección.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Lucas 1:26-38 — El relato de la Anunciación en Nazaret.'
      }
    ]
  },
  {
    id: 'eu-day-9',
    day: 9,
    storyTitle: 'El astrónomo de Praga y la Estrella de Belén',
    treasureName: 'Estrella Dorada de Ocho Puntas',
    treasureSubtitle: 'Conjunciones planetarias en el cielo de invierno',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Observatorio Astronómico de la Colina',
      provinceOrRegion: 'Praga (1603)',
      architecturalDetail: 'Cúpula de cobre con telescopio hacia oriente',
      x: 74,
      y: 33,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Subí conmigo al observatorio de la aldea. En diciembre de 1603, Johannes Kepler miró por su ventana en Praga y descubrió una pista extraordinaria sobre la Estrella de Belén.»',
    mainStory: [
      'En diciembre de 1603, el astrónomo imperial Johannes Kepler observaba desde Praga una rara conjunción entre los planetas Júpiter y Saturno en la constelación de Piscis. Al calcular hacia atrás las órbitas planetarias, descubrió que esa misma triple conjunción había ocurrido en el año 7 a.C.',
      'Para los antiguos astrónomos de Mesopotamia, Júpiter era la estrella de la realeza, Saturno el guardián de Judea y Piscis el signo del Cercano Oriente. Aquella danza celeste no fue un meteoro fugaz, sino un signo luminoso que pudo guiar durante meses a una caravana de sabios.',
      'Por eso colocamos una estrella en lo más alto del árbol y de los hogares: para recordar que quien mira al cielo con asombro nunca pierde el rumbo.'
    ],
    symbolMeaning:
      'La estrella de ocho puntas simboliza la guía interior, la búsqueda de la verdad y el encuentro entre la ciencia y la fe.',
    historicalCuriosity:
      'Johannes Kepler publicó sus cálculos sobre la conjunción planetaria de la Natividad en su tratado "De Stella Nova" en 1606.',
    contemplativeInvitation:
      'Alineá la bóveda celeste en el astrolabio del observatorio para encender la Estrella de Belén.',
    interactiveType: 'solstice_astronomy',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Johannes Kepler, "De Stella Nova in Pede Serpentarii", Praga (1606).'
      },
      {
        category: 'Relato bíblico',
        detail: 'Mateo 2:2 — «Porque su estrella hemos visto en el oriente.»'
      }
    ]
  },
  {
    id: 'eu-day-10',
    day: 10,
    storyTitle: 'Las luces del mercado de Dresde en 1434',
    treasureName: 'Casita de Madera Iluminada',
    treasureSubtitle: 'Puesto artesanal del Striezelmarkt',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Puestos del Mercado de Invierno',
      provinceOrRegion: 'Dresde, Sajonia (1434)',
      architecturalDetail: 'Tejadillo de madera con faroles y aroma a canela',
      x: 90,
      y: 35,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«El aroma a almendras tostadas, clavo de olor y pan Stollen que llena nuestra plaza viene de una feria nacida en Sajonia en el año 1434.»',
    mainStory: [
      'En diciembre de 1434, el príncipe elector Federico II de Sajonia autorizó en la ciudad de Dresde un mercado libre de un solo día antes de la Nochebuena para que los habitantes pudieran abastecerse de pan dulce trenzado llamado Striezel (el actual Stollen).',
      'Con los siglos, los talladores de madera de los Montes Metálicos comenzaron a bajar de las aldeas nevadas con pirámides giratorias impulsadas por el calor de las velas, ángeles tallados en tilo y estrellas de papel iluminadas.',
      'Aquella feria, el Striezelmarkt de Dresde, se convirtió en el mercado navideño documentado más antiguo de Europa: un refugio de luz y oficio artesanal en medio del frío.'
    ],
    symbolMeaning:
      'La casita de madera iluminada representa la plaza compartida, el trabajo artesanal y el calor comunitario.',
    historicalCuriosity:
      'El decreto original del Striezelmarkt de Dresde data de octubre de 1434, y su pan Stollen lleva azúcar impalpable blanca para evocar los pañales del Niño Jesús.',
    contemplativeInvitation:
      'Descubrí en el mapa las ferias y costumbres de Adviento alrededor de Europa.',
    interactiveType: 'european_traditions_map',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Crónica municipal del Striezelmarkt de Dresde, Sajonia (1434).'
      }
    ]
  },
  {
    id: 'eu-day-11',
    day: 11,
    storyTitle: 'Las brasas sagradas del tronco de Yule',
    treasureName: 'Tronco Encendido',
    treasureSubtitle: 'Leño de roble que arde durante las doce noches',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Hogar de la Casa Señorial',
      provinceOrRegion: 'Escandinavia, Provenza y Yorkshire',
      architecturalDetail: 'Gran chimenea de piedra con chispas doradas',
      x: 10,
      y: 52,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Acercá tus manos al fuego. Este gran tronco de roble debía arder sin apagarse desde la Nochebuena hasta la Epifanía.»',
    mainStory: [
      'Desde los fiordos escandinavos hasta las granjas de Yorkshire y las aldeas de la Provenza francesa, las familias elegían en diciembre un gran tronco de roble, fresno o cerezo frutal para alimentar el hogar durante la Navidad.',
      'En la Provenza, el ritual llamado Cacho Fio requería que el abuelo y el nieto más pequeño bendijeran el tronco con unas gotas de vino dulce antes de encenderlo con un fragmento guardado del leño del año anterior.',
      'Cuando las grandes chimeneas desaparecieron de las ciudades modernas en el siglo XIX, los pasteleros parisinos transformaron aquella tradición en el famoso postre Bûche de Noël.'
    ],
    symbolMeaning:
      'El tronco encendido simboliza el vínculo entre las generaciones: el fuego del año que termina encendiendo la esperanza del año que comienza.',
    historicalCuriosity:
      'Las cenizas del tronco de Navidad se guardaban durante todo el año porque se creía que protegían la casa de los rayos y daban fertilidad a los huertos.',
    contemplativeInvitation:
      'Guardá el calor de esta antigua tradición junto al fuego.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Leyenda y folclore',
        detail: 'Ritual provenzal del Cacho Fio y tradición del Yule Log británico.'
      }
    ]
  },
  {
    id: 'eu-day-12',
    day: 12,
    storyTitle: 'La noche de 1223 en que Greccio se convirtió en Belén',
    treasureName: 'Pesebre en Miniatura',
    treasureSubtitle: 'La gruta iluminada por antorchas en Umbría',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Atrio de la Iglesia de Piedra',
      provinceOrRegion: 'Greccio, Italia (1223)',
      architecturalDetail: 'Arco románico con pesebre tallado',
      x: 28,
      y: 50,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«¿Sabías que el primer pesebre de la historia se armó en una cueva de montaña en Italia hace más de ochocientos años?»',
    mainStory: [
      'En diciembre de 1223, Francisco de Asís llegó a la pequeña aldea montañosa de Greccio, en el valle de Rieti. Quince días antes de la Navidad llamó a su amigo Juan Velita y le dijo: "Quisiera representar al vivo la memoria de aquel Niño que nació en Belén y contemplar con mis propios ojos la sencillez de su pesebre".',
      'En la Nochebuena, los pastores y campesinos del valle subieron por los senderos del bosque llevando antorchas y velas encendidas. En una gruta de roca habían preparado un pesebre con heno fresco, junto a un buey y una mula reales.',
      'Aquel acto poético y humilde en la montaña de Umbría dio origen a los belenes y nacimientos que desde el siglo XIII iluminan los hogares de todo el mundo.'
    ],
    symbolMeaning:
      'El pesebre nos recuerda que la grandeza más profunda elige nacer en la sencillez y el silencio.',
    historicalCuriosity:
      'Tomás de Celano, primer biógrafo de San Francisco, relató en 1228 que aquella noche en Greccio "los bosques resonaron con las voces y las rocas respondieron a los cánticos de júbilo".',
    contemplativeInvitation:
      'Contemplá la lámina histórica del primer pesebre de Greccio.',
    interactiveType: 'contemplative_seal',
    illustrationUrl: '/src/assets/images/greccio_nativity_scene_illustration_1796141559135.jpg',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Tomás de Celano, "Vita Prima de San Francisco de Asís", Cap. XXX (1228).'
      }
    ]
  },
  {
    id: 'eu-day-13',
    day: 13,
    storyTitle: 'La procesión de las coronas de velas en Suecia',
    treasureName: 'Corona de Santa Lucía',
    treasureSubtitle: 'Diadema de arándanos rojos y velas encendidas',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Balcón Nórdico de Madera',
      provinceOrRegion: 'Suecia y Escandinavia',
      architecturalDetail: 'Ventana con candelabro triangular de siete brazos',
      x: 48,
      y: 52,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En el norte de Europa, donde el sol de diciembre apenas asoma unas pocas horas, la madrugada del 13 de diciembre entra cantando vestida de blanco.»',
    mainStory: [
      'El 13 de diciembre, que en el antiguo calendario juliano coincidía con la noche más larga y oscura del invierno nórdico, Suecia, Noruega y Finlandia celebran la fiesta de Santa Lucía, cuyo nombre proviene del latín Lux (Luz).',
      'Antes del amanecer, las jóvenes visten túnicas blancas con un lazo rojo y llevan sobre su cabeza una corona de ramas de arándano con velas encendidas, para tener las manos libres y ofrecer a la familia café caliente, panecillos dorados de azafrán llamados Lussekatter y galletas de jengibre.',
      'Mientras avanzan en la penumbra entonando el himno de Santa Lucía, todo el hogar se llena de resplandor.'
    ],
    symbolMeaning:
      'La corona de velas de Santa Lucía encarna la luz llevada a los demás con las manos abiertas para servir.',
    historicalCuriosity:
      'Los bollos suecos de Santa Lucía (Lussekatter) se tiñen de amarillo intenso con hebras de azafrán para imitar el brillo del sol en pleno invierno polar.',
    contemplativeInvitation:
      'Encendé las velas de la vigilia invernal.',
    interactiveType: 'advent_wreath_candles',
    references: [
      {
        category: 'Leyenda y folclore',
        detail: 'Celebración escandinava de Sankta Lucia (13 de diciembre).'
      }
    ]
  },
  {
    id: 'eu-day-14',
    day: 14,
    storyTitle: 'La anciana italiana que buscaba la estrella',
    treasureName: 'Escoba Antigua de la Befana',
    treasureSubtitle: 'Leyenda popular de los pueblos de Italia',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Terraza de las Chimeneas',
      provinceOrRegion: 'Roma y Las Marcas, Italia',
      architecturalDetail: 'Tejado antiguo bajo la luna de invierno',
      x: 68,
      y: 50,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Desde los tejados de Italia nos llega la entrañable leyenda de una anciana que, por no dejar de barrer su casa, salió tarde tras la estrella de los Reyes Magos.»',
    mainStory: [
      'Cuenta el folclore italiano que cuando los tres Reyes Magos atravesaban las colinas rumbo a Belén, se detuvieron a pedir indicaciones en la cabaña de una anciana muy hospitalaria llamada Befana, famosa por tener la casa más limpia de toda la comarca.',
      'Melchor, Gaspar y Baltasar la invitaron a sumarse a su caravana, pero ella respondió que aún tenía demasiado quehacer doméstico. Horas después, arrepentida, preparó un cesto lleno de dulces y frutos secos y salió a buscarlos con su escoba.',
      'Como nunca logró alcanzar la estrella, desde entonces visita cada hogar donde duerme un niño, dejando caramelos y mandarinas con la esperanza de encontrar al Niño Jesús.'
    ],
    symbolMeaning:
      'La historia de la Befana nos recuerda no posponer lo esencial por las pequeñas urgencias cotidianas.',
    historicalCuriosity:
      'El nombre "Befana" es una derivación popular italiana de la palabra griega "Epifanía" (manifestación).',
    contemplativeInvitation:
      'Explorá las leyendas navideñas del mundo en el atlas interactivo.',
    interactiveType: 'european_traditions_map',
    references: [
      {
        category: 'Leyenda y folclore',
        detail: 'Folclore tradicional italiano de La Befana y la Piazza Navona en Roma.'
      }
    ]
  },
  {
    id: 'eu-day-15',
    day: 15,
    storyTitle: 'El aroma de las especias de Oriente en Núremberg',
    treasureName: 'Galleta de Jengibre',
    treasureSubtitle: 'Lebkuchen horneado con miel, canela y clavo',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Panadería y Confitería del Callejón',
      provinceOrRegion: 'Núremberg, Franconia',
      architecturalDetail: 'Horno de ladrillo con moldes de madera tallada',
      x: 88,
      y: 52,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Ningún perfume anuncia tan rápido la Navidad en nuestra aldea como el jengibre, la miel de bosque, el cardamomo y la canela recién horneados.»',
    mainStory: [
      'En la Edad Media, las especias como la canela, el clavo de olor, la nuez moscada y el jengibre eran tesoros tan preciados que las familias solo podían adquirir una pizca una vez al año, precisamente para hornear los panes dulces de diciembre.',
      'Los monjes de Franconia y los maestros panaderos de Núremberg —situada en el cruce de las rutas comerciales europeas y rodeada de bosques ricos en colmenas de miel— perfeccionaron en el siglo XIV los famosos Lebkuchen horneados sobre obleas para que no se pegaran a las bandejas.',
      'Tallados en moldes de madera de peral o decorados con almendras, aquellos dulces especiados eran verdaderas joyas comestibles que se regalaban como deseo de salud y prosperidad.'
    ],
    symbolMeaning:
      'Las especias de Navidad simbolizan la calidez del hogar y el encuentro de culturas lejanas alrededor de una misma mesa.',
    historicalCuriosity:
      'El gremio de panaderos de jengibre de Núremberg (Lebküchner) fue reconocido oficialmente en 1643 con recetas secretas custodiadas bajo juramento.',
    contemplativeInvitation:
      'Descubrí en el herbario el origen de las especias navideñas.',
    interactiveType: 'victorian_tree_decorator',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Archivos del gremio de Lebküchner de Núremberg, Alemania (Siglos XIV–XVII).'
      }
    ]
  },
  {
    id: 'eu-day-16',
    day: 16,
    storyTitle: 'El guardián de madera de los Montes Metálicos',
    treasureName: 'Cascanueces de Madera',
    treasureSubtitle: 'Talla artesanal de Sajonia y cuento de Hoffmann',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Taller del Juguetero y Relojero',
      provinceOrRegion: 'Seiffen, Montes Metálicos (Erzgebirge)',
      architecturalDetail: 'Ventana llena de soldados de madera y cajas musicales',
      x: 14,
      y: 69,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En la vidriera del juguetero montañés monta guardia un pequeño soldado de madera pintada: nació en las minas de Sajonia y se volvió inmortal en un cuento de Navidad.»',
    mainStory: [
      'Cuando las minas de plata y estaño de los Montes Metálicos (Erzgebirge) en Alemania comenzaron a agotarse en el siglo XVII, los mineros aplicaron su destreza con el cuchillo y el torno para tallar juguetes de madera durante las largas noches de nieve.',
      'Con humor e ingenio crearon cascanueces con forma de reyes, gendarmes y soldados de uniforme brillante, de modo que fueran las autoridades quienes hicieran el trabajo duro de partir las nueces de la mesa navideña.',
      'En 1816, el escritor alemán E.T.A. Hoffmann publicó en Berlín "El cascanueces y el rey de los ratones", relato que en 1892 inspiró a Piotr Ilich Tchaikovsky la suite de ballet más célebre de todas las Navidades.'
    ],
    symbolMeaning:
      'El cascanueces representa la imaginación infantil que transforma un objeto cotidiano en un guardián de sueños.',
    historicalCuriosity:
      'Para la Danza del Hada de Azúcar de 1892, Tchaikovsky hizo traer en secreto desde París un instrumento recién inventado por Auguste Mustel: la celesta.',
    contemplativeInvitation:
      'Guardá este emblema de la artesanía y la música de Navidad.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'E.T.A. Hoffmann (1816) y Piotr Ilich Tchaikovsky, "El Cascanueces", San Petersburgo (1892).'
      }
    ]
  },
  {
    id: 'eu-day-17',
    day: 17,
    storyTitle: 'La guitarra que salvó la Nochebuena en Oberndorf',
    treasureName: 'Partitura de Noche de Paz',
    treasureSubtitle: 'Manuscrito de Joseph Mohr y Franz Xaver Gruber (1818)',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Coro de la Capilla de San Nicolás',
      provinceOrRegion: 'Oberndorf, Salzburgo (1818)',
      architecturalDetail: 'Ventanal junto al antiguo órgano de tubos',
      x: 34,
      y: 68,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«A veces las obras más eternas nacen de un imprevisto: en la Nochebuena de 1818, el órgano de una pequeña iglesia austríaca dejó de funcionar pocas horas antes de la misa.»',
    mainStory: [
      'El 24 de diciembre de 1818, en la aldea ribereña de Oberndorf cerca de Salzburgo, el joven sacerdote Joseph Mohr descubrió que el fuelle del órgano de la iglesia de San Nicolás estaba averiado y no podría sonar en la Misa del Gallo.',
      'Lejos de resignarse al silencio, Mohr buscó un poema de seis estrofas que había escrito dos años antes ("Stille Nacht, heilige Nacht") y se lo llevó a su amigo Franz Xaver Gruber, maestro de escuela y organista del pueblo vecino de Arnsdorf, pidiéndole que compusiera una melodía suave para dos voces y guitarra.',
      'Esa misma noche, acompañados únicamente por los acordes de la guitarra de Mohr, cantaron por primera vez "Noche de Paz", el villancico que un siglo más tarde, en la Navidad de 1914, detendría el fuego en las trincheras para unir a los soldados en un mismo canto.'
    ],
    symbolMeaning:
      'La partitura de Noche de Paz simboliza el poder de la música sencilla para sembrar fraternidad y silencio interior.',
    historicalCuriosity:
      'El villancico se difundió por el mundo gracias a los fabricantes de órganos Mauracher, quienes llevaron la partitura a las familias cantoras del valle de Zillertal.',
    contemplativeInvitation:
      'Explorá en el atril musical la historia de Noche de Paz.',
    interactiveType: 'silent_night_music_box',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Manuscrito autógrafo de Joseph Mohr y Franz Xaver Gruber, Oberndorf, Austria (24 de diciembre de 1818).'
      }
    ]
  },
  {
    id: 'eu-day-18',
    day: 18,
    storyTitle: 'El libro que reinventó la compasión navideña en 1843',
    treasureName: 'Libro Antiguo Encuadernado en Tela Roja',
    treasureSubtitle: 'Primera edición de Canción de Navidad de Charles Dickens',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Librería de Arthur Winterbourne',
      provinceOrRegion: 'Londres (19 de diciembre de 1843)',
      architecturalDetail: 'Escaparate iluminado con lámpara de aceite y libros dorados',
      x: 54,
      y: 69,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«¡Bienvenido a mi librería! Aquí, en el atril central, descansa mi tesoro más querido: un ejemplar de 1843 con cantos dorados escrito por don Charles Dickens.»',
    mainStory: [
      'En el otoño de 1843, conmovido por las duras condiciones de los niños trabajadores en la Inglaterra industrial, Charles Dickens caminaba de noche quince o veinte millas por las calles neblinosas de Londres mientras componía en su mente un pequeño relato.',
      'En apenas seis semanas escribió "A Christmas Carol" (Canción de Navidad) e insistió en que se encuadernara en tela color carmesí con guardas doradas e ilustraciones acuareladas a mano por John Leech, a un precio accesible para que todas las familias pudieran regalarlo.',
      'Publicado el 19 de diciembre de 1843, los seis mil ejemplares de la primera tirada se agotaron antes de Nochebuena. La transformación del viejo Ebenezer Scrooge devolvió a la Navidad su sentido más humano: abrir la mano cerrada y recordar que ningún ser humano nos es ajeno.'
    ],
    symbolMeaning:
      'El libro de Dickens simboliza el despertar de la empatía y la posibilidad de renovar el corazón en cualquier etapa de la vida.',
    historicalCuriosity:
      'Al leer Canción de Navidad en diciembre de 1843, varios dueños de fábricas en Inglaterra y Estados Unidos otorgaron días libres adicionales y enviaron pavos a las familias de sus obreros.',
    contemplativeInvitation:
      'Hojéa los fragmentos originales en el escritorio de la librería.',
    interactiveType: 'antique_letters_flipbook',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Charles Dickens, "A Christmas Carol. In Prose. Being a Ghost Story of Christmas", Chapman & Hall, Londres (19 de diciembre de 1843).'
      }
    ]
  },
  {
    id: 'eu-day-19',
    day: 19,
    storyTitle: 'Los tres cofres de la caravana de Oriente',
    treasureName: 'Cofre de Oro, Incienso y Mirra',
    treasureSubtitle: 'Los dones de los sabios astrónomos',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Botica de Esencias y Boticario',
      provinceOrRegion: 'Ruta del Incienso y Belén',
      architecturalDetail: 'Frascos de vidrio soplado y cofres de latón labrado',
      x: 74,
      y: 68,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En la antigua botica de la aldea se guardan resinas aromáticas traídas de Arabia: las mismas que viajaron en los cofres de los sabios de Oriente.»',
    mainStory: [
      'El relato del Evangelio de Mateo cuenta que unos Magos —sabios y astrónomos procedentes de Persia o Babilonia— emprendieron un largo viaje guiados por una estrella hasta llegar a Belén, donde abrieron sus cofres y ofrecieron tres dones cargados de sentido: oro, incienso y mirra.',
      'En el mundo antiguo, el oro honraba la dignidad real; el incienso —resina perfumada del árbol Boswellia que se eleva en volutas blancas— representaba la oración y lo sagrado; y la mirra recordaba la condición humana.',
      'A partir del siglo VI, como se ve en los mosaicos bizantinos de San Apolinar el Nuevo en Rávena, la tradición les dio los nombres de Melchor, Gaspar y Baltasar, representando a las tres edades del ser humano y a todos los pueblos de la tierra.'
    ],
    symbolMeaning:
      'Los tres dones representan ofrecer lo mejor de nuestra sabiduría, nuestra gratitud y nuestra humanidad.',
    historicalCuriosity:
      'En los mosaicos del año 560 en la basílica de San Apolinar el Nuevo (Rávena, Italia) aparecen inscritos por primera vez en el arte occidental los nombres Balthassar, Melchior y Gaspar.',
    contemplativeInvitation:
      'Dejá escrito tu propio regalo espiritual en el pergamino de la aldea.',
    interactiveType: 'final_village_nativity_light',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Mateo 2:1-11; Mosaicos de la Basílica de Sant’Apollinare Nuovo, Rávena (Siglo VI).'
      }
    ]
  },
  {
    id: 'eu-day-20',
    day: 20,
    storyTitle: 'Los sopladores de cristal del bosque de Turingia',
    treasureName: 'Esfera de Cristal Soplado',
    treasureSubtitle: 'Adorno plateado por dentro de Lauscha (1847)',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Taller de Vidrio Soplado',
      provinceOrRegion: 'Lauscha, Turingia (1847)',
      architecturalDetail: 'Ventana donde destellan esferas carmesí y oro',
      x: 90,
      y: 70,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Mirá cómo esta esfera de cristal refleja la llama de nuestras velas. Nació en 1847 en un pequeño pueblo vidriero de Alemania.»',
    mainStory: [
      'Durante siglos, los árboles de Navidad se adornaban con manzanas rojas y nueces envueltas en papel metálico. Cuenta la historia local de Lauscha, una aldea de sopladores de vidrio en los bosques de Turingia, que en 1847 un artesano humilde llamado Hans Greiner no tenía dinero para comprar manzanas y nueces para sus hijos.',
      'Sentado frente a su soplete de aceite, Greiner decidió soplar finísimas esferas de vidrio con forma de manzanas y frutas, y las recubrió por dentro con una solución reflectante plateada para que multiplicaran la luz de las velas del árbol.',
      'El resultado fue tan deslumbrante que pronto toda la aldea de Lauscha comenzó a soplar esferas, campanas y piñas de cristal que viajaron en barcos hacia los hogares de todo el mundo.'
    ],
    symbolMeaning:
      'La esfera de cristal refleja y multiplica cada pequeña chispa de luz que hay a su alrededor.',
    historicalCuriosity:
      'Los talleres familiares de Lauscha aún conservan los moldes de arcilla y metal del siglo XIX con los que se soplaban adornos en forma de piñas, nueces y pájaros.',
    contemplativeInvitation:
      'Guardá esta esfera luminosa en tu Armario de Navidad.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Archivos del Museo del Vidrio de Lauscha (Museum für Glaskunst Lauscha), Turingia (1847).'
      }
    ]
  },
  {
    id: 'eu-day-21',
    day: 21,
    storyTitle: 'La noche más larga y el retorno de la luz',
    treasureName: 'Disco Solar del Solsticio',
    treasureSubtitle: 'El punto exacto en que los días vuelven a crecer',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Reloj de Sol del Jardín Viejo',
      provinceOrRegion: 'Solsticio del 21 de diciembre',
      architecturalDetail: 'Arco de piedra orientado al horizonte sur',
      x: 12,
      y: 85,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Hoy, veintiuno de diciembre, el hemisferio norte atraviesa la noche más larga del año. A partir de mañana, aunque el frío continúe, el sol ganará un minuto más de luz cada día.»',
    mainStory: [
      'El 21 de diciembre marca el solsticio: la palabra proviene del latín Sol Sistere ("el sol se detiene"), porque durante tres días el astro parece detener su descenso en el horizonte antes de emprender su regreso.',
      'Desde los constructores neolíticos de Newgrange en Irlanda —cuya cámara interior solo se ilumina con el rayo del amanecer del solsticio de invierno— hasta los astrónomos antiguos, la humanidad siempre vio en este día un símbolo sagrado.',
      'Celebrar la Navidad apenas tres días después del solsticio unió la astronomía del cielo con la esperanza espiritual: la certeza de que la oscuridad tiene un límite y la luz siempre renace.'
    ],
    symbolMeaning:
      'El disco solar representa el triunfo silencioso de la luz en el momento de mayor oscuridad.',
    historicalCuriosity:
      'El monumento de Newgrange en Irlanda (construido hacia el 3200 a.C.) tiene una abertura sobre su puerta diseñada específicamente para dejar pasar el sol naciente del 21 de diciembre.',
    contemplativeInvitation:
      'Observá en el dial astronómico el ángulo del solsticio de diciembre.',
    interactiveType: 'solstice_astronomy',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Alineación solar del solsticio de diciembre (21 de diciembre).'
      }
    ]
  },
  {
    id: 'eu-day-22',
    day: 22,
    storyTitle: 'El manuscrito romano del año 354',
    treasureName: 'Moneda y Códice Romano',
    treasureSubtitle: 'El Cronógrafo de Filócalo (354 d.C.)',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Archivo Histórico del Ayuntamiento',
      provinceOrRegion: 'Roma (354 d.C.)',
      architecturalDetail: 'Ventanal de piedra con columnas clásicas',
      x: 31,
      y: 85,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Muchos viajeros me preguntan cuándo se registró por primera vez en la historia la fecha del 25 de diciembre para celebrar la Navidad. La respuesta está en un códice romano del año 354.»',
    mainStory: [
      'En el año 354, un calígrafo romano llamado Furio Dionisio Filócalo elaboró un calendario ilustrado conocido como el Cronógrafo del 354. En su sección dedicada a las fiestas cristianas aparece escrita en latín la mención documental más antigua de la Navidad: "VIII Kal. Ian. natus Christus in Betleem Iudeae" (El 25 de diciembre nació Cristo en Belén de Judea).',
      'En aquella época Roma celebraba también tras el solsticio la fiesta del Sol Invicto (Natalis Solis Invicti). Para los primeros pensadores cristianos como San Agustín y San Juan Crisóstomo, elegir el 25 de diciembre tenía una profunda poesía teológica: identificar el nacimiento de Jesús con el verdadero Sol de Justicia que disipa las sombras.',
      'Aquel registro manuscrito del siglo IV fijó para siempre la fecha que hoy une a millones de hogares.'
    ],
    symbolMeaning:
      'El códice antiguo simboliza la memoria histórica que conserva las raíces de nuestras celebraciones.',
    historicalCuriosity:
      'El Cronógrafo del 354 de Filócalo se conserva a través de copias renacentistas en la Biblioteca Apostólica Vaticana y en Viena.',
    contemplativeInvitation:
      'Sellá este capítulo histórico en el archivo de tu colección.',
    interactiveType: 'contemplative_seal',
    references: [
      {
        category: 'Hecho histórico',
        detail: 'Cronógrafo del 354 (Calendario de Filócalo), Roma (354 d.C.).'
      }
    ]
  },
  {
    id: 'eu-day-23',
    day: 23,
    storyTitle: 'La vela en la ventana para el caminante',
    treasureName: 'Llave Antigua de Bronce',
    treasureSubtitle: 'La hospitalidad en la víspera de Nochebuena',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Casa del Guarda de las Llaves',
      provinceOrRegion: 'Irlanda y los Alpes',
      architecturalDetail: 'Farol encendido junto al aldabón de bronce',
      x: 50,
      y: 85,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«En la noche del 23 de diciembre, cuando los viajeros apuran el paso para llegar a casa, cada ventana de nuestra aldea coloca una vela encendida mirando hacia el camino.»',
    mainStory: [
      'En las costas y campiñas de Irlanda existe desde hace siglos la tradición de Coinneal Mór na Nollag: colocar una gran vela encendida en el alféizar de la ventana principal al caer la tarde previa a la Nochebuena y dejar la puerta sin cerrojo.',
      'Aquella luz en el cristal era una señal silenciosa para cualquier viajero sorprendido por la noche o la tormenta: anunciaba que detrás de esa puerta había un lugar junto al fuego y un plato caliente en la mesa, en memoria de María y José buscando posada en Belén.',
      'En Polonia y Lituania ese mismo espíritu se expresa dejando un plato y una silla adicional vacía en la cena navideña para el huésped inesperado.'
    ],
    symbolMeaning:
      'La llave antigua y la vela en la ventana simbolizan la hospitalidad sin condiciones y el corazón abierto al prójimo.',
    historicalCuriosity:
      'En la tradición irlandesa, la vela de la ventana solo podía ser apagada después de Navidad por alguien que llevara el nombre de María.',
    contemplativeInvitation:
      'Encendé la vela de la hospitalidad en la ventana.',
    interactiveType: 'advent_wreath_candles',
    references: [
      {
        category: 'Leyenda y folclore',
        detail: 'Tradición irlandesa de Coinneal Mór na Nollag y el cubierto del huésped en la Wigilia polaca.'
      }
    ]
  },
  {
    id: 'eu-day-24',
    day: 24,
    storyTitle: 'La vigilia de Nochebuena y el silencio de Belén',
    treasureName: 'El Niño en el Pesebre',
    treasureSubtitle: 'La medianoche luminosa de la Natividad',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Altar Mayor y Pesebre de la Aldea',
      provinceOrRegion: 'Nochebuena · 24 de diciembre',
      architecturalDetail: 'Portón central iluminado por cien velas',
      x: 69,
      y: 85,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«Ha llegado la Nochebuena. Las calles de la aldea han quedado en silencio y todas las ventanas brillan al unísono mientras suenan las campanas de medianoche.»',
    mainStory: [
      'Cuando cae la tarde del 24 de diciembre y aparece en el cielo la primera estrella de la noche, el ritmo del mundo parece detenerse por unas horas. En los hogares se comparte la mesa familiar, se coloca finalmente la figura del Niño Jesús en la cuna de paja del pesebre y se apagan las luces fuertes para dejar hablar a las velas.',
      'El relato de San Lucas conserva la escena con una sobriedad conmovedora: no ocurrió en los palacios de Roma ni entre estruendos, sino en las afueras de Belén, anunciado primero a unos pastores que velaban al raso cuidando sus rebaños en la noche.',
      '"Gloria a Dios en las alturas y en la tierra paz": desde hace dos mil años, la Nochebuena nos invita a volver a esa pequeña luz que cabe en un pesebre y que, sin embargo, basta para renovar la esperanza del mundo.'
    ],
    symbolMeaning:
      'El Niño en el pesebre simboliza el amor que nace desarmado, la paz interior y el renacimiento de la esperanza.',
    historicalCuriosity:
      'La costumbre de no colocar al Niño Jesús en el pesebre hasta la medianoche del 24 de diciembre se mantiene viva en Europa y América Latina desde el siglo XVI.',
    contemplativeInvitation:
      'Dejá tu deseo de Nochebuena en el libro de gratitud de la aldea.',
    interactiveType: 'final_village_nativity_light',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Lucas 2:1-14 — El nacimiento de Jesús en Belén y el anuncio a los pastores.'
      }
    ]
  },
  {
    id: 'eu-day-25',
    day: 25,
    storyTitle: 'Las campanas de oro de la mañana de Navidad',
    treasureName: 'Campana de Oro de la Navidad',
    treasureSubtitle: 'El júbilo del 25 de diciembre en toda la aldea',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Campanario Mayor de la Aldea',
      provinceOrRegion: 'Día de Navidad · 25 de diciembre',
      architecturalDetail: 'Torre iluminada bajo la Estrella de la Natividad',
      x: 88,
      y: 85,
      width: 4.5,
      height: 7.5
    },
    winterbourneIntro:
      '«¡Feliz Navidad, querido viajero! Las veinticinco puertas de nuestra aldea están abiertas y las campanas del campanario mayor cantan al sol de la mañana.»',
    mainStory: [
      'Amanece el 25 de diciembre y la espera de veinticinco días ha llegado a su plenitud. La nieve sobre los tejados refleja el sol claro de la mañana mientras el carillón del campanario lanza al aire su repique de fiesta.',
      'A lo largo de este camino hemos descubierto juntos que cada objeto de nuestra Navidad —la corona de abeto, las velas, la estrella, el pesebre de Greccio, la partitura de Noche de Paz, el libro de Dickens y los dulces compartidos— guarda la huella de hombres y mujeres que buscaron encender una luz para los demás.',
      'El verdadero secreto de nuestra aldea no termina hoy: consiste en llevar esta claridad suave, esta hospitalidad y esta gratitud a cada uno de los días del año que está por comenzar. ¡Muy feliz Navidad!'
    ],
    symbolMeaning:
      'La campana de oro del 25 de diciembre proclama la alegría cumplida, la fraternidad y la paz que permanece.',
    historicalCuriosity:
      'En las aldeas alpinas y británicas, el repique de las campanas en la mañana del 25 de diciembre (Christmas Peal) anunciaba la apertura de todas las mesas a los vecinos y viajeros.',
    contemplativeInvitation:
      'Escribí tu mensaje final de Navidad para completar el libro de la aldea.',
    interactiveType: 'final_village_nativity_light',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Isaías 9:6 y Juan 1:14 — El cántico de la mañana de Navidad.'
      }
    ]
  }
];

export const EUROPEAN_CHRISTMAS_RECIPES: ChristmasSweetRecipe[] = [
  {
    day: 1,
    sweetName: 'Galletas de Manteca y Vainilla para la Corona (Vanillekipferl)',
    regionOrTradition: 'Tradición Vienesa y Bávara',
    difficultyAndTime: 'Muy fácil · 25 min',
    yieldAmount: '24 medialunas dulces',
    imageUrl: '/assets/aistudio/puerta1_8f9d3638.jpg',
    culturalStory:
      'En Viena y Baviera, el encendido de la primera vela de Adviento se acompaña con estas pequeñas medialunas de almendra y manteca espolvoreadas con azúcar avainillada.',
    ingredients: [
      '200 g de harina 0000',
      '150 g de manteca fría en cubos',
      '100 g de almendras o nueces molidas',
      '70 g de azúcar y 1 cucharadita de esencia de vainilla',
      'Azúcar impalpable para espolvorear en tibio'
    ],
    steps: [
      'Uní la harina, las almendras molidas, el azúcar, la vainilla y la manteca fría hasta formar una masa suave.',
      'Dejá descansar 20 minutos en heladera y formá pequeñas medialunas con las manos.',
      'Horneá a 175 °C durante 12 a 14 minutos hasta que las puntas estén apenas doradas y pasalas aún tibias por azúcar impalpable.'
    ],
    bakerSecret: 'Rebozalas en azúcar impalpable cuando todavía estén tibias para que el azúcar se adhiera como nieve fresca.'
  },
  {
    day: 2,
    sweetName: 'Trufas del Bosque Nevado al Cacao y Naranja',
    regionOrTradition: 'Confitería Alpina',
    difficultyAndTime: 'Fácil · 20 min (sin horno)',
    yieldAmount: '18 trufas',
    imageUrl: '/assets/aistudio/puerta2_3e426803.jpg',
    culturalStory:
      'Inspiradas en las piñas de los bosques de abetos de la Selva Negra, estas trufas sin horno combinan chocolate amargo con ralladura fresca de naranja de invierno.',
    ingredients: [
      '200 g de chocolate semiamargo picado',
      '100 ml de crema de leche',
      '25 g de manteca',
      'Ralladura de 1 naranja orgánica',
      'Cacao amargo y azúcar impalpable para rodar'
    ],
    steps: [
      'Calentá la crema hasta que asome el hervor y volcala sobre el chocolate picado y la manteca.',
      'Mezclá suavemente con la ralladura de naranja hasta lograr una ganache brillante y enfriá 1 hora.',
      'Formá esferas pequeñas y pasalas por cacao amargo y una pizca de azúcar impalpable.'
    ],
    bakerSecret: 'Unas gotas de jugo de naranja tibio realzan el perfume cítrico del cacao.'
  },
  {
    day: 3,
    sweetName: 'Bizcochitos Especiados del Calendario de Múnich (Pfeffernüsse)',
    regionOrTradition: 'Suabia y Baviera, Alemania',
    difficultyAndTime: 'Fácil · 30 min',
    yieldAmount: '25 bizcochitos glaseados',
    imageUrl: '/assets/aistudio/puerta3_7d22323d.jpg',
    culturalStory:
      'Eran los pequeños bizcochos de miel y especias que la madre de Gerhard Lang cosía sobre un cartón para contar los días hasta la Nochebuena.',
    ingredients: [
      '250 g de harina',
      '120 g de miel tibia y 60 g de azúcar rubia',
      '1 huevo y 50 g de manteca',
      '1 cucharadita de canela, pizca de nuez moscada y clavo de olor',
      '100 g de azúcar impalpable con gotas de limón para el glaseado'
    ],
    steps: [
      'Mezclá la miel tibia con la manteca, el azúcar, el huevo y las especias aromáticas.',
      'Incorporá la harina, formá bolitas del tamaño de una nuez y horneá a 180 °C por 13 minutos.',
      'Bañalas con el glaseado blanco de limón y dejalas secar sobre rejilla.'
    ],
    bakerSecret: 'Guardadas en lata cerrada con media manzana se vuelven aún más tiernas al segundo día.'
  },
  {
    day: 4,
    sweetName: 'Manzanas Asadas de Santa Bárbara con Nueces y Miel',
    regionOrTradition: 'Renania y Austria (Bratapfel)',
    difficultyAndTime: 'Muy fácil · 30 min',
    yieldAmount: '4 manzanas rellenas',
    imageUrl: '/assets/aistudio/puerta4_6fda39a5.jpg',
    culturalStory:
      'El 4 de diciembre, mientras se colocan las ramas de cerezo en agua, los hogares centroeuropeos hornean manzanas rellenas de frutos secos y canela.',
    ingredients: [
      '4 manzanas rojas firmes',
      '60 g de nueces y almendras picadas',
      '40 g de pasas de uva y 3 cucharadas de miel',
      '1 cucharadita de canela en polvo',
      '20 g de manteca'
    ],
    steps: [
      'Retirá el centro de las manzanas sin perforar la base.',
      'Rellená el hueco con las nueces, pasas, miel y canela, coronando cada una con un trocito de manteca.',
      'Horneá a 180 °C durante 25 minutos hasta que estén tiernas y caramelizadas.'
    ],
    bakerSecret: 'Servilas tibias con una cucharada de crema batida o salsa de vainilla.'
  },
  {
    day: 5,
    sweetName: 'Galletas Speculoos de San Nicolás',
    regionOrTradition: 'Países Bajos y Bélgica',
    difficultyAndTime: 'Fácil · 30 min',
    yieldAmount: '20 galletas talladas',
    imageUrl: '/assets/aistudio/puerta5_7d39bf98.jpg',
    culturalStory:
      'Tradicionales de la noche del 5 de diciembre (Sinterklaas), estas galletas crocantes de azúcar mascabo y canela perfuman toda la casa.',
    ingredients: [
      '250 g de harina y 1/2 cucharadita de polvo de hornear',
      '125 g de azúcar rubia o mascabo',
      '125 g de manteca pomada y 2 cucharadas de leche',
      '2 cucharaditas de canela, pizca de jengibre y cardamomo',
      'Almendras fileteadas para la base'
    ],
    steps: [
      'Batí la manteca con el azúcar mascabo y las especias, agregá la leche y luego la harina.',
      'Estirá la masa de 5 mm de espesor, cortá figuras rectangulares y espolvoreá almendras fileteadas.',
      'Horneá a 175 °C durante 14 minutos hasta que estén doradas y crocantes.'
    ],
    bakerSecret: 'Dejá reposar la masa en frío para que las especias impregnen toda la manteca.'
  },
  {
    day: 6,
    sweetName: 'Mandarinas Confitadas y Monedas de Chocolate',
    regionOrTradition: 'Tradición de San Nicolás de Mira',
    difficultyAndTime: 'Muy fácil · 20 min',
    yieldAmount: '24 gajos bañados',
    imageUrl: '/assets/aistudio/puerta6_a0ba50ea.jpg',
    culturalStory:
      'En memoria de las tres bolsas de oro de San Nicolás, las mandarinas de diciembre se bañan por la mitad en chocolate amargo y sal marina.',
    ingredients: [
      '4 mandarinas dulces peladas en gajos sin semillas',
      '150 g de chocolate semiamargo',
      '1 cucharadita de aceite de coco o manteca',
      'Pistachos o almendras picadas'
    ],
    steps: [
      'Secá bien los gajos de mandarina sobre papel absorbente.',
      'Fundí el chocolate a baño María y sumergí la mitad de cada gajo.',
      'Espolvoreá con pistachos o almendras picadas y enfriá 15 minutos.'
    ],
    bakerSecret: 'Asegurate de que la piel de cada gajo esté bien seca para que el chocolate forme una capa crocante.'
  },
  {
    day: 7,
    sweetName: 'Shortbread Escocés de Manteca y Romero',
    regionOrTradition: 'Tierras Altas de Escocia e Inglaterra',
    difficultyAndTime: 'Muy fácil · 28 min',
    yieldAmount: '16 bastones dorados',
    imageUrl: '/assets/aistudio/puerta7_5920f2be.jpg',
    culturalStory:
      'Clásico de los salones británicos adornados con muérdago y acebo: una receta de solo tres ingredientes nobles que se deshace en la boca.',
    ingredients: [
      '225 g de harina 0000',
      '150 g de manteca de excelente calidad a temperatura ambiente',
      '75 g de azúcar fina',
      '1 pizca de sal marina'
    ],
    steps: [
      'Cremá la manteca con el azúcar sin batir en exceso e integrá la harina con la pizca de sal.',
      'Extendé en un molde rectangular, pinchá la superficie con un tenedor y enfriá 15 minutos.',
      'Horneá a 160 °C durante 22 minutos hasta que tome un color marfil dorado y cortá en bastones en tibio.'
    ],
    bakerSecret: 'Hornear a temperatura suave evita que se tueste y conserva su sabor puro a manteca.'
  },
  {
    day: 8,
    sweetName: 'Suspiros Blancos de Merengue y Almendra',
    regionOrTradition: 'Conventos Históricos de Europa',
    difficultyAndTime: 'Fácil · 45 min',
    yieldAmount: '20 merenguitos',
    imageUrl: '/assets/aistudio/puerta8_9368b4b8.jpg',
    culturalStory:
      'Blancos como los lirios de los retablos del 8 de diciembre, estos merengues ligeros llevan corazón de almendra tostada.',
    ingredients: [
      '3 claras de huevo a temperatura ambiente',
      '180 g de azúcar',
      '1/2 cucharadita de jugo de limón',
      '50 g de almendras tostadas fileteadas'
    ],
    steps: [
      'Batí las claras con el limón a punto nieve y agregá el azúcar en forma de lluvia hasta lograr picos firmes.',
      'Incorporá con espátula las almendras fileteadas y formá copos sobre papel manteca.',
      'Secá en horno muy bajo (110 °C) durante 45 minutos.'
    ],
    bakerSecret: 'Dejalos enfriar dentro del horno apagado con la puerta apenas entreabierta.'
  },
  {
    day: 9,
    sweetName: 'Estrellas de Canela y Almendra (Zimtsterne)',
    regionOrTradition: 'Suiza y Sur de Alemania',
    difficultyAndTime: 'Fácil · 30 min',
    yieldAmount: '22 estrellas',
    imageUrl: '/assets/aistudio/puerta9_91150661.jpg',
    culturalStory:
      'Dedicadas a la Estrella de Belén, estas estrellas sin harina se elaboran únicamente con almendras molidas, canela y merengue blanco.',
    ingredients: [
      '250 g de almendras molidas',
      '2 claras de huevo',
      '180 g de azúcar impalpable',
      '2 cucharaditas colmadas de canela en polvo'
    ],
    steps: [
      'Batí las claras a nieve con el azúcar impalpable y reservá 3 cucharadas de ese merengue para cubrir las estrellas.',
      'Mezclá el resto del merengue con las almendras molidas y la canela, estirá y cortá con molde de estrella.',
      'Pintá cada estrella con el merengue blanco reservado y horneá a 150 °C solo 12 minutos.'
    ],
    bakerSecret: 'Deben quedar tiernas por dentro y con la cubierta blanca intacta.'
  },
  {
    day: 10,
    sweetName: 'Bocados de Stollen del Mercado de Dresde (Stollenkonfekt)',
    regionOrTradition: 'Dresde, Sajonia (1434)',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '20 bocados nevados',
    imageUrl: '/assets/aistudio/puerta10_0bbc203b.jpg',
    culturalStory:
      'Versión en pequeños bocados del histórico pan navideño del mercado de Dresde de 1434, con pasas, cáscaras cítricas y cubierta blanca.',
    ingredients: [
      '250 g de harina y 1 cucharadita de polvo de hornear',
      '125 g de ricota o queso crema firme y 80 g de manteca',
      '80 g de azúcar, pasas de uva y cascaritas de naranja',
      'Manteca derretida y abundante azúcar impalpable para cubrir'
    ],
    steps: [
      'Uní la harina, el polvo de hornear, el azúcar, la ricota, la manteca y las frutas.',
      'Cortá pequeños cubos o rombos y horneá a 180 °C durante 16 minutos.',
      'Apenas salgan del horno, pincelalos con manteca derretida y cubrilos con una capa generosa de azúcar impalpable.'
    ],
    bakerSecret: 'La ricota en la masa permite prepararlos en media hora sin esperar largos levados.'
  },
  {
    day: 11,
    sweetName: 'Tronco Navideño de Chocolate y Castañas (Bûche Express)',
    regionOrTradition: 'Tradición Francesa del Tronco de Yule',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '8 porciones',
    imageUrl: '/assets/aistudio/puerta11_ed7e4f01.jpg',
    culturalStory:
      'Homenaje pastelero al antiguo leño de roble que ardía en las chimeneas durante las doce noches de Navidad.',
    ingredients: [
      '4 huevos y 100 g de azúcar para el pionono',
      '80 g de harina y 20 g de cacao amargo',
      '250 g de crema batida o dulce de castañas/chocolate para rellenar',
      '150 g de ganache de chocolate para cubrir y dibujar la corteza'
    ],
    steps: [
      'Batí los huevos con el azúcar a punto letra, incorporá harina y cacao tamizados y horneá en placa 9 minutos a 190 °C.',
      'Enrollá en tibio sobre un lienzo húmedo, dejá enfriar, rellená y volvé a enrollar.',
      'Cubrí con la ganache de chocolate y pasá un tenedor a lo largo para imitar las vetas de la corteza de un tronco.'
    ],
    bakerSecret: 'Un leve rocío de azúcar impalpable simula la nieve recién caída sobre el leño.'
  },
  {
    day: 12,
    sweetName: 'Pan Dulce de Miel, Higos y Nueces de Umbría (Panpepato)',
    regionOrTradition: 'Umbría e Italia Central',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '1 pan especiado mediano',
    imageUrl: '/assets/aistudio/puerta12_6cdeea6e.jpg',
    culturalStory:
      'En los valles de Umbría cercanos a Greccio, donde San Francisco armó el primer pesebre en 1223, las familias preparan este pan medieval de miel, nueces e higos.',
    ingredients: [
      '150 g de nueces, almendras y avellanas tostadas',
      '100 g de higos secos y pasas picadas',
      '120 g de miel tibia y 60 g de chocolate amargo rallado',
      '120 g de harina, canela y ralladura de naranja'
    ],
    steps: [
      'Mezclá todos los frutos secos con los higos, la ralladura de naranja, el chocolate y la canela.',
      'Incorporá la miel tibia y la harina hasta formar una hogaza compacta y redonda.',
      'Horneá a 175 °C durante 22 minutos y dejá enfriar antes de cortar en láminas finas.'
    ],
    bakerSecret: 'No lleva levadura ni manteca: la miel conserva su humedad durante semanas.'
  },
  {
    day: 13,
    sweetName: 'Bollitos Dorados de Azafrán de Santa Lucía (Lussekatter)',
    regionOrTradition: 'Suecia y Escandinavia',
    difficultyAndTime: 'Fácil · 40 min',
    yieldAmount: '12 bollos en forma de S',
    imageUrl: '/assets/aistudio/puerta13_ae84f413.jpg',
    culturalStory:
      'Se sirven al amanecer del 13 de diciembre en la procesión de Santa Lucía: su forma en espiral y su color dorado celebran el regreso de la luz.',
    ingredients: [
      '350 g de harina y 15 g de levadura fresca (o 5 g seca)',
      '150 ml de leche tibia con 1 cápsula de azafrán',
      '60 g de manteca blanda, 60 g de azúcar y 1 huevo',
      '24 pasas de uva para el centro de las espirales'
    ],
    steps: [
      'Disolvé el azafrán en la leche tibia y formá una masa tierna con la harina, levadura, azúcar, huevo y manteca.',
      'Dejá levar 30 minutos, formá cordones enrollados en forma de "S" y colocá una pasa en cada centro.',
      'Pintá con huevo batido y horneá a 200 °C durante 10 a 12 minutos.'
    ],
    bakerSecret: 'Si no tenés hebras de azafrán, una pizca mínima de cúrcuma con ralladura de naranja da un tono dorado hermoso.'
  },
  {
    day: 14,
    sweetName: 'Biscotti Toscano de Almendras y Anís (Cantuccini)',
    regionOrTradition: 'Toscana y Roma, Italia',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '24 biscotti crocantes',
    imageUrl: '/assets/aistudio/puerta14_474fddef.jpg',
    culturalStory:
      'Ideales para llenar las medias de la Befana o acompañar una taza de chocolate caliente en las tardes de invierno.',
    ingredients: [
      '250 g de harina y 1 cucharadita de polvo de hornear',
      '150 g de azúcar y 2 huevos',
      '120 g de almendras enteras con piel',
      'Ralladura de naranja y 1/2 cucharadita de semillas de anís o vainilla'
    ],
    steps: [
      'Uní los huevos con el azúcar, la ralladura, la harina y por último las almendras enteras.',
      'Formá dos cilindros alargados, horneá 20 minutos a 180 °C, retirá y cortá en rodajas diagonales.',
      'Tostá las rodajas 7 minutos más en el horno para su característica doble cocción.'
    ],
    bakerSecret: 'Cortar el cilindro en tibio con cuchillo serrucho mantiene las almendras perfectamente perfiladas.'
  },
  {
    day: 15,
    sweetName: 'Galletas Tradicionales de Jengibre y Miel',
    regionOrTradition: 'Inglaterra y Alemania',
    difficultyAndTime: 'Muy fácil · 30 min',
    yieldAmount: '20 figuras de jengibre',
    imageUrl: '/assets/aistudio/puerta15_a6d88c41.jpg',
    culturalStory:
      'El clásico aroma de las panaderías europeas de diciembre: galletas de miel y jengibre decoradas con trazos blancos de glasé real.',
    ingredients: [
      '300 g de harina y 1/2 cucharadita de bicarbonato',
      '100 g de manteca, 80 g de azúcar rubia y 80 g de miel',
      '1 huevo',
      '2 cucharaditas de jengibre en polvo y 1 de canela'
    ],
    steps: [
      'Batí la manteca con el azúcar rubia, la miel, el huevo y las especias, e integrá la harina.',
      'Estirá la masa, cortá figuras navideñas y horneá a 180 °C durante 10 a 12 minutos.',
      'Una vez frías, decorá los bordes con glasé blanco.'
    ],
    bakerSecret: 'Si las retirás del horno a los 10 minutos quedan tiernas; a los 12 minutos quedan crocantes.'
  },
  {
    day: 16,
    sweetName: 'Nueces Garrapiñadas al Cobre con Canela y Vainilla',
    regionOrTradition: 'Mercados de los Montes Metálicos (Gebrannte Mandeln)',
    difficultyAndTime: 'Muy fácil · 15 min',
    yieldAmount: '250 g de frutos garrapiñados',
    imageUrl: '/assets/aistudio/puerta16_57280d65.jpg',
    culturalStory:
      'Homenaje al Cascanueces de Sajonia: nueces y almendras tostadas al momento en paila con azúcar, agua y canela.',
    ingredients: [
      '200 g de nueces y almendras enteras',
      '150 g de azúcar',
      '80 ml de agua',
      '1 cucharadita de canela y 1 de esencia de vainilla'
    ],
    steps: [
      'Colocá en una sartén gruesa los frutos secos, el azúcar, el agua, la canela y la vainilla a fuego medio.',
      'Remové con cuchara de madera hasta que el agua se evapore y el azúcar se opacifique como arena blanca.',
      'Seguí removiendo 2 minutos más hasta que el azúcar vuelva a fundirse levemente y volcá sobre papel manteca separando las frutas.'
    ],
    bakerSecret: 'No dejes de mover con cuchara de madera en la etapa de arenado para que queden brillantes y crocantes.'
  },
  {
    day: 17,
    sweetName: 'Linzer Augen de Frambuesa de Salzburgo',
    regionOrTradition: 'Salzburgo y Alta Austria',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '16 medallones rellenos',
    imageUrl: '/assets/aistudio/puerta17_8f24f5eb.jpg',
    culturalStory:
      'En la región de Salzburgo, cuna de "Noche de Paz", nunca faltan estas galletas de avellana y canela rellenas de mermelada roja de frambuesa.',
    ingredients: [
      '200 g de harina y 100 g de avellanas o almendras molidas',
      '150 g de manteca fría, 80 g de azúcar impalpable y 1 yema',
      '1 cucharadita de canela y ralladura de limón',
      'Dulce de frambuesa o grosella para rellenar'
    ],
    steps: [
      'Formá una masa sableé con la harina, frutos secos, manteca, azúcar, yema y canela.',
      'Cortá discos pares (a la mitad haceles tres pequeños círculos en el centro) y horneá 10 minutos a 175 °C.',
      'Uní las tapas con mermelada tibia de frambuesa y espolvoreá con azúcar impalpable.'
    ],
    bakerSecret: 'Entibiar apenas la mermelada de frambuesa hace que las dos tapitas queden unidas como una joya.'
  },
  {
    day: 18,
    sweetName: 'Mince Pies Victorianos de Manzana, Pasas y Cítricos',
    regionOrTradition: 'Londres Victoriano de Charles Dickens',
    difficultyAndTime: 'Fácil · 35 min',
    yieldAmount: '12 tartaletas individuales',
    imageUrl: '/assets/aistudio/puerta18_7bc4b31b.jpg',
    culturalStory:
      'El pastelillo favorito del Londres de Charles Dickens en 1843, relleno de manzana rallada, pasas, especias y coronado con una estrella de masa.',
    ingredients: [
      'Masa quebrada dulce para 12 moldes de muffin',
      '2 manzanas ralladas y 150 g de pasas de uva y arándanos',
      '50 g de azúcar rubia y 30 g de manteca derretida',
      'Jugo y ralladura de 1 naranja, canela y nuez moscada'
    ],
    steps: [
      'Cociná 5 minutos la manzana rallada con las pasas, el azúcar rubia, la naranja y las especias.',
      'Forrá los moldecitos con discos de masa, rellená con la preparación de frutas y coroná cada uno con una estrella de masa.',
      'Horneá a 180 °C durante 18 minutos y espolvoreá con azúcar impalpable.'
    ],
    bakerSecret: 'En Inglaterra se dice que comer un Mince Pie en Navidad atrae felicidad para los doce meses del año.'
  },
  {
    day: 19,
    sweetName: 'Rosca Real de Frutas Confitadas y Azahar',
    regionOrTradition: 'Tradición de los Reyes Magos',
    difficultyAndTime: 'Fácil · 45 min',
    yieldAmount: '1 corona de 8 porciones',
    imageUrl: '/assets/aistudio/puerta19_327e6219.jpg',
    culturalStory:
      'Perfumada con agua de azahar y coronada con frutas abrillantadas que imitan las gemas de los cofres de Oriente.',
    ingredients: [
      '350 g de harina y 15 g de levadura fresca',
      '80 ml de leche tibia, 2 huevos y 70 g de azúcar',
      '70 g de manteca pomada y 1 cucharada de agua de azahar',
      'Frutas confitadas, almendras y azúcar granulada para decorar'
    ],
    steps: [
      'Integrá la harina, levadura, leche, huevos, azúcar, agua de azahar y manteca hasta lograr un bollo liso.',
      'Formá un anillo sobre placa enmantecada, dejá levar al doble y decorá con frutas y almendras.',
      'Horneá a 180 °C durante 22 minutos.'
    ],
    bakerSecret: 'Mezclá una cucharada de azúcar con unas gotas de agua de azahar para formar perlitas blancas sobre la corona.'
  },
  {
    day: 20,
    sweetName: 'Galletas Vitral de Cristal Iluminado',
    regionOrTradition: 'Inspiradas en los Vidrieros de Lauscha',
    difficultyAndTime: 'Muy fácil · 25 min',
    yieldAmount: '18 galletas translúcidas',
    imageUrl: '/assets/aistudio/puerta20_bc673252.jpg',
    culturalStory:
      'Al hornear un pequeño caramelo en el centro calado de la galleta, se forma un cristal translúcido rojo y ámbar que deja pasar la luz.',
    ingredients: [
      '250 g de harina, 125 g de manteca y 80 g de azúcar',
      '1 huevo y ralladura de limón',
      '12 caramelos duros frutales (rojos, naranjas y amarillos) triturados'
    ],
    steps: [
      'Estirá la masa de manteca, cortá medallones y calá el centro con un cortante más pequeño.',
      'Acomodá en placa sobre papel manteca y rellená el hueco central con media cucharadita de caramelo triturado.',
      'Horneá a 175 °C durante 11 minutos hasta que el caramelo se funda como un vitral.'
    ],
    bakerSecret: 'Esperá a que se enfríen por completo en la placa para que el centro de cristal quede firme y brillante.'
  },
  {
    day: 21,
    sweetName: 'Soles Dorados de Naranja y Miel del Solsticio',
    regionOrTradition: 'Celebración del Solsticio del 21 de Diciembre',
    difficultyAndTime: 'Muy fácil · 25 min',
    yieldAmount: '18 soles glaseados',
    imageUrl: '/assets/aistudio/puerta21_4c9f4be8.jpg',
    culturalStory:
      'En la noche más larga del invierno, estos discos dorados al jugo de naranja natural celebran el retorno del sol.',
    ingredients: [
      '220 g de harina y 1/2 cucharadita de polvo de hornear',
      '100 g de manteca, 70 g de azúcar y 1 cucharada de miel',
      '1 yema y ralladura de 2 naranjas',
      '100 g de azúcar impalpable y jugo de naranja para el glaseado solar'
    ],
    steps: [
      'Mezclá la manteca con el azúcar, la miel, la yema y la ralladura de naranja, e incorporá la harina.',
      'Cortá círculos festoneados y horneá a 175 °C durante 12 minutos.',
      'Cubrí con el glaseado de jugo de naranja recién exprimido.'
    ],
    bakerSecret: 'Decorá el borde con finas hebras de cáscara de naranja confitada.'
  },
  {
    day: 22,
    sweetName: 'Mostaccioli Romanos de Miel, Almendra y Chocolate',
    regionOrTradition: 'Roma, Italia',
    difficultyAndTime: 'Fácil · 30 min',
    yieldAmount: '18 rombos bañados',
    imageUrl: '/assets/aistudio/puerta22_3896991f.jpg',
    culturalStory:
      'Dulce navideño de raíz romana antigua cuyos ingredientes ya eran apreciados en la península itálica desde la antigüedad.',
    ingredients: [
      '200 g de harina y 100 g de almendras tostadas molidas',
      '100 g de azúcar, 2 cucharadas de miel y 1 cucharada de cacao',
      '1 cucharadita de canela, clavo y ralladura de naranja',
      '60 ml de jugo de naranja o café y 150 g de chocolate para bañar'
    ],
    steps: [
      'Uní los secos con la miel y el jugo de naranja hasta formar una masa suave.',
      'Cortá en forma de rombos, horneá a 180 °C solo 11 minutos y dejá enfriar.',
      'Bañá cada rombo en chocolate semiamargo fundido.'
    ],
    bakerSecret: 'No los cocines de más: el baño de chocolate mantiene su interior tierno y húmedo.'
  },
  {
    day: 23,
    sweetName: 'Pan de Especias de la Hospitalidad (Pain d’Épices)',
    regionOrTradition: 'Alsacia y Borgoña, Francia',
    difficultyAndTime: 'Muy fácil · 45 min',
    yieldAmount: '1 budín perfumado',
    imageUrl: '/assets/aistudio/puerta23_34182a50.jpg',
    culturalStory:
      'El pan de miel que se corta en rebanadas tibias para recibir al viajero en la víspera de la Nochebuena.',
    ingredients: [
      '250 g de harina y 1 cucharadita de bicarbonato',
      '200 g de miel de flores y 100 ml de leche tibia',
      '50 g de manteca derretida y 1 huevo',
      '2 cucharaditas de mezcla de especias (canela, anís, jengibre y nuez moscada)'
    ],
    steps: [
      'Disolvé la miel en la leche tibia con la manteca derretida y el huevo.',
      'Incorporá la harina, el bicarbonato y las especias hasta obtener una mezcla lisa.',
      'Horneá en budinera a 165 °C durante 38 minutos.'
    ],
    bakerSecret: 'Envuelto en papel manteca mejora su aroma día tras día.'
  },
  {
    day: 24,
    sweetName: 'Panettone Artesanal de la Vigilia de Nochebuena',
    regionOrTradition: 'Tradición Milanesa y Europea de Nochebuena',
    difficultyAndTime: 'Fácil · 50 min',
    yieldAmount: '1 pan dulce alto de Nochebuena',
    imageUrl: '/assets/aistudio/puerta24_b65b1810.jpg',
    culturalStory:
      'El gran pan dorado de la medianoche del 24 de diciembre, enriquecido con manteca, vainilla, pasas y cáscaras de naranja.',
    ingredients: [
      '400 g de harina de fuerza y 20 g de levadura fresca',
      '100 g de manteca pomada, 90 g de azúcar y 3 huevos',
      '100 ml de leche tibia, vainilla y ralladura de naranja y limón',
      '180 g de pasas de uva, naranjas confitadas y almendras'
    ],
    steps: [
      'Espumá la levadura con la leche tibia y amasá con la harina, huevos, azúcar, aromas y manteca pomada.',
      'Integrá las frutas, colocá en molde de papel alto y dejá levar en lugar cálido hasta que asome al borde.',
      'Horneá a 175 °C durante 35 a 40 minutos.'
    ],
    bakerSecret: 'Hacé una cruz suave en la cúpula con una nuez de manteca antes de llevarlo al horno.'
  },
  {
    day: 25,
    sweetName: 'Budín Real de Navidad con Frutas Secas y Glaseado Dorado',
    regionOrTradition: 'Mesa Mayor del 25 de Diciembre',
    difficultyAndTime: 'Fácil · 45 min',
    yieldAmount: '10 porciones festivas',
    imageUrl: '/assets/aistudio/puerta25_0ea76e9f.jpg',
    culturalStory:
      'Para celebrar la mañana del 25 de diciembre cuando todas las puertas de la aldea están abiertas y repican las campanas.',
    ingredients: [
      '200 g de manteca pomada y 180 g de azúcar rubia',
      '4 huevos y 250 g de harina con 1 cucharadita de polvo de hornear',
      '250 g de nueces, almendras, cerezas, pasas e higos macerados en jugo de naranja',
      'Glaseado blanco y frutos secos enteros para coronar'
    ],
    steps: [
      'Batí la manteca con el azúcar rubia hasta cremar, agregá los huevos de a uno y luego la harina tamizada.',
      'Incorporá las frutas escurridas y enharinadas y volcá en molde savarín o budinera.',
      'Horneá a 170 °C durante 40 minutos y decorá con glaseado y frutos secos.'
    ],
    bakerSecret: 'Pasar los frutos secos por una cucharada de harina evita que decanten al fondo durante el horneado.'
  }
];
