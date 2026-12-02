export interface ChristmasSweetRecipe {
  day: number;
  sweetName: string;
  imageUrl: string;
  regionOrTradition: string;
  difficultyAndTime: string;
  yieldAmount: string;
  culturalStory: string;
  ingredients: string[];
  steps: string[];
  bakerSecret: string;
}

export const RECIPE_IMAGES_BY_DAY: Record<number, string> = {
  1: '/assets/aistudio/puerta1_efbd5081.jpg',
  2: '/assets/aistudio/puerta2_018a08ad.jpg',
  3: '/assets/aistudio/puerta3_8c3b24e1.jpg',
  4: '/assets/aistudio/puerta4_c88fb05c.jpg',
  5: '/assets/aistudio/puerta5_c323acc2.jpg',
  6: '/assets/aistudio/puerta6_54926b15.jpg',
  7: '/assets/aistudio/puerta7_3b1986f1.jpg',
  8: '/assets/aistudio/puerta8_ea87259b.jpg',
  9: '/assets/aistudio/puerta9_1c598eec.jpg',
  10: '/assets/aistudio/puerta10_3144d8e1.jpg',
  11: '/assets/aistudio/puerta11_553861f6.jpg',
  12: '/assets/aistudio/puerta12_0591729a.jpg',
  13: '/assets/aistudio/puerta13_d66c737b.jpg',
  14: '/assets/aistudio/puerta14_68af0150.jpg',
  15: '/assets/aistudio/puerta15_2b4308c6.jpg',
  16: '/assets/aistudio/puerta16_f6adf623.jpg',
  17: '/assets/aistudio/puerta17_4c07c49c.jpg',
  18: '/assets/aistudio/puerta18_a2b9d0cb.jpg',
  19: '/assets/aistudio/puerta19_3d82e145.jpg',
  20: '/assets/aistudio/puerta20_8b7c20bb.jpg',
  21: '/assets/aistudio/puerta21_fff57407.jpg',
  22: '/assets/aistudio/puerta22_3dfc6065.jpg',
  23: '/assets/aistudio/puerta23_2724c0ce.jpg',
  24: '/assets/aistudio/puerta24_3bf76772.jpg',
  25: '/assets/aistudio/puerta25_eb23df56.jpg'
};

type ChristmasSweetRecipeBase = Omit<ChristmasSweetRecipe, 'imageUrl'>;

