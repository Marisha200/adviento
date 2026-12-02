import React, { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookmarkCheck,
  Archive,
  BookOpen,
  Globe,
  Sparkles,
  ScrollText
} from 'lucide-react';
import { AdventDayEntry } from '../data/adventContent';
import { TreasureIllustrationSvg } from './TreasureIllustrationSvg';
import { VictorianInteractiveModules } from './experiences/VictorianInteractiveModules';
import { ChristmasRecipeCard } from './ChristmasRecipeCard';
import { soundEngine } from '../utils/soundEngine';

interface StoryBookModalProps {
  entry: AdventDayEntry;
  isCollected: boolean;
  onSaveTreasure: (day: number) => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

const LAYOUT_THEMES: Record<
  AdventDayEntry['pageLayout'],
  {
    headerBg: string;
    borderAccent: string;
    badgeText: string;
  }
> = {
  illuminated_chronicle: {
    headerBg: 'from-[#702F3B] via-[#54222c] to-[#172538]',
    borderAccent: 'border-[#702F3B]',
    badgeText: 'Crónica Iluminada'
  },
  antiquarian_folio: {
    headerBg: 'from-[#51392D] via-[#3a281f] to-[#172538]',
    borderAccent: 'border-[#51392D]',
    badgeText: 'Folio del Anticuario'
  },
  botanical_herbarium: {
    headerBg: 'from-[#26372E] via-[#1c2922] to-[#172538]',
    borderAccent: 'border-[#26372E]',
    badgeText: 'Pliego del Herbario'
  },
  cartographer_ledger: {
    headerBg: 'from-[#172538] via-[#1f314a] to-[#101926]',
    borderAccent: 'border-[#172538]',
    badgeText: 'Cuaderno de Bitácora y Estrellas'
  }
};

export const StoryBookModal: React.FC<StoryBookModalProps> = ({
  entry,
  isCollected,
  onSaveTreasure,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  onClose
}) => {
  const [imageError, setImageError] = useState(false);
  const layoutTheme = LAYOUT_THEMES[entry.pageLayout];

  useEffect(() => {
    setImageError(false);
  }, [entry.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCollectClick = () => {
    onSaveTreasure(entry.day);
    soundEngine.playDoorOpenSound();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="storybook-page-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5 bg-[#0b121c]/88 backdrop-blur-md overflow-y-auto"
    >
      {/* Antique Illustrated Book Open Spread Container (Full-Viewport Sheet on Mobile) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-4xl my-auto rounded-none sm:rounded-2xl border-0 sm:border-4 border-[#C5A46D] bg-[#F2E6CE] text-[#2c1e16] shadow-[0_25px_90px_rgba(0,0,0,0.9)] overflow-hidden h-[100dvh] sm:h-auto sm:max-h-[92vh] flex flex-col"
      >
        {/* Top Victorian Book Chapter Header */}
        <div
          className={`flex items-center justify-between gap-3 px-4 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r ${layoutTheme.headerBg} text-[#F2E6CE] border-b-2 border-[#C5A46D] shrink-0`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#FFD89A] tracking-wider sm:tracking-widest font-sans-ui">
              <span>
                Día {entry.day} de 25 ·{' '}
                {entry.day === 24
                  ? 'Nochebuena'
                  : entry.day === 25
                  ? 'Día de Navidad'
                  : `${entry.day} de diciembre`}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{entry.villageLocation.buildingName}</span>
            </div>
            <h2
              id="storybook-page-title"
              className="font-serif-editorial text-xl sm:text-3xl font-bold text-[#F2E6CE] leading-tight mt-0.5"
            >
              {entry.storyTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar libro y volver a la aldea"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#C5A46D]/60 text-[#F2E6CE] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Parchment Book Interior */}
        <div className="parchment-page px-3.5 py-4 sm:p-8 overflow-y-auto space-y-5 sm:space-y-7 flex-1">
          {/* Top Section: Mr. Winterbourne Narrative Introduction & Daily Treasure Plate */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Narrator Mr. Winterbourne Box (7 cols) */}
            <div className="lg:col-span-7 rounded-xl border-2 border-[#C5A46D] bg-[#FAF4E4] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center sm:items-start shadow-sm">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#702F3B] shrink-0 shadow-md bg-[#26372E]">
                <img
                  src="/src/assets/images/narrator_mr_winterbourne_portrait_1796141558258.jpg"
                  alt="Retrato del señor Arthur Winterbourne, librero de la aldea"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#702F3B]">
                    El señor Winterbourne
                  </span>
                  <span className="text-xs text-[#51392D]">· Librero y cronista de la aldea</span>
                </div>
                <p className="font-serif-editorial italic text-lg sm:text-xl text-[#2c1e16] leading-relaxed">
                  {entry.winterbourneIntro}
                </p>
              </div>
            </div>

            {/* Daily Treasure Illustration & Collection Seal Card (5 cols) */}
            <div className="lg:col-span-5 rounded-xl border-2 border-[#702F3B] bg-gradient-to-b from-[#172538] to-[#101926] text-[#F2E6CE] p-5 flex flex-col items-center justify-between text-center shadow-md">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#FFD89A]">
                Tesoro del Día {entry.day}
              </span>

              <div className="my-3 w-20 h-20 rounded-full bg-[#26372E]/50 border border-[#C5A46D] flex items-center justify-center candle-glow">
                <TreasureIllustrationSvg day={entry.day} className="w-16 h-16" />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif-editorial text-2xl font-bold text-[#FFD89A]">
                  {entry.treasureName}
                </h3>
                <p className="text-xs text-[#F2E6CE]/80 leading-snug px-2">
                  {entry.treasureSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCollectClick}
                className={`mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-serif-editorial font-bold text-base transition-all cursor-pointer ${
                  isCollected
                    ? 'bg-[#26372E] text-[#FFD89A] border border-[#FFD89A]'
                    : 'bg-[#C5A46D] text-[#172538] hover:bg-[#FFD89A]'
                }`}
              >
                {isCollected ? (
                  <>
                    <BookmarkCheck className="w-4 h-4" />
                    <span>Tesoro guardado en el Armario de Navidad</span>
                  </>
                ) : (
                  <>
                    <Archive className="w-4 h-4" />
                    <span>Guardar tesoro en la colección</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Optional High-Fidelity Book Plate Illustration (e.g. Greccio Nativity or Victorian Tree) */}
          {entry.illustrationUrl && !imageError && (
            <figure className="rounded-xl overflow-hidden border-2 border-[#C5A46D] bg-[#172538] shadow-lg">
              <img
                src={entry.illustrationUrl}
                alt={entry.storyTitle}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full max-h-[380px] object-cover"
              />
              <figcaption className="px-4 py-2 bg-[#172538] text-[#FFD89A] text-xs font-serif-editorial italic text-center border-t border-[#C5A46D]/40">
                Lámina grabada del archivo de la aldea · {entry.storyTitle} ({entry.treasureName})
              </figcaption>
            </figure>
          )}

          {/* Main Story Narrative (250 to 450 words, formatted depending on editorial pageLayout) */}
          <article className="rounded-xl border border-[#C5A46D] bg-[#FAF5E8] p-4 sm:p-8 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/60 pb-2.5">
              <span className="text-xs uppercase tracking-widest font-bold text-[#702F3B] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Historia principal</span>
              </span>
              <span className="text-xs font-serif-editorial italic text-[#51392D]">
                Folio {entry.day} · {entry.villageLocation.buildingName}
              </span>
            </div>

            <div
              className={`space-y-4 text-[#2c1e16] font-serif-book text-[16px] sm:text-[17px] leading-[1.82] ${
                entry.pageLayout === 'antiquarian_folio'
                  ? 'md:columns-2 md:gap-8'
                  : 'max-w-3xl mx-auto'
              }`}
            >
              {entry.mainStory.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:text-[#702F3B] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>

          {/* Two-Column Symbol Meaning & Historical Curiosity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border-2 border-[#26372E] bg-[#26372E] text-[#F2E6CE] p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FFD89A]">
                <Sparkles className="w-4 h-4" />
                <span>El significado del símbolo · {entry.treasureName}</span>
              </div>
              <p className="text-sm sm:text-base text-[#F2E6CE]/95 leading-relaxed font-serif-book">
                {entry.symbolMeaning}
              </p>
            </div>

            <div className="rounded-xl border-2 border-[#702F3B] bg-[#702F3B] text-[#F2E6CE] p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FFD89A]">
                <ScrollText className="w-4 h-4" />
                <span>Curiosidad histórica verificada</span>
              </div>
              <p className="text-sm sm:text-base text-[#F2E6CE]/95 leading-relaxed font-serif-book">
                {entry.historicalCuriosity}
              </p>
            </div>
          </div>

          {/* Contemplative Invitation & Interactive Module Section */}
          <div className="space-y-3">
            {entry.interactiveType !== 'contemplative_seal' && (
              <div className="rounded-xl border border-[#C5A46D] bg-[#EFE2C6] px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#51392D]">
                <ScrollText className="w-4 h-4 text-[#702F3B] shrink-0" />
                <span>
                  <strong className="text-[#702F3B] uppercase tracking-wider text-xs mr-1.5">
                    Invitación interactiva:
                  </strong>
                  {entry.contemplativeInvitation}
                </span>
              </div>
            )}

            {/* Special Interactive Experience Module */}
            <VictorianInteractiveModules entry={entry} />
          </div>

          {/* Daily Christmas Sweet & Simple Recipe Card (All 25 Doors) */}
          <ChristmasRecipeCard day={entry.day} storyTitle={entry.storyTitle} />

          {/* Section: "Navidad alrededor del mundo" (when present) */}
          {entry.worldChristmas && entry.worldChristmas.length > 0 && (
            <div className="rounded-xl border-2 border-[#51392D] bg-[#EFE2C6] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#51392D]/30 pb-2.5 text-xs uppercase tracking-widest font-bold text-[#702F3B]">
                <Globe className="w-4 h-4" />
                <span>Navidad alrededor del mundo · Tradiciones comparadas</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {entry.worldChristmas.map((capsule, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#26372E]">
                        {capsule.region}
                      </span>
                      <span className="text-[#702F3B]">·</span>
                      <h4 className="font-serif-editorial text-xl font-bold text-[#702F3B]">
                        {capsule.traditionTitle}
                      </h4>
                    </div>
                    <p className="text-sm sm:text-base text-[#2c1e16] leading-relaxed">
                      {capsule.description}
                    </p>
                    <p className="text-xs italic text-[#51392D]">
                      Contexto histórico: {capsule.historicalContext}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Historical, Biblical & Institutional References */}
          <div className="rounded-xl border border-[#51392D]/40 bg-[#FAF5E8] p-5 space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-[#51392D] block">
              Referencias históricas, bíblicas y fuentes documentales
            </span>
            <div className="space-y-2 divide-y divide-[#C5A46D]/40">
              {entry.references.map((ref, idx) => (
                <div key={idx} className={idx > 0 ? 'pt-2' : ''}>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#702F3B]">
                    {ref.category}:{' '}
                  </span>
                  <span className="text-xs sm:text-sm text-[#2c1e16]/90">
                    {ref.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Book Page Navigation Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-8 py-3 bg-[#172538] text-[#F2E6CE] border-t-2 border-[#C5A46D] shrink-0 font-sans-ui">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            className="min-h-[44px] px-2 sm:px-3 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#F2E6CE] hover:text-[#FFD89A] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Anterior</span>
            <span className="hidden sm:inline">Página anterior</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-[#C5A46D] text-xs sm:text-sm font-medium text-[#FFD89A] hover:bg-[#C5A46D] hover:text-[#172538] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Volver</span>
            <span className="hidden sm:inline">Volver a la aldea</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className="min-h-[44px] px-2 sm:px-3 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#F2E6CE] hover:text-[#FFD89A] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Siguiente</span>
            <span className="hidden sm:inline">Página siguiente</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
