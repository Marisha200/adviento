import React from 'react';
import { Printer, UtensilsCrossed, Clock, Sparkles } from 'lucide-react';
import { getChristmasSweetRecipe, ChristmasSweetRecipe } from '../data/christmasRecipes';
import { EUROPEAN_CHRISTMAS_RECIPES } from '../data/europeanAdventContent';
import { soundEngine } from '../utils/soundEngine';

interface ChristmasRecipeCardProps {
  day: number;
  storyTitle: string;
  edition?: 'argentina' | 'europe';
}

export const ChristmasRecipeCard: React.FC<ChristmasRecipeCardProps> = ({
  day,
  storyTitle,
  edition = 'argentina'
}) => {
  const recipe: ChristmasSweetRecipe =
    edition === 'europe'
      ? EUROPEAN_CHRISTMAS_RECIPES.find((r) => r.day === day) ||
        EUROPEAN_CHRISTMAS_RECIPES[0]
      : getChristmasSweetRecipe(day);

  const handleDownloadRecipeCard = () => {
    soundEngine.playChime(587.33, 0.6);

    const recipeHtml = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8"/>
<title>Receta Navideña Día ${recipe.day}: ${recipe.sweetName} · Rincón Zen</title>
<style>
  @page { margin: 18mm; }
  body {
    font-family: Georgia, 'Times New Roman', serif;
    background: #F2E6CE;
    color: #2c1e16;
    max-width: 680px;
    margin: 24px auto;
    padding: 32px;
    border: 4px double #702F3B;
    line-height: 1.65;
  }
  .badge {
    text-align: center;
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #702F3B;
    font-weight: bold;
    margin-bottom: 6px;
  }
  h1 {
    color: #26372E;
    font-size: 28px;
    text-align: center;
    margin: 0 0 6px 0;
  }
  .meta {
    text-align: center;
    font-style: italic;
    font-size: 14px;
    color: #51392D;
    border-bottom: 1px solid #C5A46D;
    padding-bottom: 14px;
    margin-bottom: 16px;
  }
  .story {
    background: #FAF5E8;
    border-left: 3px solid #C5A46D;
    padding: 12px 16px;
    font-style: italic;
    margin-bottom: 20px;
  }
  h2 {
    color: #702F3B;
    font-size: 18px;
    border-bottom: 1px dashed #C5A46D;
    padding-bottom: 4px;
    margin-top: 20px;
  }
  ul, ol { padding-left: 22px; }
  li { margin-bottom: 7px; }
  .secret {
    margin-top: 22px;
    background: #EFE2C6;
    border: 1px solid #C5A46D;
    padding: 12px 16px;
    border-radius: 6px;
    font-size: 14px;
  }
  .footer {
    margin-top: 26px;
    text-align: center;
    font-size: 12px;
    color: #51392D;
    border-top: 1px solid #C5A46D;
    padding-top: 12px;
  }
</style>
</head>
<body>
  <div class="badge">Recetario Navideño de la Aldea · Puerta N.º ${recipe.day} (${storyTitle})</div>
  <h1>${recipe.sweetName}</h1>
  <div class="meta">${recipe.regionOrTradition} · ${recipe.difficultyAndTime} · Rinde: ${recipe.yieldAmount}</div>
  <div class="story">${recipe.culturalStory}</div>
  <h2>Ingredientes</h2>
  <ul>
    ${recipe.ingredients.map((ing) => `<li>${ing}</li>`).join('')}
  </ul>
  <h2>Preparación paso a paso</h2>
  <ol>
    ${recipe.steps.map((step) => `<li>${step}</li>`).join('')}
  </ol>
  <div class="secret">
    <strong>Secreto de la cocina de Don Julián:</strong> ${recipe.bakerSecret}
  </div>
  <div class="footer">
    25 ventanas a la Navidad Argentina · Rincón Zen – Spa para el alma (www.rinconzen.com.ar)
  </div>
</body>
</html>`;

    const blob = new Blob([recipeHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receta-Dia-${recipe.day}-${recipe.sweetName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-label={`Receta navideña del día ${recipe.day}: ${recipe.sweetName}`}
      className="rounded-xl border-2 border-[#702F3B] bg-[#FAF3E3] text-[#2c1e16] p-4 sm:p-7 space-y-5 shadow-[0_10px_30px_rgba(81,57,45,0.18)]"
    >
      {/* Top Antique Bakery Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#C5A46D] pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#702F3B]">
            <UtensilsCrossed className="w-4 h-4 shrink-0" />
            <span>Dulce de Navidad · Día {recipe.day}</span>
          </div>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#26372E] leading-snug">
            {recipe.sweetName}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#51392D] pt-0.5">
            <span className="font-semibold text-[#702F3B]">{recipe.regionOrTradition}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#702F3B]" />
              <span>{recipe.difficultyAndTime}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Rinde: {recipe.yieldAmount}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadRecipeCard}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#702F3B] text-[#F2E6CE] text-xs font-medium hover:bg-[#58232d] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
        >
          <Printer className="w-4 h-4 text-[#FFD89A] shrink-0" />
          <span>Descargar tarjeta de receta</span>
        </button>
      </div>

      {/* Custom Victorian Recipe Photography & Cultural Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <figure className="lg:col-span-6 rounded-xl overflow-hidden border-2 border-[#C5A46D] bg-[#172538] shadow-md">
          <img
            src={recipe.imageUrl}
            alt={`Ilustración de la receta del día ${recipe.day}: ${recipe.sweetName}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full aspect-[3/2] object-cover hover:scale-[1.02] transition-transform duration-500"
          />
          <figcaption className="px-3.5 py-2 bg-[#172538] text-[#FFD89A] text-xs font-serif-editorial italic text-center border-t border-[#C5A46D]/40">
            Mesa navideña · Puerta {recipe.day}: {recipe.sweetName}
          </figcaption>
        </figure>

        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-lg bg-[#EFE2C6] border border-[#C5A46D] px-4 py-3.5 font-serif-book italic text-[15px] sm:text-base text-[#2c1e16] leading-relaxed">
            {recipe.culturalStory}
          </div>
          <div className="rounded-lg bg-[#26372E] text-[#F2E6CE] px-4 py-3.5 flex items-start gap-3 text-sm">
            <Sparkles className="w-4 h-4 text-[#FFD89A] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#FFD89A] font-serif-editorial text-base mr-1.5">
                Secreto de la panadería:
              </strong>
              {recipe.bakerSecret}
            </p>
          </div>
        </div>
      </div>

      {/* Two-Column Ingredients & Step-by-Step Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Ingredients List (5 cols) */}
        <div className="md:col-span-5 rounded-xl bg-[#FAF5E8] border border-[#C5A46D] p-4 sm:p-5 space-y-3">
          <h4 className="font-serif-editorial text-xl font-bold text-[#702F3B] border-b border-[#C5A46D]/50 pb-1.5">
            Ingredientes sencillos
          </h4>
          <ul className="space-y-2 text-sm text-[#2c1e16] list-disc pl-4 leading-snug">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Step-by-Step Preparation (7 cols) */}
        <div className="md:col-span-7 rounded-xl bg-[#FAF5E8] border border-[#C5A46D] p-4 sm:p-5 space-y-3">
          <h4 className="font-serif-editorial text-xl font-bold text-[#26372E] border-b border-[#C5A46D]/50 pb-1.5">
            Preparación paso a paso
          </h4>
          <ol className="space-y-2.5 text-sm sm:text-[15px] text-[#2c1e16] leading-relaxed">
            {recipe.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#702F3B] text-[#FFD89A] font-serif-editorial font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
