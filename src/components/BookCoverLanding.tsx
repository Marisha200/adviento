import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface BookCoverLandingProps {
  discoveredCount: number;
  onEnterVillage: () => void;
}

export const BookCoverLanding: React.FC<BookCoverLandingProps> = ({
  discoveredCount,
  onEnterVillage
}) => {
  const handleEnter = () => {
    soundEngine.playDoorOpenSound();
    onEnterVillage();
  };

  return (
    <div className="min-h-screen victorian-night-sky flex items-center justify-center p-3 sm:p-8 pb-20 sm:pb-8">
      {/* Antique Leather & Gold-Tooled Hardcover Book */}
      <div className="relative w-full max-w-4xl rounded-2xl victorian-book-cover border-2 sm:border-4 border-[#C5A46D] shadow-[0_28px_90px_rgba(0,0,0,0.85)] p-3 sm:p-8 overflow-hidden">
        {/* Book Spine Left Binding Effect */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-0 top-0 bottom-0 w-7 bg-gradient-to-r from-[#121b16] via-[#51392D]/60 to-transparent border-r border-[#C5A46D]/40"
        />

        {/* Inner Gold Filigree Frame */}
        <div className="relative rounded-xl border border-[#C5A46D]/70 sm:border-2 p-5 sm:p-12 flex flex-col items-center text-center space-y-5 sm:space-y-6 bg-[#172538]/40 backdrop-blur-[2px]">
          {/* Corner Victorian Ornaments */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-1 text-[#C5A46D] text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.22em] uppercase font-sans-ui">
            <span>✦ Rincón Zen – Spa para el alma</span>
            <span>Edición Especial: Espacios Liminales ✦</span>
          </div>

          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />

          {/* Main Book Title */}
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <h1
              style={{ textWrap: 'balance' }}
              className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F2E6CE] tracking-tight leading-[1.08] drop-shadow"
            >
              Veinticinco Ventanas a la Navidad
            </h1>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#FFD89A]">
              25 historias y tradiciones de Navidad
            </p>
          </div>

          {/* Framed Victorian Village Miniature Illustration */}
          <div className="relative w-full max-w-2xl aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border-2 border-[#C5A46D] shadow-[0_0_35px_rgba(255,216,154,0.22)]">
            <img
              src="/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg"
              alt="Aldea navideña victoriana iluminada bajo la nieve"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#172538]/90 via-transparent to-[#172538]/30" />
            <div className="absolute bottom-2.5 inset-x-3.5 sm:bottom-3 sm:inset-x-4 flex flex-wrap items-center justify-between gap-1 text-xs text-[#FFD89A] font-serif-editorial italic">
              <span>Aldea de Winterbourne · Diciembre de 2026</span>
              <span>{discoveredCount} de 25 puertas abiertas</span>
            </div>
          </div>

          {/* Required Introductory Narrative */}
          <div className="max-w-2xl space-y-3 text-[#F2E6CE]/95 font-serif-book text-[15px] sm:text-lg leading-[1.75] bg-[#172538]/75 border border-[#C5A46D]/35 rounded-xl p-4 sm:p-6 text-left sm:text-center">
            <p>
              “Existe una pequeña aldea que solamente despierta en diciembre.
            </p>
            <p>
              Sus calles conservan el aroma de las antiguas Navidades. Detrás de sus ventanas iluminadas descansan historias de viajeros, santos, estrellas, regalos y tradiciones que han atravesado los siglos.
            </p>
            <p>
              Desde el primer día de Adviento hasta la vigilia de Nochebuena y la mañana de Navidad, sus veinticinco puertas se abrirán para compartir con vos un pequeño fragmento de ese misterio.
            </p>
            <p className="font-serif-editorial italic text-xl text-[#FFD89A] pt-1">
              Abrí la primera puerta. La Navidad está por comenzar.”
            </p>
          </div>

          {/* Primary Action Button */}
          <div className="w-full sm:w-auto pt-1 sm:pt-2">
            <button
              type="button"
              onClick={handleEnter}
              className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] font-serif-editorial text-xl sm:text-2xl font-bold tracking-wide shadow-[0_0_30px_rgba(255,216,154,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-6 h-6 shrink-0" />
              <span>Entrar en la aldea</span>
              <Sparkles className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
