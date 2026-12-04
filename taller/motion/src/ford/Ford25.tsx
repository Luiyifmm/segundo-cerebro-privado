import React from "react";
import { AbsoluteFill, Audio, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import tiempos from "../../public/ford/tiempos.json";
import { Escena, Subtitulo, escena } from "./Ford";

// ENTRENAMIENTO 02-12 · Ford v2 «2,5D» (lo que describe Viegas): mismas escenas y anclas que la v1,
// más cámara con inercia, tres capas con paralaje, partículas, brillo de línea, 60 fps y desenfoque de movimiento.
// Las escenas siguen pensadas en fotogramas de 30 fps: t30 = fotograma60 / 2 (fraccionario).
const L = tiempos.lineas;
const FPS30 = 30;

// foco de cámara por escena: x, y (centro de la acción) y zoom
const FOCO: [number, number, number][] = [
  [540, 1150, 1.0], [540, 1250, 1.06], [540, 1180, 1.1], [620, 1150, 1.0], [560, 1250, 1.03],
  [380, 1120, 1.02], [700, 1230, 1.1], [540, 1200, 0.96], [540, 1180, 1.12], [540, 1100, 1.05],
  [460, 1250, 1.0], [700, 1260, 1.1], [540, 1060, 1.14], [540, 1330, 1.0], [540, 1180, 1.06],
];

// Cámara con inercia: cada cambio de escena empuja hacia el nuevo foco con un muelle algo elástico.
const camara = (t: number) => {
  let [x, y, z] = FOCO[0];
  for (let i = 1; i < L.length; i++) {
    const ini = escena(i).ini;
    if (t < ini - 2) break;
    const k = spring({ frame: t - ini + 2, fps: FPS30, config: { damping: 14, mass: 1.1, stiffness: 70 } });
    x += (FOCO[i][0] - FOCO[i - 1][0]) * k;
    y += (FOCO[i][1] - FOCO[i - 1][1]) * k;
    z += (FOCO[i][2] - FOCO[i - 1][2]) * k;
  }
  // respiración: deriva lenta para que nunca esté quieta
  x += Math.sin(t / 47) * 8;
  y += Math.cos(t / 61) * 6;
  return { x, y, z };
};

const PARTICULAS = new Array(70).fill(0).map((_, i) => ({
  x: random(`x${i}`) * 1400 - 160,
  y: random(`y${i}`) * 2300 - 190,
  prof: 0.25 + random(`z${i}`) * 1.5, // < 1 = fondo, > 1 = delante
  r: 1.5 + random(`r${i}`) * 3.5,
  vel: 0.15 + random(`v${i}`) * 0.5,
  fase: random(`f${i}`) * 100,
}));

const Particulas: React.FC<{ t: number; cam: { x: number; y: number }; delante: boolean }> = ({ t, cam, delante }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {PARTICULAS.filter((p) => (p.prof > 1) === delante).map((p, i) => {
      const px = p.x + (540 - cam.x) * p.prof * 0.5 + Math.sin((t + p.fase) / 40) * 12;
      const py = ((p.y - t * p.vel * p.prof + (1150 - cam.y) * p.prof * 0.5) % 2300 + 2300) % 2300 - 190;
      const op = (delante ? 0.1 : 0.16) * (0.6 + 0.4 * Math.sin((t + p.fase) / 23));
      return <circle key={i} cx={px} cy={py} r={p.r * (delante ? 2.2 : p.prof)} fill="#F2F0EA" opacity={op} style={delante ? { filter: "blur(3px)" } : undefined} />;
    })}
  </svg>
);

// Capa de escenas (la de la v1) colocada con la cámara y una leve inclinación 3D según la velocidad.
const Escenas: React.FC<{ t: number }> = ({ t }) => {
  const c = camara(t);
  const v = camara(t + 1);
  const vx = v.x - c.x, vy = v.y - c.y;
  const tx = (540 - c.x) * 0.6, ty = (1150 - c.y) * 0.6;
  const rotY = Math.max(-8, Math.min(8, -vx * 0.35));
  const rotX = Math.max(-6, Math.min(6, vy * 0.3));
  return (
    <AbsoluteFill style={{ transform: `perspective(1800px) translate(${tx}px, ${ty}px) scale(${c.z}) rotateY(${rotY}deg) rotateX(${rotX}deg)`, transformOrigin: "540px 1150px" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <filter id="brillo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feComponentTransfer in="b" result="b2"><feFuncA type="linear" slope="0.55" /></feComponentTransfer>
            <feMerge><feMergeNode in="b2" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="suelo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F2F0EA" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#F2F0EA" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* suelo: un halo bajo la acción para dar plano de apoyo */}
        <ellipse cx={540} cy={1400} rx={520} ry={70} fill="url(#suelo)" />
        <g filter="url(#brillo)">
          {L.map((_, i) => {
            const { ini, fin } = escena(i);
            if (t < ini || t >= fin + 8) return null;
            const lf = t - ini;
            const op = interpolate(t, [ini, ini + 6, fin, fin + 8], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const sc = spring({ frame: lf, fps: FPS30, config: { damping: 12, mass: 0.8 }, from: 0.9, to: 1 });
            return (
              <g key={i} opacity={op} transform={`translate(540 1100) scale(${sc}) translate(-540 -1100)`}>
                <Escena i={i} lf={lf} dur={fin - ini} frame={t} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Desenfoque de movimiento: 3 muestras dentro del obturador (180° a 60 fps), promediadas por opacidad.
const MUESTRAS = [-0.125, 0, 0.125];

export const FordExplicativo25: React.FC = () => {
  const f60 = useCurrentFrame();
  const t = f60 / 2;
  const cam = camara(t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${50 + (540 - cam.x) * 0.01}% ${55 + (1150 - cam.y) * 0.01}%, #1f1f1f 0%, #0b0b0b 62%, #000 100%)` }} />
      <Particulas t={t} cam={cam} delante={false} />
      {MUESTRAS.map((d, i) => (
        <AbsoluteFill key={d} style={{ opacity: 1 / (i + 1) }}>
          <Escenas t={t + d} />
        </AbsoluteFill>
      ))}
      <Particulas t={t} cam={cam} delante />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      <Subtitulo frame={t} />
      <Audio src={staticFile("ford/voz-sfx.wav")} />
    </AbsoluteFill>
  );
};

export const DURACION_FORD25 = Math.ceil(tiempos.total * 60);
