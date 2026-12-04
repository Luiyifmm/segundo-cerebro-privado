import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import tiempos from "../../public/ford/tiempos.json";

// ENTRENAMIENTO 02-12 · Explicativo «Henry Ford» · estilo 12 (línea blanca + acento rojo).
// Copia de las piezas de src/explicativo/Vaso.tsx. El rojo es SOLO la etiqueta de precio.
// Cada elemento entra 6 f antes de su palabra ancla (tiempos de WhisperX; 850/260 estimados).
const FPS = 30;
const BLANCO = "#F2F0EA";
const GRIS = "#5c5c5c";
const ROJO = "#E5322D";
const TRAZO = 6;
const FUENTE = "Helvetica Neue, Arial";
const L = tiempos.lineas;
const f = (s: number) => Math.round(s * FPS);
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CX = 540;
const SUELO = 1380;

export const escena = (i: number) => ({ ini: f(L[i].ini) - 6, fin: i + 1 < L.length ? f(L[i + 1].ini) - 6 : f(tiempos.total) });

// ---------- piezas ----------
const Dibuja: React.FC<{ d: string; t: number; color?: string; w?: number; fill?: string }> = ({ d, t, color = BLANCO, w = TRAZO, fill = "none" }) => (
  <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, t))} stroke={color} strokeWidth={w} fill={fill} strokeLinecap="round" strokeLinejoin="round" />
);

const Circulo: React.FC<{ cx: number; cy: number; r: number; t: number; color?: string; w?: number }> = ({ cx, cy, r, t, color = BLANCO, w = TRAZO }) => (
  <circle cx={cx} cy={cy} r={r} stroke={color} strokeWidth={w} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, t))} />
);

// Coche de línea (siempre la misma forma). (x, y) = suelo bajo el centro. Ancho 360 × s.
const Coche: React.FC<{ x: number; y: number; s?: number; t: number; giro?: number }> = ({ x, y, s = 1, t, giro = 0 }) => {
  const w = TRAZO / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Dibuja d="M -152 -42 L -180 -42 L -180 -95 L -100 -95 L -70 -170 L 60 -170 L 85 -95 L 180 -95 L 180 -42 L 152 -42" t={t * 1.3} w={w} />
      <Dibuja d="M -68 -42 L 68 -42" t={t * 1.3 - 0.2} w={w} />
      <Dibuja d="M -58 -155 L 50 -155 L 66 -108 L -78 -108 Z" t={t * 1.5 - 0.5} w={w * 0.66} />
      {[-110, 110].map((cx) => (
        <g key={cx} transform={`rotate(${giro} ${cx} -42)`}>
          <Circulo cx={cx} cy={-42} r={42} t={t * 1.6 - 0.5} w={w} />
          <Dibuja d={`M ${cx} -62 L ${cx} -22`} t={t * 2 - 1} w={w * 0.66} />
        </g>
      ))}
    </g>
  );
};

// Etiqueta de precio ROJA (el único acento). (x, y) = agujero.
const Precio: React.FC<{ x: number; y: number; s?: number; t: number; texto: string; rot?: number; op?: number }> = ({ x, y, s = 1, t, texto, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d="M 0 -18 L 40 -60 L 230 -60 L 230 60 L 40 60 Z" fill={ROJO} fillOpacity={0.18 * Math.min(1, t * 1.5)} stroke="none" />
    <Dibuja d="M 0 0 L 40 -60 L 230 -60 L 230 60 L 40 60 Z" t={t * 1.4} color={ROJO} w={TRAZO / s} />
    <Circulo cx={36} cy={0} r={9} t={t * 2 - 0.6} color={ROJO} w={4 / s} />
    <text x={140} y={22} textAnchor="middle" fill={ROJO} fontSize={60} fontWeight={800} fontFamily={FUENTE} letterSpacing={-1} opacity={interpolate(t, [0.4, 0.8], [0, 1], cl)}>{texto}</text>
  </g>
);

// Persona de palitos (sin objeto). Pies en (x, y). Altura ~610 × s.
const Persona: React.FC<{ x: number; y: number; t: number; s?: number; brazo?: number; color?: string }> = ({ x, y, t, s = 1, brazo = 70, color = BLANCO }) => {
  const a = (brazo * Math.PI) / 180;
  const hx = Math.cos(a) * 210, hy = -470 + Math.sin(a) * 210;
  const w = TRAZO / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Dibuja d="M -70 0 L 0 -250 L 70 0" t={t * 2} color={color} w={w} />
      <Dibuja d="M 0 -250 L 0 -480" t={t * 2 - 0.3} color={color} w={w} />
      <Circulo cx={0} cy={-550} r={58} t={t * 2 - 0.6} color={color} w={w} />
      <Dibuja d="M 0 -470 L -60 -330" t={t * 2 - 0.5} color={color} w={w} />
      <Dibuja d={`M 0 -470 L ${hx} ${hy}`} t={t * 2 - 0.7} color={color} w={w} />
    </g>
  );
};

