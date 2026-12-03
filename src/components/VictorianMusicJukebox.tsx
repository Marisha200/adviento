import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Disc3,
  Music,
  Shuffle,
  Repeat,
  Repeat1,
  ChevronDown,
  ChevronUp,
  Minimize2,
  Power,
  Radio,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import {
  ARGENTINE_MUSIC_TRACKS,
  EUROPEAN_MUSIC_TRACKS,
  JukeboxMusicTrack
} from '../data/musicTracks';
import { CalendarEdition } from './BookCoverLanding';

const JUKEBOX_PREFS_STORAGE_KEY = 'rincon_zen_navidad_jukebox_prefs_v2';

type RepeatMode = 'all' | 'one' | 'off';

interface StoredJukeboxPrefs {
  volume?: number;
  isMuted?: boolean;
  lastTrackIdByEdition?: {
    argentina?: string;
    europe?: string;
  };
}

interface VictorianMusicJukeboxProps {
  edition: CalendarEdition;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  showFullSection?: boolean;
  onOpenFullSection?: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VictorianMusicJukebox: React.FC<VictorianMusicJukeboxProps> = ({
  edition,
  isPlaying,
  onPlayingChange,
  isExpanded,
  onExpandedChange,
  showFullSection = false,
  onOpenFullSection
}) => {
  const isArgentina = edition === 'argentina';
  const tracks: JukeboxMusicTrack[] = isArgentina
    ? ARGENTINE_MUSIC_TRACKS
    : EUROPEAN_MUSIC_TRACKS;

  const getAvailableTrackIndices = (list: JukeboxMusicTrack[]): number[] =>
    list.map((t, i) => (t.available ? i : -1)).filter((i) => i !== -1);

  const pickRandomAvailableIndex = (
    list: JukeboxMusicTrack[],
    excludeIdx?: number
  ): number => {
    const avail = getAvailableTrackIndices(list);
    if (avail.length === 0) return 0;
    const pool =
      excludeIdx !== undefined && avail.length > 1
        ? avail.filter((i) => i !== excludeIdx)
        : avail;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  // Start on a random available track for the active edition so shuffle feels fresh from the start
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(() =>
    pickRandomAvailableIndex(tracks)
  );

  const [volume, setVolume] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(JUKEBOX_PREFS_STORAGE_KEY);
      if (raw) {
        const parsed: StoredJukeboxPrefs = JSON.parse(raw);
        if (typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1) {
          return parsed.volume;
        }
      }
    } catch {
      // ignore
    }
    return 0.75;
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(JUKEBOX_PREFS_STORAGE_KEY);
      if (raw) {
        const parsed: StoredJukeboxPrefs = JSON.parse(raw);
        if (typeof parsed.isMuted === 'boolean') {
          return parsed.isMuted;
        }
      }
    } catch {
      // ignore
    }
    return false;
  });

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isShuffle, setIsShuffle] = useState<boolean>(true);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [isUltraMinimized, setIsUltraMinimized] = useState<boolean>(false);
  const [awaitingGesture, setAwaitingGesture] = useState<boolean>(false);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const playedInCycleRef = useRef<Set<number>>(new Set([currentTrackIndex]));
  const consecutiveErrorsRef = useRef<number>(0);
  const prevEditionRef = useRef<CalendarEdition>(edition);

  isPlayingRef.current = isPlaying;

  const currentTrack = tracks[currentTrackIndex] || tracks[0];

  // Switch cleanly to a fresh shuffled track when switching between Argentina and Europe editions
  useEffect(() => {
    if (prevEditionRef.current === edition) return;
    prevEditionRef.current = edition;

    const nextIdx = pickRandomAvailableIndex(tracks);
    playedInCycleRef.current = new Set([nextIdx]);
    consecutiveErrorsRef.current = 0;
    setCurrentTrackIndex(nextIdx);
    setCurrentTime(0);
    setDuration(0);
    setPendingNotice(null);
  }, [edition]);

  // Persist volume, mute, and last selected track per edition in localStorage
  useEffect(() => {
    try {
      let existing: StoredJukeboxPrefs = {};
      const raw = localStorage.getItem(JUKEBOX_PREFS_STORAGE_KEY);
      if (raw) {
        existing = JSON.parse(raw);
      }
      const prefs: StoredJukeboxPrefs = {
        volume,
        isMuted,
        lastTrackIdByEdition: {
          ...(existing.lastTrackIdByEdition || {}),
          [edition]: currentTrack?.id
        }
      };
      localStorage.setItem(JUKEBOX_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [volume, isMuted, edition, currentTrack?.id]);

  // If user opens Jukebox drawer from header, un-minimize automatically
  useEffect(() => {
    if (isExpanded) {
      setIsUltraMinimized(false);
    }
  }, [isExpanded]);

  // Sync play/pause state with single global HTMLAudioElement (graceful autoplay fallback)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack?.available) {
      audio.pause();
      setAwaitingGesture(false);
      onPlayingChange(false);
      return;
    }

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            consecutiveErrorsRef.current = 0;
            setAwaitingGesture(false);
          })
          .catch((err) => {
            // If browser autoplay policy blocks sound until first user gesture, keep Jukebox ON
            // and start automatically on the user's very first interaction anywhere on the page.
            if (err?.name !== 'AbortError') {
              setAwaitingGesture(true);
            }
          });
      }
    } else {
      setAwaitingGesture(false);
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex, currentTrack?.audioUrl, currentTrack?.available]);

  // Unlock autoplay automatically on the first user click or key press if the browser initially blocked it
  useEffect(() => {
    if (!isPlaying || !awaitingGesture) return;

    const unlockAudio = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-jukebox-power-toggle="true"]')) {
        return;
      }
      if (!isPlayingRef.current) {
        setAwaitingGesture(false);
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      audio
        .play()
        .then(() => {
          consecutiveErrorsRef.current = 0;
          setAwaitingGesture(false);
        })
        .catch(() => {
          // Wait for a subsequent gesture if still restricted
        });
    };

    window.addEventListener('click', unlockAudio, false);
    window.addEventListener('keydown', unlockAudio, false);
    return () => {
      window.removeEventListener('click', unlockAudio, false);
      window.removeEventListener('keydown', unlockAudio, false);
    };
  }, [isPlaying, awaitingGesture]);

  // Sync volume & mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const availableIndices = tracks
    .map((t, i) => (t.available ? i : -1))
    .filter((i) => i !== -1);

  const handleTogglePlay = () => {
    if (!currentTrack?.available) {
      if (availableIndices.length > 0) {
        const nextIdx = availableIndices[0];
        playedInCycleRef.current.add(nextIdx);
        setCurrentTrackIndex(nextIdx);
        setCurrentTime(0);
        onPlayingChange(true);
      }
      return;
    }
    if (isPlaying && awaitingGesture && audioRef.current) {
      // If browser blocked initial autoplay and user explicitly clicks the play/pause button,
      // treat clicking the button while silent as starting playback if labeled off, or pausing if labeled on.
      // Because the button displays "Pausar", turning it off respects the user's explicit click.
      isPlayingRef.current = false;
      setAwaitingGesture(false);
      audioRef.current.pause();
      onPlayingChange(false);
      return;
    }
    const nextPlaying = !isPlaying;
    isPlayingRef.current = nextPlaying;
    if (!nextPlaying) {
      setAwaitingGesture(false);
    }
    onPlayingChange(nextPlaying);
  };

  const handleSelectTrack = (index: number) => {
    const target = tracks[index];
    if (!target) return;

    if (!target.available) {
      setPendingNotice(
        `«${target.title}» (${target.musicalStyle} · ${target.region}) figura como Próxima incorporación de la colección original de Rincón Zen.`
      );
      return;
    }

    setPendingNotice(null);
    playedInCycleRef.current.add(index);
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    isPlayingRef.current = true;
    onPlayingChange(true);
  };

  const handlePrevTrack = () => {
    if (currentTime > 4 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    if (availableIndices.length === 0) return;
    const pos = availableIndices.indexOf(currentTrackIndex);
    const prevAvailableIdx =
      pos <= 0
        ? availableIndices[availableIndices.length - 1]
        : availableIndices[pos - 1];
    setPendingNotice(null);
    playedInCycleRef.current.add(prevAvailableIdx);
    setCurrentTrackIndex(prevAvailableIdx);
    setCurrentTime(0);
    isPlayingRef.current = true;
    onPlayingChange(true);
  };

  const handleNextTrack = () => {
    if (availableIndices.length === 0) return;

    if (isShuffle && availableIndices.length > 1) {
      // Non-repeating shuffle bag: play every track in the edition randomly before starting a fresh random cycle
      let unplayed = availableIndices.filter(
        (i) => !playedInCycleRef.current.has(i) && i !== currentTrackIndex
      );
      if (unplayed.length === 0) {
        playedInCycleRef.current = new Set([currentTrackIndex]);
        unplayed = availableIndices.filter((i) => i !== currentTrackIndex);
      }
      const randomIdx = unplayed[Math.floor(Math.random() * unplayed.length)];
      playedInCycleRef.current.add(randomIdx);
      setPendingNotice(null);
      setCurrentTrackIndex(randomIdx);
    } else {
      const pos = availableIndices.indexOf(currentTrackIndex);
      const nextAvailableIdx =
        pos === -1 || pos === availableIndices.length - 1
          ? availableIndices[0]
          : availableIndices[pos + 1];
      playedInCycleRef.current.add(nextAvailableIdx);
      setPendingNotice(null);
      setCurrentTrackIndex(nextAvailableIdx);
    }
    setCurrentTime(0);
    isPlayingRef.current = true;
    onPlayingChange(true);
  };

  const handleTrackEnded = () => {
    if (repeatMode === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }

    if (repeatMode === 'off') {
      const pos = availableIndices.indexOf(currentTrackIndex);
      if (pos === availableIndices.length - 1) {
        onPlayingChange(false);
        return;
      }
    }

    handleNextTrack();
  };

  const handleCycleRepeatMode = () => {
    setRepeatMode((prev) => {
      if (prev === 'all') return 'one';
      if (prev === 'one') return 'off';
      return 'all';
    });
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const renderTrackCover = (track: JukeboxMusicTrack, sizeClass: string) => {
    const hasFailed = failedCovers[track.id] || !track.available;

    if (!hasFailed && track.coverUrl) {
      return (
        <img
          src={track.coverUrl}
          alt={`Portada de ${track.title}`}
          referrerPolicy="no-referrer"
          onError={() =>
            setFailedCovers((prev) => ({
              ...prev,
              [track.id]: true
            }))
          }
          className={`${sizeClass} object-cover rounded-xl border-2 border-[#C5A46D] shadow-md shrink-0`}
        />
      );
    }

    return (
      <div
        className={`${sizeClass} rounded-xl border-2 border-[#C5A46D] bg-gradient-to-br from-[#51392D] via-[#2b1c14] to-[#172538] flex flex-col items-center justify-center text-[#FFD89A] shadow-md shrink-0 p-1.5 text-center`}
      >
        <Disc3 className="w-6 h-6 text-[#FFD89A] mb-0.5" />
        <span className="text-[9px] font-serif-editorial italic leading-tight line-clamp-2">
          {track.region}
        </span>
      </div>
    );
  };

  return (
    <>
      {/* Single Global Native HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack?.available ? currentTrack.audioUrl : undefined}
        preload="auto"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration || 0);
          }
        }}
        onEnded={handleTrackEnded}
        onError={() => {
          consecutiveErrorsRef.current += 1;
          if (isPlayingRef.current && consecutiveErrorsRef.current < availableIndices.length) {
            handleNextTrack();
          } else {
            onPlayingChange(false);
          }
        }}
      />

      {/* FULL INDEPENDENT SECTION: "Jukebox Navideño" (Rendered when activeView === 'jukebox_section') */}
      {showFullSection && (
        <section
          aria-label={
            isArgentina
              ? 'Jukebox Navideño · Melodías de una Navidad bajo el cielo del sur'
              : 'Jukebox Navideño · Melodías de la aldea europea de invierno'
          }
          className="rounded-2xl border-2 sm:border-4 border-[#C5A46D] bg-gradient-to-b from-[#2c1b12] via-[#1f130d] to-[#130c08] text-[#F2E6CE] shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          {/* Top Antique Wooden Radio / Combinado Header */}
          <div className="px-5 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-[#43291b] via-[#5c3926] to-[#342015] border-b-2 border-[#C5A46D] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FFD89A] font-sans-ui">
                <Radio className="w-4 h-4 shrink-0" />
                <span>
                  {isArgentina
                    ? 'Combinado Argentino de Madera y Bronce · Colección en Español'
                    : 'Fonógrafo Victoriano de Madera y Bronce · Colección Europea'}
                </span>
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F2E6CE]">
                Jukebox Navideño
              </h2>
              <p className="font-serif-editorial italic text-lg sm:text-xl text-[#FFD89A]">
                {isArgentina
                  ? 'Melodías de una Navidad bajo el cielo del sur.'
                  : 'Melodías de una Navidad de invierno en la aldea europea.'}
              </p>
            </div>

            {/* Speaker Grille & Master Brass Switch */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="hidden sm:flex flex-col gap-1 px-3 py-2 rounded-lg bg-[#180f0a] border border-[#C5A46D]/40">
                <span className="text-[10px] uppercase tracking-widest text-[#C5A46D]">
                  Estado del combinado
                </span>
                <span className="text-xs font-serif-editorial italic text-[#FFD89A]">
                  {isPlaying && awaitingGesture
                    ? 'Listo · Tocá la pantalla para iniciar el audio'
                    : isPlaying
                    ? `${isShuffle ? 'Girando en aleatorio' : 'Girando'}: ${currentTrack.title}`
                    : 'En pausa · Tocá para reanudar'}
                </span>
              </div>

              <button
                type="button"
                data-jukebox-power-toggle="true"
                onClick={handleTogglePlay}
                className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 font-serif-editorial font-bold text-base transition-all cursor-pointer ${
                  isPlaying
                    ? 'bg-[#FFD89A] text-[#1f130d] border-white shadow-[0_0_25px_rgba(255,216,154,0.5)]'
                    : 'bg-[#2c1b12] text-[#FFD89A] border-[#C5A46D] hover:bg-[#3f281b]'
                }`}
              >
                <Power className="w-4 h-4" />
                <span>{isPlaying ? 'Pausar combinado' : 'Encender música'}</span>
              </button>
            </div>
          </div>

          {/* Main Wooden Radio Console Body: Left Turntable & Active Track / Right 15-Track Collection */}
          <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left Turntable & Warm Illuminated Dial Panel (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl border-2 border-[#C5A46D]/80 bg-gradient-to-b from-[#23150e] to-[#160d09] p-5 sm:p-6 space-y-5 shadow-[inset_0_2px_20px_rgba(0,0,0,0.85)]">
              {/* Spinning Vinyl Disc + Cover Art Display */}
              <div className="relative flex flex-col items-center justify-center py-3">
                <div className="relative flex items-center justify-center">
                  {/* Vinyl Record */}
                  <div
                    className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-[#C5A46D] bg-[radial-gradient(circle,#3b2518_0%,#140c08_38%,#0a0604_68%,#261810_100%)] shadow-[0_0_35px_rgba(255,216,154,0.22)] flex items-center justify-center ${
                      isPlaying ? 'animate-spin' : ''
                    }`}
                    style={{ animationDuration: '8s' }}
                  >
                    {/* Vinyl Grooves Ring */}
                    <div className="w-36 h-36 sm:w-42 sm:h-42 rounded-full border border-[#C5A46D]/25 flex items-center justify-center">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#FFD89A] shadow-inner">
                        {renderTrackCover(currentTrack, 'w-full h-full')}
                      </div>
                    </div>
                  </div>

                  {/* Tonearm Brass Indicator */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:block absolute -right-4 top-3 w-3 h-24 rounded-full bg-gradient-to-b from-[#FFD89A] to-[#8c6c3c] border border-[#2c1b12] origin-top transition-transform duration-500 ${
                      isPlaying ? 'rotate-12' : '-rotate-12'
                    }`}
                  />
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#382216] border border-[#C5A46D]/60 text-[11px] text-[#FFD89A] font-sans-ui">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    {currentTrack.musicalStyle} · {currentTrack.region}
                  </span>
                </span>
              </div>

              {/* Active Track Details */}
              <div className="space-y-2 text-center border-t border-b border-[#C5A46D]/30 py-4">
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#FFD89A] leading-tight">
                  {currentTrack.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F2E6CE]/90 font-serif-book italic leading-relaxed">
                  {currentTrack.description}
                </p>
                <p className="text-xs text-[#C5A46D] font-sans-ui pt-1">
                  Instrumentación: {currentTrack.instruments}
                </p>
              </div>

              {/* Progress Bar & Duration */}
              <div className="space-y-1.5">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={handleSeek}
                  aria-label="Barra de progreso de la pista"
                  className="w-full h-2 rounded-lg accent-[#FFD89A] bg-[#3b2416] cursor-pointer"
                />
                <div className="flex items-center justify-between text-xs text-[#C5A46D] tabular-nums font-sans-ui">
                  <span>{formatSeconds(currentTime)}</span>
                  <span>{formatSeconds(duration)}</span>
                </div>
              </div>

              {/* Brass Transport Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsShuffle(!isShuffle)}
                    title="Reproducción aleatoria"
                    aria-pressed={isShuffle}
                    className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                      isShuffle
                        ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                        : 'bg-[#2c1b12] border-[#C5A46D]/40 text-[#F2E6CE]/75 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    title="Pista anterior"
                    className="p-2.5 rounded-xl bg-[#2c1b12] border border-[#C5A46D]/50 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    data-jukebox-power-toggle="true"
                    onClick={handleTogglePlay}
                    title={isPlaying ? 'Pausar' : 'Reproducir'}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#1f130d] font-serif-editorial font-bold text-base inline-flex items-center gap-2 shadow-[0_0_20px_rgba(255,216,154,0.4)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Reproducir</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextTrack}
                    title="Pista siguiente"
                    className="p-2.5 rounded-xl bg-[#2c1b12] border border-[#C5A46D]/50 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCycleRepeatMode}
                    title={
                      repeatMode === 'one'
                        ? 'Repetición de una pista activa'
                        : repeatMode === 'all'
                        ? 'Repetición de la colección activa'
                        : 'Sin repetición'
                    }
                    className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                      repeatMode !== 'off'
                        ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                        : 'bg-[#2c1b12] border-[#C5A46D]/40 text-[#F2E6CE]/75 hover:text-[#FFD89A]'
                    }`}
                  >
                    {repeatMode === 'one' ? (
                      <Repeat1 className="w-4 h-4" />
                    ) : (
                      <Repeat className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Volume & Mute Control */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                    className="p-2 rounded-lg bg-[#2c1b12] border border-[#C5A46D]/40 text-[#FFD89A] hover:border-[#FFD89A] cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      setIsMuted(false);
                    }}
                    aria-label="Control de volumen"
                    className="w-24 h-2 accent-[#C5A46D] bg-[#3b2416] rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="text-[11px] text-[#C5A46D] text-center font-sans-ui">
                Modo de repetición:{' '}
                <strong className="text-[#FFD89A]">
                  {repeatMode === 'one'
                    ? 'Repetir pista actual'
                    : repeatMode === 'all'
                    ? 'Repetir toda la colección'
                    : 'Una sola pasada'}
                </strong>
                {isShuffle ? ' · Orden aleatorio activo' : ''}
              </div>
            </div>

            {/* Right Column: Complete 15-Composition Argentine Tracklist (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#C5A46D]/35 pb-3">
                <div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-[#FFD89A]">
                    {isArgentina
                      ? `Colección Instrumental Argentina (${tracks.length} composiciones)`
                      : `Colección Instrumental Europea (${tracks.length} composiciones)`}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F2E6CE]/80 font-sans-ui">
                    {isArgentina
                      ? 'Composiciones instrumentales en español con guitarras criollas, quena, charango, bandoneón y paisajes del sur para Rincón Zen.'
                      : 'Composiciones instrumentales clásicas de invierno, caja de música y villancicos de cámara para la aldea europea.'}
                  </p>
                </div>
                <span className="text-xs font-sans-ui text-[#FFD89A] bg-[#382216] border border-[#C5A46D]/50 px-3 py-1 rounded-lg shrink-0 self-start sm:self-auto">
                  {availableIndices.length} pistas listas
                </span>
              </div>

              {pendingNotice && (
                <div
                  role="status"
                  className="rounded-xl border border-[#FFD89A] bg-[#382216] px-4 py-3 text-xs sm:text-sm text-[#FFD89A] flex items-center justify-between gap-3 font-sans-ui"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{pendingNotice}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingNotice(null)}
                    className="text-xs underline shrink-0 cursor-pointer"
                  >
                    Entendido
                  </button>
                </div>
              )}

              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {tracks.map((track, idx) => {
                  const isSelected = idx === currentTrackIndex;
                  const isTrackAvailable = track.available;

                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#5c3522] via-[#3e2417] to-[#26372E] border-2 border-[#FFD89A] text-[#F2E6CE] shadow-md'
                          : isTrackAvailable
                          ? 'bg-[#1b100b]/90 border-[#C5A46D]/35 text-[#F2E6CE]/90 hover:border-[#FFD89A]'
                          : 'bg-[#140c08]/75 border-[#C5A46D]/20 text-[#F2E6CE]/60 hover:border-[#C5A46D]/45'
                      }`}
                    >
                      {/* Individual Composition Cover */}
                      {renderTrackCover(track, 'w-14 h-14')}

                      {/* Track Metadata */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-sans-ui uppercase tracking-wider font-semibold text-[#FFD89A]">
                            Pista {idx + 1} · {track.musicalStyle}
                          </span>
                          <span className="text-xs text-[#C5A46D]">·</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#C5A46D]">
                            <MapPin className="w-3 h-3" />
                            <span>{track.region}</span>
                          </span>
                        </div>

                        <h4 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#F2E6CE] leading-tight truncate">
                          {track.title}
                        </h4>

                        <p className="text-xs text-[#F2E6CE]/75 line-clamp-1">
                          {track.description}
                        </p>

                        <p className="text-[11px] text-[#C5A46D] truncate">
                          Instrumentos: {track.instruments}
                        </p>
                      </div>

                      {/* Playback or Coming Soon Status Badge */}
                      <div className="shrink-0">
                        {!isTrackAvailable ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2c1b12] border border-[#C5A46D]/40 text-[11px] font-sans-ui text-[#C5A46D]">
                            <Clock className="w-3 h-3" />
                            <span>Próxima incorporación</span>
                          </span>
                        ) : isSelected && isPlaying ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FFD89A] text-[#1f130d] font-sans-ui font-semibold text-xs">
                            <Disc3 className="w-3.5 h-3.5 animate-spin" />
                            <span>Sonando</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2c1b12] border border-[#C5A46D]/50 text-xs text-[#FFD89A]">
                            <Play className="w-3 h-3 fill-current" />
                            <span>Escuchar</span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PERSISTENT FLOATING COMPACT / EXPANDABLE WOODEN RADIO PLAYER (Bottom Right) */}
      <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] sm:max-w-md w-full pointer-events-none flex flex-col items-end">
        {/* Expanded Floating Wooden Radio Drawer */}
        {isExpanded && (
          <div className="pointer-events-auto w-full mb-2.5 rounded-2xl border-2 border-[#C5A46D] bg-gradient-to-b from-[#2c1b12] via-[#1e120c] to-[#120a06] text-[#F2E6CE] shadow-[0_24px_70px_rgba(0,0,0,0.94)] overflow-hidden">
            {/* Top Aged Bronze & Dark Wood Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#4b2d1e] via-[#5c3926] to-[#2e1c12] border-b border-[#C5A46D] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-full border-2 border-[#FFD89A] bg-[#180f0a] flex items-center justify-center text-[#FFD89A] shrink-0 ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '6s' }}
                >
                  <Disc3 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#FFD89A]">
                    {isArgentina
                      ? 'Jukebox Navideño · Edición Argentina'
                      : 'Jukebox Navideño · Edición Europea'}
                  </span>
                  <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[#F2E6CE] truncate">
                    {isArgentina
                      ? 'Melodías de una Navidad bajo el cielo del sur'
                      : 'Melodías de la aldea europea de invierno'}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {onOpenFullSection && (
                  <button
                    type="button"
                    onClick={() => {
                      onExpandedChange(false);
                      onOpenFullSection();
                    }}
                    title="Abrir sección completa del Jukebox Navideño"
                    className="px-2 py-1 rounded-lg border border-[#C5A46D]/60 bg-[#23150e] text-[11px] text-[#FFD89A] hover:bg-[#C5A46D] hover:text-[#1f130d] transition-colors cursor-pointer"
                  >
                    Ver sala
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onExpandedChange(false)}
                  title="Ver reproductor compacto"
                  aria-label="Ver reproductor compacto"
                  className="p-1.5 rounded-lg border border-[#C5A46D]/40 text-[#F2E6CE] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onExpandedChange(false);
                    setIsUltraMinimized(true);
                  }}
                  title="Minimizar al máximo"
                  aria-label="Minimizar Jukebox al máximo"
                  className="p-1.5 rounded-lg border border-[#C5A46D]/40 text-[#FFD89A] hover:bg-[#FFD89A] hover:text-[#172538] transition-colors cursor-pointer"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Track Display & Progress Controls */}
            <div className="p-4 space-y-3 border-b border-[#C5A46D]/25 bg-[#180f0a]/95">
              <div className="flex items-center gap-3">
                {renderTrackCover(currentTrack, 'w-14 h-14')}
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] block truncate">
                    {currentTrack?.musicalStyle} · {currentTrack?.region}
                  </span>
                  <h4 className="font-serif-editorial text-lg font-bold text-[#FFD89A] truncate">
                    {currentTrack?.title}
                  </h4>
                  <p className="text-xs text-[#F2E6CE]/75 line-clamp-1">
                    {currentTrack?.instruments}
                  </p>
                </div>
              </div>

              {/* Timeline Scrubber */}
              <div className="space-y-1">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={handleSeek}
                  aria-label="Progreso de la pista"
                  className="w-full h-1.5 rounded-lg accent-[#FFD89A] bg-[#3b2416] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-[#C5A46D] tabular-nums">
                  <span>{formatSeconds(currentTime)}</span>
                  <span>{formatSeconds(duration)}</span>
                </div>
              </div>

              {/* Transport Controls & Volume */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsShuffle(!isShuffle)}
                    title="Reproducción aleatoria"
                    className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                      isShuffle
                        ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                        : 'bg-[#2c1b12] border-[#C5A46D]/30 text-[#F2E6CE]/70 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    title="Pista anterior"
                    className="p-2 rounded-lg bg-[#2c1b12] border border-[#C5A46D]/40 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    data-jukebox-power-toggle="true"
                    onClick={handleTogglePlay}
                    title={isPlaying ? 'Pausar música' : 'Reproducir música'}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#1f130d] font-serif-editorial font-bold text-sm inline-flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,216,154,0.35)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Sonar</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextTrack}
                    title="Siguiente pista"
                    className="p-2 rounded-lg bg-[#2c1b12] border border-[#C5A46D]/40 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCycleRepeatMode}
                    title={
                      repeatMode === 'one'
                        ? 'Repetición de una pista'
                        : repeatMode === 'all'
                        ? 'Repetición de la colección'
                        : 'Sin repetición'
                    }
                    className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                      repeatMode !== 'off'
                        ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                        : 'bg-[#2c1b12] border-[#C5A46D]/30 text-[#F2E6CE]/70 hover:text-[#FFD89A]'
                    }`}
                  >
                    {repeatMode === 'one' ? (
                      <Repeat1 className="w-3.5 h-3.5" />
                    ) : (
                      <Repeat className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Volume Control */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    aria-label={isMuted ? 'Activar volumen' : 'Silenciar'}
                    className="p-1.5 text-[#FFD89A] hover:text-white cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      setIsMuted(false);
                    }}
                    aria-label="Volumen"
                    className="w-16 h-1.5 accent-[#C5A46D] bg-[#3b2416] rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Jukebox Playlist Drawer */}
            <div className="p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-widest text-[#FFD89A] font-semibold">
                  {isArgentina
                    ? `Colección Navideña Argentina (${tracks.length} temas)`
                    : `Colección Navideña Europea (${tracks.length} temas)`}
                </span>
              </div>

              {pendingNotice && (
                <div className="rounded-lg border border-[#FFD89A]/60 bg-[#382216] px-3 py-2 text-[11px] text-[#FFD89A]">
                  {pendingNotice}
                </div>
              )}

              <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                {tracks.map((track, idx) => {
                  const isSelected = idx === currentTrackIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(idx)}
                      className={`w-full text-left px-3 py-2 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#5c3522] to-[#26372E] border-[#FFD89A] text-[#FFD89A] shadow-sm'
                          : track.available
                          ? 'bg-[#180f0a]/80 border-[#C5A46D]/25 text-[#F2E6CE]/90 hover:border-[#C5A46D]'
                          : 'bg-[#120a06]/60 border-[#C5A46D]/15 text-[#F2E6CE]/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-serif-editorial font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#FFD89A] text-[#1f130d]'
                              : 'bg-[#2c1b12] text-[#C5A46D] border border-[#C5A46D]/40'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="font-serif-editorial font-semibold text-sm truncate leading-tight">
                            {track.title}
                          </p>
                          <p className="text-[11px] text-[#F2E6CE]/65 truncate">
                            {track.musicalStyle} · {track.region}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!track.available ? (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#2c1b12] text-[#C5A46D] border border-[#C5A46D]/30">
                            Próxima
                          </span>
                        ) : isSelected && isPlaying ? (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFD89A]/20 text-[#FFD89A] border border-[#FFD89A]/50">
                            Sonando
                          </span>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Ultra-Minimized Floating Vinyl Disc vs. Compact Wooden Radio Bar */}
        {!isExpanded && isUltraMinimized ? (
          <button
            type="button"
            onClick={() => {
              setIsUltraMinimized(false);
              onExpandedChange(true);
            }}
            title={
              isPlaying
                ? `Jukebox Navideño: ${currentTrack?.title} (Clic para abrir)`
                : 'Abrir Jukebox Navideño'
            }
            aria-label={
              isPlaying
                ? `Jukebox Navideño sonando: ${currentTrack?.title}. Abrir reproductor`
                : 'Abrir Jukebox Navideño'
            }
            className={`pointer-events-auto relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer shadow-[0_10px_28px_rgba(0,0,0,0.85)] ${
              isPlaying
                ? 'bg-gradient-to-br from-[#5c3926] via-[#3b2416] to-[#1e120c] border-[#FFD89A] text-[#FFD89A] candle-glow'
                : 'bg-[#2c1b12]/95 border-[#C5A46D]/80 text-[#C5A46D] hover:border-[#FFD89A] hover:text-[#FFD89A]'
            }`}
          >
            <Disc3
              className={`w-6 h-6 ${isPlaying ? 'animate-spin' : ''}`}
              style={isPlaying ? { animationDuration: '5s' } : undefined}
            />
            {isPlaying && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#FFD89A] border-2 border-[#1f130d]"
              />
            )}
          </button>
        ) : !isExpanded ? (
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border-2 border-[#C5A46D] bg-gradient-to-r from-[#2c1b12]/95 via-[#22150e]/95 to-[#180f0a]/95 backdrop-blur-md px-3 py-2 shadow-[0_12px_35px_rgba(0,0,0,0.88)]">
            {/* Play / Pause Quick Toggle */}
            <button
              type="button"
              data-jukebox-power-toggle="true"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                isPlaying
                  ? 'bg-[#FFD89A] text-[#1f130d] shadow-[0_0_16px_rgba(255,216,154,0.6)]'
                  : 'bg-[#3b2416] text-[#FFD89A] border border-[#C5A46D]/60 hover:bg-[#C5A46D] hover:text-[#1f130d]'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>

            {/* Track Info & Open Jukebox Drawer Trigger */}
            <button
              type="button"
              onClick={() => onExpandedChange(!isExpanded)}
              className="text-left min-w-0 max-w-[165px] sm:max-w-[215px] pr-1 cursor-pointer group"
            >
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#FFD89A]">
                <Music className="w-3 h-3 shrink-0" />
                <span>
                  {isPlaying && awaitingGesture
                    ? 'Jukebox listo · Tocá'
                    : isPlaying
                    ? isShuffle
                      ? 'Jukebox · Aleatorio'
                      : 'Jukebox Navideño'
                    : 'Radio en pausa'}
                </span>
              </span>
              <p className="font-serif-editorial text-sm font-bold text-[#F2E6CE] group-hover:text-[#FFD89A] truncate">
                {currentTrack?.title}
              </p>
            </button>

            {/* Next Track Quick Button */}
            <button
              type="button"
              onClick={handleNextTrack}
              title="Siguiente composición"
              className="p-1.5 rounded-lg text-[#C5A46D] hover:text-[#FFD89A] hover:bg-[#180f0a] transition-colors cursor-pointer shrink-0"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Expand Drawer Button */}
            <button
              type="button"
              onClick={() => onExpandedChange(!isExpanded)}
              title="Abrir Jukebox Navideño"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#4b2d1e] border border-[#C5A46D]/60 text-xs font-medium text-[#FFD89A] hover:bg-[#5c3926] transition-colors cursor-pointer shrink-0"
            >
              <span>Radio</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </button>

            {/* Ultra-Minimize to Floating Vinyl Icon Button */}
            <button
              type="button"
              onClick={() => {
                onExpandedChange(false);
                setIsUltraMinimized(true);
              }}
              title="Minimizar al máximo"
              aria-label="Minimizar reproductor al máximo"
              className="p-1.5 rounded-lg text-[#C5A46D] hover:text-[#FFD89A] hover:bg-[#180f0a] transition-colors cursor-pointer shrink-0"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
};
