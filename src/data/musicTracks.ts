export interface JukeboxMusicTrack {
  id: string;
  title: string;
  description: string;
  region: string;
  musicalStyle: string;
  instruments: string;
  audioUrl: string;
  coverUrl: string;
  available: boolean;
}

export type ArgentineMusicTrack = JukeboxMusicTrack;

/**
 * Colección musical en español para la edición Argentina:
 * 10 composiciones instrumentales originales de Rincón Zen.
 */
export const ARGENTINE_MUSIC_TRACKS: JukeboxMusicTrack[] = [
  {
    id: 'rz-arg-01',
    title: 'Navidad entre jazmines',
    description:
      'Melodía íntima y perfumada que retrata las tardes de diciembre en patios floridos, entre el aroma de los jazmines blancos y la mesa familiar.',
    region: 'Patios Argentinos · Buenos Aires y Córdoba',
    musicalStyle: 'Canción criolla contemplativa',
    instruments: 'Guitarra criolla solista, piano cálido y cuerdas suaves',
    audioUrl: '/assets/aistudio/Navidad_entre_jazmines_c2bd0cbb.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-02',
    title: 'Nochebuena en Buenos Aires',
    description:
      'Aire nostálgico de ciudad al caer la noche del 24 de diciembre, cuando los balcones se iluminan y resuenan los recuerdos porteños.',
    region: 'Ciudad Autónoma de Buenos Aires',
    musicalStyle: 'Milonga y aire porteño navideño',
    instruments: 'Bandoneón expresivo, guitarra criolla, piano y cuerdas',
    audioUrl: '/assets/aistudio/Nochebuena_en_Buenos_Aires_8f1163ab.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-03',
    title: 'Puesta de sol en el Sur',
    description:
      'Paisaje musical de los largos atardeceres del hemisferio sur, donde el cielo se enciende de oro antes de asomar la Cruz del Sur.',
    region: 'Patagonia y Cordillera Austral',
    musicalStyle: 'Fusión folklórica instrumental',
    instruments: 'Quena dulce, guitarra criolla, charango y percusión suave',
    audioUrl: '/assets/aistudio/Puesta_de_sol_en_el_Sur_3f6cfdc1.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-04',
    title: 'Susurros de la Quebrada',
    description:
      'Brisa nocturna entre los cerros de siete colores y las callejuelas de adobe iluminadas con farolitos de diciembre.',
    region: 'Jujuy · Quebrada de Humahuaca',
    musicalStyle: 'Villancico andino contemporáneo',
    instruments: 'Charango, quena andina y guitarra acústica',
    audioUrl: '/assets/aistudio/Susurros_de_la_Quebrada_3bfcffbe.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-05',
    title: 'Carnavalito de Navidad',
    description:
      'Ritmo festivo y luminoso inspirado en las adoraciones al Niño, los bailes de cintas y la alegría comunitaria del norte argentino.',
    region: 'Salta, Jujuy y Valles Calchaquíes',
    musicalStyle: 'Carnavalito navideño instrumental',
    instruments: 'Quena, charango, guitarra y pulso andino sereno',
    audioUrl: '/assets/aistudio/Carnavalito_de_Navidad_334b0160.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-06',
    title: 'La estrella de la Quebrada',
    description:
      'Canto instrumental elevado hacia el cielo límpido del noroeste, guiando a los pastores y viajeros hacia el pesebre de arcilla.',
    region: 'Noroeste Argentino',
    musicalStyle: 'Melodía andina contemplativa',
    instruments: 'Flauta andina, charango punteado, guitarra y arpa',
    audioUrl: '/assets/aistudio/La_estrella_de_la_Quebrada_40bf4b77.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-07',
    title: 'Atanor de Sol',
    description:
      'Calidez solar de un diciembre luminoso en tierras cuyanas y serranas, celebrando la luz del solsticio de verano austral.',
    region: 'Cuyo y Sierras Centrales',
    musicalStyle: 'Aire folklórico de cámara',
    instruments: 'Guitarra criolla, violín lírico y piano',
    audioUrl: '/assets/aistudio/Atanor_de_Sol_dfbee1d8.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-08',
    title: 'El viento de diciembre',
    description:
      'Recorrido sereno y emotivo por los campos, ríos y galerías abiertas mientras sopla la brisa tibia de las tardes de fin de año.',
    region: 'Pampa y Litoral Argentino',
    musicalStyle: 'Instrumental acústico contemplativo',
    instruments: 'Guitarra acústica, violonchelo y ensamble de cuerdas',
    audioUrl: '/assets/aistudio/El_viento_de_diciembre_07188615.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-09',
    title: 'Navidad en el Sur',
    description:
      'Atmósfera envolvente y onírica bajo los cielos australes, evocando la inmensidad serena de los lagos, bosques y estrellas del sur.',
    region: 'Sur Argentino · Patagonia',
    musicalStyle: 'Ambiental navideño austral',
    instruments: 'Piano reverberante, guitarra eléctrica limpia y texturas celestes',
    audioUrl: '/assets/aistudio/Navidad_en_el_Sur_2e48de90.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-10',
    title: 'Atardecer rosado',
    description:
      'Crepúsculo cálido de diciembre pintado en tonos rosados y dorados, acompañando la paz y la gratitud de la vigilia navideña.',
    region: 'República Argentina',
    musicalStyle: 'Nocturno ambiental y coral suave',
    instruments: 'Piano cristalino, cuerdas y coros etéreos',
    audioUrl: '/assets/aistudio/Atardecer_rosado_628824a8.mp3',
    coverUrl: '',
    available: true
  }
];

