// Piezas comunes de los estilos de YouTube (estudio del 2026-12-03). Medidas sobre lienzo 1920×1080.
import React from "react";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const FUENTES: [string, string, string][] = [
  ["YTInter", "Inter.ttf", "100 900"],
  ["YTOswald", "Oswald.ttf", "200 700"],
  ["YTMono", "RobotoMono.ttf", "100 700"],
  ["YTSF", "SFPro.ttf", "100 900"],
];
if (typeof document !== "undefined") {
  const h = delayRender("fuentes youtube");
  Promise.all(
    FUENTES.map(([n, f, w]) => new FontFace(n, `url(${staticFile("fonts/youtube/" + f)})`, { weight: w }).load().then((x) => document.fonts.add(x))),
  ).then(() => continueRender(h));
}

/** segundos transcurridos dentro de la secuencia */
export const useT = () => useCurrentFrame() / useVideoConfig().fps;

export const suave = (t: number, ini: number, dur: number, curva = Easing.out(Easing.cubic)) =>
  interpolate(t, [ini, ini + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curva });

/** zoom lento continuo de toda una escena gráfica */
export const Empuje: React.FC<{ dur: number; hasta?: number; children: React.ReactNode }> = ({ dur, hasta = 1.07, children }) => {
  const t = useT();
  return <AbsoluteFill style={{ transform: `scale(${1 + (hasta - 1) * Math.min(1, t / dur)})` }}>{children}</AbsoluteFill>;
};

export const Vineta: React.FC<{ fuerza?: number }> = ({ fuerza = 0.35 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, rgba(0,0,0,${fuerza}) 100%)` }} />
);
