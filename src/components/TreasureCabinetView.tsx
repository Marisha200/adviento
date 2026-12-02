import React from 'react';
import { Lock, Sparkles, Check, Archive, Printer } from 'lucide-react';
import { AdventDayEntry } from '../data/adventContent';
import { getChristmasSweetRecipe } from '../data/christmasRecipes';
import { DoorStatus } from '../utils/calendarLogic';
import { TreasureIllustrationSvg } from './TreasureIllustrationSvg';
import { soundEngine } from '../utils/soundEngine';

interface TreasureCabinetViewProps {
  days: AdventDayEntry[];
  discoveredDays: number[];
  collectedTreasures: number[];
  getStatus: (dayNum: number) => DoorStatus;
  onSelectDay: (dayEntry: AdventDayEntry, status: DoorStatus) => void;
  mode: 'calendar_grid' | 'wooden_cabinet';
}

export const TreasureCabinetView: React.FC<TreasureCabinetViewProps> = ({
  days,
  discoveredDays,
  collectedTreasures,
  getStatus,
  onSelectDay,
  mode
}) => {
  const totalCount = days.length;
  const isFullCollection =
    collectedTreasures.length >= totalCount || discoveredDays.length >= totalCount;

  const handlePrintBookEdition = () => {
    soundEngine.playDoorOpenSound();
    const dateStr = new Date().toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const htmlBook = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8"/>
<title>Veinticinco Ventanas a la Navidad · Edición Imprimible · Rincón Zen</title>
<style>
  @page { margin: 22mm; }
  body {
    font-family: Georgia, 'Times New Roman', serif;
    background: #F2E6CE;
    color: #2c1e16;
    max-width: 820px;
    margin: 0 auto;
    padding: 36px;
    line-height: 1.75;
  }
  .cover {
    border: 4px double #702F3B;
    padding: 48px 32px;
    text-align: center;
    background: #FAF3E3;
    margin-bottom: 48px;
    page-break-after: always;
  }
  .cover h1 { font-size: 40px; color: #26372E; margin-bottom: 8px; }
  .cover .sub { font-style: italic; font-size: 20px; color: #702F3B; margin-bottom: 24px; }
  .cover .author { font-size: 14px; letter-spacing: 2px; text-transform: uppercase; color: #51392D; }
  .chapter {
    border: 1px solid #C5A46D;
    background: #FAF5E8;
    padding: 28px 32px;
    margin-bottom: 32px;
    border-radius: 6px;
    page-break-inside: avoid;
  }
  .chapter-header {
    border-bottom: 1px solid #C5A46D;
    padding-bottom: 12px;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .day-label { font-size: 13px; text-transform: uppercase; letter-spacing: 2px; color: #702F3B; font-weight: bold; }
  .treasure-badge { font-size: 14px; font-style: italic; color: #26372E; }
  h2 { font-size: 24px; color: #172538; margin: 6px 0; }
  .winterbourne {
    font-style: italic;
    color: #51392D;
    background: #F2E6CE;
    padding: 12px 16px;
    border-left: 3px solid #C5A46D;
    margin-bottom: 16px;
  }
  .box {
    background: #F2E6CE;
    padding: 12px 16px;
    border-radius: 4px;
    margin-top: 14px;
    font-size: 14px;
  }
  .refs { font-size: 12px; color: #51392D; margin-top: 12px; border-top: 1px dashed #C5A46D; padding-top: 8px; }
  footer { text-align: center; margin-top: 48px; font-size: 13px; color: #51392D; border-top: 1px solid #C5A46D; padding-top: 20px; }
</style>
</head>
<body>
  <div class="cover">
    <div class="author">Rincón Zen – Spa para el alma · Edición Especial: Espacios Liminales</div>
    <h1>Veinticinco Ventanas a la Navidad</h1>
    <div class="sub">25 historias y tradiciones de Navidad</div>
    <p>Crónica narrada por el señor Arthur Winterbourne · Impreso el ${dateStr}</p>
  </div>
  ${days
    .map((d) => {
      const sweet = getChristmasSweetRecipe(d.day);
      return `
    <div class="chapter">
      <div class="chapter-header">
        <span class="day-label">Día ${d.day} de Diciembre · ${d.villageLocation.buildingName}</span>
        <span class="treasure-badge">Tesoro: ${d.treasureName}</span>
      </div>
      <h2>${d.storyTitle}</h2>
      <div class="winterbourne">${d.winterbourneIntro}</div>
      ${d.mainStory.map((p) => `<p>${p}</p>`).join('')}
      <div class="box">
        <strong>Significado del símbolo (${d.treasureName}):</strong> ${d.symbolMeaning}<br/><br/>
        <strong>Curiosidad histórica:</strong> ${d.historicalCuriosity}
      </div>
      <div class="box">
        <strong>El Dulce de Navidad del Día ${d.day}: ${sweet.sweetName}</strong> (${sweet.regionOrTradition} · ${sweet.difficultyAndTime})<br/>
        <em>${sweet.culturalStory}</em><br/><br/>
        <strong>Ingredientes:</strong> ${sweet.ingredients.join(' · ')}<br/><br/>
        <strong>Preparación:</strong> ${sweet.steps.map((s, idx) => `${idx + 1}) ${s}`).join(' ')}<br/>
        <em>Secreto de la panadería: ${sweet.bakerSecret}</em>
      </div>
      <div class="refs">
        <strong>Referencias documentales:</strong>
        ${d.references.map((r) => `[${r.category}: ${r.detail}]`).join(' · ')}
      </div>
    </div>`;
    })
    .join('\n')}
  <footer>Rincón Zen – Spa para el alma · <a href="https://www.rinconzen.com.ar">www.rinconzen.com.ar</a></footer>
</body>
</html>`;

    const blob = new Blob([htmlBook], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Veinticinco-Ventanas-a-la-Navidad-Libro-Completo-Rincon-Zen.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (mode === 'calendar_grid') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C5A46D]/25 pb-4">
          <div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#FFD89A]">
              Vista de Calendario Ilustrado ({totalCount} Puertas: Adviento, Nochebuena y Navidad)
            </h2>
            <p className="text-xs sm:text-sm text-[#F2E6CE]/75">
              Navegación directa y accesible por teclado para abrir cada ventana de la aldea desde el 1 hasta el 25 de diciembre.
            </p>
          </div>
          <span className="text-xs uppercase tracking-widest text-[#C5A46D]">
            {discoveredDays.length} de {totalCount} puertas abiertas
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {days.map((entry) => {
            const status = getStatus(entry.day);
            const isLocked = status === 'locked';
            const isAvailable = status === 'available';
            const isDiscovered = status === 'discovered';
            const isSavedInCabinet = collectedTreasures.includes(entry.day);

            return (
              <button
                key={`cal-${entry.id}`}
                type="button"
                onClick={() => onSelectDay(entry, status)}
                className={`group relative min-h-[205px] sm:aspect-[3/4] rounded-t-[999px] rounded-b-xl px-3 py-4 sm:p-4 flex flex-col items-center justify-between text-center border transition-all duration-300 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] cursor-pointer ${
                  isLocked
                    ? 'bg-[#101926]/88 border-[#C5A46D]/25 text-[#F2E6CE]/55 hover:border-[#C5A46D]/45'
                    : isAvailable
                    ? 'bg-gradient-to-b from-[#26372E] via-[#1b2821] to-[#172538] border-2 border-[#FFD89A] text-[#F2E6CE] candle-glow hover:-translate-y-1'
                    : 'bg-gradient-to-b from-[#51392D] via-[#38261e] to-[#172538] border border-[#C5A46D] text-[#F2E6CE] hover:border-[#FFD89A] hover:-translate-y-0.5'
                }`}
              >
                <div className="pt-1.5 sm:pt-2">
                  <span className="font-serif-editorial text-3xl font-bold tabular-nums text-[#FFD89A] leading-none">
                    {entry.day}
                  </span>
                  <span className="block text-[10px] font-sans-ui uppercase tracking-[0.16em] text-[#C5A46D] mt-0.5">
                    {entry.day === 24
                      ? 'Nochebuena'
                      : entry.day === 25
                      ? 'Navidad'
                      : 'Diciembre'}
                  </span>
                </div>

                <div className="my-2 flex items-center justify-center">
                  {isDiscovered ? (
                    <TreasureIllustrationSvg
                      day={entry.day}
                      className="w-14 h-14 sm:w-16 sm:h-16 group-hover:scale-105 transition-transform"
                    />
                  ) : isAvailable ? (
                    <div className="w-12 h-12 rounded-full bg-[#FFD89A]/20 border border-[#FFD89A] flex items-center justify-center text-[#FFD89A] animate-candle">
                      <Sparkles className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D]/50">
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  )}
                </div>

                <div className="w-full space-y-1">
                  <div className="w-10 h-px bg-[#C5A46D]/40 mx-auto" />
                  <p className="text-xs sm:text-[12px] font-serif-editorial italic text-[#F2E6CE]/90 leading-snug line-clamp-2 min-h-[2rem] flex items-center justify-center">
                    {isLocked
                      ? entry.villageLocation.buildingName
                      : isDiscovered
                      ? entry.treasureName
                      : 'Abrir ventana'}
                  </p>
                  {isSavedInCabinet && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-sans-ui text-[#FFD89A]">
                      <Check className="w-3 h-3" />
                      <span>Guardado</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // WOODEN CABINET OF 25 COMPARTMENTS ("Armario de Navidad")
  return (
    <div className="space-y-6">
      {/* Cabinet Header & Printable Book Banner */}
      <div className="rounded-2xl border-2 border-[#C5A46D] wood-cabinet-surface p-4 sm:p-8 shadow-2xl space-y-5 sm:space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#C5A46D]/35 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#FFD89A] font-sans-ui">
              <Archive className="w-4 h-4 shrink-0" />
              <span>Colección de antigüedades de la aldea</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#F2E6CE]">
              Armario de Navidad
            </h2>
            <p className="text-sm text-[#F2E6CE]/85 max-w-2xl leading-relaxed">
              En este antiguo armario de roble y nogal se guardan los {totalCount} tesoros descubiertos junto al señor Winterbourne (desde el 1 de diciembre hasta la Nochebuena y el Día de Navidad). Tocá cualquier compartimento descubierto para volver a leer su historia.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <span className="font-serif-editorial text-xl text-[#FFD89A] tabular-nums">
              {collectedTreasures.length} de {totalCount} tesoros guardados
            </span>
            {isFullCollection ? (
              <button
                type="button"
                onClick={handlePrintBookEdition}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] font-serif-editorial font-bold text-base shadow-[0_0_25px_rgba(255,216,154,0.4)] hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>Descargar libro imprimible</span>
              </button>
            ) : (
              <span className="text-xs text-[#F2E6CE]/75 italic">
                Al completar los {totalCount} compartimentos se habilitará la edición imprimible del libro completo.
              </span>
            )}
          </div>
        </div>

        {/* 25 Wooden Compartments Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-3.5 bg-[#241811] p-3 sm:p-4 rounded-xl border-2 sm:border-4 border-[#3a271d] shadow-inner">
          {days.map((entry) => {
            const status = getStatus(entry.day);
            const isCollected =
              collectedTreasures.includes(entry.day) || status === 'discovered';

            return (
              <button
                key={`cab-${entry.id}`}
                type="button"
                onClick={() => onSelectDay(entry, status)}
                className={`group relative min-h-[168px] sm:aspect-square rounded-lg p-3 flex flex-col items-center justify-between text-center border-2 transition-all active:scale-[0.98] cursor-pointer ${
                  isCollected
                    ? 'bg-gradient-to-b from-[#3b281e] to-[#21150f] border-[#C5A46D] hover:border-[#FFD89A] shadow-[inset_0_2px_12px_rgba(0,0,0,0.75)]'
                    : 'bg-[#18100b]/90 border-[#51392D]/50 text-[#F2E6CE]/50 hover:border-[#C5A46D]/45'
                }`}
              >
                {/* Brass Plate Number */}
                <div className="w-full flex items-center justify-between gap-1">
                  <span className="px-2 py-0.5 rounded bg-[#C5A46D]/20 border border-[#C5A46D]/50 font-serif-editorial text-xs font-bold text-[#FFD89A] tabular-nums">
                    N.º {entry.day}
                  </span>
                  {isCollected ? (
                    <span className="text-[10px] text-[#FFD89A] font-serif-editorial italic">
                      Guardado
                    </span>
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-[#C5A46D]/50" />
                  )}
                </div>

                {/* Compartment Shelf Object */}
                <div className="my-2 flex items-center justify-center">
                  {isCollected ? (
                    <TreasureIllustrationSvg
                      day={entry.day}
                      className="w-13 h-13 sm:w-16 sm:h-16 drop-shadow-[0_6px_10px_rgba(0,0,0,0.7)] group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-dashed border-[#C5A46D]/30 flex items-center justify-center text-xs font-serif-editorial italic text-[#C5A46D]/50">
                      Vacío
                    </div>
                  )}
                </div>

                {/* Wooden Shelf Ledge & Label */}
                <div className="w-full border-t border-[#C5A46D]/30 pt-1.5">
                  <p className="font-serif-editorial text-xs sm:text-sm font-medium text-[#F2E6CE] leading-snug line-clamp-2">
                    {isCollected ? entry.treasureName : `Día ${entry.day} de diciembre`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
