// Elenco de «La sala»: formas simples, contorno grueso, cara muy expresiva. Diseño propio, propuesta sin aprobar.
import React from "react";
import { Easing, interpolate } from "remotion";

export const TINTA = "#10111A";
export type Cara = "neutral" | "panico" | "sobrado" | "pensando" | "sorpresa" | "triste" | "feliz";
export type P = { t: number; cara?: Cara; habla?: boolean; mira?: number; lentes?: boolean };

const boca = (cx: number, cy: number, cara: Cara, habla: boolean, t: number) => {
  if (habla) {
    const a = 8 + Math.abs(Math.sin(t * 17) * 22 + Math.sin(t * 29) * 8);
    return <ellipse cx={cx} cy={cy} rx={cara === "panico" ? 30 : 24} ry={a} fill={TINTA} />;
  }
  const trazo = { fill: "none", stroke: TINTA, strokeWidth: 9, strokeLinecap: "round" as const };
  if (cara === "panico") return <path d={`M${cx - 34} ${cy} q12 -18 23 0 t23 0 t23 0`} {...trazo} />;
  if (cara === "sorpresa") return <circle cx={cx} cy={cy + 4} r={15} fill={TINTA} />;
  if (cara === "sobrado") return <path d={`M${cx - 28} ${cy + 4} q32 16 58 -16`} {...trazo} />;
  if (cara === "triste") return <path d={`M${cx - 26} ${cy + 10} q26 -24 52 0`} {...trazo} />;
  if (cara === "feliz") return <path d={`M${cx - 30} ${cy - 6} q30 36 60 0 z`} fill={TINTA} />;
  if (cara === "pensando") return <path d={`M${cx - 20} ${cy} l40 -7`} {...trazo} />;
  return <path d={`M${cx - 22} ${cy} h44`} {...trazo} />;
};

const ojo = (x: number, y: number, r: number, cara: Cara, t: number, mira: number, desfase = 0) => {
  const parpadeo = (t + desfase) % 3.4 < 0.11;
  if (parpadeo || cara === "feliz") return <path d={`M${x - r} ${y} q${r} ${cara === "feliz" ? -r : 4} ${2 * r} 0`} fill="none" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />;
  const tiembla = cara === "panico" ? Math.sin(t * 41 + x) * 3 : 0;
  const pupila = cara === "panico" ? r * 0.22 : cara === "sorpresa" ? r * 0.3 : r * 0.45;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={TINTA} strokeWidth={7} />
      <circle cx={x + mira * r * 0.4 + tiembla} cy={y + (cara === "pensando" ? -r * 0.35 : 0)} r={pupila} fill={TINTA} />
      {cara === "sobrado" && <path d={`M${x - r - 3} ${y} a${r + 3} ${r + 3} 0 0 1 ${2 * r + 6} 0 z`} fill="#6F55B5" stroke={TINTA} strokeWidth={7} />}
    </g>
  );
};

const cejas = (x1: number, x2: number, y: number, cara: Cara) => {
  const a = cara === "panico" || cara === "triste" ? -14 : cara === "pensando" ? 10 : 0;
  return <g stroke={TINTA} strokeWidth={9} strokeLinecap="round">
    <path d={`M${x1 - 22} ${y - a} L${x1 + 22} ${y + a}`} /><path d={`M${x2 - 22} ${y + (cara === "pensando" ? -a : a)} L${x2 + 22} ${y - a}`} />
  </g>;
};

const patas = (x1: number, x2: number, y: number) => <path d={`M${x1} ${y} v34 h-22 M${x2} ${y} v34 h22`} fill="none" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />;

/** Cada personaje vive en una caja de 400 × 500 con los pies en y = 480. */
export const Ansiedad: React.FC<P> = ({ t, cara = "panico", habla = false, mira = 0 }) => {
  const x = Math.sin(t * 33) * (habla ? 7 : 2.5);
  return <g transform={`translate(${x} 0)`}>
    {patas(170, 232, 444)}
    <path d="M200 40 L226 92 L262 74 L258 128 L296 134 L268 190 L292 250 L266 300 L288 362 L264 446 L138 446 L112 366 L136 306 L108 248 L134 190 L104 136 L142 128 L138 74 L174 92 Z" fill="#D7EE5B" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
    {cejas(160, 245, 150, cara)}{ojo(160, 208, 40, cara, t, mira)}{ojo(246, 202, 30, cara, t, mira, 0.9)}{boca(202, 308, cara, habla, t)}
    <path d={`M120 330 q-60 ${-20 + Math.sin(t * 20) * 14} -44 -96 M282 330 q60 ${-20 + Math.cos(t * 22) * 14} 44 -96`} fill="none" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
  </g>;
};

