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
  Upload,
  Shuffle,
  Repeat,
  ChevronDown,
  ChevronUp,
  Trash2,
  Power
} from 'lucide-react';

export interface JukeboxTrack {
  id: string;
  title: string;
  originalTitle: string;
  mood: string;
  src: string;
  isCustomUpload?: boolean;
}

export const INITIAL_JUKEBOX_TRACKS: JukeboxTrack[] = [
  {
    id: 'track-1',
    title: 'Susurro a la Luz de las Velas',
    originalTitle: 'Candlelit Hush',
    mood: 'Arpa celta, flauta pastoral y guitarra acústica junto al hogar',
    src: '/assets/aistudio/Candlelit_Hush_4fd1982c.mp3'
  },
  {
    id: 'track-2',
    title: 'Estrella de Invierno junto al Fuego',
    originalTitle: 'Firelit Winter Star',
    mood: 'Cuerdas nocturnas, flauta dulce y destellos de cristal',
    src: '/assets/aistudio/Firelit_Winter_Star_eefff7ee.mp3'
  },
  {
    id: 'track-3',
    title: 'Villancico de la Caja de Música',
    originalTitle: 'The Music Box Carol',
    mood: 'Celesta victoriana, orquesta sinfónica y fantasía de relojería',
    src: '/assets/aistudio/The_Music_Box_Carol_6e29fa12.mp3'
  },
  {
    id: 'track-4',
    title: 'Villancico Ucraniano de las Campanas',
    originalTitle: 'Whispering Ukrainian Carol',
    mood: 'Piano contemplativo, cuerdas cálidas y coro invernal',
    src: '/assets/aistudio/Whispering_Ukrainian_Carol_3a65450c.mp3'
  },
  {
    id: 'track-5',
    title: 'Ecos del Villancico de Invierno',
    originalTitle: 'Whispers of a Ukrainian Carol',
    mood: 'Caja musical antigua, violonchelo y sinfonía de nieve',
    src: '/assets/aistudio/Whispers_of_a_Ukrainian_Carol_79478f68.mp3'
  },
  {
    id: 'track-6',
    title: 'Villancico del Bosque Nevado',
    originalTitle: 'Winter Forest Carol',
    mood: 'Flauta de madera, arpa y brisa entre los pinos perennes',
    src: '/assets/aistudio/Winter_Forest_Carol_741b2f1f.mp3'
  },
  {
    id: 'track-7',
    title: 'Un Silencioso Milagro de Navidad',
    originalTitle: 'A Quiet Christmas Wonder',
    mood: 'Campanillas de cristal, oboe pastoral y paz de Nochebuena',
    src: '/assets/aistudio/A_Quiet_Christmas_Wonder_6a65cc26.mp3'
  },
  {
    id: 'track-8',
    title: 'Villancico de las Velas Encendidas',
    originalTitle: 'Candlelit Carol',
    mood: 'Piano íntimo, celesta dorada y serenidad nocturna',
    src: '/assets/aistudio/Candlelit_Carol_d900ef69.mp3'
  }
];

interface VictorianMusicJukeboxProps {
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VictorianMusicJukebox: React.FC<VictorianMusicJukeboxProps> = ({
  isPlaying,
  onPlayingChange,
  isExpanded,
  onExpandedChange
}) => {
  const [tracks, setTracks] = useState<JukeboxTrack[]>(INITIAL_JUKEBOX_TRACKS);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatOne, setRepeatOne] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentTrack = tracks[currentTrackIndex] || tracks[0];

