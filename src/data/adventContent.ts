import { getWindowPositionByDay } from './windowPositions';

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
    | 'Fuente institucional'
    | 'Patrimonio musical argentino';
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
  provinceOrRegion: string;
  architecturalDetail: string;
  /** Coordinates (0-100) on the panoramic Argentine village canvas */
  x: number;
  y: number;
  width?: number;
  height?: number;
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

function loc(day: number): VillageBuildingLocation {
  const pos = getWindowPositionByDay(day);
  return {
    buildingName: pos.buildingName,
    provinceOrRegion: pos.provinceOrRegion,
    architecturalDetail: pos.architecturalDetail,
    x: pos.x,
    y: pos.y,
    width: pos.width,
    height: pos.height
  };
}

export const ADVENT_DAYS: AdventDayEntry[] = [
  {
    id: 'dia-01',
    day: 1,
    storyTitle: 'Cuando florecen los jazmines: el Adviento en el hemisferio sur',
    treasureName: 'Corona de Adviento con Jazmines',
    treasureSubtitle: 'Cuatro velas entre ramas verdes y flores blancas del verano austral',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(1),
    winterbourneIntro:
      '«Pasá, tomá asiento bajo la galería que ya está corriendo una brisa linda. Soy Don Julián, y mientras cebo el primer mate de esta tarde quiero mostrarte mi cuaderno de recuerdos. Aquí en nuestra tierra diciembre no llega con nieve, sino con el perfume intenso de los jazmines del Cabo y las cuatro velas de la espera.»',
    mainStory: [
      'En la Argentina, el mes de diciembre se anuncia antes en el aire que en los almanaques. Basta caminar al atardecer por una vereda arbolada de Buenos Aires o salir al patio de una casa antigua para que el aroma dulce de los jazmines y el canto de las primeras chicharras nos avisen que el año se acerca a su momento más luminoso. En este rincón del hemisferio sur, el Adviento —palabra latina que significa «llegada» o «venida»— se vive a cielo abierto, con las ventanas de par en par y las tardes que parecen no querer terminarse nunca.',
      'Aunque la tradición de la corona de Adviento con sus cuatro velas nació en el siglo XIX para acompañar la espera de los niños hasta la Nochebuena, en los hogares argentinos adquirió una fisonomía propia. Sobre la mesa del comedor o en el centro de la galería, las cuatro velas que marcan los domingos previos a la Navidad suelen rodearse de ramas frescas del jardín, cintas artesanales y algún pimpollo de jazmín recién cortado que perfuma toda la casa.',
      'En los antiguos barrios porteños —desde San Telmo y Barracas hasta Villa Devoto y Belgrano—, el comienzo de diciembre marcaba también el ritual de los floristas callejeros que vendían ramitos de jazmín envueltos en papel húmedo y atados con hilo blanco. Llevar un jazmín a la mesa familiar era el primer gesto de hospitalidad navideña: preparar el corazón y la casa para celebrar el nacimiento de Jesús.',
      'Así comienza nuestro viaje de veinticinco ventanas. No necesitamos escarcha en los cristales para comprender el misterio de la Navidad: nuestra luz es la del sol largo de diciembre y la de las velas que se encienden al caer la noche estrellada mientras compartimos la espera.'
    ],
    symbolMeaning:
      'La corona circular adornada con jazmines une la antigua tradición cristiana de las cuatro semanas de preparación con la flor emblemática del diciembre argentino: la pureza, la hospitalidad y la vida que florece en pleno verano.',
    historicalCuriosity:
      'El jazmín del Cabo (Gardenia jasminoides), traído al Río de la Plata en el siglo XIX, florece exactamente entre fines de noviembre y diciembre, convirtiéndose en el perfume inconfundible de las fiestas y graduaciones argentinas.',
    worldChristmas: [
      {
        region: 'Ciudad Autónoma de Buenos Aires',
        traditionTitle: 'Los jazmines del patio y los zaguanes iluminados',
        description:
          'En las antiguas casas chorizo y casonas porteñas con patio interno, las macetas de jazmines eran cuidadas todo el año para que sus flores blancas engalanaran la mesa de Adviento y Nochebuena.',
        historicalContext:
          'Costumbre urbana y familiar consolidada en Buenos Aires desde fines del siglo XIX y retratada en crónicas, tangos y poemas rioplatenses.'
      }
    ],
    interactiveType: 'advent_wreath_candles',
    contemplativeInvitation:
      'Encendé las cuatro velas de la corona de Adviento en la mesa de Don Julián y elegí qué deseo o gratitud querés cultivar durante estos veinticinco días.',
    references: [
      {
        category: 'Tradición religiosa',
        detail:
          'El tiempo litúrgico de Adviento comprende los cuatro domingos previos al 25 de diciembre como preparación espiritual para el nacimiento de Jesús.'
      },
      {
        category: 'Leyenda y folclore',
        detail:
          'Tradición rioplatense del ramo de jazmines en diciembre como símbolo de buenos augurios, hospitalidad y comienzo de las fiestas.'
      }
    ]
  },
  {
    id: 'dia-02',
    day: 2,
    storyTitle: 'La mesa larga bajo la galería: hospitalidad en la llanura pampeana',
    treasureName: 'Mate de Calabaza y Plata',
    treasureSubtitle: 'Símbolo criollo de encuentro, ronda fraterna y puertas abiertas',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(2),
    winterbourneIntro:
      '«Mirá hacia aquella lomada verde: esa estancia blanca con galería profunda me recuerda las Navidades de mi infancia en la provincia de Buenos Aires. Cuando el calor de diciembre apretaba, nadie comía adentro: se sacaban los caballetes al patio, bajo la sombra del ombú o de la parra.»',
    mainStory: [
      'Una de las señas de identidad más entrañables de la Navidad argentina es que transcurre puertas afuera. En los pueblos y campos de la provincia de Buenos Aires, apenas asoma diciembre, las galerías techadas, los patios de ladrillo y los jardines bajo los árboles se transforman en el verdadero salón principal de la casa. Allí donde el verano austral regala noches templadas y perfumadas de pasto recién cortado, la Navidad se prepara armando una mesa larga donde siempre cabe un plato más.',
      'En la tradición criolla pampeana, la hospitalidad nunca fue un protocolo solemne, sino un deber del corazón. Desde los tiempos de las antiguas estancias y chacras bonaerenses, recibir al viajero, al vecino o al pariente que venía de lejos comenzaba con un gesto invariable: ofrecer un mate recién cebado a la sombra de la galería. El mate circula de mano en mano sin distinguir edades ni jerarquías, tejiendo esa conversación pausada que prepara el espíritu para la fiesta.',
      'Cuando caen las tardes de diciembre en la llanura, el cielo ofrece un espectáculo inmenso de tonos rosados, dorados y violetas antes de encender sus estrellas. En las quintas y casas de pueblo, las familias riegan las baldosas del patio para refrescar la tardecita, tienden el mantel blanco planchado con almidón y cuelgan guirnaldas de luces entre las columnas de la galería y las ramas de los paraísos.',
      'Esa mesa al aire libre recuerda el sentido más profundo del Evangelio navideño: frente a un mundo que muchas veces cierra sus posadas, la casa que saca su mesa al patio bajo las estrellas declara que nadie es forastero.'
    ],
    symbolMeaning:
      'El mate de calabaza con virola de plata simboliza la ronda donde todos son iguales, la palabra compartida sin prisa y la hospitalidad argentina que recibe al que llega.',
    historicalCuriosity:
      'Las galerías perimetrales de las estancias pampeanas del siglo XIX fueron diseñadas específicamente para crear un microclima fresco en diciembre y enero, convirtiéndose en el escenario histórico de las cenas de Nochebuena en el campo.',
    worldChristmas: [
      {
        region: 'Provincia de Buenos Aires (Llanura Pampeana)',
        traditionTitle: 'La cena bajo la parra y el patio regado al atardecer',
        description:
          'Mojar las baldosas o la tierra apisonada del patio antes del anochecer y armar la mesa con caballetes de madera bajo el parral es uno de los rituales domésticos más queridos del verano argentino.',
        historicalContext:
          'Fusión de la arquitectura rural hispano-criolla con la tradición de las quintas familiares de inmigrantes en la provincia de Buenos Aires.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Recorré en el mapa las regiones de nuestra tierra y descubrí cómo cada paisaje argentino prepara su patio y su mesa para la Navidad de verano.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Evolución de la arquitectura de galerías, patios y parrales en la campaña bonaerense durante los siglos XVIII, XIX y XX.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'La ronda del mate y la mesa tendida al aire libre como expresiones vivas de fraternidad y comunión familiar.'
      }
    ]
  },
  {
    id: 'dia-03',
    day: 3,
    storyTitle: 'El aroma del agua de azahar: panaderías artesanales del Litoral',
    treasureName: 'Frasco de Agua de Azahar',
    treasureSubtitle: 'Esencia destilada de flores de naranjo que anuncia las fiestas en el barrio',
    pageLayout: 'antiquarian_folio',
    villageLocation: loc(3),
    winterbourneIntro:
      '«Si pasás frente a la Panadería El Sol a esta hora de la tarde, vas a sentir un perfume que te lleva directo a la niñez. En Santa Fe y en todo el Litoral, cuando los maestros panaderos destapan los frascos de vidrio azul con agua de azahar, todo el pueblo sabe que llegó diciembre.»',
    mainStory: [
      'En cada pueblo y barrio de la Argentina existe un reloj invisible que marca la llegada de las fiestas mucho antes que las vidrieras comerciales: es el aroma que sale por las persianas entreabiertas de las cuadras de panadería a la madrugada. En la provincia de Santa Fe —cuna de las históricas colonias agrícolas como Esperanza y San Carlos, y de una riquísima tradición panadera artesanal en Rosario y la capital provincial—, diciembre es el mes en que las recetas traídas por los abuelos inmigrantes se abrazan con los frutos de nuestra tierra.',
      'El corazón aromático de esa alquimia es el agua de azahar, un hidrolato obtenido por la destilación de los pétalos frescos de la flor del naranjo amargo. A fines del siglo XIX y comienzos del XX, los panaderos italianos, españoles, suizos y alemanes que se afincaron en el Litoral y en el Río de la Plata trajeron consigo los secretos de las masas levadas festivas. Aquí encontraron naranjales generosos a orillas del Paraná, miel de islas, huevos de granja y harinas de los molinos santafesinos.',
      'En las semanas previas a la Navidad, muchas familias conservaban la costumbre de preparar su propia masa en la cocina de la casa y llevarla en moldes marcados con una cinta de color para cocerla en el gran horno a leña de la panadería del barrio. Mientras los panes levaban en el calor templado de diciembre, los vecinos conversaban en la vereda compartiendo recetas anotadas en cuadernos manchados de harina.',
      'Abrir un frasco de agua de azahar hoy sigue siendo abrir una cápsula del tiempo: en apenas unas gotas caben el recuerdo de las manos de nuestras abuelas amasando y la certeza de que el pan compartido sabe mejor.'
    ],
    symbolMeaning:
      'El frasco de agua de azahar simboliza la memoria sensorial de la familia: aquello que no se ve con los ojos pero basta respirar un instante para volver a sentirnos en casa.',
    historicalCuriosity:
      'En Esperanza (Santa Fe), fundada en 1856 como primera colonia agrícola organizada del país, convivían familias católicas y protestantes que intercambiaban cada diciembre sus recetas de panes dulces italianos, stollen alemanes y tortas suizas.',
    worldChristmas: [
      {
        region: 'Santa Fe (Pampa Gringa y Costa del Paraná)',
        traditionTitle: 'Los cuadernos de recetas de las colonias y el horno del barrio',
        description:
          'Las panaderías artesanales santafesinas combinaron la tradición del panettone milanés y el pan dulce genovés con el gusto argentino por el agua de azahar, la miel del Litoral y el glaseado cítrico.',
        historicalContext:
          'Patrimonio gastronómico forjado entre 1860 y 1930 con la llegada de maestros panaderos a los pueblos ferroviarios y portuarios de Santa Fe.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Folio I · El cuaderno de la abuela (Esperanza, 1912)',
        heading: 'La medida exacta de la flor del naranjo',
        quoteOrSource: 'Manuscrito familiar conservado en la colonia agrícola de Esperanza, Santa Fe',
        body: '«Para que la masa salga tierna en las noches de calor de diciembre, dejar descansar el fermento cubierto con un lienzo de algodón limpio lejos de las corrientes de aire. Al incorporar la manteca y la miel, perfumar con una cucharadita de agua de azahar comprada en la botica: ni una gota de más, para que acompañe la cáscara de naranja sin taparla.»'
      },
      {
        tab: 'Folio II · El horno a leña de la esquina (Rosario, 1928)',
        heading: 'Las cintas de colores en la cuadra del panadero',
        quoteOrSource: 'Crónica de los antiguos hornos de ladrillo de barrio',
        body: '«En las vísperas de las fiestas, los vecinos que no tenían horno grande en sus casas traían sus moldes ya leudados a la panadería después de la última horneada de pan francés. Cada familia ataba una lanita de distinto color en la base del molde para reconocer su pan dulce cuando saliera dorado y humeante.»'
      },
      {
        tab: 'Folio III · El secreto de la guarda (Santa Fe de la Vera Cruz)',
        heading: 'Cómo conservar la humedad hasta la mañana del 25',
        quoteOrSource: 'Apunte de Don Julián sobre los maestros panaderos del Litoral',
        body: '«Una vez tibios, los panes dulces se envolvían en papel manteca y se guardaban dentro de grandes latas de galletitas junto con media manzana o una cáscara fresca de naranja. Así llegaban a la mesa de Navidad con la miga húmeda, elástica y perfumada.»'
      }
    ],
    contemplativeInvitation:
      'Desplegá los tres folios del antiguo recetario de panadería que Don Julián guarda en su biblioteca y descubrí las historias escritas a mano.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Fundación de las colonias agrícolas de Santa Fe a partir de 1856 y desarrollo de la industria molinera y panadera regional.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'El pan amasado con paciencia y perfumado para la fiesta como emblema universal de comunión y sustento compartido.'
      }
    ]
  },
  {
    id: 'dia-04',
    day: 4,
    storyTitle: 'Campanas entre las sierras: la luz anunciada en los claustros de Córdoba',
    treasureName: 'Campanilla de Bronce Colonial',
    treasureSubtitle: 'Pequeña campana fundida a mano que convoca a la oración al caer el sol',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(4),
    winterbourneIntro:
      '«Escuchá el eco suave que viene desde la capilla blanca de la izquierda. En las sierras de Córdoba, cuando el sol se esconde detrás de los cerros y se encienden los faroles de cal y piedra, el toque del Ángelus recuerda que la Navidad empezó con un anuncio silencioso.»',
    mainStory: [
      'Mucho antes de que suenen las campanas de la medianoche del 24 de diciembre, el relato bíblico de la Navidad se abre con un diálogo íntimo: el anuncio del ángel Gabriel a María en Nazaret, narrado en el primer capítulo del Evangelio según San Lucas. En la historia cultural argentina, ese pasaje encontró una resonancia especial en la provincia de Córdoba, cuyos valles serranos albergan capillas, estancias jesuíticas y conventos centenarios de muros blancos encalados.',
      'Desde el siglo XVII, en la Manzana Jesuítica de la ciudad de Córdoba y en las estancias de Alta Gracia, Santa Catalina, Jesús María, Caroya y La Candelaria, el ritmo de los días de diciembre estaba marcado por el bronce de los campanarios. Tres veces al día —al alba, al mediodía y cuando el sol de verano doraba las sierras al atardecer—, el toque del Ángelus invitaba a detener las labores por un instante para recordar aquel «Hágase en mí según tu palabra».',
      'En los antiguos talleres coloniales y en los coros de las iglesias cordobesas se conservaron partituras, cantorales iluminados y tallas policromadas donde artistas indígenas, criollos y europeos plasmaron la escena de la Anunciación con colores de tierras serranas. La luz de diciembre que entra oblicua por las ventanas profundas de adobe y piedra parece repetir cada tarde aquella misma promesa.',
      'En medio del vértigo de fin de año, la campanilla colonial de Córdoba nos propone un ejercicio olvidado: hacer una pausa cuando cae la tarde, respirar el aire fresco que baja de las sierras y abrir un espacio de silencio interior para escuchar.'
    ],
    symbolMeaning:
      'La campanilla de bronce colonial representa la voz clara que despierta la atención del alma, invitando a la serenidad y a la disponibilidad interior.',
    historicalCuriosity:
      'La Manzana y las Estancias Jesuíticas de Córdoba, declaradas Patrimonio de la Humanidad por la UNESCO en el año 2000, conservan campanarios y archivos musicales de los siglos XVII y XVIII donde se cantaban villancicos y motetes de Adviento.',
    worldChristmas: [
      {
        region: 'Córdoba (Sierras Chicas, Traslasierra y Capital)',
        traditionTitle: 'El repique de las capillas serranas al atardecer',
        description:
          'En pueblos serranos como Candonga, Tulumba, San Javier o Yacanto, las pequeñas capillas coloniales de muros blancos siguen convocando a los vecinos en las tardes de diciembre con sus campanas históricas.',
        historicalContext:
          'Arquitectura religiosa colonial cordobesa desarrollada entre los siglos XVII y XVIII a lo largo del antiguo Camino Real al Alto Perú.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Pergamino I · El Evangelio de Lucas (Lc 1, 26–38)',
        heading: 'El diálogo que inauguró la primera Navidad',
        quoteOrSource: 'Evangelio según San Lucas, capítulo 1',
        body: 'El relato de San Lucas sitúa el origen de la Navidad lejos de los palacios imperiales, en una pequeña aldea de Galilea llamada Nazaret. Allí el saludo «No temas, María» transforma la incertidumbre en confianza serena y abre el camino hacia Belén.'
      },
      {
        tab: 'Pergamino II · Los cantorales de Córdoba (Siglo XVIII)',
        heading: 'La música en las antiguas estancias serranas',
        quoteOrSource: 'Archivos históricos de las Estancias Jesuíticas de Córdoba',
        body: 'En los inventarios coloniales de las estancias cordobesas figuran órganos, arpas, violines y chirimías ejecutados por músicos locales que interpretaban piezas de Adviento y Navidad mientras el eco se extendía por los valles serranos.'
      },
      {
        tab: 'Pergamino III · La Capilla de Candonga (1762)',
        heading: 'Cal, piedra y silencio en las Sierras Chicas',
        quoteOrSource: 'Patrimonio Monumental de la Provincia de Córdoba',
        body: 'Construida como oratorio de la estancia de Santa Gertrudis y posta del Camino Real hacia el norte, su bóveda blanca rodeada de algarrobos y arroyos serranos sigue siendo uno de los refugios espirituales más bellos del diciembre cordobés.'
      }
    ],
    contemplativeInvitation:
      'Abrí los tres pergaminos iluminados de la capilla serrana para recorrer el texto bíblico, la historia musical de Córdoba y la arquitectura de sus oratorios.',
    references: [
      {
        category: 'Relato bíblico',
        detail:
          'Evangelio según San Lucas (1, 26–38): relato de la Anunciación en Nazaret.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (2000): Declaratoria de la Manzana y las Estancias Jesuíticas de Córdoba como Patrimonio Cultural de la Humanidad.'
      }
    ]
  },
  {
    id: 'dia-05',
    day: 5,
    storyTitle: 'La noche de los viñedos: el fruto de la tierra y el brindis en Cuyo',
    treasureName: 'Racimo y Copa de Cristal Cuyano',
    treasureSubtitle: 'Fruto madurado al sol de los Andes que celebra la gratitud por la cosecha',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(5),
    winterbourneIntro:
      '«Si mirás hacia la derecha del pueblo, al pie de los cerros, vas a ver las hileras verdes de los viñedos iluminadas por pequeñas luces. En Mendoza, diciembre es el mes en que los racimos empiezan a crecer bajo el sol andino alimentados por el agua pura del deshielo.»',
    mainStory: [
      'En la provincia de Mendoza, la Navidad transcurre en medio de un milagro agrícola: el desierto transformado en oasis gracias al agua que baja de las nieves eternas de la Cordillera de los Andes y corre murmurando por las acequias arboladas. En diciembre, las vides están en pleno esplendor verde, cubiertas de hojas anchas que dan sombra a los racimos jóvenes mientras el sol cuyano prepara la futura vendimia.',
      'Desde la antigüedad bíblica y mediterránea, la vid y el vino han sido símbolos universales de alegría, alianza y celebración fraterna. Cuando los primeros viñedos llegaron a Cuyo en el siglo XVI —originalmente cultivados junto a las capillas para proveer el vino de misa— y luego florecieron en el siglo XIX con el trabajo de criollos e inmigrantes italianos, españoles y franceses, la cultura de la vid se volvió parte inseparable de las fiestas de fin de año en toda la Argentina.',
      'En las bodegas familiares y en las casas mendocinas rodeadas de parrales, la víspera de Navidad tiene un ritual propio: bajar al sótano fresco o a la cava de adobe para elegir aquellas botellas guardadas con cariño para la noche del 24 y el mediodía del 25. No se trata solo de una bebida, sino del trabajo de todo un año condensado en una copa que se alza mirando a los seres queridos.',
      'Brindar en una noche cálida de diciembre, con la silueta azul del Aconcagua y del Cordón del Plata recortada contra las estrellas, es agradecer a la tierra y al cielo por los frutos compartidos y desear paz para el año que nace.'
    ],
    symbolMeaning:
      'El racimo de vid y la copa de brindis simbolizan el fruto de la paciencia, la alegría compartida en comunidad y la bendición del trabajo humano unido a la naturaleza.',
    historicalCuriosity:
      'Las primeras cepas de vid ingresaron al territorio argentino a mediados del siglo XVI desde Chile y el Alto Perú hacia Santiago del Estero y Cuyo, conducidas por sacerdotes y colonos para celebrar la liturgia.',
    worldChristmas: [
      {
        region: 'Mendoza (Luján de Cuyo, Maipú, Valle de Uco y San Rafael)',
        traditionTitle: 'La mesa navideña junto a las acequias y los parrales cuyanos',
        description:
          'En los hogares mendocinos, las cenas de diciembre se sirven bajo el fresco de los parrales domésticos, acompañadas por frutas de estación —damascos, duraznos y cerezas recién cosechadas— y vinos de guarda familiar.',
        historicalContext:
          'Cultura de oasis y vitivinicultura andina desarrollada en Mendoza desde el período colonial y expandida a fines del siglo XIX.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá en el mapa interactivo las tradiciones de las distintas regiones argentinas y los frutos que cada provincia aporta a la mesa navideña.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Historia de la vitivinicultura cuyana desde el siglo XVI y el sistema de riego por acequias heredado de la cultura Huarpe.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'El brindis familiar de Navidad como gesto ancestral de comunión, memoria de los ausentes y bendición para los presentes.'
      }
    ]
  },
  {
    id: 'dia-06',
    day: 6,
    storyTitle: 'San Nicolás bajo el sol de Cuyo y los juguetes de madera de la infancia',
    treasureName: 'Caballito de Madera Tallada',
    treasureSubtitle: 'Juguete artesanal pintado a mano que evoca la generosidad secreta',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(6),
    winterbourneIntro:
      '«Un 6 de diciembre como hoy se recuerda en todo el mundo a San Nicolás de Bari, aquel obispo generoso que dejaba regalos en secreto. Al mirar la galería colonial de San Juan, pienso en los juguetes sencillos de madera y hojalata que nos esperaban en los zapatos cuando éramos chicos.»',
    mainStory: [
      'La fecha del 6 de diciembre guarda desde hace diecisiete siglos la memoria de Nicolás de Mira (venerado también como San Nicolás de Bari), un obispo del siglo IV famoso por su bondad silenciosa hacia los necesitados y los niños. Cuenta la antigua tradición que, enterado de la desesperación de un vecino empobrecido que no podía sostener a sus tres hijas, Nicolás se acercó de noche a su ventana y dejó caer tres pequeñas bolsas con monedas de oro sin revelar jamás su nombre.',
      'En la Argentina, la figura de San Nicolás tiene una historia profunda y entrañable: da nombre a ciudades históricas como San Nicolás de los Arroyos y es el santo patrono de la provincia de La Rioja, mientras que en los valles soleados de San Juan y en los pueblos del interior su espíritu de generosidad anónima se fundió con las costumbres navideñas de nuestras familias.',
      'Si cerramos los ojos y volvemos a las Navidades argentinas de décadas pasadas, descubrimos que la verdadera magia no dependía del lujo de los regalos, sino del amor con que habían sido preparados. En muchas casas de pueblo, los abuelos o los carpinteros vecinos pasaban las tardes de principios de diciembre en el galpón del fondo lijando a escondidas un caballito de madera, un camioncito pintado a pincel o una cuna de mimbre para las muñecas.',
      'Dejar los zapatos bien lustrados junto a la ventana o al pie del pesebre en las noches de diciembre era un acto de fe infantil en la bondad del mundo. Hoy, rescatar ese espíritu de San Nicolás significa volver a regalar desde la sencillez y el afecto sincero.'
    ],
    symbolMeaning:
      'El juguete artesanal de madera simboliza el regalo hecho con tiempo y dedicación: la generosidad que no busca aplausos sino despertar una sonrisa.',
    historicalCuriosity:
      'Durante la primera mitad del siglo XX, talleres artesanales argentinos de madera y hojalata litografiada producían juguetes emblemáticos que hoy se conservan como piezas de museo en colecciones históricas del país.',
    worldChristmas: [
      {
        region: 'San Juan (Valles de Tulum, Jáchal y Calingasta)',
        traditionTitle: 'Las artesanías en madera y los zapatos junto a la galería',
        description:
          'En los hogares sanjuaninos, la brisa tibia que baja tras los días de sol radiante acompaña la tradición de dejar los zapatos infantiles bajo la galería de adobe a la espera de las sorpresas navideñas.',
        historicalContext:
          'Herencia hispano-criolla del regalo nocturno vinculada tanto a la tradición de San Nicolás como al Niño Dios y los Reyes Magos.'
      }
    ],
    interactiveType: 'discover_coins',
    contemplativeInvitation:
      'Descubrí los tres tesoros dorados de generosidad ocultos en el cofre interactivo de Don Julián y conocé el origen histórico de los regalos navideños.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Memoria histórica y litúrgica de San Nicolás de Mira (c. 270–343), celebrada el 6 de diciembre.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'La dádiva anónima como origen ético y espiritual de la costumbre de entregar obsequios en Navidad.'
      }
    ]
  },
  {
    id: 'dia-07',
    day: 7,
    storyTitle: 'Faroles en el Camino Real: las postas serranas y el encuentro en San Luis',
    treasureName: 'Farol de Posta Serrana',
    treasureSubtitle: 'Lámpara de hierro y vidrio templado que guía al viajero en la noche',
    pageLayout: 'cartographer_ledger',
    villageLocation: loc(7),
    winterbourneIntro:
      '«Vení, acercate al segundo arco de la galería donde brilla ese farol antiguo. En los caminos serranos de San Luis, cuando un viajero divisaba a lo lejos una luz encendida en la galería de una posta, sabía que había llegado a puerto seguro: había agua fresca, pan y abrigo.»',
    mainStory: [
      'La geografía de la Argentina es inmensa, y por eso nuestra historia navideña está atravesada por la emoción del viaje y del reencuentro. En el corazón del país, la provincia de San Luis fue desde los tiempos virreinales e independentistas una tierra de postas y encrucijadas: el paso obligado del antiguo Camino Real que unía Buenos Aires con Cuyo y Chile, al pie de las sierras de San Luis y de los Comechingones.',
      'En aquellas antiguas postas de paredes anchas de adobe y techos de teja o paja embarrada, era costumbre colgar un farol encendido bajo el alero de la galería apenas caía la noche. Esa pequeña llama visible a leguas de distancia entre la oscuridad del monte de chañares y algarrobos cumplía una promesa sagrada: avisar a los jinetes, arrieros y familias en carruaje que allí había una puerta abierta donde descansar.',
      'Con el paso de los siglos, los caminos de tierra se transformaron en rutas y vías férreas, pero diciembre en la Argentina sigue siendo el mes de las valijas preparadas con ilusión, de los kilómetros recorridos para abrazar a los padres o a los abuelos en el pueblo natal, y de la luz del porche o de la galería que queda encendida esperando a los que están por llegar.',
      'El relato del nacimiento de Jesús en Belén transcurre también en medio de un viaje y de la búsqueda de posada en la noche. Encender un farol en nuestra ventana cada diciembre es recordar que el hogar verdadero se construye saliendo al encuentro del otro.'
    ],
    symbolMeaning:
      'El farol de posta serrana simboliza la guía fiel en medio de la noche, la espera afectuosa de la familia y la casa que permanece iluminada para recibir a los suyos.',
    historicalCuriosity:
      'Las postas históricas del Camino Real en San Luis y Córdoba estaban separadas entre sí por cuatro a seis leguas (unos 20 a 30 kilómetros), la distancia que los caballos podían recorrer antes de necesitar descanso y agua fresca.',
    worldChristmas: [
      {
        region: 'San Luis (Sierras de San Luis, Carolina y Merlo)',
        traditionTitle: 'El farol encendido en la galería y las hierbas aromáticas serranas',
        description:
          'En los pueblos serranos puntanos, las galerías iluminadas con faroles cálidos se perfuman en diciembre con peperina, cedrón y poleo recién recolectados junto a los arroyos.',
        historicalContext:
          'Tradición hospitalaria de las postas cuyanas y serranas nacida en el siglo XVIII a lo largo de la ruta hacia Mendoza y San Juan.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Crónica I · Las postas del Camino Real (1785)',
        heading: 'La luz que se veía a dos leguas en la travesía',
        quoteOrSource: 'Relatos de viajeros del Camino Real entre el Río de la Plata y Cuyo',
        body: '«Cuando la noche cerraba sobre los montes puntanos y sólo quedaba el brillo de las estrellas australes, el maestro de posta mandaba encender el farol de sebo o aceite en el horcón principal de la galería. Ningún viajero que llamara a esa puerta en vísperas de Navidad quedaba sin su plato caliente ni su jarro de agua fresca de pozo.»'
      },
      {
        tab: 'Crónica II · Las cartas de diciembre',
        heading: 'El aviso de llegada para las fiestas',
        quoteOrSource: 'Archivo epistolar familiar de Don Julián',
        body: '«Querida madre: si Dios quiere estaremos llegando en el coche del día 23 por la tarde. No se ponga en gastos grandes; con que nos espere el mate con peperina bajo la galería y el pan casero recién sacado del horno ya tendremos la mejor Navidad del mundo.»'
      },
      {
        tab: 'Crónica III · El símbolo del umbral iluminado',
        heading: 'La luz que aguarda en la ventana',
        quoteOrSource: 'Reflexión de Rincón Zen – Espacios Liminales',
        body: '«Todo umbral iluminado es un espacio liminal entre el camino y el abrazo. Dejar una luz encendida en el patio o en el balcón durante las noches de diciembre es decirle a la vida que seguimos esperando con el corazón abierto.»'
      }
    ],
    contemplativeInvitation:
      'Leé las tres crónicas de viajeros y cartas de diciembre guardadas en el cuaderno de ruta de las postas serranas.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Sistema colonial de postas reales establecido en el Virreinato del Río de la Plata en la segunda mitad del siglo XVIII.'
      },
      {
        category: 'Relato bíblico',
        detail:
          'El viaje de José y María desde Nazaret hasta Belén y la búsqueda de posada (Evangelio según San Lucas 2, 1–7).'
      }
    ]
  },
  {
    id: 'dia-08',
    day: 8,
    storyTitle: 'El 8 de diciembre en la Argentina: el día en que se arma el arbolito',
    treasureName: 'Flor de Jacarandá y Estrella del Árbol',
    treasureSubtitle: 'El ritual familiar argentino que une la fe mariana con las flores de diciembre',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(8),
    winterbourneIntro:
      '«¡Hoy es 8 de diciembre! Preguntale a cualquier argentino qué se hace este día y te va a contestar sin dudar: hoy se saca la caja con los adornos, se desenredan las lucecitas y se arma en familia el arbolito y el pesebre. Mirá los jacarandás en flor de Tucumán brillando con las primeras guirnaldas.»',
    mainStory: [
      'Si hay una fecha que marca el comienzo oficial de la Navidad en cada rincón de la República Argentina, esa es el 8 de diciembre. A diferencia de otros países donde el árbol se decora recién en la víspera del 24 o después de fines de noviembre, en la Argentina el armado del arbolito y del pesebre está indisolublemente unido al Día de la Inmaculada Concepción de María, feriado nacional y jornada de profunda tradición familiar.',
      'En Tucumán —el «Jardín de la República»—, el 8 de diciembre se vive rodeado de un paisaje deslumbrante: las copas lilas de los jacarandás, el perfume embriagador de los azahares de los limoneros y las primeras flores rojas del ceibo y del lapacho. En las casas tucumanas, como en las de todo el país, la tarde del día 8 es el momento de bajar del altillo o del armario las cajas donde durmieron todo el año las esferas de colores, las guirnaldas y las figuritas del pesebre.',
      'La historia del árbol de Navidad en nuestro territorio tiene además un capítulo pionero documentado: ya en diciembre de 1807 y luego en la década de 1820, familias británicas e irlandesas residentes en Buenos Aires y más tarde los inmigrantes centroeuropeos e italianos introdujeron la costumbre del árbol decorado, que se entrelazó rápidamente con la tradición hispano-criolla del pesebre al pie del tronco.',
      'Armar el arbolito el 8 de diciembre con los hijos o los nietos —recordando de quién era cada adorno antiguo y colocando el pesebre debajo con el Niño guardado hasta la medianoche del 24— es el verdadero pórtico emocional de nuestra Navidad.'
    ],
    symbolMeaning:
      'El árbol encendido el 8 de diciembre junto a las flores de jacarandá y azahar simboliza el puente entre las generaciones: cada adorno colgado guarda la memoria de una Navidad vivida en familia.',
    historicalCuriosity:
      'En la Argentina existe una regla no escrita en millones de hogares: el arbolito se arma puntualmente el 8 de diciembre (Día de la Virgen) y se desarma el 6 o el 8 de enero, tras el paso de los Reyes Magos.',
    worldChristmas: [
      {
        region: 'Tucumán y Noroeste Argentino',
        traditionTitle: 'El pesebre al pie del árbol entre flores de verano',
        description:
          'En Tucumán y en todo el norte argentino, el árbol decorado nunca está solo: a su base se extiende el pesebre familiar rodeado de musgo, piedras de cerro, ramitas frescas y flores de estación.',
        historicalContext:
          'Síntesis cultural argentina entre la devoción mariana del 8 de diciembre, el pesebre hispano-andino y el árbol navideño introducido en el siglo XIX.'
      }
    ],
    interactiveType: 'contemplative_seal',
    contemplativeInvitation:
      'Estampá el sello dorado del 8 de diciembre en el libro de Don Julián para dejar inaugurado simbólicamente el arbolito y el pesebre de nuestro pueblo.',
    references: [
      {
        category: 'Tradición religiosa',
        detail:
          'Solemnidad de la Inmaculada Concepción de María (8 de diciembre), fecha adoptada en la Argentina e Italia para el armado familiar del árbol y del pesebre.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Registros del siglo XIX sobre los primeros árboles de Navidad decorados en el Río de la Plata y su adopción popular en todo el país.'
      }
    ]
  },
  {
    id: 'dia-09',
    day: 9,
    storyTitle: 'Guitarras y bombos en la noche cálida: los villancicos de Salta',
    treasureName: 'Guitarra Criolla y Bombo Legüero',
    treasureSubtitle: 'El latido folklórico que transforma el villancico en oración de nuestra tierra',
    pageLayout: 'antiquarian_folio',
    villageLocation: loc(9),
    winterbourneIntro:
      '«Acercate a ese balcón colonial de madera tallada. ¿Escuchás ese rasgueo de guitarra criolla acompañado por el latido profundo del bombo legüero? En Salta, la Navidad se canta con ritmo de zamba, de bailecito y de villancico norteño bajo las estrellas.»',
    mainStory: [
      'La Navidad argentina posee uno de los tesoros musicales más ricos y originales de América Latina: el cancionero folklórico navideño. Mientras en otros lugares los villancicos suenan a campanas de trineo, en la provincia de Salta y en todo el noroeste argentino el nacimiento de Jesús se celebra con guitarra criolla, bombo legüero, charango y quena, en melodías que brotan directamente del paisaje de los valles y cerros.',
      'Desde la época colonial, las familias salteñas conservaron los antiguos romances y coplas navideñas españolas, pero con el correr de las generaciones el oído criollo e indígena les imprimió los ritmos de la tierra. En los patios de Salta capital, de Cafayate, de Cachi y de San Carlos, durante las nueve noches previas a la Navidad se reza y se canta la Novena del Niño Dios: los vecinos y los chicos del barrio se reúnen frente al pesebre familiar para entonar villancicos tradicionales acompañados por guitarras y cajas.',
      'Grandes poetas y músicos salteños del siglo XX —como Jaime Dávalos, Eduardo Falú, Gustavo «Cuchi» Leguizamón, Juan Carlos Dávalos y Los Chalchaleros— llevaron esa sensibilidad navideña del norte a toda la Argentina. Sus poesías describen a un Niño Jesús que nace entre pastores de poncho, cerros colorados y estrellas calchaquíes.',
      'Escuchar una guitarra criolla punteando un villancico en la penumbra tibia de una galería salteña demuestra que la fe y la belleza hablan siempre con el acento del lugar donde se ama.'
    ],
    symbolMeaning:
      'La guitarra criolla y el bombo legüero simbolizan la identidad musical argentina puesta al servicio del misterio navideño: la madera y el cuero que cantan la alegría del pueblo.',
    historicalCuriosity:
      'El musicólogo argentino Juan Alfonso Carrizo recopiló en sus monumentales Cancioneros Populares de Salta, Jujuy, Tucumán, Catamarca y La Rioja cientos de coplas y villancicos tradicionales transmitidos oralmente desde los siglos XVII y XVIII.',
    worldChristmas: [
      {
        region: 'Salta (Valles Calchaquíes y Valle de Lerma)',
        traditionTitle: 'Las novenas cantadas y los coros de niños en los patios',
        description:
          'Entre el 16 y el 24 de diciembre, los patios salteños abren sus puertas para que los niños del barrio canten villancicos frente al pesebre, recibiendo al final jugo fresco, masas caseras y empanadillas dulces.',
        historicalContext:
          'Tradición documentada en los cancioneros folklóricos del Noroeste Argentino por Juan Alfonso Carrizo y Carlos Vega en la primera mitad del siglo XX.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Cancionero I · Las coplas del Niño en los Valles',
        heading: 'La tradición oral recopilada por Juan Alfonso Carrizo',
        quoteOrSource: 'Cancionero Popular de Salta (1933)',
        body: 'En los valles salteños, los pastores y cantores populares conservaron durante más de tres siglos cuartetas octosílabas donde se le ofrecen al Niño recién nacido dones propios de la tierra: un corderito blanco, miel de los montes, quesillos frescos y flores de cardón.'
      },
      {
        tab: 'Cancionero II · Jaime Dávalos y la poesía navideña salteña',
        heading: 'El pesebre con paisaje de cerros y algarrobos',
        quoteOrSource: 'Patrimonio poético y musical de Salta (Siglo XX)',
        body: 'Los grandes poetas salteños renovaron el villancico argentino al situar la Nochebuena bajo el cielo del trópico de Capricornio: allí los Reyes Magos bajan por las cuestas pedregosas guiados por el lucero del alba y los pastores tocan la quena junto al río.'
      },
      {
        tab: 'Cancionero III · Los instrumentos del villancico criollo',
        heading: 'Madera de algarrobo, parche de cuero y cuerdas',
        quoteOrSource: 'Archivo musical de Don Julián',
        body: 'A diferencia del órgano europeo, el villancico criollo se sostiene sobre el diálogo entre el rasgueo rítmico de la guitarra de seis cuerdas y el golpe grave en el aro y el parche del bombo legüero, cuyo sonido puede oírse a leguas en el silencio de la noche.'
      }
    ],
    contemplativeInvitation:
      'Consultá los tres pliegos del Cancionero Folklórico Navideño de Salta para conocer la historia de sus coplas, poetas e instrumentos.',
    references: [
      {
        category: 'Patrimonio musical argentino',
        detail:
          'Juan Alfonso Carrizo (1933): Cancionero Popular de Salta, relevamiento documental de romances y villancicos tradicionales del Noroeste.'
      },
      {
        category: 'Leyenda y folclore',
        detail:
          'La Novena del Niño Dios cantada con guitarra y bombo en los hogares y capillas de los Valles Calchaquíes.'
      }
    ]
  },
  {
    id: 'dia-10',
    day: 10,
    storyTitle: 'Adoraciones entre cardones: el Huachitorito y las cintas de Jujuy',
    treasureName: 'Quena y Charango de la Quebrada',
    treasureSubtitle: 'Instrumentos andinos que acompañan la danza de los pastores frente al pesebre',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(10),
    winterbourneIntro:
      '«Mirá hacia los cerros colorados con cardones que abrazan nuestro pueblo. En la Quebrada de Humahuaca y en toda la provincia de Jujuy, la Navidad no solo se canta: se baila frente al pesebre trenzando cintas de colores al compás del Huachitorito.»',
    mainStory: [
      'En la provincia de Jujuy —desde San Salvador y los valles hasta Tilcara, Purmamarca, Maimará, Humahuaca y la Puna—, la Navidad es una fiesta comunitaria que inunda las calles de música, color y devoción. Allí, el pesebre no es un simple adorno estático: es el centro vivo de las llamadas «adoraciones», donde grupos de niños y jóvenes conocidos como «pastorcitos» recorren los barrios bailando al son de quenas, sikus, charangos, violines y redoblantes.',
      'El himno indiscutido de estas celebraciones norteñas es el «Huachitorito», uno de los villancicos folklóricos más famosos y queridos de la Argentina. Con su ritmo vivaz de bailecito andino y su estribillo entrañable («Al Niño Dios le llevamos / un ponchito de color, / un chulito muy serrano, / zapatitos de algodón... / ¡Huachi-torito, torito del corralito!»), la canción expresa con ternura infinita cómo el pueblo abriga a Jesús recién nacido con sus propias prendas andinas.',
      'Junto al canto se despliega en Jujuy la danza tradicional del palo de cintas frente al pesebre: los adoradores sostienen largas cintas de colores sujetas a un mástil y, mientras giran danzando al compás de la música, van tejiendo y destejiendo una trenza multicolor que simboliza la unión de toda la comunidad alrededor del Niño.',
      'Ver bailar a los pastorcitos jujeños bajo el cielo azul profundo de la Quebrada nos enseña que la alegría espiritual también se expresa con el cuerpo entero y en comunidad.'
    ],
    symbolMeaning:
      'La quena y el charango simbolizan la ofrenda humilde y alegre del mundo andino: la caña y la madera que transforman el viento de la montaña en alabanza.',
    historicalCuriosity:
      'En Tilcara y Humahuaca existen familias que custodian «Niños Dios» centenarios de madera o pasta policromada; las bandas de sikuris y cuadrillas de pastorcitos ensayan desde fines de noviembre los pasos de adoración y el trenzado de cintas.',
    worldChristmas: [
      {
        region: 'Jujuy (Quebrada de Humahuaca y Puna)',
        traditionTitle: 'El baile de las cintas y las cuadrillas de pastorcitos adoradores',
        description:
          'Durante diciembre y hasta el Día de Reyes, las cuadrillas de adoradores visitan los pesebres de las casas jujeñas realizando figuras coreográficas como la trenza, el remolino y la canasta en honor al Niño Jesús.',
        historicalContext:
          'Patrimonio cultural vivo de la Quebrada de Humahuaca (declarada Paisaje Cultural de la Humanidad por la UNESCO en 2003).'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá en el mapa cultural de Don Julián las tradiciones navideñas del Noroeste y de cada región de nuestro país.',
    references: [
      {
        category: 'Patrimonio musical argentino',
        detail:
          'El «Huachitorito», villancico tradicional del norte argentino en ritmo de bailecito, difundido nacionalmente por recopiladores y conjuntos folklóricos en el siglo XX.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (2003): Declaratoria de la Quebrada de Humahuaca (Jujuy) como Patrimonio Cultural y Natural de la Humanidad.'
      }
    ]
  },
  {
    id: 'dia-11',
    day: 11,
    storyTitle: 'Bajo la sombra del algarrobo: vidalas navideñas de Santiago del Estero',
    treasureName: 'Caja Vidala y Vaina de Algarrobo',
    treasureSubtitle: 'El canto ancestral de la Madre de Ciudades entre el monte y el río Dulce',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(11),
    winterbourneIntro:
      '«En esa casa de adobe color ocre que ves junto a la calle empedrada se respira el alma de Santiago del Estero, nuestra Madre de Ciudades. Allí la Navidad huele a algarroba madura, a pan casero en horno de barro y a vidalas cantadas en castellano y en quichua.»',
    mainStory: [
      'Fundada en 1553, Santiago del Estero es la ciudad más antigua del territorio argentino, el punto desde donde partieron las expediciones que fundaron gran parte de las capitales del norte y del centro del país. En los patios de tierra barrida del monte santiagueño, a la sombra fresca del algarrobo blanco —a quien los antiguos llamaban reverencialmente «el Árbol» por excelencia—, diciembre tiene una musicalidad y una hondura espiritual únicas.',
      'En diciembre maduran las vainas doradas del algarrobo, con las que desde tiempos prehispánicos y coloniales se elaboran la harina dulce de algarroba, el patay y la aloja fresca para las fiestas. Alrededor de los pesebres armados bajo el alero de los ranchos y casonas, los cantores santiagueños entonan vidalas navideñas y villancicos bilingües donde el castellano se entrelaza dulcemente con el quichua santiagueño ("Runa Simi"), lengua viva que late en el corazón de la provincia.',
      'Autores fundamentales de la cultura santiagueña —como Andrés Chazarreta, don Sixto Palavecino, Homero Manzi, los Hermanos Ábalos y Cristóforo Juárez— rescataron y compusieron villancicos, chacareras y vidalas dedicadas a la Nochebuena en el monte. En esos versos, el Niño Dios duerme en una cunita de quebracho y mistol mientras el violín sachero y la caja vidalera lo arrullan bajo el calor estival.',
      'La Navidad santiagueña nos recuerda nuestras raíces más antiguas: la sabiduría de una tierra que sabe transformar la austeridad del monte en fiesta, poesía y hospitalidad sin límites.'
    ],
    symbolMeaning:
      'La caja vidalera y el fruto del algarrobo simbolizan la raíz profunda de la tierra argentina: la memoria ancestral que alimenta el cuerpo con su fruto y el alma con su canto.',
    historicalCuriosity:
      'El patriarca del folklore argentino, el santiagueño Andrés Chazarreta (1876–1960), recopiló a comienzos del siglo XX antiguos villancicos y danzas de adoración que las familias santiagueñas conservaban desde el siglo XVII.',
    worldChristmas: [
      {
        region: 'Santiago del Estero (Río Dulce, Salavina y Loreto)',
        traditionTitle: 'Los villancicos en quichua santiagueño y el pesebre de monte',
        description:
          'En comunidades rurales y urbanas de Santiago del Estero se cantan coplas al Niño Jesús combinando versos en quichua y castellano, acompañados por violín sachero, guitarra y bombo.',
        historicalContext:
          'Permanencia histórica del quichua santiagueño y del cancionero religioso popular en la diócesis y ciudad más antigua de la Argentina (siglo XVI).'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Recorré el mapa interactivo de las regiones argentinas y descubrí cómo el monte santiagueño celebra la llegada de la Navidad.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Santiago del Estero (1553), primera ciudad permanente fundada en territorio argentino y cuna histórica de las misiones y tradiciones del norte.'
      },
      {
        category: 'Patrimonio musical argentino',
        detail:
          'Recopilaciones folklóricas de Andrés Chazarreta y tradición poético-musical bilingüe (quichua-castellano) de Santiago del Estero.'
      }
    ]
  },
  {
    id: 'dia-12',
    day: 12,
    storyTitle: 'El pesebre de arcilla roja y el Tinkunaco de La Rioja',
    treasureName: 'Pesebre Artesanal de Arcilla',
    treasureSubtitle: 'Figuras modeladas en barro cocido que celebran la paz y el encuentro',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(12),
    winterbourneIntro:
      '«Hoy quiero detenerme con vos frente a esta lámina tan especial. Así como en 1223 San Francisco de Asís armó en Greccio el primer pesebre viviente de la historia, en La Rioja esa semilla franciscana dio a luz los pesebres de arcilla roja y la emocionante ceremonia del Tinkunaco.»',
    mainStory: [
      'La historia universal del pesebre navideño nació en la Nochebuena de 1223 en Greccio, Italia, cuando San Francisco de Asís quiso representar con sencillez palpable la humildad del nacimiento de Jesús en Belén. Tres siglos y medio más tarde, en las Pascuas de 1593, otro franciscano —San Francisco Solano— protagonizó en tierra riojana un acontecimiento histórico que marcó para siempre la Navidad y el fin de año en la provincia de La Rioja.',
      'Frente a un inminente enfrentamiento armado entre los conquistadores españoles y los pueblos originarios diaguitas, la mediación pacífica y el violín de Francisco Solano lograron un acuerdo de paz sellado alrededor de la figura del Niño Jesús, proclamado como «Niño Dios Alcalde» (autoridad suprema de paz y justicia). De aquel suceso histórico nació el Tinkunaco —palabra quechua que significa «encuentro»—, celebrado cada 31 de diciembre al mediodía bajo el sol ardiente de La Rioja, donde San Nicolás de Bari se inclina tres veces ante el Niño Alcalde.',
      'Ese profundo amor riojano por el Niño Dios se refleja también en las manos de sus alfareros y artesanos. En los barrios y pueblos al pie del Velasco y del Famatina, cada diciembre se modelan con arcilla colorada de la tierra pesebres criollos donde María, José y los pastores visten tejidos norteños y están rodeados de tinajas, cabritos y cardones.',
      'El pesebre de barro riojano nos deja una enseñanza luminosa: cuando colocamos al Niño en el centro, las divisiones ceden lugar al Tinkunaco, el verdadero encuentro entre hermanos.'
    ],
    symbolMeaning:
      'El pesebre de arcilla roja simboliza la paz nacida de la humildad: la tierra misma modelada por manos artesanas para recibir la luz del nacimiento.',
    historicalCuriosity:
      'Durante el Tinkunaco riojano se entona aún hoy el «Año Nuevo Pacari», un antiquísimo himno del siglo XVI cantado en lengua quechua que celebra al Niño Jesús como lucero del alba que trae la paz.',
    worldChristmas: [
      {
        region: 'La Rioja (Capital, Chilecito y Valles del Famatina)',
        traditionTitle: 'Los pesebres riojanos, las Pacotas y el Tinkunaco',
        description:
          'Durante diciembre, grupos de cantores llamados «Pacotas» visitan de noche los pesebres artesanales de los barrios riojanos entonando villancicos con guitarra y caja, preparando el espíritu para la Navidad y el Tinkunaco.',
        historicalContext:
          'Tradición histórica documentada en La Rioja desde 1593, nacida del encuentro entre la espiritualidad franciscana y el pueblo diaguita.'
      }
    ],
    interactiveType: 'nativity_explorer',
    contemplativeInvitation:
      'Explorá los cinco puntos interactivos del pesebre criollo para descubrir la historia de Greccio, el Tinkunaco riojano y el simbolismo de cada figura.',
    illustrationUrl: '/src/assets/images/argentine_pesebre_quebrada_plate_1796224640735.jpg',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Primer pesebre de San Francisco de Asís en Greccio (1223) y origen histórico del Tinkunaco en La Rioja (1593) con el himno quechua Año Nuevo Pacari.'
      },
      {
        category: 'Tradición religiosa',
        detail:
          'Ceremonia del Encuentro (Tinkunaco) entre el Niño Dios Alcalde y San Nicolás de Bari en la Catedral de La Rioja.'
      }
    ]
  },
  {
    id: 'dia-13',
    day: 13,
    storyTitle: 'El telar y la luz de Santa Lucía en los valles de Catamarca',
    treasureName: 'Manto Tejido en Telar Criollo',
    treasureSubtitle: 'Urdimbre artesanal de lana y algodón que abriga la cuna de la Nochebuena',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(13),
    winterbourneIntro:
      '«Un 13 de diciembre, día de Santa Lucía —protectora de la vista y de la luz—, quiero invitarte al puesto de telares de la plaza. En Catamarca, las tejedoras necesitan buena luz para cruzar hilo por hilo los mantos y ponchos que son orgullo de nuestra tierra.»',
    mainStory: [
      'El 13 de diciembre la tradición cristiana conmemora a Santa Lucía, cuyo nombre proviene del latín "lux" («luz»). En numerosos pueblos de la Argentina —desde los santuarios de Corrientes, San Juan y Buenos Aires hasta los valles de Catamarca—, Santa Lucía es venerada como protectora de los ojos y de todos aquellos oficios artesanales que requieren una mirada paciente y luminosa.',
      'En la provincia de Catamarca —tierra de Belén, Santa María, Londres y Tinogasta, reconocida como la «Capital Nacional del Poncho»—, el arte del telar criollo es una herencia sagrada transmitida de madres a hijas durante siglos. Bajo la sombra fresca de los nogales y las galerías de adobe, las teleras catamarqueñas hilan a mano la lana de oveja, de llama o de vicuña, la tiñen con tintes naturales de cáscara de nuez, jarilla y cochinilla, y tejen al compás rítmico de la pala de madera.',
      'Cuando llega diciembre, muchas tejedoras de los valles catamarqueños preparan un pequeño lienzo, un camino de mesa o una mantita tejida especialmente para vestir el altar del pesebre familiar en la Nochebuena. Cada hebra cruzada en la urdimbre lleva horas de silencio, oración y cariño.',
      'La luz de Santa Lucía y el telar catamarqueño nos recuerdan que las cosas más valiosas de la vida —los vínculos, la paz familiar, la fe— se tejen igual que un manto artesanal: hebra por hebra, con paciencia y a plena luz.'
    ],
    symbolMeaning:
      'El manto tejido en telar criollo simboliza el abrigo fraterno, la paciencia artesanal y la trama que une a todas las vidas de una familia en un mismo diseño.',
    historicalCuriosity:
      'Los ponchos y tejidos artesanales de Belén (Catamarca) han sido distinguidos internacionalmente a lo largo de la historia por la fineza de su hilado manual, capaz de pasar entero por el aro de un anillo.',
    worldChristmas: [
      {
        region: 'Catamarca (Belén, Londres y Valle Central)',
        traditionTitle: 'Los tejidos de telar para el altar del Niño y la fiesta de la luz',
        description:
          'En los hogares catamarqueños, el pesebre familiar se apoya sobre mantas o caminos tejidos en telar criollo con guardas tradicionales, iluminados por velas de cera en la novena navideña.',
        historicalContext:
          'Tradición textil prehispánica y colonial de los valles catamarqueños, preservada ininterrumpidamente hasta nuestros días.'
      }
    ],
    interactiveType: 'advent_wreath_candles',
    contemplativeInvitation:
      'Encendé las cuatro luminarias de Santa Lucía en el módulo interactivo y contemplá el simbolismo de la claridad que guía las manos artesanas.',
    references: [
      {
        category: 'Tradición religiosa',
        detail:
          'Memoria litúrgica de Santa Lucía de Siracusa (13 de diciembre), patrona de la vista y de los oficios manuales.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Patrimonio textil artesanal de Belén y los valles de Catamarca, cuna histórica del telar criollo en la Argentina.'
      }
    ]
  },
  {
    id: 'dia-14',
    day: 14,
    storyTitle: 'El Niño Rupá y el chamamé de las luces en Corrientes',
    treasureName: 'Flor de Mburucuyá y Acordeón',
    treasureSubtitle: 'La cuna guaraní perfumada con flores de verano y melodías del Paraná',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(14),
    winterbourneIntro:
      '«Mirá ese muro blanco cubierto de jazmines y pasionarias. En Corrientes la Navidad tiene un nombre guaraní lleno de ternura: Niño Rupá, que significa literalmente "la cuna del Niño". Allí el pesebre se arma con hojas verdes del monte, flores frescas y música de chamamé.»',
    mainStory: [
      'En el corazón del Litoral argentino, la provincia de Corrientes conserva una de las expresiones navideñas más poéticas de nuestra cultura: el "Niño Rupá". En lengua guaraní —idioma oficial de la provincia junto con el castellano—, "rupá" significa «cuna» o «lecho». Así llaman las familias correntinas al pesebre que se prepara en las galerías y salas perfumadas por la brisa tibia del río Paraná y de los esteros del Iberá.',
      'A diferencia de los pesebres invernales que imitan la nieve con algodón, el "Niño Rupá" correntino celebra con orgullo la naturaleza exuberante del verano subtropical. Las familias arman una pequeña gruta o enramada utilizando ramas frescas de sauce o espartillo, hojas de palmera, flores de mburucuyá (pasionaria), jazmines del Paraguay, claveles del aire y frutas maduras de la huerta —sandías, melones, naranjas y espigas de maíz— colocadas como ofrenda al pie del Niño Dios.',
      'Cuando llega la noche, frente a esa cuna florida suenan las guitarras y el acordeón de dos hileras o el bandoneón entonando un chamamé suave, casi en susurro, como una canción de cuna litoraleña. En el universo guaraní y correntino, la música y la oración son una misma cosa: se reza cantando y se honra a Dios con la belleza viva de la creación.',
      'El "Niño Rupá" nos enseña que cada tierra tiene derecho a ofrecerle al Niño su propio paisaje: un pesebre que huele a flor de mburucuyá, a río y a verano.'
    ],
    symbolMeaning:
      'La flor de mburucuyá y el acordeón litoraleño simbolizan la síntesis cultural hispano-guaraní: la naturaleza en flor convertida en cuna y la música como ofrenda del corazón.',
    historicalCuriosity:
      'El Chamamé fue declarado por la UNESCO en diciembre de 2020 como Patrimonio Cultural Inmaterial de la Humanidad, destacando su papel en las celebraciones familiares, religiosas y comunitarias del Litoral argentino.',
    worldChristmas: [
      {
        region: 'Corrientes (Cuenca del Paraná y Esteros del Iberá)',
        traditionTitle: 'El pesebre florido del Niño Rupá y las ofrendas de frutas de verano',
        description:
          'Los niños correntinos visitan los pesebres de los vecinos para saludar al Niño Dios entre flores frescas y frutas de estación, recibiendo dulces cítricos, chipá y refrescos.',
        historicalContext:
          'Tradición nacida en las antiguas reducciones y pueblos hispano-guaraníes de la región mesopotámica desde los siglos XVII y XVIII.'
      }
    ],
    interactiveType: 'european_traditions_map',
    contemplativeInvitation:
      'Explorá en el mapa interactivo las tradiciones del Litoral guaraní y de las demás regiones de la Argentina.',
    references: [
      {
        category: 'Leyenda y folclore',
        detail:
          'Tradición correntina y guaraní del Niño Rupá («la cuna del Niño»), pesebre confeccionado con ramas verdes, flores y frutos de verano.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (2020): Inscripción del Chamamé en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad.'
      }
    ]
  },
  {
    id: 'dia-15',
    day: 15,
    storyTitle: 'Tierra colorada y selva en flor: la Navidad multicultural de Misiones',
    treasureName: 'Arpa Misionera y Rama de Yerba Mate',
    treasureSubtitle: 'El encuentro de la herencia guaraní y las colectividades en la selva paranaense',
    pageLayout: 'antiquarian_folio',
    villageLocation: loc(15),
    winterbourneIntro:
      '«Si seguimos el camino arbolado de tierra colorada, llegamos a la ventana de Misiones. En pocas provincias argentinas la Navidad reúne tantos acentos juntos: allí la herencia histórica de las misiones guaraníes convive con los villancicos de inmigrantes ucranianos, polacos, alemanes y suizos bajo el cielo de la selva.»',
    mainStory: [
      'La provincia de Misiones guarda en su propio nombre una página extraordinaria de la historia cultural y musical de América. Durante los siglos XVII y XVIII, en los treinta pueblos de las Misiones Jesuítico-Guaraníes —como San Ignacio Miní, Nuestra Señora de Loreto, Santa Ana y Santa María la Mayor—, los artesanos y músicos guaraníes construyeron arpas, violines, órganos y chirimías con maderas de la selva paranaense, interpretando villancicos y música barroca que asombraron a los viajeros de toda Europa.',
      'Dos siglos más tarde, a fines del siglo XIX y principios del XX, aquella tierra colorada rodeada de ríos y selva subtropical abrió sus brazos a familias inmigrantes llegadas de Ucrania, Polonia, Alemania, Suiza, Escandinavia, Brasil y Paraguay, que se afincaron en pueblos como Apóstoles, Oberá, Eldorado y Montecarlo.',
      'Por eso la Navidad misionera es un mosaico único de fraternidad: en una misma cuadra se comparte el tereré bien frío o el mate cebado con yerba misionera bajo los lapachos, se arman pesebres con flor de coco y helechos del monte, y se escuchan tanto las polcas y guaranias en arpa como las antiguas melodías eslavas y centroeuropeas que los nietos siguen honrando en pleno verano.',
      'Misiones nos muestra el rostro más generoso de la Argentina: una tierra donde las tradiciones más diversas del mundo pudieron echar raíces sin perder su memoria, unidas bajo la sombra verde de la yerba mate.'
    ],
    symbolMeaning:
      'El arpa misionera y la rama de yerba mate simbolizan la armonía entre culturas distintas que aprenden a sonar juntas en una misma tierra.',
    historicalCuriosity:
      'El compositor y sacerdote Domenico Zipoli (1688–1726), cuyas obras se copiaron e interpretaron en las misiones guaraníes, dejó un legado musical barroco-americano cuyas partituras se conservaron durante siglos en archivos indígenas.',
    worldChristmas: [
      {
        region: 'Misiones (San Ignacio, Oberá y Apóstoles)',
        traditionTitle: 'Los coros de las colectividades y la flor de coco en el pesebre',
        description:
          'En Misiones, el aroma dulce de la flor de palmera o coco anuncia la llegada de la Navidad, mientras los encuentros corales reúnen villancicos criollos, guaraníes y de las colectividades inmigrantes.',
        historicalContext:
          'Confluencia del patrimonio histórico de las Misiones Guaraníes (UNESCO, 1984) con la colonización agrícola multicultural de fines del siglo XIX.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Archivo I · Los talleres de luthería en San Ignacio Miní',
        heading: 'Arpas y violines tallados en cedro misionero (Siglo XVIII)',
        quoteOrSource: 'Crónicas históricas de las Misiones Jesuítico-Guaraníes',
        body: 'En los portales esculpidos en piedra arenisca roja de San Ignacio Miní aún pueden verse ángeles músicos tallados con arpas, violines y maracas indígenas: testimonio en piedra de aquellas Navidades donde la música unía dos mundos.'
      },
      {
        tab: 'Archivo II · El oro verde de la hospitalidad',
        heading: 'La yerba mate como puente entre criollos e inmigrantes',
        quoteOrSource: 'Historia social de Apóstoles y Oberá, Misiones',
        body: 'Cuando las familias ucranianas, polacas y alemanas llegaron a la tierra colorada misionera, adoptaron rápidamente el mate guaraní y criollo, sumando sus propios panes trenzados y dulces navideños a la ronda de la tarde.'
      },
      {
        tab: 'Archivo III · Los parques y fiestas navideñas de la selva',
        heading: 'Una Navidad sustentable con identidad misionera',
        quoteOrSource: 'Crónicas contemporáneas del Litoral argentino',
        body: 'Pueblos misioneros como Leandro N. Alem, Capioví y Oberá son hoy célebres en toda la Argentina por sus decoraciones comunitarias realizadas íntegramente por los vecinos durante todo el año, iluminando las avenidas de diciembre.'
      }
    ],
    contemplativeInvitation:
      'Abrí los tres folios históricos sobre la música en las misiones guaraníes y el encuentro de culturas en la tierra colorada.',
    references: [
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (1984): Declaratoria de las Misiones Jesuíticas de los Guaraníes (San Ignacio Miní, Santa Ana, Loreto y Santa María la Mayor) como Patrimonio de la Humanidad.'
      },
      {
        category: 'Patrimonio musical argentino',
        detail:
          'Tradición del arpa litoraleña, el gualambao y la música barroca misional en la provincia de Misiones.'
      }
    ]
  },
  {
    id: 'dia-16',
    day: 16,
    storyTitle: 'El andén de los abrazos: la antigua estación de tren en Entre Ríos',
    treasureName: 'Boleto de Cartón y Reloj de Estación',
    treasureSubtitle: 'El silbato de la locomotora que anunciaba el regreso de la familia para las fiestas',
    pageLayout: 'cartographer_ledger',
    villageLocation: loc(16),
    winterbourneIntro:
      '«Mirá la estación de ladrillo visto en el centro del pueblo y esa locomotora negra que acaba de detenerse junto al andén. En Entre Ríos y en tantos pueblos argentinos, diciembre tenía un sonido inolvidable: el silbato del tren que traía de vuelta a casa a los hijos que estudiaban o trabajaban lejos.»',
    mainStory: [
      'Durante más de un siglo, la vida de cientos de pueblos argentinos latió alrededor del andén de su estación ferroviaria. En la provincia de Entre Ríos —cruzada por cuchillas verdes, arroyos, palmares y los grandes ríos Paraná y Uruguay—, las estaciones de ladrillo visto de estilo inglés y las campanas de bronce del andén fueron el escenario de los reencuentros más emocionantes de cada diciembre.',
      'A partir de mediados del mes, cuando terminaban las clases y comenzaba el receso de verano, los trenes partían colmados de jóvenes, familias con valijas de cuero y paquetes atados con hilo sisal que llevaban el pan dulce, las sidras y los regalos para los abuelos del pueblo. En el andén esperaban las madres con vestidos frescos de verano, los padres con sombrero y los hermanos más chicos asomándose a las vías para ver quién divisaba primero la columna de humo en el horizonte.',
      'Aquel pequeño boleto de cartón duro tipo Edmondson, picado por el guarda con su tenaza metálica, era mucho más que un pasaje: era el puente que acortaba las distancias de un país enorme para que nadie pasara las fiestas lejos de sus afectos.',
      'Aunque los medios de transporte hayan cambiado con las décadas, el espíritu de aquel andén entrerriano permanece intacto cada diciembre en las terminales, en las rutas y en la puerta de cada casa donde alguien sale a la vereda a esperar el abrazo que tanto extrañaba.'
    ],
    symbolMeaning:
      'El boleto de cartón y el reloj de estación simbolizan el valor sagrado del reencuentro: el tiempo y la distancia vencidos por el deseo de abrazar a los seres queridos.',
    historicalCuriosity:
      'Los antiguos boletos ferroviarios argentinos de cartón rígido (sistema inventado por Thomas Edmondson en 1836 e introducido en nuestros ferrocarriles desde 1857) llevaban grabada la fecha en seco y hoy son atesorados como reliquias familiares.',
    worldChristmas: [
      {
        region: 'Entre Ríos (Paraná, Concepción del Uruguay, Concordia y Gualeguaychú)',
        traditionTitle: 'El regreso al pueblo en diciembre y la sobremesa junto al río',
        description:
          'En los pueblos entrerrianos, la llegada de los familiares que viven lejos se celebra con tardes de mate en la costanera del río o bajo las galerías de las quintas cítricas.',
        historicalContext:
          'Red ferroviaria mesopotámica del Ferrocarril Entre Ríos (desde 1866) y del Ferrocarril General Urquiza, columna vertebral de la comunicación entre los pueblos del Litoral.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Estación I · El boleto Edmondson de diciembre',
        heading: 'Cartón prensado con destino a casa',
        quoteOrSource: 'Colección ferroviaria del Baúl de Don Julián',
        body: 'Cada boleto medía exactamente 57 por 30 milímetros. Cuando el boletero lo pasaba por la máquina fechadora de bronce y sonaba el golpe seco del metal, comenzaba oficialmente el viaje de regreso al hogar para pasar la Nochebuena.'
      },
      {
        tab: 'Estación II · La campana de bronce del andén',
        heading: 'Tres toques que anunciaban la llegada del tren',
        quoteOrSource: 'Memoria oral de las estaciones de pueblo en Entre Ríos',
        body: 'El jefe de estación salía a la galería con su gorra y hacía sonar la campana de pared cuando el convoy entraba al cuadro de la estación. En pocos minutos, el silencio de la siesta de diciembre se transformaba en una fiesta de saludos, pañuelos y abrazos.'
      },
      {
        tab: 'Estación III · La carta que viajaba en el furgón postal',
        heading: 'Tarjetas navideñas ilustradas del correo argentino',
        quoteOrSource: 'Archivo postal rioplatense (Década de 1940)',
        body: 'Para quienes no podían viajar, el vagón postal del ferrocarril llevaba miles de tarjetas navideñas con deseos manuscritos en tinta azul: «Que la Nochebuena nos encuentre unidos en el corazón aunque nos separen las leguas».'
      }
    ],
    contemplativeInvitation:
      'Recorré las tres memorias ferroviarias de la antigua estación del pueblo y pensá a quién te gustaría ir a buscar hoy al andén.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Desarrollo de los ferrocarriles en Entre Ríos y la Mesopotamia argentina a partir de la segunda mitad del siglo XIX.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'La estación de tren como símbolo de arraigo, retorno a los orígenes y comunión familiar en las fiestas.'
      }
    ]
  },
  {
    id: 'dia-17',
    day: 17,
    storyTitle: 'Navidad Nuestra y Misa Criolla: cuando la fe cantó con voz argentina',
    treasureName: 'Partitura de «Navidad Nuestra»',
    treasureSubtitle: 'El hito de Ariel Ramírez y Félix Luna que llevó los ritmos argentinos al mundo',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(17),
    winterbourneIntro:
      '«Acercate a la glorieta iluminada en el corazón de la plaza, donde representa su ventana la provincia del Chaco. Allí los coros del pueblo están ensayando una obra que cambió para siempre la historia musical de nuestra Navidad: la Misa Criolla y Navidad Nuestra, de Ariel Ramírez y Félix Luna.»',
    mainStory: [
      'Hasta comienzos de la década de 1960, la mayoría de los cantos religiosos que se escuchaban en los templos argentinos provenían del repertorio europeo tradicional. Sin embargo, en 1964 ocurrió un acontecimiento artístico y espiritual sin precedentes: el pianista y compositor santafesino Ariel Ramírez y el poeta e historiador Félix Luna —con los arreglos corales del padre Jesús Gabriel Segade— grabaron dos obras hermanas que conmovieron al país y al mundo entero: la "Misa Criolla" y la cantata "Navidad Nuestra".',
      'En "Navidad Nuestra", cada episodio del Evangelio de la infancia de Jesús fue narrado a través de un ritmo y una región diferente de nuestra geografía: «La Anunciación» es un chamamé litoraleño donde el ángel Gabriel llega como un jinete correntino o chaqueño; «La Peregrinación» («A la huella, a la huella / José y María...») es una huella pampeana que retrata el andar de los esposos por un campo escarchado o polvoriento; «El Nacimiento» es una vidala catamarqueña; «Los Pastores», una chaya riojana; «Los Reyes Magos», un takirari norteño; y «La Huida», una vidala tucumana.',
      'En el Chaco —tierra de coros memorables, de esculturas al aire libre en Resistencia y de monte de quebracho y algarrobo donde cantan las chicharras en diciembre—, las retretas corales en las plazas públicas hicieron de estas obras un verdadero himno popular.',
      'Escuchar "La Peregrinación" o "El Nacimiento" al caer la noche en una plaza argentina nos recuerda que el Evangelio no ocurrió solo hace dos mil años en una tierra lejana: vuelve a caminar por nuestras propias huellas, ríos y quebradas.'
    ],
    symbolMeaning:
      'La partitura de Navidad Nuestra simboliza la madurez cultural y espiritual de un pueblo que supo contar la historia sagrada con sus propios ritmos, paisajes y palabras.',
    historicalCuriosity:
      'Grabada originalmente en 1964 por Los Fronterizos junto a Jaime Torres en charango, Chito Zeballos, Domingo Cura y la Cantoría de la Basílica del Socorro, la obra de Ariel Ramírez y Félix Luna superó los millones de copias y fue interpretada en los cinco continentes.',
    worldChristmas: [
      {
        region: 'Chaco y Litoral Argentino',
        traditionTitle: 'Los encuentros corales en las plazas bajo las estrellas de diciembre',
        description:
          'En Resistencia y en las plazas de toda la provincia del Chaco, los coros polifónicos y agrupaciones folklóricas celebran conciertos abiertos al aire libre interpretando Navidad Nuestra y la Misa Criolla.',
        historicalContext:
          'Estreno y grabación histórica de Misa Criolla y Navidad Nuestra en Buenos Aires en 1964 por Ariel Ramírez y Félix Luna.'
      }
    ],
    interactiveType: 'silent_night_music_box',
    contemplativeInvitation:
      'Activá la caja musical interactiva en la glorieta de la plaza y leé la guía cultural de los seis movimientos folklóricos de «Navidad Nuestra».',
    references: [
      {
        category: 'Patrimonio musical argentino',
        detail:
          'Ariel Ramírez y Félix Luna (1964): Cantata folklórica «Navidad Nuestra» y «Misa Criolla», obras cumbres de la música sacra y popular argentina.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Renovación litúrgica y musical impulsada tras el Concilio Vaticano II (1962–1965), que permitió la incorporación de las lenguas e instrumentos vernáculos.'
      }
    ]
  },
  {
    id: 'dia-18',
    day: 18,
    storyTitle: 'Cestería y frutas de verano: la feria ribereña de Formosa',
    treasureName: 'Canasto Artesanal de Palma',
    treasureSubtitle: 'Tejido vegetal de las manos formoseñas colmado de frutos para compartir',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(18),
    winterbourneIntro:
      '«Bajo los toldos iluminados del mercado regional en la plaza, hoy abrimos la ventana de Formosa. En el norte del Litoral, junto a los ríos Pilcomayo, Bermejo y Paraguay, diciembre es tiempo de canastos tejidos con hoja de palma o carandillo rebosantes de frutas frescas.»',
    mainStory: [
      'A medida que nos acercamos al último tramo de diciembre, los mercados y ferias de los pueblos argentinos se llenan de aromas, colores y murmullos. En la provincia de Formosa —tierra de palmares infinitos, bañados como La Estrella y riberas subtropicales—, la preparación de la mesa navideña tiene un sello de frescura y artesanía ancestral.',
      'En las comunidades indígenas Qom, Wichí y Pilagá, así como entre las familias criollas formoseñas, el arte de la cestería en fibras vegetales —hojas de palma carandillo, totora y chaguar— es un saber milenario. Con esas fibras trenzadas a mano se confeccionan paneras, canastos y fuentes que en diciembre ocupan el centro de la mesa familiar, colmados de los frutos que regala el verano del norte: mangos recién caídos de los árboles de las veredas, ananás, mamones en almíbar, sandías enfriadas en agua fresca y cítricos.',
      'En nuestra tradición argentina, uno de los gestos más hermosos de los días previos a la Nochebuena es preparar una pequeña canasta navideña para llevar de regalo a un vecino mayor, a quien trabajó con nosotros durante el año o a una familia amiga. No importa el tamaño del canasto, sino la intención de que en ninguna mesa falte el dulce y el brindis.',
      'La ventana de Formosa nos invita a mirar nuestras propias manos: siempre tenemos algún fruto, algún talento o alguna palabra buena para poner en la canasta común.'
    ],
    symbolMeaning:
      'El canasto artesanal de fibra de palma simboliza la abundancia compartida y el respeto por la tierra que provee sus frutos en pleno verano.',
    historicalCuriosity:
      'En la ciudad de Formosa, las avenidas y veredas están arboladas con frondosos árboles de mango cuyos frutos maduran exactamente en diciembre, perfumando las calles durante las fiestas de Navidad.',
    worldChristmas: [
      {
        region: 'Formosa (Ribera del Río Paraguay y Bañado La Estrella)',
        traditionTitle: 'La mesa de frutas frescas de verano y la artesanía en fibras nativas',
        description:
          'Para aliviar el calor húmedo de diciembre, la mesa navideña formoseña prioriza las ensaladas de frutas tropicales frescas, los dulces de mamón caseros y los jugos naturales servidos en el patio.',
        historicalContext:
          'Confluencia del patrimonio artesanal de los pueblos originarios del Gran Chaco (Qom, Wichí y Pilagá) con las costumbres criollas y guaraníticas.'
      }
    ],
    interactiveType: 'victorian_cracker',
    contemplativeInvitation:
      'Abrí el paquete sorpresa del mercado regional de Don Julián para descubrir una copla tradicional argentina y un deseo de paz.',
    references: [
      {
        category: 'Leyenda y folclore',
        detail:
          'Patrimonio artesanal de cestería en palma carandillo y tejido en fibra de chaguar de las comunidades de la provincia de Formosa.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'La canasta navideña compartida como expresión concreta de fraternidad y gratitud al concluir el año.'
      }
    ]
  },
  {
    id: 'dia-19',
    day: 19,
    storyTitle: 'La antigua pulpería de La Pampa: relatos de fogón y guitarra',
    treasureName: 'Farol y Cuaderno de Pulpería',
    treasureSubtitle: 'La memoria de los antiguos almacenes de campo donde el pueblo se reunía a conversar',
    pageLayout: 'antiquarian_folio',
    villageLocation: loc(19),
    winterbourneIntro:
      '«¿Ves esa esquina pintada de azul añil frente a las vías? Es la antigua pulpería y almacén de ramos generales, donde hoy late la ventana de la provincia de La Pampa. Cuántas historias de Nochebuena en la llanura se contaron apoyados en su mostrador de madera.»',
    mainStory: [
      'En la inmensidad horizontal de la provincia de La Pampa —donde el cielo ocupa casi todo el paisaje y los caldenes centenarios extienden su copa como paraguas verdes sobre el pastizal—, las antiguas pulperías y almacenes de ramos generales fueron durante décadas el corazón social de la campaña. Allí no solo se iba a buscar la yerba, el azúcar, la harina o las pasas de uva para el pan de Navidad: se iba, sobre todo, a escuchar la voz humana y a vencer la soledad de las leguas.',
      'En los días previos al 24 de diciembre, los puesteros, chacareros y peones rurales llegaban a caballo o en sulky hasta el almacén de la esquina para retirar las cartas que había traído el correo y hacer las compras de fin de año. Al caer el sol, mientras los caballos descansaban atados al palenque, alguien descolgaba la guitarra criolla y empezaba a puntear un estilo pampeano o una milonga pausada.',
      'En aquellos cuadernos de tapas negras de los almacenes de campo no solo quedaban anotadas las libretas de fiado —que se saldaban con la palabra empeñada, sin necesidad de papeles firmados—, sino también la crónica viva del pueblo: quién había tenido familia, quién necesitaba una mano con la cosecha de diciembre y en qué estancia se iba a armar el gran asado de Navidad.',
      'La ventana pampeana de Don Julián rescata ese valor que nuestra cultura criolla puso siempre por encima de todo: la palabra dada, la amistad leal y el tiempo dedicado a escuchar la historia del otro.'
    ],
    symbolMeaning:
      'El cuaderno y el farol de la pulpería simbolizan la memoria comunitaria, el valor de la palabra empeñada y la amistad que abriga las grandes distancias.',
    historicalCuriosity:
      'El árbol emblemático de La Pampa es el caldén (Neltuma caldenia), especie endémica única en el mundo que forma bosques abiertos donde los viajeros pampeanos hacían alto para sombrear en las tardes de diciembre.',
    worldChristmas: [
      {
        region: 'La Pampa (Bosque de Caldenes y Llanura Central)',
        traditionTitle: 'El fogón criollo bajo los caldenes y la guitarra pampeana',
        description:
          'En las estancias y pueblos pampeanos, las noches cálidas de diciembre reúnen a la familia alrededor del asador en el patio, acompañadas por guitarras que entonan milongas y estilos de la llanura.',
        historicalContext:
          'Cultura de los almacenes de ramos generales y pulperías pampeanas de fines del siglo XIX y primera mitad del siglo XX.'
      }
    ],
    interactiveType: 'antique_letters_flipbook',
    interactiveFolios: [
      {
        tab: 'Relato I · El almacén de ramos generales en diciembre',
        heading: 'Cajones de sidra, turrones y cartas esperadas',
        quoteOrSource: 'Crónica de los antiguos almacenes de campo en La Pampa',
        body: 'Desde principios de diciembre, las estanterías altas del almacén exhibían las latas litografiadas de galletitas, las barras de turrón y los cajones de madera con botellas envueltas en papel de seda. El almacenero guardaba detrás del mostrador la correspondencia para cada familia de la zona.'
      },
      {
        tab: 'Relato II · La huella pampeana de José y María',
        heading: '«A la huella, a la huella...» por los caminos del sur',
        quoteOrSource: 'Félix Luna y Ariel Ramírez · La Peregrinación (1964)',
        body: 'No es casualidad que Félix Luna y Ariel Ramírez eligieran la «huella» —danza y canción típica de la región pampeana nacida del rastro que dejaban las carretas en la llanura— para retratar el caminar de José y María hacia Belén.'
      },
      {
        tab: 'Relato III · La sombra del caldén en Nochebuena',
        heading: 'El árbol que cobija la mesa en la llanura',
        quoteOrSource: 'Apuntes de viaje de Don Julián por Toay y General Acha',
        body: 'Bajo la copa ancha de un caldén abuelo, el viento cálido de la pampa mueve las lámparas colgadas de las ramas. Allí la familia entera se sienta en rueda mirando encenderse una por una las estrellas del sur.'
      }
    ],
    contemplativeInvitation:
      'Leé los tres relatos de la antigua pulpería pampeana en el cuaderno desplegable de Don Julián.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Historia social de las pulperías y almacenes de ramos generales en la región pampeana durante los siglos XIX y XX.'
      },
      {
        category: 'Patrimonio musical argentino',
        detail:
          'La huella, el estilo y la milonga pampeana como expresiones líricas de la llanura argentina.'
      }
    ]
  },
  {
    id: 'dia-20',
    day: 20,
    storyTitle: 'Bosques milenarios del sur: el pehuén y las luces de Neuquén',
    treasureName: 'Piña de Pehuén Iluminada',
    treasureSubtitle: 'El árbol sagrado de los Andes patagónicos que custodia la vida a través de los siglos',
    pageLayout: 'botanical_herbarium',
    villageLocation: loc(20),
    winterbourneIntro:
      '«Levantá la vista hacia aquella cabaña de madera encendida sobre la colina verde de la derecha. Allí nos espera la provincia del Neuquén, tierra de lagos cristalinos y de un árbol sagrado que ya existía hace millones de años: el pehuén o araucaria.»',
    mainStory: [
      'Cuando pensamos en los bosques de la Patagonia andina, en la provincia del Neuquén se alza un árbol que despierta admiración reverencial: el pehuén ("Araucaria araucana"). Con su silueta inconfundible en forma de sombrilla abierta hacia el cielo de la cordillera, el pehuén puede vivir más de mil años, resistiendo los vientos blancos del invierno y recibiendo en diciembre el sol largo y tibio del verano patagónico.',
      'Para el pueblo Mapuche y Pehuenche («gente del pehuén»), este árbol milenario fue siempre un árbol sagrado de vida y hospitalidad: sus semillas, los piñones, alimentaron durante siglos a las comunidades de la cordillera y se compartían alrededor del fuego familiar. En las localidades cordilleranas neuquinas —desde San Martín de los Andes, Villa La Angostura y Aluminé hasta Caviahue y Villa Pehuenia—, la Navidad se vive en un respeto profundo por el bosque nativo de pehuenes, coihues, lengas y arrayanes.',
      'En lugar de talar árboles jóvenes, muchas familias patagónicas iluminan con pequeñas luces cálidas un árbol vivo en su propio jardín o arman en el interior de sus cabañas árboles artesanales confeccionados con ramas secas recolectadas del suelo del bosque, piñas naturales, cintas de lana tejida y figuras de madera tallada.',
      'Contemplar una cabaña neuquina iluminada entre los árboles bajo el cielo limpio de la cordillera nos recuerda que somos huéspedes agradecidos de una creación maravillosa.'
    ],
    symbolMeaning:
      'El pehuén milenario y sus piñas simbolizan la sabiduría que perdura a través de los siglos, el arraigo profundo en la tierra y el cuidado amoroso de la naturaleza.',
    historicalCuriosity:
      'La Araucaria araucana o pehuén es considerada un fósil viviente cuya historia evolutiva supera los 150 millones de años, y figura en el centro del escudo oficial de la provincia del Neuquén.',
    worldChristmas: [
      {
        region: 'Neuquén (Cordillera de los Andes y Lagos del Sur)',
        traditionTitle: 'El árbol artesanal con piñas del bosque y tejidos de lana patagónica',
        description:
          'En las casas y cabañas cordilleranas de Neuquén, las decoraciones navideñas privilegian las maderas caídas del bosque, las piñas naturales, las velas y los adornos tejidos en lana de oveja.',
        historicalContext:
          'Respeto ambiental por los parques nacionales patagónicos (como el Parque Nacional Lanín, creado en 1937) y valoración de la flora nativa.'
      }
    ],
    interactiveType: 'victorian_tree_decorator',
    contemplativeInvitation:
      'Decorá el árbol navideño interactivo de la cabaña patagónica y descubrí el significado histórico de cada adorno artesanal.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Creación del Parque Nacional Lanín en Neuquén (1937) para la protección de los bosques milenarios de pehuén (Araucaria araucana), raulí y roble pellín.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'El árbol vivo iluminado en el jardín como símbolo de vida perenne, gratitud y armonía con la creación.'
      }
    ]
  },
  {
    id: 'dia-21',
    day: 21,
    storyTitle: 'El 21 de diciembre en el sur: el día más largo del año y la luz de la Navidad',
    treasureName: 'Astrolabio del Solsticio Austral',
    treasureSubtitle: 'La plenitud del sol de verano en la Argentina y el misterio de la Estrella de Belén',
    pageLayout: 'cartographer_ledger',
    villageLocation: loc(21),
    winterbourneIntro:
      '«Hoy es 21 de diciembre: el solsticio de verano en nuestro hemisferio sur. Asomate al balcón central de la casona donde brilla la ventana de Río Negro. Mientras en el norte viven la noche más larga del invierno, nosotros celebramos la Navidad en los días de mayor claridad del año.»',
    mainStory: [
      'Cada 21 de diciembre ocurre un fenómeno astronómico que define la identidad misma de nuestra Navidad argentina: el solsticio de verano austral. Es el día en que el Sol alcanza su mayor altura sobre el horizonte del hemisferio sur, regalándonos la jornada más larga y luminosa de todo el calendario. Desde los valles frutales del río Negro y la estepa hasta los lagos de Bariloche y el mar de Las Grutas, el sol de diciembre parece quedarse acompañándonos hasta pasadas las nueve de la noche.',
      'Durante siglos, la liturgia cristiana asoció la fecha del 25 de diciembre con el simbolismo de Cristo como «Sol de Justicia» (Malaquías 4, 2) y «Luz del mundo» (Juan 8, 12). En Europa, ese símbolo se leía desde la penumbra del invierno que empezaba a ceder ante la luz; pero aquí, en el sur del mundo, nosotros vivimos ese mismo misterio desde la plenitud radiante del verano: la luz no es una promesa lejana, sino una presencia desbordante que madura los frutos, abre las flores y reúne a las familias bajo el cielo abierto.',
      'Cuando finalmente cae el largo crepúsculo del 21 de diciembre sobre la provincia de Río Negro, el cielo limpio de la Patagonia revela otro capítulo fascinante: la astronomía de la Estrella de Belén. Ya en 1604, Johannes Kepler estudió cómo la triple conjunción planetaria de Júpiter y Saturno en la constelación de Piscis durante el año 7 a. C. pudo guiar a los sabios de Oriente hacia Judea.',
      'Hoy, bajo el sol pleno de nuestro verano austral y el brillo nocturno de los planetas, celebramos que la luz verdadera brilla por igual en todos los rincones de la Tierra.'
    ],
    symbolMeaning:
      'El astrolabio del solsticio austral simboliza el diálogo entre el cielo y la tierra: la plenitud de la luz de diciembre que ilumina la vida y orienta el camino.',
    historicalCuriosity:
      'En el sur de Río Negro y en toda la Patagonia, durante la semana del solsticio del 21 de diciembre la claridad diurna se extiende por más de 15 a 17 horas continuas.',
    worldChristmas: [
      {
        region: 'Río Negro (Alto Valle, Bariloche y Línea Sur)',
        traditionTitle: 'Los largos atardeceres del solsticio entre lagos, estepa y valles frutales',
        description:
          'En Río Negro, el 21 de diciembre inaugura oficialmente el verano con atardeceres dorados que se prolongan hasta la noche, mientras en el Alto Valle maduran las manzanas, peras y cerezas de las fiestas.',
        historicalContext:
          'Astronomía del solsticio de verano en el hemisferio sur y tradición científica y cultural patagónica.'
      }
    ],
    interactiveType: 'solstice_astronomy',
    contemplativeInvitation:
      'Explorá el módulo astronómico interactivo para comparar el solsticio de verano de nuestra Argentina con el cielo invernal del norte y la hipótesis de Kepler sobre la Estrella de Belén.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Solsticio de verano austral (21 de diciembre) y estudios astronómicos de Johannes Kepler (De Stella Nova, 1606) sobre la conjunción de Júpiter y Saturno del año 7 a. C.'
      },
      {
        category: 'Relato bíblico',
        detail:
          'Evangelio según San Mateo (2, 1–12): los sabios de Oriente y la estrella que los guió hasta Belén.'
      }
    ]
  },
  {
    id: 'dia-22',
    day: 22,
    storyTitle: 'Voces en el valle y pan compartido: las capillas galesas del Chubut',
    treasureName: 'Tetera de Porcelana y Libro Coral',
    treasureSubtitle: 'La fraternidad entre colonos galeses y pueblos tehuelches en el valle del río Chubut',
    pageLayout: 'antiquarian_folio',
    villageLocation: loc(22),
    winterbourneIntro:
      '«Entremos por la puerta central del salón de té de la Panadería El Sol, donde hoy se abre la ventana de Chubut. Allí, junto a una tetera humeante y una porción de torta negra galesa, se guarda una de las historias de fraternidad más hermosas de la Patagonia argentina.»',
    mainStory: [
      'En julio de 1865, un grupo de ciento cincuenta y tres familias galesas desembarcó del velero "Mimosa" en las costas de Puerto Madryn y se adentró en el valle inferior del río Chubut buscando un lugar donde conservar su fe, su lengua y su cultura del canto coral. Los primeros tiempos en la estepa patagónica fueron durísimos para aquellos agricultores que no conocían el paisaje; y fue entonces cuando ocurrió un gesto de hospitalidad que la historia argentina recuerda con emoción.',
      'Las comunidades indígenas Tehuelches del cacique Francisco ("Pancho") se acercaron en paz a los recién llegados, les enseñaron a cabalgar y a subsistir en la estepa, y los galeses compartieron con ellos su famoso pan casero horneado en los hogares. De aquel encuentro pacífico y respetuoso nacieron pueblos entrañables como Gaiman, Dolavon, Trelew, Rawson y, más tarde, Trevelin al pie de la cordillera.',
      'En las pequeñas capillas protestantes de ladrillo visto del valle del Chubut —como Bethel, Seion o Moriah—, la Navidad se celebra desde hace más de siglo y medio con impresionantes coros a cuatro voces y festivales literarios y musicales ("Eisteddfod"). Al salir del canto coral en las tardes templadas de diciembre, las familias se reúnen alrededor de la mesa de té galés donde reina la célebre Torta Negra ("Teisen Ddu"), preparada con frutas maceradas, azúcar negra y especias.',
      'La historia de Chubut nos recuerda que la paz no es una utopía cuando dos pueblos diferentes eligen compartir el pan y escucharse cantar.'
    ],
    symbolMeaning:
      'La tetera y el libro coral simbolizan la paz nacida de la hospitalidad mutua, el canto compartido en comunidad y la gratitud que perdura por generaciones.',
    historicalCuriosity:
      'La Torta Negra Galesa del Chubut nació de la necesidad de conservar un pastel festivo durante meses en las largas travesías marítimas y en las despensas rurales de la Patagonia; aún hoy es tradición guardar una porción en lata para las grandes ocasiones familiares.',
    worldChristmas: [
      {
        region: 'Chubut (Gaiman, Trelew, Dolavon y Trevelin)',
        traditionTitle: 'El canto coral en las capillas de ladrillo y el té galés de Navidad',
        description:
          'En diciembre, las históricas capillas galesas del valle del río Chubut y de la cordillera se llenan de armonías corales ("Plygain" y villancicos en galés y castellano), seguidas del tradicional servicio de té con torta negra y scones.',
        historicalContext:
          'Colonización galesa pacífica en el Chubut iniciada en 1865 y encuentro histórico de cooperación con el pueblo Tehuelche.'
      }
    ],
    interactiveType: 'roman_coin_inspector',
    contemplativeInvitation:
      'Inspeccioná en el visor histórico los documentos antiguos que explican cómo se fijó el 25 de diciembre en la antigüedad y cómo cada pueblo lo abrazó desde su propia cultura.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Llegada de los colonos galeses al Chubut en el velero Mimosa (28 de julio de 1865) y relación pacífica de intercambio con las comunidades Tehuelches.'
      },
      {
        category: 'Patrimonio musical argentino',
        detail:
          'Tradición coral de las capillas galesas y celebración anual del Eisteddfod del Chubut en la Patagonia argentina.'
      }
    ]
  },
  {
    id: 'dia-23',
    day: 23,
    storyTitle: 'Bajo la Cruz del Sur: las estrellas que guían la estepa de Santa Cruz',
    treasureName: 'Brújula y Constelación de la Cruz del Sur',
    treasureSubtitle: 'Las cuatro estrellas australes que velan el sueño de los glaciares y la estepa',
    pageLayout: 'cartographer_ledger',
    villageLocation: loc(23),
    winterbourneIntro:
      '«Mirá hacia lo más alto de nuestra escena panorámica, allí donde el cielo nocturno se llena de estrellas sobre las montañas. Esa ventana pertenece a Santa Cruz. En la inmensidad de la Patagonia austral, levantar los ojos en la víspera de Navidad es encontrarse cara a cara con la Cruz del Sur.»',
    mainStory: [
      'Apenas veinticuatro horas antes de la Nochebuena, cuando las casas ya tienen lista la mesa y el pesebre espera en silencio, vale la pena salir un instante al patio o mirar por la ventana hacia el cielo del sur. En la provincia de Santa Cruz —tierra de horizontes infinitos donde los glaciares milenarios se encuentran con los lagos turquesas, el monte Fitz Roy y la estepa barrida por el viento—, el cielo nocturno de diciembre tiene una nitidez que sobrecoge el alma.',
      'Allí brilla nuestra constelación más amada: la Cruz del Sur ("Crux"). Compuesta por cuatro estrellas principales —Acrux, Mimosa, Gacrux e Imai—, aunque es la más pequeña de las ochenta y ocho constelaciones del cielo, es también la que posee mayor concentración de luz en nuestro hemisferio. Para los antiguos pueblos originarios de la Patagonia y luego para los navegantes del Atlántico Sur y los baqueanos de las estancias santacruceñas, la Cruz del Sur fue siempre la brújula celeste que señalaba el rumbo hacia el polo austral.',
      'Hay algo profundamente conmovedor en celebrar la Navidad bajo un cielo presidido por una cruz de estrellas. Mientras el relato bíblico recuerda que una estrella singular guió a los pastores y a los sabios hacia el portal de Belén, los argentinos alzamos la mirada en las noches cálidas de diciembre y vemos brillar cuatro diamantes que forman una cruz luminosa sobre nuestra patria.',
      'En esta víspera inmediata de la Nochebuena, la ventana de Santa Cruz nos invita a orientar nuestra propia brújula interior hacia lo que verdaderamente importa: el amor, la paz y la gratitud por quienes caminan a nuestro lado.'
    ],
    symbolMeaning:
      'La Cruz del Sur y la brújula austral simbolizan la orientación espiritual en la inmensidad de la vida: la certeza de que siempre hay una luz en lo alto para encontrar el rumbo a casa.',
    historicalCuriosity:
      'Dado que en el hemisferio sur no existe una estrella polar brillante a simple vista como en el norte, los viajeros y marinos argentinos prolongan cuatro veces y media el brazo mayor de la Cruz del Sur para hallar con exactitud el Polo Sur Celeste.',
    worldChristmas: [
      {
        region: 'Santa Cruz (El Calafate, El Chaltén, Río Gallegos y Puerto San Julián)',
        traditionTitle: 'La vigilia en las estancias australes bajo el cielo más limpio del sur',
        description:
          'En las estancias ovejeras y pueblos cordilleranos de Santa Cruz, las familias se reúnen tras los largos días de esquila y trabajo de diciembre bajo un cielo crepuscular donde la Cruz del Sur guía la medianoche.',
        historicalContext:
          'Historia de los navegantes del Atlántico Sur y de los pioneros y puesteros de la estepa santacruceña.'
      }
    ],
    interactiveType: 'contemplative_seal',
    contemplativeInvitation:
      'Estampá el sello de lacre dorado bajo la Cruz del Sur como promesa de paz y hospitalidad en la víspera de la Nochebuena.',
    references: [
      {
        category: 'Hecho histórico',
        detail:
          'Astronomía e historia de la navegación austral mediante la constelación Crux (Cruz del Sur) en las costas de Santa Cruz.'
      },
      {
        category: 'Fuente institucional',
        detail:
          'UNESCO (1981): Declaratoria del Parque Nacional Los Glaciares (Santa Cruz) como Patrimonio Natural de la Humanidad.'
      }
    ]
  },
  {
    id: 'dia-24',
    day: 24,
    storyTitle: '24 de diciembre: la Nochebuena más austral del mundo en Tierra del Fuego',
    treasureName: 'Vela de Nochebuena del Fin del Mundo',
    treasureSubtitle: 'La vigilia donde el resplandor del sol de verano abraza la medianoche del 24',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(24),
    winterbourneIntro:
      '«Llegó el 24 de diciembre, nuestra querida Nochebuena. Mirá esa ventana iluminada en lo alto de la casona que mira hacia el extremo sur: es la ventana de Tierra del Fuego, Antártida e Islas del Atlántico Sur. Allí, en el Fin del Mundo, ocurre un prodigio único en la Nochebuena: a las once de la noche todavía queda luz del día en el horizonte.»',
    mainStory: [
      'El 24 de diciembre no es todavía el Día de Navidad, sino su umbral sagrado y entrañable: la Nochebuena, la vigilia de espera en que todas las familias de la Argentina se reúnen alrededor de la mesa para aguardar juntas las doce de la noche. Desde La Quiaca hasta Ushuaia y las bases antárticas argentinas, el país entero vive hoy un mismo ritual de preparativos, aromas de cocina, manteles planchados y abrazos de quienes acaban de llegar.',
      'En la provincia de Tierra del Fuego, Antártida e Islas del Atlántico Sur —en ciudades como Ushuaia, Río Grande y Tolhuin, a orillas del Canal Beagle y al pie de los Andes Fueguinos—, la Nochebuena ofrece una experiencia visual que parece salida de un sueño. Por su latitud tan austral y su cercanía con el solsticio de verano del 21 de diciembre, el sol recién se oculta pasadas las diez de la noche, y un resplandor azul y dorado permanece encendido sobre las montañas y el mar casi hasta la medianoche.',
      'Mientras tanto, en los patios del norte, del Litoral, de Cuyo y de la Pampa, la noche cálida huele a jazmines, a asado, a ensalada de frutas fresca y a pan dulce. A medida que las agujas del reloj se acercan a las 00:00 del 25 de diciembre, el bullicio de la cena va dando paso a una emoción silenciosa: el niño más pequeño de la familia toma entre sus manos la figurita del Niño Jesús —que estuvo guardada durante todo el Adviento— para depositarla por fin en la cuna del pesebre.',
      'En ese instante exacto en que suenan las campanas de la medianoche, se alzan las copas y nos abrazamos deseándonos «¡Feliz Navidad!», comprendemos que la luz nunca se apaga cuando un pueblo sabe reunirse a esperar.'
    ],
    symbolMeaning:
      'La vela de Nochebuena encendida en el extremo austral del mundo simboliza la vigilia que vence toda oscuridad: la espera amorosa que une el último rayo de la tarde con el nacimiento del nuevo día.',
    historicalCuriosity:
      'En Ushuaia (latitud 54° Sur) el 24 de diciembre cuenta con más de 17 horas de sol y un crepúsculo civil tan prolongado que nunca llega a oscurecer por completo durante la cena de Nochebuena; y en las bases argentinas de la Antártida el sol permanece visible las 24 horas.',
    worldChristmas: [
      {
        region: 'Tierra del Fuego, Antártida e Islas del Atlántico Sur',
        traditionTitle: 'La Nochebuena del crepúsculo eterno y el brindis con las bases antárticas',
        description:
          'A las 00:00 hs de la Nochebuena, desde el Canal Beagle hasta las dotaciones científicas y familias de la Base Esperanza en la Antártida Argentina se enlazan por radio y teléfono con el continente para brindar y colocar al Niño en el pesebre.',
        historicalContext:
          'Presencia ininterrumpida de la Argentina en la Antártida desde 1904 (Base Orcadas) y tradición familiar fueguina en el extremo sur del continente.'
      }
    ],
    interactiveType: 'final_village_nativity_light',
    contemplativeInvitation:
      'Encendé la luminaria de la vigilia de Nochebuena en el módulo interactivo para preparar el pesebre del pueblo antes de que den las doce.',
    references: [
      {
        category: 'Relato bíblico',
        detail:
          'Evangelio según San Lucas (2, 8–14): la vigilia nocturna de los pastores en los campos de Belén y el anuncio del nacimiento del Salvador.'
      },
      {
        category: 'Hecho histórico',
        detail:
          'Geografía y astronomía austral de Tierra del Fuego y la Antártida Argentina durante el solsticio de diciembre.'
      }
    ]
  },
  {
    id: 'dia-25',
    day: 25,
    storyTitle: '25 de diciembre, Día de Navidad: el Niño en el pesebre bajo el cielo argentino',
    treasureName: 'El Niño en el Pesebre Criollo',
    treasureSubtitle: 'La plenitud del 25 de diciembre que abraza a las 23 provincias y a Buenos Aires',
    pageLayout: 'illuminated_chronicle',
    villageLocation: loc(25),
    winterbourneIntro:
      '«¡Feliz Navidad! Hoy es 25 de diciembre y hemos llegado juntos a la ventana número veinticinco: el Pesebre Artesanal en el corazón de nuestra plaza. Mirá cómo brilla el Niño Jesús rodeado por la gente del pueblo, bajo las estrellas de nuestro verano austral. Guardá este último tesoro en mi baúl para que nuestra historia quede completa.»',
    mainStory: [
      'Ha amanecido el 25 de diciembre, el Día de Navidad. Después de la emoción de los abrazos de medianoche, la mañana de Navidad en la Argentina tiene una paz luminosa e inconfundible. Las calles de los barrios descansan en un silencio sereno, las chicharras vuelven a cantar entre los árboles soleados y en los patios y galerías las familias se van reuniendo sin apuro alrededor de la mesa larga, con el mate recién cebado, una rebanada de pan dulce casero y los juguetes que los chicos estrenan descalzos sobre el pasto.',
      'En el centro del pesebre artesanal —ya sea aquel modelado en arcilla roja del norte, el "Niño Rupá" florido del Litoral, el pesebre de madera patagónica o el que armó la abuela bajo el arbolito del comedor— descansa por fin la figura del Niño Jesús. Como dice el prólogo del Evangelio según San Juan que se proclama en la liturgia del 25 de diciembre: «Y la Palabra se hizo carne, y habitó entre nosotros». Literalmente, en el griego original, ese verbo significa «armó su carpa o su morada entre nosotros».',
      'A lo largo de estas veinticinco ventanas recorrimos las veintitrés provincias argentinas y la Ciudad de Buenos Aires, y descubrimos una verdad profunda: Jesús no nació para quedarse encerrado en una estampa lejana de nieve, sino para habitar en la mesa de cada familia, en el canto de nuestras guitarras y bombos, en el trabajo de nuestros panaderos y artesanos, y en la solidaridad con quien más lo necesita.',
      'Como nos dijo Don Julián al abrir la primera página: nuestra Navidad no necesita nieve para ser mágica. Su magia está en el aroma de los jazmines, en la Cruz del Sur que nos cuida desde lo alto y en el abrazo abierto de nuestra gente. ¡Muy feliz Navidad Argentina!'
    ],
    symbolMeaning:
      'El Niño en el pesebre criollo simboliza el corazón mismo de la Navidad: el Dios cercano que elige la humildad, la ternura y el encuentro familiar para renovar la esperanza del mundo.',
    historicalCuriosity:
      'En la tradición argentina, el almuerzo y la tarde del 25 de diciembre son el momento sagrado de la «segunda mesa» familiar: una jornada sin prisas ni relojes, dedicada a visitar a los abuelos, compartir el pan dulce a la sombra del patio y agradecer la vida.',
    worldChristmas: [
      {
        region: 'Las 23 Provincias Argentinas y la Ciudad de Buenos Aires',
        traditionTitle: 'La mesa familiar del 25 de diciembre y el pesebre completo',
        description:
          'Desde la Quebrada de Humahuaca hasta el Canal Beagle y desde la Cordillera de los Andes hasta la costa del Paraná y del Atlántico, toda la Argentina celebra el 25 de diciembre con el Niño ya presente en el pesebre.',
        historicalContext:
          'Síntesis viva de cinco siglos de tradiciones espirituales, criollas, indígenas e inmigrantes bajo el verano del hemisferio sur.'
      }
    ],
    interactiveType: 'final_village_nativity_light',
    contemplativeInvitation:
      'Encendé la Estrella de la Natividad sobre toda la plaza del pueblo argentino y descargá el libro completo y el recetario desde el Baúl de Don Julián.',
    illustrationUrl: '/src/assets/images/argentine_pesebre_quebrada_plate_1796224640735.jpg',
    references: [
      {
        category: 'Relato bíblico',
        detail:
          'Evangelio según San Lucas (2, 15–20) y prólogo del Evangelio según San Juan (1, 1–14), lecturas propias de la solemnidad del 25 de diciembre, Día de Navidad.'
      },
      {
        category: 'Interpretación simbólica',
        detail:
          'La Navidad de verano en la Argentina como celebración de la vida, la memoria familiar y la luz que habita entre nosotros.'
      }
    ]
  }
];