export const CHRISTMAS_RECIPES: Record<number, ChristmasSweetRecipeBase> = {
  1: {
    day: 1,
    sweetName: 'Rosquitas Porteñas de Manteca y Agua de Azahar',
    regionOrTradition: 'Ciudad Autónoma de Buenos Aires · Mesa de mate y té en el patio',
    difficultyAndTime: 'Muy sencilla · 25 minutos',
    yieldAmount: '20 rosquitas en forma de corona',
    culturalStory:
      'Para celebrar el encendido de la primera vela de Adviento en los patios porteños perfumados de jazmines, las antiguas confiterías de barrio preparaban rosquitas de manteca con unas gotas de agua de azahar, anticipando el aroma del pan dulce de fin de año.',
    ingredients: [
      '200 g de harina 0000',
      '100 g de manteca pomada (a temperatura ambiente)',
      '70 g de azúcar impalpable (más extra para el glasé)',
      '1 yema de huevo',
      '1/2 cucharadita de agua de azahar y ralladura de 1/2 limón',
      '1 cucharada de jugo de limón, nueces o maní picado y cerezas o pasas para decorar'
    ],
    steps: [
      'Batí en un bol la manteca blanda con el azúcar impalpable, el agua de azahar y la ralladura de limón hasta lograr una crema lisa. Incorporá la yema.',
      'Agregá la harina tamizada y uní con las manos sin amasar de más hasta formar un bollo tierno. Dejalo descansar 15 minutos en la heladera.',
      'Estirá la masa de 5 mm de espesor, cortá círculos con un vaso y haceles un pequeño hueco en el centro para darles forma de coronita.',
      'Horneá a 175 °C durante 10 a 12 minutos (deben quedar blanquitas con la base apenas dorada). Una vez frías, bañalas con glasé de limón y decoralas con frutos secos.'
    ],
    bakerSecret:
      'No dejes que se doren demasiado en el horno: retirándolas apenas la base toma color conservan toda su ternura para acompañar unos mates de la tarde.'
  },
  2: {
    day: 2,
    sweetName: 'Bizcochitos Crocantes de Naranja y Almendras de Estancia',
    regionOrTradition: 'Provincia de Buenos Aires · Tradición de las casas de campo pampeanas',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '18 bizcochos tostados ideales para frasco',
    culturalStory:
      'En las galerías de las estancias y casas de campo bonaerenses, las abuelas guardaban en latas pintadas estos bizcochos doblemente horneados con cáscara de naranja de quinta y almendras, ideales para convidar a quienes llegaban de visita en diciembre.',
    ingredients: [
      '220 g de harina 0000 y 1 cucharadita de polvo de hornear',
      '100 g de azúcar común',
      '2 huevos medianos de campo',
      '40 g de manteca derretida tibia',
      '80 g de almendras o nueces enteras',
      'Ralladura de 1 naranja grande y 1 cucharadita de esencia de vainilla'
    ],
    steps: [
      'Batí los huevos con el azúcar, la manteca tibia, la vainilla y la ralladura de naranja hasta que espumen ligeramente.',
      'Incorporá la harina con el polvo de hornear y, por último, las almendras enteras. Formá un cilindro alargado y algo chato sobre una placa enmantecada.',
      'Horneá a 180 °C durante 20 minutos hasta que esté firme. Retiralo, dejalo entibiar 5 minutos y cortá rebanadas diagonales de 1,5 cm.',
      'Apoyá las rebanadas acostadas en la placa y horneá 7 minutos más para que queden bien crocantes.'
    ],
    bakerSecret:
      'Guardalos en un frasco de vidrio hermético: al tercer día el perfume de la naranja de quinta se vuelve irresistible.'
  },
  3: {
    day: 3,
    sweetName: 'Estrellitas Santafesinas de Canela y Almendra de las Colonias',
    regionOrTradition: 'Santa Fe · Herencia de las colonias agrícolas del Litoral',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '16 estrellas especiadas (sin harina de trigo)',
    culturalStory:
      'En Esperanza, San Carlos y Rafaela, las familias de inmigrantes que poblaron la pampa gringa santafesina adaptaron sus recetas de estrellitas de almendra y canela al verano del Litoral, horneándolas para compartir bajo el ventilador de techo o en la vereda.',
    ingredients: [
      '200 g de harina de almendras (o almendras procesadas bien finas)',
      '120 g de azúcar impalpable',
      '1 clara de huevo grande',
      '1 cucharadita y media colmada de canela en polvo',
      '1/2 cucharadita de jugo de limón'
    ],
    steps: [
      'Batí la clara de huevo con el jugo de limón a nieve firme y agregá de a poco el azúcar impalpable hasta obtener un merengue brillante. Reservá 2 cucharadas colmadas para cubrir las estrellas.',
      'Al resto del merengue sumale la canela y la harina de almendras hasta formar una masa suave.',
      'Estirá la masa entre dos papeles manteca de 7 mm de espesor, cortá estrellitas y pintá la superficie con el merengue blanco reservado.',
      'Horneá a fuego suave (150 °C) apenas 10 a 12 minutos para que el merengue quede blanco arriba y tierno en el centro.'
    ],
    bakerSecret:
      'Pasá el cortante de estrella por azúcar impalpable antes de cada corte para que las puntas salgan impecables.'
  },
  4: {
    day: 4,
    sweetName: 'Suspiros Serranos de Merengue y Azahar de las Monjas',
    regionOrTradition: 'Córdoba · Repostería conventual histórica de la Docta',
    difficultyAndTime: 'Muy sencilla · 15 min de preparación + secado en horno',
    yieldAmount: '24 suspiros livianos',
    culturalStory:
      'Inspirados en la célebre repostería conventual de las Catalinas y las Teresas en la ciudad de Córdoba, estos suspiros blancos perfumados con azahar evocan las nubes de verano sobre las Altas Cumbres y las campanas de las iglesias coloniales.',
    ingredients: [
      '2 claras de huevo a temperatura ambiente',
      '120 g de azúcar común',
      '60 g de azúcar impalpable tamizada',
      '1 pizca de sal y 1/2 cucharadita de agua de azahar',
      'Ralladura muy fina de naranja o limón serrano'
    ],
    steps: [
      'Batí las claras con la pizca de sal hasta que espumen y agregá el azúcar común en forma de lluvia sin dejar de batir hasta lograr un merengue firme y brillante.',
      'Perfumá con las gotitas de agua de azahar e incorporá el azúcar impalpable con espátula y movimientos envolventes.',
      'Con dos cucharitas o manga formá pequeños copos sobre una placa con papel manteca.',
      'Secalos en horno muy bajo (100–110 °C) durante 45 minutos hasta que queden livianos y crocantes.'
    ],
    bakerSecret:
      'En los días húmedos de diciembre en las sierras, dejalos enfriar dentro del horno apagado para que conserven su textura bien seca.'
  },
  5: {
    day: 5,
    sweetName: 'Galletitas Mendocinas de Azúcar Mascabo, Especias y Nueces de Tupungato',
    regionOrTradition: 'Mendoza · Valle de Uco y piedemonte cordillerano',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '22 galletitas crocantes con nuez',
    culturalStory:
      'Al pie de los viñedos mendocinos, diciembre huele a fruta madura y a nueces cosechadas en los valles cordilleranos. Estas galletitas doradas con azúcar rubia y especias dulces son ideales para acompañar una copa fresca al caer la tarde.',
    ingredients: [
      '200 g de harina 0000 y 1/2 cucharadita de polvo de hornear',
      '100 g de manteca pomada',
      '100 g de azúcar mascabo o azúcar rubia',
      '2 cucharadas de leche (o de mistela cuyana)',
      '1 cucharadita de canela, 1/4 cdita. de nuez moscada y 1/4 cdita. de clavo de olor',
      '40 g de nueces mendocinas picadas'
    ],
    steps: [
      'Batí la manteca con el azúcar mascabo y las especias hasta lograr una crema aromática.',
      'Agregá la leche (o mistela) y luego la harina con el polvo de hornear. Uní sin amasar y enfriá el bollo 20 minutos.',
      'Estirá la masa de 4 mm, cortá medallones o rectángulos y presioná suavemente trocitos de nuez sobre cada galletita.',
      'Horneá a 180 °C durante 11 a 13 minutos hasta que los bordes doren.'
    ],
    bakerSecret:
      'Si reemplazás una cucharada de leche por mistela o vino dulce mendocino, la masa adquiere un perfume festivo inolvidable.'
  },
  6: {
    day: 6,
    sweetName: 'Medallones Sanjuaninos de Naranja Confitada al Sol y Chocolate',
    regionOrTradition: 'San Juan · Dulces artesanales de los valles soleados',
    difficultyAndTime: 'Muy sencilla (sin horno) · 20 minutos',
    yieldAmount: '15 medallones frutales bañados en chocolate',
    culturalStory:
      'San Juan es tierra de sol generoso y frutas confitadas artesanales. Estos medallones de naranja en almíbar de miel bañados hasta la mitad en chocolate amargo son un bocado fresco y luminoso para las noches cálidas de diciembre.',
    ingredients: [
      '2 naranjas sanjuaninas de cáscara firme cortadas en rodajas de 4 mm',
      '120 g de azúcar y 1 cucharada de miel',
      '150 ml de agua',
      '120 g de chocolate semiamargo',
      'Nueces o pistachos sanjuaninos picados para decorar'
    ],
    steps: [
      'Colocá en una sartén amplia el agua, el azúcar y la miel. Cuando hierva, acomodá las rodajas de naranja y cocinalas a fuego suave 12 minutos por lado hasta que la cáscara luzca translúcida.',
      'Retiralas sobre papel manteca y dejalas enfriar por completo.',
      'Derretí el chocolate semiamargo a baño María.',
      'Bañá la mitad de cada rodaja en chocolate y espolvoreá con pistachos o nueces picadas.'
    ],
    bakerSecret:
      'San Juan es la principal productora de pistachos de la Argentina: unos pistachos tostados picados sobre el chocolate le dan el toque regional perfecto.'
  },
  7: {
    day: 7,
    sweetName: 'Trufas Blancas de Coco, Limón y Peperina Puntana',
    regionOrTradition: 'San Luis · Sierras de Comechingones y Merlo',
    difficultyAndTime: 'Muy sencilla (sin horno) · 15 minutos',
    yieldAmount: '18 trufas frescas de verano',
    culturalStory:
      'Para las tardes calurosas de diciembre en las sierras de San Luis, cuando nadie quiere encender el horno, estas trufas blancas de coco y limón servidas con hojitas frescas de menta o peperina serrana refrescan toda la mesa navideña.',
    ingredients: [
      '150 g de chocolate blanco picado',
      '60 ml de crema de leche (o 2 cucharadas colmadas de queso crema firme)',
      '80 g de coco rallado (más extra para rebozar)',
      'Ralladura fina de 1 limón',
      'Hojitas frescas de menta o peperina serrana para presentar'
    ],
    steps: [
      'Calentá la crema de leche sin que hierva y volcala sobre el chocolate blanco picado. Dejá reposar 1 minuto y mezclá hasta lograr una crema lisa.',
      'Sumá la ralladura de limón y el coco rallado. Llevá a la heladera 30 minutos para que tome consistencia.',
      'Formá pequeñas esferas con las manos limpias.',
      'Rebozalas en coco rallado extra y servilas bien frías decoradas con hojitas de menta o peperina.'
    ],
    bakerSecret:
      'Escondé una almendra tostada o un trocito de nuez serrana en el corazón de cada trufa antes de rebozarla.'
  },
  8: {
    day: 8,
    sweetName: 'Alfajorcitos Tucumanos de Maicena, Limón de Tafí y Dulce de Leche',
    regionOrTradition: 'Tucumán · El Jardín de la República en el Día del Arbolito',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '16 alfajorcitos navideños',
    culturalStory:
      'El 8 de diciembre, mientras las familias argentinas arman el arbolito y el pesebre, en Tucumán el aire huele a azahares y limones. Estos alfajorcitos de maicena perfumados con ralladura de limón tucumano y rellenos de dulce de leche son los favoritos de grandes y chicos.',
    ingredients: [
      '150 g de almidón de maíz (maicena) y 100 g de harina 0000',
      '1 cucharadita colmada de polvo de hornear',
      '100 g de manteca pomada y 80 g de azúcar impalpable',
      '2 yemas de huevo y 1 cucharadita de cognac o esencia de vainilla',
      'Ralladura fina de 1 limón tucumano bien jugoso',
      '250 g de dulce de leche repostero y coco rallado para los bordes'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar impalpable, la vainilla y la ralladura de limón hasta formar una crema. Agregá las yemas de a una.',
      'Tamizá encima la maicena, la harina y el polvo de hornear. Uní suavemente sin amasar hasta lograr una masa tierna.',
      'Estirá de 5 mm de espesor, cortá tapitas redondas de 4 cm y horneá sobre placa limpia a 170 °C durante 9 a 10 minutos (no deben dorarse).',
      'Una vez frías, unilas de a dos con abundante dulce de leche repostero y hacelas rodar por coco rallado.'
    ],
    bakerSecret:
      'Tamizar dos veces el almidón de maíz con la harina es el secreto para que las tapitas se deshagan en la boca.'
  },
  9: {
    day: 9,
    sweetName: 'Galletitas Salteñas de Miel de Caña y Especias para el Pesebre',
    regionOrTradition: 'Salta · Valles y balcones coloniales en tiempo de villancicos',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '20 figuras para compartir o colgar del arbolito',
    culturalStory:
      'En los patios salteños donde los chicos ensayan villancicos con guitarra y bombo, se hornean galletitas perfumadas con miel de caña norteña, canela y jengibre, recortadas con formas de estrellas, campanas y llamitas para convidar en la novena.',
    ingredients: [
      '240 g de harina 0000 y 1/2 cucharadita de bicarbonato de sodio',
      '75 g de manteca pomada y 75 g de azúcar rubia o mascabo',
      '3 cucharadas soperas de miel de caña (o miel pura de abejas)',
      '1 huevo chico',
      '1 cucharadita de jengibre en polvo, 1 cdita. de canela y 1 pizca de clavo de olor',
      'Glasé real (1 clara + 200 g de azúcar impalpable + gotas de limón) para filetear'
    ],
    steps: [
      'Batí la manteca con el azúcar rubia, la miel y las especias. Incorporá el huevo.',
      'Sumá la harina tamizada con el bicarbonato hasta formar una masa lisa. Envolvela y enfriá 30 minutos en la heladera.',
      'Estirá de 4 mm, cortá figuras navideñas (si querés colgarlas del arbolito, haceles un agujerito arriba con un sorbete antes de hornear).',
      'Horneá a 180 °C durante 10 minutos. Cuando enfríen, dibujá bordes blancos con glasé.'
    ],
    bakerSecret:
      'La miel de caña del noroeste argentino les regala un color bronceado profundo y un aroma acaramelado único.'
  },
  10: {
    day: 10,
    sweetName: 'Empanadillas Jujeñas Dulces de Cayote, Nuez y Canela',
    regionOrTradition: 'Jujuy · Tradición de la Quebrada de Humahuaca y los Valles',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '14 pastelitos o empanadillas al horno',
    culturalStory:
      'En Jujuy, durante las adoraciones al Niño y los bailes de las cintas frente a los pesebres, nunca faltan las empanadillas horneadas rellenas de dulce de cayote casero con nueces picadas y espolvoreadas con azúcar impalpable.',
    ingredients: [
      '14 tapitas de masa criolla para horno (o 200 g de harina, 60 g de manteca, 1 yema y 4 cdas. de agua tibia)',
      '250 g de dulce de cayote artesanal (o dulce de batata/membrillo en cubitos)',
      '60 g de nueces picadas',
      '1/2 cucharadita de canela en polvo y ralladura de 1/2 naranja',
      'Azúcar impalpable para espolvorear al salir del horno'
    ],
    steps: [
      'Mezclá en un bol el dulce de cayote con las nueces picadas, la canela y la ralladura de naranja.',
      'Colocá una cucharada colmada del relleno en el centro de cada tapita, humedecé apenas el borde con agua y cerrá haciendo un repulgue criollo.',
      'Acomodalas en una placa apenas enmantecada y horneá a 190 °C durante 14 a 15 minutos hasta que estén doradas.',
      'Dejalas entibiar y espolvorealas con azúcar impalpable y una pizca de canela.'
    ],
    bakerSecret:
      'Si tu dulce de cayote está muy firme, entibialo unos segundos con una cucharadita de agua o jugo de naranja antes de mezclarlo con las nueces.'
  },
  11: {
    day: 11,
    sweetName: 'Rosquete Santiagueño Rápido con Glasé Blanco de Limón',
    regionOrTradition: 'Santiago del Estero · Madre de Ciudades y cuna de vidalas',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '12 rosquetes tiernos glaseados',
    culturalStory:
      'En Santiago del Estero, bajo la sombra generosa del algarrobo, las fiestas se celebran con rosquetes perfumados con anís o naranja y cubiertos por su clásico baño blanco brillante, compañeros inseparables del mate dulce y las vidalas navideñas.',
    ingredients: [
      '250 g de harina 0000 y 1 cucharadita colmada de polvo de hornear',
      '60 g de manteca blanda y 70 g de azúcar',
      '2 huevos y 2 cucharadas de leche tibia',
      '1 cucharadita de semillas de anís (o ralladura de 1 naranja)',
      'Para el baño blanco: 1 clara de huevo, 180 g de azúcar impalpable y 1 cucharadita de jugo de limón'
    ],
    steps: [
      'Batí los huevos con el azúcar, la manteca blanda, la leche y el anís (o ralladura de naranja).',
      'Incorporá la harina con el polvo de hornear hasta formar una masa tierna. Dividila en 12 porciones, hacé rollitos y uní las puntas formando rosquitas.',
      'Horneá en placa enmantecada a 180 °C durante 15 minutos hasta que estén dorados.',
      'Batí la clara con el azúcar impalpable y el limón a punto merengue firme, bañá la parte superior de cada rosquete tibio y dejalos secar.'
    ],
    bakerSecret:
      'Bañar los rosquetes mientras todavía están apenas tibios hace que el glasé forme esa costrita brillante tan característica de Santiago.'
  },
  12: {
    day: 12,
    sweetName: 'Turrón Riojano Blando de Maní, Miel y Frutas Secas',
    regionOrTradition: 'La Rioja · Mesa navideña de los llanos y valles riojanos',
    difficultyAndTime: 'Muy sencilla (sin horno) · 15 minutos + frío',
    yieldAmount: '1 tableta familiar (12 porciones)',
    culturalStory:
      'En los días previos al histórico Tinkunaco riojano y la Nochebuena, las familias preparan turrones caseros con miel de los valles, maní tostado y nueces de Famatina, celebrando el encuentro fraterno alrededor de la mesa.',
    ingredients: [
      '250 g de maní tostado sin sal (o mitad maní y mitad almendras/nueces)',
      '120 g de miel pura de abejas',
      '80 g de azúcar mascabo o común',
      '50 g de manteca o pasta de maní natural',
      '1 cucharadita de esencia de vainilla y 1 pizca de canela'
    ],
    steps: [
      'Procesá 180 g del maní tostado hasta obtener una pasta granulada con textura, y picá a cuchillo los 70 g restantes para que se sientan los trocitos.',
      'En una cacerolita a fuego bajo calentá la miel con el azúcar y la manteca durante 3 minutos revolviendo siempre hasta que se integren.',
      'Retirá del fuego, sumá la vainilla, la canela, el maní procesado y el maní picado. Mezclá bien.',
      'Volcá en una budinera forrada con papel manteca, presioná bien y llevá a la heladera 2 horas antes de cortar en barras.'
    ],
    bakerSecret:
      'Tostar apenas unos minutos las nueces y el maní antes de usarlos despierta sus aceites naturales y multiplica el sabor del turrón.'
  },
  13: {
    day: 13,
    sweetName: 'Panecillos Catamarqueños Dorados con Nueces y Pasas Rubias',
    regionOrTradition: 'Catamarca · Valles de Belén, Londres y Santa María',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '10 panecillos dulces en forma de espiral',
    culturalStory:
      'Catamarca es tierra de nogales centenarios e higueras. Estos panecillos dorados en forma de doble espiral, tiernos y adornados con nueces catamarqueñas y pasas de uva rubias, iluminan la mesa de diciembre como pequeñas lámparas de fiesta.',
    ingredients: [
      '250 g de harina 0000 y 1 cucharadita colmada de polvo de hornear',
      '80 ml de leche tibia con 1 pizca de cúrcuma o azafrán para dar tono dorado',
      '60 g de manteca derretida y 60 g de azúcar',
      '1 huevo batido (reservá 1 cucharada para pincelar)',
      '40 g de pasas de uva rubias y 40 g de mitades de nuez catamarqueña'
    ],
    steps: [
      'Entibiá la leche con la pizca de azafrán o cúrcuma, la manteca derretida y el azúcar.',
      'En un bol mezclá la harina con el polvo de hornear, agregá la leche dorada y el huevo hasta formar una masa suave.',
      'Dividí en 10 porciones, hacé cordones de 20 cm y enrollá cada punta hacia el centro en sentidos opuestos formando una «S». Colocá una pasa o media nuez en cada espiral.',
      'Pincelá con huevo y horneá a 180 °C durante 13 a 15 minutos hasta que luzcan dorados.'
    ],
    bakerSecret:
      'Remojar las pasas rubias 10 minutos en agua tibia o jugo de naranja evita que se sequen durante el horneado.'
  },
  14: {
    day: 14,
    sweetName: 'Budincitos Correntinos de Mandarina, Miel de Caña yNuez Pecán',
    regionOrTradition: 'Corrientes · Quintas cítricas junto al río Paraná',
    difficultyAndTime: 'Muy sencilla · 30 minutos',
    yieldAmount: '8 mini budines húmedos glaseados',
    culturalStory:
      'En las casas correntinas donde se arma el pesebre del Niño Rupá perfumado con flores de verano, los cítricos del Litoral son protagonistas. Estos budincitos húmedos de mandarina o naranja con nueces pecán perfuman todo el patio.',
    ingredients: [
      '180 g de harina leudante (o harina 0000 + 1 cdita. y media de polvo de hornear)',
      '100 g de azúcar y 2 huevos',
      '70 ml de aceite neutro (o manteca derretida)',
      'Jugo y ralladura de 2 mandarinas dulces (o 1 naranja grande)',
      '50 g de nueces pecán picadas y 100 g de azúcar impalpable para el glasé cítrico'
    ],
    steps: [
      'Batí los huevos con el azúcar y la ralladura cítrica durante 3 minutos hasta lograr una mezcla espumosa.',
      'Agregá el aceite y el jugo de fruta, y luego incorporá la harina tamizada y las nueces pecán.',
      'Distribuí en moldes de mini budín o pirotines grandes enmantecados y horneá a 175 °C durante 18 a 20 minutos.',
      'Bañalos tibios con un glasé preparado con el azúcar impalpable y unas gotas de jugo de mandarina.'
    ],
    bakerSecret:
      'Pincelar los budincitos apenas salen del horno con jugo cítrico puro antes del glasé los mantiene húmedos por días.'
  },
  15: {
    day: 15,
    sweetName: 'Galletitas Misioneras de Miel de Monte, Naranja y Yerba Mate Suave',
    regionOrTradition: 'Misiones · Selva paranaense y tierra colorada',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '20 galletitas aromáticas de verano',
    culturalStory:
      'En Misiones, donde las fiestas reúnen tradiciones guaraníes, criollas e inmigrantes de toda Europa en plena selva subtropical, la miel de monte y los cítricos se combinan en galletitas doradas llenas de aroma y carácter regional.',
    ingredients: [
      '220 g de harina 0000 y 1 cucharadita de polvo de hornear',
      '80 g de manteca pomada y 70 g de azúcar rubia',
      '2 cucharadas colmadas de miel pura',
      '1 huevo mediano',
      'Ralladura de 1 naranja misionera y 1/2 cucharadita de canela',
      'Azúcar rubia extra para espolvorear antes de hornear'
    ],
    steps: [
      'Batí la manteca con el azúcar rubia, la miel, la ralladura de naranja y la canela hasta lograr una crema.',
      'Incorporá el huevo y luego la harina con el polvo de hornear hasta formar un bollo tierno. Enfriá 15 minutos.',
      'Estirá la masa de 5 mm, cortá medallones o flores y espolvorealos con una pizca de azúcar rubia.',
      'Horneá a 180 °C durante 10 a 12 minutos hasta que los bordes tomen color ámbar.'
    ],
    bakerSecret:
      'Servilas tibias o frías acompañadas de un tereré de jugo de naranja bien helado o unos mates al atardecer.'
  },
  16: {
    day: 16,
    sweetName: 'Torta Frita y Buñuelos Dulces Entrerrianos con Miel de Palma y Naranja',
    regionOrTradition: 'Entre Ríos · Tradición de las estaciones de pueblo y costas del Uruguay',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '16 bocaditos dorados en almíbar cítrico',
    culturalStory:
      'Cuando el tren llegaba a las estaciones entrerrianas trayendo a los hijos y nietos para pasar las fiestas en el pueblo, las cocinas los recibían con bocaditos tibios perfumados con cáscara de naranja de Concordia y miel de la región.',
    ingredients: [
      '200 g de harina leudante',
      '1 huevo y 80 ml de leche',
      '2 cucharadas de azúcar y 1 cucharada de manteca derretida',
      'Ralladura de 1 naranja entrerriana',
      'Para el baño: 4 cucharadas de miel, 2 cucharadas de jugo de naranja y 1 pizca de canela'
    ],
    steps: [
      'Mezclá en un bol el huevo, el azúcar, la leche, la manteca derretida y la ralladura de naranja. Agregá la harina leudante hasta formar una masa suave.',
      'Formá pequeñas bolitas o bastoncitos y cocinalos al horno fuerte (200 °C en placa enmantecada durante 12 minutos) o dorados en sartén hasta que estén esponjosos.',
      'Calentá la miel con el jugo de naranja y la canela durante 1 minuto.',
      'Pincelá los bocaditos calientes con el almíbar de miel y naranja antes de servir.'
    ],
    bakerSecret:
      'Unas semillitas de sésamo tostado o nuez picada por encima del baño de miel les dan un contraste crocante delicioso.'
  },
  17: {
    day: 17,
    sweetName: 'Estrellas Chaqueñas de Algarroba, Miel y Naranja',
    regionOrTradition: 'Chaco · Sabores nativos del monte chaqueño',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '20 estrellas con notas de cacao natural',
    culturalStory:
      'La harina de algarroba, fruto sagrado de los bosques del Gran Chaco, tiene un sabor naturalmente dulce que recuerda al cacao y al café tostado. Combinada con naranja y miel, da vida a unas estrellas navideñas profundamente argentinas.',
    ingredients: [
      '160 g de harina de trigo 0000 y 40 g de harina de algarroba (o cacao dulce)',
      '100 g de manteca blanda y 80 g de azúcar',
      '1 huevo y 1 cucharada de miel del Chaco',
      'Ralladura de 1 naranja',
      'Azúcar impalpable para decorar el centro de cada estrella'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar, la miel y la ralladura de naranja. Agregá el huevo.',
      'Tamizá juntas la harina común y la harina de algarroba e incorporalas hasta formar un bollo tierno de color chocolate.',
      'Estirá de 5 mm de espesor, cortá estrellas y acomodalas en una placa con papel manteca.',
      'Horneá a 175 °C apenas 10 minutos. Cuando enfríen, espolvoreá suavemente con azúcar impalpable.'
    ],
    bakerSecret:
      'Como la harina de algarroba ya es oscura y dulce, guiáte por el aroma para retirarlas del horno a los 10 minutos exactos.'
  },
  18: {
    day: 18,
    sweetName: 'Bombones Formoseños de Chocolate, Maní Crocante y Cascaritas Cítricas',
    regionOrTradition: 'Formosa · Dulces frescos del Litoral subtropial',
    difficultyAndTime: 'Muy sencilla (sin horno) · 15 minutos',
    yieldAmount: '16 rocas o medallones de chocolate',
    culturalStory:
      'En las cálidas noches de diciembre en Formosa, los dulces sin horno son los grandes aliados de la mesa familiar. Estos medallones de chocolate con maní tostado, pasas y cascaritas de naranja o pomelo se preparan en quince minutos.',
    ingredients: [
      '200 g de chocolate semiamargo de buena calidad',
      '60 g de maní tostado sin sal (o castañas/almendras)',
      '40 g de pasas de uva o arándanos secos',
      '30 g de cascaritas de naranja confitadas picadas (o ralladura fresca)',
      '1 pizca de sal fina para realzar el chocolate'
    ],
    steps: [
      'Derretí el chocolate semiamargo a baño María suave o en intervalos de 30 segundos en el microondas.',
      'Incorporá la mitad del maní, las pasas y las cascaritas cítricas dentro del chocolate fundido.',
      'Con una cuchara, formá medallones o roquitas sobre una bandeja cubierta con papel manteca y coroná con el resto de los frutos por encima.',
      'Llevá a la heladera 20 minutos hasta que el chocolate cristalice.'
    ],
    bakerSecret:
      'Sacalos de la heladera apenas 5 minutos antes de llevarlos a la mesa de brindis para disfrutar todo el aroma del cacao.'
  },
  19: {
    day: 19,
    sweetName: 'Pastelitos y Cuadraditos Pampeanos de Membrillo y Coco («Frola de Campo»)',
    regionOrTradition: 'La Pampa · Sobremesa tradicional de las pulperías y estancias',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '16 cuadraditos navideños para cortar con la mano',
    culturalStory:
      'En toda la llanura pampeana no hay reunión familiar ni sobremesa de diciembre sin el sabor entrañable del dulce de membrillo. Estos cuadraditos de masa tierna a la manteca con corazón de membrillo y lluvia de coco se sirven en bandeja para que cada uno tome el suyo.',
    ingredients: [
      '220 g de harina 0000 y 1 cucharadita de polvo de hornear',
      '100 g de manteca fría en cubos y 70 g de azúcar',
      '1 huevo y 1 cucharadita de esencia de vainilla',
      '300 g de dulce de membrillo (o batata) pisado con 2 cucharadas de agua tibia o oporto',
      '40 g de coco rallado o nueces picadas para el enrejado superior'
    ],
    steps: [
      'Hacé un arenado frotando con los dedos la harina, el polvo de hornear, el azúcar y la manteca fría. Sumá el huevo y la vainilla para unir la masa. Reservá un tercio del bollo.',
      'Con los dos tercios restantes forrá la base de un molde rectangular chico (20x20 cm) enmantecado.',
      'Cubrí con el dulce de membrillo ablandado y por encima distribuí el tercio de masa restante desmigado con el coco rallado.',
      'Horneá a 180 °C durante 22 a 25 minutos hasta que dore. Dejá enfriar y cortá en 16 cuadraditos.'
    ],
    bakerSecret:
      'Pisar el dulce de membrillo con una cucharada de jugo de naranja o vino dulce en vez de agua lo deja brillante y sedoso.'
  },
  20: {
    day: 20,
    sweetName: 'Galletitas Patagónicas de Manteca, Chocolate y Frutos Rojos del Bosque',
    regionOrTradition: 'Neuquén · Cordillera de los Andes y bosques de arrayanes',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '18 galletitas rellenas con dulce de frambuesa',
    culturalStory:
      'En los valles cordilleranos de Neuquén, diciembre llega con la cosecha de las primeras frambuesas, guindas y frutillas patagónicas. Estas galletitas de manteca con centro brillante de mermelada de frutos rojos parecen pequeñas joyas del bosque.',
    ingredients: [
      '200 g de harina 0000',
      '110 g de manteca pomada y 70 g de azúcar impalpable',
      '1 yema de huevo y 1 cucharadita de esencia de vainilla',
      '5 cucharadas de mermelada patagónica de frambuesa, rosa mosqueta o frutos rojos',
      'Opcional: hilos de chocolate derretido para decorar'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar impalpable, la yema y la vainilla. Incorporá la harina hasta formar una masa tierna.',
      'Formá bolitas del tamaño de una nuez, acomodalas en una placa con papel manteca y hundí suavemente el centro de cada una con el pulgar o el cabo de una cuchara de madera.',
      'Rellená cada huequito con media cucharadita de mermelada de frambuesa o rosa mosqueta.',
      'Horneá a 175 °C durante 12 a 14 minutos hasta que la base esté apenas dorada.'
    ],
    bakerSecret:
      'Enfriar la placa con las galletitas ya formadas 10 minutos en la heladera antes de hornear mantiene su forma redonda perfecta.'
  },
  21: {
    day: 21,
    sweetName: 'Soles Australes de Limón, Miel de Cordillera y Almendras',
    regionOrTradition: 'Río Negro · Solsticio de verano en el Alto Valle y Bariloche',
    difficultyAndTime: 'Muy sencilla · 22 minutos',
    yieldAmount: '18 medallones luminosos con glasé dorado',
    culturalStory:
      'El 21 de diciembre celebramos en la Argentina el solsticio de verano: el día más largo y luminoso del año en el hemisferio sur. Estos medallones cítricos con miel de la cordillera rionegrina festejan la plenitud de la luz.',
    ingredients: [
      '200 g de harina 0000 y 1/2 cucharadita de polvo de hornear',
      '100 g de manteca pomada y 75 g de azúcar',
      '1 huevo y 1 cucharada de miel pura',
      'Ralladura de 1 limón grande y 1/2 naranja',
      'Para el glasé solar: 100 g de azúcar impalpable, 2 cdas. de jugo de naranja y almendras fileteadas'
    ],
    steps: [
      'Batí la manteca con el azúcar, la miel y las ralladuras cítricas hasta lograr una crema perfumada. Sumá el huevo.',
      'Incorporá la harina con el polvo de hornear, enfriá 15 minutos, estirá de 5 mm y cortá discos redondos.',
      'Horneá a 175 °C durante 11 minutos.',
      'Una vez fríos, cubrilos con el glasé de jugo de naranja y decorá los bordes con almendras fileteadas como rayos de sol.'
    ],
    bakerSecret:
      'Una gotita de miel dentro del glasé de naranja le da un brillo espejo natural sin necesidad de colorantes.'
  },
  22: {
    day: 22,
    sweetName: 'Bocaditos de Torta Negra Galesa Rápida de las Capillas del Chubut',
    regionOrTradition: 'Chubut · Tradición galesa-patagónica de Gaiman y Trevelin',
    difficultyAndTime: 'Sencilla · 35 minutos',
    yieldAmount: '16 cuadraditos húmedos de frutas y especias',
    culturalStory:
      'Desde 1865, los colonos galeses del valle del río Chubut legaron a la Patagonia una de las joyas de nuestra pastelería nacional: la Torta Negra Galesa. Esta versión rápida en cuadraditos conserva todo su perfume de frutas maceradas, azúcar negra y especias.',
    ingredients: [
      '180 g de harina 0000, 1 cdita. de polvo de hornear y 1/2 cdita. de bicarbonato',
      '100 g de manteca y 100 g de azúcar negra (o mascabo)',
      '2 huevos',
      '150 g de pasas de uva sin semilla y ciruelas o frutas abrillantadas picadas',
      '60 ml de té negro fuerte caliente (con 1 chorrito opcional de ron o oporto)',
      '1 cucharadita de canela, 1/2 de nuez moscada y 1/4 de clavo de olor'
    ],
    steps: [
      'Remojá las pasas y frutas picadas en el té negro caliente durante 15 minutos.',
      'Batí la manteca con el azúcar negra y las especias, y agregá los huevos de a uno.',
      'Incorporá las frutas con todo su líquido de té y, por último, la harina tamizada con el polvo de hornear y el bicarbonato.',
      'Horneá en molde cuadrado (20x20 cm) forrado con papel manteca a 170 °C durante 25 a 28 minutos. Cortá en cuadraditos una vez frío.'
    ],
    bakerSecret:
      'Envueltos en papel manteca y guardados en lata, estos cuadraditos galeses están aún más ricos y húmedos al segundo o tercer día.'
  },
  23: {
    day: 23,
    sweetName: 'Masitas Santacruceñas de Calafate (o Arándanos) y Chocolate Blanco',
    regionOrTradition: 'Santa Cruz · Estepa y glaciares bajo la Cruz del Sur',
    difficultyAndTime: 'Muy sencilla · 22 minutos',
    yieldAmount: '16 galletitas artesanales',
    culturalStory:
      'Dice la antigua leyenda patagónica que «quien come calafate siempre vuelve al sur». Estas galletitas tiernas con mermelada o frutos de calafate (o arándanos patagónicos) y trocitos de chocolate blanco homenajean los cielos australes de Santa Cruz.',
    ingredients: [
      '200 g de harina 0000 y 1 cucharadita de polvo de hornear',
      '100 g de manteca pomada y 80 g de azúcar',
      '1 huevo y 1 cucharadita de esencia de vainilla',
      '70 g de chocolate blanco picado en trocitos',
      '4 cucharadas de dulce de calafate, arándanos o frutos del bosque'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar, el huevo y la vainilla hasta lograr una crema.',
      'Incorporá la harina con el polvo de hornear y los trocitos de chocolate blanco.',
      'Tomá cucharadas de masa, acomodalas en una placa con papel manteca dejando espacio entre sí y colocá media cucharadita de dulce de calafate o arándanos en el centro de cada una.',
      'Horneá a 175 °C durante 12 a 13 minutos hasta que los bordes estén apenas dorados.'
    ],
    bakerSecret:
      'El contraste ácido del fruto patagónico con el dulzor cremoso del chocolate blanco las vuelve inolvidables.'
  },
  24: {
    day: 24,
    sweetName: 'Budín Austral de Nochebuena con Frutas Secas, Naranja y Glaseado',
    regionOrTradition: 'Tierra del Fuego · La mesa de Nochebuena en el Fin del Mundo',
    difficultyAndTime: 'Sencilla · 40 minutos',
    yieldAmount: '1 budín festivo para 10 porciones',
    culturalStory:
      'En Ushuaia y Río Grande, cuando llega la medianoche del 24 de diciembre todavía perdura en el horizonte un resplandor azul del sol de verano. Este budín húmedo cargado de nueces, almendras y naranja se prepara en la misma tarde de Nochebuena sin tiempos de levado.',
    ingredients: [
      '220 g de harina 0000 y 2 cucharaditas de polvo de hornear',
      '110 g de manteca pomada y 120 g de azúcar',
      '3 huevos medianos',
      '3 cucharadas de leche y 1 cucharadita de agua de azahar (o vainilla)',
      'Ralladura de 1 naranja y 1 limón',
      '130 g de mezcla de nueces, almendras, pasas y cerezas o arándanos (espolvoreados con 1 cda. de harina)'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar, las ralladuras y el agua de azahar hasta obtener una crema blanca. Agregá los huevos de a uno batiendo bien.',
      'Incorporá la harina tamizada con el polvo de hornear alternando con la leche.',
      'Por último, sumá con espátula las frutas secas previamente pasadas por una cucharada de harina (para que no decanten al fondo).',
      'Horneá en budinera enmantecada a 170 °C durante 35 a 40 minutos. Una vez frío, bañalo con glasé de limón y frutas.'
    ],
    bakerSecret:
      'Pasar las nueces y frutas por una cucharada de harina seca antes de integrarlas garantiza que queden repartidas en cada rebanada.'
  },
  25: {
    day: 25,
    sweetName: 'Pan Dulce Criollo Rápido de la Mañana de Navidad (Sin Amasado Largo)',
    regionOrTradition: 'República Argentina · El clásico nacional del 25 de diciembre',
    difficultyAndTime: 'Sencilla · 45 minutos',
    yieldAmount: '1 pan dulce mediano de 650 g',
    culturalStory:
      'No hay Navidad argentina sin el perfume a agua de azahar, miel, vainilla y frutas secas de un Pan Dulce compartido en familia el 25 de diciembre con unos mates o una copa fresca. Esta receta casera sin levados interminables permite hornearlo fresco en cualquier hogar.',
    ingredients: [
      '280 g de harina 0000, 2 cucharaditas colmadas de polvo de hornear y 1 pizca de sal',
      '100 g de manteca pomada, 100 g de azúcar y 1 cucharada de miel',
      '3 huevos y 60 ml de leche tibia',
      '1 cucharadita de agua de azahar, 1 cdita. de esencia de vainilla y ralladura de 1 naranja',
      '160 g de nueces, almendras, castañas, chips de chocolate o frutas a elección',
      'Para el glasé: 120 g de azúcar impalpable, gotas de jugo de limón y frutas secas para coronar'
    ],
    steps: [
      'Batí en un bol la manteca blanda con el azúcar, la miel, la ralladura de naranja, la vainilla y el agua de azahar hasta lograr una crema muy perfumada.',
      'Agregá los huevos de a uno y luego intercalá la harina tamizada con el polvo de hornear y la leche tibia.',
      'Sumá los frutos secos (o chips de chocolate) con movimientos envolventes y volcá la preparación en un molde de papel para pan dulce de 1/2 kg (o molde redondo alto enmantecado).',
      'Horneá a 170 °C durante 35 a 40 minutos (hasta que al insertar un palillo salga limpio). Dejalo enfriar y coronalo con glasé blanco y frutos secos.'
    ],
    bakerSecret:
      'Esa combinación exacta de ralladura de naranja fresca, una cucharada de miel y unas gotas de agua de azahar es el alma del auténtico Pan Dulce argentino.'
  }
};

export function getChristmasSweetRecipe(day: number): ChristmasSweetRecipe {
  const base = CHRISTMAS_RECIPES[day] || CHRISTMAS_RECIPES[1];
  return {
    ...base,
    imageUrl: RECIPE_IMAGES_BY_DAY[day] || RECIPE_IMAGES_BY_DAY[1]
  };
}
