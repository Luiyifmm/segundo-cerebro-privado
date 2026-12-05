import React from "react";
import { AbsoluteFill, Img, interpolateColors, random, staticFile, useCurrentFrame } from "remotion";
import type { Fondo as TipoFondo } from "../guion/esquema.ts";
import type { LineaTiempo } from "../guion/tiempo.ts";
import { COLOR } from "../tema";
import { SIMETRICA, tramo } from "./animacion";

const TONOS: Record<TipoFondo, { base: string; luz: string }> = {
  tinta: { base: "#080A10", luz: "#1D2638" },
  ambar: { base: "#0C0807", luz: "#38251A" },
  acero: { base: "#070A0B", luz: "#1A2C30" },
};

export const Fondo: React.FC<{ linea: LineaTiempo }> = ({ linea }) => {
  const f = useCurrentFrame();
  let i = linea.escenas.findIndex((t) => f < t.desde + t.duracion);
  if (i < 0) i = linea.escenas.length - 1;
  const de = TONOS[linea.escenas[Math.max(0, i - 1)].escena.animacion?.fondo ?? "tinta"];
  const a = TONOS[linea.escenas[i].escena.animacion?.fondo ?? "tinta"];
  const p = tramo(f - linea.escenas[i].desde, 0, 30, SIMETRICA);
  const base = interpolateColors(p, [0, 1], [de.base, a.base]);
  const luz = interpolateColors(p, [0, 1], [de.luz, a.luz]);
  const x = 50 + Math.sin(f / 140) * 16, y = 38 + Math.cos(f / 190) * 9;
  return (
    <AbsoluteFill style={{ background: base }}>
      <AbsoluteFill style={{ background: `radial-gradient(1100px 1200px at ${x}% ${y}%, ${luz} 0%, transparent 70%)` }} />
    </AbsoluteFill>
  );
};

/** Viñeta + grano de película (el grano además evita bandas en los degradados oscuros). */
export const Acabado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 70% at 50% 46%, transparent 45%, ${COLOR.negro} 118%)` }} />
      <Img src={staticFile("texturas/grano.png")} style={{ position: "absolute", width: 1280, height: 2200, left: -200 * random(`x${f}`), top: -280 * random(`y${f}`), opacity: 0.07, mixBlendMode: "overlay" }} />
    </AbsoluteFill>
  );
};
