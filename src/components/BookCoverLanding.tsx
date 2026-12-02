import React from 'react';
import { BookOpen, Sparkles, Sun, Snowflake } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export type CalendarEdition = 'argentina' | 'europe';

interface BookCoverLandingProps {
  edition: CalendarEdition;
  onEditionChange: (edition: CalendarEdition) => void;
  discoveredCount: number;
  onEnterVillage: () => void;
}

export const BookCoverLanding: React.FC<BookCoverLandingProps> = ({
  edition,
  onEditionChange,
  discoveredCount,
  onEnterVillage
}) => {
  const isArgentina = edition === 'argentina';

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
        <div className="relative rounded-xl border border-[#C5A46D]/70 sm:border-2 p-4 sm:p-10 flex flex-col items-center text-center space-y-5 sm:space-y-6 bg-[#172538]/45 backdrop-blur-[2px]">
          {/* Top Editorial Signature */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-1 text-[#C5A46D] text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.22em] uppercase font-sans-ui">
            <span>✦ Rincón Zen – Spa para el alma</span>
            <span>
              {isArgentina
                ? 'Navidad de Verano · Hemisferio Sur ✦'
                : 'Edición Especial: Espacios Liminales · Hemisferio Norte ✦'}
            </span>
          </div>

          {/* Edition Selector: Choose Between Navidad Argentina and Navidad Europea */}
          <div className="w-full max-w-xl rounded-2xl border-2 border-[#C5A46D]/80 bg-[#101824]/90 p-1.5 shadow-lg">
            <div className="text-[11px] uppercase tracking-widest text-[#FFD89A] font-sans-ui font-semibold pb-1.5 pt-0.5">
              Elegí qué edición de Navidad querés recorrer
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playChime(523.25, 0.25);
                  onEditionChange('argentina');
                }}
                aria-pressed={isArgentina}
                className={`min-h-[46px] px-3 py-2 rounded-xl font-serif-editorial text-base sm:text-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isArgentina
                    ? 'bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] shadow-[0_0_20px_rgba(255,216,154,0.35)]'
                    : 'bg-[#172538]/80 text-[#F2E6CE]/85 border border-[#C5A46D]/30 hover:border-[#FFD89A] hover:text-[#FFD89A]'
                }`}
              >
                <Sun className="w-4 h-4 shrink-0" />
                <span>Navidad Argentina</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playChime(659.25, 0.25);
                  onEditionChange('europe');
                }}
                aria-pressed={!isArgentina}
                className={`min-h-[46px] px-3 py-2 rounded-xl font-serif-editorial text-base sm:text-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  !isArgentina
                    ? 'bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] shadow-[0_0_20px_rgba(255,216,154,0.35)]'
                    : 'bg-[#172538]/80 text-[#F2E6CE]/85 border border-[#C5A46D]/30 hover:border-[#FFD89A] hover:text-[#FFD89A]'
                }`}
              >
                <Snowflake className="w-4 h-4 shrink-0" />
                <span>Navidad Europea</span>
              </button>
            </div>
          </div>

          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />

          {/* Main Book Title & Subtitle */}
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <h1
              style={{ textWrap: 'balance' }}
              className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F2E6CE] tracking-tight leading-[1.08] drop-shadow"
            >
              {isArgentina
                ? '25 ventanas a la Navidad Argentina'
                : 'Veinticinco Ventanas a la Navidad'}
            </h1>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#FFD89A]">
              {isArgentina
                ? 'Historias, tradiciones, melodías y sabores de una Navidad de verano.'
                : '25 historias y tradiciones de Navidad en la aldea de invierno.'}
            </p>
          </div>

          {/* Framed Panorama Illustration */}
          <div className="relative w-full max-w-2xl aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border-2 border-[#C5A46D] shadow-[0_0_35px_rgba(255,216,154,0.22)]">
            <img
              src={
                isArgentina
                  ? '/src/assets/images/argentina_navidad_paisajes_atardecer_1796227807075.jpg'
                  : '/src/assets/images/victorian_christmas_village_panorama_1796141556222.jpg'
              }
              alt={
                isArgentina
                  ? 'Paisajes y maravillas de la Argentina al atardecer de diciembre bajo la Cruz del Sur'
                  : 'Aldea navideña victoriana iluminada bajo la nieve'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#172538]/90 via-transparent to-[#172538]/25" />
            <div className="absolute bottom-2.5 inset-x-3.5 sm:bottom-3 sm:inset-x-4 flex flex-wrap items-center justify-between gap-1 text-xs text-[#FFD89A] font-serif-editorial italic">
              <span>
                {isArgentina
                  ? 'De la Quebrada e Iguazú a los Lagos y Ushuaia · Diciembre en Argentina'
                  : 'Aldea de Winterbourne · Diciembre en el Hemisferio Norte'}
              </span>
              <span>{discoveredCount} de 25 ventanas descubiertas</span>
            </div>
          </div>

          {/* Narrator Medallion + Welcome Text */}
          {isArgentina ? (
            <div className="max-w-2xl w-full space-y-4 text-[#F2E6CE]/95 font-serif-book text-[15px] sm:text-[17px] leading-[1.78] bg-[#172538]/80 border border-[#C5A46D]/40 rounded-xl p-5 sm:p-7 text-left sm:text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pb-3 border-b border-[#C5A46D]/25">
                <img
                  src="/src/assets/images/narrator_don_julian_portrait_1796224643349.jpg"
                  alt="Retrato de Don Julián, anfitrión y cronista de nuestra Navidad de verano"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FFD89A] shadow-md shrink-0"
                />
                <div className="text-center sm:text-left">
                  <span className="block font-serif-editorial font-bold text-lg text-[#FFD89A] leading-tight">
                    Crónicas de Don Julián
                  </span>
                  <span className="text-xs font-sans-ui text-[#C5A46D]">
                    23 provincias argentinas, Buenos Aires y el corazón de nuestra tierra
                  </span>
                </div>
              </div>

              <p>
                Mientras en otras latitudes la Navidad llega entre copos de nieve y chimeneas encendidas, en nuestra tierra florecen los jazmines, se iluminan los patios y las noches de diciembre parecen no tener fin.
              </p>
              <p>
                Aquí, bajo el cielo del hemisferio sur, la Navidad tiene sus propios aromas, melodías, sabores e historias.
              </p>
              <p>
                Desde las quebradas del norte hasta los bosques patagónicos, cada rincón de la Argentina guarda pequeños tesoros que forman parte de nuestra memoria.
              </p>
              <p>
                Durante veinticinco días, Don Julián nos invitará a abrir las ventanas de sus recuerdos y descubrir las tradiciones que hacen única nuestra Navidad.
              </p>
              <p>
                Prepará el mate, buscá un lugar cómodo y dejate llevar.
              </p>
              <p className="font-serif-editorial italic font-bold text-xl sm:text-2xl text-[#FFD89A] pt-1">
                Bienvenidos a nuestra Navidad de verano.
              </p>
            </div>
          ) : (
            <div className="max-w-2xl w-full space-y-4 text-[#F2E6CE]/95 font-serif-book text-[15px] sm:text-[17px] leading-[1.78] bg-[#172538]/80 border border-[#C5A46D]/40 rounded-xl p-5 sm:p-7 text-left sm:text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pb-3 border-b border-[#C5A46D]/25">
                <img
                  src="/src/assets/images/narrator_mr_winterbourne_portrait_1796141558258.jpg"
                  alt="Retrato del señor Arthur Winterbourne, librero de la aldea"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FFD89A] shadow-md shrink-0"
                />
                <div className="text-center sm:text-left">
                  <span className="block font-serif-editorial font-bold text-lg text-[#FFD89A] leading-tight">
                    El señor Arthur Winterbourne
                  </span>
                  <span className="text-xs font-sans-ui text-[#C5A46D]">
                    Librero y cronista de la aldea victoriana de invierno
                  </span>
                </div>
              </div>

              <p>
                “Existe una pequeña aldea que solamente despierta en diciembre.
              </p>
              <p>
                Sus calles conservan el aroma de las antiguas Navidades. Detrás de sus ventanas iluminadas descansan historias de viajeros, santos, estrellas, regalos y tradiciones que han atravesado los siglos.
              </p>
              <p>
                Desde el primer día de Adviento hasta la vigilia de Nochebuena y la mañana de Navidad, sus veinticinco puertas se abrirán para compartir con vos un pequeño fragmento de ese misterio.
              </p>
              <p className="font-serif-editorial italic font-bold text-xl sm:text-2xl text-[#FFD89A] pt-1">
                Abrí la primera puerta. La Navidad está por comenzar.”
              </p>
            </div>
          )}

          {/* Primary Action Button */}
          <div className="w-full sm:w-auto pt-1 sm:pt-2">
            <button
              type="button"
              onClick={handleEnter}
              className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-[#C5A46D] via-[#FFD89A] to-[#C5A46D] text-[#172538] font-serif-editorial text-xl sm:text-2xl font-bold tracking-wide shadow-[0_0_30px_rgba(255,216,154,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-6 h-6 shrink-0" />
              <span>{isArgentina ? 'Comenzar el viaje' : 'Entrar en la aldea'}</span>
              <Sparkles className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