export const Ego: React.FC<P> = ({ t, cara = "sobrado", habla = false, mira = 0, lentes = true }) => (
  <g>
    {patas(145, 255, 444)}
    <path d="M52 150 Q200 112 348 150 L300 446 L100 446 Z" fill="#9B7BEA" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
    <path d="M136 342 Q200 420 264 342" fill="none" stroke="#F2C14E" strokeWidth={13} strokeDasharray="14 7" />
    <circle cx={200} cy={388} r={19} fill="#F2C14E" stroke={TINTA} strokeWidth={6} />
    {lentes ? <g>
      <path d="M104 196 h84 v22 q-8 34 -42 34 t-42 -34 z M212 196 h84 v22 q-8 34 -42 34 t-42 -34 z" fill={TINTA} />
      <path d="M90 196 h220" stroke={TINTA} strokeWidth={11} /><path d="M122 210 l22 0" stroke="#fff" strokeWidth={7} opacity={0.7} />
    </g> : <g>{cejas(152, 250, 182, cara)}{ojo(152, 220, 25, cara, t, mira)}{ojo(250, 220, 25, cara, t, mira)}</g>}
    {boca(200, 292, cara, habla, t)}
    <path d="M70 262 q-52 60 22 92 M330 262 q52 60 -22 92" fill="none" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
  </g>
);

export const Memoria: React.FC<P & { caja?: boolean }> = ({ t, cara = "neutral", habla = false, mira = 0, caja = true }) => (
  <g>
    {patas(160, 240, 444)}
    <path d="M200 70 C290 70 292 190 312 260 C362 450 270 448 200 448 C130 448 38 450 88 260 C108 190 110 70 200 70 Z" fill="#D9976B" stroke={TINTA} strokeWidth={10} />
    <circle cx={200} cy={62} r={34} fill="#E7E3DA" stroke={TINTA} strokeWidth={9} />
    {ojo(158, 188, 23, cara, t, mira)}{ojo(244, 188, 23, cara, t, mira)}
    <g fill="none" stroke={TINTA} strokeWidth={8}><circle cx={158} cy={188} r={39} /><circle cx={244} cy={188} r={39} /><path d="M197 188 h8" /></g>
    {boca(200, 256, cara, habla, t)}
    {caja && <g><path d="M84 316 h232 v118 h-232 z" fill="#B98F5C" stroke={TINTA} strokeWidth={9} /><path d="M72 292 h256 v30 h-256 z" fill="#CDA46F" stroke={TINTA} strokeWidth={9} />
      <text x={200} y={388} textAnchor="middle" fontFamily="SalaSans" fontWeight={800} fontSize={29} fill={TINTA}>VERGÜENZAS</text></g>}
  </g>
);

export const Curiosidad: React.FC<P> = ({ t, cara = "pensando", habla = false, mira = 0 }) => (
  <g transform={`translate(0 ${Math.sin(t * 3) * 5})`}>
    {patas(166, 234, 444)}
    <path d="M214 120 C226 196 314 252 314 338 C314 408 264 448 200 448 C136 448 86 408 86 338 C86 246 180 214 214 120 Z" fill="#74CDEB" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
    {ojo(166, 310, 27, cara, t, mira)}{ojo(240, 310, 27, cara, t, mira)}{boca(202, 376, cara, habla, t)}
    <g><path d="M312 360 L346 322" stroke={TINTA} strokeWidth={15} strokeLinecap="round" /><circle cx={362} cy={290} r={42} fill="rgba(255,255,255,.22)" stroke={TINTA} strokeWidth={11} /></g>
  </g>
);

/** Nico, el dueño de la sala. Caja de 600 × 600. */
export const Nico: React.FC<{ t: number; cara?: Cara; mira?: number }> = ({ t, cara = "neutral", mira = 0 }) => {
  const sube = Math.sin(t * 1.8) * 4;
  return <g transform={`translate(0 ${sube})`}>
    <path d="M70 600 C80 440 180 400 300 400 C420 400 520 440 530 600 Z" fill="#5B6478" stroke={TINTA} strokeWidth={10} />
    <path d="M200 420 Q300 510 400 420" fill="none" stroke={TINTA} strokeWidth={9} />
    <ellipse cx={300} cy={260} rx={150} ry={165} fill="#E9B592" stroke={TINTA} strokeWidth={10} />
    <path d="M148 250 C120 90 250 62 296 96 C340 54 490 90 452 252 C430 180 392 168 372 150 C320 190 210 188 190 160 C180 190 160 205 148 250 Z" fill="#2B2230" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
    {cejas(240, 362, 216, cara)}{ojo(240, 262, 27, cara, t, mira)}{ojo(362, 262, 27, cara, t, mira)}
    {boca(302, 350, cara, false, t)}
  </g>;
};

/** Entrada con rebote corto. */
export const salto = (f: number, desde = 0) => interpolate(f - desde, [0, 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
