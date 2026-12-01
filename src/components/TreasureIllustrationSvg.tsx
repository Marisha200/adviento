import React from 'react';

interface TreasureIllustrationSvgProps {
  day: number;
  className?: string;
}

/**
 * 24 grabados ilustrados en SVG con estilo de libro antiguo victoriano (cobre, oro antiguo,
 * pergamino, verde bosque y borgoña) para representar cada uno de los 24 tesoros diarios.
 */
export const TreasureIllustrationSvg: React.FC<TreasureIllustrationSvgProps> = ({
  day,
  className = 'w-16 h-16'
}) => {
  switch (day) {
    case 1: // Corona de Adviento
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="46" r="22" stroke="#26372E" strokeWidth="6" />
          <circle cx="40" cy="46" r="22" stroke="#C5A46D" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* 4 Velas */}
          <rect x="22" y="24" width="5" height="16" rx="1" fill="#702F3B" stroke="#C5A46D" strokeWidth="0.8" />
          <rect x="33" y="18" width="5" height="18" rx="1" fill="#702F3B" stroke="#C5A46D" strokeWidth="0.8" />
          <rect x="44" y="18" width="5" height="18" rx="1" fill="#702F3B" stroke="#C5A46D" strokeWidth="0.8" />
          <rect x="54" y="24" width="5" height="16" rx="1" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="0.8" />
          {/* Llamas */}
          <path d="M24.5 17C26 20 26 22 24.5 23C23 22 23 20 24.5 17Z" fill="#FFD89A" />
          <path d="M35.5 11C37 14 37 16 35.5 17C34 16 34 14 35.5 11Z" fill="#FFD89A" />
          <path d="M46.5 11C48 14 48 16 46.5 17C45 16 45 14 46.5 11Z" fill="#FFD89A" />
          <path d="M56.5 17C58 20 58 22 56.5 23C55 22 55 20 56.5 17Z" fill="#FFD89A" />
        </svg>
      );

    case 2: // Rama de pino
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M16 62C30 48 46 32 64 18" stroke="#51392D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 52L18 36M28 50L38 60M36 42L28 24M38 40L52 50M46 32L40 16M48 30L62 38M56 24L52 12" stroke="#26372E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 52L22 34M36 42L33 23M46 32L44 15M38 40L54 46" stroke="#C5A46D" strokeWidth="1" strokeLinecap="round" />
          <ellipse cx="42" cy="52" rx="6" ry="9" transform="rotate(-25 42 52)" fill="#51392D" stroke="#C5A46D" strokeWidth="1.2" />
        </svg>
      );

    case 3: // Calendario antiguo
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M18 66V30L40 14L62 30V66H18Z" fill="#172538" stroke="#C5A46D" strokeWidth="2" />
          <rect x="25" y="34" width="8" height="10" stroke="#FFD89A" strokeWidth="1.2" fill="#FFD89A" fillOpacity="0.2" />
          <rect x="36" y="34" width="8" height="10" stroke="#C5A46D" strokeWidth="1.2" />
          <rect x="47" y="34" width="8" height="10" stroke="#C5A46D" strokeWidth="1.2" />
          <rect x="25" y="48" width="8" height="10" stroke="#C5A46D" strokeWidth="1.2" />
          <rect x="36" y="48" width="8" height="14" stroke="#FFD89A" strokeWidth="1.4" fill="#702F3B" />
          <rect x="47" y="48" width="8" height="10" stroke="#C5A46D" strokeWidth="1.2" />
          <circle cx="40" cy="24" r="3" fill="#FFD89A" />
        </svg>
      );

    case 4: // Pluma blanca
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M62 14C44 16 28 30 22 50L16 66L26 58C42 52 56 36 62 14Z" fill="#F2E6CE" fillOpacity="0.88" stroke="#C5A46D" strokeWidth="1.5" />
          <path d="M62 14L20 60" stroke="#C5A46D" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M48 28L38 26M42 36L31 35M36 44L26 43" stroke="#172538" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );

    case 5: // Zapato en miniatura (Zueco de Sinterklaas)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M16 48C16 42 22 38 30 38L44 42C52 42 58 38 64 32C66 42 64 54 54 56H22C18 56 16 53 16 48Z" fill="#51392D" stroke="#C5A46D" strokeWidth="1.8" />
          <path d="M32 38L38 22M36 39L44 25" stroke="#FFD89A" strokeWidth="2" strokeLinecap="round" />
          <path d="M28 38L24 24" stroke="#26372E" strokeWidth="2" strokeLinecap="round" />
          <circle cx="28" cy="48" r="2" fill="#C5A46D" />
        </svg>
      );

    case 6: // Tres monedas de oro
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="26" r="12" fill="#C5A46D" stroke="#FFD89A" strokeWidth="1.5" />
          <circle cx="27" cy="48" r="12" fill="#C5A46D" stroke="#FFD89A" strokeWidth="1.5" />
          <circle cx="53" cy="48" r="12" fill="#C5A46D" stroke="#FFD89A" strokeWidth="1.5" />
          <circle cx="40" cy="26" r="8.5" stroke="#51392D" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="27" cy="48" r="8.5" stroke="#51392D" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="53" cy="48" r="8.5" stroke="#51392D" strokeWidth="0.9" strokeDasharray="2 2" />
        </svg>
      );

    case 7: // Rama de muérdago
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 14V36M40 36L24 54M40 36L56 54" stroke="#C5A46D" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="27" cy="36" rx="10" ry="5" transform="rotate(-30 27 36)" fill="#26372E" stroke="#C5A46D" strokeWidth="1.2" />
          <ellipse cx="53" cy="36" rx="10" ry="5" transform="rotate(30 53 36)" fill="#26372E" stroke="#C5A46D" strokeWidth="1.2" />
          <ellipse cx="22" cy="54" rx="9" ry="4.5" transform="rotate(-40 22 54)" fill="#26372E" stroke="#C5A46D" strokeWidth="1.2" />
          <ellipse cx="58" cy="54" rx="9" ry="4.5" transform="rotate(40 58 54)" fill="#26372E" stroke="#C5A46D" strokeWidth="1.2" />
          <circle cx="40" cy="38" r="3.5" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="0.8" />
          <circle cx="35" cy="43" r="3" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="0.8" />
          <circle cx="45" cy="43" r="3" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="0.8" />
        </svg>
      );

    case 8: // Lirio blanco
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 66V38" stroke="#26372E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M40 14C34 24 34 34 40 42C46 34 46 24 40 14Z" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="1.4" />
          <path d="M40 42C30 38 20 30 18 20C28 22 36 28 40 42Z" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="1.4" />
          <path d="M40 42C50 38 60 30 62 20C52 22 44 28 40 42Z" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="1.4" />
          <circle cx="40" cy="26" r="2" fill="#FFD89A" />
        </svg>
      );

    case 9: // Estrella dorada
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 8L46 32L70 40L46 48L40 72L34 48L10 40L34 32L40 8Z" fill="#FFD89A" stroke="#C5A46D" strokeWidth="1.6" />
          <path d="M22 22L36 36M58 22L44 36M22 58L36 44M58 58L44 44" stroke="#C5A46D" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="40" cy="40" r="4" fill="#FFF" />
        </svg>
      );

    case 10: // Casita de madera
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M14 36L40 16L66 36H14Z" fill="#702F3B" stroke="#F2E6CE" strokeWidth="2" />
          <rect x="20" y="36" width="40" height="28" fill="#51392D" stroke="#C5A46D" strokeWidth="1.6" />
          <rect x="28" y="42" width="24" height="12" fill="#FFD89A" stroke="#51392D" strokeWidth="1.2" />
          <path d="M20 54H60" stroke="#C5A46D" strokeWidth="2" />
        </svg>
      );

    case 11: // Tronco encendido
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 14C46 24 50 30 44 40C38 44 32 40 34 30C35 24 38 19 40 14Z" fill="#FFD89A" stroke="#C5A46D" strokeWidth="1.2" />
          <path d="M30 24C34 30 36 35 32 42C28 44 24 40 26 33C27 29 28 26 30 24Z" fill="#702F3B" />
          <rect x="16" y="44" width="48" height="16" rx="8" fill="#51392D" stroke="#C5A46D" strokeWidth="1.6" />
          <circle cx="24" cy="52" r="5" stroke="#C5A46D" strokeWidth="1.2" />
        </svg>
      );

    case 12: // Pesebre en miniatura
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M14 34L40 18L66 34" stroke="#C5A46D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 31V62H60V31" stroke="#51392D" strokeWidth="2" />
          <path d="M28 46H52L46 56H34L28 46Z" fill="#51392D" stroke="#C5A46D" strokeWidth="1.4" />
          <path d="M28 56L24 62M52 56L56 62" stroke="#C5A46D" strokeWidth="1.6" />
          <circle cx="40" cy="41" r="6" fill="#FFD89A" fillOpacity="0.4" />
          <circle cx="40" cy="26" r="2.5" fill="#FFD89A" />
        </svg>
      );

    case 13: // Corona de velas (Santa Lucía)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="40" cy="52" rx="24" ry="8" fill="#26372E" stroke="#C5A46D" strokeWidth="1.6" />
          <rect x="22" y="30" width="4" height="18" fill="#F2E6CE" />
          <rect x="32" y="26" width="4" height="20" fill="#F2E6CE" />
          <rect x="44" y="26" width="4" height="20" fill="#F2E6CE" />
          <rect x="54" y="30" width="4" height="18" fill="#F2E6CE" />
          <circle cx="24" cy="25" r="3" fill="#FFD89A" />
          <circle cx="34" cy="21" r="3.2" fill="#FFD89A" />
          <circle cx="46" cy="21" r="3.2" fill="#FFD89A" />
          <circle cx="56" cy="25" r="3" fill="#FFD89A" />
        </svg>
      );

    case 14: // Escoba antigua (La Befana)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M58 16L34 44" stroke="#51392D" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M34 44L16 54L26 66L38 48L34 44Z" fill="#C5A46D" stroke="#51392D" strokeWidth="1.4" />
          <path d="M31 43L37 49" stroke="#702F3B" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 15: // Galleta de jengibre
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="22" r="9" fill="#8C583A" stroke="#F2E6CE" strokeWidth="1.6" />
          <path d="M22 36H58C61 36 61 42 58 42H48V62C48 65 42 65 42 62V50H38V62C38 65 32 65 32 62V42H22C19 42 19 36 22 36Z" fill="#8C583A" stroke="#F2E6CE" strokeWidth="1.6" />
          <circle cx="40" cy="40" r="2" fill="#702F3B" />
          <circle cx="40" cy="46" r="2" fill="#26372E" />
        </svg>
      );

    case 16: // Cascanueces
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="28" y="14" width="24" height="12" fill="#172538" stroke="#C5A46D" strokeWidth="1.5" />
          <rect x="30" y="26" width="20" height="12" fill="#F2E6CE" stroke="#51392D" strokeWidth="1.2" />
          <rect x="26" y="38" width="28" height="24" fill="#702F3B" stroke="#C5A46D" strokeWidth="1.6" />
          <path d="M30 42L50 58M50 42L30 58" stroke="#C5A46D" strokeWidth="1.4" />
          <path d="M33 33H47" stroke="#172538" strokeWidth="2" />
        </svg>
      );

    case 17: // Partitura (Noche de paz)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="16" width="44" height="48" rx="3" fill="#F2E6CE" stroke="#C5A46D" strokeWidth="1.8" />
          <line x1="24" y1="28" x2="56" y2="28" stroke="#51392D" strokeWidth="1" />
          <line x1="24" y1="34" x2="56" y2="34" stroke="#51392D" strokeWidth="1" />
          <line x1="24" y1="40" x2="56" y2="40" stroke="#51392D" strokeWidth="1" />
          <circle cx="32" cy="40" r="3" fill="#702F3B" />
          <path d="M35 40V26L46 24V38" stroke="#702F3B" strokeWidth="1.6" />
          <circle cx="43" cy="38" r="3" fill="#702F3B" />
        </svg>
      );

    case 18: // Libro antiguo (Charles Dickens)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="14" width="40" height="52" rx="3" fill="#702F3B" stroke="#C5A46D" strokeWidth="2" />
          <rect x="25" y="19" width="30" height="42" stroke="#C5A46D" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="24" y1="14" x2="24" y2="66" stroke="#C5A46D" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="7" stroke="#FFD89A" strokeWidth="1.4" />
        </svg>
      );

    case 19: // Cofre (Oro, incienso y mirra)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M18 34C18 24 26 20 40 20C54 20 62 24 62 34H18Z" fill="#51392D" stroke="#C5A46D" strokeWidth="1.8" />
          <rect x="18" y="34" width="44" height="26" fill="#702F3B" stroke="#C5A46D" strokeWidth="1.8" />
          <rect x="36" y="31" width="8" height="10" rx="2" fill="#FFD89A" stroke="#51392D" strokeWidth="1.2" />
        </svg>
      );

    case 20: // Esfera de cristal
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="35" y="14" width="10" height="6" fill="#C5A46D" />
          <circle cx="40" cy="42" r="22" fill="#702F3B" stroke="#C5A46D" strokeWidth="1.8" />
          <path d="M20 42H60M24 32H56M24 52H56" stroke="#FFD89A" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="32" cy="32" r="4" fill="#FFD89A" fillOpacity="0.6" />
        </svg>
      );

    case 21: // Disco solar (Solsticio)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="14" fill="#C5A46D" stroke="#FFD89A" strokeWidth="1.8" />
          <circle cx="40" cy="40" r="22" stroke="#C5A46D" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M40 10V20M40 60V70M10 40H20M60 40H70M19 19L26 26M54 54L61 61M61 19L54 26M26 54L19 61" stroke="#FFD89A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 22: // Moneda romana
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="23" fill="#C5A46D" stroke="#51392D" strokeWidth="2" />
          <circle cx="40" cy="40" r="19" stroke="#51392D" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M32 48C32 40 35 32 42 32C46 32 48 36 48 40C48 44 45 48 40 48" stroke="#51392D" strokeWidth="2" />
          <path d="M34 30L30 22M40 28V20M46 30L50 22" stroke="#51392D" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 23: // Llave antigua
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="26" cy="40" r="11" stroke="#C5A46D" strokeWidth="2.5" />
          <circle cx="26" cy="40" r="5" stroke="#C5A46D" strokeWidth="1.2" />
          <path d="M37 40H64M54 40V50M60 40V48" stroke="#C5A46D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 24: // Niño Jesús en el pesebre (Nochebuena)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M40 10L43 22L55 25L43 28L40 40L37 28L25 25L37 22L40 10Z" fill="#FFD89A" />
          <path d="M22 50H58L52 62H28L22 50Z" fill="#51392D" stroke="#C5A46D" strokeWidth="1.6" />
          <circle cx="40" cy="45" r="7" fill="#FFD89A" fillOpacity="0.85" />
          <path d="M24 62L18 68M56 62L62 68" stroke="#C5A46D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 25: // Campana de oro de la Navidad (25 de diciembre)
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          {/* Rayos de sol de la mañana de Navidad */}
          <path d="M40 6V12M18 16L23 20M62 16L57 20" stroke="#FFD89A" strokeWidth="1.6" strokeLinecap="round" />
          {/* Lazo borgoña y hojas de acebo */}
          <path d="M32 18C26 14 22 18 28 22L40 20L52 22C58 18 54 14 48 18" fill="#702F3B" stroke="#FFD89A" strokeWidth="1.2" />
          {/* Cuerpo de la campana de oro */}
          <path
            d="M40 18C30 18 24 26 24 40C24 48 20 53 16 56H64C60 53 56 48 56 40C56 26 50 18 40 18Z"
            fill="#C5A46D"
            stroke="#FFD89A"
            strokeWidth="1.8"
          />
          <path d="M22 51H58" stroke="#51392D" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Badajo dorado */}
          <circle cx="40" cy="61" r="5" fill="#FFD89A" stroke="#51392D" strokeWidth="1.2" />
        </svg>
      );
  }
};
