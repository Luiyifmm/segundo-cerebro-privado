import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Camara as Tipo } from "../guion/esquema.ts";
import { SIMETRICA, tramo } from "./animacion";

/** Movimiento lento y continuo durante toda la escena. */
export const Camara: React.FC<{ tipo: Tipo; duracion: number; children: React.ReactNode }> = ({ tipo, duracion, children }) => {
  const f = useCurrentFrame();
  const p = tramo(f, 0, duracion, SIMETRICA) * 0.4 + (f / duracion) * 0.6;
  const t = {
    acercar: `scale(${1 + 0.07 * p})`,
    alejar: `scale(${1.08 - 0.07 * p})`,
    deriva: `translate(${-14 + 28 * p}px, ${10 - 20 * p}px) scale(1.025)`,
    fija: "none",
  }[tipo];
  return <AbsoluteFill style={{ transform: t, transformOrigin: "50% 45%" }}>{children}</AbsoluteFill>;
};
