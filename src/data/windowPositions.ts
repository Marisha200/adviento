export interface WindowPositionConfig {
  day: number;
  x: number;
  y: number;
  width: number;
  height: number;
  buildingName: string;
  provinceOrRegion: string;
  architecturalDetail: string;
}

/**
 * Configuración independiente de las 25 ventanas de la Navidad Argentina.
 * Cada día (1 al 25) coincide exactamente con la provincia/región del relato de Don Julián
 * en adventContent.ts y con la receta regional correspondiente en christmasRecipes.ts,
 * ubicado sobre su paisaje representativo en la escena panorámica con amplio espaciado.
 */
export const WINDOW_POSITIONS: WindowPositionConfig[] = [
  {
    day: 1,
    x: 47,
    y: 35,
    width: 4.5,
    height: 7.5,
    buildingName: 'Casona Porteña y Avenida de los Jacarandás',
    provinceOrRegion: 'Ciudad Autónoma de Buenos Aires',
    architecturalDetail: 'Copas lilas de jacarandá en flor y balcones iluminados para el inicio del Adviento'
  },
  {
    day: 2,
    x: 61,
    y: 36,
    width: 4.5,
    height: 7.5,
    buildingName: 'Galería de Estancia y Faroles Bonaerenses',
    provinceOrRegion: 'Provincia de Buenos Aires',
    architecturalDetail: 'Mesa larga bajo la galería y luces cálidas de diciembre en la llanura'
  },
  {
    day: 3,
    x: 61,
    y: 50,
    width: 4.5,
    height: 7.5,
    buildingName: 'Panadería Artesanal de las Colonias del Litoral',
    provinceOrRegion: 'Santa Fe',
    architecturalDetail: 'Horno de ladrillo con aroma a agua de azahar y canela junto al Paraná'
  },
  {
    day: 4,
    x: 74,
    y: 36,
    width: 4.5,
    height: 7.5,
    buildingName: 'Capilla y Claustro de las Sierras',
    provinceOrRegion: 'Córdoba',
    architecturalDetail: 'Campanario colonial de cal y piedra entre las serranías cordobesas'
  },
  {
    day: 5,
    x: 10,
    y: 55,
    width: 4.5,
    height: 7.5,
    buildingName: 'Bodega y Viñedos Iluminados al Pie de los Andes',
    provinceOrRegion: 'Mendoza',
    architecturalDetail: 'Hileras de vides con racimos maduros y guirnaldas cálidas de verano'
  },
  {
    day: 6,
    x: 24,
    y: 51,
    width: 4.5,
    height: 7.5,
    buildingName: 'Galería Colonial del Valle Soleado',
    provinceOrRegion: 'San Juan',
    architecturalDetail: 'Parrales y montañas azules bajo el sol generoso de Cuyo'
  },
  {
    day: 7,
    x: 60,
    y: 19,
    width: 4.5,
    height: 7.5,
    buildingName: 'Posta Serrana del Camino Real',
    provinceOrRegion: 'San Luis',
    architecturalDetail: 'Farol encendido que guía a los viajeros bajo el cielo estrellado'
  },
  {
    day: 8,
    x: 34,
    y: 35,
    width: 4.5,
    height: 7.5,
    buildingName: 'Patio de los Azahares y Jacarandás en Flor',
    provinceOrRegion: 'Tucumán',
    architecturalDetail: 'El Jardín de la República encendido el 8 de diciembre, Día del Arbolito'
  },
  {
    day: 9,
    x: 24,
    y: 18,
    width: 4.5,
    height: 7.5,
    buildingName: 'Balcón Colonial de los Valles Calchaquíes',
    provinceOrRegion: 'Salta',
    architecturalDetail: 'Guitarras, bombos y villancicos salteños al pie de la cordillera'
  },
  {
    day: 10,
    x: 9,
    y: 22,
    width: 4.5,
    height: 7.5,
    buildingName: 'Capilla de Adobe y Cardones de la Quebrada',
    provinceOrRegion: 'Jujuy',
    architecturalDetail: 'Cerro de los Siete Colores y adoraciones del Huachitorito entre cardones'
  },
  {
    day: 11,
    x: 18,
    y: 80,
    width: 4.5,
    height: 7.5,
    buildingName: 'Mesa Criolla de Mate y Empanadas bajo el Algarrobo',
    provinceOrRegion: 'Santiago del Estero',
    architecturalDetail: 'Mate cebado, empanadas recién horneadas y vidalas santiagueñas'
  },
  {
    day: 12,
    x: 22,
    y: 35,
    width: 4.5,
    height: 7.5,
    buildingName: 'Cerros de Arcilla Roja y Santuario del Tinkunaco',
    provinceOrRegion: 'La Rioja',
    architecturalDetail: 'Quebradas rojizas donde nace la tradición artesanal de los pesebres riojanos'
  },
  {
    day: 13,
    x: 10,
    y: 38,
    width: 4.5,
    height: 7.5,
    buildingName: 'Mirador Andino de las Vicuñas y los Telares',
    provinceOrRegion: 'Catamarca',
    architecturalDetail: 'Vicuña sobre las rocas andinas y tradición textil de los valles catamarqueños'
  },
  {
    day: 14,
    x: 89,
    y: 38,
    width: 4.5,
    height: 7.5,
    buildingName: 'Galería Ribereña del Niño Rupá y el Chamamé',
    provinceOrRegion: 'Corrientes',
    architecturalDetail: 'Bruma luminosa, arcoíris y flores del Litoral correntino'
  },
  {
    day: 15,
    x: 78,
    y: 19,
    width: 4.5,
    height: 7.5,
    buildingName: 'Cataratas del Iguazú y Selva de Tierra Colorada',
    provinceOrRegion: 'Misiones',
    architecturalDetail: 'Saltos de agua en la selva paranaense y encuentro multicultural misionero'
  },
  {
    day: 16,
    x: 75,
    y: 52,
    width: 4.5,
    height: 7.5,
    buildingName: 'Andén y Lomadas Verdes de las Cuchillas',
    provinceOrRegion: 'Entre Ríos',
    architecturalDetail: 'Caminos entrerrianos que se abren hacia el reencuentro familiar de diciembre'
  },
  {
    day: 17,
    x: 90,
    y: 53,
    width: 4.5,
    height: 7.5,
    buildingName: 'Glorieta Coral del Monte Chaqueño',
    provinceOrRegion: 'Chaco',
    architecturalDetail: 'Montes de algarrobo y quebracho donde resuenan la Misa Criolla y Navidad Nuestra'
  },
  {
    day: 18,
    x: 92,
    y: 21,
    width: 4.5,
    height: 7.5,
    buildingName: 'Feria Ribereña y Selva Subtropical del Tucán',
    provinceOrRegion: 'Formosa',
    architecturalDetail: 'Follaje subtropical, cestería artesanal y frutas frescas de verano'
  },
  {
    day: 19,
    x: 88,
    y: 67,
    width: 4.5,
    height: 7.5,
    buildingName: 'Pulpería del Horizonte Pampeano',
    provinceOrRegion: 'La Pampa',
    architecturalDetail: 'Llanura abierta donde la tierra dorada se encuentra con la brisa del sur'
  },
  {
    day: 20,
    x: 36,
    y: 66,
    width: 4.5,
    height: 7.5,
    buildingName: 'Bosques Cordilleranos y Lagos del Sur',
    provinceOrRegion: 'Neuquén',
    architecturalDetail: 'Península de coníferas y aguas azules al pie de los Andes neuquinos'
  },
  {
    day: 21,
    x: 44,
    y: 51,
    width: 4.5,
    height: 7.5,
    buildingName: 'Cabaña del Lago Nahuel Huapi en el Solsticio',
    provinceOrRegion: 'Río Negro',
    architecturalDetail: 'El día más largo y luminoso del verano austral sobre los lagos rionegrinos'
  },
  {
    day: 22,
    x: 73,
    y: 66,
    width: 4.5,
    height: 7.5,
    buildingName: 'Golfo de la Ballena Franca y Capillas Galesas',
    provinceOrRegion: 'Chubut',
    architecturalDetail: 'Salto de la ballena franca austral y tradición coral de los valles del Chubut'
  },
  {
    day: 23,
    x: 52,
    y: 69,
    width: 4.5,
    height: 7.5,
    buildingName: 'Glaciar Perito Moreno bajo el Cielo Austral',
    provinceOrRegion: 'Santa Cruz',
    architecturalDetail: 'Muralla de hielo turquesa y estepa patagónica guiada por la Cruz del Sur'
  },
  {
    day: 24,
    x: 88,
    y: 83,
    width: 4.5,
    height: 7.5,
    buildingName: 'Faro del Fin del Mundo en el Canal Beagle',
    provinceOrRegion: 'Tierra del Fuego',
    architecturalDetail: 'Faro Les Éclaireurs iluminado en la Nochebuena más austral del planeta'
  },
  {
    day: 25,
    x: 50,
    y: 86,
    width: 5.0,
    height: 8.0,
    buildingName: 'Pesebre Artesanal de Barro y Jazmines de Diciembre',
    provinceOrRegion: 'Argentina Federal · Navidad',
    architecturalDetail: 'El Niño Jesús iluminado entre jazmines blancos en el corazón de nuestra tierra'
  }
];

export function getWindowPositionByDay(day: number): WindowPositionConfig {
  return (
    WINDOW_POSITIONS.find((pos) => pos.day === day) ||
    WINDOW_POSITIONS[0]
  );
}
