import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// PROPUESTA 24-11 · reloj fino que gira deprisa («tiempo perdido»), visto en EarnEdits «Rulvas». Transparente.
export type RelojProps = { x?: number; y?: number; r?: number; vueltas?: number; color?: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const Reloj: React.FC<RelojProps> = ({ x = 850, y = 760, r = 115, vueltas = 6, color = "rgba(255,255,255,0.85)" }) => {
  const f = useCurrentFrame(), { durationInFrames, fps } = useVideoConfig(), t = f / fps, fin = durationInFrames / fps;
  const e = interpolate(t, [0, 0.3], [0, 1], clamp) * interpolate(t, [fin - 0.25, fin], [1, 0], clamp);
  // aguja de minutos: acelera y luego sigue rápida; horas a 1/12
  const p = interpolate(t, [0, fin], [0, 1], clamp), giro = 360 * vueltas * (p * p * 0.4 + p * 0.6);
  const marcas = Array.from({ length: 12 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ opacity: e }}>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${x},${y}) scale(${0.9 + 0.1 * e})`}>
          <circle r={r} fill="none" stroke={color} strokeWidth={3} />
          {marcas.map((i) => <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + (i % 3 === 0 ? 28 : 18)} stroke={color} strokeWidth={i % 3 === 0 ? 4 : 2} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={8} x2={0} y2={-r * 0.5} stroke={color} strokeWidth={6} strokeLinecap="round" transform={`rotate(${giro / 12})`} />
          <line x1={0} y1={12} x2={0} y2={-r * 0.8} stroke="#1E8BFF" strokeWidth={4} strokeLinecap="round" transform={`rotate(${giro})`} />
          <circle r={7} fill={color} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
