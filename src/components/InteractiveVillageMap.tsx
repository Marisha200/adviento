import React, { useMemo, useState } from 'react';
import {
  Lock,
  Sparkles,
  Check,
  MapPin,
  ChevronRight,
  Compass,
  X,
  MoveHorizontal
} from 'lucide-react';
import { AdventDayEntry } from '../data/adventContent';
import { DoorStatus } from '../utils/calendarLogic';
import { TreasureIllustrationSvg } from './TreasureIllustrationSvg';

interface InteractiveVillageMapProps {
  days: AdventDayEntry[];
  discoveredDays: number[];
  getStatus: (dayNum: number) => DoorStatus;
  onSelectDay: (dayEntry: AdventDayEntry, status: DoorStatus) => void;
}

type DoorFilter = 'all' | 'unlocked' | 'discovered';

export const InteractiveVillageMap: React.FC<InteractiveVillageMapProps> = ({
  days,
  discoveredDays,
  getStatus,
  onSelectDay
}) => {
  const [hoveredDay, setHoveredDay] = useState<AdventDayEntry | null>(null);
  const [doorFilter, setDoorFilter] = useState<DoorFilter>('all');
  const [showMobilePanorama, setShowMobilePanorama] = useState(false);

  const allCompleted = discoveredDays.length >= days.length;

  const { availableEntries, unlockedCount, filteredDays } = useMemo(() => {
    const available: AdventDayEntry[] = [];
    let unlocked = 0;

    days.forEach((entry) => {
      const st = getStatus(entry.day);
      if (st === 'available') available.push(entry);
      if (st !== 'locked') unlocked += 1;
    });

    const filtered = days.filter((entry) => {
      const st = getStatus(entry.day);
      if (doorFilter === 'unlocked') return st !== 'locked';
      if (doorFilter === 'discovered') return st === 'discovered';
      return true;
    });

    return {
      availableEntries: available,
      unlockedCount: unlocked,
      filteredDays: filtered
    };
  }, [days, doorFilter, getStatus]);

  const highlightedDoor = availableEntries[availableEntries.length - 1] ?? null;

  return (
    <div className="space-y-6">
      {/* MOBILE (< md): Clean Scenic Postcard + Optional Horizontally Pannable Map (Zero Door Crowding) */}
      <div className="md:hidden rounded-2xl overflow-hidden border-2 border-[#C5A46D]/80 shadow-[0_16px_45px_rgba(0,0,0,0.75)] bg-[#101824]">
        {!showMobilePanorama ? (
          <div className="relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg"
                alt="Aldea navideña victoriana iluminada bajo la nieve"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  allCompleted ? 'brightness-110' : 'brightness-95'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101824] via-[#101824]/25 to-transparent" />

              {allCompleted && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#172538]/90 border border-[#FFD89A]/80 text-[#FFD89A] text-xs font-serif-editorial italic whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>La Estrella de la Natividad ilumina la aldea</span>
                </div>
              )}

              <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif-editorial text-xl font-bold text-[#FFD89A] leading-tight drop-shadow">
                    Aldea de Winterbourne
                  </p>
                  <p className="text-xs text-[#F2E6CE]/90 font-sans-ui mt-0.5">
                    {unlockedCount} de {days.length} puertas habilitadas
                  </p>
                </div>
              </div>
            </div>

            <div className="px-4 py-3.5 bg-[#101824] border-t border-[#C5A46D]/30 flex flex-col gap-3">
              <p className="text-xs text-[#F2E6CE]/85 font-sans-ui leading-relaxed">
                Elegí cualquier puerta cómodamente desde la lista inferior, o abrí el mapa panorámico deslizable para recorrer cada fachada.
              </p>
              <button
                type="button"
                onClick={() => setShowMobilePanorama(true)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#C5A46D]/70 bg-[#172538] text-[#FFD89A] text-sm font-sans-ui font-medium hover:bg-[#26372E] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Explorar mapa panorámico deslizable</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Mobile Pannable Panorama Header */}
            <div className="px-4 py-3 bg-[#172538] border-b border-[#C5A46D]/35 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-[#FFD89A] font-sans-ui font-medium min-w-0">
                <MoveHorizontal className="w-4 h-4 shrink-0" />
                <span className="truncate">Deslizá hacia los lados para recorrer la aldea</span>
              </div>
              <button
                type="button"
                onClick={() => setShowMobilePanorama(false)}
                aria-label="Cerrar mapa panorámico"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#C5A46D]/50 text-[#F2E6CE] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontally Scrollable Full-Size Village Canvas (Zero Overlapping Doors) */}
            <div className="overflow-x-auto overscroll-x-contain bg-[#0e1622]">
              <div className="relative w-[920px] aspect-[16/9]">
                <img
                  src="/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg"
                  alt="Mapa panorámico deslizable de la aldea victoriana con 25 puertas"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    allCompleted ? 'brightness-110' : 'brightness-90'
                  }`}
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#101824]/45 via-transparent to-[#101824]/25" />

                {days.map((entry) => {
                  const status = getStatus(entry.day);
                  const isLocked = status === 'locked';
                  const isAvailable = status === 'available';
                  const isDiscovered = status === 'discovered';

                  return (
                    <button
                      key={`mob-map-${entry.id}`}
                      type="button"
                      onClick={() => onSelectDay(entry, status)}
                      style={{
                        left: `${entry.villageLocation.x}%`,
                        top: `${entry.villageLocation.y}%`
                      }}
                      aria-label={`Puerta ${entry.day}: ${entry.villageLocation.buildingName}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-11 rounded-t-full rounded-b-md flex flex-col items-center justify-center transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] cursor-pointer ${
                        isLocked
                          ? 'bg-[#101824]/92 border border-[#C5A46D]/45 text-[#F2E6CE]/60'
                          : isAvailable
                          ? 'bg-gradient-to-b from-[#FFD89A] via-[#e2b468] to-[#C5A46D] border-2 border-white text-[#172538] candle-glow'
                          : 'bg-gradient-to-b from-[#702F3B] to-[#51392D] border-2 border-[#FFD89A] text-[#FFD89A] shadow-[0_0_14px_rgba(255,216,154,0.5)]'
                      }`}
                    >
                      <span className="font-serif-editorial font-bold text-sm tabular-nums leading-none">
                        {entry.day}
                      </span>
                      {isLocked && <Lock className="w-2.5 h-2.5 mt-0.5 opacity-70" />}
                      {isAvailable && <Sparkles className="w-2.5 h-2.5 mt-0.5" />}
                      {isDiscovered && <Check className="w-2.5 h-2.5 mt-0.5 text-[#FFD89A]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Legend Below Mobile Panorama */}
            <div className="px-4 py-3 bg-[#101824] border-t border-[#C5A46D]/30 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F2E6CE]/85 font-sans-ui">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-t-full bg-[#FFD89A] border border-white inline-block" />
                <span>Disponible</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-t-full bg-[#702F3B] border border-[#FFD89A] inline-block" />
                <span>Descubierta</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-t-full bg-[#101824] border border-[#C5A46D]/50 inline-block" />
                <span>Cerrada</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP / TABLET (md+): Panoramic Interactive Village Canvas */}
      <div className="hidden md:block rounded-2xl overflow-hidden border-2 border-[#C5A46D] shadow-[0_20px_60px_rgba(0,0,0,0.85)] bg-[#101824]">
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#172538]">
          <img
            src="/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg"
            alt="Aldea victoriana interactiva con 25 puertas y ventanas numeradas hasta Navidad"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-1000 ${
              allCompleted ? 'brightness-110 contrast-105' : 'brightness-90'
            }`}
          />

          {/* Atmospheric Twilight Overlay */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
              allCompleted
                ? 'bg-radial from-[#FFD89A]/20 via-transparent to-[#172538]/40'
                : 'bg-gradient-to-t from-[#172538]/55 via-[#172538]/10 to-[#172538]/40'
            }`}
          />

          {/* Great Star of Bethlehem Appearing When All 25 Doors Are Discovered */}
          {allCompleted && (
            <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
              <div className="relative flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-[#FFD89A]/35 blur-md animate-candle" />
                <svg
                  viewBox="0 0 80 80"
                  className="w-16 h-16 drop-shadow-[0_0_20px_rgba(255,216,154,1)]"
                >
                  <path
                    d="M40 4L46 32L74 40L46 48L40 76L34 48L6 40L34 32L40 4Z"
                    fill="#FFD89A"
                    stroke="#C5A46D"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <span className="mt-1 px-3 py-0.5 rounded bg-[#172538]/90 border border-[#C5A46D] font-serif-editorial italic text-xs text-[#FFD89A]">
                La Estrella de la Natividad ilumina toda la aldea
              </span>
            </div>
          )}

          {/* 25 Interactive Doors & Windows Integrated on the Village Buildings */}
          {days.map((entry) => {
            const status = getStatus(entry.day);
            const isLocked = status === 'locked';
            const isAvailable = status === 'available';
            const isDiscovered = status === 'discovered';

            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectDay(entry, status)}
                onMouseEnter={() => setHoveredDay(entry)}
                onMouseLeave={() => setHoveredDay(null)}
                onFocus={() => setHoveredDay(entry)}
                style={{
                  left: `${entry.villageLocation.x}%`,
                  top: `${entry.villageLocation.y}%`
                }}
                aria-label={`Puerta ${entry.day}: ${entry.villageLocation.buildingName} (${
                  isLocked
                    ? 'Cerrada'
                    : isDiscovered
                    ? `Descubierta: ${entry.storyTitle}`
                    : 'Iluminada y disponible'
                })`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-11 lg:w-10 lg:h-12 rounded-t-full rounded-b-md flex flex-col items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] cursor-pointer ${
                  isLocked
                    ? 'bg-[#101824]/90 border border-[#C5A46D]/40 text-[#F2E6CE]/55 hover:border-[#C5A46D]/80'
                    : isAvailable
                    ? 'bg-gradient-to-b from-[#FFD89A] via-[#e2b468] to-[#C5A46D] border-2 border-[#FFF] text-[#172538] candle-glow animate-candle hover:scale-110'
                    : 'bg-gradient-to-b from-[#702F3B] to-[#51392D] border-2 border-[#FFD89A] text-[#FFD89A] shadow-[0_0_16px_rgba(255,216,154,0.5)] hover:scale-110'
                }`}
              >
                <span className="font-serif-editorial font-bold text-sm tabular-nums leading-none">
                  {entry.day}
                </span>
                {isLocked && <Lock className="w-2.5 h-2.5 mt-0.5 opacity-65" />}
                {isAvailable && <Sparkles className="w-2.5 h-2.5 mt-0.5" />}
                {isDiscovered && <Check className="w-2.5 h-2.5 mt-0.5 text-[#FFD89A]" />}
              </button>
            );
          })}
        </div>

        {/* Dedicated Inspector & Legend Strip Below the Panorama (Never Covers Lower Doors) */}
        <div className="bg-[#101824] border-t border-[#C5A46D]/35 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 font-sans-ui">
          {hoveredDay ? (
            <div className="flex items-center gap-3 text-sm min-w-0">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C5A46D] text-[#172538] font-serif-editorial font-bold tabular-nums shrink-0">
                {hoveredDay.day}
              </span>
              <div className="min-w-0">
                <span className="font-serif-editorial font-semibold text-[#FFD89A] text-base">
                  {hoveredDay.villageLocation.buildingName}
                </span>
                <span className="mx-2 text-[#C5A46D]">·</span>
                <span className="text-[#F2E6CE]/90">
                  {getStatus(hoveredDay.day) === 'discovered'
                    ? `${hoveredDay.storyTitle} (${hoveredDay.treasureName})`
                    : hoveredDay.villageLocation.architecturalDetail}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 text-sm text-[#F2E6CE]/85">
              <MapPin className="w-4 h-4 text-[#FFD89A] shrink-0" />
              <span>
                Explorá las 25 ventanas iluminadas entre la librería, la relojería, la iglesia, el observatorio, la panadería y el mercado.
              </span>
            </div>
          )}

          {/* Illumination Legend */}
          <div className="flex items-center gap-4 text-xs text-[#F2E6CE]/85 shrink-0">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#FFD89A] border border-white inline-block" />
              <span>Disponible</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#702F3B] border border-[#FFD89A] inline-block" />
              <span>Descubierta</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#101824] border border-[#C5A46D]/45 inline-block" />
              <span>Futura</span>
            </span>
          </div>
        </div>
      </div>

      {/* Featured Next Available Door Spotlight (Helps Mobile Visitors Find Today's Door Instantly) */}
      {highlightedDoor && (
        <button
          type="button"
          onClick={() => onSelectDay(highlightedDoor, 'available')}
          className="w-full text-left rounded-2xl border-2 border-[#FFD89A] bg-gradient-to-r from-[#26372E] via-[#1d2d26] to-[#172538] p-4 sm:p-5 flex items-center gap-4 candle-glow hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
        >
          <div className="w-14 h-16 rounded-t-full rounded-b-lg bg-[#FFD89A] border-2 border-white text-[#172538] shrink-0 flex flex-col items-center justify-center shadow-md">
            <span className="font-serif-editorial font-bold text-2xl tabular-nums leading-none">
              {highlightedDoor.day}
            </span>
            <span className="text-[10px] font-sans-ui font-semibold uppercase tracking-wider mt-0.5">
              Dic
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-sans-ui font-semibold text-[#FFD89A]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Ventana iluminada lista para abrir</span>
            </div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#F2E6CE] leading-snug">
              {highlightedDoor.storyTitle}
            </h3>
            <p className="text-xs sm:text-sm font-sans-ui text-[#F2E6CE]/85">
              {highlightedDoor.villageLocation.buildingName}
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#FFD89A]/15 border border-[#FFD89A]/60 flex items-center justify-center text-[#FFD89A] shrink-0">
            <ChevronRight className="w-5 h-5" />
          </div>
        </button>
      )}

      {/* Vertical Accessible Village Walk (Primary Mobile Experience & Quick Building Directory) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C5A46D]/25 pb-3.5">
          <div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#FFD89A] leading-tight">
              Paseo por las 25 puertas de la aldea
            </h3>
            <p className="text-xs sm:text-sm text-[#F2E6CE]/80 font-sans-ui mt-1">
              Tocá cualquier puerta habilitada para leer su historia, descubrir su tesoro y guardar la receta navideña.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-[#101824] border border-[#C5A46D]/35 font-sans-ui w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => setDoorFilter('all')}
              className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                doorFilter === 'all'
                  ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                  : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
              }`}
            >
              Todas ({days.length})
            </button>
            <button
              type="button"
              onClick={() => setDoorFilter('unlocked')}
              className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                doorFilter === 'unlocked'
                  ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                  : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
              }`}
            >
              Abiertas ({unlockedCount})
            </button>
            <button
              type="button"
              onClick={() => setDoorFilter('discovered')}
              className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                doorFilter === 'discovered'
                  ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                  : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
              }`}
            >
              Leídas ({discoveredDays.length})
            </button>
          </div>
        </div>

        {filteredDays.length === 0 ? (
          <div className="rounded-xl border border-[#C5A46D]/30 bg-[#101824]/80 p-6 text-center space-y-2">
            <p className="font-serif-editorial text-lg text-[#FFD89A]">
              Todavía no hay puertas en esta categoría
            </p>
            <p className="text-sm text-[#F2E6CE]/75 font-sans-ui">
              Probá volver a «Todas» para ver el calendario completo de Adviento, Nochebuena y Navidad.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
            {filteredDays.map((entry) => {
              const status = getStatus(entry.day);
              const isLocked = status === 'locked';
              const isAvailable = status === 'available';
              const isDiscovered = status === 'discovered';

              return (
                <button
                  key={`walk-${entry.id}`}
                  type="button"
                  onClick={() => onSelectDay(entry, status)}
                  className={`group text-left rounded-2xl p-4 border transition-all flex items-center gap-4 min-h-[84px] cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] ${
                    isLocked
                      ? 'bg-[#101a28]/85 border-[#C5A46D]/25 text-[#F2E6CE]/70 hover:border-[#C5A46D]/45'
                      : isAvailable
                      ? 'bg-gradient-to-r from-[#26372E] to-[#172538] border-2 border-[#FFD89A] text-[#F2E6CE] candle-glow hover:-translate-y-0.5'
                      : 'bg-gradient-to-r from-[#51392D]/80 to-[#172538] border border-[#C5A46D] text-[#F2E6CE] hover:border-[#FFD89A]'
                  }`}
                >
                  {/* Arched Window Number Badge */}
                  <div
                    className={`w-12 h-15 rounded-t-full rounded-b-lg shrink-0 flex flex-col items-center justify-center border ${
                      isLocked
                        ? 'bg-[#0c1420] border-[#C5A46D]/30 text-[#F2E6CE]/55'
                        : isAvailable
                        ? 'bg-[#FFD89A] border-white text-[#172538]'
                        : 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                    }`}
                  >
                    <span className="font-serif-editorial font-bold text-xl tabular-nums leading-none">
                      {entry.day}
                    </span>
                    <span className="text-[10px] font-sans-ui font-medium uppercase tracking-wider mt-0.5">
                      {entry.day === 24
                        ? 'Noc.'
                        : entry.day === 25
                        ? 'Nav.'
                        : 'Dic'}
                    </span>
                  </div>

                  {/* Building & Story Details (Legible, Multi-Line Friendly) */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-sans-ui text-[#C5A46D] leading-snug line-clamp-1">
                      {entry.villageLocation.buildingName}
                    </p>
                    <h4 className="font-serif-editorial text-lg font-bold text-[#F2E6CE] leading-snug line-clamp-2">
                      {isLocked
                        ? entry.day === 24
                          ? 'Vigilia de Nochebuena'
                          : entry.day === 25
                          ? 'Mañana de Navidad'
                          : `Puerta del ${entry.day} de diciembre`
                        : entry.storyTitle}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs font-sans-ui pt-0.5">
                      {isDiscovered ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#FFD89A] shrink-0" />
                          <span className="text-[#FFD89A]/95 truncate">
                            {entry.treasureName}
                          </span>
                        </>
                      ) : isAvailable ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#FFD89A] shrink-0" />
                          <span className="text-[#FFD89A] font-medium">
                            Disponible · Abrir puerta
                          </span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5 text-[#C5A46D]/60 shrink-0" />
                          <span className="text-[#F2E6CE]/65">
                            Abre el {entry.day} de diciembre
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {isDiscovered ? (
                    <div className="w-10 h-10 shrink-0">
                      <TreasureIllustrationSvg day={entry.day} className="w-10 h-10" />
                    </div>
                  ) : (
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isAvailable ? 'text-[#FFD89A]' : 'text-[#C5A46D]/40'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
