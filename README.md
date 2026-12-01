# Érase una vez la Navidad — Calendario de Adviento Interactivo

**Subtítulo:** *24 historias, tradiciones y pequeños tesoros de otros tiempos.*  
**Autoría:** Rincón Zen – Spa para el alma  
**Edición especial:** Espacios Liminales

Aplicación web narrativa, histórica y contemplativa inspirada en la Navidad victoriana del siglo XIX, los antiguos libros ilustrados europeos y la historia cultural de la Natividad.

---

## Características de la experiencia

1. **Portada de libro antiguo ilustrado**:
   - Encuadernación digital con ornamentos en oro antiguo (`#C5A46D`), verde victoriano (`#26372E`), borgoña profundo (`#702F3B`), azul medianoche (`#172538`), pergamino (`#F2E6CE`), madera (`#51392D`) y luz de vela (`#FFD89A`).
   - Texto introductorio literario y botón **«Entrar en la aldea»**.
2. **La aldea victoriana interactiva**:
   - Panorama ilustrado con **24 puertas y ventanas numeradas** distribuidas en edificios reales de la aldea: la librería del señor Winterbourne, la iglesia parroquial, el observatorio astronómico, la relojería, la panadería, la juguetería, la posada, la tienda de antigüedades y el mercado navideño.
   - Tres estados de iluminación: puertas futuras (cerradas y a oscuras), puertas disponibles (iluminadas con luz cálida de vela) y puertas descubiertas (sello dorado).
   - Al completar las 24 puertas, toda la aldea se ilumina y aparece la gran Estrella de la Natividad en el cielo.
   - Paseo vertical responsive para celulares y **vista alternativa de Calendario** accesible por teclado.
3. **Personaje narrador original (El señor Arthur Winterbourne)**:
   - Anciano librero y coleccionista de historias navideñas que introduce cada puerta conectando el tesoro descubierto con su crónica histórica.
4. **Rigor histórico y documental en los 24 días**:
   - Historias principales de entre 250 y 450 palabras con distinción explícita entre **hechos históricos**, **relatos bíblicos**, **tradiciones religiosas**, **leyendas y folclore** y **fuentes institucionales** (museos, bibliotecas y estudios académicos).
   - Explicación rigurosa de las dos hipótesis académicas sobre la elección del 25 de diciembre (la *Hipótesis de la Historia de las Religiones* sobre Sol Invictus del 274 d. C. y la *Hipótesis del Cálculo* del 25 de marzo + 9 meses, junto al *Cronógrafo del año 354*), aclarando que los Evangelios no fijan la fecha exacta del nacimiento.
   - Distinción clara entre la Inmaculada Concepción de María (8 de diciembre) y la concepción virginal de Jesús en la Anunciación (25 de marzo).
5. **12 Experiencias interactivas implementadas**:
   - Encendido interactivo de las cuatro velas de la Corona de Adviento (Día 1) y la corona de Santa Lucía (Día 13).
   - Álbum de cartas, litografías y pliegos antiguos (Días 3, 4, 7, 16, 19).
   - Descubrimiento de las tres monedas de oro de San Nicolás de Mira (Día 6).
   - Explorador histórico del primer pesebre de San Francisco en Greccio de 1223 (Día 12).
   - Tarjeta antigua imprimible con la receta de galletas especiadas de jengibre (Día 15).
   - Caja musical virtual con la melodía de *Noche de paz* (*Stille Nacht*, 1818, dominio público) y manuscrito original bilingüe (Día 17).
   - *Christmas Cracker* victoriano digital (Londres, 1847) con cita de Charles Dickens (Día 18).
   - Decoración interactiva del árbol de Navidad victoriano de 1848 con velas, esferas de cristal de Lauscha y la leyenda ucraniana de la araña (Día 20).
   - Planetario astronómico del solsticio (comparación Hemisferio Sur / Hemisferio Norte) y la triple conjunción planetaria de Johannes Kepler (Días 9 y 21).
   - Inspector numismático e historiográfico de la moneda romana y del Cronógrafo del 354 (Día 22).
   - Mapa interactivo de tradiciones navideñas europeas (Sinterklaas, Befana, Tió de Nadal, trece muchachos de Yule, mercados alemanes, pirámides de Erzgebirge, trece postres de Provenza y plato vacío de Wigilia).
   - Iluminación final del pesebre y la aldea con repique de campanas (Día 24).
6. **Mi gabinete de Navidad**:
   - Mueble antiguo de madera con 24 compartimentos numerados donde se guardan los tesoros descubiertos.
   - Al completar la colección de 24 tesoros, se habilita la descarga de la **edición imprimible del libro completo «Érase una vez la Navidad»**.

---

## Estructura de archivos

- `src/data/adventContent.ts`: Contiene las 24 historias completas, introducciones del señor Winterbourne, significados simbólicos, curiosidades históricas, cápsulas de *Navidad alrededor del mundo* y referencias verificadas.
- `src/components/BookCoverLanding.tsx`: Portada de libro antiguo ilustrado.
- `src/components/InteractiveVillageMap.tsx`: Aldea navideña victoriana interactiva y paseo por edificios.
- `src/components/TreasureCabinetView.tsx`: Mueble de 24 compartimentos (*Mi gabinete de Navidad*), generador del libro imprimible y vista alternativa de calendario.
- `src/components/StoryBookModal.tsx`: Página de libro antiguo para cada historia diaria.
- `src/components/TreasureIllustrationSvg.tsx`: 24 grabados ilustrados en SVG para cada tesoro.
- `src/components/experiences/VictorianInteractiveModules.tsx`: Módulos interactivos históricos, astronómicos, musicales y culturales.
- `src/utils/calendarLogic.ts`: Lógica de zona horaria `America/Argentina/Buenos_Aires` y modo de demostración para desarrollo.
- `src/utils/soundEngine.ts`: Ambientación sonora opcional (campanas lejanas y caja musical de *Noche de paz* de dominio público, desactivada inicialmente).

---

## Cómo editar contenidos y publicar en Netlify

1. Para modificar textos, historias o referencias, editá el arreglo `ADVENT_DAYS` en `src/data/adventContent.ts`.
2. Para publicar en **Netlify**, el proyecto ya incluye `netlify.toml` con el comando `npm run build` y directorio `dist`.
3. Para ocultar el botón de «Modo demostración» en producción, configurá la variable de entorno `VITE_ENABLE_DEMO_MODE=false` en Netlify.
