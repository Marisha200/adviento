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
  // 1. Advent Wreath / Saint Lucia Candles State (Days 1 & 13)
  const [litCandles, setLitCandles] = useState<number[]>([1]);

  // 2. Antique Letters & Flipbook State (Days 3, 4, 7, 16, 19)
  const [activeLetterIdx, setActiveLetterIdx] = useState<number>(0);

  // 3. St. Nicholas Three Gold Coins State (Day 6)
  const [foundCoins, setFoundCoins] = useState<number[]>([]);

  // 4. Nativity Scene Explorer State (Day 12)
  const [selectedNativityHotspot, setSelectedNativityHotspot] = useState<number>(0);

  // 5. Silent Night Music Box State (Day 17)
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // 6. Victorian Christmas Cracker State (Day 18)
  const [crackerPulled, setCrackerPulled] = useState<boolean>(false);

  // 7. Victorian Christmas Tree Decorator State (Day 20)
  const [treeOrnaments, setTreeOrnaments] = useState<string[]>([
    'candles',
    'lauscha_spheres'
  ]);

  // 8. Solstice & Star of Bethlehem Astronomy State (Days 9 & 21)
  const [hemisphereView, setHemisphereView] = useState<'south' | 'north' | 'kepler'>('south');

  // 9. Roman Coin & Chronograph of 354 Inspector State (Day 22)
  const [coinSide, setCoinSide] = useState<'obverse' | 'reverse' | 'chronograph'>('chronograph');

  // 10. European Traditions Map Explorer State (Days 2, 5, 10, 11, 14)
  const [selectedMapRegion, setSelectedMapRegion] = useState<number>(0);

  // 11. Final Nativity & Village Full Illumination State (Day 24)
  const [finalStarLit, setFinalStarLit] = useState<boolean>(true);

  // 12. Contemplative Wax Seal State (Days 8 & 23)
  const [waxSealed, setWaxSealed] = useState<boolean>(false);

  useEffect(() => {
    setActiveLetterIdx(0);
    return () => {
      soundEngine.stopMusicBox();
    };
  }, [entry.id]);

  // MODULE 1: ADVENT WREATH & SAINT LUCIA CANDLES (Days 1 & 13)
  if (entry.interactiveType === 'advent_wreath_candles') {
    const candleMeanings =
      entry.day === 13
        ? [
            {
              num: 1,
              title: 'Primera vela: La claridad en la madrugada',
              text: 'Recuerda el significado del nombre Lucía (lux) en la noche invernal más extensa.'
            },
            {
              num: 2,
              title: 'Segunda vela: Las manos libres para servir',
              text: 'Evoca la leyenda de las catacumbas de Siracusa: llevar la luz en la frente para cargar el pan con ambas manos.'
            },
            {
              num: 3,
              title: 'Tercera vela: El canto compartido',
              text: 'Simboliza el coro de voces que despierta la casa con melodías tradicionales y aromas de azafrán.'
            },
            {
              num: 4,
              title: 'Cuarta vela: La hospitalidad de invierno',
              text: 'Recuerda que ninguna oscuridad es definitiva cuando se abre la puerta al prójimo.'
            }
          ]
        : [
            {
              num: 1,
              title: 'Primer Domingo: La vela de la Esperanza',
              text: 'Encendida como centinela en el inicio de diciembre, recuerda que toda espera fértil comienza con una pequeña llama.'
            },
            {
              num: 2,
              title: 'Segundo Domingo: La vela de la Preparación y la Paz',
              text: 'Invita a allanar los caminos interiores y reconciliar los vínculos antes de que termine el año.'
            },
            {
              num: 3,
              title: 'Tercer Domingo (Gaudete): La vela de la Alegría',
              text: 'De tono rosado o claro en la tradición litúrgica, anuncia que la mitad del camino ya fue recorrida.'
            },
            {
              num: 4,
              title: 'Cuarto Domingo: La vela del Amor y la Hospitalidad',
              text: 'Completa el círculo verde de Johann Hinrich Wichern (1839) en las vísperas inmediatas de la Nochebuena.'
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
                ? 'Experiencia interactiva: Encendido de la corona de Santa Lucía'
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
                {/* Candle Flame & Body */}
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

        {/* Active Candle Descriptions */}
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

  // MODULE 2: DISCOVER SAINT NICHOLAS'S THREE GOLD COINS (Day 6)
  if (entry.interactiveType === 'discover_coins') {
    const coinSecrets = [
      {
        id: 1,
        title: 'Primera bolsa de oro: La ayuda que no humilla',
        detail:
          'Nicolás de Mira arrojó la primera bolsa de noche por la ventana para que el padre empobrecido pudiera dotar a su hija mayor sin sentirse en deuda con ningún poderoso.'
      },
      {
        id: 2,
        title: 'Segunda bolsa de oro: La constancia en el bien',
        detail:
          'Un año más tarde repitió el gesto para la segunda hermana. En la iconografía medieval, las tres bolsas o esferas doradas pasaron a ser el emblema de los prestamistas justos, los marineros y los niños.'
      },
      {
        id: 3,
        title: 'Tercera bolsa de oro: El anonimato del dador',
        detail:
          'Cuando el padre lo descubrió en la tercera noche, Nicolás le pidió que guardara el secreto. De allí nació la tradición navideña del regalo que aparece misteriosamente durante la noche.'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Experiencia interactiva: Descubrí las tres monedas de oro de Mira
          </span>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            {foundCoins.length} / 3 monedas descubiertas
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
                    {isFound ? `III.${coin.id}` : '?'}
                  </span>
                </div>
                <h5 className="font-serif-editorial text-lg font-semibold text-[#FFD89A]">
                  {isFound ? coin.title : `Tocar moneda oculta N.º ${coin.id}`}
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

  // MODULE 3: GRECCIO NATIVITY EXPLORER (Day 12)
  if (entry.interactiveType === 'nativity_explorer') {
    const hotspots = [
      {
        title: '1. La gruta rocosa de Greccio (1223)',
        coords: 'Centro del pesebre',
        description:
          'Francisco de Asís eligió una cueva natural en los montes de Rieti para recordar que el nacimiento no ocurrió en un palacio, sino al abrigo de la piedra y la tierra.'
      },
      {
        title: '2. El comedero con heno fresco',
        coords: 'El pesebre (Praesepium)',
        description:
          'En latín, praesepium significa pesebre o comedero de animales. San Francisco pidió que hubiera heno real para que los campesinos pudieran ver con sus ojos la pobreza material del Niño.'
      },
      {
        title: '3. El buey y el asno',
        coords: 'Custodios del pesebre',
        description:
          'Inspirados en la profecía de Isaías (1, 3): «El buey conoce a su dueño y el asno el pesebre de su señor». Representan a toda la creación acompañando el misterio en silencio.'
      },
      {
        title: '4. Las antorchas de los pastores',
        coords: 'La noche iluminada',
        description:
          'Escribe Tomás de Celano en 1228 que aquella Nochebuena los habitantes llegaron con teas y velas encendidas, de modo que «la noche resplandecía como el día más luminoso».'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Exploración histórica: El pesebre de San Francisco en Greccio (1223)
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

  // MODULE 4: VICTORIAN BAKERY SPICE CABINET EXPLORER (Day 15)
  if (entry.interactiveType === 'gingerbread_recipe_card') {
    const spices = [
      {
        name: '1. Jengibre (Zingiber officinale)',
        origin: 'Ruta de las Especias · Asia Meridional',
        note: 'Aporta el calor aromático característico de los Lebkuchen de Núremberg y de las galletas victorianas. En la Edad Media se lo apreciaba para reconfortar el cuerpo en pleno invierno.'
      },
      {
        name: '2. Canela de Ceilán (Cinnamomum verum)',
        origin: 'Corteza aromática · Sri Lanka',
        note: 'Su perfume dulce y amaderado es el alma de la repostería navideña europea y rioplatense, desde las estrellitas Zimtsterne hasta los mantecados.'
      },
      {
        name: '3. Clavo de Olor y Nuez Moscada',
        origin: 'Islas Molucas · El tesoro de los navegantes',
        note: 'En los siglos XV y XVI valían más que su peso en oro; por eso las familias reservaban estas especias únicamente para los panes dulces y galletas de diciembre.'
      },
      {
        name: '4. Miel Pura de Abejas y Agua de Azahar',
        origin: 'Abadías medievales y confiterías del Mediterráneo',
        note: 'Antes de la difusión del azúcar refinada, la miel conservaba las masas tiernas durante semanas, mientras que el agua de flores de naranjo perfumaba los panes festivos.'
      }
    ];

    const safeSpiceIdx = activeLetterIdx < spices.length ? activeLetterIdx : 0;

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Frascos de botica de la panadería · Las cuatro especias de la Navidad
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {spices.map((sp, idx) => (
            <button
              key={sp.name}
              type="button"
              onClick={() => {
                setActiveLetterIdx(idx);
                soundEngine.playChime(523.25 + idx * 35, 0.5);
              }}
              className={`text-left rounded-lg p-3 border transition-colors cursor-pointer ${
                safeSpiceIdx === idx
                  ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                  : 'bg-[#101926] border-[#C5A46D]/30 text-[#F2E6CE]/85 hover:border-[#C5A46D]'
              }`}
            >
              <span className="font-serif-editorial font-bold text-base block">{sp.name}</span>
              <span className="text-[11px] uppercase tracking-wider opacity-75">{sp.origin}</span>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#26372E]/55 border border-[#FFD89A]/50 p-4 space-y-1">
          <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
            {spices[safeSpiceIdx].name}
          </h5>
          <p className="text-sm text-[#F2E6CE]/95 leading-relaxed">
            {spices[safeSpiceIdx].note}
          </p>
        </div>
      </div>
    );
  }

  // MODULE 5: SILENT NIGHT VIRTUAL MUSIC BOX (Day 17)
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
              Caja musical virtual · Partitura de Oberndorf (1818, Dominio Público)
            </span>
            <h4 className="font-serif-editorial text-2xl font-semibold text-[#F2E6CE]">
              Stille Nacht! Heilige Nacht! (Mohr & Gruber)
            </h4>
            <p className="text-xs text-[#F2E6CE]/75">
              Interpretación generativa local en compás pastoral de 6/8 con timbre de cilindro musical victoriano.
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
                <span>Detener caja musical</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5" />
                <span>Dar cuerda y escuchar «Noche de paz»</span>
              </>
            )}
          </button>
        </div>

        {/* Original 1818 First Stanza Bilingual Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#C5A46D]/25 text-sm font-serif-editorial italic">
          <div className="rounded-lg bg-[#101926] p-3.5 border border-[#C5A46D]/30">
            <span className="text-[11px] font-sans not-italic uppercase tracking-widest text-[#C5A46D] block mb-1">
              Texto original de Joseph Mohr (1816/1818)
            </span>
            <p className="text-[#F2E6CE]/90">
              Stille Nacht! Heilige Nacht!
              <br />
              Alles schläft; einsam wacht
              <br />
              Nur das traute hochheilige Paar.
              <br />
              Holder Knab im lockigen Haar,
              <br />
              Schlafe in himmlischer Ruh!
            </p>
          </div>
          <div className="rounded-lg bg-[#101926] p-3.5 border border-[#C5A46D]/30">
            <span className="text-[11px] font-sans not-italic uppercase tracking-widest text-[#C5A46D] block mb-1">
              Traducción literaria al español
            </span>
            <p className="text-[#FFD89A]">
              ¡Noche silenciosa! ¡Noche santa!
              <br />
              Todo duerme; en soledad vela
              <br />
              solo la entrañable y sagrada pareja.
              <br />
              Dulce niño de cabello rizado,
              <br />
              ¡duerme en celestial quietud!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // MODULE 6: DIGITAL VICTORIAN CHRISTMAS CRACKER (Day 18 - Dickens)
  if (entry.interactiveType === 'victorian_cracker') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5 text-center">
        <span className="text-xs uppercase tracking-widest text-[#FFD89A] block">
          Tradición londinense de Tom Smith (1847) · Christmas Cracker Digital
        </span>

        {!crackerPulled ? (
          <div className="space-y-4 py-3">
            {/* SVG Victorian Paper Cracker */}
            <div className="mx-auto max-w-md flex items-center justify-center">
              <svg viewBox="0 0 320 80" className="w-full h-20">
                <polygon points="10,15 70,32 70,48 10,65" fill="#702F3B" stroke="#C5A46D" strokeWidth="2" />
                <rect x="85" y="20" width="150" height="40" rx="6" fill="#702F3B" stroke="#FFD89A" strokeWidth="2" />
                <polygon points="310,15 250,32 250,48 310,65" fill="#702F3B" stroke="#C5A46D" strokeWidth="2" />
                <line x1="78" y1="22" x2="78" y2="58" stroke="#FFD89A" strokeWidth="3" />
                <line x1="242" y1="22" x2="242" y2="58" stroke="#FFD89A" strokeWidth="3" />
                <text x="160" y="45" textAnchor="middle" fill="#FFD89A" fontSize="14" className="font-serif-editorial font-bold">
                  LONDRES · MDCCCXLIII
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
              <span>Tirar de ambos extremos del Cracker</span>
            </button>
          </div>
        ) : (
          <div className="rounded-xl bg-[#26372E]/70 border border-[#FFD89A] p-5 space-y-3 text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
                ✦ Sorpresa del Cracker victoriano abierta ✦
              </span>
              <button
                type="button"
                onClick={() => setCrackerPulled(false)}
                className="text-xs text-[#C5A46D] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Armar otro</span>
              </button>
            </div>
            <blockquote className="font-serif-editorial italic text-xl text-[#F2E6CE] leading-relaxed">
              «Honraré la Navidad en mi corazón y procuraré conservar su espíritu durante todo el año. Viviré en el Pasado, el Presente y el Futuro.»
            </blockquote>
            <p className="text-xs text-[#FFD89A]">
              — Charles Dickens, Cuento de Navidad (A Christmas Carol, Estrofa IV, Londres, 19 de diciembre de 1843). Incluye como miniatura la corona de papel dorado de la cena de Bob Cratchit.
            </p>
          </div>
        )}
      </div>
    );
  }

  // MODULE 7: VICTORIAN CHRISTMAS TREE DECORATOR (Day 20)
  if (entry.interactiveType === 'victorian_tree_decorator') {
    const ornamentCatalog = [
      { id: 'candles', label: 'Velas de cera blanca' },
      { id: 'lauscha_spheres', label: 'Esferas de cristal de Lauscha (1847)' },
      { id: 'gilded_walnuts', label: 'Nueces doradas y manzanas rojas' },
      { id: 'spider_web', label: 'Telaraña dorada ucraniana (Pavuchky)' },
      { id: 'top_star', label: 'Gran Estrella de latón en la copa' }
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
            Experiencia interactiva: Decorá el árbol victoriano del salón (1848)
          </span>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            {treeOrnaments.length} / 5 colecciones colocadas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Interactive SVG Tree */}
          <div className="mx-auto w-56 aspect-[3/4] rounded-xl bg-[#101926] border border-[#C5A46D]/50 p-4 flex items-center justify-center">
            <svg viewBox="0 0 160 210" className="w-full h-full">
              {/* Wooden Tub */}
              <polygon points="62,175 98,175 92,202 68,202" fill="#51392D" stroke="#C5A46D" strokeWidth="1.5" />
              <rect x="74" y="156" width="12" height="20" fill="#51392D" />
              {/* Evergreen Tiers */}
              <polygon points="80,25 32,85 128,85" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />
              <polygon points="80,60 24,125 136,125" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />
              <polygon points="80,95 16,162 144,162" fill="#26372E" stroke="#C5A46D" strokeWidth="1" />

              {/* Golden Spider Web Garlands */}
              {treeOrnaments.includes('spider_web') && (
                <g stroke="#FFD89A" strokeWidth="1.2" fill="none" strokeDasharray="3 2">
                  <path d="M48 75 Q80 92 112 75" />
                  <path d="M36 115 Q80 135 124 115" />
                  <path d="M26 150 Q80 172 134 150" />
                </g>
              )}

              {/* Lauscha Glass Spheres */}
              {treeOrnaments.includes('lauscha_spheres') && (
                <g>
                  <circle cx="65" cy="68" r="5" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                  <circle cx="96" cy="72" r="5" fill="#C5A46D" stroke="#FFF" strokeWidth="1" />
                  <circle cx="55" cy="108" r="5.5" fill="#C5A46D" stroke="#FFF" strokeWidth="1" />
                  <circle cx="105" cy="106" r="5.5" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                  <circle cx="78" cy="138" r="6" fill="#702F3B" stroke="#FFD89A" strokeWidth="1" />
                </g>
              )}

              {/* Gilded Walnuts & Apples */}
              {treeOrnaments.includes('gilded_walnuts') && (
                <g>
                  <circle cx="80" cy="55" r="4.5" fill="#9E3B33" stroke="#FFD89A" strokeWidth="0.8" />
                  <circle cx="82" cy="96" r="4.5" fill="#C5A46D" />
                  <circle cx="48" cy="144" r="5" fill="#9E3B33" stroke="#FFD89A" strokeWidth="0.8" />
                  <circle cx="112" cy="142" r="5" fill="#C5A46D" />
                </g>
              )}

              {/* Wax Candles */}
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

              {/* Top Star */}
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

          {/* Ornament Toggles */}
          <div className="space-y-2.5">
            <p className="text-xs text-[#F2E6CE]/80 mb-2">
              Activá o combiná los adornos históricos del siglo XIX en las ramas del abeto:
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

  // MODULE 8: SOLSTICE & STAR OF BETHLEHEM ASTRONOMY VIEWER (Days 9 & 21)
  if (entry.interactiveType === 'solstice_astronomy') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A]">
            Instrumento del Observatorio · Astronomía e Historia del Cielo de Diciembre
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHemisphereView('south')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                hemisphereView === 'south'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              Hemisferio Sur (Verano)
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
              Conjunción de Kepler (7 a. C.)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          <div className="mx-auto w-44 h-44 rounded-full border-2 border-[#C5A46D] bg-[#0d1520] flex items-center justify-center p-3">
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <circle cx="60" cy="60" r="52" stroke="#C5A46D" strokeWidth="1" fill="none" strokeDasharray="3 2" />
              {/* Sun */}
              <circle cx="34" cy="60" r="12" fill="#FFD89A" />
              {/* Tilted Earth (23.4 deg) */}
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
                  21 de diciembre en Argentina y el Hemisferio Sur: Solsticio de Verano
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  El Polo Sur de la Tierra alcanza su inclinación máxima de 23,4° hacia el Sol. Los rayos solares inciden perpendicularmente sobre el Trópico de Capricornio, regalándonos el día con más horas de luz solar y la noche más breve del año.
                </p>
              </>
            )}
            {hemisphereView === 'north' && (
              <>
                <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
                  21 de diciembre en Europa y el Hemisferio Norte: Solsticio de Invierno
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  El hemisferio boreal vive su arco solar más bajo y su noche más extensa (el antiguo bruma romano). A partir de este punto en que el Sol «se detiene» (solstitium), la claridad diurna comienza a crecer minuto a minuto.
                </p>
              </>
            )}
            {hemisphereView === 'kepler' && (
              <>
                <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
                  La Triple Conjunción Planetaria calculada por Johannes Kepler (7 a. C.)
                </h5>
                <p className="text-[#F2E6CE]/90 leading-relaxed">
                  En 1603–1606, Johannes Kepler demostró que en el año 7 a. C. los planetas Júpiter y Saturno se alinearon tres veces consecutivas (mayo, septiembre y diciembre) en la constelación de Piscis, un fenómeno astronómico extraordinario que los astrónomos babilonios (mágoi) registraban en sus tablillas cuneiformes.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // MODULE 9: ROMAN COIN & CHRONOGRAPH OF 354 INSPECTOR (Day 22)
  if (entry.interactiveType === 'roman_coin_inspector') {
    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/30 pb-3">
          <span className="text-xs uppercase tracking-widest text-[#FFD89A] flex items-center gap-1.5">
            <Search className="w-4 h-4" />
            <span>Gabinete Historiográfico: Las fuentes sobre el 25 de diciembre</span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCoinSide('chronograph')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                coinSide === 'chronograph'
                  ? 'bg-[#C5A46D] text-[#172538]'
                  : 'bg-[#101926] text-[#F2E6CE]/80'
              }`}
            >
              1. Cronógrafo del 354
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
              2. Hipótesis del Cálculo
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
              3. Moneda de Sol Invictus (274 d. C.)
            </button>
          </div>
        </div>

        {coinSide === 'chronograph' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Documento primario · Calendario Filocaliano (Roma, 336 / 354 d. C.)
            </span>
            <p className="font-serif-editorial italic text-xl text-[#FFD89A]">
              «VIII Kal. Ian. natus Christus in Betleem Iudeae»
            </p>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              Traducción: «Octavo día antes de las calendas de enero [25 de diciembre]: nació Cristo en Belén de Judea». Es el registro documental más antiguo de la celebración litúrgica del 25 de diciembre en Roma.
            </p>
          </div>
        )}

        {coinSide === 'obverse' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Hipótesis del Cálculo (Calculation Theory · Siglo III)
            </span>
            <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
              25 de marzo (Anunciación) + 9 meses = 25 de diciembre
            </h5>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              Estudiada por historiadores como Louis Duchesne y Thomas J. Talley: los primeros autores cristianos (como Julio Africano en el 221 d. C.) situaban la creación y la concepción de Jesús en el equinoccio de primavera romano (25 de marzo). Al sumar nueve meses exactos de gestación, obtenían el 25 de diciembre, medio siglo antes de que el emperador Aureliano instituyera el festival de Sol Invictus en el 274 d. C.
            </p>
          </div>
        )}

        {coinSide === 'reverse' && (
          <div className="rounded-lg bg-[#101926] border border-[#C5A46D]/40 p-4 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
              Hipótesis de la Historia de las Religiones · Moneda de Aureliano (274 d. C.)
            </span>
            <h5 className="font-serif-editorial text-xl font-semibold text-[#FFD89A]">
              Inscripción numismática: SOLI INVICTO
            </h5>
            <p className="text-sm text-[#F2E6CE]/90 leading-relaxed">
              Las monedas romanas del emperador Aureliano muestran la corona radiada solar con la leyenda SOLI INVICTO. Según esta segunda hipótesis académica, la comunidad cristiana de Roma resignificó la fecha civil del solsticio juliano para proclamar a Cristo como el verdadero «Sol de Justicia» (Malaquías 4, 2).
            </p>
          </div>
        )}
      </div>
    );
  }

  // MODULE 10: EUROPEAN TRADITIONS INTERACTIVE MAP (Days 2, 5, 10, 11, 14)
  if (entry.interactiveType === 'european_traditions_map') {
    const mapRegions = [
      {
        region: 'Países Bajos y Flandes',
        title: 'Sinterklaas y los zapatos junto al hogar (5 de diciembre)',
        detail:
          'Documentado desde 1427 en Utrecht: los niños dejan sus zapatos con heno y zanahorias y reciben letras de mazapán, monedas y galletas speculaas.'
      },
      {
        region: 'Alemania y Austria',
        title: 'Mercados navideños (1296/1434) y Pirámides de Erzgebirge',
        detail:
          'Desde el Dezembermarkt de Viena y el Striezelmarkt de Dresde hasta las pirámides de madera tallada que giran con el calor de las velas.'
      },
      {
        region: 'Escandinavia e Islandia',
        title: 'Santa Lucía (13 de diciembre) y los Trece Muchachos de Yule',
        detail:
          'Mientras en Suecia brilla la corona de velas de Santa Lucía, en el folclore de Islandia los trece Jólasveinar descienden de las montañas uno por día durante los trece días previos a la Navidad.'
      },
      {
        region: 'Cataluña, Provenza e Italia',
        title: 'El Tió de Nadal, los 13 postres provenzales y la Befana',
        detail:
          'Tradiciones mediterráneas que celebran el calor del tronco familiar, la mesa hospitalaria de Nochebuena y la visita de la Befana en la víspera de Epifanía.'
      },
      {
        region: 'Polonia y Ucrania',
        title: 'El plato vacío de Wigilia y la Araña de Navidad',
        detail:
          'En Polonia siempre se reserva un cubierto extra en Nochebuena para el viajero inesperado; en Ucrania, las telarañas de cristal en el árbol recuerdan el milagro de los hilos de oro.'
      }
    ];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-[#C5A46D]/30 pb-3 text-xs uppercase tracking-widest text-[#FFD89A]">
          <Compass className="w-4 h-4" />
          <span>Atlas Cultural Europeo del señor Winterbourne (Seleccioná una región)</span>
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
              {item.region}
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

  // MODULE 11: ILLUMINATED PARCHMENT SCROLL & ANTIQUE FOLIO VIEWER (Days 3, 4, 7, 16, 19)
  if (entry.interactiveType === 'antique_letters_flipbook') {
    const folios =
      entry.interactiveFolios && entry.interactiveFolios.length > 0
        ? entry.interactiveFolios
        : [
            {
              tab: 'Pergamino I · Crónica documental',
              heading: `Origen histórico de: ${entry.treasureName}`,
              quoteOrSource: 'Archivo histórico de la aldea de Winterbourne',
              body: entry.historicalCuriosity
            },
            {
              tab: 'Pergamino II · Lectura del símbolo',
              heading: 'El lenguaje silencioso de los símbolos',
              quoteOrSource: 'Cuaderno de simbología navideña',
              body: entry.symbolMeaning
            },
            {
              tab: 'Pergamino III · Nota marginal',
              heading: 'Apunte del señor Arthur Winterbourne',
              quoteOrSource: 'Tinta ferrogálica sobre papel algodón',
              body: entry.contemplativeInvitation
            }
          ];

    const safeIdx = activeLetterIdx < folios.length ? activeLetterIdx : 0;
    const currentFolio = folios[safeIdx];

    return (
      <div className="rounded-xl border-2 border-[#C5A46D] bg-[#172538] text-[#F2E6CE] p-5 sm:p-6 space-y-5 shadow-xl">
        {/* Top Scroll Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C5A46D]/35 pb-3.5">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#FFD89A] flex items-center gap-2 font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>
                {entry.day === 4
                  ? 'Pergamino iluminado de la capilla · Pasajes de la Anunciación'
                  : 'Pergamino iluminado y pliegos antiguos del archivo'}
              </span>
            </span>
            <p className="text-xs text-[#F2E6CE]/80">
              Seleccioná cada folio del pergamino desplegado para leer los textos antiguos y notas manuscritas:
            </p>
          </div>

          <span className="text-xs font-serif-editorial italic text-[#FFD89A] shrink-0">
            Folio {safeIdx + 1} de {folios.length}
          </span>
        </div>

        {/* Parchment Folio Selector Tabs */}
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

        {/* Unrolled Illuminated Parchment Scroll Surface */}
        <div className="relative rounded-xl border-2 border-[#702F3B] bg-[#FAF3E3] text-[#2c1e16] p-5 sm:p-7 shadow-[inset_0_0_28px_rgba(197,164,109,0.35)] space-y-4">
          {/* Decorative Upper & Lower Parchment Roll Wooden Rods */}
          <div className="flex items-center justify-between border-b-2 border-[#C5A46D] pb-2.5 text-xs uppercase tracking-widest text-[#702F3B] font-bold">
            <span>✦ {currentFolio.tab} ✦</span>
            <span>Códice de Winterbourne · Puerta N.º {entry.day}</span>
          </div>

          <h5 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#26372E] leading-snug">
            {currentFolio.heading}
          </h5>

          {currentFolio.quoteOrSource && (
            <blockquote className="rounded-lg bg-[#EFE2C6] border-l-4 border-[#702F3B] p-3.5 sm:p-4 font-serif-editorial italic text-base sm:text-lg text-[#702F3B] leading-relaxed">
              {currentFolio.quoteOrSource}
            </blockquote>
          )}

          <p className="font-serif-book text-base sm:text-[17px] text-[#2c1e16] leading-[1.8]">
            {currentFolio.body}
          </p>

          {/* Bottom Parchment Navigation */}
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
              ← Folio anterior del pergamino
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
              Leer siguiente folio del pergamino →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODULE 12: NOCHEBUENA VIGIL (Day 24) & CHRISTMAS DAY FULL ILLUMINATION (Day 25)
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
              ? '¡Feliz Día de Navidad! La Estrella de la Natividad ilumina las 25 puertas de la aldea'
              : 'Hacer repicar las campanas de oro del Día de Navidad'
            : finalStarLit
            ? 'Vigilia de Nochebuena: El Niño Jesús descansa en el pesebre iluminado'
            : 'Depositar al Niño en el pesebre a la medianoche de Nochebuena'}
        </h4>
        <p className="text-sm text-[#F2E6CE]/90 max-w-xl mx-auto leading-relaxed">
          {isChristmasDay
            ? 'Con esta vigesimoquinta puerta del 25 de diciembre culmina nuestro recorrido por la aldea de Winterbourne. Al guardar este tesoro en tu «Armario de Navidad» podés descargar la edición completa e imprimible del libro «Veinticinco Ventanas a la Navidad».'
            : 'En esta noche santa del 24 de diciembre los faroles de la aldea permanecen encendidos aguardando el toque de medianoche de la Misa del Gallo, preparando el corazón para el amanecer del Día de Navidad (Puerta 25).'}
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
              ? 'Hacer sonar la Campana de Oro del Día de Navidad'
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
          Invitación contemplativa de la aldea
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
        {waxSealed ? '✦ Sello de lacre estampado ✦' : 'Estampar sello de lacre'}
      </button>
    </div>
  );
};
