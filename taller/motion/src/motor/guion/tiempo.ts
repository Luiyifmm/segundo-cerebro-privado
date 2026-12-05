// Guion → línea de tiempo en fotogramas. Función pura (probada en pruebas/motor.test.mjs).
import { normaliza, type Escena, type Guion, type Palabra } from "./esquema.ts";

export const PALABRAS_POR_SEGUNDO = 2.5;
export const FOTOGRAMAS_TRANSICION = 14;

export type PalabraF = { texto: string; desde: number; hasta: number }; // relativos a la escena
export type EscenaT = {
  escena: Escena; indice: number; desde: number; duracion: number;
  entrada: number; salida: number; // fotogramas de transición con la anterior / siguiente
  palabras: PalabraF[]; medidas: boolean;
};
export type LineaTiempo = { fps: number; duracion: number; escenas: EscenaT[] };

const cuenta = (t?: string) => (t ? t.trim().split(/\s+/).length : 0);

export const duracionSegundos = (s: Escena) =>
  s.duracion ?? Math.max(2, cuenta(s.narracion) / PALABRAS_POR_SEGUNDO + 1);

/** Sin voz medida: reparte las palabras por longitud, con pausa tras la puntuación. NO es sincronía real. */
export function estimarPalabras(narracion: string, duracion: number, fps: number): PalabraF[] {
  const p = narracion.trim().split(/\s+/);
  const peso = p.map((w) => w.length + 2 + (/[.:;?!]$/.test(w) ? 5 : /,$/.test(w) ? 2 : 0));
  const total = peso.reduce((a, b) => a + b, 0);
  const ini = Math.round(0.25 * fps);
  const util = Math.max(1, Math.min(duracion - ini - Math.round(0.35 * fps), Math.round((p.length / 2.1) * fps)));
  let acc = 0;
  return p.map((texto, i) => {
    const desde = ini + Math.round((acc / total) * util);
    acc += peso[i];
    return { texto, desde, hasta: ini + Math.round((acc / total) * util) };
  });
}

export function construirLinea(g: Guion): LineaTiempo {
  const fps = g.fps ?? 30;
  let desde = 0;
  const escenas: EscenaT[] = g.escenas.map((escena, indice) => {
    const duracion = Math.round(duracionSegundos(escena) * fps);
    const ini = desde / fps, fin = (desde + duracion) / fps;
    // cada palabra medida pertenece a la escena donde empieza
    const reales: Palabra[] = (g.voz?.palabras ?? []).filter((w) => w.inicio >= ini && w.inicio < fin);
    const palabras = reales.length
      ? reales.map((w) => ({ texto: w.texto, desde: Math.round(w.inicio * fps) - desde, hasta: Math.round(w.fin * fps) - desde }))
      : escena.narracion && !g.voz?.palabras ? estimarPalabras(escena.narracion, duracion, fps) : [];
    const t: EscenaT = { escena, indice, desde, duracion, entrada: 0, salida: 0, palabras, medidas: reales.length > 0 };
    desde += duracion;
    return t;
  });
  escenas.forEach((t, i) => {
    if (i === 0 || (t.escena.animacion?.transicion ?? "fundido") === "corte") return;
    const n = Math.min(FOTOGRAMAS_TRANSICION, Math.floor(t.duracion / 3), Math.floor(escenas[i - 1].duracion / 3));
    t.entrada = n;
    escenas[i - 1].salida = n;
  });
  return { fps, duracion: desde, escenas };
}

/** Fotograma (relativo a la escena) en que se dice una palabra; null si no está. */
export function fotogramaAncla(t: EscenaT, ancla: string): number | null {
  const w = t.palabras.find((p) => normaliza(p.texto) === normaliza(ancla));
  return w ? w.desde : null;
}

export type EventoSfx = { t: number; type: string; g: number };
export function eventosSfx(l: LineaTiempo): EventoSfx[] {
  return l.escenas.flatMap((t) =>
    (t.escena.sfx ?? []).filter((x) => !x.archivo).map((x) => {
      const f = x.ancla ? fotogramaAncla(t, x.ancla) : Math.round((x.en ?? 0) * l.fps);
      return { t: Number(((t.desde + (f ?? 0)) / l.fps).toFixed(3)), type: x.tipo!, g: x.volumen ?? 0.7 };
    }),
  ).sort((a, b) => a.t - b.t);
}
