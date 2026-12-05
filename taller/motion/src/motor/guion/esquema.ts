// Formato del guion estructurado y su validación. Sin dependencias: lo usan Remotion y Node (render.mjs).
export const TIPOS_ESCENA = ["gancho", "frase", "cifra", "asistencia", "curva", "pasos", "medio", "cierre"] as const;
export const TRANSICIONES = ["corte", "fundido", "desenfoque", "empuje", "cortina", "atraviesa"] as const;
export const CAMARAS = ["acercar", "alejar", "deriva", "fija"] as const;
export const FONDOS = ["tinta", "ambar", "acero"] as const;

export type TipoEscena = (typeof TIPOS_ESCENA)[number];
export type Transicion = (typeof TRANSICIONES)[number];
export type Camara = (typeof CAMARAS)[number];
export type Fondo = (typeof FONDOS)[number];

/** Palabra con tiempos en segundos (mismo formato que voz/transcribir.sh → *.verificada.json). */
export type Palabra = { texto: string; inicio: number; fin: number };

export type Sfx = {
  tipo?: string;      // whoosh, hit, riser, tick... → lo coloca la skill real-sfx después del render
  archivo?: string;   // o un archivo concreto en public/motor → suena dentro de Remotion
  en?: number;        // segundos desde el inicio de la escena
  ancla?: string;     // o palabra de la narración
  volumen?: number;
};

export type Recurso = { tipo: "imagen" | "video"; src: string; credito?: string };

export type Escena = {
  id: string;
  tipo: TipoEscena;
  narracion?: string;
  duracion?: number;                 // segundos; si falta, se estima por la narración
  descripcionVisual?: string;        // nota de dirección; no se dibuja
  texto?: {
    antetitulo?: string;
    titulo?: string;                 // *entre asteriscos* = palabra clave
    nota?: string;
  };
  datos?: {
    valor?: number; sufijo?: string;                       // cifra
    filas?: { etiqueta: string; valor: number; ancla?: string }[]; maximo?: number; unidad?: string; // asistencia
    puntos?: { x: string; y: number }[]; ejeY?: string; ejeX?: string;               // curva
    pasos?: string[];                                      // pasos
  };
  animacion?: { camara?: Camara; transicion?: Transicion; fondo?: Fondo; subtitulos?: boolean };
  recurso?: string;                  // id en guion.recursos
  sfx?: Sfx[];
};

export type Guion = {
  id: string;
  titulo: string;
  fps?: number;
  voz?: { archivo: string; palabras?: Palabra[] }; // tiempos absolutos del vídeo
  musica?: { archivo: string; volumen?: number; volumenConVoz?: number };
  subtitulos?: boolean;
  recursos?: Record<string, Recurso>;
  escenas: Escena[];
};

export function validarGuion(g: unknown): string[] {
  const e: string[] = [];
  const o = g as Guion;
  if (!o || typeof o !== "object") return ["El guion no es un objeto"];
  if (!/^[a-zA-Z0-9-]+$/.test(o.id ?? "")) e.push("id: obligatorio, solo letras, números y guiones");
  if (!Array.isArray(o.escenas) || o.escenas.length === 0) return [...e, "escenas: hace falta al menos una"];
  if (o.fps !== undefined && !(Number.isInteger(o.fps) && o.fps > 0)) e.push("fps: entero positivo");
  const ids = new Set<string>();
  const en = (lista: readonly string[], v: string | undefined, campo: string) => {
    if (v !== undefined && !lista.includes(v)) e.push(`${campo}: «${v}» no existe (${lista.join(", ")})`);
  };
  o.escenas.forEach((s, i) => {
    const q = `escena ${s.id ?? i}`;
    if (!s.id) e.push(`${q}: falta id`);
    if (ids.has(s.id)) e.push(`${q}: id repetido`);
    ids.add(s.id);
    if (!s.tipo) e.push(`${q}: falta tipo`);
    en(TIPOS_ESCENA, s.tipo, `${q}.tipo`);
    en(TRANSICIONES, s.animacion?.transicion, `${q}.transicion`);
    en(CAMARAS, s.animacion?.camara, `${q}.camara`);
    en(FONDOS, s.animacion?.fondo, `${q}.fondo`);
    if (s.duracion !== undefined && !(s.duracion >= 0.5)) e.push(`${q}.duracion: mínimo 0,5 s`);
    if (s.duracion === undefined && !s.narracion) e.push(`${q}: sin duracion ni narracion`);
    if (["gancho", "frase", "cierre"].includes(s.tipo) && !s.texto?.titulo) e.push(`${q}: ${s.tipo} necesita texto.titulo`);
    if (s.tipo === "cifra" && typeof s.datos?.valor !== "number") e.push(`${q}: cifra necesita datos.valor`);
    if (s.tipo === "asistencia" && !s.datos?.filas?.length) e.push(`${q}: asistencia necesita datos.filas`);
    if (s.tipo === "curva" && !((s.datos?.puntos?.length ?? 0) >= 2)) e.push(`${q}: curva necesita 2 puntos o más`);
    if (s.tipo === "pasos" && !s.datos?.pasos?.length) e.push(`${q}: pasos necesita datos.pasos`);
    if (s.tipo === "medio" && !s.recurso) e.push(`${q}: medio necesita recurso`);
    if (s.recurso && !o.recursos?.[s.recurso]) e.push(`${q}: recurso «${s.recurso}» sin declarar`);
    for (const x of s.datos?.filas ?? [])
      if (x.ancla && !normaliza(s.narracion ?? "").split(" ").includes(normaliza(x.ancla)))
        e.push(`${q}.datos.filas: el ancla «${x.ancla}» no está en la narración`);
    for (const x of s.sfx ?? []) {
      if (!x.tipo && !x.archivo) e.push(`${q}.sfx: falta tipo o archivo`);
      if (x.ancla && !normaliza(s.narracion ?? "").split(" ").includes(normaliza(x.ancla)))
        e.push(`${q}.sfx: el ancla «${x.ancla}» no está en la narración`);
    }
  });
  return e;
}

export const normaliza = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[^a-z0-9ñ ]/g, "").trim();

/** Archivos de public/motor que el guion necesita. */
export function archivosDelGuion(g: Guion): string[] {
  return [
    g.voz?.archivo,
    g.musica?.archivo,
    ...Object.values(g.recursos ?? {}).map((r) => r.src),
    ...g.escenas.flatMap((s) => (s.sfx ?? []).map((x) => x.archivo)),
  ].filter((x): x is string => Boolean(x));
}
