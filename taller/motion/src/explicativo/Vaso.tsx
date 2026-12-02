import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import tiempos from "../../public/explicativo/tiempos.json";

// Prototipo ENTRENAMIENTO · estilo "línea blanca + un acento rojo" (familia A de la investigación).
const FPS = 30;
const BLANCO = "#F2F0EA";
const GRIS = "#5c5c5c";
const ROJO = "#E5322D";
const TRAZO = 6;
const L = tiempos.lineas;
const f = (s: number) => Math.round(s * FPS);
const ease = Easing.bezier(0.33, 0, 0.2, 1);

// ventana de cada escena: desde su línea hasta el inicio de la siguiente
const escena = (i: number) => ({ ini: f(L[i].ini) - 6, fin: i + 1 < L.length ? f(L[i + 1].ini) - 6 : f(tiempos.total) });

const Dibuja: React.FC<{ d: string; t: number; color?: string; w?: number; fill?: string }> = ({ d, t, color = BLANCO, w = TRAZO, fill = "none" }) => (
  <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, t))} stroke={color} strokeWidth={w} fill={fill} strokeLinecap="round" strokeLinejoin="round" />
);

// ---------- piezas ----------
const Vaso: React.FC<{ x: number; y: number; s?: number; t: number; agua?: number; color?: string }> = ({ x, y, s = 1, t, agua = 1, color = BLANCO }) => {
  const w = 120, h = 160;
  const nivel = h * 0.7 * agua;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={`c${x}${y}`}><path d={`M ${-w / 2} ${-h} L ${-w / 2 + 14} 0 L ${w / 2 - 14} 0 L ${w / 2} ${-h} Z`} /></clipPath>
      <rect x={-w} y={-nivel} width={w * 2} height={nivel} fill={color} opacity={0.18 * Math.min(1, t * 1.5)} clipPath={`url(#c${x}${y})`} />
      <Dibuja d={`M ${-w / 2} ${-h} L ${-w / 2 + 14} 0 L ${w / 2 - 14} 0 L ${w / 2} ${-h}`} t={t} color={color} />
      <Dibuja d={`M ${-w / 2 + 6} ${-nivel} Q 0 ${-nivel - 8} ${w / 2 - 6} ${-nivel}`} t={t * 1.4 - 0.4} color={color} w={4} />
    </g>
  );
};

// persona de palitos; brazo derecho sostiene el vaso
const Persona: React.FC<{ x: number; y: number; t: number; brazo: number; inclina?: number; color?: string; cuerpo?: string; vaso?: boolean; temblor?: number; frame: number }> = ({ x, y, t, brazo, inclina = 0, color = BLANCO, cuerpo = BLANCO, vaso = true, temblor = 0, frame }) => {
  const tb = temblor * Math.sin(frame * 1.9) * 2.2;
  const a = ((brazo + tb) * Math.PI) / 180;
  const sx = 0, sy = -470, largo = 210;
  const hx = sx + Math.cos(a) * largo, hy = sy + Math.sin(a) * largo;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Dibuja d="M -70 0 L 0 -250 L 70 0" t={t * 2} color={cuerpo} />
      <g transform={`rotate(${inclina} 0 -250)`}>
        <Dibuja d="M 0 -250 L 0 -480" t={t * 2 - 0.3} color={cuerpo} />
        <circle cx={0} cy={-550} r={58} stroke={cuerpo} strokeWidth={TRAZO} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, t * 2 - 0.6))} />
        <Dibuja d="M 0 -470 L -60 -330" t={t * 2 - 0.5} color={cuerpo} />
        <Dibuja d={`M ${sx} ${sy} L ${hx} ${hy}`} t={t * 2 - 0.7} color={color} />
        {vaso && <Vaso x={hx + 10} y={hy + 20} s={0.55} t={t * 2 - 1} color={color === BLANCO ? BLANCO : color} />}
      </g>
    </g>
  );
};

