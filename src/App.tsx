/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  VolumeX,
  Calendar,
  Sparkles,
  KeyRound,
  RotateCcw,
  ExternalLink,
  Lock,
  Map,
  Archive,
  LayoutGrid,
  BookOpen,
  UtensilsCrossed,
  Radio,
  Sun,
  Snowflake
} from 'lucide-react';
import { ADVENT_DAYS, AdventDayEntry } from './data/adventContent';
import { EUROPEAN_ADVENT_DAYS } from './data/europeanAdventContent';
import {
  getDoorStatus,
  isDoorUnlockedByDate,
  IS_DEMO_AVAILABLE,
  DoorStatus
} from './utils/calendarLogic';
import { useAutoRefresh } from './utils/autoRefresh';
import { soundEngine } from './utils/soundEngine';
import { BookCoverLanding, CalendarEdition } from './components/BookCoverLanding';
import { InteractiveVillageMap } from './components/InteractiveVillageMap';
import { TreasureCabinetView } from './components/TreasureCabinetView';
import { StoryBookModal } from './components/StoryBookModal';
import { VictorianMusicJukebox } from './components/VictorianMusicJukebox';

const EDITION_STORAGE_KEY = 'rincon_zen_navidad_edition_2026';
const DISCOVERED_AR_KEY = 'rincon_zen_navidad_argentina_2026_discovered';
const COLLECTED_AR_KEY = 'rincon_zen_navidad_argentina_2026_treasures';
const DISCOVERED_EU_KEY = 'rincon_zen_erase_navidad_2026_discovered';
const COLLECTED_EU_KEY = 'rincon_zen_erase_navidad_2026_treasures';
const ENTERED_VILLAGE_KEY = 'rincon_zen_erase_navidad_2026_entered';
const JUKEBOX_SESSION_PLAYING_KEY = 'rincon_zen_jukebox_session_playing';

export type ActiveAppView =
  | 'village_map'
  | 'calendar_grid'
  | 'wooden_cabinet'
  | 'recipe_book'
  | 'jukebox_section';

