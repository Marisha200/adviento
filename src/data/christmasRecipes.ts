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
  1: '/assets/aistudio/puerta1_8f9d3638.jpg',
  2: '/assets/aistudio/puerta2_a3218e9a.jpg',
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
    sweetName: 'Coronas de Manteca y Vainilla para el Té de Adviento',
    regionOrTradition: 'Tradición centroeuropea y mesa de té familiar',
    difficultyAndTime: 'Muy sencilla · 25 minutos',
    yieldAmount: '20 galletitas en forma de corona',
    culturalStory:
      'Para celebrar el encendido de la primera vela de la corona de Adviento, las panaderías de invierno hornean pequeñas rosquitas de manteca perfumadas con vainilla y limón, decoradas como diminutas coronas verdes y rojas.',
    ingredients: [
      '200 g de harina 0000',
      '100 g de manteca pomada (a temperatura ambiente)',
      '70 g de azúcar impalpable (más extra para el glasé)',
      '1 yema de huevo',
      '1 cucharadita de esencia de vainilla y ralladura de 1/2 limón',
      '1 cucharada de jugo de limón, pistachos o maní picado y pasas o arándanos para decorar'
    ],
    steps: [
      'Batí en un bol la manteca blanda con el azúcar impalpable, la esencia de vainilla y la ralladura de limón hasta obtener una crema lisa. Incorporá la yema.',
      'Agregá la harina tamizada y uní con las manos sin amasar de más hasta formar un bollo tierno. Dejalo descansar 15 minutos en la heladera.',
      'Estirá la masa de 5 mm de espesor, cortá círculos con un cortante o vaso y haceles un pequeño hueco en el centro con una tapita para darles forma de corona.',
      'Horneá a 175 °C durante 10 a 12 minutos (deben quedar blanquitas con la base apenas dorada). Una vez frías, bañalas con glasé (azúcar impalpable y unas gotas de jugo de limón) y decoralas como coronitas.'
    ],
    bakerSecret:
      'No dejes que se doren demasiado en el horno: el secreto de las masitas de manteca es retirarlas apenas la base toma color.'
  },
  2: {
    day: 2,
    sweetName: 'Biscotti Crujientes de Almendras, Piñones y Naranja',
    regionOrTradition: 'Tradición alpina e italiana de invierno',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '18 biscotti ideales para conservar en frasco',
    culturalStory:
      'Inspirados en los bosques perennes y en los frutos que guardan las piñas de los pinos, estos bastoncitos crocantes de naranja y frutos secos se conservan semanas enteras en latas navideñas para acompañar el café o el té.',
    ingredients: [
      '220 g de harina 0000 y 1 cucharadita de polvo de hornear',
      '100 g de azúcar común',
      '2 huevos medianos',
      '40 g de manteca derretida tibia',
      '80 g de almendras enteras (o mezcla con piñones o nueces)',
      'Ralladura de 1 naranja grande y 1 cucharadita de extracto de vainilla'
    ],
    steps: [
      'Batí los huevos con el azúcar, la manteca tibia, la vainilla y la ralladura de naranja hasta que espumen ligeramente.',
      'Incorporá la harina con el polvo de hornear y, por último, las almendras enteras. Con las manos apenas enharinadas, formá un cilindro alargado y algo chato sobre una placa con papel manteca.',
      'Horneá a 180 °C durante 20 minutos hasta que esté firme. Retiralo, dejalo entibiar 5 minutos y cortá rebanadas diagonales de 1,5 cm con cuchillo serrucho.',
      'Apoyá las rebanadas acostadas en la placa y horneá 7 minutos más para que queden bien crocantes.'
    ],
    bakerSecret:
      'Guardalos en un frasco de vidrio hermético: al tercer día el perfume de la cáscara de naranja se vuelve aún más intenso.'
  },
  3: {
    day: 3,
    sweetName: 'Estrellitas Alemanas de Canela y Almendra (Zimtsterne fáciles)',
    regionOrTradition: 'Alemania (Múnich y Suabia · Tradición de los primeros calendarios)',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '16 estrellas especiadas (sin harina de trigo)',
    culturalStory:
      'En los hogares alemanes donde Gerhard Lang imprimió los primeros calendarios de Adviento, diciembre comienza con el aroma de las Zimtsterne: estrellitas tiernas de almendra y canela cubiertas por una nieve blanca de merengue.',
    ingredients: [
      '200 g de harina de almendras (o almendras procesadas bien finas)',
      '120 g de azúcar impalpable',
      '1 clara de huevo grande',
      '1 cucharadita y media bien colmada de canela en polvo',
      '1/2 cucharadita de jugo de limón'
    ],
    steps: [
      'Batí la clara de huevo con el jugo de limón a nieve firme y agregá de a poco el azúcar impalpable hasta lograr un merengue brillante. Reservá 2 cucharadas colmadas en una taza para cubrir las estrellas.',
      'Al resto del merengue sumale la canela y la harina de almendras hasta formar una masa suave que no se pegue a los dedos.',
      'Estirá la masa entre dos papeles manteca (o espolvoreando azúcar impalpable) de 7 mm de espesor, cortá estrellitas y pintá la superficie con el merengue blanco que habías reservado.',
      'Horneá a fuego suave (150 °C) apenas 10 a 12 minutos para que el merengue quede blanco por arriba y el centro permanezca tierno.'
    ],
    bakerSecret:
      'Sumergí el cortante de estrella en azúcar impalpable antes de cada corte para que las puntas salgan perfectas.'
  },
  4: {
    day: 4,
    sweetName: 'Suspiros Blancos de Merengue y Agua de Azahar',
    regionOrTradition: 'Repostería conventual mediterránea y rioplatense',
    difficultyAndTime: 'Muy sencilla · 15 min de preparación + secado en horno',
    yieldAmount: '24 suspiros livianos',
    culturalStory:
      'Blancos y ligeros como la pluma del ángel y los lirios del fresco de la Anunciación, estos pequeños suspiros perfumados con agua de azahar —el mismo aroma del pan dulce argentino— se deshacen suavemente en el paladar.',
    ingredients: [
      '2 claras de huevo a temperatura ambiente',
      '120 g de azúcar común',
      '60 g de azúcar impalpable tamizada',
      '1 pizca de sal y 1/2 cucharadita de agua de azahar (o esencia de vainilla)',
      'Opcional: hebras finas de cáscara de naranja o grageas doradas'
    ],
    steps: [
      'Batí las claras con la pizca de sal hasta que espumen. Empezá a agregar el azúcar común en forma de lluvia sin dejar de batir hasta obtener un merengue firme y brillante que forme picos.',
      'Perfumá con las gotitas de agua de azahar e incorporá el azúcar impalpable con espátula y movimientos envolventes.',
      'Con dos cucharitas (o manga) formá pequeños copos sobre una placa con papel manteca.',
      'Secalos en horno muy bajo (100–110 °C, con la puerta apenas entreabierta si tu horno es fuerte) durante 45 minutos hasta que se despeguen solos del papel.'
    ],
    bakerSecret:
      'Si te sobran yemas de esta receta, usalas para el Pan Dulce o las coronitas de manteca del Día 1.'
  },
  5: {
    day: 5,
    sweetName: 'Galletitas Speculaas Caseras de Sinterklaas',
    regionOrTradition: 'Países Bajos y Bélgica (Víspera del 5 de diciembre)',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '22 galletitas especiadas',
    culturalStory:
      'En los Países Bajos, ningún zapato dejado junto a la chimenea el 5 de diciembre queda sin sus galletitas Speculaas: crocantes, doradas con azúcar rubia y perfumadas con las especias que llegaban en los antiguos barcos mercantes.',
    ingredients: [
      '200 g de harina 0000 y 1/2 cucharadita de polvo de hornear',
      '100 g de manteca pomada',
      '100 g de azúcar mascabo o azúcar rubia',
      '2 cucharadas de leche',
      '1 cucharadita de canela, 1/4 cdita. de nuez moscada, 1/4 cdita. de clavo de olor y 1/4 cdita. de jengibre',
      '30 g de almendras fileteadas o picadas para la base'
    ],
    steps: [
      'Batí la manteca con el azúcar mascabo y la mezcla de especias hasta formar una pasta cremosa y perfumada.',
      'Agregá la leche y luego la harina con el polvo de hornear. Uní sin amasar, formá un bloque achatado y llevalo a la heladera 20 minutos.',
      'Estirá la masa de 4 mm, cortá rectángulos o figuras y presioná suavemente unas almendras picadas sobre cada galletita.',
      'Horneá a 180 °C durante 11 a 13 minutos. Al enfriarse sobre una rejilla quedan maravillosamente crocantes.'
    ],
    bakerSecret:
      'Podés grabarles dibujos simples antes de hornear presionando la base de un vaso de vidrio tallado sobre la masa.'
  },
  6: {
    day: 6,
    sweetName: 'Medallones Dorados de Naranja, Miel y Chocolate («Monedas de San Nicolás»)',
    regionOrTradition: 'Tradición europea de San Nicolás de Bari',
    difficultyAndTime: 'Muy sencilla (sin horno) · 20 minutos',
    yieldAmount: '15 medallones frutales y chocolatosos',
    culturalStory:
      'Desde el siglo XIX, las monedas de chocolate y las naranjas dulces simbolizan las tres bolsas de oro que San Nicolás dejó en secreto. Estos medallones combinan rodajas de naranja almibarada rápida con chocolate semiamargo.',
    ingredients: [
      '2 naranjas de cáscara firme cortadas en rodajas finas de 4 mm',
      '120 g de azúcar y 1 cucharada de miel',
      '150 ml de agua',
      '120 g de chocolate semiamargo de buena calidad',
      'Maní crocante picado o escamas de sal marina y ralladura de naranja'
    ],
    steps: [
      'Colocá en una sartén amplia el agua, el azúcar y la miel. Cuando rompa el hervor, acomodá las rodajas de naranja en una sola capa y cocinalas a fuego suave 12 minutos por lado hasta que la cáscara se vea translúcida.',
      'Retiralas sobre papel manteca y dejalas secar y enfriar por completo.',
      'Derretí el chocolate semiamargo a baño María o en intervalos cortos de microondas.',
      'Sumergí la mitad de cada rodaja de naranja en el chocolate fundido y espolvoreá con maní o almendra crocante picada para darles un destello dorado.'
    ],
    bakerSecret:
      'El almíbar de naranja que queda en la sartén es un tesoro: guardalo en un frasquito para humedecer el budín navideño o endulzar un té frío.'
  },
  7: {
    day: 7,
    sweetName: 'Trufas Blancas de Coco y Limón («Perlas de Muérdago»)',
    regionOrTradition: 'Dulce navideño rápido sin cocción',
    difficultyAndTime: 'Muy sencilla (sin horno) · 15 minutos',
    yieldAmount: '18 trufas blancas',
    culturalStory:
      'Pequeñas, redondas y nacaradas como las bayas invernales del muérdago que cuelga en los umbrales victorianos, estas trufas se preparan en minutos sin encender el horno y son irresistibles en la bandeja dulce de las fiestas.',
    ingredients: [
      '150 g de chocolate blanco picado',
      '60 ml de crema de leche (o 2 cucharadas colmadas de queso crema firme)',
      '80 g de coco rallado (más extra para rebozar)',
      'Ralladura fina de 1 limón',
      'Hojitas de menta fresca para presentar en el plato como ramitas de muérdago'
    ],
    steps: [
      'Calentá la crema de leche sin que llegue a hervir y volcala sobre el chocolate blanco picado. Dejá reposar 1 minuto y revolvé hasta obtener una ganache lisa.',
      'Agregá la ralladura de limón y los 80 g de coco rallado. Mezclá bien y llevá a la heladera 30 minutos para que tome cuerpo.',
      'Formá pequeñas bolitas del tamaño de una avellana grande con las manos limpias.',
      'Rebozalas por coco rallado extra y servilas agrupadas de a tres junto a unas hojitas verdes de menta.'
    ],
    bakerSecret:
      'Si querés un corazón sorpresa, escondé una almendra tostada dentro de cada trufa antes de rebozarla en coco.'
  },
  8: {
    day: 8,
    sweetName: 'Alfajorcitos Navideños de Maicena, Naranja y Dulce de Leche',
    regionOrTradition: 'Argentina (Mesa tradicional del 8 de diciembre, Día del Árbol)',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '16 alfajorcitos tiernos',
    culturalStory:
      'En la Argentina, el 8 de diciembre es el día en que toda la familia se reúne a armar el arbolito. Nada acompaña mejor esa tarde que unos alfajorcitos caseros de maicena perfumados con ralladura de naranja navideña.',
    ingredients: [
      '150 g de almidón de maíz (maicena) y 100 g de harina 0000',
      '1 cucharadita de polvo de hornear',
      '100 g de manteca pomada y 80 g de azúcar impalpable',
      '2 yemas de huevo y 1 cucharada de coñac, oporto o jugo de naranja',
      'Ralladura de 1 naranja y 1 cucharadita de esencia de vainilla',
      '250 g de dulce de leche repostero y coco rallado para los bordes'
    ],
    steps: [
      'Batí la manteca blanda con el azúcar impalpable, la vainilla y la ralladura de naranja. Agregá las yemas una a una y la cucharada de jugo de naranja o licor.',
      'Tamizá encima la maicena, la harina y el polvo de hornear. Uní suavemente sin amasar hasta lograr una masa sedosa.',
      'Estirá de 6 mm de espesor, cortá medallones de 4 cm y horneá sobre placa enmantecada a 170 °C durante 8 a 9 minutos (no deben dorarse).',
      'Una vez fríos, unilos de a dos con abundante dulce de leche repostero y hacelos rodar por coco rallado.'
    ],
    bakerSecret:
      'El toque de ralladura de naranja fresca en la masa de maicena transforma el alfajor clásico en un bocado bien festivo.'
  },
  9: {
    day: 9,
    sweetName: 'Galletitas «Estrella de Belén» con Corazón Brillante de Membrillo',
    regionOrTradition: 'Tradición criolla y centroeuropea (Linzer navideñas con membrillo)',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '18 galletitas luminosas',
    culturalStory:
      'Como un pequeño vitral que deja pasar la luz de la Estrella de Belén, estas galletitas de manteca llevan en su centro un destello rubí de dulce de membrillo, el dulce más entrañable de las pastelerías argentinas.',
    ingredients: [
      '220 g de harina 0000 y 1 pizca de sal',
      '110 g de manteca fría cortada en cubitos',
      '70 g de azúcar común',
      '1 huevo chico y 1 cucharadita de esencia de vainilla',
      '120 g de dulce de membrillo (o batata con cereza) pisado con 1 cucharada de agua tibia'
    ],
    steps: [
      'Hacé un arenado frotando con la yema de los dedos la harina, el azúcar y la manteca fría. Sumá el huevo y la vainilla para unir el bollo sin amasar y enfriá 15 minutos.',
      'Estirá la masa y cortá estrellas. Con la yema del dedo (o el cabo de una cuchara de madera) hacé una pequeña cavidad en el centro de cada estrella.',
      'Rellená cada centro con media cucharadita de dulce de membrillo previamente ablandado con agua tibia.',
      'Horneá a 180 °C durante 11 minutos hasta que los bordes estén dorados y el membrillo brille como un rubí.'
    ],
    bakerSecret:
      'Espolvoreá los bordes con un poquito de azúcar impalpable usando un colador fino antes de llevarlas a la mesa.'
  },
  10: {
    day: 10,
    sweetName: 'Garrapiñada Casera de Maní y Vainilla en Cacerola',
    regionOrTradition: 'Argentina y mercados navideños europeos (Gebrannte Mandeln)',
    difficultyAndTime: 'Muy sencilla · 15 minutos',
    yieldAmount: '2 bolsitas o cuencos generosos',
    culturalStory:
      'Tanto en los antiguos mercados navideños de Dresde y Viena como en las calles y mesas festivas de Buenos Aires, el perfume inconfundible del maní o las almendras tostándose con azúcar y vainilla anuncia que llegó la Navidad.',
    ingredients: [
      '200 g de maní pelado crudo sin sal (o almendras enteras con piel)',
      '200 g de azúcar común (1 taza)',
      '100 ml de agua (media taza)',
      '1 cucharadita generosa de esencia de vainilla (y opcional: 1 pizca de canela)'
    ],
    steps: [
      'Colocá en una cacerola de fondo grueso (o sartén profunda) el maní, el azúcar, el agua y la esencia de vainilla a fuego medio-fuerte.',
      'Revolvé de vez en cuando con cuchara de madera mientras hierve el almíbar. Vas a notar que el líquido se evapora y el azúcar se vuelve blanca, seca y arenosa alrededor del maní: ¡no te asustes, es el paso clave!',
      'Bajá el fuego a mínimo y seguí revolviendo sin parar: en pocos minutos esa capa blanca de azúcar volverá a derretirse formando un caramelo brillante y tostado que envuelve cada maní.',
      'Volcalas de inmediato sobre una placa apenas aceitada o papel manteca, separalas con la cuchara de madera y dejá enfriar.'
    ],
    bakerSecret:
      'Nunca toques el caramelo caliente con los dedos; apenas se enfrían 5 minutos quedan súper crocantes y listas para envolver en cucuruchos de papel.'
  },
  11: {
    day: 11,
    sweetName: 'Tronquito Navideño Fácil sin Horno (Bûche de Pionono, Dulce de Leche y Cacao)',
    regionOrTradition: 'Francia (Bûche de Noël) adaptado a la mesa fresca argentina',
    difficultyAndTime: 'Muy sencilla (sin horno) · 20 minutos',
    yieldAmount: '8 porciones generosas',
    culturalStory:
      'El antiguo tronco de Yule que ardía en las chimeneas europeas dio origen en el siglo XIX al pastel en forma de leño (*Bûche de Noël*). En nuestras fiestas de diciembre en el hemisferio sur, esta versión fresca sin horno con pionono, dulce de leche y chocolate se prepara en pocos minutos.',
    ingredients: [
      '1 plancha de pionono comprado o casero',
      '250 g de dulce de leche (podés suavizarlo con 2 cucharadas de crema o queso crema)',
      '50 g de nueces picadas o merenguitos secos rotos',
      'Para la corteza del tronco: 120 g de chocolate semiamargo derretido con 80 ml de crema de leche tibia',
      'Azúcar impalpable para simular una suave llovizna de nieve'
    ],
    steps: [
      'Desenrollá el pionono sobre un repasador limpio, untalo con el dulce de leche y esparcí por encima las nueces picadas o los merenguitos.',
      'Enrollalo nuevamente con cuidado. Cortale en diagonal un trocito de 4 cm de un extremo y apoyalo a un costado del rollo principal para imitar la rama de un tronco.',
      'Mezclá el chocolate derretido con la crema tibia, dejá que tome cuerpo 5 minutos y cubrí todo el rollo.',
      'Pasá los dientes de un tenedor a lo largo del chocolate para dibujar las vetas de la corteza de madera y llevá a la heladera hasta el momento de servir.'
    ],
    bakerSecret:
      'Decorá el tronco con dos hojitas verdes y tres arándanos o cerezas para que luzca como una pieza de pastelería victoriana.'
  },
  12: {
    day: 12,
    sweetName: 'Bocaditos de Miel, Nueces y Pasas de la Umbría (Dulce del Pesebre)',
    regionOrTradition: 'Italia central (Tradición franciscana de Greccio y Asís)',
    difficultyAndTime: 'Muy sencilla · 20 minutos',
    yieldAmount: '16 galletitas rústicas de miel',
    culturalStory:
      'En los pueblos montañosos de la Umbría donde San Francisco armó el primer pesebre en 1223, los campesinos celebraban la Nochebuena compartiendo dulces rústicos endulzados con miel pura de monte, nueces, higos o pasas.',
    ingredients: [
      '180 g de harina 0000 y 1/2 cucharadita de polvo de hornear',
      '70 g de miel pura tibia',
      '50 g de manteca pomada y 40 g de azúcar rubia o común',
      '1 huevo chico',
      '80 g de nueces picadas y 40 g de pasas de uva sin semilla',
      '1/2 cucharadita de canela y ralladura de 1/2 limón'
    ],
    steps: [
      'Mezclá en un bol la manteca blanda con el azúcar, la miel tibia, el huevo, la canela y la ralladura de limón.',
      'Incorporá la harina con el polvo de hornear y, por último, las nueces picadas y las pasas de uva.',
      'Con una cuchara tomá pequeñas porciones y acomodalas sobre una placa con papel manteca dejando espacio entre sí.',
      'Horneá a 180 °C durante 11 a 12 minutos hasta que estén doradas y perfumadas.'
    ],
    bakerSecret:
      'Si remojás las pasas 10 minutos antes en jugo de naranja tibio, los bocaditos quedan increíblemente húmedos por dentro.'
  },
  13: {
    day: 13,
    sweetName: 'Espiralitos Dorados de Santa Lucía (Galletas Tiernas de Azafrán o Naranja)',
    regionOrTradition: 'Suecia y Escandinavia (13 de diciembre · Fiesta de la Luz)',
    difficultyAndTime: 'Sencilla · 25 minutos',
    yieldAmount: '14 espirales luminosos',
    culturalStory:
      'En la mañana del 13 de diciembre, la tradición de Santa Lucía ilumina las casas con los célebres *Lussekatter*, pancitos o masitas doradas en forma de doble espiral solar con dos pasas de uva en sus centros.',
    ingredients: [
      '220 g de harina 0000 y 1 cucharadita colmada de polvo de hornear',
      '80 g de manteca blanda y 70 g de azúcar',
      '1 huevo y 3 cucharadas de leche tibia',
      '1 pizca de hebras de azafrán disueltas en la leche tibia (o 1/4 cdita. de cúrcuma + ralladura de naranja para dar el color dorado solar)',
      '28 pasas de uva para colocar en el centro de cada espiral'
    ],
    steps: [
      'Infusioná la leche tibia con el azafrán (o la pizca de cúrcuma y ralladura de naranja) para obtener un tono amarillo luminoso.',
      'Batí la manteca con el azúcar y el huevo; sumá la leche dorada y luego la harina con el polvo de hornear hasta formar una masa tierna.',
      'Dividí la masa en 14 porciones, estirá cada una como un cordón de 15 cm y enrollá ambos extremos en sentidos opuestos formando una «S».',
      'Colocá una pasa de uva en cada centro de la espiral y horneá a 180 °C durante 12 minutos.'
    ],
    bakerSecret:
      'Pintalos apenas salen del horno con un poquito de miel diluida en agua tibia para que brillen como pequeñas velas.'
  },
  14: {
    day: 14,
    sweetName: 'Rocas Crocantes de Chocolate, Maní y Cereal de la Befana',
    regionOrTradition: 'Italia (Folclore de la Befana · Dulce rápido para hacer con chicos)',
    difficultyAndTime: 'Muy sencilla (sin horno) · 10 minutos',
    yieldAmount: '16 rocas de chocolate',
    culturalStory:
      'Cuenta la leyenda italiana que la Befana deja en las medias de los chicos dulces y trocitos de «carbón dulce». Estas rocas crocantes de chocolate y cereal se preparan en diez minutos sin fuego ni horno.',
    ingredients: [
      '180 g de chocolate semiamargo o con leche',
      '1 cucharada de manteca o aceite neutro',
      '70 g de copos de maíz sin azúcar (o arroz inflado / galletitas María rotas con la mano)',
      '60 g de maní tostado sin sal o almendras picadas',
      'Ralladura de media naranja o 1 pizca de canela'
    ],
    steps: [
      'Derretí el chocolate junto con la cucharada de manteca a baño María suave o de a 30 segundos en el microondas.',
      'Retirá del calor y sumá el maní tostado, la ralladura de naranja y los copos de cereal (o galletitas rotas). Mezclá con espátula hasta que todo quede bien cubierto.',
      'Con dos cucharitas formá montoncitos irregulares sobre una bandeja con papel manteca.',
      'Llevá a la heladera 15 minutos hasta que el chocolate cristalice y queden firmes y crujientes.'
    ],
    bakerSecret:
      'Se conservan perfectas en la heladera dentro de una lata y son ideales para armar bolsitas de regalo.'
  },
  15: {
    day: 15,
    sweetName: 'Galletas Clásicas de Jengibre, Miel y Especias de la Panadería',
    regionOrTradition: 'Núremberg e Inglaterra victoriana (Lebkuchen & Gingerbread)',
    difficultyAndTime: 'Sencilla · 30 minutos',
    yieldAmount: '24 galletas navideñas',
    culturalStory:
      'El corazón aromático de la aldea: las galletas de jengibre, miel y canela cuyas especias valían tanto como el oro en la Europa medieval y que perfumaban todas las calles victorianas.',
    ingredients: [
      '350 g de harina 0000 y 1/2 cucharadita de bicarbonato de sodio',
      '120 g de manteca pomada y 100 g de azúcar mascabo o rubia',
      '85 g de miel tibia y 1 huevo',
      '2 cucharaditas de jengibre en polvo y 1 cucharadita y media de canela',
      '1/2 cucharadita de clavo de olor y 1/2 de nuez moscada'
    ],
    steps: [
      'Batí la manteca con el azúcar mascabo hasta lograr una crema suave. Incorporá el huevo y la miel tibia.',
      'Tamizá la harina con el bicarbonato y las especias (jengibre, canela, clavo y nuez moscada).',
      'Uní la masa, envolvela y dejala descansar en la heladera 40 minutos.',
      'Estirá de 5 mm, cortá las figuras y horneá a 180 °C durante 9 a 11 minutos.'
    ],
    bakerSecret:
      'Si antes de hornear les hacés un pequeño orificio arriba con un sorbete, podés pasarles una cinta dorada y colgarlas del árbol de Navidad.'
  },
  16: {
    day: 16,
    sweetName: 'Nueces Confitadas Rellenas con Dulce de Leche (El Tesoro del Cascanueces)',
    regionOrTradition: 'Confitería tradicional argentina y centroeuropea',
    difficultyAndTime: 'Muy sencilla (sin horno) · 15 minutos',
    yieldAmount: '15 nueces rellenas de confitería',
    culturalStory:
      'En homenaje al célebre Cascanueces de madera de Seiffen y al cuento de Hoffmann, estas nueces mariposa unidas por un corazón de dulce de leche y bañadas en glasé o chocolate blanco son una joya de las confiterías tradicionales argentinas.',
    ingredients: [
      '30 mitades de nueces «mariposa» sanas y enteras',
      '150 g de dulce de leche repostero bien firme',
      '120 g de chocolate blanco derretido (o baño de glasé real)',
      'Opcional: 1 cucharadita de cacao amargo o canela para espolvorear'
    ],
    steps: [
      'Seleccioná las mitades de nuez en pares de tamaño similar. Si querés realzar su sabor, tostalas apenas 4 minutos en sartén seca y dejalas enfriar.',
      'Colocá un copo generoso de dulce de leche repostero sobre una mitad de nuez y cerrá con la otra mitad como un pequeño sándwich.',
      'Llevá las nueces rellenas 15 minutos al freezer o heladera para que el dulce de leche esté bien frío.',
      'Sumergí hasta la mitad cada nuez en chocolate blanco fundido y dejalas secar sobre papel manteca.'
    ],
    bakerSecret:
      'Son uno de los dulces más elegantes de las fiestas y se preparan en un abrir y cerrar de ojos.'
  },
  17: {
    day: 17,
    sweetName: 'Medialunitas Austríacas de Vainilla y Nuez (Vanillekipferl de «Noche de Paz»)',
    regionOrTradition: 'Austria (Salzburgo, Oberndorf y Viena)',
    difficultyAndTime: 'Muy sencilla · 25 minutos',
    yieldAmount: '22 medialunitas nevadas',
    culturalStory:
      'En la región austríaca de Salzburgo donde nació el villancico «Noche de paz» en 1818, ningún plato navideño está completo sin las *Vanillekipferl*: delicadas medialunitas de nuez que no llevan huevo ni polvo de hornear y se rebozan tibias en azúcar impalpable avainillada.',
    ingredients: [
      '175 g de harina 0000',
      '125 g de manteca fría en cubos',
      '80 g de nueces o almendras molidas bien finas',
      '50 g de azúcar común para la masa y 1 cucharadita de esencia de vainilla',
      'Para rebozar: 80 g de azúcar impalpable mezclada con 1 sobre de azúcar vainillado o vainilla'
    ],
    steps: [
      'Uní en un bol la harina, las nueces molidas, los 50 g de azúcar, la vainilla y la manteca fría frotando con los dedos hasta formar una masa homogénea (no lleva huevo ni líquido). Enfriá 20 minutos.',
      'Tomá pequeños trocitos de masa del tamaño de una nuez, rodalos con las palmas formando un cilindrito con las puntas más finas y curvalos como una medialuna.',
      'Horneá a 175 °C durante 11 a 12 minutos hasta que las puntitas estén apenas doradas.',
      'Dejalas entibiar 3 minutos (cuando están muy calientes son frágiles) y pasalas con cuidado por el azúcar impalpable.'
    ],
    bakerSecret:
      'Al no llevar huevo, tienen una textura arenosa de pastelería fina que se funde literalmente en la boca.'
  },
  18: {
    day: 18,
    sweetName: 'Shortbread Victoriano de Manteca y Azúcar Rubia (Las Galletas de Dickens)',
    regionOrTradition: 'Gran Bretaña (Londres y Escocia del siglo XIX)',
    difficultyAndTime: 'Muy sencilla (solo 3 ingredientes base) · 25 minutos',
    yieldAmount: '16 bastones de manteca',
    culturalStory:
      'En los salones londinenses de la época de Charles Dickens, las latas decoradas de *Shortbread* eran el obsequio predilecto de diciembre. Su nobleza reside en su extrema sencillez: una parte de azúcar, dos de manteca y tres de harina.',
    ingredients: [
      '180 g de harina 0000 (y 1 pizca de sal fina)',
      '120 g de manteca de excelente calidad a temperatura ambiente',
      '60 g de azúcar común o rubia (más 1 cucharada para espolvorear arriba)',
      'Opcional: ralladura fina de media naranja o 1/2 cucharadita de vainilla'
    ],
    steps: [
      'Batí con cuchara de madera la manteca pomada con el azúcar hasta que se integren sin incorporar demasiado aire.',
      'Agregá la harina con la pizca de sal y uní con las manos hasta formar una masa suave.',
      'Presioná la masa dentro de un molde cuadrado o rectangular de unos 20 cm forrado con papel manteca, emparejá la superficie y pinchala toda con un tenedor formando hileras.',
      'Espolvoreá con azúcar y horneá a 160 °C durante 22 a 25 minutos. Cortá los bastones en caliente apenas sale del horno y dejá enfriar en el molde.'
    ],
    bakerSecret:
      'Pinchar la masa hasta el fondo con el tenedor es el sello tradicional de las panaderías británicas para que se cocine pareja sin inflarse.'
  },
  19: {
    day: 19,
    sweetName: 'Mazapán Casero Rápido de Almendras y Miel («Cofrecitos de Oriente»)',
    regionOrTradition: 'Tradición mediterránea e hispanoamericana de los Reyes Magos',
    difficultyAndTime: 'Muy sencilla · 15 minutos',
    yieldAmount: '16 bocaditos de mazapán',
    culturalStory:
      'Inspirado en la ruta oriental de los Magos y en la repostería histórica de Toledo y Lübeck, el mazapán casero es sorprendentemente fácil de preparar mezclando en partes iguales almendra molida y azúcar con un toque de miel.',
    ingredients: [
      '150 g de harina de almendras (almendras peladas procesadas finas)',
      '150 g de azúcar impalpable tamizada',
      '1 clara de huevo chica (o 2 cucharadas de agua + 1 cucharada de miel si preferís no usar huevo)',
      '1 cucharada de miel pura y ralladura de 1/2 limón'
    ],
    steps: [
      'Mezclá en un bol la harina de almendras con el azúcar impalpable y la ralladura de limón.',
      'Agregá la cucharada de miel y, de a poquito, la clara ligeramente batida (o agua) amasando con las manos hasta obtener una pasta maleable como plastilina.',
      'Modelá pequeños cofrecitos, medallones o figuritas.',
      'Podés disfrutarlos así mismos o pintarlos con yema y darles un golpe de horno fuerte (200 °C) de solo 3 a 4 minutos para dorar la superficie.'
    ],
    bakerSecret:
      'Colocá media nuez o una tirita de cáscara de naranja confitada encima de cada bocadito de mazapán.'
  },
  20: {
    day: 20,
    sweetName: 'Bocaditos de Stollen Rápido con Pasas, Almendras y Nieve de Azúcar',
    regionOrTradition: 'Alemania (Dresde · El dulce del árbol navideño)',
    difficultyAndTime: 'Sencilla (sin levado largo) · 30 minutos',
    yieldAmount: '16 bocaditos nevados',
    culturalStory:
      'Cuando el príncipe Alberto llevó la tradición alemana del árbol de Navidad a Inglaterra en la década de 1840, llevó también el *Stollen* de Dresde. Estos bocaditos rápidos con ricota o manteca no requieren horas de levado y tienen todo su sabor original.',
    ingredients: [
      '200 g de harina 0000 y 1 cucharadita y media de polvo de hornear',
      '75 g de manteca blanda + 25 g de manteca derretida para pincelar al final',
      '75 g de ricota bien escurrida o queso crema firme',
      '60 g de azúcar y 1 huevo chico',
      '80 g de frutas secas y pasas picadas (pasas, almendras y cascaritas de naranja)',
      'Abundante azúcar impalpable para cubrirlos en caliente'
    ],
    steps: [
      'Batí los 75 g de manteca blanda con el azúcar, el huevo y la ricota o queso crema. Agregá la harina con el polvo de hornear y, por último, las pasas y frutas secas.',
      'Formá 16 pancitos ovalados pequeños sobre una placa con papel manteca.',
      'Horneá a 180 °C durante 13 a 15 minutos hasta que estén dorados.',
      'Apenas salen del horno, pincelalos en caliente con la manteca derretida y rebozalos generosamente en azúcar impalpable para formar su clásica capa blanca nevada.'
    ],
    bakerSecret:
      'La capa de manteca derretida y azúcar impalpable sella la humedad y hace que duren tiernos durante muchos días.'
  },
  21: {
    day: 21,
    sweetName: 'Soles Glaseados de Limón para el Solsticio de Verano',
    regionOrTradition: 'Especial para el 21 de diciembre en Argentina y el Hemisferio Sur',
    difficultyAndTime: 'Muy sencilla · 25 minutos',
    yieldAmount: '20 galletitas cítricas y frescas',
    culturalStory:
      'Mientras Europa celebra el solsticio de invierno, el 21 de diciembre nos regala en la Argentina el solsticio de verano y el día más luminoso del año. Estas galletitas frescas de limón con glasé cítrico celebran el sol de nuestro diciembre.',
    ingredients: [
      '220 g de harina 0000 y 1/2 cucharadita de polvo de hornear',
      '100 g de manteca pomada y 80 g de azúcar',
      '1 huevo y la ralladura de 1 limón grande',
      'Para el glasé solar: 120 g de azúcar impalpable + 2 a 3 cucharadas de jugo de limón recién exprimido'
    ],
    steps: [
      'Batí la manteca con el azúcar y la ralladura de limón hasta que esté bien cremosa. Agregá el huevo y luego la harina con el polvo de hornear.',
      'Enfriá la masa 15 minutos, estirala de 5 mm y cortá círculos o soles con cortante rizado.',
      'Horneá a 175 °C durante 10 minutos.',
      'Mezclá el azúcar impalpable con el jugo de limón hasta lograr un glasé blanco fluido y cubrí cada galletita fría.'
    ],
    bakerSecret:
      'Servilas bien frescas junto a una limonada con menta y jengibre en la tarde del solsticio.'
  },
  22: {
    day: 22,
    sweetName: 'Turrón Artesanal Blando de Maní, Almendras y Miel',
    regionOrTradition: 'Tradición hispano-italiana y clásico de la mesa dulce argentina',
    difficultyAndTime: 'Sencilla (sin horno) · 20 minutos',
    yieldAmount: '1 tableta familiar de turrón',
    culturalStory:
      'Heredero de las antiguas recetas mediterráneas de miel y frutos secos que atravesaron los siglos, el turrón es un símbolo infaltable del brindis navideño en cada hogar argentino.',
    ingredients: [
      '200 g de maní tostado sin sal (o mitad maní y mitad almendras tostadas)',
      '120 g de miel pura',
      '80 g de azúcar común',
      '1 clara de huevo batida a nieve (o 2 cucharadas de manteca de maní para versión sin huevo)',
      'Papel manteca (u hostias / obleas si conseguís) para armar la tableta'
    ],
    steps: [
      'Procesá dos tercios del maní y las almendras hasta obtener un granulado fino, y picá a cuchillo el tercio restante para que se sientan los trocitos crocantes.',
      'En una cacerolita llevá a fuego suave la miel y el azúcar revolviendo durante 4 minutos hasta que se integren en un almíbar espeso.',
      'Si usás la versión súper fácil sin clara, retirá del fuego y mezclá directo con los frutos secos y las 2 cucharadas de pasta de maní. Si usás la clara batida a nieve, volcale el almíbar en forma de hilo batiendo 2 minutos y luego integrá los frutos secos.',
      'Volcá la preparación en un molde rectangular forrado con papel manteca, presioná bien parejo y dejá enfriar en la heladera 2 horas antes de cortar en cuadrados.'
    ],
    bakerSecret:
      'Agregarle media cucharadita de ralladura de limón o canela a la pasta de maní y miel le da un aroma artesanal inigualable.'
  },
  23: {
    day: 23,
    sweetName: 'Budín Inglés Casero Rápido de Frutas, Nueces y Oporto',
    regionOrTradition: 'Inglaterra victoriana y mesa tradicional argentina',
    difficultyAndTime: 'Sencilla · 15 min de preparación + 40 min de horno',
    yieldAmount: '1 budín mediano bien húmedo',
    culturalStory:
      'Llegado al Río de la Plata con los inmigrantes británicos del siglo XIX y adoptado para siempre por las familias argentinas, el budín inglés casero perfuma toda la casa en la víspera de Nochebuena.',
    ingredients: [
      '200 g de harina leudante (o harina 0000 + 2 cditas. de polvo de hornear)',
      '120 g de manteca pomada y 120 g de azúcar',
      '2 huevos grandes',
      '3 cucharadas de leche y 2 cucharadas de Oporto, coñac o jugo de naranja',
      '150 g de mezcla navideña a gusto: nueces, almendras, pasas de uva, chips de chocolate o frutas abrillantadas',
      '1 cucharadita de esencia de vainilla y ralladura de 1/2 limón'
    ],
    steps: [
      'Mezclá las frutas secas o pasas con 1 cucharada de la harina de la receta (esto evita que se vayan al fondo del molde durante el horneado).',
      'Batí la manteca blanda con el azúcar, la vainilla y la ralladura hasta lograr una crema pálida. Agregá los huevos de a uno batiendo bien.',
      'Intercalá la harina tamizada con la leche y el Oporto o jugo de naranja. Por último, integrá con espátula las nueces y frutas.',
      'Volcá en una budinera enmantecada y enharinada y horneá a 170 °C durante 40 a 45 minutos (hasta que al insertar un palillo salga limpio).'
    ],
    bakerSecret:
      'Si lo preparás el 23 de diciembre y lo envolvés tibio en papel film o aluminio, el 24 en Nochebuena estará todavía más húmedo y sabroso.'
  },
  24: {
    day: 24,
    sweetName: 'Pan Dulce Casero Fácil de Nochebuena (Receta Práctica con Agua de Azahar)',
    regionOrTradition: 'Argentina e Italia (El emblema de la Nochebuena del 24 de diciembre)',
    difficultyAndTime: 'Sencilla (versión casera rápida en un solo levado) · 45 min + levado',
    yieldAmount: '1 Pan Dulce familiar de 750 g (o 2 medianos)',
    culturalStory:
      'El rey indiscutido de la Nochebuena argentina. Heredero del *Panettone* milanés y del *Pandolce* genovés que trajeron nuestros abuelos inmigrantes, su perfume de agua de azahar, vainilla, miel y frutas secas reúne a toda la familia a la medianoche del 24 de diciembre.',
    ingredients: [
      '350 g de harina 0000 (o 000) y 20 g de levadura fresca (o 7 g de levadura seca)',
      '80 ml de leche tibia y 1 cucharada de miel',
      '70 g de azúcar y 1 pizca de sal',
      '2 huevos y 60 g de manteca pomada',
      '1 cucharadita de agua de azahar, 1 cdita. de esencia de vainilla y ralladura de 1 naranja y 1 limón',
      '180 g de relleno a elección: nueces, almendras, castañas, pasas o chips de chocolate',
      'Para el glasé de Nochebuena: 100 g de azúcar impalpable con gotitas de limón o agua'
    ],
    steps: [
      'Disolvé la levadura en la leche tibia con la cucharada de miel y 1 cucharada de harina; dejá espumar 10 minutos.',
      'En un bol grande colocá la harina, el azúcar, la pizca de sal, los huevos, las ralladuras, la vainilla, el agua de azahar y la espuma de levadura. Integrá y amasá incorporando la manteca blanda hasta lograr un bollo tierno y liso.',
      'Estirá suavemente el bollo con las manos, distribuí las frutas secas o chips de chocolate, enrollá y colocalo directo en el molde de papel de Pan Dulce (o budinera alta enmantecada). Dejá levar en lugar tibio hasta que duplique su volumen.',
      'Horneá a 170 °C durante 35 a 40 minutos. Una vez frío, coroná con el glasé blanco y frutas secas enteras.'
    ],
    bakerSecret:
      'Si en Nochebuena tenés poco tiempo, podés hacer una versión exprés sin espera de levadura reemplazando la levadura por 3 cucharaditas colmadas de polvo de hornear: ¡sale como un Pan Dulce genovés riquísimo en menos de una hora!'
  },
  25: {
    day: 25,
    sweetName: 'Mantecados y Polvorones Navideños de Almendra y Canela para el Brindis del 25',
    regionOrTradition: 'Tradición hispanoamericana para la sobremesa del Día de Navidad',
    difficultyAndTime: 'Muy sencilla · 25 minutos',
    yieldAmount: '18 mantecados tiernos',
    culturalStory:
      'Para la sobremesa soleada y serena del 25 de diciembre, Día de Navidad, estos mantecados de almendra y canela ligeramente tostados se deshacen en la boca y acompañan el brindis de paz y alegría con quienes más queremos.',
    ingredients: [
      '200 g de harina 0000',
      '60 g de harina de almendras (o maní tostado procesado fino)',
      '110 g de manteca pomada',
      '80 g de azúcar impalpable (más extra para espolvorear)',
      '1 cucharadita de canela en polvo y ralladura de 1/2 limón',
      'Semillas de sésamo o azúcar común para la superficie'
    ],
    steps: [
      'Tostá la harina común en una sartén seca a fuego mínimo revolviendo durante 5 minutos apenas hasta que pierda la humedad cruda (sin que se queme) y dejala enfriar por completo: ese es el secreto del verdadero polvorón.',
      'Batí la manteca blanda con el azúcar impalpable, la canela, la ralladura de limón y la harina de almendras.',
      'Incorporá la harina ya fría y uní formando una masa compacta. Estirala de 1,5 cm de espesor (deben ser gorditos) y cortá medallones.',
      'Horneá a 170 °C durante 12 a 14 minutos. Dejalos enfriar del todo en la placa antes de tocarlos y espolvoreá con azúcar impalpable.'
    ],
    bakerSecret:
      'Tostar suavemente la harina antes de preparar la masa le da ese sabor inconfundible de los polvorones navideños antiguos.'
  }
};

export function getChristmasSweetRecipe(day: number): ChristmasSweetRecipe {
  const base = CHRISTMAS_RECIPES[day] || CHRISTMAS_RECIPES[24];
  return {
    ...base,
    imageUrl: RECIPE_IMAGES_BY_DAY[base.day] || RECIPE_IMAGES_BY_DAY[24]
  };
}
