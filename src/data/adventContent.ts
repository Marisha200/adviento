export type InteractiveExperienceType =
  | 'advent_wreath_candles'
  | 'antique_letters_flipbook'
  | 'discover_coins'
  | 'nativity_explorer'
  | 'gingerbread_recipe_card'
  | 'silent_night_music_box'
  | 'victorian_cracker'
  | 'victorian_tree_decorator'
  | 'solstice_astronomy'
  | 'roman_coin_inspector'
  | 'european_traditions_map'
  | 'final_village_nativity_light'
  | 'contemplative_seal';

export type PageEditorialLayout =
  | 'illuminated_chronicle'
  | 'antiquarian_folio'
  | 'botanical_herbarium'
  | 'cartographer_ledger';

export interface HistoricalReferenceNote {
  category:
    | 'Hecho histórico'
    | 'Relato bíblico'
    | 'Tradición religiosa'
    | 'Leyenda y folclore'
    | 'Interpretación simbólica'
    | 'Fuente institucional';
  detail: string;
}

export interface WorldChristmasCapsule {
  region: string;
  traditionTitle: string;
  description: string;
  historicalContext: string;
}

export interface VillageBuildingLocation {
  buildingName: string;
  architecturalDetail: string;
  /** Coordinates (0-100) on the panoramic Victorian village canvas */
  x: number;
  y: number;
}

export interface InteractiveFolioPage {
  tab: string;
  heading: string;
  quoteOrSource?: string;
  body: string;
}

export interface AdventDayEntry {
  id: string;
  day: number;
  storyTitle: string;
  treasureName: string;
  treasureSubtitle: string;
  pageLayout: PageEditorialLayout;
  villageLocation: VillageBuildingLocation;
  winterbourneIntro: string;
  mainStory: string[];
  symbolMeaning: string;
  historicalCuriosity: string;
  worldChristmas?: WorldChristmasCapsule[];
  interactiveType: InteractiveExperienceType;
  interactiveFolios?: InteractiveFolioPage[];
  contemplativeInvitation: string;
  references: HistoricalReferenceNote[];
  illustrationUrl?: string;
}