/**
 * Colección musical para la edición Europea (Aldea de Invierno):
 * Conserva exactamente las 8 composiciones originales de la versión europea.
 */
export const EUROPEAN_MUSIC_TRACKS: JukeboxMusicTrack[] = [
  {
    id: 'rz-eu-01',
    title: 'A Quiet Christmas Wonder',
    description:
      'Preludio sereno que abre las puertas de la aldea nevada cuando se encienden los primeros faroles de Adviento.',
    region: 'Aldea de Winterbourne · Norte de Europa',
    musicalStyle: 'Preludio invernal de cámara',
    instruments: 'Piano suave, celesta y cuerdas cálidas',
    audioUrl: '/assets/aistudio/A_Quiet_Christmas_Wonder_6a65cc26.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-02',
    title: 'Candlelit Hush',
    description:
      'Quietud a la luz de las velas en la librería del señor Winterbourne mientras cae la nieve tras los ventanales.',
    region: 'Inglaterra Victoriana',
    musicalStyle: 'Nocturno navideño',
    instruments: 'Piano íntimo, arpa y ensamble de cuerdas',
    audioUrl: '/assets/aistudio/Candlelit_Hush_4fd1982c.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-03',
    title: 'Firelit Winter Star',
    description:
      'El resplandor de la chimenea encendida y la estrella de invierno sobre los tejados cubiertos de escarcha.',
    region: 'Alpes y Centroeuropa',
    musicalStyle: 'Villancico instrumental de hogar',
    instruments: 'Cuerdas, piano y campanillas de cristal',
    audioUrl: '/assets/aistudio/Firelit_Winter_Star_eefff7ee.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-04',
    title: 'The Music Box Carol',
    description:
      'Pequeña caja de música antigua que despierta recuerdos de infancia y escaparates iluminados de diciembre.',
    region: 'Viena y Baviera',
    musicalStyle: 'Vals de caja de música',
    instruments: 'Celesta, caja de música y cuerdas delicadas',
    audioUrl: '/assets/aistudio/The_Music_Box_Carol_6e29fa12.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-05',
    title: 'Whispering Ukrainian Carol',
    description:
      'Evocación delicada de las campanas de invierno inspirada en la tradición coral del este europeo.',
    region: 'Europa del Este',
    musicalStyle: 'Villancico clásico contemplativo',
    instruments: 'Campanas suaves, piano y cuerdas',
    audioUrl: '/assets/aistudio/Whispering_Ukrainian_Carol_3a65450c.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-06',
    title: 'Whispers of a Ukrainian Carol',
    description:
      'Variación luminosa y etérea que acompaña las vigilias de Nochebuena bajo el cielo estrellado del invierno.',
    region: 'Europa del Este',
    musicalStyle: 'Arreglo orquestal suave',
    instruments: 'Arpa, violines y celesta invernal',
    audioUrl: '/assets/aistudio/Whispers_of_a_Ukrainian_Carol_79478f68.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-07',
    title: 'Winter Forest Carol',
    description:
      'Un paseo silencioso entre abetos nevados, ramas de acebo y faroles de bronce rumbo a la capilla del bosque.',
    region: 'Alsacia y Selva Negra',
    musicalStyle: 'Paisaje sonoro invernal',
    instruments: 'Flauta dulce, arpa y cuerdas aterciopeladas',
    audioUrl: '/assets/aistudio/Winter_Forest_Carol_741b2f1f.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-eu-08',
    title: 'Candlelit Carol',
    description:
      'Cierre cálido y solemne alrededor de la corona de Adviento y el árbol iluminado la noche del 24 de diciembre.',
    region: 'Aldea Europea de Invierno',
    musicalStyle: 'Villancico de vigilia',
    instruments: 'Piano de cola, órgano suave y cuerdas',
    audioUrl: '/assets/aistudio/Candlelit_Carol_d900ef69.mp3',
    coverUrl: '',
    available: true
  }
];

export const MUSIC_TRACKS: JukeboxMusicTrack[] = ARGENTINE_MUSIC_TRACKS;