const Reloj: React.FC<{ x: number; y: number; t: number; texto: string; vueltas: number; color?: string }> = ({ x, y, t, texto, vueltas, color = BLANCO }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={62} stroke={color} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, t * 2)} />
    <line x1={0} y1={0} x2={0} y2={-40} stroke={color} strokeWidth={5} strokeLinecap="round" transform={`rotate(${vueltas * 360})`} opacity={t > 0.3 ? 1 : 0} />
    <line x1={0} y1={0} x2={26} y2={0} stroke={color} strokeWidth={5} strokeLinecap="round" transform={`rotate(${vueltas * 30})`} opacity={t > 0.3 ? 1 : 0} />
    <text x={0} y={120} textAnchor="middle" fill={color} fontSize={46} fontWeight={700} fontFamily="Helvetica Neue, Arial" opacity={interpolate(t, [0.3, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>{texto}</text>
  </g>
);

const Etiqueta: React.FC<{ x: number; y: number; t: number; texto: string; color?: string; size?: number }> = ({ x, y, t, texto, color = BLANCO, size = 64 }) => (
  <text x={x} y={y + (1 - t) * 20} textAnchor="middle" fill={color} fontSize={size} fontWeight={800} fontFamily="Helvetica Neue, Arial" letterSpacing={-1} opacity={t}>{texto}</text>
);

// ---------- escenas ----------
const Escena: React.FC<{ i: number; lf: number; dur: number; frame: number }> = ({ i, lf, dur, frame }) => {
  const p = (a: number, b: number) => interpolate(lf, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const CX = 540, SUELO = 1380;
  switch (i) {
    case 0: return <Vaso x={CX} y={1150} s={2.2} t={p(0, 30)} agua={p(10, 40)} />;
    case 1: return (<g>
      <Vaso x={CX} y={1100} s={2.2} t={1} />
      <Dibuja d="M 340 1110 L 740 1110 M 380 1110 L 380 1170 M 700 1110 L 700 1170" t={p(0, 18)} />
      <Etiqueta x={CX} y={1300} t={p(8, 22)} texto="200 g" />
    </g>);
    case 2: return (<g>
      <Persona x={CX - 120} y={SUELO} t={p(0, 40)} brazo={-5} frame={frame} />
      <Reloj x={850} y={700} t={p(15, 40)} texto="1 min" vueltas={p(15, dur) * 0.2} />
    </g>);
    case 3: return (<g>
      <Persona x={CX - 120} y={SUELO} t={1} brazo={interpolate(lf, [0, 50], [-5, 12], { extrapolateRight: "clamp" })} color={interpolate(lf, [0, 25], [0, 1]) > 0.5 ? ROJO : BLANCO} temblor={p(10, 40)} frame={frame} />
      <Reloj x={850} y={700} t={1} texto="1 h" vueltas={0.2 + p(0, 40) * 2} />
    </g>);
    case 4: return (<g>
      <Persona x={CX - 120} y={SUELO} t={1} brazo={interpolate(lf, [0, 40], [12, 55], { extrapolateRight: "clamp", easing: ease })} inclina={interpolate(lf, [0, 40], [0, 24], { extrapolateRight: "clamp", easing: ease })} color={ROJO} cuerpo={ROJO} temblor={1} frame={frame} />
      <Reloj x={850} y={700} t={1} texto="24 h" vueltas={2.2 + p(0, 40) * 10} color={ROJO} />
    </g>);
    case 5: return (<g>
      <Vaso x={CX} y={1100} s={2.2} t={p(0, 20)} />
      <Etiqueta x={CX} y={1300} t={p(6, 18)} texto="200 g" />
      <Etiqueta x={CX} y={1400} t={p(14, 26)} texto="= siempre" color={GRIS} size={44} />
    </g>);
    case 6: {
      const b = p(5, dur - 5);
      return (<g>
        <Vaso x={CX} y={980 + b * 60} s={1.6} t={1} color={b > 0.55 ? ROJO : BLANCO} />
        <Dibuja d="M 240 1250 L 840 1250" t={1} color={GRIS} w={4} />
        <line x1={240} y1={1250} x2={240 + 600 * b} y2={1250} stroke={b > 0.55 ? ROJO : BLANCO} strokeWidth={10} strokeLinecap="round" />
        <Etiqueta x={240} y={1320} t={p(0, 10)} texto="1 min" size={38} color={GRIS} />
        <Etiqueta x={840} y={1320} t={p(0, 10)} texto="24 h" size={38} color={GRIS} />
      </g>);
    }
    case 7: return (<g>
      <Vaso x={CX} y={1150} s={2.2} t={1} color={ROJO} />
      <Etiqueta x={CX} y={1300} t={p(10, 26)} texto="PREOCUPACIONES" color={ROJO} size={62} />
    </g>);
    case 8: {
      const baja = p(8, 45);
      return (<g>
        <Dibuja d="M 560 1150 L 960 1150 M 600 1150 L 600 1380 M 920 1150 L 920 1380" t={p(0, 20)} />
        <Persona x={360} y={SUELO} t={1} brazo={interpolate(baja, [0, 1], [10, 70])} color={baja > 0.6 ? BLANCO : ROJO} cuerpo={BLANCO} vaso={baja < 0.85} frame={frame} />
        <Vaso x={760} y={1150} s={0.9} t={baja > 0.85 ? 1 : 0} color={ROJO} />
      </g>);
    }
    case 9: return (<g>
      <Dibuja d="M 560 1150 L 960 1150 M 600 1150 L 600 1380 M 920 1150 L 920 1380" t={1} />
      <Vaso x={760} y={1150} s={0.9} t={1} color={ROJO} />
      <Persona x={360} y={SUELO} t={1} brazo={interpolate(lf, [0, 30], [70, 80], { extrapolateRight: "clamp" })} vaso={false} frame={frame} />
      <Etiqueta x={360} y={720} t={p(10, 30)} texto="respira" color={GRIS} size={48} />
    </g>);
    case 10: return (<g>
      <Etiqueta x={CX} y={1000} t={p(0, 15)} texto="Guárdalo" size={110} />
      <Etiqueta x={CX} y={1110} t={p(8, 22)} texto="para el día que te pese." color={GRIS} size={54} />
      <Vaso x={CX} y={1380} s={1} t={p(12, 40)} color={ROJO} />
    </g>);
  }
  return null;
};

// subtítulo karaoke arriba (tiempos por palabra repartidos por longitud: NO medidos)
const Subtitulo: React.FC<{ frame: number }> = ({ frame }) => {
  const s = frame / FPS;
  const i = L.findIndex((l, k) => s >= l.ini - 0.15 && s < (k + 1 < L.length ? L[k + 1].ini - 0.15 : tiempos.total));
  if (i < 0) return null;
  const l = L[i];
  const pal = l.texto.split(" ");
  const tot = pal.reduce((a, w) => a + w.length + 1, 0);
  let acc = 0;
  const op = interpolate(frame, [f(l.ini) - 5, f(l.ini) + 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 330, left: 70, right: 70, textAlign: "center", fontFamily: "Helvetica Neue, Arial", fontWeight: 700, fontSize: 52, lineHeight: 1.2, opacity: op }}>
      {pal.map((w, k) => {
        const t0 = l.ini + ((l.fin - l.ini) * acc) / tot;
        acc += w.length + 1;
        const dicha = s >= t0;
        return <span key={k} style={{ color: dicha ? BLANCO : "#4a4a4a" }}>{w} </span>;
      })}
    </div>
  );
};

export const VasoExplicativo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = 1 + (frame / (tiempos.total * fps)) * 0.06;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #1c1c1c 0%, #0b0b0b 65%, #000 100%)" }} />
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          {L.map((_, i) => {
            const { ini, fin } = escena(i);
            if (frame < ini || frame >= fin + 8) return null;
            const lf = frame - ini;
            const op = interpolate(frame, [ini, ini + 6, fin, fin + 8], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const sc = spring({ frame: lf, fps, config: { damping: 200 }, from: 0.96, to: 1 });
            return (
              <g key={i} opacity={op} transform={`translate(540 1100) scale(${sc}) translate(-540 -1100)`}>
                <Escena i={i} lf={lf} dur={fin - ini} frame={frame} />
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
      <Subtitulo frame={frame} />
      <Audio src={staticFile("explicativo/voz.wav")} />
    </AbsoluteFill>
  );
};

export const DURACION_VASO = Math.ceil(tiempos.total * FPS);