export const ADVENT_DAYS: AdventDayEntry[] = [
  {
    id: 'dia-01',
    day: 1,
    storyTitle: 'El tiempo de la espera: el significado del Adviento',
    treasureName: 'Corona de Adviento',
    treasureSubtitle: 'Ramas de abeto perenne y cuatro velas para medir la penumbra',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Librería del señor Winterbourne',
      architecturalDetail: 'Escaparate principal iluminado con velas y volúmenes encuadernados en cuero',
      x: 13,
      y: 73
    },
    winterbourneIntro:
      '«Adelante, sacudí la nieve de tu abrigo y acercate al mostrador. Soy Arthur Winterbourne, librero de esta aldea desde hace más inviernos de los que mi memoria quisiera confesar. Sobre mi mesa de roble acabo de disponer una corona de ramas verdes con cuatro velas de cera. Antes de que suenen las campanas de la Nochebuena, toda historia verdadera comienza con el arte de saber esperar.»',
    mainStory: [
      'La palabra «Adviento» proviene del término latino adventus, que significa literalmente «venida» o «llegada». En el vocabulario del mundo antiguo, ese sustantivo se empleaba para anunciar la visita solemne de un huésped esperado después de una larga ausencia. A partir de los siglos IV y V, las comunidades cristianas de la Galia e Hispania —como consta en los cánones del Concilio de Zaragoza del año 380 y en los escritos de Gregorio de Tours— comenzaron a dedicar las semanas previas a la Navidad a un tiempo de preparación interior, hospitalidad y recogimiento.',
      'Sin embargo, el objeto que hoy asociamos de manera entrañable con esta espera —la corona de Adviento con sus cuatro velas— nació muchos siglos más tarde y surgió de un gesto profundamente compasivo. En diciembre de 1839, en Hamburgo, el pastor luterano y educador Johann Hinrich Wichern había fundado la Rauhes Haus, un hogar y escuela para niños huérfanos o que vivían en extrema pobreza en los barrios obreros de la ciudad.',
      'A medida que se acercaba diciembre, los chicos le preguntaban todos los días con impaciencia cuánto faltaba para la Navidad. Para ayudarlos a comprender el paso del tiempo sin ansiedad, Wichern tomó la rueda de madera de un viejo carruaje, la cubrió con ramas frescas de abeto y colocó sobre ella veinte pequeñas velas rojas para los días de semana y cuatro grandes velas blancas para los domingos. Cada atardecer se reunían a encender una nueva llama, cantar y compartir relatos.',
      'Con el correr de las décadas, aquella gran rueda de carruaje se simplificó hasta adoptar la forma de la corona doméstica de cuatro velas que se difundió primero por los hogares alemanes y luego por toda Europa y América. Su mensaje permaneció intacto: la luz no irrumpe de golpe ni enceguece; crece gradualmente en medio del invierno, una vela por semana, enseñándonos que la espera compartida ya es parte del regalo.'
    ],
    symbolMeaning:
      'La forma circular de la corona, sin principio ni fin, simboliza la continuidad de la vida y la eternidad. El follaje verde perenne recuerda la esperanza que persiste en el frío, mientras que las cuatro velas marcan el ascenso progresivo de la claridad frente a la oscuridad.',
    historicalCuriosity:
      'La corona original de Johann Hinrich Wichern de 1839 medía casi dos metros de diámetro y colgaba del techo del salón comedor de la Rauhes Haus en Hamburgo; recién hacia 1860 se incorporaron las ramas de pino trenzadas tal como las conocemos hoy.',
    worldChristmas: [
      {
        region: 'Alemania y Europa Central',
        traditionTitle: 'El Adventskranz familiar de los domingos',
        description:
          'En las familias de tradición centroeuropea, cada domingo de diciembre por la tarde se apagan las luces principales de la casa para encender la vela correspondiente de la corona mientras se comparte té, pan especiado y lecturas.',
        historicalContext:
          'Nacida en el ámbito protestante del norte de Alemania en 1839, la costumbre fue adoptada también por las comunidades católicas alemanas durante la década de 1920.'
      }
    ],
    interactiveType: 'advent_wreath_candles',
    contemplativeInvitation:
      'Encendé las cuatro velas de la corona interactiva y detente un instante a pensar qué pequeña esperanza te gustaría cuidar durante las cuatro semanas de este recorrido.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Creación de la primera corona de Adviento documentada por Johann Hinrich Wichern en la institución Rauhes Haus de Hamburgo en diciembre de 1839.'
      },
      {
        category: 'Tradición religiosa',
        detail:
          'Establecimiento litúrgico de los cuatro domingos de Adviento en la tradición occidental durante el pontificado de Gregorio Magno (siglo VI).'
      }
    ]
  },
  {
    id: 'dia-02',
    day: 2,
    storyTitle: 'El árbol que nunca muere: plantas perennes y simbolismo',
    treasureName: 'Rama de pino',
    treasureSubtitle: 'Agujas aromáticas de abeto y pino que conservan su verdor bajo la escarcha',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Linde del Bosque del Norte',
      architecturalDetail: 'Sendero de abetos nevados que custodia la entrada de la aldea',
      x: 8,
      y: 35
    },
    winterbourneIntro:
      '«Si abrís este viejo herbario que guardo junto a la chimenea, todavía vas a sentir el perfume resinoso del bosque. Cuando los robles y los hayas pierden hasta su última hoja en noviembre, el pino y el abeto permanecen verdes bajo la nieve. Los antiguos miraban estas ramas con un respeto casi reverencial.»',
    mainStory: [
      'Mucho antes de que los árboles decorados ocuparan el centro de los salones victorianos, los pueblos de Europa contemplaban el bosque invernal con una mezcla de asombro y temor. A medida que los días se acortaban en el hemisferio norte y los campos quedaban cubiertos de escarcha, la mayor parte de la vegetación parecía morir. Sin embargo, las coníferas —el abeto, el pino, el tejo— junto con el acebo y la hiedra, mantenían su follaje vivo y fragante.',
      'Para las culturas antiguas del Mediterráneo y del norte europeo, las ramas perennes eran una promesa tangible de que la vida no había desaparecido bajo el hielo, sino que aguardaba el regreso de la primavera. En el mundo romano, durante las festividades de diciembre y las calendas de enero, se adornaban los pórticos con guirnaldas de laurel y pino como deseo de salud y prosperidad. En las regiones germánicas y celtas, colocar ramas verdes en los dinteles de las casas de madera buscaba ofrecer refugio a la vida del bosque y recordar a la familia que el invierno tenía un límite.',
      'Con la cristianización de Europa durante la Edad Media, la Iglesia debatió inicialmente el uso de follaje invernal en los hogares —como lo muestra la cautela de Martín de Braga en el siglo VI—, pero pronto integró y resignificó profundamente aquel lenguaje botánico. El árbol siempre verde pasó a representar la vida imperecedera y la fidelidad divina, e incluso se lo asoció en los autos sacramentales medievales con el «Árbol del Paraíso» que se conmemoraba el 24 de diciembre.',
      'En la Inglaterra del siglo XIX, llevar ramas frescas de pino, romero y acebo al interior de las viviendas en la víspera de Navidad era todo un ritual comunitario. Su aroma limpio transformaba el aire cerrado de las habitaciones calentadas a carbón, trayendo al corazón del hogar la quietud silenciosa de los bosques.'
    ],
    symbolMeaning:
      'La rama de pino simboliza la resiliencia serena, la continuidad de la vida en tiempos de adversidad y la hospitalidad que abre la casa al aliento de la naturaleza.',
    historicalCuriosity:
      'En los dramas litúrgicos medievales llamados Paradiesbaum («Árbol del Paraíso»), representados el 24 de diciembre en plazas de Alemania, se utilizaba un abeto real decorado con manzanas rojas porque era el único árbol que conservaba follaje en pleno invierno.',
    worldChristmas: [
      {
        region: 'Islas Británicas',
        traditionTitle: 'Decking the Halls (El adorno con acebo, hiedra y pino)',
        description:
          'La tradición británica indicaba que las ramas verdes recién cortadas debían ingresar a la casa recién en Nochebuena y retirarse puntualmente en la Duodécima Noche (epifanía).',
        historicalContext:
          'Documentada en crónicas inglesas desde el siglo XV (como los registros de John Stow sobre Londres) y celebrada en villancicos tradicionales galeses e ingleses.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá el mapa de tradiciones botánicas y culturales de Europa y descubrí cómo cada región honró el verdor en mitad del invierno.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Registros municipales de Alsacia (Sélestat, 1521) que documentan el pago a guardabosques para custodiar el corte de ramas y pequeños abetos antes de Santo Tomás (21 de diciembre).'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'El verdor perenne como emblema de fortaleza interior y esperanza que no depende de las estaciones externas.'
      }
    ]
  },
  {
    id: 'dia-03',
    day: 3,
    storyTitle: 'Los primeros calendarios de Adviento en Alemania',
    treasureName: 'Calendario antiguo',
    treasureSubtitle: 'Litografía de cartón troquelado con veinticuatro pequeñas ventanas de papel',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Segundo piso de la Librería Antigua',
      architecturalDetail: 'Ventana emplomada donde se guardan las estampas y litografías de Múnich',
      x: 14,
      y: 52
    },
    winterbourneIntro:
      '«Mirá con cuidado esta lámina impresa que traje hace años desde una imprenta de Múnich. Hoy nos parece natural abrir veinticuatro pequeñas puertas de papel, pero esta costumbre comenzó con trazos de tiza en las puertas de madera y con el ingenio de una madre para su hijo curioso.»',
    mainStory: [
      'Durante el siglo XIX, en numerosos hogares de Alemania, la cuenta regresiva hacia la Nochebuena se realizaba con una sencillez encantadora. En muchas familias protestantes y católicas, los padres trazaban veinticuatro líneas de tiza blanca en la parte interior de la puerta de madera de la cocina y permitían que los niños borraran una raya cada mañana a partir del 1 de diciembre. En otras casas se colgaban veinticuatro pequeñas imágenes devocionales o se colocaba cada día una brizna de paja en el pesebre vacío para preparar el lecho del Niño.',
      'La transformación de aquellas costumbres domésticas en el calendario impreso de ventanas que hoy conocemos tiene nombre, apellido y fecha precisa. A fines del siglo XIX, en la región de Suabia, una mujer llamada Elise Langhans confeccionó para su pequeño hijo Gerhard un calendario casero pegando veinticuatro pequeños dulces sobre un cartón ilustrado.',
      'Aquel niño, Gerhard Lang (1881–1974), jamás olvidó la emoción de descubrir una sorpresa cada mañana de diciembre. Convertido ya en adulto y socio de la imprenta litográfica Reichhold & Lang en Múnich, decidió en 1908 imprimir el primer calendario de Adviento comercial de la historia, titulado Im Lande des Christkinds («En la tierra del Niño Jesús»). Constaba de dos hojas: una lámina con veinticuatro poemas y otra con veinticuatro pequeñas ilustraciones a color que debían recortarse y pegarse día por día.',
      'Poco después de la Primera Guerra Mundial, hacia 1920, el propio Gerhard Lang perfeccionó su invención incorporando las pequeñas puertas o ventanillas troqueladas que se abrían sobre una segunda lámina oculta. Así nació un nuevo género de arte gráfico europeo: fachadas de aldeas nevadas, talleres e iglesias cuyas ventanas escondían versos bíblicos y escenas luminosas detrás del cartón.'
    ],
    symbolMeaning:
      'El calendario de Adviento simboliza la pedagogía del asombro: aprender a habitar el tiempo día por día sin devorar el futuro de una sola vez.',
    historicalCuriosity:
      'Durante la Segunda Guerra Mundial, la escasez de papel y las restricciones impidieron la impresión de calendarios ilustrados en Alemania, pero en 1946 Richard Sellmer volvió a imprimir en Stuttgart el famoso modelo «Die kleine Stadt» (La pequeña ciudad), revitalizando la tradición en todo el mundo.',
    worldChristmas: [
      {
        region: 'Múnich y Stuttgart (Alemania)',
        traditionTitle: 'Las casas-calendario de fachadas iluminadas',
        description:
          'En numerosos pueblos de Baviera y Baden-Wurtemberg, los propios ayuntamientos o casas históricas convierten sus veinticuatro ventanas reales en un calendario de Adviento viviente, descubriendo un vitral o pintura nueva cada tarde.',
        historicalContext:
          'Costumbre inspirada directamente en las litografías arquitectónicas de Gerhard Lang (1908–1920) y Richard Sellmer (1946).'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Pergamino I · Las 24 líneas de tiza (Siglo XIX)',
        heading: 'La puerta de madera y las briznas de paja',
        quoteOrSource: 'Costumbre doméstica en Suabia y Baviera antes de 1900',
        body: 'Antes de que existieran las imprentas de calendarios, las familias alemanas trazaban veinticuatro líneas de tiza blanca en el marco interior de la puerta. Cada mañana de diciembre, el hijo menor borraba una marca con la mano o depositaba una pequeña brizna de paja en el pesebre vacío para preparar la cuna de la Nochebuena.'
      },
      {
        tab: 'Pergamino II · El cartón de Elise Langhans (c. 1890)',
        heading: 'Veinticuatro Wibele para el pequeño Gerhard',
        quoteOrSource: 'Archivo familiar de Gerhard Lang (Maulbronn, Württemberg)',
        body: 'Para suavizar la impaciencia de su hijo Gerhard, Elise Langhans cosió sobre un cartón veinticuatro pequeños bizcochos dulces de Suabia llamados Wibele. Aquel gesto maternal sembró la idea que Gerhard llevaría años más tarde a su taller litográfico de Múnich.'
      },
      {
        tab: 'Pergamino III · Im Lande des Christkinds (1908–1920)',
        heading: 'De las estampas recortables a las ventanas troqueladas',
        quoteOrSource: 'Imprenta Reichhold & Lang (Múnich, 1908) · Museo Nacional Germánico',
        body: 'El primer calendario impreso de 1908 no tenía todavía puertas que se abrieran, sino veinticuatro figuras a color para recortar y pegar sobre poemas diarios. Recién hacia 1920 Gerhard Lang troqueló las primeras ventanillas abatibles que dejaban pasar la luz cuando se colgaban frente al vidrio de una ventana.'
      }
    ],
    contemplativeInvitation:
      'Desplegá y leé los tres pergaminos del álbum litográfico del señor Winterbourne para examinar cómo evolucionaron los primeros calendarios desde las marcas de tiza hasta las ventanas troqueladas.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Publicación en 1908 en Múnich del calendario impreso Im Lande des Christkinds por Gerhard Lang en la imprenta Reichhold & Lang (colección del Museo Nacional Germánico de Núremberg).'
      }
    ]
  },
  {
    id: 'dia-04',
    day: 4,
    storyTitle: 'El mensajero de lo invisible: la Anunciación',
    treasureName: 'Pluma blanca',
    treasureSubtitle: 'Símbolo clásico de la noticia silenciosa y del diálogo entre el cielo y la tierra',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Capilla de Piedra del Valle',
      architecturalDetail: 'Vitral lateral que recibe la primera luz de la mañana',
      x: 59,
      y: 53
    },
    winterbourneIntro:
      '«Sobre el atril de la capilla encontré esta mañana una pluma blanca inmaculada. En la pintura europea, desde los frescos de Fra Angelico en Florencia hasta los grabados prerrafaelitas de nuestro propio siglo, los artistas siempre se preguntaron cómo representar el instante en que un mensaje extraordinario entra en una habitación humilde.»',
    mainStory: [
      'En la arquitectura narrativa de los Evangelios, la historia de la Navidad no comienza con multitudes ni en los palacios de Roma, sino en el silencio de una casa sencilla de Nazaret, en la región de Galilea. Según el relato del Evangelio de Lucas (1, 26–38), el ángel Gabriel es enviado a una joven llamada María, desposada con José, para anunciarle que concebirá y dará a luz a un hijo a quien llamará Jesús.',
      'La palabra griega ángelos (ἄγγελος) significa, en su sentido más directo, «mensajero». A lo largo de los siglos, teólogos, poetas y pintores observaron que aquel encuentro decisivo —conocido como la Anunciación— transcurre en un clima de asombrosa delicadeza. El saludo inicial del mensajero («No temas, María») reconoce la turbación humana frente a lo desconocido, y toda la escena gira en torno a la libertad de una respuesta personal: el consentimiento confiado de María («Hágase en mí según tu palabra»).',
      'En la historia del arte occidental, representar la Anunciación se convirtió en uno de los mayores desafíos estéticos y espirituales. Cuando Fra Angelico pintó hacia 1440 el fresco del convento de San Marcos en Florencia, despojó la escena de todo lujo superfluo: colocó a María y al ángel bajo un pórtico sereno de columnas blancas, donde la luz misma parece ser la verdadera protagonista. Las alas del mensajero recordaban que ciertas verdades no llegan por la fuerza, sino con la levedad de una pluma que desciende en la quietud.',
      'Situada en los primeros días del Adviento, la memoria de la Anunciación invita a reflexionar sobre la capacidad de escucha. En un mundo ruidoso, los grandes comienzos suelen anunciarse en voz baja, pidiendo primero hospitalidad en el corazón.'
    ],
    symbolMeaning:
      'La pluma blanca simboliza el mensaje que llega sin violencia, la atención interior dispuesta a escuchar y la paz que disipa el temor.',
    historicalCuriosity:
      'En numerosos lugares de Europa durante la Edad Media, el año civil comenzaba el 25 de marzo —exactamente nueve meses antes del 25 de diciembre—, fiesta de la Anunciación; este sistema cronológico, llamado «Estilo de la Encarnación», se utilizó en Florencia y en Inglaterra hasta mediados del siglo XVIII.',
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Pergamino I · El texto de Lucas (1, 26–38)',
        heading: 'El diálogo en el silencio de Nazaret',
        quoteOrSource: 'Evangelio según San Lucas, capítulo 1, versículos 28–38',
        body: '«Entrando el ángel a donde ella estaba, dijo: "Alégrate, llena de gracia, el Señor está contigo". Ella se turbó al oír estas palabras y se preguntaba qué significaría aquel saludo. El ángel le dijo: "No temas, María... concebirás en tu seno y darás a luz un hijo, y le pondrás por nombre Jesús". Dijo entonces María: "He aquí la esclava del Señor; hágase en mí según tu palabra".»'
      },
      {
        tab: 'Pergamino II · El fresco de Fra Angelico (c. 1440)',
        heading: 'La arquitectura de la luz en San Marcos de Florencia',
        quoteOrSource: 'Convento de San Marcos, Florencia (Pasillo superior norte)',
        body: 'Al pintar la Anunciación en lo alto de la escalera del convento, Fra Angelico evitó los brocados ostentosos y situó el encuentro bajo una logia renacentista bañada por una claridad suave. Una pequeña ventana abierta en el muro del fondo recuerda que la noticia interior abre un horizonte nuevo en medio de la vida cotidiana.'
      },
      {
        tab: 'Pergamino III · El Año de la Encarnación (25 de marzo)',
        heading: 'Los nueve meses que conducen a diciembre',
        quoteOrSource: 'Cómputo cronológico medieval (Stile dell’Incarnazione)',
        body: 'Durante siglos, ciudades como Florencia, Pisa y toda Inglaterra iniciaban su calendario anual el 25 de marzo (Lady Day), fiesta de la Anunciación. Aquella fecha, situada exactamente nueve meses antes de la Navidad, unía el anuncio silencioso de la primavera boreal con el nacimiento en pleno invierno.'
      }
    ],
    contemplativeInvitation:
      'Desplegá el pergamino iluminado de la capilla y cambiá entre sus tres folios para leer el pasaje bíblico de Lucas, la lectura iconográfica de Fra Angelico y la historia del calendario del 25 de marzo.',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Evangelio según San Lucas, capítulo 1, versículos 26 al 38.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Museo Nazionale di San Marco (Florencia): análisis iconográfico de la Anunciación de Fra Angelico (c. 1440).'
      }
    ]
  },
  {
    id: 'dia-05',
    day: 5,
    storyTitle: 'Los zapatos junto a la puerta: Sinterklaas',
    treasureName: 'Zapato en miniatura',
    treasureSubtitle: 'Pequeño zueco tallado en madera de álamo con heno y dulces especiados',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Posada del Viajero',
      architecturalDetail: 'Umbral de madera junto al farol de gas donde descansan las botas de los huéspedes',
      x: 37,
      y: 71
    },
    winterbourneIntro:
      '«Anoche, al pasar frente a la Posada del Viajero, vi que los hijos del posadero habían dejado sus pequeños zuecos de madera perfectamente lustrados junto a la chimenea, rellenos con un puñado de heno y una zanahoria. Es la víspera del 6 de diciembre, y en las costas del Mar del Norte esta noche nadie duerme sin mirar hacia los tejados.»',
    mainStory: [
      'Cada año, en la noche del 5 de diciembre —conocida en los Países Bajos como Sinterklaasavond o Pakjesavond («la noche de los paquetes»)—, millones de hogares celebran una de las tradiciones familiares más antiguas y vivas de Europa: la visita de Sinterklaas, figura nacida de la memoria medieval de San Nicolás de Mira.',
      'La costumbre de colocar un zapato junto a la chimenea o la puerta de entrada está documentada en los Países Bajos y Flandes desde al menos el siglo XV. Los archivos históricos de la iglesia de San Nicolás en Utrecht mencionan ya en 1427 que el 5 de diciembre se colocaban zapatos en el templo para que los vecinos más pudientes depositaran monedas que luego se repartían entre las familias pobres el día 6, festividad del santo.',
      'Dentro del ámbito doméstico, la tradición adquirió con los siglos un encanto poético singular. Antes de irse a dormir, los niños colocan su zapato (het schoentje zetten) junto al hogar y dejan dentro una zanahoria, un terrón de azúcar o un poco de heno para el caballo blanco de Sinterklaas, mientras entonan antiguas canciones tradicionales. A la mañana siguiente, el heno ha desaparecido y en su lugar aparecen monedas de chocolate, mandarinas, letras de mazapán con la inicial de cada integrante de la familia y galletas especiadas llamadas pepernoten o speculaas.',
      'Cuando en el siglo XVII los colonos neerlandeses fundaron Nueva Ámsterdam —la actual Nueva York— en América del Norte, llevaron consigo las historias y canciones de Sinterklaas. Con el paso de dos siglos y la influencia de escritores neoyorquinos como Washington Irving y Clement Clarke Moore en el siglo XIX, aquel nombre neerlandés se transformaría fonéticamente en «Santa Claus».'
    ],
    symbolMeaning:
      'El zapato junto al umbral o la chimenea simboliza la confianza, la reciprocidad (dejar alimento para el caballo del viajero antes de recibir) y la generosidad que entra discretamente en el hogar.',
    historicalCuriosity:
      'Una pintura al óleo de Jan Steen de circa 1665, conservada en el Rijksmuseum de Ámsterdam y titulada «La fiesta de San Nicolás», muestra ya exactamente la misma escena familiar: niños encontrando dulces y panes especiados dentro de sus zapatos en la mañana de diciembre.',
    worldChristmas: [
      {
        region: 'Países Bajos y Bélgica',
        traditionTitle: 'Pakjesavond y los poemas humorísticos de Sinterklaas',
        description:
          'Entre los adultos de los Países Bajos es tradición intercambiar el 5 de diciembre pequeños regalos envueltos en construcciones artesanales ingeniosas (surprises), acompañados siempre por un poema rimado firmado por Sinterklaas que comenta con afecto y buen humor algún episodio vivido por el destinatario durante el año.',
        historicalContext:
          'Tradición consolidada en la burguesía neerlandesa entre los siglos XVII y XIX para enfatizar el ingenio y la dedicación personal por encima del valor monetario del obsequio.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Recorré en el mapa histórico el viaje de Sinterklaas desde los puertos de los Países Bajos hasta su transformación cultural en los siglos XVII y XIX.',
    references: [
      {
        category: 'Fuente institucional',
        detail:
          'Rijksmuseum (Ámsterdam): pintura Het Sint-Nicolaasfeest de Jan Steen (c. 1665–1668, SK-A-385).'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Registros parroquiales de Utrecht (1427) sobre la colecta caritativa en zapatos en la víspera de San Nicolás.'
      }
    ]
  },
  {
    id: 'dia-06',
    day: 6,
    storyTitle: 'El verdadero San Nicolás',
    treasureName: 'Tres monedas de oro',
    treasureSubtitle: 'Tres piezas acuñadas en oro antiguo dentro de una bolsa de lino',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Relojería y Casa de Monedas',
      architecturalDetail: 'Vitrina iluminada bajo el reloj astronómico de bronce',
      x: 28,
      y: 71
    },
    winterbourneIntro:
      '«Hoy es 6 de diciembre. Detrás de los abrigos rojos modernos y los trineos de fantasía existió un hombre real de carne y hueso que caminó por las costas de Asia Menor hace mil setecientos años. Tocá estas tres monedas de oro sobre el paño: guardan el secreto de cómo nació el regalo navideño anónimo.»',
    mainStory: [
      'Para comprender quién fue el verdadero San Nicolás debemos viajar al siglo IV, a la provincia marítima de Licia, en la costa meridional de la actual Turquía. Nicolás nació alrededor del año 270 en el puerto de Patara y fue elegido más tarde obispo de la ciudad de Mira (hoy Demre). Vivió durante una época turbulenta: atravesó las últimas persecuciones imperiales contra los cristianos bajo Diocleciano y fue contemporáneo del emperador Constantino y del primer Concilio de Nicea (325).',
      'Desde los primeros siglos posteriores a su muerte —ocurrida un 6 de diciembre hacia el año 343—, su figura quedó indisolublemente ligada a un rasgo distintivo: la caridad ejercida en absoluto secreto, de modo que quien recibía la ayuda no se sintiera humillado ni endeudado con su benefactor.',
      'El relato más célebre sobre su vida, recogido por cronistas bizantinos como Miguel el Archimandrita en el siglo IX y difundido en toda Europa por la Leyenda Áurea de Santiago de la Vorágine en el siglo XIII, narra la historia de un vecino de Patara que había perdido toda su fortuna. Desesperado porque no tenía medios para dotar a sus tres hijas ni asegurarles un porvenir digno, el padre temía por el destino de las jóvenes.',
      'Enterado de aquella angustia, Nicolás esperó a que cayera la noche cerrada, se acercó en silencio hasta la ventana de la casa y arrojó hacia el interior una pequeña bolsa con monedas de oro —herencia de sus propios padres— para la dote de la hija mayor. Repitió el mismo gesto anónimo en una segunda y una tercera noche para las otras dos hermanas. En la tercera ocasión, el padre logró alcanzarlo para agradecerle de rodillas, pero Nicolás le pidió con firmeza que no revelara a nadie el origen de aquel auxilio mientras él viviera.'
    ],
    symbolMeaning:
      'Las tres monedas o esferas de oro (emblema clásico de San Nicolás en la heráldica y la pintura europea) simbolizan la generosidad silenciosa que protege la dignidad del otro sin buscar aplauso.',
    historicalCuriosity:
      'En el año 1087, marineros italianos trasladaron gran parte de los restos del obispo desde Mira hasta la ciudad de Bari, en el sur de Italia, donde se construyó la gran Basílica de San Nicolás, convirtiéndolo en uno de los santos más venerados tanto en el Oriente ortodoxo como en el Occidente latino.',
    interactiveType: 'discover_coins',
    contemplativeInvitation:
      'Descubrí las tres monedas de oro ocultas en la vitrina de la relojería para revelar las tres enseñanzas históricas de Nicolás de Mira.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Episcopado histórico de Nicolás de Mira en la provincia romana de Licia (primera mitad del siglo IV; fallecimiento conmemorado el 6 de diciembre c. 343).'
      },
      {
        category: 'Tradición religiosa',
        detail:
          'Vita per Michaelem (siglo IX) y Legenda Aurea de Jacobo de la Vorágine (c. 1260), fuentes documentales del relato de las tres bolsas de oro.'
      }
    ]
  },
  {
    id: 'dia-07',
    day: 7,
    storyTitle: 'El misterio del muérdago',
    treasureName: 'Rama de muérdago',
    treasureSubtitle: 'Hojas verdes lanceoladas y bayas blancas translúcidas como perlas de invierno',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Tienda de Antigüedades y Herbario',
      architecturalDetail: 'Arco de madera tallada en el callejón empedrado central',
      x: 42,
      y: 56
    },
    winterbourneIntro:
      '«Levantá la vista hacia el dintel de esta puerta. Ahí cuelga un ramillete de Viscum album, el muérdago europeo de bayas blancas como pequeñas perlas de escarcha. Pocas plantas en la historia del continente despertaron tanta fascinación entre naturalistas, poetas y familias victorianas.»',
    mainStory: [
      'El muérdago (Viscum album) posee una biología singular que desconcertó a los observadores de la Antigüedad: es una planta hemiparásita que no hunde sus raíces en la tierra, sino que crece suspendida en lo alto de las ramas de robles, manzanos y álamos, alimentándose de su savia mientras realiza su propia fotosíntesis. Cuando en diciembre los árboles caducos quedan completamente desnudos, el muérdago resplandece en las copas como una esfera verde coronada de bayas blancas.',
      'El historiador y naturalista romano Plinio el Viejo, en el libro XVI de su Historia Natural (siglo I d. C.), dejó el testimonio escrito más antiguo sobre la veneración que los druidas de la Galia profesaban hacia el muérdago que crecía sobre el roble. Según Plinio, lo llamaban en su lengua «el que todo lo sana» y lo recolectaban con una hoz de oro en el sexto día de la luna, viéndolo como un don caído del cielo.',
      'También en la mitología escandinava, recopilada en el siglo XIII en la Edda prosaica de Snorri Sturluson, el muérdago ocupa un lugar dramático en el relato del dios luminoso Balder y la promesa de paz de su madre Frigg, según una de las versiones tardías del folclore nórdico que asoció la planta con el compromiso de que nunca más sería utilizada para causar daño.',
      'Sin embargo, la costumbre doméstica de colgar una rama de muérdago en el techo durante la Navidad y saludarse con un beso de paz y reconciliación debajo de ella se documenta con claridad recién en la Inglaterra del siglo XVIII y alcanzó su apogeo en la época victoriana. Washington Irving, en su obra The Sketch Book (1819–1820), y Charles Dickens en Los papeles póstumos del Club Pickwick (1836) describieron con humor y ternura el ritual: por cada saludo bajo la rama se retiraba una baya blanca; cuando ya no quedaban bayas, la rama conservaba su lugar como emblema de tregua y concordia familiar.'
    ],
    symbolMeaning:
      'El muérdago suspendido en el umbral simboliza la tregua, el encuentro pacífico y la reconciliación que deja afuera las disputas antes de entrar al hogar.',
    historicalCuriosity:
      'El nombre inglés del muérdago, mistletoe, proviene del anglosajón mistel (muérdago) y tan (ramita), porque los antiguos campesinos habían observado con exactitud que sus semillas germinaban sobre las ramas tras ser transportadas por las aves, especialmente por el zorzal charlo (Turdus viscivorus).',
    worldChristmas: [
      {
        region: 'Inglaterra Victoriana',
        traditionTitle: 'El Kissing Bough (El ramo de bienvenida inglés)',
        description:
          'Antes de que el árbol de Navidad alemán se popularizara en toda Gran Bretaña en la década de 1840, el adorno central de las casas inglesas era el Kissing Bough: una esfera trenzada con aros de sauce, ramas de pino, manzanas, velas y un ramillete de muérdago colgando en su base.',
        historicalContext:
          'Tradición ampliamente difundida en Inglaterra durante los períodos georgiano y temprano victoriano (siglos XVIII y XIX).'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Pergamino I · Plinio el Viejo (Siglo I d. C.)',
        heading: 'El Viscum album sobre el roble sagrado',
        quoteOrSource: 'Naturalis Historia, Libro XVI, capítulo 95',
        body: '«No debemos olvidar la admiración que los galos sienten por el muérdago. Los druidas no consideran nada más sagrado que el muérdago y el árbol sobre el que crece, siempre que sea un roble... Lo llaman en su lengua con un nombre que significa "el que todo lo cura".»'
      },
      {
        tab: 'Pergamino II · Washington Irving (1820)',
        heading: 'El ritual de las bayas blancas en la casa inglesa',
        quoteOrSource: 'The Sketch Book of Geoffrey Crayon, Gent. ("Christmas Eve")',
        body: '«El muérdago sigue colgado en las granjas y cocinas antiguas, donde cada joven tiene el privilegio de saludar con un beso de paz bajo sus ramas, arrancando cada vez una baya blanca, hasta que cuando se terminan las bayas cesa el encantamiento de la rama.»'
      },
      {
        tab: 'Pergamino III · Charles Dickens (1836)',
        heading: 'La reconciliación bajo la rama en Dingley Dell',
        quoteOrSource: 'The Pickwick Papers, Capítulo XXVIII ("A Good-Humoured Christmas Chapter")',
        body: 'En su primera gran novela, Dickens retrató al bondadoso señor Pickwick siendo recibido con alegría bajo la rama de muérdago colgada en el salón de Manor Farm, consagrando la planta en el imaginario victoriano como emblema de hospitalidad y concordia.'
      }
    ],
    contemplativeInvitation:
      'Desplegá los tres pergaminos botánicos y literarios del herbario de Winterbourne para leer los fragmentos históricos de Plinio el Viejo, Washington Irving y Charles Dickens.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Plinio el Viejo, Naturalis Historia (Libro XVI, 95), siglo I d. C., sobre el ritual celta de recolección del muérdago.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Royal Botanic Gardens, Kew (Londres): archivo histórico y etnobotánico del Viscum album en las tradiciones invernales británicas.'
      }
    ]
  },
  {
    id: 'dia-08',
    day: 8,
    storyTitle: 'María y la Inmaculada Concepción',
    treasureName: 'Lirio blanco',
    treasureSubtitle: 'Flor de azucena o lirio blanco, emblema tradicional en la iconografía mariana',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Iglesia Parroquial de la Aldea',
      architecturalDetail: 'Rosetón y portal gótico iluminado en el centro de la plaza',
      x: 61,
      y: 35
    },
    winterbourneIntro:
      '«Hoy, 8 de diciembre, las campanas de nuestra iglesia suenan desde temprano y en muchísimos hogares —particularmente en España, Italia y América Latina— es el día elegido para armar el árbol y el pesebre. Junto al altar florece un lirio blanco; permitime contarte la historia y el significado exacto de esta celebración, que a menudo suele confundirse.»',
    mainStory: [
      'El 8 de diciembre ocupa un lugar muy especial en el calendario cultural y religioso de numerosos países de tradición católica, entre ellos la Argentina, donde marca tradicionalmente el día en que las familias reúnen las cajas de adornos para armar el árbol de Navidad y disponer las figuras del pesebre.',
      'Desde el punto de vista histórico y teológico, es fundamental realizar una distinción precisa que con frecuencia se presta a confusión en el lenguaje popular: la festividad de la Inmaculada Concepción no se refiere a la concepción virginal de Jesús en Nazaret (que se conmemora el 25 de marzo en la fiesta de la Anunciación), sino al nacimiento e inicio de la vida de la propia María, madre de Jesús.',
      'Según la doctrina católica —cuyas raíces litúrgicas se remontan en Oriente al siglo VII con la fiesta de la Concepción de Santa Ana y que se difundió en Europa occidental entre los siglos IX y XV, siendo definida formalmente por Pío IX en 1854 en la bula Ineffabilis Deus—, María fue preservada de toda mancha de pecado original desde el primer instante de su concepción por sus padres, Joaquín y Ana, en atención a su futura misión como madre del Redentor.',
      'En la historia de la pintura europea, especialmente durante el Siglo de Oro español con artistas como Bartolomé Esteban Murillo, Francisco de Zurbarán y Diego Velázquez, esta celebración dio origen a una iconografía luminosa y serena: María joven vestida de blanco y manto azul celeste, rodeada de luz dorada, estrellas y azucenas o lirios blancos (Lilium candidum), flor que desde la Edad Media simbolizaba la transparencia del alma y la disposición interior.'
    ],
    symbolMeaning:
      'El lirio o azucena blanca simboliza la limpidez de intención, la integridad del corazón y la preparación luminosa del hogar para recibir la Navidad.',
    historicalCuriosity:
      'El color azul de los mantos marianos en las pinturas del Renacimiento y del Barroco se obtenía moliendo lapislázuli traído desde las montañas de Afganistán (azul ultramar), un pigmento más costoso que el propio oro que los pintores reservaban como signo de máximo honor.',
    worldChristmas: [
      {
        region: 'Argentina, Italia y España',
        traditionTitle: 'El 8 de diciembre como inicio del armado navideño en el hogar',
        description:
          'En la Argentina y gran parte del mundo hispanohablante e italiano, el 8 de diciembre es el día tradicional en que las familias arman juntas el árbol de Navidad y el pesebre doméstico, iniciando formalmente el clima festivo en las casas.',
        historicalContext:
          'Costumbre familiar consolidada entre fines del siglo XIX y mediados del siglo XX al coincidir el feriado litúrgico de la Inmaculada Concepción con el inicio de las semanas centrales del Adviento.'
      }
    ],
    interactiveType: 'contemplative_seal',
    contemplativeInvitation:
      'Estampá el sello de lacre dorado sobre esta página del manuscrito para conservar el lirio blanco en tu Armario de Navidad y reflexionar sobre qué rincón de tu casa o de tu día querés preparar con serenidad.',
    references: [
      {
        category: 'Tradición religiosa',
        detail:
          'Distinción teológica e histórica entre la Inmaculada Concepción de María (8 de diciembre, bula Ineffabilis Deus de 1854) y la Anunciación o concepción virginal de Jesús (25 de marzo, Lucas 1, 26–38).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Museo Nacional del Prado (Madrid): colección iconográfica de Las Inmaculadas de Bartolomé Esteban Murillo (siglo XVII).'
      }
    ]
  },
  {
    id: 'dia-09',
    day: 9,
    storyTitle: 'La estrella que guio a los Magos',
    treasureName: 'Estrella dorada',
    treasureSubtitle: 'Rosa estelar de ocho puntas forjada en latón dorado por los astrónomos de la aldea',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Observatorio Astronómico de la Torre',
      architecturalDetail: 'Cúpula de cobre y piedra donde el telescopio apunta al cielo invernal',
      x: 77,
      y: 23
    },
    winterbourneIntro:
      '«Subamos por la escalera de caracol hasta la torre del observatorio. El viejo astrónomo de nuestra aldea tiene abiertos sus mapas celestes sobre la mesa. Desde hace dos mil años, tanto los creyentes como los científicos se han detenido a contemplar el misterio de la Estrella de Belén.»',
    mainStory: [
      'Pocas imágenes navideñas poseen una fuerza poética tan universal como la de unos viajeros sabios que atraviesan el desierto nocturno guiados por un astro en el cielo. El relato procede exclusivamente del Evangelio según San Mateo (2, 1–12), donde se cuenta que unos magos (mágoi en griego, término que designaba a los eruditos, sacerdotes y astrónomos de tradición persa o babilónica) llegaron desde Oriente a Jerusalén preguntando por el rey recién nacido, pues habían «visto levantarse su estrella».',
      'A lo largo de la historia, la Estrella de Belén ha sido estudiada desde dos perspectivas complementarias: su profundo sentido teológico y simbólico dentro del texto bíblico, y las hipótesis astronómicas formuladas por observadores del cielo para identificar posibles fenómenos celestes ocurridos hacia el final del reinado de Herodes el Grande (entre los años 7 y 4 a. C.).',
      'En el ámbito del arte y la astronomía, dos grandes hitos marcaron esta búsqueda. El primero ocurrió hacia el año 1305, cuando el pintor italiano Giotto di Bondone, al pintar la Adoración de los Magos en la Capilla de los Scrovegni en Padua, representó la estrella de Belén con una brillante cola dorada, inspirado con gran probabilidad por el paso del cometa Halley que él mismo había observado a simple vista en 1301.',
      'El segundo gran hito tuvo lugar en diciembre de 1603, cuando el célebre astrónomo alemán Johannes Kepler observó desde Praga una extraordinaria conjunción planetaria entre Júpiter y Saturno en la constelación de Piscis. Al calcular las órbitas hacia el pasado, Kepler descubrió que en el año 7 a. C. se había producido una triple conjunción rarísima de Júpiter y Saturno. Ya se trate de un fenómeno astronómico real, de una supernova registrada por cronistas orientales en el año 5 a. C. o de un signo teológico de luz universal, la estrella recuerda a toda la humanidad la vocación de levantar la mirada y ponerse en camino.'
    ],
    symbolMeaning:
      'La estrella dorada simboliza la orientación interior, el diálogo entre la fe y el conocimiento, y la luz que guía a quienes se animan a buscar más allá de sus fronteras conocidas.',
    historicalCuriosity:
      'En recuerdo de aquella observación histórica de Giotto en la Capilla de los Scrovegni (1305), la Agencia Espacial Europea bautizó con el nombre de «Misión Giotto» a la sonda espacial que en 1986 fotografió por primera vez de cerca el núcleo del cometa Halley.',
    interactiveType: 'solstice_astronomy',
    contemplativeInvitation:
      'Utilizá el astrolabio del observatorio para explorar las hipótesis históricas de Giotto (1301) y Johannes Kepler (1603) sobre el cielo de Belén.',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Evangelio según San Mateo, capítulo 2, versículos 1 al 12.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Johannes Kepler, De Stella Nova in Pede Serpentarii (Praga, 1606), cálculo histórico de la triple conjunción de Júpiter y Saturno del año 7 a. C.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Cappella degli Scrovegni (Padua) y Agencia Espacial Europea (ESA): documentación sobre el fresco de la Adoración de los Magos de Giotto (c. 1305).'
      }
    ]
  },
  {
    id: 'dia-10',
    day: 10,
    storyTitle: 'Los mercados navideños europeos',
    treasureName: 'Casita de madera',
    treasureSubtitle: 'Miniatura artesanal de un puesto de madera con tejado nevado y farolillo cálido',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Plaza del Mercado Navideño',
      architecturalDetail: 'Puestos de madera iluminados junto al gran abeto central de la plaza',
      x: 67,
      y: 73
    },
    winterbourneIntro:
      '«Escuchá el murmullo que llega desde la plaza empedrada. Los carpinteros han levantado las casitas de madera alrededor del abeto y el aire huele a almendras tostadas, canela y madera recién tallada. Estos mercados de invierno tienen más de seiscientos años de historia.»',
    mainStory: [
      'Cuando cae la tarde en las plazas históricas de Europa central, las pequeñas casitas de madera con techos a dos aguas e iluminación cálida transforman el frío de diciembre en un espacio de encuentro comunitario. Los mercados navideños —conocidos en alemán como Christkindlmärkte o Weihnachtsmärkte— no nacieron como una atracción turística moderna, sino como ferias medievales indispensables para que los habitantes de las ciudades amuralladas pudieran abastecerse antes de las grandes nevadas.',
      'El antecedente documentado más antiguo se remonta al año 1296 en Viena, cuando el duque Alberto I de Habsburgo concedió a los comerciantes y artesanos locales el privilegio de organizar un «Mercado de Diciembre» (Dezembermarkt) de catorce días. Poco más de un siglo después, en 1434, el elector Federico II de Sajonia autorizó en la ciudad de Dresde un mercado de un solo día en la víspera de Navidad para la venta de carne y panes festivos: el célebre Striezelmarkt, que toma su nombre del Striezel o Stollen, el pan dulce navideño relleno de frutas secas y mazapán.',
      'A lo largo de los siglos XVI y XVII, mercados como el Christkindlesmarkt de Núremberg (documentado con certeza hacia 1628) y el Christkindelsmärik de Estrasburgo (1570) dejaron de ser únicamente puestos de alimentos para convertirse en escaparates del trabajo artesanal de las familias montañesas.',
      'Durante los largos meses de otoño, los habitantes de regiones boscosas como los Montes Metálicos (Erzgebirge) tallaban a mano figuras de madera para el pesebre, candelabros, juguetes articulados y pirámides giratorias impulsadas por el calor de las velas, que luego llevaban a vender a las plazas iluminadas en diciembre. Así, el mercado navideño unió el oficio paciente de las manos con la alegría de reunirse en la plaza pública.'
    ],
    symbolMeaning:
      'La casita de madera del mercado simboliza la calidez de la comunidad en medio del invierno, la valoración del oficio artesanal y la alegría del encuentro en la plaza.',
    historicalCuriosity:
      'El tradicional pan dulce Stollen de Dresde debía su forma alargada y su cobertura blanca de azúcar impalpable a un simbolismo medieval muy preciso: representaba al Niño Jesús envuelto en sus pañales blancos.',
    worldChristmas: [
      {
        region: 'Montes Metálicos (Erzgebirge, Alemania)',
        traditionTitle: 'Las pirámides navideñas artesanales (Weihnachtspyramiden)',
        description:
          'Estructuras de madera tallada de varios pisos con escenas del nacimiento o del bosque, coronadas por una hélice superior. Al encender las velas en la base, el aire caliente asciende y hace girar suavemente los carruseles de figuras pintadas a mano.',
        historicalContext:
          'Desarrolladas en el siglo XVIII por los mineros de la región de Sajonia, quienes aplicaron el diseño de los malacates mineros a la artesanía navideña familiar.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá en el mapa los mercados históricos de Viena (1296), Dresde (1434), Estrasburgo (1570) y Núremberg (1628) y sus artesanías tradicionales.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Privilegio ducal de Alberto I en Viena (1296) y decreto de Federico II de Sajonia autorizando el Striezelmarkt de Dresde en 1434 (Archivo Estatal de Sajonia).'
      }
    ]
  },
  {
    id: 'dia-11',
    day: 11,
    storyTitle: 'El fuego de Yule',
    treasureName: 'Tronco encendido',
    treasureSubtitle: 'Leño de roble crepitante cuyas brasas abrigan la noche más larga',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Chimenea Mayor de la Posada',
      architecturalDetail: 'Hogar de piedra donde arde el gran tronco de roble durante las noches de diciembre',
      x: 47,
      y: 67
    },
    winterbourneIntro:
      '«Sentate cerca del hogar de piedra y mirá cómo saltan las chispas doradas sobre el leño de roble. En toda Europa, desde las tierras altas de Escocia hasta los valles de Cataluña y Provenza, elegir un gran tronco para encenderlo en la víspera de la Navidad fue durante siglos el corazón mismo de la casa.»',
    mainStory: [
      'Antes de la electricidad y de las estufas modernas, la chimenea o el hogar central no era un elemento decorativo: era el centro vital donde se cocinaba, se contaban historias, se secaban las ropas húmedas de nieve y se reunía toda la familia cuando caía la noche a las cuatro de la tarde. En ese contexto nació en diversas regiones de Europa la tradición del «Tronco de Navidad» o «Leño de Yule».',
      'La palabra inglesa Yule procede del término germánico y nórdico antiguo Jól, que designaba los meses invernales de diciembre y enero y las fiestas de mitad de invierno en Escandinavia (mencionadas en sagas medievales como la Heimskringla de Snorri Sturluson). Con la cristianización de las islas británicas y Escandinavia entre los siglos VIII y XI, el término Yule pasó a utilizarse como sinónimo vernáculo del tiempo de Navidad.',
      'Costumbres muy similares, con raíces rurales propias, florecieron en toda la Europa mediterránea y alpina: el Cacho Fio en la Provenza francesa, el Ceppo en la Toscana italiana, el Badnjak en los Balcanes y el Tió de Nadal en Cataluña y Aragón. En la Inglaterra del siglo XVII —como lo describió el poeta Robert Herrick en 1648 en su poema Ceremonies for Christmasse—, la familia iba al bosque a elegir un gran tronco de roble o fresno, lo llevaba a la casa entre cantos y lo encendía utilizando un fragmento de carbón guardado del tronco del año anterior.',
      'El leño debía arder lentamente, sin apagarse del todo, durante los doce días de la Navidad hasta la Epifanía. Aquel fuego continuo representaba la hospitalidad ininterrumpida del hogar y la continuidad afectiva entre el año que terminaba y el que estaba por nacer. En el siglo XIX, cuando las pequeñas estufas de hierro reemplazaron a las grandes chimeneas abiertas, los pasteleros franceses transformaron aquel antiguo leño en el famoso postre enrollado de chocolate llamado Bûche de Noël.'
    ],
    symbolMeaning:
      'El tronco encendido simboliza el calor de la hospitalidad familiar, la memoria que une a las generaciones y la luz que abriga en la intemperie.',
    historicalCuriosity:
      'El poema de Robert Herrick de 1648 (publicado en su libro Hesperides) especificaba que conservar un pequeño trozo carbonizado del tronco de Navidad bajo la cama durante el resto del año era considerado por los campesinos ingleses como una protección simbólica para que ningún incendio dañara la casa.',
    worldChristmas: [
      {
        region: 'Cataluña y Aragón (España)',
        traditionTitle: 'El Tió de Nadal',
        description:
          'Un tronco de madera al que los niños de la casa cuidan durante diciembre cubriéndolo con una manta para que no pase frío y alimentándolo cada noche con cáscaras de fruta, hasta que en Nochebuena «entrega» turrones, barquillos y dulces bajo la manta al compás de canciones tradicionales.',
        historicalContext:
          'Evolución lúdica y familiar del antiguo tizón o tronco de Navidad pirenaico que daba calor y luz al hogar campesino en invierno.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá en el mapa las distintas tradiciones europeas del leño navideño: el Yule Log británico, el Tió catalán y el Cacho Fio provenzal.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Robert Herrick, Hesperides (Londres, 1648): primer registro literario detallado de las costumbres inglesas del Christmas Log.'
      },
      {
        category: 'Leyenda y folclore',
        detail:
          'Tradiciones regionales europeas del leño invernal: Tió de Nadal (Cataluña), Cacho Fio (Provenza) y Ceppo (Italia).'
      }
    ]
  },
  {
    id: 'dia-12',
    day: 12,
    storyTitle: 'El primer pesebre de Greccio',
    treasureName: 'Pesebre en miniatura',
    treasureSubtitle: 'Pequeño establo de madera y piedra con el pesebre iluminado bajo la gruta',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Atrio de la Iglesia Parroquial',
      architecturalDetail: 'Arco de piedra iluminado con antorchas donde se dispone el nacimiento',
      x: 59,
      y: 61
    },
    winterbourneIntro:
      '«Acercate a esta lámina miniada con bordes de oro. Hace exactamente ochocientos años, en una aldea montañosa de Italia muy parecida a la nuestra, un hombre sencillo pensó que las personas necesitaban ver con sus propios ojos la humildad de Belén. Así nació en Greccio el primer pesebre de la historia.»',
    illustrationUrl: '/src/assets/images/greccio_nativity_scene_illustration_1796141559135.jpg',
    mainStory: [
      'En el invierno del año 1223, Francisco de Asís —quien pocos años antes había viajado como peregrino a Tierra Santa— llegó a la pequeña localidad montañosa de Greccio, en el valle de Rieti, en el centro de Italia. Faltaban quince días para la Navidad cuando Francisco llamó a un amigo y vecino del lugar, un noble llamado Juan Velita, y le confió un deseo que cambiaría para siempre las tradiciones navideñas del mundo.',
      'Según relata su primer biógrafo, Tomás de Celano, en la Vita Prima escrita apenas cinco años después (1228), Francisco le dijo a Juan: «Quiero celebrar contigo la memoria de aquel Niño que nació en Belén y contemplar, de alguna manera, con mis propios ojos la estrechez en que se halló por la falta de las cosas necesarias a un recién nacido, cómo fue reclinado en un pesebre y cómo descansó sobre el heno entre el buey y el asno».',
      'En la noche del 24 de diciembre de 1223, los campesinos y pastores de las colinas vecinas acudieron a la gruta rocosa de Greccio portando antorchas y velas encendidas que iluminaban el bosque oscuro. Allí no había estatuas de porcelana ni figuras lujosas: solamente una cuna o comedero de madera relleno de heno fresco, un buey y un asno reales. Sobre aquel pesebre se celebró la Eucaristía de medianoche y el propio Francisco, que era diácono, cantó el Evangelio de la Natividad y predicó con inmensa ternura sobre el «Rey humilde de Belén».',
      'A partir de aquella noche en Greccio, la costumbre de representar plásticamente el nacimiento se extendió por toda Europa. En 1291, el escultor Arnolfo di Cambio talló las primeras figuras de mármol para la basílica de Santa María la Mayor en Roma, y en los siglos XVII y XVIII los artesanos de Nápoles llevaron el arte del presepe a un nivel de virtuosismo extraordinario.'
    ],
    symbolMeaning:
      'El pesebre simboliza el asombro ante la sencillez: recordar que lo más sagrado y luminoso elige nacer en la humildad y la cercanía.',
    historicalCuriosity:
      'La presencia del buey y el asno junto al pesebre —aunque no se menciona en el relato del nacimiento de Lucas 2— fue tomada por los primeros cristianos y por San Francisco de un pasaje simbólico del profeta Isaías (1, 3): «El buey conoce a su dueño, y el asno el pesebre de su señor».',
    worldChristmas: [
      {
        region: 'Nápoles y Umbría (Italia)',
        traditionTitle: 'El Presepe napolitano de la calle San Gregorio Armeno',
        description:
          'En la tradición napolitana del siglo XVIII, el pesebre no solo muestra la gruta del nacimiento, sino que la sitúa en medio de toda una ciudad viviente: panaderos, músicos, pastores, puentes, tabernas y oficios cotidianos tallados en madera y terracota.',
        historicalContext:
          'Expresa la idea cultural de que el nacimiento de Jesús no ocurre en un pasado lejano, sino en mitad de la vida cotidiana de la gente común.'
      }
    ],
    interactiveType: 'nativity_explorer',
    contemplativeInvitation:
      'Explorá los puntos interactivos de la escena de Greccio para conocer el origen histórico y simbólico de cada elemento del pesebre.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Tomás de Celano, Vita Prima S. Francisci (1228, capítulos 84–87): crónica contemporánea de la Nochebuena de Greccio del 24 de diciembre de 1223.'
      },
      {
        category: 'Relato bíblico',
        detail: 'Evangelio según San Lucas (2, 7) e Isaías (1, 3).'
      }
    ]
  },
  {
    id: 'dia-13',
    day: 13,
    storyTitle: 'Santa Lucía y las tradiciones escandinavas',
    treasureName: 'Corona de velas',
    treasureSubtitle: 'Diadema de hojas de arándano rojo y velas encendidas que anuncian la claridad',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Panadería de la Plaza',
      architecturalDetail: 'Ventana superior de donde desciende el aroma de los bollos de azafrán',
      x: 78,
      y: 61
    },
    winterbourneIntro:
      '«Hoy es 13 de diciembre. Antes de que amanezca, en las tierras del norte donde la noche invernal dura casi veinte horas, se abre una puerta y entra una joven vestida de blanco llevando una corona de velas encendidas sobre su cabeza. Su mismo nombre, Lucía, significa luz.»',
    mainStory: [
      'Pocas paradojas históricas son tan bellas como la de Santa Lucía: una joven nacida a fines del siglo III bajo el sol mediterráneo de Siracusa, en la isla de Sicilia, que terminó convirtiéndose en la figura más entrañable del invierno escandinavo en Suecia, Noruega, Finlandia y Dinamarca.',
      'Históricamente, Lucía de Siracusa fue una joven cristiana siciliana que murió mártir hacia el año 304 durante la persecución de Diocleciano, tras haber repartido su dote entre los pobres de su ciudad. Su nombre deriva del sustantivo latino lux (luz). Cuando en la Edad Media los misioneros cristianos llevaron el calendario litúrgico a los países nórdicos, la festividad del 13 de diciembre adquirió allí una resonancia astronómica y simbólica extraordinaria.',
      'Bajo el antiguo calendario juliano —que estuvo vigente en Suecia hasta mediados del siglo XVIII—, el desfase acumulado de los siglos hacía que el 13 de diciembre coincidiera prácticamente con el solsticio de invierno, la noche más larga y oscura de todo el año boreal (llamada en el folclore nórdico Lussinatten). En medio de aquella oscuridad profunda, la fiesta de la «portadora de la luz» se transformó en un ritual de esperanza y hospitalidad.',
      'Según la tradición consolidada en Suecia desde el siglo XVIII, en la madrugada del 13 de diciembre la hija mayor de la casa —o un coro de jóvenes en escuelas, hospitales y plazas— viste una túnica blanca ceñida con una cinta roja y lleva sobre la cabeza una corona de ramas verdes con velas encendidas. Dejando sus manos libres gracias a la corona, sirve a la familia café caliente, galletas de jengibre (pepparkakor) y unos bollos dorados en forma de espiral horneados con azafrán llamados lussekatter.'
    ],
    symbolMeaning:
      'La corona de velas simboliza el coraje de llevar claridad y servicio amable allí donde la noche parece más extensa.',
    historicalCuriosity:
      'Una antigua leyenda popular explica el origen práctico de la corona de velas: cuando Lucía bajaba de noche a las catacumbas de Siracusa para llevar alimentos a los perseguidos, sujetaba las velas sobre una guirnalda en su cabeza para poder tener ambas manos libres y cargar los cestos de pan.',
    worldChristmas: [
      {
        region: 'Suecia y Escandinavia',
        traditionTitle: 'Los Lussekatter (Bollos dorados de azafrán)',
        description:
          'Panes dulces tiernos teñidos de amarillo intenso con hebras de azafrán y adornados con dos pasas de uva en el centro de sus espirales, que se hornean exclusivamente para la mañana del 13 de diciembre.',
        historicalContext:
          'El color dorado del azafrán fue elegido en la repostería sueca del siglo XVII para evocar el brillo de la luz solar en el mes más oscuro del año.'
      }
    ],
    interactiveType: 'advent_wreath_candles',
    contemplativeInvitation:
      'Encendé las velas de la corona de Santa Lucía para iluminar la sala y descubrir la letra y la historia de la procesión nórdica de la luz.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Inscripción funeraria griega de Euskia hallada en las catacumbas de San Juan en Siracusa (siglo IV/V), que atestigua la antigüedad del culto histórico a Santa Lucía en Sicilia.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Nordiska Museet (Estocolmo): archivo histórico sobre la primera aparición documentada de la procesión de Lucía en una casa señorial de Västergötland en 1764.'
      }
    ]
  },
  {
    id: 'dia-14',
    day: 14,
    storyTitle: 'La leyenda italiana de la Befana',
    treasureName: 'Escoba antigua',
    treasureSubtitle: 'Pequeña escoba de ramas de brezo atada con cordel de cáñamo',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Casa del Tejado Borgoña',
      architecturalDetail: 'Chimenea de ladrillo que asoma sobre los techos nevados del este',
      x: 91,
      y: 50
    },
    winterbourneIntro:
      '«Apoyada junto al rincón de la chimenea encontré esta pequeña escoba de brezo. Si viajás por los pueblos de Italia desde los Alpes hasta Sicilia, te contarán la historia de una anciana hospitalaria que una noche de invierno dejó escapar la oportunidad de su vida… y desde entonces sigue caminando en busca del Niño.»',
    mainStory: [
      'En el folclore navideño de Italia existe un personaje entrañable cuyo nombre guarda una pista lingüística fascinante: la Befana. La palabra proviene de una deformación popular en italiano antiguo del término griego Epifanía (Ἐπιφάνεια, «manifestación»), la festividad del 6 de enero que conmemora la visita de los Magos de Oriente al Niño Jesús.',
      'Según la antigua leyenda cristiana popularizada en las regiones de las Marcas, Umbría y el Lacio desde la Edad Media, los Reyes Magos atravesaban una noche fría los caminos montañosos guiados por la estrella cuando perdieron momentáneamente el sendero hacia Belén. Llamaron entonces a la puerta de una pequeña casa donde vivía una anciana viuda, famosa en toda la comarca por tener su hogar impecablemente barrido y su mesa siempre dispuesta.',
      'La anciana los recibió con hospitalidad, les ofreció abrigo y les indicó el camino. Antes de partir, los Magos la invitaron a sumarse a la caravana para conocer al Niño recién nacido. Sin embargo, ella se excusó diciendo que todavía tenía demasiadas tareas domésticas pendientes y que terminaría primero de barrer su casa. Apenas los viajeros se perdieron en el horizonte, la mujer comprendió su error: tomó su escoba, llenó un cesto con dulces, nueces y frutas secas, y salió corriendo tras ellos.',
      'Cuenta el relato que la Befana nunca logró alcanzar la caravana de los Magos. Desde aquella noche, cada víspera de la Epifanía (la noche del 5 al 6 de enero), recorre todas las casas donde duerme un niño, dejando dulces en las medias colgadas junto a la chimenea —o un trocito de carbón dulce de azúcar— con la esperanza de encontrar en cada pequeño al Niño que salió a buscar.'
    ],
    symbolMeaning:
      'La escoba de la Befana simboliza dos cosas a la vez: la invitación a no postergar lo esencial por las ocupaciones rutinarias, y el gesto simbólico de «barrer» las penas del año viejo para abrir paso al nuevo.',
    historicalCuriosity:
      'En la Piazza Navona de Roma, desde mediados del siglo XIX, se celebra durante todo diciembre y hasta el 6 de enero la famosa Feria de la Befana, cuyos puestos artesanales venden pequeñas figuras de la anciana junto a figuras para el pesebre.',
    worldChristmas: [
      {
        region: 'Roma y Urbania (Italia)',
        traditionTitle: 'La Festa della Befana y el carbón dulce',
        description:
          'En toda Italia, la mañana del 6 de enero los niños encuentran en sus medias chocolates, mandarinas y un trozo de carbone dolce (azúcar caramelizada teñida de negro), recuerdo humorístico de las cenizas del hogar.',
        historicalContext:
          'Documentada en poemas italianos renacentistas (como los versos de Agnolo Firenzuola en el siglo XVI) como cierre festivo del ciclo de los doce días de Navidad.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Consultá en el mapa de tradiciones europeas el recorrido de la Befana italiana y otras figuras del ciclo invernal como los trece muchachos de Yule en Islandia.',
    references: [
      {
        category: 'Leyenda y folclore',
        detail:
          'Folclore tradicional italiano documentado desde el Renacimiento (etimología derivada del latín vulgar epifania > bifania > befana).'
      }
    ]
  },
  {
    id: 'dia-15',
    day: 15,
    storyTitle: 'El aroma de la Navidad: especias y repostería europea',
    treasureName: 'Galleta de jengibre',
    treasureSubtitle: 'Galleta dorada con relieve de molde de madera, perfumada con jengibre, canela y clavo',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Horno de la Panadería Antigua',
      architecturalDetail: 'Escaparate inferior con panes recién horneados y moldes de madera de peral',
      x: 78,
      y: 76
    },
    winterbourneIntro:
      '«No hacía falta ver el cartel de la panadería para saber qué puerta tocaba abrir hoy: el perfume a miel tibia, jengibre, cardamomo y canela inunda toda la calle empedrada. En los siglos pasados, estas especias eran tan valiosas como las joyas y se reservaban en un cofre bajo llave para hornearlas únicamente en Navidad.»',
    mainStory: [
      'Si cerramos los ojos y pensamos en la Navidad, es muy probable que antes que una imagen aparezca un aroma: la mezcla cálida de canela, clavo de olor, nuez moscada, anís estrellado, cáscara de naranja y jengibre. La asociación de estas especias con el mes de diciembre no es casual; es el resultado de siglos de rutas comerciales, farmacopea monástica y tradiciones gremiales europeas.',
      'Durante la Edad Media, las especias llegaban a Europa desde la India, Ceilán y las islas Molucas a través de largas travesías marítimas y terrestres que terminaban en puertos como Venecia o Génova. Debido a su altísimo costo, una familia común no podía utilizarlas a diario; las guardaba como un tesoro para celebrar la fiesta más importante del invierno: la Natividad.',
      'Los primeros grandes maestros del pan de jengibre y miel fueron los monjes de los monasterios franconios y flamencos en los siglos XIII y XIV. En ciudades como Ulm y Núremberg —situada estratégicamente en el cruce de las rutas de las especias y rodeada de bosques ricos en colmenas de abejas silvestres—, surgió un gremio especializado de panaderos llamados Lebküchner. Ellos horneaban el Lebkuchen sobre obleas para evitar que la masa de miel y almendras se pegara a las bandejas de hierro, y tallaban a mano exquisitos moldes en madera de peral o haya para estampar escenas bíblicas, estrellas y figuras en relieve sobre las galletas.',
      'Más tarde, en el siglo XIX, tras la publicación del cuento de Hansel y Gretel por los hermanos Jacob y Wilhelm Grimm en 1812, los panaderos alemanes e ingleses popularizaron la costumbre de construir pequeñas casitas de pan de jengibre decoradas con glaseado blanco como si fueran los tejados nevados de una aldea encantada.'
    ],
    symbolMeaning:
      'La galleta de jengibre simboliza el calor hospitalario de la cocina familiar, donde ingredientes venidos de tierras lejanas se unen para agasajar a quienes llegan a la mesa.',
    historicalCuriosity:
      'En el año 1643, el gremio de panaderos de pan de jengibre de Núremberg obtuvo un estatuto oficial propio, y el emperador Federico III ya había mandado hornear en 1487 miles de pequeñas galletas de jengibre con su efigie para repartir entre los niños de la ciudad durante el Adviento.',
    worldChristmas: [
      {
        region: 'Provenza (Francia) y Polonia',
        traditionTitle: 'Los trece postres provenzales y el plato vacío de Wigilia',
        description:
          'En las mesas navideñas de Provenza se sirven trece postres sencillos (frutos secos, higos, turrón y el pan dulce pompe à l’huile) en memoria de Jesús y los doce apóstoles. En Polonia, durante la cena de Nochebuena (Wigilia), siempre se coloca un cubierto y un plato vacío adicional en la mesa por si un viajero inesperado o alguien necesitado llama a la puerta.',
        historicalContext:
          'Tradiciones gastronómicas europeas que vinculan la mesa festiva con la memoria espiritual y la hospitalidad hacia el forastero.'
      }
    ],
    interactiveType: 'gingerbread_recipe_card',
    contemplativeInvitation:
      'Consultá e imprimí la tarjeta de receta histórica del señor Winterbourne para preparar galletas especiadas de Navidad en tu propia cocina.',
    references: [
      {
        category: 'Fuente institucional',
        detail:
          'Germanisches Nationalmuseum (Núremberg): colección histórica de moldes de madera de Lebkuchen de los siglos XVI al XIX.'
      }
    ]
  },
  {
    id: 'dia-16',
    day: 16,
    storyTitle: 'El cascanueces encantado',
    treasureName: 'Cascanueces',
    treasureSubtitle: 'Soldadito tallado en madera de tilo y pintado a mano en los talleres de Sajonia',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Juguetería Artesanal de la Aldea',
      architecturalDetail: 'Escaparate con soldados de madera, caballos mecedores y cajas de música',
      x: 42,
      y: 71
    },
    winterbourneIntro:
      '«Detengámonos frente a la vidriera de la juguetería. Ahí, firme con su chaqueta borgoña y su corona dorada, aguarda un cascanueces de madera tallada. Su historia une a los antiguos mineros de las montañas sajonas con uno de los cuentos literarios y musicales más hermosos del siglo XIX.»',
    mainStory: [
      'A fines del siglo XVII y comienzos del XVIII, en la región montañosa de Erzgebirge (los Montes Metálicos, en la frontera entre Sajonia y Bohemia), las vetas de plata y estaño comenzaron a agotarse. Para sostener a sus familias durante los duros meses de invierno, los mineros se volcaron a un oficio que dominaban con maestría: el torneado y tallado de la madera de los bosques locales.',
      'En pueblos como Seiffen y Sonneberg comenzaron a tallar juguetes de madera pintados a mano y, hacia 1735, aparecieron los primeros cascanueces con forma de soldados, reyes y guardabosques. Para los artesanos humildes, había también una pizca de humor amable en aquel diseño: poner a las figuras de autoridad de la época a hacer el trabajo duro de partir las cáscaras de las nueces con la mandíbula accionada por una palanca dorsal.',
      'El paso de aquel utensilio artesanal al reino de la literatura universal ocurrió en Berlín en el año 1816, cuando el escritor, jurista y compositor romántico E. T. A. Hoffmann publicó su cuento El cascanueces y el rey de los ratones (Nussknacker und Mausekönig). En el relato, durante la noche del 24 de diciembre, la pequeña Marie Stahlbaum recibe de su padrino, el relojero e inventor Drosselmeyer, un sencillo cascanueces de madera. Cuando el reloj del salón da la medianoche, los juguetes cobran vida junto al árbol de Navidad y el leal cascanueces despierta la valentía y la compasión de la niña.',
      'Décadas más tarde, a partir de una adaptación francesa realizada por Alejandro Dumas padre en 1844, el compositor ruso Piotr Ilich Chaikovski compuso la música del célebre ballet El cascanueces, estrenado en el Teatro Mariinski de San Petersburgo el 18 de diciembre de 1892. Desde entonces, sus melodías se convirtieron en el paisaje sonoro inseparable de las vísperas navideñas.'
    ],
    symbolMeaning:
      'El cascanueces simboliza la nobleza oculta detrás de una apariencia modesta y la capacidad de la imaginación infantil para descubrir maravillas donde los ojos distraídos solo ven madera.',
    historicalCuriosity:
      'Para dar un timbre mágico e inédito a la «Danza del Hada de Azúcar» en el estreno de 1892, Chaikovski hizo traer en secreto desde París un instrumento recién inventado en 1886 por Auguste Mustel: la celesta, cuyas placas metálicas golpeadas por martillos de fieltro suenan como gotas de cristal.',
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Pergamino I · Los torneros de Seiffen (c. 1735)',
        heading: 'De las minas de estaño al torno de madera de tilo',
        quoteOrSource: 'Registros artesanales de los Montes Metálicos (Erzgebirge, Sajonia)',
        body: 'Cada cascanueces tradicional de Sajonia se ensambla a partir de más de sesenta piezas individuales de madera de tilo o abeto torneadas y encoladas a mano, decoradas con piel de conejo para la barba y pinturas minerales brillantes.'
      },
      {
        tab: 'Pergamino II · E. T. A. Hoffmann (Berlín, 1816)',
        heading: 'La Nochebuena en casa de la familia Stahlbaum',
        quoteOrSource: 'Nussknacker und Mausekönig (El cascanueces y el rey de los ratones)',
        body: 'En el cuento original de Hoffmann, Marie no se enamora de un juguete lujoso, sino de la expresión bondadosa y leal pintada en los ojos del pequeño hombrecillo de madera, a quien vendas la mandíbula rota con la cinta blanca de su propio vestido.'
      },
      {
        tab: 'Pergamino III · Chaikovski y la celesta (1892)',
        heading: 'El instrumento secreto traído de París',
        quoteOrSource: 'Carta de Piotr Ilich Chaikovski a su editor Piotr Jurgenson (junio de 1891)',
        body: '«He descubierto en París un nuevo instrumento de sonido divinamente maravilloso llamado Celesta Mustel... Quiero utilizarlo para el Hada de Azúcar en El cascanueces; encargalo en secreto para que nadie más en San Petersburgo lo emplee antes del estreno.»'
      }
    ],
    contemplativeInvitation:
      'Desplegá los tres pergaminos de la juguetería para leer la historia de los artesanos de Seiffen, el relato de E. T. A. Hoffmann (1816) y la carta de Chaikovski (1891).',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Publicación de Nussknacker und Mausekönig de E. T. A. Hoffmann en Berlín (1816) y estreno del ballet Op. 71 de P. I. Chaikovski en San Petersburgo el 18 de diciembre de 1892.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Erzgebirgisches Spielzeugmuseum Seiffen (Museo del Juguete de Seiffen, Alemania): archivo histórico del torneado de madera sajón.'
      }
    ]
  },
  {
    id: 'dia-17',
    day: 17,
    storyTitle: 'La historia de Noche de paz',
    treasureName: 'Partitura',
    treasureSubtitle: 'Manuscrito musical de 1818 escrito para dos voces y acompañamiento de guitarra',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Campanario de la Iglesia',
      architecturalDetail: 'Torre alta desde donde desciende la melodía en el silencio de la nieve',
      x: 61,
      y: 21
    },
    winterbourneIntro:
      '«Subí conmigo un momento cerca del coro de la iglesia. Sobre el atril descansa una partitura amarillenta titulada Stille Nacht! Heilige Nacht! Nació en una pequeña aldea austríaca castigada por la guerra y el hambre, una noche en que el órgano del templo no podía sonar.»',
    mainStory: [
      'En diciembre del año 1818, la pequeña localidad ribereña de Oberndorf bei Salzburg, en Austria, atravesaba tiempos sumamente difíciles. Europa acababa de salir de la devastación de las guerras napoleónicas, las fronteras habían cambiado y el mundo entero sufría todavía las consecuencias climáticas y agrícolas del «año sin verano» de 1816, provocado por la erupción del volcán Tambora.',
      'En aquel pueblo de barqueros del río Salzach vivía un joven sacerdote auxiliar de veintiséis años llamado Joseph Mohr. Dos años antes, en 1816, mientras servía en la aldea alpina de Mariapfarr, Mohr había escrito un poema de seis estrofas en alemán que comenzaba con las palabras Stille Nacht! Heilige Nacht! («¡Noche silenciosa! ¡Noche santa!»).',
      'En la mañana del 24 de diciembre de 1818, con el órgano de la iglesia de San Nicolás de Oberndorf averiado e inutilizable para la misa de medianoche, Joseph Mohr caminó tres kilómetros bajo la nieve hasta la aldea vecina de Arnsdorf para visitar a su amigo Franz Xaver Gruber, maestro de escuela y organista de treinta y un años. Mohr le entregó su poema y le pidió si podía componer antes de que cayera la noche una melodía sencilla a dos voces que pudiera acompañarse únicamente con una guitarra.',
      'Pocas horas después, Gruber le mostró la partitura en compás de 6/8, con un movimiento suave de canción de cuna pastoral. Aquella misma Nochebuena de 1818, al finalizar la liturgia en la iglesia de San Nicolás, Joseph Mohr (cantando la voz de tenor y tocando su guitarra) y Franz Xaver Gruber (cantando la voz de bajo) interpretaron por primera vez Noche de paz frente a los barqueros y sus familias. A través de los constructores de órganos tiroleses como Karl Mauracher y de familias de cantores populares como los Rainer y los Strasser, aquella humilde canción de cuna cruzó fronteras y océanos hasta ser declarada Patrimonio Cultural Inmaterial de la Humanidad.'
    ],
    symbolMeaning:
      'La partitura de Noche de paz simboliza cómo, de la escasez de recursos y la sencillez de una guitarra, puede nacer una obra capaz de llevar consuelo a todo el mundo.',
    historicalCuriosity:
      'Durante décadas la canción circuló como una melodía popular tirolesa de autor anónimo e incluso se atribuyó erróneamente a Michael Haydn, hasta que en 1854, a pedido de la Capilla Real de Berlín, el propio Franz Xaver Gruber redactó su «Autenticación» manuscrita narrando exactamente cómo habían creado la obra él y su amigo Joseph Mohr en 1818.',
    interactiveType: 'silent_night_music_box',
    contemplativeInvitation:
      'Activá la caja musical de la aldea para escuchar los acordes de Noche de paz en timbre de celesta y campanas mientras leés el manuscrito original de 1818.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Authentische Veranlassung (Documento de autenticación firmado por Franz Xaver Gruber el 30 de diciembre de 1854, conservado en el Museo de Salzburgo).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (2011): inscripción de Stille Nacht! Heilige Nacht! en la lista del Patrimonio Cultural Inmaterial de Austria.'
      }
    ]
  },
  {
    id: 'dia-18',
    day: 18,
    storyTitle: 'Charles Dickens, Scrooge y el espíritu de la Navidad',
    treasureName: 'Libro antiguo',
    treasureSubtitle: 'Edición encuadernada en tela color carmesí con cantos dorados, Londres, diciembre de 1843',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Gabinete de Lectura de la Librería',
      architecturalDetail: 'Ventanal superior del primer piso donde arde la lámpara de lectura del señor Winterbourne',
      x: 10,
      y: 63
    },
    winterbourneIntro:
      '«Este es, sin duda, el volumen más preciado de mi biblioteca personal. Mirá su encuadernación en tela rojiza y sus bordes dorados: salió de las prensas de Londres el 19 de diciembre de 1843. Su autor, Charles Dickens, tenía apenas treinta y un años cuando lo escribió en seis semanas febriles caminando de noche por las calles cubiertas de niebla.»',
    mainStory: [
      'A comienzos de la década de 1840, en plena Revolución Industrial británica, las antiguas tradiciones comunitarias de la Navidad parecían estar desvaneciéndose en las grandes ciudades. Las jornadas extenuantes en las fábricas, el trabajo infantil en las minas y la fría filosofía utilitarista de la época dejaban poco espacio para la celebración o la compasión social.',
      'En la primavera de 1843, el joven novelista Charles Dickens leyó un informe parlamentario sobre las condiciones de trabajo de los niños pobres en Gran Bretaña. Profundamente conmovido e indignado, pensó primero en escribir un folleto político, pero pronto comprendió que una historia que hablara directamente a la conciencia y a la imaginación tendría un impacto infinitamente más poderoso. Durante seis semanas de octubre y noviembre de 1843, Dickens caminó entre quince y veinte millas cada noche por las calles oscuras de Londres mientras componía en su mente A Christmas Carol (Cuento de Navidad).',
      'Dickens supervisó personalmente cada detalle del libro para que fuera en sí mismo un regalo accesible y bello: eligió una encuadernación en tela color rojizo con estampados dorados, guardas de papel verde e ilustraciones grabadas y coloreadas a mano por John Leech. Cuando el libro salió a la venta el 19 de diciembre de 1843 a cinco chelines, los seis mil ejemplares de la primera tirada se agotaron antes de la Nochebuena.',
      'A través de la transformación del avaro Ebenezer Scrooge, visitado en la víspera de Navidad por el fantasma de Jacob Marley y por los tres Espíritus de las Navidades Pasadas, Presentes y Futuras, Dickens logró algo extraordinario: revitalizó la Navidad en el mundo moderno no como una fiesta de consumo, sino como un tiempo de examen de conciencia, memoria agradecida, reconciliación familiar y responsabilidad solidaria hacia los más vulnerables.'
    ],
    symbolMeaning:
      'El libro antiguo simboliza la capacidad de la literatura para despertar la empatía dormida y recordarnos que ningún corazón humano está cerrado para siempre.',
    historicalCuriosity:
      'El célebre novelista William Makepeace Thackeray, al reseñar Cuento de Navidad pocos días después de su aparición, escribió que el pequeño libro de Dickens parecía «un beneficio nacional y, para cada hombre o mujer que lo lee, una bondad personal».',
    worldChristmas: [
      {
        region: 'Londres e Inglaterra Victoriana',
        traditionTitle: 'Las tarjetas navideñas de 1843 y los Christmas Crackers',
        description:
          'En el mismo mes de diciembre de 1843 en que Dickens publicó Cuento de Navidad, Sir Henry Cole y el pintor John Callcott Horsley imprimieron en Londres la primera tarjeta de Navidad comercial de la historia. Cuatro años después, en 1847, el confitero londinense Tom Smith inventó los Christmas Crackers: cilindros de papel decorado que se abren con un pequeño chasquido al tirar de ambos extremos, revelando una corona de papel de seda, un lema y un pequeño obsequio.',
        historicalContext:
          'Expansión del servicio postal británico (el Penny Post de 1840) y florecimiento de las costumbres familiares victorianas.'
      }
    ],
    interactiveType: 'victorian_cracker',
    contemplativeInvitation:
      'Tirá de los extremos del Christmas Cracker victoriano de 1847 para abrirlo y descubrir en su interior una cita literaria de Charles Dickens y un pequeño recuerdo.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Publicación de A Christmas Carol. In Prose. Being a Ghost Story of Christmas por Chapman & Hall en Londres el 19 de diciembre de 1843.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Charles Dickens Museum (48 Doughty Street, Londres) y The Morgan Library & Museum (Nueva York, custodia del manuscrito autógrafo original de 1843).'
      }
    ]
  },
  {
    id: 'dia-19',
    day: 19,
    storyTitle: 'Los regalos de los Magos: oro, incienso y mirra',
    treasureName: 'Cofre',
    treasureSubtitle: 'Arqueta de madera y latón repujado que custodia los tres dones de Oriente',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Boticario y Tienda de Especias Orientales',
      architecturalDetail: 'Ventana arqueada junto al callejón de los mercaderes',
      x: 49,
      y: 55
    },
    winterbourneIntro:
      '«Abramos con cuidado el cerrojo de este pequeño cofre de latón repujado. En su interior descansan tres compartimentos: una lámina de oro bruñido, lágrimas doradas de resina de olíbano y fragmentos rojizos de mirra aromática. ¿Por qué aquellos sabios de Oriente eligieron precisamente estos tres regalos?»',
    mainStory: [
      'Cuando el Evangelio de Mateo (2, 11) narra la llegada de los Magos a Belén, menciona con sobriedad que, al entrar en la casa y ver al Niño con María su madre, se postraron y, abriendo sus cofres, le ofrecieron tres dones: oro, incienso y mirra. El texto bíblico no especifica cuántos eran los viajeros ni menciona sus nombres, pero el número de los tres regalos llevó a la tradición cristiana posterior a fijar en tres la cifra de los sabios y, hacia el siglo VI —como se observa en los mosaicos bizantinos de San Apolinar el Nuevo en Rávena—, a darles los nombres de Melchor, Gaspar y Baltasar.',
      'Desde el punto de vista histórico y comercial del mundo antiguo, el oro, el incienso y la mirra no eran objetos fortuitos: constituían los tres bienes más preciados de las rutas caravaneras que atravesaban la península arábiga hacia el Mediterráneo. Tanto el incienso (resina aromática extraída del árbol Boswellia sacra) como la mirra (gomorresina rojiza obtenida del árbol Commiphora myrrha) crecían casi exclusivamente en el sur de Arabia (el actual Yemen y Omán) y en el Cuerno de África, y su valor por peso llegaba a igualar al del oro.',
      'Desde el siglo II, escritores cristianos como Ireneo de Lyon (en su obra Adversus Haereses, c. 180) y Orígenes leyeron en aquellos tres presentes un triple retrato simbólico de la identidad de Jesús. El oro, metal incorruptible de las coronas, honraba su realeza espiritual (una realeza que no se basaba en ejércitos, sino en el servicio y la verdad). El incienso, cuyo humo perfumado se elevaba en los templos junto con las plegarias, reconocía su dimensión divina. Y la mirra —utilizada en la Antigüedad como bálsamo medicinal, analgésico y perfume para ungir los cuerpos mortales— recordaba su plena condición humana, capaz de compartir la fragilidad y el dolor de los hombres.',
      'Más tarde, en la Edad Media, los tres Magos fueron representados también como las tres edades de la vida humana (juventud, madurez y ancianidad) y los distintos pueblos de la Tierra reunidos en paz alrededor del pesebre.'
    ],
    symbolMeaning:
      'El cofre de los tres dones simboliza ofrecer lo más valioso y sincero que cada uno lleva consigo: nuestra nobleza (oro), nuestra gratitud y oración (incienso) y nuestra humanidad vulnerable (mirra).',
    historicalCuriosity:
      'En la Capilla Real del Palacio de St. James en Londres se conserva todavía una costumbre medieval ininterrumpida desde hace siglos: cada 6 de enero, fiesta de la Epifanía, se presenta simbólicamente en el altar en nombre del monarca británico una pequeña ofrenda real de oro, incienso y mirra.',
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Compartimento I · El Oro (Aurum)',
        heading: 'El metal incorruptible y la realeza del servicio',
        quoteOrSource: 'Ireneo de Lyon, Adversus Haereses (Libro III, 9, 2 · c. 180 d. C.)',
        body: 'En el mundo antiguo, el oro era el tributo reservado a los reyes porque no se oxida ni pierde su fulgor con el paso de los siglos. Ofrecido ante un niño en un establo, invirtió el concepto antiguo del poder: señaló una realeza fundada en la verdad y la entrega.'
      },
      {
        tab: 'Compartimento II · El Incienso (Boswellia sacra)',
        heading: 'Las lágrimas doradas de la ruta del desierto',
        quoteOrSource: 'Resina de Olíbano procedente de Dhofar (Omán) y Hadramaut (Yemen)',
        body: 'El incienso verdadero se obtiene realizando pequeñas incisiones en la corteza del árbol Boswellia sacra; la savia brota como gotas lechosas que al secarse al sol forman cristales ambarinos. Su perfume al arder simbolizó en todas las culturas mediterráneas la oración que se eleva.'
      },
      {
        tab: 'Compartimento III · La Mirra (Commiphora myrrha)',
        heading: 'El bálsamo rojizo que abraza la fragilidad humana',
        quoteOrSource: 'Farmacopea antigua y Evangelio según San Mateo (2, 11)',
        body: 'De sabor ligeramente amargo y aroma cálido y terroso, la mirra se empleaba como medicina cicatrizante y como óleo para ungir a los difuntos. Entre los regalos de Belén, recordaba que aquel Niño compartía de verdad la condición mortal y vulnerable de los seres humanos.'
      }
    ],
    contemplativeInvitation:
      'Desplegá los tres pergaminos del cofre antiguo para explorar la botánica, la ruta histórica y la lectura simbólica del oro, el incienso y la mirra.',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Evangelio según San Mateo (2, 11) e Isaías (60, 6).'
      },
      {
        category: 'Tradición religiosa',
        detail:
          'Ireneo de Lyon, Adversus Haereses (Libro III, 9, 2, siglo II): interpretación clásica de los tres dones (oro, incienso y mirra).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Basílica de Sant’Apollinare Nuovo (Rávena, siglo VI, Patrimonio Mundial UNESCO): primer mosaico conservado con las inscripciones Balthassar, Melchior y Gaspar.'
      }
    ]
  },
  {
    id: 'dia-20',
    day: 20,
    storyTitle: 'El árbol de Navidad victoriano',
    treasureName: 'Esfera de cristal',
    treasureSubtitle: 'Adorno de vidrio soplado y plateado por dentro en los talleres de Lauscha',
    pageLayout: 'botanical_herbarium',
    villageLocation: {
      buildingName: 'Gran Abeto de la Plaza y Salón Victoriano',
      architecturalDetail: 'Árbol iluminado frente a las ventanas del salón principal',
      x: 89,
      y: 73
    },
    winterbourneIntro:
      '«Sostené con delicadeza esta esfera de cristal soplado: es tan liviana como una burbuja de aire y refleja las llamas de la chimenea. ¿Sabías que fue un grabado publicado en un periódico de Londres en diciembre de 1848 el que hizo que millones de hogares en todo el mundo quisieran tener un árbol iluminado en su sala?»',
    illustrationUrl: '/src/assets/images/victorian_christmas_tree_parlor_1796141559661.jpg',
    mainStory: [
      'La tradición de decorar un abeto dentro de la casa o en las salas gremiales nació en las regiones del Rin —en ciudades de Alsacia y del suroeste de Alemania como Estrasburgo, Friburgo y Bremen— durante el siglo XVI. Un manuscrito de Estrasburgo del año 1605 describe ya con precisión cómo los habitantes llevaban abetos a sus salones en Navidad y los adornaban con «rosas recortadas en papel de muchos colores, manzanas, obleas, pan de oro y azúcar».',
      'Durante más de dos siglos aquella fue una costumbre eminentemente alemana. Aunque la reina Carlota (esposa de Jorge III y nacida en Mecklemburgo-iglesia) había armado un árbol de tejo para los niños de la corte en Windsor en diciembre de 1800, la tradición no se había extendido al resto de la sociedad británica ni americana.',
      'El gran punto de inflexión ocurrió en la década de 1840 gracias al matrimonio entre la joven reina Victoria del Reino Unido y el príncipe Alberto de Sajonia-Coburgo-Gotha. Alberto extrañaba profundamente los árboles iluminados con velas de su infancia en Coburgo y, cada Nochebuena, adornaba él mismo varios abetos en el Castillo de Windsor con velas de cera, almendras confitadas y pequeños juguetes para sus hijos. En diciembre de 1848, la revista The Illustrated London News publicó un grabado a página entera que mostraba a Victoria, Alberto y sus hijos reunidos con ternura alrededor de su árbol de Navidad.',
      'El efecto de aquella imagen fue inmediato. Dos años después, en 1850, la revista estadounidense Godey’s Lady’s Book reprodujo el mismo grabado en Filadelfia, y en pocos años el árbol navideño se convirtió en el centro de los hogares a ambos lados del Atlántico. Casi simultáneamente, hacia 1847, en el pequeño pueblo vidriero de Lauscha, en Turingia (Alemania), el soplador de vidrio Hans Greiner comenzó a fabricar las primeras esferas de cristal soplado plateadas por dentro para reemplazar a las pesadas manzanas y nueces, creando el brillo característico que hoy ilumina nuestros árboles.'
    ],
    symbolMeaning:
      'La esfera de cristal y el árbol iluminado simbolizan el hogar convertido en refugio luminoso donde la naturaleza, el arte y el afecto familiar se reúnen.',
    historicalCuriosity:
      'En Ucrania y Europa oriental existe un relato folclórico bellísimo sobre el origen de las guirnaldas brillantes en el árbol: la «Leyenda de la araña de Navidad», según la cual las telas tejidas por una pequeña araña sobre el pino de una familia humilde se transformaron en hilos de oro y plata al recibir el primer rayo de sol de la mañana de Navidad.',
    worldChristmas: [
      {
        region: 'Ucrania y Europa del Este',
        traditionTitle: 'La leyenda de la araña de Navidad (Pavuchky)',
        description:
          'En muchos hogares ucranianos se cuelga entre las ramas del árbol un pequeño adorno artesanal con forma de araña o telaraña tejida con cuentas de cristal como símbolo de buena fortuna y gratitud.',
        historicalContext:
          'Relato folclórico tradicional de Europa oriental que explica el origen simbólico de las hebras plateadas y doradas que cubren las ramas del pino.'
      }
    ],
    interactiveType: 'victorian_tree_decorator',
    contemplativeInvitation:
      'Decorá el árbol victoriano del salón de Winterbourne eligiendo velas de cera, esferas de cristal de Lauscha, nueces doradas y la estrella superior.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Crónica anónima de Estrasburgo (1605) sobre los árboles decorados en Alsacia, y grabado Christmas Tree at Windsor Castle publicado en The Illustrated London News en diciembre de 1848.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Museum für Glaskunst Lauscha (Museo del Arte del Vidrio de Lauscha, Turingia): registros de las primeras esferas de cristal soplado de mediados del siglo XIX.'
      }
    ]
  },
  {
    id: 'dia-21',
    day: 21,
    storyTitle: 'El misterio del solsticio',
    treasureName: 'Disco solar',
    treasureSubtitle: 'Medallón astronómico grabado en bronce con la eclíptica y los puntos solsticiales',
    pageLayout: 'cartographer_ledger',
    villageLocation: {
      buildingName: 'Terraza del Observatorio',
      architecturalDetail: 'Meridiana solar de piedra y bronce orientada hacia el horizonte',
      x: 78,
      y: 38
    },
    winterbourneIntro:
      '«Hoy es 21 de diciembre. En nuestra aldea imaginaria del norte hoy llega la noche más larga del año, mientras que en tu tierra del hemisferio sur hoy resplandece el día más luminoso del verano. Mirá este disco astronómico de bronce: explica por qué el 21 de diciembre fue observado con asombro desde los tiempos más remotos.»',
    mainStory: [
      'La palabra «solsticio» proviene del término latino solstitium, formado por sol y el verbo sistere («detenerse» o «quedarse quieto»). Si un observador mira todos los días del año el punto exacto del horizonte por donde sale o se pone el Sol, notará que ese punto se desplaza lentamente de norte a sur y de sur a norte debido a la inclinación de 23,4 grados del eje de rotación de la Tierra respecto del plano de su órbita.',
      'Alrededor del 21 de diciembre, ese desplazamiento aparente en el horizonte alcanza su extremo meridional, parece detenerse durante unos tres días y luego emprende su camino de regreso. Debido a la geometría esférica de nuestro planeta, este mismo instante astronómico produce dos experiencias complementarias en los dos hemisferios de la Tierra.',
      'En el hemisferio norte (Europa, Asia septentrional y América del Norte), el solsticio de diciembre es el solsticio de invierno: el día con el arco solar más bajo y breve y la noche más larga del año. Monumentos neolíticos como Newgrange en Irlanda (construido hacia el 3200 a. C.) o Stonehenge en Inglaterra fueron alineados con precisión matemática para recibir los rayos del sol en ese amanecer, celebrando que a partir de ese momento la luz comenzaba a vencer gradualmente a la oscuridad.',
      'En el hemisferio sur (Argentina y toda Sudamérica austral), el 21 de diciembre marca en cambio el solsticio de verano: el día de mayor plenitud solar y la noche más corta del año, celebrado desde tiempos ancestrales por las culturas andinas en el Qhapaq Raymi como tiempo de maduración de la vida. En ambos hemisferios, la humanidad leyó en la danza anual del Sol una poderosa metáfora espiritual sobre el vínculo entre la luz visible del cielo y la luz interior de la conciencia.'
    ],
    symbolMeaning:
      'El disco solar simboliza el orden armónico del cosmos, la renovación de los ciclos vitales y la certeza de que la luz siempre encuentra su camino de regreso.',
    historicalCuriosity:
      'En la reforma del calendario promulgada por Julio César en el año 45 a. C. (el calendario juliano, asesorado por el astrónomo Sosígenes de Alejandría), el solsticio de invierno de Europa había quedado fijado convencionalmente en la fecha del 25 de diciembre (VIII Kalendas Ianuarias).',
    interactiveType: 'solstice_astronomy',
    contemplativeInvitation:
      'Interactuá con el planetario de bronce para comparar la inclinación solar del 21 de diciembre entre el hemisferio norte y el hemisferio sur.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Plinio el Viejo, Naturalis Historia (Libro XVIII, 221): registro de que el calendario juliano situaba el solsticio invernal (bruma) en el octavo día antes de las calendas de enero (25 de diciembre).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO World Heritage Centre: documentación arqueoastronómica de Brú na Bóinne (Newgrange, Irlanda, c. 3200 a. C.).'
      }
    ]
  },
  {
    id: 'dia-22',
    day: 22,
    storyTitle: 'Sol Invictus y el 25 de diciembre',
    treasureName: 'Moneda romana',
    treasureSubtitle: 'Antoniniano de bronce plateado del siglo III y manuscrito del Cronógrafo del 354',
    pageLayout: 'antiquarian_folio',
    villageLocation: {
      buildingName: 'Gabinete Numismático de la Relojería',
      architecturalDetail: 'Ventana del primer piso sobre el taller del relojero',
      x: 27,
      y: 55
    },
    winterbourneIntro:
      '«Tomá la lupa de bronce y examiná esta antigua moneda romana junto al manuscrito que abrí sobre el atril. ¿Por qué celebramos la Navidad el 25 de diciembre si los Evangelios no mencionan el día ni el mes del nacimiento de Jesús? Los historiadores llevan siglos estudiando esta fascinante pregunta, y la respuesta es mucho más rica y matizada de lo que suelen repetir los mitos populares.»',
    mainStory: [
      'Un punto de partida indispensable para el rigor histórico es recordar que los Evangelios canónicos (Mateo y Lucas) narran el nacimiento de Jesús en Belén, pero no indican en ningún pasaje la fecha ni la estación del año en que ocurrió. Ya hacia el año 200, Clemente de Alejandría mencionaba en sus Stromata que diversos eruditos cristianos proponían fechas en primavera (abril o mayo) o en enero.',
      'El documento histórico más antiguo que registra de manera explícita la celebración cristiana del nacimiento de Jesús el 25 de diciembre en Roma es el Cronógrafo del año 354 (conocido también como Calendario Filocaliano, ilustrado por Furius Dionysius Filocalus), que se basa en una lista litúrgica romana de hacia el año 336. Allí se lee en latín: VIII Kal. Ian. natus Christus in Betleem Iudeae («El 25 de diciembre: nació Cristo en Belén de Judea»).',
      '¿Cómo y por qué las comunidades cristianas eligieron el 25 de diciembre? En la historiografía académica moderna existen dos grandes hipótesis principales —y no un único hecho simple como a veces se afirma sin matices—. La primera es la llamada «Hipótesis de la Historia de las Religiones»: en el año 274 d. C., el emperador romano Aureliano instituyó el culto oficial de Sol Invictus (el Sol Invicto) y dedicó su templo el 25 de diciembre, fecha del solsticio invernal juliano (Natalis Invicti). Según esta postura, la Iglesia de Roma habría elegido o enfatizado el 25 de diciembre en el siglo IV para ofrecer una alternativa cristiana a las fiestas solares romanas, proclamando a Cristo como «Sol de Justicia» (según la expresión bíblica de Malaquías 4, 2).',
      'Sin embargo, numerosos historiadores contemporáneos de la liturgia (como Thomas J. Talley o Andrew McGowan) han destacado una segunda explicación, conocida como la «Hipótesis del Cálculo» (ya documentada en el siglo III en autores como Julio Africano e Hipólito de Roma): una antigua tradición judía y cristiana sostenía que los grandes profetas y la creación del mundo compartían una simetría perfecta entre su inicio y su consumación. Dado que los cristianos antiguos calculaban que la muerte de Jesús en la cruz —y por lo tanto también su concepción o Encarnación en la Anunciación— había ocurrido un 25 de marzo (equinoccio de primavera romano), sumaron exactamente nueve meses de gestación y obtuvieron la fecha del 25 de diciembre, incluso antes de la reforma solar de Aureliano del año 274.'
    ],
    symbolMeaning:
      'Esta moneda e inscripción antigua simbolizan el diálogo crítico con la historia: comprender cómo las culturas expresaron a través del calendario y la metáfora de la luz sus convicciones más profundas.',
    historicalCuriosity:
      'Lejos de ocultar el simbolismo solar, los poetas y predicadores cristianos de los siglos IV y V —como Agustín de Hipona o León Magno— utilizaban deliberadamente el contraste astronómico del solsticio: señalaban que el Creador de la luz nacía cuando los días comenzaban a alargarse, sin confundir jamás al Creador con el astro físico.',
    interactiveType: 'roman_coin_inspector',
    contemplativeInvitation:
      'Examiná con la lupa interactiva el anverso y reverso de la moneda romana y compará en el cuadro académico las dos hipótesis historiográficas sobre el 25 de diciembre.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Cronógrafo del año 354 (Calendario Filocaliano, Biblioteca Apostólica Vaticana): primera mención documental conservada de natus Christus in Betleem Iudeae el 25 de diciembre (basada en fuentes romanas de c. 336).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'Estudios historiográficos comparados sobre la Hipótesis de la Historia de las Religiones (culto de Aureliano del 274 d. C.) y la Hipótesis del Cálculo (25 de marzo + 9 meses, analizada por Thomas J. Talley en The Origins of the Liturgical Year, Oxford / Liturgical Press).'
      }
    ]
  },
  {
    id: 'dia-23',
    day: 23,
    storyTitle: 'El viaje de María y José hacia Belén',
    treasureName: 'Llave antigua',
    treasureSubtitle: 'Llave de hierro forjado de una antigua posada de piedra, símbolo de hospitalidad',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Puerta Principal de la Posada',
      architecturalDetail: 'Farol encendido que aguarda a los viajeros en la víspera de Nochebuena',
      x: 34,
      y: 56
    },
    winterbourneIntro:
      '«Ya es 23 de diciembre. El silencio en las calles nevadas de nuestra aldea tiene esta noche una expectativa especial. Tomá en tus manos esta pesada llave de hierro forjado: pertenece a la antigua posada del camino y nos invita a reflexionar sobre el viaje hacia Belén y el misterio de las puertas cerradas y abiertas.»',
    mainStory: [
      'En la víspera de la Nochebuena, la mirada se vuelve hacia el camino polvoriento que une a Nazaret, en las colinas de Galilea, con Belén de Judea, situada a unos ciento cuarenta kilómetros hacia el sur. Según narra el Evangelio de Lucas (2, 1–7), José y María debieron emprender aquella travesía de varios días de marcha porque José pertenecía a la casa y familia de David, y Belén —cuyo nombre hebreo, Beit Lejem, significa literalmente «Casa del Pan»— era la antigua ciudad natal del rey David.',
      'El pasaje de Lucas 2, 7 contiene una frase breve que resonó profundamente en la literatura, el teatro y la espiritualidad de los siglos posteriores: al llegar a Belén y cumplirse los días del alumbramiento, María «dio a luz a su hijo primogénito, lo envolvió en pañales y lo acostó en un pesebre, porque no había sitio para ellos en la estancia (katályma)».',
      'Desde el punto de vista histórico y arqueológico del siglo I en Judea, los estudiosos del Nuevo Testamento han aportado una luz muy interesante sobre la palabra griega katályma (κατάλυμα). Mientras que en la parábola del Buen Samaritano (Lucas 10, 34) Lucas utiliza el término técnico pandocheîon para referirse a una posada comercial atendida por un posadero, en el relato de Belén emplea katályma, que designaba habitualmente la «sala de huéspedes» o habitación superior de una casa familiar palestina.',
      'En las viviendas tradicionales de Belén —muchas de ellas adosadas a cuevas naturales de piedra caliza—, la familia dormía en una plataforma elevada, la sala de huéspedes (katályma) se reservaba a las visitas y, en la parte inferior o gruta contigua, se resguardaban durante la noche los animales domésticos junto a los pesebres tallados en piedra o madera. Con la habitación de huéspedes colmada de parientes que habían acudido al registro, el nacimiento tuvo lugar en el espacio más humilde de la casa, allí donde estaba el pesebre. Con los siglos, la escena de quienes llaman a la puerta buscando refugio en la noche se convirtió en el símbolo universal de la hospitalidad.'
    ],
    symbolMeaning:
      'La llave antigua simboliza la puerta interior que cada persona puede elegir abrir: hacer lugar para la hospitalidad, la compasión y el encuentro.',
    historicalCuriosity:
      'De este pasaje evangélico nacieron en el siglo XVI en el mundo hispano y latinoamericano «Las Posadas», novena tradicional del 16 al 24 de diciembre en la que los vecinos cantan dialogando desde afuera y desde adentro de la casa hasta que la puerta se abre de par en par.',
    worldChristmas: [
      {
        region: 'América Latina y España',
        traditionTitle: 'El canto de Las Posadas y el farol en la ventana',
        description:
          'En numerosas regiones de tradición hispana y también en aldeas alpinas (el Frauentragen o Herbergssuche de Austria y Baviera), durante las noches previas al 24 de diciembre se recuerda en procesión con faroles el pedido de albergue de María y José.',
        historicalContext:
          'Tradición nacida en el siglo XVI para enseñar de manera comunitaria y musical el valor sagrado de abrir la puerta al peregrino.'
      }
    ],
    interactiveType: 'contemplative_seal',
    contemplativeInvitation:
      'Girar la llave antigua en la cerradura del manuscrito para guardar este vigesimotercer tesoro y encender el farol de bienvenida de la víspera.',
    references: [
      {
        category: 'Relato bíblico',
        detail:
          'Evangelio según San Lucas (2, 1–7): análisis filológico del término griego katályma (sala de huéspedes) frente a pandocheîon (posada comercial en Lucas 10, 34).'
      }
    ]
  },
  {
    id: 'dia-24',
    day: 24,
    storyTitle: 'La Nochebuena: la vigilia de la luz en el pesebre',
    treasureName: 'Niño Jesús en el pesebre',
    treasureSubtitle: 'La vigilia sagrada de la medianoche del 24 de diciembre frente al pesebre iluminado',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Santuario de la Nochebuena en la Iglesia',
      architecturalDetail: 'El pórtico iluminado por faroles donde la aldea se reúne al llegar la medianoche del 24 de diciembre',
      x: 52,
      y: 28
    },
    winterbourneIntro:
      '«Ha caído la tarde del 24 de diciembre, querido viajero: hoy es Nochebuena. En nuestra aldea las tiendas ya cerraron sus postigos, las mesas familiares están tendidas y los vecinos caminan bajo la nieve con sus faroles encendidos hacia la vigilia de medianoche. Acercate al pesebre: a las doce en punto colocaremos juntos al Niño sobre el heno.»',
    illustrationUrl: '/src/assets/images/greccio_nativity_scene_illustration_1796141559135.jpg',
    mainStory: [
      'El 24 de diciembre no es todavía el día civil de la Navidad, sino su umbral más íntimo y esperado: la Nochebuena. En la antigua tradición litúrgica —que seguía el cómputo bíblico y mediterráneo según el cual las grandes solemnidades comenzaban a vivirse al caer la primera estrella de la víspera—, el atardecer del 24 de diciembre marcaba el final de las cuatro semanas de Adviento y el comienzo de la gran vigilia nocturna de la Natividad.',
      'En el relato del Evangelio de Lucas (2, 6–14), aquel acontecimiento decisivo ocurre precisamente en el silencio de la noche. Mientras el resto de Belén duerme en las casas colmadas por el censo, María da a luz a su hijo primogénito, lo envuelve en pañales y lo recuesta en el pesebre. Y es también en plena noche cuando unos pastores que velaban al raso cuidando sus rebaños por turnos reciben el anuncio luminoso y la señal inconfundible: «Encontrarán a un niño envuelto en pañales y acostado en un pesebre».',
      'Desde finales del siglo IV —como lo describe la peregrina hispana Egeria en su Itinerario de viaje a Tierra Santa entre los años 381 y 384— los fieles se reunían en la noche del 24 de diciembre en la gruta de Belén para celebrar la vigilia a la luz de las lámparas y caminar luego con antorchas hacia Jerusalén al despuntar el alba. En Roma, el papa Sixto III instituyó en el siglo V la célebre misa de medianoche ad galli cantum («al canto del gallo», que en el mundo hispano tomó el nombre popular de Misa del Gallo) junto al oratorio del pesebre de Santa María la Mayor.',
      'Por eso, en las familias de Europa y de nuestra América Latina, la Nochebuena conserva un ritual doméstico de profunda ternura: el pesebre permanece durante todo diciembre con la cuna vacía, aguardando en silencio, hasta que al dar las doce de la noche del 24 de diciembre se deposita la pequeña figura del Niño Jesús en el centro del hogar y se encienden las velas de la mesa compartida.'
    ],
    symbolMeaning:
      'El Niño depositado en el pesebre a la medianoche de Nochebuena simboliza la luz que nace en medio de la oscuridad nocturna, la hospitalidad de la mesa familiar y la vigilia compartida en paz.',
    historicalCuriosity:
      'En numerosos países de Europa central y oriental (como Polonia en la cena de Wigilia, Lituania o Ucrania), la cena de Nochebuena del 24 de diciembre no comienza hasta que algún integrante de la familia —generalmente el niño más pequeño— divisa a través de la ventana la primera estrella vespertina en el cielo, en memoria de la Estrella de Belén.',
    worldChristmas: [
      {
        region: 'Tradición Hispana, Italiana y Centroeuropea',
        traditionTitle: 'La Misa del Gallo y el Niño colocado a medianoche',
        description:
          'En España, Italia, Argentina y toda América Latina, la Nochebuena reúne a las familias alrededor de la cena de víspera y culmina a las 00:00 hs del 24 al 25 de diciembre cuando se coloca la figura del Niño Jesús en el pesebre y repican las campanas de la Misa del Gallo.',
        historicalContext:
          'Documentada en Roma desde el siglo V (Missa in nocte o ad galli cantum en Santa María la Mayor) como la primera de las tres liturgias históricas de la Natividad.'
      }
    ],
    interactiveType: 'final_village_nativity_light',
    contemplativeInvitation:
      'Encendé las lámparas de la vigilia de Nochebuena para iluminar el pesebre a medianoche y preparate para abrir mañana, 25 de diciembre, la puerta dorada del Día de Navidad.',
    references: [
      {
        category: 'Relato bíblico',
        detail: 'Evangelio según San Lucas (2, 6–20): el nacimiento y la vigilia nocturna de los pastores en Belén.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Itinerarium Egeriae (c. 381–384 d. C.) y Sacramentario Gelasiano / Gregoriano sobre la vigilia nocturna del 24 de diciembre (In Vigilia Domini y Missa in nocte).'
      }
    ]
  },
  {
    id: 'dia-25',
    day: 25,
    storyTitle: 'El Día de Navidad: el sol de la mañana y la paz en la Tierra',
    treasureName: 'Campana de oro de la Navidad',
    treasureSubtitle: 'Campana ceremonial de bronce y oro que proclama la mañana del 25 de diciembre en toda la aldea',
    pageLayout: 'illuminated_chronicle',
    villageLocation: {
      buildingName: 'Cielo y Plaza Mayor de la Aldea en Navidad',
      architecturalDetail: 'La Gran Estrella del 25 de diciembre sobre la iglesia y las 25 puertas abiertas de par en par',
      x: 50,
      y: 12
    },
    winterbourneIntro:
      '«¡Feliz Navidad, querido amigo! Hoy sí ha amanecido el 25 de diciembre. La nieve brilla bajo el sol de la mañana, todas las chimeneas humean y las campanas mayores de nuestra iglesia cantan a pleno vuelo. Después de veinticuatro días de espera y vigilia, abramos juntos el vigesimoquinto umbral: el tesoro del Día de Navidad.»',
    illustrationUrl: '/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg',
    mainStory: [
      'Tras el recogimiento íntimo de la Nochebuena, el amanecer del 25 de diciembre despliega la plenitud luminosa del Día de Navidad. Si la medianoche del día 24 pertenece al susurro de la cuna y al asombro de los pastores en la penumbra del campo, la mañana del 25 de diciembre fue concebida desde los primeros siglos como la fiesta del día pleno, en la que el misterio escondido en Belén se abre como un regalo para toda la humanidad.',
      'En la tradición litúrgica antigua —fijada en Roma ya en el siglo VI por Gregorio Magno—, la Navidad era la única festividad del año que contaba con tres celebraciones sucesivas que acompañaban el ascenso real de la luz física: la de la medianoche (In nocte, con el relato de Lucas sobre el pesebre), la de la aurora (In aurora, cuando las primeras luces teñían el horizonte) y la del pleno día del 25 de diciembre (In die). En esta última, ya con el sol alto en el cielo, no se leía una crónica histórica, sino el majestuoso Prólogo del Evangelio de Juan (1, 1–14): «En el principio existía la Palabra... En ella estaba la vida, y la vida era la luz de los hombres. La luz brilla en las tinieblas, y las tinieblas no la vencieron».',
      'En la cultura europea y victoriana —tal como la inmortalizó Charles Dickens en el festivo capítulo final de Cuento de Navidad, cuando Ebenezer Scrooge abre de par en par su ventana en la mañana radiante del 25 de diciembre al escuchar las campanas de la iglesia—, el Día de Navidad es el tiempo de las puertas abiertas, del saludo en las calles, del banquete compartido al mediodía y de la reconciliación.',
      'Históricamente, además, el 25 de diciembre no marcaba el final de la celebración, sino el primer día de los tradicionales «Doce Días de Navidad» (Christmastide) que se extendían hasta el 6 de enero, fiesta de la Epifanía. Que la campana dorada de esta vigesimoquinta puerta quede resonando en tu Armario de Navidad como emblema de gratitud, hospitalidad y paz duradera para cada día del nuevo año.'
    ],
    symbolMeaning:
      'La campana de oro del 25 de diciembre simboliza la alegría pública del Día de Navidad, la buena noticia que sale del hogar hacia la comunidad y el triunfo de la luz y la fraternidad.',
    historicalCuriosity:
      'En el capítulo final de Cuento de Navidad (1843), cuando Scrooge despierta transformado y pregunta a un muchacho desde su ventana qué día es hoy, el niño le responde con asombro: «¿Qué día va a ser? ¡Hoy es el Día de Navidad!», frase con la que comienza su nueva vida de generosidad.',
    worldChristmas: [
      {
        region: 'Europa, Islas Británicas y América Latina',
        traditionTitle: 'El almuerzo del 25 de diciembre y el inicio de los Doce Días de Navidad',
        description:
          'Mientras la cena del 24 de diciembre (Nochebuena) suele tener un carácter íntimo y nocturno, el mediodía del 25 de diciembre reúne a las familias ampliadas y vecinos a plena luz del día, inaugurando el ciclo festivo que culmina con la llegada de los Reyes Magos el 6 de enero.',
        historicalContext:
          'El ciclo de los Doce Días de Navidad (del 25 de diciembre al 5/6 de enero) fue proclamado oficialmente en Occidente por el Concilio de Tours en el año 567.'
      }
    ],
    interactiveType: 'final_village_nativity_light',
    contemplativeInvitation:
      'Hacé repicar las campanas doradas del 25 de diciembre para iluminar el cielo de toda la aldea y guardá este vigesimoquinto tesoro en tu Armario de Navidad para descargar la edición completa e imprimible del libro «Veinticinco Ventanas a la Navidad».',
    references: [
      {
        category: 'Relato bíblico',
        detail:
          'Prólogo del Evangelio según San Juan (1, 1–14): lectura histórica propia del pleno día del 25 de diciembre (Missa in die).'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Concilio de Tours (567 d. C.) sobre el ciclo festivo que se inicia el 25 de diciembre, y Estrofa V («The End of It») de A Christmas Carol de Charles Dickens (1843).'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO World Heritage Centre: Basílica de la Natividad en Belén (Puerta de la Humildad, fundada en el siglo IV y reconstruida en el siglo VI).'
      }
    ]
  }
];
