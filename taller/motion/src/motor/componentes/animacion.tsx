import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export const SUAVE = Easing.bezier(0.22, 0.8, 0.2, 1);   // salida larga, sin rebote
export const SIMETRICA = Easing.bezier(0.65, 0, 0.35, 1);

/** 0→1 entre dos fotogramas, siempre recortado. */
export const tramo = (f: number, a: number, b: number, easing = SUAVE) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

export const Aparece: React.FC<{ en: number; dur?: number; sube?: number; style?: React.CSSProperties; children: React.ReactNode }> =
  ({ en, dur = 22, sube = 26, style, children }) => {
    const p = tramo(useCurrentFrame(), en, en + dur);
    return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * sube}px)`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined }}>{children}</div>;
  };

/** Trazo SVG que se dibuja. */
export const Trazo: React.FC<React.SVGProps<SVGPathElement> & { p: number }> = ({ p, ...props }) =>
  p <= 0 ? null : <path fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} {...props} />;