const Reloj: React.FC<{ x: number; y: number; t: number; texto: string; vueltas: number; s?: number }> = ({ x, y, t, texto, vueltas, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Circulo cx={0} cy={0} r={62} t={t * 2} w={5} />
    <line x1={0} y1={0} x2={0} y2={-40} stroke={BLANCO} strokeWidth={5} strokeLinecap="round" transform={`rotate(${vueltas * 360})`} opacity={t > 0.3 ? 1 : 0} />
    <line x1={0} y1={0} x2={26} y2={0} stroke={BLANCO} strokeWidth={5} strokeLinecap="round" transform={`rotate(${vueltas * 30})`} opacity={t > 0.3 ? 1 : 0} />
    <text x={0} y={125} textAnchor="middle" fill={BLANCO} fontSize={50} fontWeight={800} fontFamily={FUENTE} opacity={interpolate(t, [0.3, 0.6], [0, 1], cl)}>{texto}</text>
  </g>
);

const Etiqueta: React.FC<{ x: number; y: number; t: number; texto: string; color?: string; size?: number }> = ({ x, y, t, texto, color = BLANCO, size = 64 }) => (
  <text x={x} y={y + (1 - t) * 20} textAnchor="middle" fill={color} fontSize={size} fontWeight={800} fontFamily={FUENTE} letterSpacing={-1} opacity={t}>{texto}</text>
);

// Edificio con cartel (empresas 1 y 2). (x, y) = suelo.
const Empresa: React.FC<{ x: number; y: number; t: number; n: string; puerta?: number }> = ({ x, y, t, n, puerta = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <Dibuja d="M -170 0 L -170 -330 L 170 -330 L 170 0" t={t * 1.3} />
    <Dibuja d="M -140 -420 L 140 -420 L 140 -350 L -140 -350 Z M -60 -350 L -60 -330 M 60 -350 L 60 -330" t={t * 1.5 - 0.3} w={4} />
    <text x={0} y={-370} textAnchor="middle" fill={BLANCO} fontSize={40} fontWeight={800} fontFamily={FUENTE} opacity={interpolate(t, [0.5, 0.9], [0, 1], cl)}>{`EMPRESA ${n}`}</text>
    <Dibuja d="M -50 0 L -50 -170 L 50 -170 L 50 0" t={t * 1.6 - 0.6} w={4} />
    {/* hoja de la puerta: 0 = abierta (de canto), 1 = cerrada */}
    <line x1={-50} y1={0} x2={-50 + 100 * puerta} y2={0} stroke={BLANCO} strokeWidth={0} />
    <rect x={-50} y={-170} width={100 * puerta} height={170} fill={BLANCO} opacity={0.18 * puerta} />
  </g>
);

// Cinta de montaje. (y) = superficie.
const Cinta: React.FC<{ y: number; t: number; x0?: number; x1?: number; avance?: number }> = ({ y, t, x0 = 140, x1 = 940, avance = 0 }) => {
  const rodillos = [];
  for (let x = x0 + 40; x < x1 - 20; x += 80) rodillos.push(x);
  return (
    <g>
      <Dibuja d={`M ${x0} ${y} L ${x1} ${y} M ${x0} ${y + 46} L ${x1} ${y + 46}`} t={t * 1.3} />
      {rodillos.map((x) => (
        <g key={x} transform={`rotate(${avance * 2} ${x} ${y + 23})`}>
          <Circulo cx={x} cy={y + 23} r={16} t={t * 1.6 - 0.4} w={4} />
          <line x1={x} y1={y + 9} x2={x} y2={y + 37} stroke={BLANCO} strokeWidth={3} opacity={t > 0.7 ? 1 : 0} />
        </g>
      ))}
    </g>
  );
};

// ---------- escenas ----------
export const Escena: React.FC<{ i: number; lf: number; dur: number; frame: number }> = ({ i, lf, dur, frame }) => {
  const p = (a: number, b: number) => interpolate(lf, [a, b], [0, 1], { ...cl, easing: ease });
  // a(s): entra 6 f antes de la palabra ancla que se dice en el segundo s
  const a = (s: number, d = 18) => interpolate(frame, [f(s) - 6, f(s) - 6 + d], [0, 1], { ...cl, easing: ease });
  switch (i) {
    case 0: return (<g>
      <Etiqueta x={CX} y={660} t={a(0.49, 12)} texto="HENRY FORD" color={GRIS} size={46} />
      <Etiqueta x={CX} y={860} t={a(1.24, 6)} texto="NO" size={190} />
      <Coche x={CX} y={1400} s={2.2} t={a(1.96, 30)} />
    </g>);
    case 1: return (<g>
      <Coche x={CX} y={1240} s={1.8} t={1} />
      <Cinta y={1260} t={a(4.06, 20)} />
      <Dibuja d="M 160 1360 L 920 1220" t={a(4.5, 10)} color={BLANCO} w={10} />
    </g>);
    case 2: {
      const cae = a(7.06, 14);
      return (<g transform={`translate(0 ${cae * 260}) rotate(${cae * 14} ${CX} ${SUELO})`} opacity={1 - cae * 0.75}>
        <Empresa x={CX} y={SUELO} t={a(5.78, 26)} n="1" />
        <Dibuja d="M 560 1050 L 520 1130 L 575 1190 L 530 1290" t={a(7.06, 8)} w={5} />
      </g>);
    }
    case 3: {
      const sale = a(9.18, 16);
      return (<g>
        <Empresa x={CX + 120} y={SUELO} t={a(8.3, 24)} n="2" puerta={interpolate(frame, [f(9.18) + 6, f(9.18) + 10], [0, 1], cl)} />
        <Persona x={CX + 120 - sale * 420} y={SUELO} s={0.36} t={interpolate(frame, [f(8.3) + 8, f(8.3) + 28], [0, 1], cl)} brazo={80} />
      </g>);
    }
    case 4: return (<g>
      <Coche x={CX} y={1400} s={2.2} t={a(11.34, 24)} />
      <Dibuja d="M 676 1026 L 720 1090" t={a(12.46, 6)} color={ROJO} w={4} />
      <Precio x={720} y={1110} s={0.9} rot={18} t={a(12.46, 12)} texto="$$$" />
    </g>);
    case 5: return (<g>
      <Persona x={280} y={SUELO} t={p(0, 26)} brazo={75} />
      <Coche x={720} y={SUELO} s={1.1} t={1} />
      <Precio x={926} y={1282} s={0.5} rot={35} t={1} texto="$$$" />
      <Etiqueta x={280} y={700} t={a(15.29, 10)} texto="?" size={150} />
    </g>);
    case 6: return (<g>
      <Persona x={280} y={SUELO} t={1} brazo={-30} />
      <Coche x={720} y={SUELO} s={1.1} t={1} />
      <Precio x={926} y={1282} s={0.5} rot={35} t={1} texto="$$$" />
      <Dibuja d="M 1000 1060 L 1000 1240 M 960 1200 L 1000 1240 L 1040 1200" t={a(17.31, 14)} w={8} />
    </g>);
    case 7: {
      const av = Math.max(0, frame - (f(18.93) - 6));
      return (<g>
        {[300, 540, 780].map((x) => <Persona key={x} x={x} y={1080} s={0.42} t={a(20.19, 18)} brazo={20} />)}
        <Cinta y={1300} t={a(18.93, 14)} x0={60} x1={1020} avance={av} />
        <g opacity={a(18.93, 10)}>
          {[0, 1, 2, 3].map((k) => {
            const x = ((k * 300 + av * 6) % 1200) - 100;
            return <Coche key={k} x={x} y={1300} s={0.55} t={1} />;
          })}
        </g>
      </g>);
    }
    case 8: {
      const rapido = a(24.11, 10);
      const lento = interpolate(frame, [f(22.77) - 6, f(24.11)], [0, 0.6], cl);
      const v = lento + interpolate(frame, [f(24.11) - 6, f(24.11) + 40], [0, 9], { ...cl, easing: ease });
      return (<g>
        <Reloj x={CX} y={1050} s={2.4} t={a(22.77, 16)} texto="" vueltas={v} />
        <Etiqueta x={CX} y={1460} t={a(22.77, 12) * (1 - rapido)} texto="12 h" size={110} color={GRIS} />
        <Etiqueta x={CX} y={1460} t={rapido} texto="1,5 h" size={130} />
      </g>);
    }
    case 9: {
      const baja = interpolate(frame, [f(27.6) - 6, f(27.6) + 30], [0, 1], { ...cl, easing: ease });
      const n = Math.round(850 - 590 * baja);
      return (<g>
        <Coche x={CX} y={900} s={1} t={p(0, 20)} />
        <Precio x={CX - 230 * (1.6 - 0.6 * baja) / 2} y={1260} s={1.6 - 0.6 * baja} t={a(26.0, 14)} texto={`${n} $`} />
      </g>);
    }
    case 10: return (<g>
      <Etiqueta x={CX} y={700} t={a(30.74, 12)} texto="1914" color={GRIS} size={56} />
      <Persona x={360} y={SUELO} s={0.8} t={a(31.98, 22)} brazo={-10} />
      <g opacity={a(31.98, 18)}>
        <Dibuja d="M 520 960 L 660 960 L 660 1030 L 520 1030 Z" t={a(31.98, 18)} w={5} />
        <text x={590} y={1010} textAnchor="middle" fill={BLANCO} fontSize={44} fontWeight={800} fontFamily={FUENTE}>$</text>
      </g>
      <Etiqueta x={CX} y={1560} t={a(32.96, 10)} texto="5 $ / día" size={120} />
    </g>);
    case 11: {
      const cae = a(36.11, 22);
      const anda = a(36.11, 18);
      const sube = a(36.65, 12);
      return (<g>
        <Coche x={680} y={SUELO} s={1.4} t={1} />
        <Precio x={940 + cae * 30} y={1250 + cae * 380} s={0.55} rot={35 + cae * 60} t={1} texto="$$$" op={1 - cae} />
        <g opacity={1 - sube}><Persona x={180 + anda * 260} y={SUELO} s={0.7} t={p(0, 20)} brazo={70} /></g>
        <g opacity={sube}><Circulo cx={680} cy={1240 - 20 * (1 - sube)} r={26} t={1} /></g>
      </g>);
    }
    case 12: return (<g>
      <Etiqueta x={CX} y={1050} t={p(0, 12)} texto="INVENTAR" color={GRIS} size={130} />
      <Dibuja d="M 170 1010 L 910 1010" t={a(39.29, 10)} w={10} />
    </g>);
    case 13: return (<g>
      <Coche x={CX} y={1400} s={2.2} t={p(0, 24)} />
      <Etiqueta x={CX} y={1560} t={a(41.43, 12)} texto="ABARATAR" size={110} />
    </g>);
    case 14: return (<g>
      <Etiqueta x={CX} y={1000} t={a(44.05, 12)} texto="Guárdalo" size={120} />
      <Etiqueta x={CX} y={1110} t={a(44.47, 16)} texto="para tu próxima idea." color={GRIS} size={54} />
      <Coche x={CX} y={1420} s={0.8} t={a(44.6, 30)} />
    </g>);
  }
  return null;
};

// Subtítulo karaoke arriba: tiempos por palabra MEDIDOS (WhisperX); 850/260 estimados.
export const Subtitulo: React.FC<{ frame: number }> = ({ frame }) => {
  const s = frame / FPS;
  const i = L.findIndex((l, k) => s >= l.ini - 0.15 && s < (k + 1 < L.length ? L[k + 1].ini - 0.15 : tiempos.total));
  if (i < 0) return null;
  const l = L[i];
  const op = interpolate(frame, [f(l.ini) - 5, f(l.ini) + 2], [0, 1], cl);
  return (
    <div style={{ position: "absolute", top: 330, left: 70, right: 70, textAlign: "center", fontFamily: FUENTE, fontWeight: 700, fontSize: 52, lineHeight: 1.2, opacity: op }}>
      {l.palabras.map((w, k) => <span key={k} style={{ color: s >= w.ini ? BLANCO : "#4a4a4a" }}>{w.t} </span>)}
    </div>
  );
};

export const FordExplicativo: React.FC = () => {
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
            const op = interpolate(frame, [ini, ini + 6, fin, fin + 8], [0, 1, 1, 0], cl);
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
      <Audio src={staticFile("ford/voz.wav")} />
    </AbsoluteFill>
  );
};

export const DURACION_FORD = Math.ceil(tiempos.total * FPS);
