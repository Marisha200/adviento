export interface ArgentineMusicTrack {
  id: string;
  title: string;
  description: string;
  region: string;
  musicalStyle: string;
  instruments: string;
  /** Ruta en /public/audio/ (vacío si aún no fue incorporado el archivo MP3) */
  audioUrl: string;
  /** Ruta en /public/images/music/ (vacío para usar arte ilustrado de vinilo criollo) */
  coverUrl: string;
  /** Indica si el archivo MP3 ya se encuentra cargado y listo para reproducir */
  available: boolean;
}

/**
 * Colección musical oficial de "25 ventanas a la Navidad Argentina"
 * Jukebox Navideño — Melodías de una Navidad bajo el cielo del sur.
 *
 * Estructura fácilmente editable por la administradora del proyecto:
 * Para activar cualquiera de las composiciones originales de Rincón Zen,
 * colocá el archivo MP3 en /public/audio/, la portada en /public/images/music/
 * y cambiá `available: true` con su `audioUrl` correspondiente.
 */
export const MUSIC_TRACKS: ArgentineMusicTrack[] = [
  {
    id: 'rz-arg-01',
    title: 'Navidad bajo la Cruz del Sur',
    description:
      'Preludio instrumental nocturno que evoca las primeras estrellas de diciembre sobre los patios iluminados y las galerías coloniales.',
    region: 'Pampa y Litoral Argentino',
    musicalStyle: 'Preludio folklórico ambiental con aire de huella',
    instruments: 'Guitarra criolla de concierto, arpa litoraleña y cuerdas suaves',
    audioUrl: '/assets/aistudio/A_Quiet_Christmas_Wonder_6a65cc26.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-02',
    title: 'Zamba de Nochebuena',
    description:
      'Zamba lenta y contemplativa inspirada en la brisa cálida que baja de los cerros salteños cuando se encienden los faroles de la medianoche.',
    region: 'Salta y Tucumán (Noroeste)',
    musicalStyle: 'Zamba navideña contemplativa',
    instruments: 'Guitarra criolla, bombo legüero suave y flauta traversa de madera',
    audioUrl: '/assets/aistudio/Candlelit_Hush_4fd1982c.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-03',
    title: 'Estrellas sobre la Quebrada',
    description:
      'Melodía andina serena que recorre los senderos de adobe de Humahuaca y Tilcara en la vigilia de los pastores.',
    region: 'Jujuy (Quebrada de Humahuaca)',
    musicalStyle: 'Villancico andino instrumental',
    instruments: 'Quena dulce, charango punteado y campanillas de bronce',
    audioUrl: '/assets/aistudio/Firelit_Winter_Star_eefff7ee.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-04',
    title: 'Villancico entre Cardones',
    description:
      'Aire de huachi-torito instrumental que celebra la procesión de los niños y artesanos frente a los pesebres de arcilla.',
    region: 'Valles Calchaquíes y La Rioja',
    musicalStyle: 'Villancico folklórico norteño',
    instruments: 'Charango, guitarra acústica, caja chayera y sikus lejanos',
    audioUrl: '/assets/aistudio/The_Music_Box_Carol_6e29fa12.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-05',
    title: 'Un Pesebre en los Valles',
    description:
      'Vidala instrumental íntima dedicada a las manos alfareras que modelan el barro cocido en Catamarca y Santiago del Estero.',
    region: 'Catamarca y Santiago del Estero',
    musicalStyle: 'Vidala instrumental de Navidad',
    instruments: 'Guitarra criolla en temple antiguo, violín sachero y legüero',
    audioUrl: '/assets/aistudio/Whispering_Ukrainian_Carol_3a65450c.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-06',
    title: 'Chamamé de las Luces',
    description:
      'Arrullo litoraleño frente al río tranquilo, donde el pesebre del Niño Rupá descansa entre flores de mburucuyá y jazmines.',
    region: 'Corrientes, Chaco y Formosa',
    musicalStyle: 'Chamamé suave y lírico',
    instruments: 'Acordeón de dos hileras, guitarra de siete cuerdas y arpa',
    audioUrl: '/assets/aistudio/Whispers_of_a_Ukrainian_Carol_79478f68.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-07',
    title: 'Jazmines de Diciembre',
    description:
      'Pieza íntima y nostálgica que retrata el perfume de los jazmines recién cortados sobre el mantel blanco de la mesa familiar en el patio.',
    region: 'Buenos Aires, Córdoba y Santa Fe',
    musicalStyle: 'Canción de cuna criolla y guitarra de patio',
    instruments: 'Guitarra criolla solista, celesta cálida y violonchelo',
    audioUrl: '/assets/aistudio/Winter_Forest_Carol_741b2f1f.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-08',
    title: 'Milonga de Navidad',
    description:
      'Milonga campera pausada, como una charla de sobremesa bajo la parra mientras corre el mate y asoman los recuerdos de la infancia.',
    region: 'Ciudad de Buenos Aires y Llanura Pampeana',
    musicalStyle: 'Milonga pampeana y bandoneón nocturno',
    instruments: 'Bandoneón nostálgico, guitarra criolla y contrabajo',
    audioUrl: '/assets/aistudio/Candlelit_Carol_d900ef69.mp3',
    coverUrl: '',
    available: true
  },
  {
    id: 'rz-arg-09',
    title: 'La Noche de los Viñedos',
    description:
      'Tonada cuyana instrumental dedicada a las hileras de vid iluminadas al pie de los Andes en la tarde del 24 de diciembre.',
    region: 'Mendoza, San Juan y San Luis (Cuyo)',
    musicalStyle: 'Tonada cuyana instrumental',
    instruments: 'Dúo de guitarras cuyanas y requinto',
    audioUrl: '/audio/la-noche-de-los-vinedos.mp3',
    coverUrl: '/images/music/la-noche-de-los-vinedos.jpg',
    available: false
  },
  {
    id: 'rz-arg-10',
    title: 'Campanas del Norte',
    description:
      'Baguala y repique lejano de campanarios coloniales entre las quebradas al caer el sol de diciembre.',
    region: 'Salta, Jujuy y Tucumán',
    musicalStyle: 'Baguala instrumental y paisaje sonoro',
    instruments: 'Quena grave, campanas de bronce, guitarra y erke suave',
    audioUrl: '/audio/campanas-del-norte.mp3',
    coverUrl: '/images/music/campanas-del-norte.jpg',
    available: false
  },
  {
    id: 'rz-arg-11',
    title: 'Navidad junto al Paraná',
    description:
      'Guarania y gualambao sereno que acompaña el reflejo de las luces navideñas sobre las aguas del río Paraná y la selva misionera.',
    region: 'Misiones, Entre Ríos y Santa Fe',
    musicalStyle: 'Guarania litoraleña instrumental',
    instruments: 'Arpa india, guitarra criolla y flauta dulce',
    audioUrl: '/audio/navidad-junto-al-parana.mp3',
    coverUrl: '/images/music/navidad-junto-al-parana.jpg',
    available: false
  },
  {
    id: 'rz-arg-12',
    title: 'Una Estrella sobre la Pampa',
    description:
      'Estilo pampeano abierto y profundo como el horizonte de la llanura cuando se enciende el lucero de la tarde.',
    region: 'La Pampa y Interior Bonaerense',
    musicalStyle: 'Estilo pampeano instrumental',
    instruments: 'Guitarra criolla punteada y armónica lejana',
    audioUrl: '/audio/una-estrella-sobre-la-pampa.mp3',
    coverUrl: '/images/music/una-estrella-sobre-la-pampa.jpg',
    available: false
  },
  {
    id: 'rz-arg-13',
    title: 'Los Bosques de Diciembre',
    description:
      'Paisaje musical patagónico entre araucarias, arrayanes y lagos del sur iluminados por el largo atardecer del solsticio.',
    region: 'Neuquén, Río Negro y Chubut',
    musicalStyle: 'Loncomeo y paisaje patagónico ambiental',
    instruments: 'Guitarra acústica, kultrún suave, cuerdas y flauta de madera',
    audioUrl: '/audio/los-bosques-de-diciembre.mp3',
    coverUrl: '/images/music/los-bosques-de-diciembre.jpg',
    available: false
  },
  {
    id: 'rz-arg-14',
    title: 'Nochebuena Austral',
    description:
      'Coral instrumental que une la tradición de las capillas patagónicas con la inmensidad blanca y azul del extremo sur.',
    region: 'Santa Cruz y Tierra del Fuego',
    musicalStyle: 'Coral patagónico y dreamcore austral',
    instruments: 'Armonio antiguo, guitarra criolla y cuerdas cálidas',
    audioUrl: '/audio/nochebuena-austral.mp3',
    coverUrl: '/images/music/nochebuena-austral.jpg',
    available: false
  },
  {
    id: 'rz-arg-15',
    title: 'El Sol de la Navidad',
    description:
      'Himno luminoso de la mañana del 25 de diciembre que celebra la vida, la mesa compartida y la esperanza en toda la tierra argentina.',
    region: 'República Argentina',
    musicalStyle: 'Aire de triunfo y carnavalito sereno de celebración',
    instruments: 'Conjunto de guitarras criollas, charango, bombo, bandoneón y quena',
    audioUrl: '/audio/el-sol-de-la-navidad.mp3',
    coverUrl: '/images/music/el-sol-de-la-navidad.jpg',
    available: false
  }
];