  // Sync play/pause state with HTMLAudioElement
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        onPlayingChange(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex, currentTrack?.src]);

  // Sync volume & mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTogglePlay = () => {
    onPlayingChange(!isPlaying);
  };

  const handleSelectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    onPlayingChange(true);
  };

  const handlePrevTrack = () => {
    if (currentTime > 4 && audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const prevIdx = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrackIndex(prevIdx);
    setCurrentTime(0);
    onPlayingChange(true);
  };

  const handleNextTrack = () => {
    if (isShuffle && tracks.length > 1) {
      let randomIdx = Math.floor(Math.random() * tracks.length);
      if (randomIdx === currentTrackIndex) {
        randomIdx = (currentTrackIndex + 1) % tracks.length;
      }
      setCurrentTrackIndex(randomIdx);
    } else {
      const nextIdx = (currentTrackIndex + 1) % tracks.length;
      setCurrentTrackIndex(nextIdx);
    }
    setCurrentTime(0);
    onPlayingChange(true);
  };

  const handleTrackEnded = () => {
    if (repeatOne && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }
    handleNextTrack();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleUploadFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const uploadedTracks: JukeboxTrack[] = Array.from(files).map((file, idx) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      const objectUrl = URL.createObjectURL(file);
      return {
        id: `custom-${Date.now()}-${idx}`,
        title: cleanName,
        originalTitle: 'Canción subida a la aldea',
        mood: `Archivo de audio personal (${(file.size / (1024 * 1024)).toFixed(1)} MB)`,
        src: objectUrl,
        isCustomUpload: true
      };
    });

    setTracks((prev) => {
      const updated = [...prev, ...uploadedTracks];
      setCurrentTrackIndex(prev.length); // Jump to first newly uploaded song
      return updated;
    });
    onPlayingChange(true);
    e.target.value = '';
  };

  const handleRemoveCustomTrack = (indexToRemove: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const target = tracks[indexToRemove];
    if (!target || !target.isCustomUpload) return;

    URL.revokeObjectURL(target.src);
    setTracks((prev) => prev.filter((_, i) => i !== indexToRemove));
    if (currentTrackIndex >= indexToRemove && currentTrackIndex > 0) {
      setCurrentTrackIndex((prev) => prev - 1);
    }
  };

  return (
    <>
      {/* Hidden Native HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack?.src}
        preload="metadata"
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
      />

      {/* Hidden File Input for Adding Custom Songs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleUploadFiles}
        className="hidden"
      />

      {/* Floating Victorian Gramophone & Jukebox Dock (Bottom Right) */}
      <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] sm:max-w-md w-full pointer-events-none flex flex-col items-end">
        {/* Expanded Jukebox Cabinet Drawer */}
        {isExpanded && (
          <div className="pointer-events-auto w-full mb-2.5 rounded-2xl border-2 border-[#C5A46D] bg-gradient-to-b from-[#172538] via-[#131e2e] to-[#0e1622] text-[#F2E6CE] shadow-[0_24px_70px_rgba(0,0,0,0.92)] overflow-hidden">
            {/* Top Jukebox Brass Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#702F3B] via-[#51392D] to-[#26372E] border-b border-[#C5A46D] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-full border border-[#FFD89A] bg-[#172538] flex items-center justify-center text-[#FFD89A] shrink-0 ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '6s' }}
                >
                  <Disc3 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#FFD89A]">
                    Gramófono Victoriano · Jukebox
                  </span>
                  <h3 className="font-serif-editorial text-base font-bold text-[#F2E6CE] truncate">
                    Caja de Música de la Aldea ({tracks.length} piezas)
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* Master Music On/Off Switch */}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    isPlaying
                      ? 'bg-[#FFD89A] text-[#172538] border-white font-semibold'
                      : 'bg-[#172538] text-[#F2E6CE]/80 border-[#C5A46D]/50 hover:text-[#FFD89A]'
                  }`}
                  title={isPlaying ? 'Apagar música' : 'Activar música'}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{isPlaying ? 'Activa' : 'Apagada'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onExpandedChange(false)}
                  aria-label="Minimizar Jukebox"
                  className="p-1.5 rounded-lg border border-[#C5A46D]/40 text-[#F2E6CE] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Track Display & Progress Controls */}
            <div className="p-4 space-y-3 border-b border-[#C5A46D]/25 bg-[#101824]/90">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-widest text-[#C5A46D]">
                    Cilindro N.º {currentTrackIndex + 1} de {tracks.length} · {currentTrack?.originalTitle}
                  </span>
                  <h4 className="font-serif-editorial text-xl font-bold text-[#FFD89A] truncate">
                    {currentTrack?.title}
                  </h4>
                  <p className="text-xs text-[#F2E6CE]/75 line-clamp-1">
                    {currentTrack?.mood}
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
                  aria-label="Progreso de la canción"
                  className="w-full h-1.5 rounded-lg accent-[#FFD89A] bg-[#26372E] cursor-pointer"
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
                        : 'bg-[#172538] border-[#C5A46D]/30 text-[#F2E6CE]/70 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    title="Canción anterior"
                    className="p-2 rounded-lg bg-[#172538] border border-[#C5A46D]/40 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    title={isPlaying ? 'Pausar música' : 'Reproducir música'}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] font-serif-editorial font-bold text-sm inline-flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,216,154,0.35)] hover:scale-105 transition-transform cursor-pointer"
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
                    title="Siguiente canción"
                    className="p-2 rounded-lg bg-[#172538] border border-[#C5A46D]/40 text-[#F2E6CE] hover:border-[#FFD89A] hover:text-[#FFD89A] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setRepeatOne(!repeatOne)}
                    title={repeatOne ? 'Repetir canción actual activo' : 'Continuar toda la lista'}
                    className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                      repeatOne
                        ? 'bg-[#702F3B] border-[#FFD89A] text-[#FFD89A]'
                        : 'bg-[#172538] border-[#C5A46D]/30 text-[#F2E6CE]/70 hover:text-[#FFD89A]'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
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
                    className="w-16 h-1.5 accent-[#C5A46D] bg-[#26372E] rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Jukebox Playlist & Upload Button */}
            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-widest text-[#FFD89A] font-semibold">
                  Repertorio de Villancicos (Seleccioná una pista)
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#26372E] border border-[#C5A46D] text-[#FFD89A] text-xs font-medium hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Subir canción</span>
                </button>
              </div>

              <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                {tracks.map((track, idx) => {
                  const isSelected = idx === currentTrackIndex;
                  return (
                    <div
                      key={track.id}
                      onClick={() => handleSelectTrack(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectTrack(idx);
                        }
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#702F3B] to-[#26372E] border-[#FFD89A] text-[#FFD89A] shadow-sm'
                          : 'bg-[#101824]/70 border-[#C5A46D]/25 text-[#F2E6CE]/85 hover:border-[#C5A46D]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-serif-editorial font-bold shrink-0 ${
                            isSelected
                              ? 'bg-[#FFD89A] text-[#172538]'
                              : 'bg-[#172538] text-[#C5A46D] border border-[#C5A46D]/40'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="font-serif-editorial font-semibold text-sm truncate leading-tight">
                            {track.title}
                          </p>
                          <p className="text-[11px] text-[#F2E6CE]/65 truncate">
                            {track.originalTitle} · {track.mood}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isSelected && isPlaying && (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFD89A]/20 text-[#FFD89A] border border-[#FFD89A]/50">
                            Sonando
                          </span>
                        )}
                        {track.isCustomUpload && (
                          <button
                            type="button"
                            onClick={(e) => handleRemoveCustomTrack(idx, e)}
                            title="Quitar canción subida"
                            className="p-1 rounded text-[#F2E6CE]/60 hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Compact Floating Jukebox Pill / Bar */}
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border-2 border-[#C5A46D] bg-[#172538]/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.85)]">
          {/* Play / Pause Quick Toggle */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Desactivar música' : 'Activar música'}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              isPlaying
                ? 'bg-[#FFD89A] text-[#172538] shadow-[0_0_16px_rgba(255,216,154,0.6)]'
                : 'bg-[#26372E] text-[#FFD89A] border border-[#C5A46D]/60 hover:bg-[#C5A46D] hover:text-[#172538]'
            }`}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Track Info & Open Jukebox Drawer Trigger */}
          <button
            type="button"
            onClick={() => onExpandedChange(!isExpanded)}
            className="text-left min-w-0 max-w-[190px] sm:max-w-[230px] pr-1 cursor-pointer group"
          >
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#FFD89A]">
              <Music className="w-3 h-3 shrink-0" />
              <span>{isPlaying ? 'Jukebox activo' : 'Jukebox musical (Apagado)'}</span>
            </span>
            <p className="font-serif-editorial text-sm font-bold text-[#F2E6CE] group-hover:text-[#FFD89A] truncate">
              {currentTrack?.title}
            </p>
          </button>

          {/* Next Track Quick Button */}
          <button
            type="button"
            onClick={handleNextTrack}
            title="Siguiente canción del Jukebox"
            className="p-1.5 rounded-lg text-[#C5A46D] hover:text-[#FFD89A] hover:bg-[#101824] transition-colors cursor-pointer shrink-0"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          {/* Expand / Collapse Drawer Button */}
          <button
            type="button"
            onClick={() => onExpandedChange(!isExpanded)}
            title={isExpanded ? 'Ocultar lista de canciones' : 'Abrir Jukebox y subir canciones'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#702F3B] border border-[#C5A46D]/60 text-xs font-medium text-[#FFD89A] hover:bg-[#8a3a49] transition-colors cursor-pointer shrink-0"
          >
            <span>Jukebox</span>
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </>
  );
};
