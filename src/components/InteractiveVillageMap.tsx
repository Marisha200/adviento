import React, { useState } from 'react';
import { Lock, Sparkles, Check, MapPin } from 'lucide-react';
import { AdventDayEntry } from '../data/adventContent';
import { DoorStatus } from '../utils/calendarLogic';
import { TreasureIllustrationSvg } from './TreasureIllustrationSvg';

interface InteractiveVillageMapProps {
  days: AdventDayEntry[];
  discoveredDays: number[];
  getStatus: (dayNum: number) => DoorStatus;
  onSelectDay: (dayEntry: AdventDayEntry, status: DoorStatus) => void;
}

export const InteractiveVillageMap: React.FC<InteractiveVillageMapProps> = ({
  days,
  discoveredDays,
  getStatus,
  onSelectDay
}) => {
  const [hoveredDay, setHoveredDay] = useState<AdventDayEntry | null>(null);
  const allCompleted = discoveredDays.length >= days.length;

  return (
    <div className="space-y-6">
      {/* Desktop / Tablet Panoramic Interactive Village Canvas */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#C5A46D] shadow-[0_20px_60px_rgba(0,0,0,0.85)] bg-[#172538]">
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
              : 'bg-gradient-to-t from-[#172538]/70 via-[#172538]/15 to-[#172538]/45'
          }`}
        />

        {/* Great Star of Bethlehem Appearing When All 24 Doors Are Discovered */}
        {allCompleted && (
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
            <div className="relative flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#FFD89A]/35 blur-md animate-candle" />
              <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-[0_0_20px_rgba(255,216,154,1)]">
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

        {/* 24 Interactive Doors & Windows Integrated on the Village Buildings */}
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
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-9 sm:w-10 sm:h-12 rounded-t-full rounded-b-md flex flex-col items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD89A] cursor-pointer ${
                isLocked
                  ? 'bg-[#101824]/90 border border-[#C5A46D]/35 text-[#F2E6CE]/45 hover:border-[#C5A46D]/70'
                  : isAvailable
                  ? 'bg-gradient-to-b from-[#FFD89A] via-[#e2b468] to-[#C5A46D] border-2 border-[#FFF] text-[#172538] candle-glow animate-candle hover:scale-110'
                  : 'bg-gradient-to-b from-[#702F3B] to-[#51392D] border-2 border-[#FFD89A] text-[#FFD89A] shadow-[0_0_16px_rgba(255,216,154,0.5)] hover:scale-110'
              }`}
            >
              <span className="font-serif-editorial font-bold text-xs sm:text-sm tabular-nums leading-none">
                {entry.day}
              </span>
              {isLocked && <Lock className="w-2.5 h-2.5 mt-0.5 opacity-60" />}
              {isAvailable && <Sparkles className="w-2.5 h-2.5 mt-0.5" />}
              {isDiscovered && <Check className="w-2.5 h-2.5 mt-0.5 text-[#FFD89A]" />}
            </button>
          );
        })}

        {/* Floating Building & Door Inspector Caption Bar at Bottom of Panorama */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#101824] via-[#101824]/90 to-transparent px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {hoveredDay ? (
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#C5A46D] text-[#172538] font-serif-editorial font-bold tabular-nums">
                {hoveredDay.day}
              </span>
              <div>
                <span className="font-serif-editorial font-semibold text-[#FFD89A] text-base">
                  {hoveredDay.villageLocation.buildingName}
                </span>
                <span className="mx-2 text-[#C5A46D]">·</span>
                <span className="text-[#F2E6CE]/85">
                  {getStatus(hoveredDay.day) === 'discovered'
                    ? `${hoveredDay.storyTitle} (${hoveredDay.treasureName})`
                    : hoveredDay.villageLocation.architecturalDetail}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F2E6CE]/85">
              <MapPin className="w-4 h-4 text-[#FFD89A] shrink-0" />
              <span>
                Explorá las 25 ventanas y puertas iluminadas (del 1 al 24 de Nochebuena y la Puerta 25 del Día de Navidad) entre la librería, la relojería, la iglesia, el observatorio, la panadería y el mercado.
              </span>
            </div>
          )}

          {/* Illumination Legend */}
          <div className="flex items-center gap-4 text-xs text-[#F2E6CE]/80">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#FFD89A] border border-white inline-block" />
              <span>Disponible</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#702F3B] border border-[#FFD89A] inline-block" />
              <span>Sello dorado (Descubierta)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-t-full bg-[#101824] border border-[#C5A46D]/40 inline-block" />
              <span>Futura</span>
            </span>
          </div>
        </div>
      </div>

      {/* Vertical Accessible Village Walk for Mobile & Quick Building Navigation */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/25 pb-2">
          <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#FFD89A]">
            Paseo por los edificios de la aldea (25 umbrales: Adviento, Nochebuena y Navidad)
          </h3>
          <span className="text-xs text-[#F2E6CE]/70">
            Tocá cualquier edificio para acercarte a su puerta
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {days.map((entry) => {
            const status = getStatus(entry.day);
            const isLocked = status === 'locked';
            const isAvailable = status === 'available';
            const isDiscovered = status === 'discovered';

            return (
              <button
                key={`walk-${entry.id}`}
                type="button"
                onClick={() => onSelectDay(entry, status)}
                className={`group text-left rounded-xl p-3.5 border transition-all flex items-center gap-3.5 cursor-pointer ${
                  isLocked
                    ? 'bg-[#111c2b]/80 border-[#C5A46D]/20 text-[#F2E6CE]/50 hover:border-[#C5A46D]/40'
                    : isAvailable
                    ? 'bg-gradient-to-r from-[#26372E] to-[#172538] border-2 border-[#FFD89A] text-[#F2E6CE] candle-glow hover:-translate-y-0.5'
                    : 'bg-gradient-to-r from-[#51392D]/70 to-[#172538] border border-[#C5A46D] text-[#F2E6CE] hover:border-[#FFD89A]'
                }`}
              >
                {/* Arched Window Number Badge */}
                <div
                  className={`w-11 h-14 rounded-t-full rounded-b-md shrink-0 flex flex-col items-center justify-center border ${
                    isLocked
                      ? 'bg-[#0d1520] border-[#C5A46D]/25 text-[#F2E6CE]/40'
                      : isAvailable
                      ? 'bg-[#FFD89A] border-white text-[#172538]'
                      : 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                  }`}
                >
                  <span className="font-serif-editorial font-bold text-lg tabular-nums leading-none">
                    {entry.day}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider mt-0.5">Dic</span>
                </div>

                {/* Building & Story Details */}
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-[#C5A46D] truncate">
                    {entry.villageLocation.buildingName}
                  </p>
                  <h4 className="font-serif-editorial text-base font-semibold text-[#F2E6CE] truncate">
                    {isLocked
                      ? `Umbral del ${entry.day} de diciembre`
                      : entry.storyTitle}
                  </h4>
                  <p className="text-xs text-[#F2E6CE]/70 truncate mt-0.5">
                    {isDiscovered
                      ? `Tesoro guardado: ${entry.treasureName}`
                      : isAvailable
                      ? 'Ventana iluminada · Abrir puerta'
                      : 'Permanece cerrada'}
                  </p>
                </div>

                {isDiscovered && (
                  <div className="w-8 h-8 shrink-0">
                    <TreasureIllustrationSvg day={entry.day} className="w-8 h-8" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
