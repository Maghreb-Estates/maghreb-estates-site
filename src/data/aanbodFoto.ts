// Gedeelde beeldhelpers voor de projectbestanden (projectenHonest/Lys/Lamine.ts).
// Beelden staan in src/assets/aanbod/<slug>/<bestand>.jpg; vervangen = het
// bestand met dezelfde naam overschrijven. Een ontbrekend bestand laat de
// build falen, zodat er nooit een lege galerij online komt.

import type { ImageMetadata } from 'astro';
import type { ProjectFoto } from './projecten';

const beelden = import.meta.glob<{ default: ImageMetadata }>('../assets/aanbod/*/*.jpg', { eager: true });

const laad = (pad: string) => {
  const mod = beelden[`../assets/aanbod/${pad}`];
  if (!mod) throw new Error(`Aanbodfoto ontbreekt: ${pad}`);
  return mod.default;
};

/** Render/visualisatie van de ontwikkelaar: krijgt het label "Artist impression". */
export const render = (pad: string, alt: string): ProjectFoto => ({ src: laad(pad), alt, impressie: true });

/** Echte foto (bestaand gebouw, opgeleverde residentie). */
export const foto = (pad: string, alt: string): ProjectFoto => ({ src: laad(pad), alt });

/** Plattegrond, masterplan of situatiekaart (geen label; wordt niet bijgesneden). */
export const plan = (pad: string, alt: string): ProjectFoto => ({ src: laad(pad), alt });
