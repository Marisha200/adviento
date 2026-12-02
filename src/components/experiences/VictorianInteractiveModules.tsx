import React, { useState, useEffect } from 'react';
import {
  Flame,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  Compass,
  BookOpen,
  RotateCcw,
  Search
} from 'lucide-react';
import { AdventDayEntry } from '../../data/adventContent';
import { soundEngine } from '../../utils/soundEngine';

interface VictorianInteractiveModulesProps {
  entry: AdventDayEntry;
}

export const VictorianInteractiveModules: React.FC<VictorianInteractiveModulesProps> = ({
  entry
}) => {
  const [litCandles, setLitCandles] = useState<number[]>([1]);
  const [activeLetterIdx, setActiveLetterIdx] = useState<number>(0);
  const [foundCoins, setFoundCoins] = useState<number[]>([]);
  const [selectedNativityHotspot, setSelectedNativityHotspot] = useState<number>(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [crackerPulled, setCrackerPulled] = useState<boolean>(false);
  const [treeOrnaments, setTreeOrnaments] = useState<string[]>([
    'candles',
    'lauscha_spheres'
  ]);
  const [hemisphereView, setHemisphereView] = useState<'south' | 'north' | 'kepler'>('south');
  const [coinSide, setCoinSide] = useState<'obverse' | 'reverse' | 'chronograph'>('chronograph');
  const [selectedMapRegion, setSelectedMapRegion] = useState<number>(0);
  const [finalStarLit, setFinalStarLit] = useState<boolean>(true);
  const [waxSealed, setWaxSealed] = useState<boolean>(false);

  useEffect(() => {
    setActiveLetterIdx(0);
    return () => {
      soundEngine.stopMusicBox();
    };
  }, [entry.id]);

  // MODULE 1: ADVENT WREATH WITH JASMINE & SAINT LUCIA CANDLES (Days 1 & 13)
  if (entry.interactiveType === 'advent_wreath_candles') {
    const candleMeanings =
      entry.day === 13
        ? [
            {
              num: 1,
              title: 'Primera luminaria: La claridad que guía el telar',
              text: 'Recuerda el significado del nombre Lucía (lux) y la luz que alumbra los telares artesanales de Catamarca.'
            },
            {
              num: 2,
              title: 'Segunda luminaria: Las manos que tejen abrigo',
              text: 'Homenajea la paciencia de las teleras de Belén y Santa María que cruzan hilo por hilo la urdimbre para el altar del Niño.'
            },
            {
              num: 3,
              title: 'Tercera luminaria: El canto en la galería',
              text: 'Simboliza las coplas y vidalas que acompañan el trabajo artesanal al caer la tarde en los valles.'
            },
            {
              num: 4,
              title: 'Cuarta luminaria: La hospitalidad de puertas abiertas',
              text: 'Recuerda que toda casa iluminada en diciembre es refugio y bienvenida para el prójimo.'
            }
          ]
        : [
            {
              num: 1,
              title: 'Primer Domingo: La vela de la Esperanza entre jazmines',
              text: 'Encendida en el inicio de nuestro diciembre austral, junto al primer pimpollo blanco de jazmín del patio.'
            },
            {
              num: 2,
              title: 'Segundo Domingo: La vela de la Paz y la Mesa Compartida',
              text: 'Invita a preparar el corazón, reconciliar los vínculos y disponer un lugar más bajo la galería.'
            },
            {
              num: 3,
              title: 'Tercer Domingo (Gaudete): La vela de la Alegría',
              text: 'Anuncia que la Navidad ya está cerca mientras las tardes largas de verano se llenan de aromas familiares.'
            },
            {
              num: 4,
              title: 'Cuarto Domingo: La vela del Amor y la Hospitalidad',
              text: 'Completa la corona en las vísperas inmediatas de la Nochebuena bajo las estrellas del sur.'
            }
          ];

    const toggleCandle = (num: number) => {
      if (!litCandles.includes(num)) {
        setLitCandles((prev) => [...prev, num]);
        soundEngine.playChime(440 + num * 44, 0.9);
      } else {
        setLitCandles((prev) => prev.filter((c) => c !== num));
      }
    };

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FFD89A]">
            <Flame className="w-4 h-4" />
            <span>
              {entry.day === 13
                ? 'Experiencia interactiva: Luminarias de Santa Lucía en el Valle'
                : 'Experiencia interactiva: Encendido de las cuatro velas de Adviento'}
            </span>
          </div>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            {litCandles.length} de 4 velas encendidas
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {candleMeanings.map((c) => {
            const isLit = litCandles.includes(c.num);
            return (
              <button
                key={c.num}
                type="button"
                onClick={() => toggleCandle(c.num)}
                className={`rounded-xl p-4 border text-center flex flex-col items-center gap-3 transition-all cursor-pointer ${
                  isLit
                    ? 'bg-gradient-to-b from-[#26372E] to-[#172538] border-[#FFD89A] candle-glow'
                    : 'bg-[#101926] border-[#C5A46D]/30 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="relative flex flex-col items-center">
                  <div
                    className={`w-5 h-7 rounded-full transition-all duration-300 ${
                      isLit
                        ? 'bg-radial from-white via-[#FFD89A] to-[#C5A46D] scale-100 animate-candle shadow-[0_0_18px_#FFD89A]'
                        : 'bg-transparent scale-0'
                    }`}
                  />
                  <div className="w-0.5 h-2 bg-[#51392D]" />
                  <div
                    className={`w-6 h-14 rounded-t-sm border border-[#C5A46D]/60 ${
                      c.num === 3 && entry.day === 1
                        ? 'bg-[#9c4c5c]'
                        : entry.day === 13
                        ? 'bg-[#F2E6CE]'
                        : 'bg-[#702F3B]'
                    }`}
                  />
                </div>

                <span className="font-serif-editorial font-semibold text-sm text-[#FFD89A]">
                  {isLit ? 'Vela encendida' : 'Encender vela'} {c.num}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5 pt-2">
          {candleMeanings
            .filter((c) => litCandles.includes(c.num))
            .map((c) => (
              <div
                key={`desc-${c.num}`}
                className="rounded-lg bg-[#26372E]/50 border border-[#C5A46D]/40 p-3.5 text-sm"
              >
                <strong className="font-serif-editorial text-base text-[#FFD89A] block">
                  {c.title}
                </strong>
                <span className="text-[#F2E6CE]/90">{c.text}</span>
              </div>
            ))}
        </div>
      </div>
    );
  }

  // MODULE 2: DISCOVER SAINT NICHOLAS'S THREE TREASURES OF GENEROSITY (Day 6)
  if (entry.interactiveType === 'discover_coins') {
    const coinSecrets = [
      {
        id: 1,
        title: 'Primer gesto: La ayuda que no busca aplausos',
        detail:
          'San Nicolás dejó su primera ofrenda de noche en la ventana para aliviar a una familia vecina sin que nadie supiera quién había sido.'
      },
      {
        id: 2,
        title: 'Segundo gesto: Los zapatos junto a la galería',
        detail:
          'De aquella antigua tradición nació en nuestros hogares la costumbre de dejar el calzado lustrado en el patio o junto al pesebre esperando un juguete sencillo hecho con amor.'
      },
      {
        id: 3,
        title: 'Tercer gesto: El juguete tallado por el abuelo',
        detail:
          'En los pueblos argentinos, los regalos más recordados eran los caballitos de madera, las muñecas de tela y las sorpresas preparadas a mano en el taller familiar.'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Experiencia interactiva: Los tres gestos de generosidad de San Nicolás
          </span>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            {foundCoins.length} / 3 medallones descubiertos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {coinSecrets.map((coin) => {
            const isFound = foundCoins.includes(coin.id);
            return (
              <button
                key={coin.id}
                type="button"
                onClick={() => {
                  if (!isFound) {
                    setFoundCoins((prev) => [...prev, coin.id]);
                    soundEngine.playDoorOpenSound();
                  } else {
                    soundEngine.playChime(587.33, 0.7);
                  }
                }}
                className={`rounded-xl p-4 border text-left transition-all flex flex-col items-center text-center gap-3 cursor-pointer ${
                  isFound
                    ? 'bg-gradient-to-b from-[#51392D] to-[#172538] border-2 border-[#FFD89A] candle-glow'
                    : 'bg-[#101926] border-[#C5A46D]/40 hover:border-[#FFD89A]'
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-transform ${
                    isFound
                      ? 'bg-gradient-to-br from-[#FFD89A] via-[#C5A46D] to-[#8c6b32] border-white text-[#172538] scale-105'
                      : 'bg-[#172538] border-dashed border-[#C5A46D] text-[#C5A46D]'
                  }`}
                >
                  <span className="font-serif-editorial font-bold text-xl">
                    {isFound ? `N.º ${coin.id}` : '?'}
                  </span>
                </div>
                <h5 className="font-serif-editorial text-lg font-semibold text-[#FFD89A]">
                  {isFound ? coin.title : `Descubrir medallón N.º ${coin.id}`}
                </h5>
                {isFound && (
                  <p className="text-xs text-[#F2E6CE]/90 leading-relaxed">
                    {coin.detail}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // MODULE 3: PESEBRE CRIOLLO & TINKUNACO EXPLORER (Day 12)
  if (entry.interactiveType === 'nativity_explorer') {
    const hotspots = [
      {
        title: '1. De Greccio (1223) a los cerros riojanos (1593)',
        coords: 'Raíz franciscana del pesebre',
        description:
          'San Francisco de Asís creó el primer pesebre en 1223 en Greccio para contemplar la humildad del Niño; siglos después, esa tradición germinó en La Rioja y el Noroeste con figuras modeladas en arcilla roja local.'
      },
      {
        title: '2. El Niño Dios Alcalde y el Tinkunaco',
        coords: 'El Encuentro de Paz en La Rioja',
        description:
          'En el Tinkunaco riojano («encuentro» en quechua), el Niño Jesús es proclamado Alcalde del pueblo, recordando el pacto histórico de paz de 1593 entre diaguitas y españoles.'
      },
      {
        title: '3. El himno quechua «Año Nuevo Pacari»',
        coords: 'Canto ancestral del siglo XVI',
        description:
          'Entonado por los Alféreces y los Aillis frente al Niño Dios, sus antiguos versos en quechua saludan al Niño como el lucero del amanecer que disipa las sombras.'
      },
      {
        title: '4. La arcilla, los cardones y el aguayo',
        coords: 'Identidad del pesebre argentino',
        description:
          'Los artesanos argentinos rodean la cuna de Jesús con tejidos de telar, flores de jazmín, tinajas de barro cocido y animales de nuestra fauna bajo la Cruz del Sur.'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Exploración cultural: El Pesebre Criollo y el Tinkunaco de La Rioja
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {hotspots.map((spot, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedNativityHotspot(idx);
                soundEngine.playChime(528, 0.6);
              }}
              className={`text-left rounded-lg p-3 border transition-colors cursor-pointer ${
                selectedNativityHotspot === idx
                  ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                  : 'bg-[#101926] border-[#C5A46D]/30 text-[#F2E6CE]/80 hover:border-[#C5A46D]'
              }`}
            >
              <span className="font-serif-editorial font-semibold text-base block">
                {spot.title}
              </span>
              <span className="text-[11px] uppercase tracking-wider opacity-75">
                {spot.coords}
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#26372E]/55 border border-[#FFD89A]/50 p-4 space-y-1.5">
          <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
            {hotspots[selectedNativityHotspot].title}
          </h5>
          <p className="text-sm text-[#F2E6CE]/95 leading-relaxed">
            {hotspots[selectedNativityHotspot].description}
          </p>
        </div>
      </div>
    );
  }

  // MODULE 5: NAVIDAD NUESTRA & CAJA MUSICAL CRIOLLA (Day 17)
  if (entry.interactiveType === 'silent_night_music_box') {
    const toggleMusicBox = () => {
      if (isMusicPlaying) {
        soundEngine.stopMusicBox();
        setIsMusicPlaying(false);
      } else {
        setIsMusicPlaying(true);
        soundEngine.playSilentNightMusicBox(() => {
          setIsMusicPlaying(false);
        });
      }
    };

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
              Patrimonio musical argentino · Crónica cultural e informativa
            </span>
            <h4 className="font-serif-editorial text-2xl font-semibold text-[#F2E6CE]">
              Los 6 ritmos regionales de «Navidad Nuestra» (1964)
            </h4>
            <p className="text-xs text-[#F2E6CE]/75">
              Obra de Ariel Ramírez (música) y Félix Luna (poesía), hito del cancionero navideño argentino.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMusicBox}
            className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-serif-editorial font-bold text-base transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isMusicPlaying
                ? 'bg-[#702F3B] text-[#FFD89A] border-2 border-[#FFD89A] candle-glow'
                : 'bg-[#C5A46D] text-[#172538] hover:bg-[#FFD89A]'
            }`}
          >
            {isMusicPlaying ? (
              <>
                <VolumeX className="w-5 h-5" />
                <span>Detener campanillas de la glorieta</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5" />
                <span>Escuchar campanillas de Nochebuena</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-[#C5A46D]/25 text-xs">
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              1. La Anunciación · Chamamé
            </span>
            <p className="text-[#F2E6CE]/85">
              Ambientada en el Litoral correntino y chaqueño, con rasgueo litoraleño y brisa de río.
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              2. La Peregrinación · Huella Pampeana
            </span>
            <p className="text-[#F2E6CE]/85">
              El caminar de José y María retratado sobre el ritmo de las carretas que cruzaban la pampa.
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              3. El Nacimiento · Vidala Catamarqueña
            </span>
            <p className="text-[#F2E6CE]/85">
              Canto íntimo acompañado por bombo y guitarra para celebrar la llegada del Niño en el norte.
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              4. Los Pastores · Chaya Riojana
            </span>
            <p className="text-[#F2E6CE]/85">
              Ritmo alegre de los valles riojanos donde los pastores llevan quesillos, miel y albahaca.
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              5. Los Reyes Magos · Takirari
            </span>
            <p className="text-[#F2E6CE]/85">
              Marcha festiva andina con charango y bombo para las caravanas que bajan por la quebrada.
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3 border border-[#C5A46D]/30 space-y-1">
            <span className="uppercase tracking-wider text-[#FFD89A] font-semibold block">
              6. La Huida · Vidala Tucumana
            </span>
            <p className="text-[#F2E6CE]/85">
              Cierre profundo y contemplativo que acompaña el resguardo de la Sagrada Familia.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // MODULE 6: CANASTA DEL MERCADO REGIONAL (Day 18 - Formosa)
  if (entry.interactiveType === 'victorian_cracker') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5 text-center">
        <span className="text-xs uppercase tracking-widest text-[#FFD89A] block">
          Tradición de la feria ribereña · El paquete de los buenos deseos de Don Julián
        </span>

        {!crackerPulled ? (
          <div className="space-y-4 py-3">
            <div className="mx-auto max-w-md flex items-center justify-center">
              <svg viewBox="0 0 320 80" className="w-full h-20">
                <polygon points="10,15 70,32 70,48 10,65" fill="#702F3B" stroke="#C5A46D" strokeWidth="2" />
                <rect x="85" y="20" width="150" height="40" rx="6" fill="#702F3B" stroke="#FFD89A" strokeWidth="2" />
                <polygon points="310,15 250,32 250,48 310,65" fill="#702F3B" stroke="#C5A46D" strokeWidth="2" />
                <line x1="78" y1="22" x2="78" y2="58" stroke="#FFD89A" strokeWidth="3" />
                <line x1="242" y1="22" x2="242" y2="58" stroke="#FFD89A" strokeWidth="3" />
                <text x="160" y="45" textAnchor="middle" fill="#FFD89A" fontSize="13" className="font-serif-editorial font-bold">
                  NAVIDAD DE VERANO · ARGENTINA
                </text>
              </svg>
            </div>

            <button
              type="button"
              onClick={() => {
                setCrackerPulled(true);
                soundEngine.playDoorOpenSound();
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FFD89A] text-[#172538] font-serif-editorial font-bold text-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Desatar la cinta del paquete de Navidad</span>
            </button>
          </div>
        ) : (
          <div className="rounded-xl bg-[#26372E]/70 border border-[#FFD89A] p-5 space-y-3 text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
                ✦ Tarjeta encontrada dentro del canasto artesanal ✦
              </span>
              <button
                type="button"
                onClick={() => setCrackerPulled(false)}
                className="text-xs text-[#C5A46D] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Volver a atar</span>
              </button>
            </div>
            <blockquote className="font-serif-editorial italic text-xl text-[#F2E6CE] leading-relaxed">
              «Que nunca falte en tu patio una sombra fresca, un mate compartido sin prisa, una flor de jazmín sobre la mesa y una puerta abierta para quien llega cansado del camino.»
            </blockquote>
            <p className="text-xs text-[#FFD89A]">
              — Dedicatoria manuscrita de Don Julián en el Mercado Regional del pueblo.
            </p>
          </div>
        )}
      </div>
    );
  }

  // MODULE 7: PATAGONIAN & ARGENTINE CHRISTMAS TREE DECORATOR (Day 20)
  if (entry.interactiveType === 'victorian_tree_decorator') {
    const ornamentCatalog = [
      { id: 'candles', label: 'Luces cálidas de jardín en las ramas' },
      { id: 'lauscha_spheres', label: 'Esferas artesanales y cintas tejidas en telar' },
      { id: 'gilded_walnuts', label: 'Piñas de pehuén y nueces doradas' },
      { id: 'spider_web', label: 'Guirnaldas de lana hilada patagónica' },
      { id: 'top_star', label: 'Estrella Austral en la copa del árbol' }
    ];

    const toggleOrnament = (id: string) => {
      setTreeOrnaments((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      soundEngine.playChime(587.33, 0.7);
    };

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Experiencia interactiva: Decorá el árbol patagónico de la cabaña de Neuquén
          </span>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            {treeOrnaments.length} / 5 adornos colocados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="mx-auto w-56 aspect-[3/4] rounded-xl bg-[#101926] border border-[#C5A46D]/50 p-4 flex items-center justify-center">
            <svg viewBox="0 0 160 210" className="w-full h-full">
              <polygon points="62,175 98,175 92,202 68,202" fill="#51392D" stroke="#C5A46D" strokeWidth="1.5" />
              <rect x="74" y="156" width="12" height="20" fill="#51392D" />
              <polygon points="80,25 32,85 128,85" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />
              <polygon points="80,60 24,125 136,125" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />
              <polygon points="80,95 16,162 144,162" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />

              {treeOrnaments.includes('spider_web') && (
                <g stroke="#FFD89A" strokeWidth="1.2" fill="none" strokeDasharray="3 2">
                  <path d="M48 75 Q80 92 112 75" />
                  <path d="M36 115 Q80 135 124 115" />
                  <path d="M26 150 Q80 172 134 150" />
                </g>
              )}

              {treeOrnaments.includes('lauscha_spheres') && (
                <g>
                  <circle cx="65" cy="68" r="5" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                  <circle cx="96" cy="72" r="5" fill="#C5A46D" stroke="#FFF" strokeWidth="1" />
                  <circle cx="55" cy="108" r="5.5" fill="#C5A46D" stroke="#FFF" strokeWidth="1" />
                  <circle cx="105" cy="106" r="5.5" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                  <circle cx="78" cy="138" r="6" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                </g>
              )}

              {treeOrnaments.includes('gilded_walnuts') && (
                <g>
                  <circle cx="80" cy="55" r="4.5" fill="#9E3B33" stroke="#FFD89A" strokeWidth="0.8" />
                  <circle cx="82" cy="96" r="4.5" fill="#C5A46D" />
                  <circle cx="48" cy="144" r="5" fill="#9E3B33" stroke="#FFD89A" strokeWidth="0.8" />
                  <circle cx="112" cy="142" r="5" fill="#C5A46D" />
                </g>
              )}

              {treeOrnaments.includes('candles') && (
                <g>
                  {[
                    { x: 42, y: 78 },
                    { x: 118, y: 78 },
                    { x: 34, y: 118 },
                    { x: 126, y: 118 },
                    { x: 28, y: 154 },
                    { x: 132, y: 154 }
                  ].map((c, i) => (
                    <g key={i}>
                      <rect x={c.x - 1.5} y={c.y - 10} width="3" height="10" fill="#F2E6CE" />
                      <circle cx={c.x} cy={c.y - 13} r="3" fill="#FFD89A" />
                    </g>
                  ))}
                </g>
              )}

              {treeOrnaments.includes('top_star') && (
                <path
                  d="M80 6 L84 18 L96 22 L84 26 L80 38 L76 26 L64 22 L76 18 Z"
                  fill="#FFD89A"
                  stroke="#C5A46D"
                  strokeWidth="1"
                />
              )}
            </svg>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs text-[#F2E6CE]/80 mb-2">
              Combiná los adornos artesanales patagónicos en las ramas del árbol:
            </p>
            {ornamentCatalog.map((item) => {
              const active = treeOrnaments.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleOrnament(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#26372E] border-[#FFD89A] text-[#FFD89A]'
                      : 'bg-[#101926] border-[#C5A46D]/30 text-[#F2E6CE]/75 hover:border-[#C5A46D]'
                  }`}
                >
                  <span>{item.label}</span>
                  <CheckCircle2
                    className={`w-4 h-4 ${active ? 'text-[#FFD89A]' : 'opacity-25'}`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // MODULE 8: SOUTHERN HEMISPHERE SUMMER SOLSTICE & STAR OF BETHLEHEM (Day 21)
  if (entry.interactiveType === 'solstice_astronomy') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Mirador Astronómico · El Cielo Austral del 21 de Diciembre
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHemisphereView('south')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                hemisphereView === 'south'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              Argentina (Solsticio de Verano)
            </button>
            <button
              type="button"
              onClick={() => setHemisphereView('north')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                hemisphereView === 'north'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              Hemisferio Norte (Invierno)
            </button>
            <button
              type="button"
              onClick={() => setHemisphereView('kepler')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                hemisphereView === 'kepler'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              Estrella de Belén (Kepler, 7 a. C.)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          <div className="mx-auto w-44 h-44 rounded-full border-2 border-[#C5A46D] bg-[#0d1520] flex items-center justify-center p-3">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <circle cx="60" cy="60" r="52" stroke="#C5A46D" strokeWidth="1" fill="none" strokeDasharray="3 2" />
              <circle cx="34" cy="60" r="12" fill="#FFD89A" />
              <g transform="translate(82, 60) rotate(23.4)">
                <circle cx="0" cy="0" r="14" fill="#26372E" stroke="#C5A46D" strokeWidth="1.5" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#FFD89A" strokeWidth="1.2" />
                <line x1="-14" y1="0" x2="14" y2="0" stroke="#F2E6CE" strokeWidth="0.8" strokeDasharray="2 1" />
              </g>
            </svg>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            {hemisphereView === 'south' && (
              <>
                <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
                  21 de diciembre en la Argentina: El día más largo y luminoso del año
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  El Polo Sur alcanza su inclinación máxima de 23,4° hacia el Sol y los rayos solares caen perpendicularmente sobre el Trópico de Capricornio (que cruza Jujuy, Salta y Formosa). Por eso nuestra Navidad se celebra en la plenitud radiante de la luz solar y las noches tibias.
                </p>
              </>
            )}
            {hemisphereView === 'north' && (
              <>
                <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
                  El contraste con el Hemisferio Norte: Dos modos de celebrar la misma Luz
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  Mientras en Europa el 21 de diciembre marca la noche más larga del invierno y el renacer gradual del sol, en la Argentina vivimos ese mismo símbolo cristiano de la Luz del Mundo como un mediodía desbordante de vida, flores y frutos maduros.
                </p>
              </>
            )}
            {hemisphereView === 'kepler' && (
              <>
                <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
                  La Triple Conjunción Planetaria estudiada por Johannes Kepler (7 a. C.)
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  En 1603–1606, el astrónomo Johannes Kepler calculó que en el año 7 a. C. los planetas Júpiter y Saturno se alinearon tres veces en la constelación de Piscis, ofreciendo una explicación astronómica fascinante sobre la estrella que guió a los sabios de Oriente hacia Belén.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // MODULE 9: HISTORICAL SOURCES ON DECEMBER 25 & WELSH-PATAGONIAN CHORAL HERITAGE (Day 22)
  if (entry.interactiveType === 'roman_coin_inspector') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A] flex items-center gap-1.5">
            <Search className="w-4 h-4" />
            <span>Archivo de Don Julián: Historia del 25 de diciembre y las capillas del Chubut</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCoinSide('chronograph')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                coinSide === 'chronograph'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              1. El Pan Compartido (1865)
            </button>
            <button
              type="button"
              onClick={() => setCoinSide('obverse')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                coinSide === 'obverse'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              2. El Canto Coral (Eisteddfod)
            </button>
            <button
              type="button"
              onClick={() => setCoinSide('reverse')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                coinSide === 'reverse'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              3. El Cronógrafo del 354 d. C.
            </button>
          </div>
        </div>

        {coinSide === 'chronograph' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Valle del Río Chubut · Encuentro entre Galeses y Tehuelches (1865)
            </span>
            <p className="font-serif-editorial italic text-xl text-[#FFD89A]">
              «El pan casero y el abrigo de la estepa»
            </p>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              Cuando los colonos galeses llegaron al Chubut en 1865, el intercambio pacífico de pan horneado por carne de guanaco y enseñanzas de supervivencia brindadas por el cacique tehuelche Francisco selló una amistad ejemplar en la historia patagónica.
            </p>
          </div>
        )}

        {coinSide === 'obverse' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Tradición de las Capillas de Ladrillo · Gaiman, Trelew y Trevelin
            </span>
            <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
              Coros a cuatro voces y Torta Negra en las tardes de diciembre
            </h5>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              En las capillas galesas patagónicas, la Navidad se celebra cantando himnos y villancicos armonizados a cuatro voces, seguidos por la mesa comunitaria de té con Torta Negra Galesa, pan casero y dulce de citrón.
            </p>
          </div>
        )}

        {coinSide === 'reverse' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Raíz histórica universal · El Cronógrafo del año 354
            </span>
            <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
              «VIII Kal. Ian. natus Christus in Betleem Iudeae»
            </h5>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              El registro documental más antiguo que menciona explícitamente el 25 de diciembre como fecha de celebración del nacimiento de Jesús en Belén data del año 336/354 d. C. en el Calendario Filocaliano, tradición que luego viajó hasta el extremo sur de nuestra Patagonia.
            </p>
          </div>
        )}
      </div>
    );
  }

  // MODULE 10: ARGENTINE REGIONS INTERACTIVE CULTURAL ATLAS (Days 2, 5, 10, 11, 14)
  if (entry.interactiveType === 'european_traditions_map') {
    const mapRegions = [
      {
        region: 'Noroeste (Jujuy, Salta, Tucumán, Catamarca, La Rioja, Sgo. del Estero)',
        title: 'Pesebres de arcilla, adoraciones, Huachitorito, Tinkunaco y vidalas',
        detail:
          'En el norte argentino la Navidad se canta y se baila frente al pesebre: cuadrillas de pastorcitos trenzan cintas en Jujuy, suenan guitarras y bombos en Salta, se celebra el Tinkunaco en La Rioja y se cantan vidalas bajo los algarrobos santiagueños.'
      },
      {
        region: 'Litoral y Chaco (Corrientes, Misiones, Entre Ríos, Santa Fe, Chaco, Formosa)',
        title: 'El Niño Rupá entre flores, el chamamé y las recetas de las colonias',
        detail:
          'Junto a los grandes ríos Paraná, Uruguay y Paraguay, el pesebre del Niño Rupá se perfuma con flores de mburucuyá y jazmines, suenan arpas y acordeones litoraleños y las panaderías hornean dulces cítricos y panes con agua de azahar.'
      },
      {
        region: 'Cuyo y Sierras (Mendoza, San Juan, San Luis, Córdoba)',
        title: 'Campanas coloniales, postas serranas y brindis bajo los parrales',
        detail:
          'Al pie de los Andes y en los valles serranos, las familias arman la mesa de Nochebuena bajo la frescura de los parrales y galerías coloniales, brindando con el fruto de los viñedos y compartiendo frutas secas y confitadas al sol.'
      },
      {
        region: 'Buenos Aires y La Pampa (CABA, Provincia de Bs. As., La Pampa)',
        title: 'Jazmines de diciembre, patios iluminados y mesa larga bajo la galería',
        detail:
          'Desde los barrios porteños perfumados de jazmines del Cabo hasta las estancias y pulperías pampeanas a la sombra de ombúes y caldenes, las noches templadas reúnen a toda la familia alrededor de la mesa al aire libre.'
      },
      {
        region: 'Patagonia Austral (Neuquén, Río Negro, Chubut, Santa Cruz, Tierra del Fuego)',
        title: 'Bosques de pehuenes, coros galeses y la Nochebuena de luz eterna',
        detail:
          'Bajo la Cruz del Sur y el sol largo del solsticio de verano austral, la Patagonia celebra entre bosques cordilleranos, capillas galesas de ladrillo con torta negra y el crepúsculo luminoso del Fin del Mundo en Ushuaia y la Antártida.'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-[#C5A46D]/30 pb-3 text-xs uppercase tracking-widest text-[#FFD89A]">
          <Compass className="w-4 h-4" />
          <span>Mapa Cultural de la Navidad Argentina de Don Julián (Seleccioná una región)</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {mapRegions.map((item, idx) => (
            <button
              key={item.region}
              type="button"
              onClick={() => {
                setSelectedMapRegion(idx);
                soundEngine.playChime(523.25, 0.5);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                selectedMapRegion === idx
                  ? 'bg-[#C5A46D] text-[#172538] border-[#FFD89A] font-semibold'
                  : 'bg-[#101926] text-[#F2E6CE]/80 border-[#C5A46D]/30 hover:border-[#C5A46D]'
              }`}
            >
              {item.region.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#26372E]/55 border border-[#C5A46D]/50 p-4 space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            {mapRegions[selectedMapRegion].region}
          </span>
          <h5 className="font-serif-editorial text-xl font-semibold text-[#F2E6CE]">
            {mapRegions[selectedMapRegion].title}
          </h5>
          <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
            {mapRegions[selectedMapRegion].detail}
          </p>
        </div>
      </div>
    );
  }

  // MODULE 11: CUADERNO DE RECUERDOS DE DON JULIÁN (Days 3, 4, 7, 9, 15, 16, 19)
  if (entry.interactiveType === 'antique_letters_flipbook') {
    const folios =
      entry.interactiveFolios && entry.interactiveFolios.length > 0
        ? entry.interactiveFolios
        : [
            {
              tab: 'Folio I · Crónica documental',
              heading: `Historia y tradición de: ${entry.treasureName}`,
              quoteOrSource: `Cuaderno de Don Julián · ${entry.villageLocation.provinceOrRegion}`,
              body: entry.historicalCuriosity
            },
            {
              tab: 'Folio II · El sentido del símbolo',
              heading: 'El lenguaje de nuestros tesoros navideños',
              quoteOrSource: 'Apuntes junto al mate de la tarde',
              body: entry.symbolMeaning
            },
            {
              tab: 'Folio III · Nota al margen',
              heading: 'Reflexión de Don Julián',
              quoteOrSource: 'Tinta sobre papel de cuaderno antiguo',
              body: entry.contemplativeInvitation
            }
          ];

    const safeIdx = activeLetterIdx < folios.length ? activeLetterIdx : 0;
    const currentFolio = folios[safeIdx];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C5A46D]/35 pb-3.5">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#FFD89A] flex items-center gap-2 font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>
                Cuaderno de manuscritos y recuerdos de Don Julián
              </span>
            </span>
            <p className="text-xs text-[#F2E6CE]/80">
              Seleccioná cada folio desplegado para leer las crónicas regionales, cartas y apuntes históricos:
            </p>
          </div>

          <span className="text-xs font-serif-editorial italic text-[#FFD89A] shrink-0">
            Folio {safeIdx + 1} de {folios.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {folios.map((f, idx) => (
            <button
              key={f.tab}
              type="button"
              onClick={() => {
                setActiveLetterIdx(idx);
                soundEngine.playChime(493.88 + idx * 40, 0.5);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-serif-editorial font-bold border transition-all cursor-pointer ${
                safeIdx === idx
                  ? 'bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] border-white shadow-[0_0_15px_rgba(255,216,154,0.4)]'
                  : 'bg-[#101926] text-[#F2E6CE]/85 border-[#C5A46D]/40 hover:border-[#FFD89A] hover:text-[#FFD89A]'
              }`}
            >
              {f.tab}
            </button>
          ))}
        </div>

        <div className="relative rounded-xl border-2 border-[#702F3B] bg-[#FAF3E3] text-[#2c1e16] p-5 sm:p-7 shadow-[inset_0_0_28px_rgba(197,164,109,0.35)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#C5A46D] pb-2.5 text-xs uppercase tracking-widest text-[#702F3B] font-bold">
            <span>✦ {currentFolio.tab} ✦</span>
            <span>Archivo de Don Julián · Ventana N.º {entry.day}</span>
          </div>

          <h5 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#26372E] leading-snug">
            {currentFolio.heading}
          </h5>

          {currentFolio.quoteOrSource && (
            <blockquote className="rounded-lg bg-[#EFE2C6] border border-[#C5A46D] p-3.5 sm:p-4 font-serif-editorial italic text-base sm:text-lg text-[#702F3B] leading-relaxed">
              {currentFolio.quoteOrSource}
            </blockquote>
          )}

          <p className="font-serif-book text-base sm:text-[17px] text-[#2c1e16] leading-[1.8]">
            {currentFolio.body}
          </p>

          <div className="pt-3 border-t border-[#C5A46D]/60 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                const prev = (safeIdx - 1 + folios.length) % folios.length;
                setActiveLetterIdx(prev);
                soundEngine.playChime(440, 0.45);
              }}
              className="px-3.5 py-1.5 rounded-lg border border-[#702F3B]/40 text-xs font-semibold text-[#702F3B] hover:bg-[#702F3B] hover:text-[#F2E6CE] transition-colors cursor-pointer"
            >
              ← Folio anterior
            </button>

            <button
              type="button"
              onClick={() => {
                const next = (safeIdx + 1) % folios.length;
                setActiveLetterIdx(next);
                soundEngine.playChime(554.37, 0.45);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#702F3B] text-[#F2E6CE] text-xs font-semibold hover:bg-[#5a242e] transition-colors cursor-pointer"
            >
              Siguiente folio →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODULE 12: NOCHEBUENA AUSTRAL VIGIL (Day 24) & CHRISTMAS DAY IN ARGENTINA (Day 25)
  if (entry.interactiveType === 'final_village_nativity_light') {
    const isChristmasDay = entry.day === 25;

    return (
      <div className="rounded-xl border-2 border-[#FFD89A] bg-gradient-to-b from-[#26372E] via-[#172538] to-[#101926] text-[#F2E6CE] p-6 space-y-4 text-center candle-glow">
        <div className="mx-auto w-16 h-16 rounded-full bg-[#FFD89A]/20 border-2 border-[#FFD89A] flex items-center justify-center text-[#FFD89A]">
          <Sparkles className="w-8 h-8" />
        </div>
        <h4 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#FFD89A]">
          {isChristmasDay
            ? finalStarLit
              ? '¡Feliz Navidad Argentina! La Cruz del Sur y la Estrella de Belén iluminan las 25 ventanas'
              : 'Hacer repicar las campanas del Día de Navidad en la plaza'
            : finalStarLit
            ? 'Vigilia de Nochebuena Austral: El pueblo entero aguarda unido las doce de la noche'
            : 'Encender la luminaria de la Nochebuena en el Fin del Mundo'}
        </h4>
        <p className="text-sm text-[#F2E6CE]/90 max-w-xl mx-auto leading-relaxed">
          {isChristmasDay
            ? 'Con esta vigesimoquinta ventana del 25 de diciembre culmina nuestro recorrido por las 23 provincias argentinas y Buenos Aires junto a Don Julián. Al guardar este tesoro en «El Baúl de Don Julián» podés descargar la edición completa e imprimible del libro y del recetario.'
            : 'En esta noche santa del 24 de diciembre, desde las quebradas del norte hasta el Canal Beagle y la Antártida, los patios y galerías permanecen iluminados esperando la medianoche para colocar al Niño en el pesebre.'}
        </p>
        <button
          type="button"
          onClick={() => {
            setFinalStarLit(true);
            soundEngine.playDoorOpenSound();
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FFD89A] text-[#172538] font-serif-editorial font-bold text-lg cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
          <span>
            {isChristmasDay
              ? 'Hacer sonar las campanas de la Navidad Argentina'
              : 'Encender el farol de la vigilia de Nochebuena'}
          </span>
        </button>
      </div>
    );
  }

  // DEFAULT / CONTEMPLATIVE WAX SEAL (Days 8 & 23)
  return (
    <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="space-y-1 text-center sm:text-left">
        <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
          Invitación contemplativa de Don Julián
        </span>
        <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
          {entry.contemplativeInvitation}
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setWaxSealed(true);
          soundEngine.playDoorOpenSound();
        }}
        className={`px-5 py-2.5 rounded-xl font-serif-editorial font-bold text-base shrink-0 transition-all cursor-pointer ${
          waxSealed
            ? 'bg-[#702F3B] text-[#FFD89A] border-2 border-[#FFD89A]'
            : 'bg-[#C5A46D] text-[#172538] hover:bg-[#FFD89A]'
        }`}
      >
        {waxSealed ? '✦ Sello dorado estampado ✦' : 'Estampar sello dorado'}
      </button>
    </div>
  );
};