export default function App() {
  const [edition, setEdition] = useState<CalendarEdition>(() => {
    try {
      const saved = localStorage.getItem(EDITION_STORAGE_KEY);
      if (saved === 'europe' || saved === 'argentina') return saved;
    } catch {
      // ignore
    }
    return 'argentina';
  });

  const isArgentina = edition === 'argentina';

  const [hasEnteredVillage, setHasEnteredVillage] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ENTERED_VILLAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Independent progress for Argentina and Europe so users can explore both without losing progress
  const [discoveredDaysAr, setDiscoveredDaysAr] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(DISCOVERED_AR_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [collectedTreasuresAr, setCollectedTreasuresAr] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(COLLECTED_AR_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [discoveredDaysEu, setDiscoveredDaysEu] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(DISCOVERED_EU_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [collectedTreasuresEu, setCollectedTreasuresEu] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(COLLECTED_EU_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const activeDaysDataset = isArgentina ? ADVENT_DAYS : EUROPEAN_ADVENT_DAYS;
  const discoveredDays = isArgentina ? discoveredDaysAr : discoveredDaysEu;
  const collectedTreasures = isArgentina ? collectedTreasuresAr : collectedTreasuresEu;

  const setDiscoveredDaysForActiveEdition = (updater: (prev: number[]) => number[]) => {
    if (isArgentina) {
      setDiscoveredDaysAr(updater);
    } else {
      setDiscoveredDaysEu(updater);
    }
  };

  const setCollectedTreasuresForActiveEdition = (updater: (prev: number[]) => number[]) => {
    if (isArgentina) {
      setCollectedTreasuresAr(updater);
    } else {
      setCollectedTreasuresEu(updater);
    }
  };

  const [activeView, setActiveView] = useState<ActiveAppView>('village_map');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = sessionStorage.getItem(JUKEBOX_SESSION_PLAYING_KEY);
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      // ignore
    }
    return true;
  });
  const [jukeboxExpanded, setJukeboxExpanded] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [simulatedDay, setSimulatedDay] = useState<number | null>(null);
  const [activeStoryEntry, setActiveStoryEntry] = useState<AdventDayEntry | null>(null);
  const [lockedMessage, setLockedMessage] = useState<string | null>(null);

  const {
    dateInfo,
    updateAvailable,
    newDayUnlockedBanner,
    dismissNewDayBanner,
    triggerHardRefresh
  } = useAutoRefresh({
    isReadingStory: activeStoryEntry !== null,
    isPlayingMusic: soundEnabled
  });

  useEffect(() => {
    soundEngine.setSoundEnabled(soundEnabled);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(EDITION_STORAGE_KEY, edition);
    } catch {
      // ignore
    }
  }, [edition]);

  useEffect(() => {
    try {
      localStorage.setItem(DISCOVERED_AR_KEY, JSON.stringify(discoveredDaysAr));
    } catch {
      // ignore
    }
  }, [discoveredDaysAr]);

  useEffect(() => {
    try {
      localStorage.setItem(COLLECTED_AR_KEY, JSON.stringify(collectedTreasuresAr));
    } catch {
      // ignore
    }
  }, [collectedTreasuresAr]);

  useEffect(() => {
    try {
      localStorage.setItem(DISCOVERED_EU_KEY, JSON.stringify(discoveredDaysEu));
    } catch {
      // ignore
    }
  }, [discoveredDaysEu]);

  useEffect(() => {
    try {
      localStorage.setItem(COLLECTED_EU_KEY, JSON.stringify(collectedTreasuresEu));
    } catch {
      // ignore
    }
  }, [collectedTreasuresEu]);

  const handleEditionChange = (nextEdition: CalendarEdition) => {
    setEdition(nextEdition);
    setActiveStoryEntry(null);
    setLockedMessage(null);
  };

  const handleEnterVillage = () => {
    setHasEnteredVillage(true);
    try {
      sessionStorage.setItem(ENTERED_VILLAGE_KEY, 'true');
    } catch {
      // ignore
    }
  };

  const handleMusicPlayingChange = (nextState: boolean) => {
    setSoundEnabled(nextState);
    soundEngine.setSoundEnabled(nextState);
    try {
      sessionStorage.setItem(JUKEBOX_SESSION_PLAYING_KEY, String(nextState));
    } catch {
      // ignore
    }
  };

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    handleMusicPlayingChange(nextState);
  };

  const evaluateStatus = (dayNum: number): DoorStatus => {
    return getDoorStatus(dayNum, discoveredDays, dateInfo, demoMode, simulatedDay);
  };

  const handleSelectDay = (entry: AdventDayEntry, status: DoorStatus) => {
    if (status === 'locked') {
      soundEngine.playChime(220, 0.35);
      setLockedMessage(
        `La ventana del día ${entry.day} (${entry.villageLocation.buildingName} · ${entry.villageLocation.provinceOrRegion}) permanece cerrada hasta el ${entry.day} de diciembre a las 00:00 hs de Argentina.`
      );
      return;
    }

    setLockedMessage(null);
    soundEngine.playDoorOpenSound();

    if (!discoveredDays.includes(entry.day)) {
      setDiscoveredDaysForActiveEdition((prev) =>
        [...prev, entry.day].sort((a, b) => a - b)
      );
    }
    setActiveStoryEntry(entry);
  };

  const handleSaveTreasure = (dayNum: number) => {
    if (!collectedTreasures.includes(dayNum)) {
      setCollectedTreasuresForActiveEdition((prev) =>
        [...prev, dayNum].sort((a, b) => a - b)
      );
    }
    if (!discoveredDays.includes(dayNum)) {
      setDiscoveredDaysForActiveEdition((prev) =>
        [...prev, dayNum].sort((a, b) => a - b)
      );
    }
  };

  const handleResetAll = () => {
    setDiscoveredDaysForActiveEdition(() => []);
    setCollectedTreasuresForActiveEdition(() => []);
    setLockedMessage(null);
  };

  const unlockedEntries = useMemo(() => {
    return activeDaysDataset.filter((entry) =>
      isDoorUnlockedByDate(entry.day, dateInfo, demoMode, simulatedDay)
    );
  }, [activeDaysDataset, dateInfo, demoMode, simulatedDay]);

  const currentModalIndex = activeStoryEntry
    ? unlockedEntries.findIndex((e) => e.id === activeStoryEntry.id)
    : -1;

  const totalDoors = activeDaysDataset.length;
  const progressPercentage = Math.round((discoveredDays.length / totalDoors) * 100);

  return (
    <>
      {!hasEnteredVillage ? (
        <BookCoverLanding
          edition={edition}
          onEditionChange={handleEditionChange}
          discoveredCount={discoveredDays.length}
          onEnterVillage={handleEnterVillage}
        />
      ) : (
        <div className="min-h-screen victorian-night-sky text-[#F2E6CE] flex flex-col justify-between">
          {/* Sticky Top Bar with Instant Edition Switcher (Navidad Argentina / Navidad Europea) */}
          <header className="sticky top-0 z-30 backdrop-blur-md bg-[#172538]/94 border-b border-[#C5A46D]/35">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 md:gap-4 px-3 sm:px-8 h-14 sm:h-16">
              {/* Zone 1: Brand Title */}
              <button
                type="button"
                onClick={() => setActiveView('village_map')}
                className="font-serif-editorial text-base sm:text-xl md:text-2xl font-bold tracking-wide text-[#F2E6CE] hover:text-[#FFD89A] transition-colors truncate min-w-0 cursor-pointer text-left"
              >
                Veinticinco Ventanas a la Navidad
              </button>

              {/* Zone 2: Edition Switcher Pill + Navigation Links */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                {/* Edition Toggle (Always visible on mobile, tablet & desktop) */}
                <div
                  role="group"
                  aria-label="Cambiar entre Navidad Argentina y Navidad Europea"
                  className="inline-flex items-center p-0.5 rounded-xl bg-[#101824] border border-[#C5A46D]/55 font-sans-ui text-xs"
                >
                  <button
                    type="button"
                    onClick={() => handleEditionChange('argentina')}
                    aria-pressed={isArgentina}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                      isArgentina
                        ? 'bg-[#C5A46D] text-[#172538] font-bold'
                        : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                    <span>Argentina</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEditionChange('europe')}
                    aria-pressed={!isArgentina}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                      !isArgentina
                        ? 'bg-[#C5A46D] text-[#172538] font-bold'
                        : 'text-[#F2E6CE]/80 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Snowflake className="w-3.5 h-3.5 shrink-0" />
                    <span>Europea</span>
                  </button>
                </div>

                {/* Desktop Nav Links */}
                <nav
                  aria-label="Navegación principal"
                  className="hidden xl:flex items-center gap-4 text-sm font-sans-ui text-[#F2E6CE]/85"
                >
                  <button
                    type="button"
                    onClick={() => setActiveView('village_map')}
                    className={`hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'village_map' ? 'text-[#FFD89A] font-semibold underline' : ''
                    }`}
                  >
                    {isArgentina ? 'Escena' : 'La Aldea'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('calendar_grid')}
                    className={`hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'calendar_grid' ? 'text-[#FFD89A] font-semibold underline' : ''
                    }`}
                  >
                    25 Ventanas
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('recipe_book')}
                    className={`hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'recipe_book' ? 'text-[#FFD89A] font-semibold underline' : ''
                    }`}
                  >
                    Recetario
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('wooden_cabinet')}
                    className={`hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'wooden_cabinet' ? 'text-[#FFD89A] font-semibold underline' : ''
                    }`}
                  >
                    {isArgentina ? 'El Baúl' : 'Armario'} ({collectedTreasures.length}/{totalDoors})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('jukebox_section')}
                    className={`hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'jukebox_section' ? 'text-[#FFD89A] font-semibold underline' : ''
                    }`}
                  >
                    Jukebox
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasEnteredVillage(false)}
                    className="hover:text-[#FFD89A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Portada
                  </button>
                </nav>

                {/* Zone 3: Quick Music Toggle */}
                <button
                  type="button"
                  data-jukebox-power-toggle="true"
                  onClick={handleToggleSound}
                  aria-pressed={soundEnabled}
                  aria-label={soundEnabled ? 'Pausar música' : 'Escuchar música'}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg border text-xs font-sans-ui font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    soundEnabled
                      ? 'border-[#FFD89A] bg-[#C5A46D] text-[#172538]'
                      : 'border-[#C5A46D]/50 bg-[#172538] text-[#F2E6CE] hover:border-[#FFD89A]'
                  }`}
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="w-4 h-4 shrink-0" />
                      <span className="hidden sm:inline">Música activa</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-4 h-4 text-[#FFD89A] shrink-0" />
                      <span className="hidden sm:inline">Música</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* Main Content Container */}
          <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-10 space-y-6 sm:space-y-8">
            {/* Editorial Marquee Header & Narrator Greeting */}
            <section className="rounded-2xl border-2 border-[#C5A46D]/60 victorian-book-cover p-4 sm:p-8 shadow-2xl space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                {/* Title & Authorship (7 cols) */}
                <div className="lg:col-span-7 space-y-1.5 sm:space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs tracking-wider sm:tracking-[0.18em] text-[#FFD89A] font-sans-ui">
                    <span>Rincón Zen – Spa para el alma</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isArgentina
                        ? 'Edición Argentina · Navidad de Verano'
                        : 'Edición Europea · Aldea de Invierno'}
                    </span>
                  </div>
                  <h1
                    style={{ textWrap: 'balance' }}
                    className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F2E6CE] leading-tight"
                  >
                    Veinticinco Ventanas a la Navidad
                  </h1>
                  <p className="font-serif-editorial italic text-lg sm:text-2xl text-[#FFD89A]">
                    {isArgentina
                      ? 'Historias, tradiciones, melodías y sabores de una Navidad de verano.'
                      : '25 historias y tradiciones de Navidad en el hemisferio norte.'}
                  </p>
                </div>

                {/* Narrator Greeting (5 cols): Don Julián (Argentina) or Mr. Arthur Winterbourne (Europe) */}
                <div className="lg:col-span-5 rounded-xl border border-[#C5A46D]/50 bg-[#172538]/85 p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4">
                  <img
                    src={
                      isArgentina
                        ? '/src/assets/images/narrator_don_julian_portrait_1796224643349.jpg'
                        : '/src/assets/images/narrator_mr_winterbourne_portrait_1796141558258.jpg'
                    }
                    alt={isArgentina ? 'Don Julián' : 'El señor Arthur Winterbourne'}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#C5A46D] shrink-0"
                  />
                  <div className="space-y-1 text-xs sm:text-sm min-w-0">
                    <span className="font-serif-editorial font-bold text-base text-[#FFD89A] block">
                      {isArgentina
                        ? 'Don Julián · Anfitrión del pueblo'
                        : 'El señor Arthur Winterbourne'}
                    </span>
                    <p className="font-serif-book italic text-[#F2E6CE]/90 leading-relaxed">
                      {isArgentina
                        ? '«Cuando cae la tarde de diciembre y perfuman los jazmines, cada ventana ilumina un rincón de nuestra patria. Guardá cada recuerdo en el baúl.»'
                        : '«Cada medianoche una nueva ventana se ilumina bajo la nieve de nuestra aldea. Guardá cada tesoro en tu Armario de Navidad para completar nuestro libro.»'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Operational Toolbar: Buenos Aires Date, Progress & View Switcher */}
              <div className="pt-4 sm:pt-5 border-t border-[#C5A46D]/30 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-center font-sans-ui">
                {/* Date Indicator */}
                <div className="lg:col-span-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl border border-[#C5A46D]/50 bg-[#172538] flex items-center justify-center text-[#FFD89A] shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] tracking-wider text-[#C5A46D]">
                      Hora oficial Argentina
                    </span>
                    <p className="text-sm font-medium text-[#F2E6CE] tabular-nums">
                      {dateInfo.formattedDate} · {dateInfo.formattedTime}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#F2E6CE]/90 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FFD89A] shrink-0" />
                      <span>Progreso ({isArgentina ? 'Argentina' : 'Europa'})</span>
                    </span>
                    <span className="font-semibold text-[#FFD89A] tabular-nums">
                      {discoveredDays.length}/{totalDoors} ventanas · {collectedTreasures.length}/{totalDoors} tesoros
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#101824] border border-[#C5A46D]/35 overflow-hidden">
                    <div
                      style={{ width: `${progressPercentage}%` }}
                      className="h-full bg-gradient-to-r from-[#702F3B] via-[#C5A46D] to-[#FFD89A] transition-all duration-500"
                    />
                  </div>
                </div>

                {/* View Switcher & Demo Mode Controls */}
                <div className="lg:col-span-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-start lg:justify-end gap-2">
                  <div className="grid grid-cols-2 sm:inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#101824] border border-[#C5A46D]/40 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setActiveView('village_map')}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeView === 'village_map'
                          ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                          : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
                      }`}
                    >
                      <Map className="w-3.5 h-3.5 shrink-0" />
                      <span>{isArgentina ? 'Mapa Argentino' : 'La Aldea'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('calendar_grid')}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeView === 'calendar_grid'
                          ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                          : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                      <span>25 Ventanas</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('recipe_book')}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeView === 'recipe_book'
                          ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                          : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
                      }`}
                    >
                      <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
                      <span>Recetario</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('wooden_cabinet')}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeView === 'wooden_cabinet'
                          ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                          : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
                      }`}
                    >
                      <Archive className="w-3.5 h-3.5 shrink-0" />
                      <span>{isArgentina ? 'El Baúl' : 'Armario'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('jukebox_section')}
                      className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeView === 'jukebox_section'
                          ? 'bg-[#C5A46D] text-[#172538] font-semibold'
                          : 'text-[#F2E6CE]/85 hover:text-[#FFD89A]'
                      }`}
                    >
                      <Radio className="w-3.5 h-3.5 shrink-0" />
                      <span>Jukebox</span>
                    </button>
                  </div>

                  {IS_DEMO_AVAILABLE && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = !demoMode;
                        setDemoMode(next);
                        setSimulatedDay(null);
                        setLockedMessage(null);
                      }}
                      aria-pressed={demoMode}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        demoMode
                          ? 'border-[#FFD89A] bg-[#702F3B] text-[#FFD89A]'
                          : 'border-[#C5A46D]/45 bg-[#172538] text-[#C5A46D] hover:border-[#FFD89A]'
                      }`}
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{demoMode ? `Demo: ${totalDoors} días` : 'Modo demo'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Demo Toolbar when active (Restricted to AI Studio Preview) */}
              {IS_DEMO_AVAILABLE && demoMode && (
                <div className="pt-4 border-t border-[#C5A46D]/25 flex flex-wrap items-center justify-between gap-4 text-xs font-sans-ui text-[#F2E6CE]/90">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-[#FFD89A]" />
                    <span>
                      <strong className="text-[#FFD89A]">Modo demostración activo:</strong>{' '}
                      Las {totalDoors} ventanas de la edición {isArgentina ? 'Argentina' : 'Europea'} están habilitadas.
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label htmlFor="simulate-day" className="text-[#FFD89A]">
                      Simular fecha:
                    </label>
                    <select
                      id="simulate-day"
                      value={simulatedDay === null ? 'all' : String(simulatedDay)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSimulatedDay(val === 'all' ? null : parseInt(val, 10));
                      }}
                      className="rounded bg-[#101824] border border-[#C5A46D]/50 px-2.5 py-1 text-xs text-[#F2E6CE]"
                    >
                      <option value="all">Las {totalDoors} ventanas disponibles</option>
                      {Array.from({ length: totalDoors }, (_, i) => i + 1).map((d) => (
                        <option key={d} value={d}>
                          Simular {d} de diciembre{d === 24 ? ' (Nochebuena)' : d === 25 ? ' (Navidad)' : ''}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => {
                        const allDays = Array.from({ length: totalDoors }, (_, i) => i + 1);
                        setDiscoveredDaysForActiveEdition(() => allDays);
                        setCollectedTreasuresForActiveEdition(() => allDays);
                        soundEngine.playDoorOpenSound();
                      }}
                      className="px-3 py-1 rounded bg-[#C5A46D] text-[#172538] font-medium hover:bg-[#FFD89A] transition-colors cursor-pointer"
                    >
                      Iluminar las {totalDoors} ventanas
                    </button>

                    {(discoveredDays.length > 0 || collectedTreasures.length > 0) && (
                      <button
                        type="button"
                        onClick={handleResetAll}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#C5A46D]/40 text-[#F2E6CE]/80 hover:text-[#FFD89A] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reiniciar progreso</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Smart Auto-Refresh Banner */}
            {updateAvailable && (
              <div
                role="status"
                className="rounded-xl border-2 border-[#FFD89A] bg-gradient-to-r from-[#26372E] via-[#1d2d26] to-[#172538] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-lg font-sans-ui"
              >
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F2E6CE]">
                  <Sparkles className="w-4 h-4 text-[#FFD89A] shrink-0" />
                  <span>
                    Hay nuevas historias o melodías disponibles en el calendario.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={triggerHardRefresh}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#FFD89A] text-[#172538] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Actualizar ahora
                </button>
              </div>
            )}

            {/* New Day Unlocked at Midnight Banner */}
            {newDayUnlockedBanner !== null && (
              <div
                role="status"
                className="rounded-xl border-2 border-[#FFD89A] bg-gradient-to-r from-[#51392D] via-[#3a281f] to-[#172538] px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-lg font-sans-ui"
              >
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F2E6CE]">
                  <Sparkles className="w-4 h-4 text-[#FFD89A] shrink-0" />
                  <span>
                    ¡Llegó un nuevo día de diciembre! La ventana N.º {newDayUnlockedBanner} ya está iluminada.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeDaysDataset.find(
                        (d) => d.day === newDayUnlockedBanner
                      );
                      dismissNewDayBanner();
                      if (target) {
                        handleSelectDay(target, evaluateStatus(target.day));
                      }
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#FFD89A] text-[#172538] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Abrir ventana {newDayUnlockedBanner}
                  </button>
                  <button
                    type="button"
                    onClick={dismissNewDayBanner}
                    className="text-xs text-[#FFD89A] hover:underline cursor-pointer"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            )}

            {/* Locked Window Alert Banner */}
            {lockedMessage && (
              <div
                role="status"
                className="rounded-xl border-2 border-[#C5A46D] bg-[#702F3B] px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-lg font-sans-ui"
              >
                <div className="flex items-center gap-3 text-sm text-[#F2E6CE]">
                  <Lock className="w-4 h-4 text-[#FFD89A] shrink-0" />
                  <span>{lockedMessage}</span>
                </div>
                <div className="flex items-center gap-3">
                  {IS_DEMO_AVAILABLE && !demoMode && (
                    <button
                      type="button"
                      onClick={() => {
                        setDemoMode(true);
                        setLockedMessage(null);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#FFD89A] text-[#172538] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Activar Modo Demostración ({totalDoors} ventanas)
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setLockedMessage(null)}
                    className="text-xs text-[#FFD89A] hover:underline cursor-pointer"
                  >
                    Cerrar aviso
                  </button>
                </div>
              </div>
            )}

            {/* Active View Content */}
            {activeView === 'village_map' && (
              <InteractiveVillageMap
                edition={edition}
                days={activeDaysDataset}
                discoveredDays={discoveredDays}
                getStatus={evaluateStatus}
                onSelectDay={handleSelectDay}
              />
            )}

            {(activeView === 'calendar_grid' ||
              activeView === 'wooden_cabinet' ||
              activeView === 'recipe_book') && (
              <TreasureCabinetView
                edition={edition}
                days={activeDaysDataset}
                discoveredDays={discoveredDays}
                collectedTreasures={collectedTreasures}
                getStatus={evaluateStatus}
                onSelectDay={handleSelectDay}
                mode={activeView}
              />
            )}
          </main>
        </div>
      )}

      {/* Single Global Jukebox Instance (Never unmounts across screens or tabs) */}
      <div
        className={
          hasEnteredVillage && activeView === 'jukebox_section'
            ? 'victorian-night-sky pb-10 px-4 sm:px-8'
            : ''
        }
      >
        <div
          className={
            hasEnteredVillage && activeView === 'jukebox_section'
              ? 'max-w-7xl w-full mx-auto'
              : ''
          }
        >
          <VictorianMusicJukebox
            edition={edition}
            isPlaying={soundEnabled}
            onPlayingChange={handleMusicPlayingChange}
            isExpanded={jukeboxExpanded}
            onExpandedChange={setJukeboxExpanded}
            showFullSection={hasEnteredVillage && activeView === 'jukebox_section'}
            onOpenFullSection={() => {
              if (!hasEnteredVillage) {
                handleEnterVillage();
              }
              setActiveView('jukebox_section');
            }}
          />
        </div>
      </div>

      {/* Footer and StoryBookModal when inside the village */}
      {hasEnteredVillage && (
        <div className="victorian-night-sky text-[#F2E6CE]">
          <footer className="border-t border-[#C5A46D]/30 bg-[#101824] pt-8 pb-20 sm:py-8 px-4 sm:px-8 font-sans-ui">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#F2E6CE]/75">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="font-serif-editorial text-lg font-bold text-[#FFD89A]">
                  Veinticinco Ventanas a la Navidad
                </span>
                <span aria-hidden="true">·</span>
                <span>Rincón Zen – Spa para el alma</span>
                <span aria-hidden="true">·</span>
                <span className="italic text-[#C5A46D]">
                  {isArgentina
                    ? 'Historias, tradiciones, melodías y sabores de una Navidad de verano'
                    : 'Edición especial: Espacios Liminales'}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setHasEnteredVillage(false)}
                  className="inline-flex items-center gap-1.5 text-[#F2E6CE]/80 hover:text-[#FFD89A] cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Cambiar edición / Portada</span>
                </button>
                <a
                  href="https://www.rinconzen.com.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#FFD89A] hover:underline font-medium"
                >
                  <span>www.rinconzen.com.ar</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </footer>

          {/* Story Book Page Modal */}
          {activeStoryEntry && (
            <StoryBookModal
              edition={edition}
              entry={activeStoryEntry}
              isCollected={collectedTreasures.includes(activeStoryEntry.day)}
              onSaveTreasure={handleSaveTreasure}
              canGoPrev={currentModalIndex > 0}
              canGoNext={
                currentModalIndex !== -1 &&
                currentModalIndex < unlockedEntries.length - 1
              }
              onPrev={() => {
                if (currentModalIndex > 0) {
                  const prevEntry = unlockedEntries[currentModalIndex - 1];
                  if (!discoveredDays.includes(prevEntry.day)) {
                    setDiscoveredDaysForActiveEdition((prev) =>
                      [...prev, prevEntry.day].sort((a, b) => a - b)
                    );
                  }
                  setActiveStoryEntry(prevEntry);
                }
              }}
              onNext={() => {
                if (
                  currentModalIndex !== -1 &&
                  currentModalIndex < unlockedEntries.length - 1
                ) {
                  const nextEntry = unlockedEntries[currentModalIndex + 1];
                  if (!discoveredDays.includes(nextEntry.day)) {
                    setDiscoveredDaysForActiveEdition((prev) =>
                      [...prev, nextEntry.day].sort((a, b) => a - b)
                    );
                  }
                  setActiveStoryEntry(nextEntry);
                }
              }}
              onClose={() => setActiveStoryEntry(null)}
            />
          )}
        </div>
      )}
    </>
  );
}
