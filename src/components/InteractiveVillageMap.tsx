import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Lock,
  Sparkles,
  Check,
  MapPin,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Award,
  Eye,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Image as ImageIcon
} from 'lucide-react';
import { AdventDayEntry } from '../data/adventContent';
import { WINDOW_POSITIONS, WindowPositionConfig } from '../data/windowPositions';
import { DoorStatus } from '../utils/calendarLogic';
import { TreasureIllustrationSvg } from './TreasureIllustrationSvg';
import { CalendarEdition } from './BookCoverLanding';

interface InteractiveVillageMapProps {
  edition: CalendarEdition;
  days: AdventDayEntry[];
  discoveredDays: number[];
  getStatus: (dayNum: number) => DoorStatus;
  onSelectDay: (dayEntry: AdventDayEntry, status: DoorStatus) => void;
}

type DoorFilter = 'all' | 'unlocked' | 'discovered';
type SceneDisplayMode = 'panorama' | 'windows_list';
type ArgentineBackdropVariant = 'landscapes_enhanced' | 'village_summer' | 'landscapes_original';

export const InteractiveVillageMap: React.FC<InteractiveVillageMapProps> = ({
  edition,
  days,
  discoveredDays,
  getStatus,
  onSelectDay
}) => {
  const isArgentina = edition === 'argentina';
  const [hoveredDay, setHoveredDay] = useState<AdventDayEntry | null>(null);
  const [focusedDayNum, setFocusedDayNum] = useState<number>(1);
  const [doorFilter, setDoorFilter] = useState<DoorFilter>('all');
  const [sceneMode, setSceneMode] = useState<SceneDisplayMode>('panorama');
  const [arBackdrop, setArBackdrop] =
    useState<ArgentineBackdropVariant>('landscapes_enhanced');

  // Zoom state for navigating windows comfortably on Desktop, Tablet, and Mobile
  const [zoomLevel, setZoomLevel] = useState<1 | 1.35 | 1.7>(1);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const allCompleted = discoveredDays.length >= days.length;

  const positionByDay = useMemo(() => {
    const map = new Map<number, WindowPositionConfig>();
    if (isArgentina) {
      WINDOW_POSITIONS.forEach((pos) => map.set(pos.day, pos));
    }
    return map;
  }, [isArgentina]);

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

  // Center the scrollable map around a given window coordinate (great for mobile, tablet & zoomed desktop)
  const centerOnWindow = (dayNum: number) => {
    const entry = days.find((d) => d.day === dayNum);
    if (!entry) return;
    setFocusedDayNum(dayNum);
    setHoveredDay(entry);

    const container = scrollContainerRef.current;
    if (!container) return;

    const pos = isArgentina ? positionByDay.get(dayNum) : undefined;
    const xPct = pos?.x ?? entry.villageLocation.x;
    const yPct = pos?.y ?? entry.villageLocation.y;

    const targetX = (container.scrollWidth * xPct) / 100 - container.clientWidth / 2;
    const targetY = (container.scrollHeight * yPct) / 100 - container.clientHeight / 2;

    container.scrollTo({
      left: Math.max(0, targetX),
      top: Math.max(0, targetY),
      behavior: 'smooth'
    });
  };

  // On initial load or edition change, focus the latest available window
  useEffect(() => {
    if (highlightedDoor) {
      setFocusedDayNum(highlightedDoor.day);
      setHoveredDay(highlightedDoor);
    } else {
      setFocusedDayNum(1);
      setHoveredDay(days[0] || null);
    }
  }, [edition, highlightedDoor?.day]);

  const getBackdropUrl = (): string => {
    if (!isArgentina) {
      return '/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg';
    }
    if (arBackdrop === 'village_summer') {
      return '/src/assets/images/argentine_summer_christmas_village_panorama_1796224639507.jpg';
    }
    if (arBackdrop === 'landscapes_original') {
      return '/assets/aistudio/Argentina__Paisajes_y_Maravillas_al_Atardecer_42084671.png';
    }
    return '/src/assets/images/argentina_navidad_paisajes_atardecer_1796227807075.jpg';
  };

  // Compute responsive canvas min-width so windows NEVER bunch up on mobile or tablet
  const canvasStyle = useMemo(() => {
    if (zoomLevel === 1.7) {
      return { width: '1560px' };
    }
    if (zoomLevel === 1.35) {
      return { width: '1240px' };
    }
    return undefined;
  }, [zoomLevel]);

  return (
    <div className="space-y-6">
      {/* Top Scene Controls: Switch between Panoramic Map & 25 Windows Grid + Argentine Scene Selector */}
      <div className="rounded-xl border border-[#C5A46D]/45 bg-[#101824]/95 p-3.5 sm:px-5 sm:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F2E6CE]/90 font-sans-ui">
          <MapPin className="w-4 h-4 text-[#FFD89A] shrink-0" />
          <span>
            {isArgentina
              ? 'Navegá por las 25 ventanas de la Argentina (23 provincias, Buenos Aires y nuestro pesebre de verano).'
              : 'Navegá por las 25 ventanas iluminadas de la aldea europea de invierno.'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Optional Argentine Scene Artwork Switcher */}
          {isArgentina && sceneMode === 'panorama' && (
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#172538] border border-[#C5A46D]/40 font-sans-ui text-xs">
              <ImageIcon className="w-3.5 h-3.5 text-[#FFD89A] ml-1.5 shrink-0" />
              <button
                type="button"
                onClick={() => setArBackdrop('landscapes_enhanced')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  arBackdrop === 'landscapes_enhanced'
                    ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                    : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                }`}
              >
                Paisajes Navideños
              </button>
              <button
                type="button"
                onClick={() => setArBackdrop('village_summer')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  arBackdrop === 'village_summer'
                    ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                    : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                }`}
              >
                Pueblo de Verano
              </button>
              <button
                type="button"
                onClick={() => setArBackdrop('landscapes_original')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  arBackdrop === 'landscapes_original'
                    ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                    : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                }`}
              >
                Postal Original
              </button>
            </div>
          )}

          {/* Toggle between Panoramic Scene and Cards Grid */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#172538] border border-[#C5A46D]/40 font-sans-ui">
            <button
              type="button"
              onClick={() => setSceneMode('panorama')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                sceneMode === 'panorama'
                  ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                  : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Escena interactiva</span>
            </button>
            <button
              type="button"
              onClick={() => setSceneMode('windows_list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                sceneMode === 'windows_list'
                  ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                  : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Cuadrícula (25)</span>
            </button>
          </div>
        </div>
      </div>

      {/* UNIVERSALLY NAVIGABLE PANORAMIC SCENE (Desktop, Tablet & Mobile) */}
      {sceneMode === 'panorama' && (
        <div className="rounded-2xl overflow-hidden border-2 border-[#C5A46D] shadow-[0_20px_60px_rgba(0,0,0,0.85)] bg-[#101824]">
          {/* Interactive Map Navigation & Zoom Toolbar (Works on Mobile, Tablet & Desktop) */}
          <div className="px-3.5 sm:px-6 py-2.5 bg-[#172538] border-b border-[#C5A46D]/35 flex flex-wrap items-center justify-between gap-2 font-sans-ui">
            {/* Step-by-Step Window Locator (< Ventana 1..25 >) */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const prev = focusedDayNum <= 1 ? 25 : focusedDayNum - 1;
                  centerOnWindow(prev);
                }}
                title="Enfocar ventana anterior en el mapa"
                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#101824] border border-[#C5A46D]/45 text-xs text-[#FFD89A] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Anterior</span>
              </button>

              <select
                aria-label="Ir a una ventana en el mapa"
                value={focusedDayNum}
                onChange={(e) => centerOnWindow(Number(e.target.value))}
                className="min-h-[36px] rounded-lg bg-[#101824] border border-[#C5A46D]/60 px-2.5 py-1 text-xs text-[#F2E6CE] font-medium cursor-pointer"
              >
                {days.map((d) => {
                  const pos = isArgentina ? positionByDay.get(d.day) : undefined;
                  const region = pos?.provinceOrRegion ?? d.villageLocation.provinceOrRegion;
                  return (
                    <option key={d.id} value={d.day}>
                      Ventana {d.day} · {region}
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                onClick={() => {
                  const next = focusedDayNum >= 25 ? 1 : focusedDayNum + 1;
                  centerOnWindow(next);
                }}
                title="Enfocar siguiente ventana en el mapa"
                className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#101824] border border-[#C5A46D]/45 text-xs text-[#FFD89A] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span className="hidden sm:inline">Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const target = days.find((d) => d.day === focusedDayNum);
                  if (target) {
                    onSelectDay(target, getStatus(target.day));
                  }
                }}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[#C5A46D] text-[#172538] text-xs font-semibold hover:bg-[#FFD89A] transition-colors cursor-pointer whitespace-nowrap"
              >
                Abrir N.º {focusedDayNum}
              </button>
            </div>

            {/* Pan Hint & Zoom Controls */}
            <div className="flex items-center gap-2">
              <span className="hidden xl:inline-flex items-center gap-1.5 text-xs text-[#F2E6CE]/75 mr-1">
                <MoveHorizontal className="w-3.5 h-3.5 text-[#FFD89A]" />
                <span>Deslizá o usá el zoom para explorar</span>
              </span>

              <div className="inline-flex items-center gap-1 bg-[#101824] p-1 rounded-lg border border-[#C5A46D]/40">
                <button
                  type="button"
                  onClick={() => setZoomLevel(1)}
                  title="Vista general"
                  className={`px-2 py-1 rounded text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                    zoomLevel === 1
                      ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                      : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                  }`}
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>100%</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1.35)}
                  title="Ampliar escena (135%)"
                  className={`px-2 py-1 rounded text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                    zoomLevel === 1.35
                      ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                      : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                  }`}
                >
                  <ZoomIn className="w-3 h-3" />
                  <span>135%</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1.7)}
                  title="Máximo detalle (170%)"
                  className={`px-2 py-1 rounded text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                    zoomLevel === 1.7
                      ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                      : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                  }`}
                >
                  <ZoomOut className="w-3 h-3" />
                  <span>170%</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable / Pannable Interactive Canvas on ALL Viewports (Mobile, Tablet & Desktop) */}
          <div
            ref={scrollContainerRef}
            className="overflow-auto overscroll-contain bg-[#0e1622] max-h-[78vh]"
          >
            {/* On mobile/tablet at 100%, min-w-[820px] keeps a generous distance between all 25 windows so they never crowd */}
            <div
              style={canvasStyle}
              className={`relative aspect-[16/9] mx-auto transition-all duration-300 ${
                zoomLevel === 1 ? 'min-w-[820px] md:min-w-0 w-full' : ''
              }`}
            >
              <img
                src={getBackdropUrl()}
                alt={
                  isArgentina
                    ? 'Escena panorámica interactiva de la Navidad Argentina con 25 ventanas'
                    : 'Aldea victoriana interactiva con 25 puertas y ventanas numeradas hasta Navidad'
                }
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover select-none transition-all duration-700 ${
                  allCompleted ? 'brightness-110 contrast-105' : 'brightness-95'
                }`}
              />

              {/* Subtle Twilight Contrast Overlay */}
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
                  allCompleted
                    ? 'bg-radial from-[#FFD89A]/15 via-transparent to-[#172538]/35'
                    : 'bg-gradient-to-t from-[#172538]/45 via-transparent to-[#172538]/25'
                }`}
              />

              {/* Star of Nativity Banner When All 25 Windows Are Discovered */}
              {allCompleted && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
                  <span className="px-3.5 py-1 rounded-full bg-[#172538]/90 border border-[#FFD89A] font-serif-editorial italic text-xs text-[#FFD89A] shadow-lg">
                    {isArgentina
                      ? '✦ La Estrella de Belén y la Cruz del Sur iluminan toda la Argentina ✦'
                      : '✦ La Estrella de la Natividad ilumina toda la aldea ✦'}
                  </span>
                </div>
              )}

              {/* 25 Widely Spaced Interactive Windows */}
              {days.map((entry) => {
                const status = getStatus(entry.day);
                const pos = isArgentina ? positionByDay.get(entry.day) : undefined;
                const x = pos?.x ?? entry.villageLocation.x;
                const y = pos?.y ?? entry.villageLocation.y;
                const building = pos?.buildingName ?? entry.villageLocation.buildingName;
                const province =
                  pos?.provinceOrRegion ?? entry.villageLocation.provinceOrRegion;

                const isLocked = status === 'locked';
                const isAvailable = status === 'available';
                const isDiscovered = status === 'discovered';
                const isFocused = focusedDayNum === entry.day;

                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setFocusedDayNum(entry.day);
                      onSelectDay(entry, status);
                    }}
                    onMouseEnter={() => {
                      setHoveredDay(entry);
                      setFocusedDayNum(entry.day);
                    }}
                    onFocus={() => {
                      setHoveredDay(entry);
                      setFocusedDayNum(entry.day);
                    }}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`
                    }}
                    aria-label={`Ventana ${entry.day}: ${building} — ${province} (${
                      isLocked
                        ? 'Cerrada'
                        : isDiscovered
                        ? `Visitada: ${entry.storyTitle}`
                        : 'Iluminada y disponible'
                    })`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-12 sm:w-11 sm:h-13 rounded-t-full rounded-b-lg flex flex-col items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] cursor-pointer ${
                      isFocused
                        ? 'ring-2 ring-white scale-110 z-20'
                        : ''
                    } ${
                      isLocked
                        ? 'bg-[#101824]/88 border border-[#C5A46D]/60 text-[#F2E6CE]/75 hover:border-[#FFD89A] hover:bg-[#101824] shadow-[0_4px_12px_rgba(0,0,0,0.75)]'
                        : isAvailable
                        ? 'bg-gradient-to-b from-[#FFD89A] via-[#e6b96e] to-[#C5A46D] border-2 border-white text-[#172538] candle-glow animate-candle hover:scale-110'
                        : 'bg-gradient-to-b from-[#702F3B]/95 to-[#51392D]/95 border-2 border-[#FFD89A] text-[#FFD89A] shadow-[0_0_18px_rgba(255,216,154,0.65)] hover:scale-110'
                    }`}
                  >
                    <span className="font-serif-editorial font-bold text-sm sm:text-base tabular-nums leading-none drop-shadow-sm">
                      {entry.day}
                    </span>
                    {isLocked && <Lock className="w-2.5 h-2.5 mt-0.5 opacity-75" />}
                    {isAvailable && <Sparkles className="w-2.5 h-2.5 mt-0.5" />}
                    {isDiscovered && <Check className="w-2.5 h-2.5 mt-0.5 text-[#FFD89A]" />}

                    {/* Golden Seal When Discovered */}
                    {isDiscovered && (
                      <span
                        title={`Ventana ${entry.day} descubierta · Sello dorado`}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-[#FFF3D1] via-[#FFD89A] to-[#C5A46D] border border-[#51392D] text-[#172538] flex items-center justify-center shadow-[0_0_10px_rgba(255,216,154,0.9)]"
                      >
                        <Award className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[2.5]" />
                      </span>
                    )}

                    {/* Floating Province / Building Pill Label on Hover or Focus */}
                    <span
                      className={`pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#101824]/95 border border-[#C5A46D]/70 text-[10px] font-sans-ui font-medium text-[#FFD89A] whitespace-nowrap shadow-md transition-opacity ${
                        isFocused
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {province}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dedicated Inspector & Legend Strip Below the Panorama */}
          <div className="bg-[#101824] border-t border-[#C5A46D]/35 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 font-sans-ui">
            {hoveredDay ? (
              <div className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C5A46D] text-[#172538] font-serif-editorial font-bold tabular-nums shrink-0">
                  {hoveredDay.day}
                </span>
                <div className="min-w-0">
                  <span className="font-serif-editorial font-semibold text-[#FFD89A] text-sm sm:text-base">
                    {(isArgentina
                      ? positionByDay.get(hoveredDay.day)?.buildingName
                      : undefined) ?? hoveredDay.villageLocation.buildingName}
                  </span>
                  <span className="mx-2 text-[#C5A46D]">·</span>
                  <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#26372E] text-[#FFD89A] border border-[#C5A46D]/40 mr-2">
                    {(isArgentina
                      ? positionByDay.get(hoveredDay.day)?.provinceOrRegion
                      : undefined) ?? hoveredDay.villageLocation.provinceOrRegion}
                  </span>
                  <span className="text-[#F2E6CE]/90 hidden sm:inline">
                    {getStatus(hoveredDay.day) === 'discovered'
                      ? `${hoveredDay.storyTitle} (${hoveredDay.treasureName})`
                      : ((isArgentina
                          ? positionByDay.get(hoveredDay.day)?.architecturalDetail
                          : undefined) ??
                        hoveredDay.villageLocation.architecturalDetail)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F2E6CE]/85">
                <MapPin className="w-4 h-4 text-[#FFD89A] shrink-0" />
                <span>
                  Tocá cualquier ventana numerada del 1 al 25 o usá el navegador superior para recorrer la escena.
                </span>
              </div>
            )}

            {/* Illumination Legend */}
            <div className="flex items-center gap-3.5 text-xs text-[#F2E6CE]/85 shrink-0">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-t-full bg-[#FFD89A] border border-white inline-block" />
                <span>Disponible</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FFD89A] to-[#C5A46D] border border-[#51392D] inline-flex items-center justify-center text-[#172538]">
                  <Award className="w-2.5 h-2.5" />
                </span>
                <span>Visitada (Sello dorado)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-t-full bg-[#101824] border border-[#C5A46D]/45 inline-block" />
                <span>Cerrada</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Featured Next Available Window Spotlight */}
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
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans-ui font-semibold text-[#FFD89A]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Ventana iluminada lista para abrir</span>
              <span className="px-2 py-0.5 rounded bg-[#172538]/80 border border-[#C5A46D]/50 text-[11px]">
                {highlightedDoor.villageLocation.provinceOrRegion}
              </span>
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

      {/* Vertical Accessible Directory of the 25 Windows */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C5A46D]/25 pb-3.5">
          <div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#FFD89A] leading-tight">
              {isArgentina
                ? 'Las 25 ventanas de nuestra Navidad Argentina'
                : 'Paseo por las 25 ventanas de la aldea europea'}
            </h3>
            <p className="text-xs sm:text-sm text-[#F2E6CE]/80 font-sans-ui mt-1">
              {isArgentina
                ? 'Tocá cualquier ventana habilitada para abrir los recuerdos de Don Julián, descubrir su tesoro provincial y preparar su receta dulce.'
                : 'Tocá cualquier ventana habilitada para leer la crónica del señor Winterbourne, descubrir su tesoro y guardar la receta navideña.'}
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
              Disponibles ({unlockedCount})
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
              Visitadas ({discoveredDays.length})
            </button>
          </div>
        </div>

        {filteredDays.length === 0 ? (
          <div className="rounded-xl border border-[#C5A46D]/30 bg-[#101824]/80 p-6 text-center space-y-2">
            <p className="font-serif-editorial text-lg text-[#FFD89A]">
              Todavía no hay ventanas en esta categoría
            </p>
            <p className="text-sm text-[#F2E6CE]/75 font-sans-ui">
              Probá volver a «Todas» para ver las 25 ventanas completas.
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
                  className={`group relative text-left rounded-2xl p-4 border transition-all flex items-center gap-4 min-h-[92px] cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] ${
                    isLocked
                      ? 'bg-[#101a28]/85 border-[#C5A46D]/25 text-[#F2E6CE]/70 hover:border-[#C5A46D]/45'
                      : isAvailable
                      ? 'bg-gradient-to-r from-[#26372E] to-[#172538] border-2 border-[#FFD89A] text-[#F2E6CE] candle-glow hover:-translate-y-0.5'
                      : 'bg-gradient-to-r from-[#51392D]/85 to-[#172538] border border-[#C5A46D] text-[#F2E6CE] hover:border-[#FFD89A]'
                  }`}
                >
                  {/* Arched Window Number Badge + Golden Seal */}
                  <div
                    className={`relative w-12 h-15 rounded-t-full rounded-b-lg shrink-0 flex flex-col items-center justify-center border ${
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
                    {isDiscovered && (
                      <span
                        title="Sello dorado · Ventana descubierta"
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-[#FFF3D1] via-[#FFD89A] to-[#C5A46D] border border-[#51392D] text-[#172538] flex items-center justify-center shadow"
                      >
                        <Award className="w-2.5 h-2.5 stroke-[2.5]" />
                      </span>
                    )}
                  </div>

                  {/* Building, Province & Story Details */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-sans-ui text-[#FFD89A] leading-snug">
                      <span className="font-semibold truncate">
                        {entry.villageLocation.provinceOrRegion}
                      </span>
                      <span className="text-[#C5A46D]">·</span>
                      <span className="text-[#C5A46D] truncate">
                        {entry.villageLocation.buildingName}
                      </span>
                    </div>
                    <h4 className="font-serif-editorial text-lg font-bold text-[#F2E6CE] leading-snug line-clamp-2">
                      {isLocked
                        ? entry.day === 24
                          ? 'Vigilia de Nochebuena'
                          : entry.day === 25
                          ? 'Mañana de Navidad'
                          : `Ventana del ${entry.day} de diciembre`
                        : entry.storyTitle}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs font-sans-ui pt-0.5">
                      {isDiscovered ? (
                        <>
                          <Award className="w-3.5 h-3.5 text-[#FFD89A] shrink-0" />
                          <span className="text-[#FFD89A]/95 truncate">
                            {entry.treasureName}
                          </span>
                        </>
                      ) : isAvailable ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#FFD89A] shrink-0" />
                          <span className="text-[#FFD89A] font-medium">
                            Disponible · Abrir ventana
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
