// Prueba del estilo «historia» (AMIN_1203_01, 0:56-1:16). Muñeco articulado y escenarios en 3D proyectado a SVG. Paleta 60-30-10.
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, Easing, interpolate, OffthreadVideo, registerRoot, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import PAL from "./historia-palabras.json";
const F = "H";
if (typeof document !== "undefined") {
  const h = delayRender("f");
  Promise.all([["Medium", "500"], ["Bold", "700"], ["ExtraBold", "800"]].map(([f, w]) => new FontFace(F, `url(${staticFile(`fonts/youtube/Montserrat-${f}.ttf`)})`, { weight: w }).load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
}
const N = "#F2661A", NC = "#FF8A2B", P = "#0C2A33", PO = "#06141A", C = "#FFF1DC";

// ---------- mini 3D ----------
type V = [number, number, number];
type Cam = { p: V; yaw: number; pitch: number; f?: number };
type It = { z: number; el: (k: string) => React.ReactNode };
const rot = (c: Cam, v: V): V => {
  const x = v[0] - c.p[0], y = v[1] - c.p[1], z = v[2] - c.p[2];
  const a = Math.cos(c.yaw), b = Math.sin(c.yaw), X = x * a - z * b, Z = x * b + z * a;
  const d = Math.cos(c.pitch), e = Math.sin(c.pitch);
  return [X, y * d + Z * e, Z * d - y * e];
};
const pr = (c: Cam, v: V) => { const [x, y, z] = rot(c, v); const f = c.f ?? 1500, zz = Math.max(z, 0.15); return { x: 960 + (f * x) / zz, y: 540 - (f * y) / zz, z, s: f / zz }; };
const mix = (h: string, k: number) => { const n = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const t = k > 0 ? 255 : 0, q = Math.abs(k); return `rgb(${n.map((v) => Math.round(v + (t - v) * q)).join(",")})`; };
const quad = (c: Cam, pts: V[], fill: string, o = 1, bias = 0): It => {
  const q = pts.map((p) => pr(c, p));
  return { z: q.reduce((s, p) => s + p.z, 0) / q.length + bias, el: (k) => <polygon key={k} points={q.map((p) => `${p.x},${p.y}`).join(" ")} fill={fill} opacity={o} stroke={fill} strokeWidth={1} /> };
};
const box = (c: Cam, [x, y, z]: V, [w, h, d]: V, col: string, bias = 0): It[] => {
  const X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2];
  const r: It[] = [quad(c, [[X[0], Y[0], Z[0]], [X[1], Y[0], Z[0]], [X[1], Y[1], Z[0]], [X[0], Y[1], Z[0]]], col, 1, bias)];
  if (c.p[0] < X[0]) r.push(quad(c, [[X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[0], Y[1], Z[1]], [X[0], Y[1], Z[0]]], mix(col, -0.35), 1, bias));
  if (c.p[0] > X[1]) r.push(quad(c, [[X[1], Y[0], Z[0]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[1], Y[1], Z[0]]], mix(col, -0.35), 1, bias));
  if (c.p[1] > Y[1]) r.push(quad(c, [[X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]], mix(col, 0.22), 1, bias - 0.001));
  return r;
};
const ball = (c: Cam, p: V, r: number, col: string, o = 1, bias = 0): It => { const q = pr(c, p); return { z: q.z + bias, el: (k) => <g key={k} opacity={o}><circle cx={q.x} cy={q.y} r={r * q.s} fill={mix(col, -0.28)} /><circle cx={q.x - r * q.s * 0.16} cy={q.y - r * q.s * 0.18} r={r * q.s * 0.76} fill={col} /><circle cx={q.x - r * q.s * 0.34} cy={q.y - r * q.s * 0.38} r={r * q.s * 0.28} fill={mix(col, 0.4)} opacity={0.7} /></g> }; };
const limb = (c: Cam, a: V, b: V, r: number, col: string, bias = 0): It => { const p = pr(c, a), q = pr(c, b), w = r * (p.s + q.s); return { z: (p.z + q.z) / 2 + bias, el: (k) => <g key={k} strokeLinecap="round"><line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={mix(col, -0.3)} strokeWidth={w} /><line x1={p.x - w * 0.1} y1={p.y - w * 0.06} x2={q.x - w * 0.1} y2={q.y - w * 0.06} stroke={col} strokeWidth={w * 0.68} /><line x1={p.x - w * 0.22} y1={p.y - w * 0.1} x2={q.x - w * 0.22} y2={q.y - w * 0.1} stroke={mix(col, 0.35)} strokeWidth={w * 0.18} opacity={0.6} /></g> }; };
const shadow = (c: Cam, [x, y, z]: V, r: number): It => quad(c, Array.from({ length: 18 }, (_, i) => [x + Math.cos((i / 18) * 6.283) * r, y + 0.005, z + Math.sin((i / 18) * 6.283) * r * 0.7] as V), "#000", 0.34, 0.9);
const Mundo: React.FC<{ atras?: It[]; items: It[]; style?: React.CSSProperties; children?: React.ReactNode }> = ({ atras = [], items, style, children }) => (
  <AbsoluteFill style={style}><svg width={1920} height={1080}>{atras.map((i, n) => i.el("a" + n))}{[...items].filter((i) => i.z > 0.2).sort((a, b) => b.z - a.z).map((i, n) => i.el("i" + n))}{children}</svg></AbsoluteFill>
);

// ---------- protagonista ----------
const PIEL = "#E3A57C", PELO = "#2A1A12", ROPA = "#14505F", PANT = "#10222A";
const figura = (c: Cam, [x, y, z]: V, t: number, pose: "quieto" | "movil" | "saluda" | "festeja", alegre = 1): It[] => {
  const b = Math.sin(t * 3.1) * 0.012;
  const cad: V = [x, y + 0.86 + b * 0.5, z], pec: V = [x, y + 1.36 + b, z], cab: V = [x, y + 1.72 + b, z - 0.02];
  const hi: V = [x - 0.23, y + 1.37 + b, z], hd: V = [x + 0.23, y + 1.37 + b, z];
  let mi: V = [x - 0.36, y + 0.82, z], md: V = [x + 0.36, y + 0.82, z], ci: V = [x - 0.34, y + 1.08, z], cd: V = [x + 0.34, y + 1.08, z];
  if (pose === "movil") { cd = [x + 0.38, y + 1.12, z - 0.14]; md = [x + 0.19, y + 1.34 + b, z - 0.36]; }
  if (pose === "saluda") { cd = [x + 0.46, y + 1.32, z]; md = [x + 0.5 + Math.sin(t * 9) * 0.09, y + 1.68, z - 0.05]; }
  if (pose === "festeja") { const s = Math.sin(t * 8) * 0.04; ci = [x - 0.46, y + 1.5, z]; mi = [x - 0.52, y + 1.86 + s, z - 0.06]; cd = [x + 0.46, y + 1.5, z]; md = [x + 0.52, y + 1.86 - s, z - 0.06]; }
  const L: It[] = [shadow(c, [x, y, z], 0.42),
    limb(c, [x - 0.14, y + 0.86, z], [x - 0.17, y + 0.46, z - 0.02], 0.082, PANT), limb(c, [x - 0.17, y + 0.46, z - 0.02], [x - 0.18, y + 0.08, z], 0.068, PANT), limb(c, [x - 0.18, y + 0.06, z], [x - 0.21, y + 0.05, z - 0.16], 0.062, C, -0.02),
    limb(c, [x + 0.14, y + 0.86, z], [x + 0.17, y + 0.46, z - 0.02], 0.082, PANT), limb(c, [x + 0.17, y + 0.46, z - 0.02], [x + 0.18, y + 0.08, z], 0.068, PANT), limb(c, [x + 0.18, y + 0.06, z], [x + 0.21, y + 0.05, z - 0.16], 0.062, C, -0.02),
    limb(c, cad, pec, 0.2, ROPA, 0.01), limb(c, [x, y + 1.45 + b, z], [x, y + 1.55 + b, z], 0.06, PIEL, 0.03),
    limb(c, hi, ci, 0.075, ROPA), limb(c, ci, mi, 0.058, ROPA), ball(c, mi, 0.07, PIEL, 1, -0.02),
    limb(c, hd, cd, 0.075, ROPA, -0.03), limb(c, cd, md, 0.058, ROPA, -0.04), ball(c, md, 0.07, PIEL, 1, -0.06),
    ball(c, cab, 0.2, PIEL, 1, -0.05),
  ];
  for (const [dx, dy, r] of [[-0.14, 0.12, 0.085], [-0.06, 0.18, 0.095], [0.05, 0.19, 0.095], [0.14, 0.13, 0.085], [0, 0.15, 0.11]]) L.push(ball(c, [cab[0] + dx, cab[1] + dy, cab[2] - 0.07], r, PELO, 1, -0.09));
  const h = pr(c, cab), u = 0.2 * h.s;
  L.push({ z: h.z - 0.2, el: (k) => <g key={k}>{[-0.36, 0.36].map((d) => <g key={d}><ellipse cx={h.x + d * u} cy={h.y - 0.05 * u} rx={u * 0.11} ry={u * 0.15} fill="#1b100b" /><circle cx={h.x + d * u - u * 0.03} cy={h.y - 0.11 * u} r={u * 0.035} fill="#fff" /><path d={`M ${h.x + d * u - u * 0.18} ${h.y - u * (0.34 + (alegre < 0 ? (d > 0 ? 0.08 : -0.04) : 0))} L ${h.x + d * u + u * 0.18} ${h.y - u * (0.34 + (alegre < 0 ? (d > 0 ? -0.04 : 0.08) : 0))}`} stroke={PELO} strokeWidth={u * 0.08} strokeLinecap="round" /></g>)}<path d={`M ${h.x - u * 0.32} ${h.y + u * 0.38} Q ${h.x} ${h.y + u * (0.38 + 0.34 * alegre)} ${h.x + u * 0.32} ${h.y + u * 0.38}`} stroke="#6b2a1a" strokeWidth={u * 0.09} fill="none" strokeLinecap="round" /></g> });
  if (pose === "movil") L.push(...box(c, [md[0], md[1] + 0.09, md[2] - 0.04], [0.12, 0.22, 0.03], "#111", -0.1));
  return L;
};
const tripode = (c: Cam, [x, y, z]: V): It[] => [limb(c, [x, y + 0.9, z], [x - 0.25, y, z - 0.1], 0.022, "#1a1a1a"), limb(c, [x, y + 0.9, z], [x + 0.25, y, z - 0.1], 0.022, "#1a1a1a"), limb(c, [x, y + 0.9, z], [x, y, z + 0.25], 0.022, "#1a1a1a"), limb(c, [x, y + 0.9, z], [x, y + 1.18, z], 0.022, "#222"), ...box(c, [x, y + 1.32, z], [0.18, 0.3, 0.05], "#15191c"), ball(c, [x, y + 1.43, z + 0.05], 0.022, NC)];

// ---------- escenarios ----------
const sala = (c: Cam, pared: string, suelo: string, w = 4, fondo = 3.2, alto = 3.4): It[] => {
  const a: It[] = [quad(c, [[-w, 0, fondo], [w, 0, fondo], [w, alto, fondo], [-w, alto, fondo]], pared), quad(c, [[-w, 0, -3], [-w, 0, fondo], [-w, alto, fondo], [-w, alto, -3]], mix(pared, -0.25)), quad(c, [[w, 0, -3], [w, 0, fondo], [w, alto, fondo], [w, alto, -3]], mix(pared, -0.32)), quad(c, [[-w, 0, -3], [w, 0, -3], [w, 0, fondo], [-w, 0, fondo]], suelo)];
  for (let i = -w; i <= w; i += 0.5) a.push(quad(c, [[i, 0.002, -3], [i + 0.012, 0.002, -3], [i + 0.012, 0.002, fondo], [i, 0.002, fondo]], "#000", 0.22));
  return a;
};
const lin = (t: number, a: number, b: number, u: number, v: number, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [u, v], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const pop = (t: number, a: number) => lin(t, a, a + 0.35, 0, 1, Easing.out(Easing.back(2.2)));
const rnd = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 47.3) * 43758.5453; return s - Math.floor(s); };
const Luz: React.FC<{ x: number; y: number; r: number; col: string; o: number }> = ({ x, y, r, col, o }) => <AbsoluteFill style={{ background: `radial-gradient(${r}px ${r}px at ${x}px ${y}px, ${col}, transparent 70%)`, opacity: o, mixBlendMode: "screen" }} />;

const Estudio: React.FC<{ t: number }> = ({ t }) => {
  const o = lin(t, 0, 4.4, -0.3, 0.14), d = lin(t, 0, 4.4, 5.6, 4.3);
  const c: Cam = { p: [Math.sin(o) * d, 1.5, -Math.cos(o) * d], yaw: -o, pitch: 0.025, f: 1350 };
  const m = pop(t, 2.41);
  const L = figura(c, [0, 0, 0], t, t > 2.4 ? "saluda" : "quieto");
  for (const s of [-1, 1]) L.push(...box(c, [s * 1.9, 1.2, 1.4], [0.09, 2.4, 0.09], NC));
  return (<><Mundo atras={sala(c, "#3a1a0c", "#1d1210")} items={L}>{m > 0 && <g transform={`translate(960 590) scale(${0.7 + 0.3 * m}) translate(-960 -590)`} opacity={Math.min(1, m)} stroke={C} strokeWidth={9} fill="none">{[[610, 300, 1, 1], [1310, 300, -1, 1], [610, 960, 1, -1], [1310, 960, -1, -1]].map(([x, y, a, b]) => <path key={`${x}${y}`} d={`M ${x} ${y + 80 * b} V ${y} H ${x + 80 * a}`} />)}</g>}</Mundo>
    <div style={{ position: "absolute", left: 110, top: 330, fontFamily: F, color: C, opacity: lin(t, 0.8, 1.2, 0, 1) }}><div style={{ fontSize: 40, fontWeight: 700, color: NC, letterSpacing: 8 }}>PIEZA 2</div><div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, opacity: lin(t, 2.4, 2.8, 0, 1) }}>ESTÉTICA<br />VISUAL</div></div></>);
};

const Cuarto: React.FC<{ t: number }> = ({ t }) => {
  const c: Cam = { p: [lin(t, 4.3, 11, -0.9, 0.35), lin(t, 4.3, 11, 1.9, 1.7), lin(t, 4.3, 11, -6.4, -5.3)], yaw: lin(t, 4.3, 11, 0.13, -0.05), pitch: 0.035, f: 1380 };
  const L: It[] = [...figura(c, [0.35, 0, 0], t, "quieto", t > 9.2 ? -0.8 : 1)];
  // sofá, planta, lámpara: «el lugar más lindo»
  L.push(...box(c, [-2.2, 0.35, 2.2], [1.9, 0.45, 0.8], "#14505F"), ...box(c, [-2.2, 0.8, 2.62], [1.9, 0.55, 0.2], "#14505F"), ...box(c, [2.5, 0.28, 1.9], [0.45, 0.55, 0.45], "#B4501A"));
  for (let i = 0; i < 9; i++) L.push(ball(c, [2.5 + (rnd(i, 1) - 0.5) * 0.7, 0.75 + rnd(i, 2) * 0.8, 1.9 + (rnd(i, 3) - 0.5) * 0.4], 0.2, "#2f6b52"));
  for (const [x, y, w, h] of [[-2.4, 2.3, 0.9, 0.7], [-1.1, 2.55, 0.6, 0.8], [1.5, 2.4, 1, 0.7]]) L.push(...box(c, [x, y, 3.12], [w + 0.12, h + 0.12, 0.06], C), ...box(c, [x, y, 3.07], [w, h, 0.04], "#C65A17", -0.02));
  const colores = [NC, "#FFC067", C, "#14505F", "#d9461b", "#2f8f9a"];
  for (let i = 0; i < 170; i++) {
    const a = 8.05 + rnd(i, 9) * 1.9; const m = pop(t, a); if (m <= 0) continue;
    let x = (rnd(i, 1) - 0.5) * 7, y = 0.1 + rnd(i, 2) * 2.9, z = -0.4 + rnd(i, 3) * 3.4;
    if (Math.abs(x - 0.35) < 0.75 && z < 0.8) z = 1.4 + rnd(i, 4) * 1.6;
    y += (1 - Math.min(1, m)) * 1.2; const col = colores[i % colores.length], s = (0.09 + rnd(i, 5) * 0.17) * m;
    if (i % 3 === 0) L.push(...box(c, [x, y, z], [s * 2, s * 2.3, s], col)); else if (i % 3 === 1) L.push(ball(c, [x, y, z], s, col)); else L.push(limb(c, [x, y, z], [x + 0.06, y + s * 3, z], s * 0.45, col), ball(c, [x + 0.07, y + s * 3.4, z], s * 0.8, colores[(i + 2) % 6]));
  }
  const bn = lin(t, 10.25, 10.5, 0, 1), x = pop(t, 10.2), n = Math.round(lin(t, 8.2, 10.1, 3, 4500, Easing.in(Easing.quad)));
  return (<><Mundo style={{ filter: `grayscale(${bn}) brightness(${1 - 0.28 * bn})`, transform: `translate(${t > 10.2 && t < 10.55 ? Math.sin(t * 90) * 16 : 0}px,0)` }} atras={sala(c, "#8a3c12", "#4a2616")} items={L} />
    <Luz x={600} y={200} r={900} col="#ffb45c" o={0.35 * (1 - bn)} />
    {t > 8.2 && <div style={{ position: "absolute", right: 90, top: 250, textAlign: "right", fontFamily: F, color: C, textShadow: "0 0 18px #000, 0 0 50px #000, 0 5px 24px #000" }}><div style={{ fontSize: 150, fontWeight: 800 }}>{n.toLocaleString("de-DE")}</div><div style={{ fontSize: 38, fontWeight: 700, color: NC }}>decoraciones</div></div>}
    {x > 0 && <svg width={1920} height={1080} style={{ position: "absolute", filter: "drop-shadow(0 0 30px rgba(242,102,26,.9))" }}><g transform={`translate(960 590) scale(${2 - Math.min(1, x)}) translate(-960 -590)`} stroke={NC} strokeWidth={74} strokeLinecap="round" opacity={Math.min(1, x)}><path d="M720 350 L1200 830" /><path d="M1200 350 L720 830" /></g></svg>}</>);
};

const Rec: React.FC<{ t: number }> = ({ t }) => <div style={{ position: "absolute", right: 80, top: 250, display: "flex", gap: 16, alignItems: "center", fontFamily: F, fontWeight: 800, fontSize: 44, color: C }}><div style={{ width: 30, height: 30, borderRadius: 99, background: "#ff3b30", opacity: Math.floor(t * 2.5) % 2 ? 0.35 : 1 }} />REC</div>;

const Zulo: React.FC<{ t: number }> = ({ t }) => {
  const c: Cam = { p: [lin(t, 10.9, 14, 0.9, -0.15), 1.55, lin(t, 10.9, 14, -5.2, -4.1)], yaw: lin(t, 10.9, 14, -0.17, 0.04), pitch: 0.035 };
  const L: It[] = [...figura(c, [0.45, 0, 0.2], t, t > 12.3 ? "saluda" : "quieto"), ...tripode(c, [-0.65, 0, -0.25])];
  L.push(...box(c, [-1.25, 0.25, 1.35], [0.6, 0.5, 0.5], "#6d4326"), ...box(c, [-1.2, 0.68, 1.35], [0.45, 0.35, 0.4], "#7d5030"), ...box(c, [1.45, 0.2, 1.1], [0.5, 0.4, 0.5], "#6d4326"));
  const sw = Math.sin(t * 2.2) * 0.14; L.push(limb(c, [0, 2.75, 0.7], [sw, 2.28, 0.7], 0.008, "#111"), ball(c, [sw, 2.2, 0.7], 0.1, "#FFD99A"));
  const g = pr(c, [sw, 2.2, 0.7]);
  return (<><Mundo atras={[...sala(c, "#3d322d", "#221b18", 1.9, 1.7, 2.75), quad(c, [[-1.9, 2.75, -3], [1.9, 2.75, -3], [1.9, 2.75, 1.7], [-1.9, 2.75, 1.7]], "#1a1412")]} items={L} />
    <Luz x={g.x} y={g.y} r={760} col="#ff9a36" o={0.48} /><Rec t={t} /></>);
};

const Chabola: React.FC<{ t: number }> = ({ t }) => {
  const k = t > 15.36 ? Math.max(0, 1 - (t - 15.36) / 0.9) : 0;
  const c: Cam = { p: [lin(t, 13.9, 16.2, -1.1, 0.1) + Math.sin(t * 70) * 0.025 * k, 1.6, lin(t, 13.9, 16.2, -5.4, -4.4)], yaw: lin(t, 13.9, 16.2, 0.19, 0), pitch: lin(t, 14.6, 15.6, 0.03, 0.05) };
  const a: It[] = sala(c, "#7b4a28", "#4b3120", 2.5, 2.2, 2.9);
  for (let i = -2.5; i < 2.5; i += 0.31) a.push(quad(c, [[i, 0, 2.19], [i + 0.035, 0, 2.19], [i + 0.02, 2.9, 2.19], [i - 0.01, 2.9, 2.19]], "#2c170a", 0.85));
  a.push(quad(c, [[-2.5, 2.9, -3], [2.5, 2.9, -3], [2.5, 2.9, 2.2], [-2.5, 2.9, 2.2]], "#2a1c14"));
  const hoyos: [number, number, number][] = [[-1.2, 0.9, 0.55], [0.9, 1.4, 0.42], [1.5, -0.1, 0.35]];
  for (const [x, z, r] of hoyos) a.push(quad(c, [[x - r, 2.89, z - r * 0.4], [x - r * 0.2, 2.89, z - r], [x + r, 2.89, z - r * 0.3], [x + r * 0.6, 2.89, z + r * 0.8], [x - r * 0.7, 2.89, z + r * 0.6]], "#ffd7a0"));
  const L: It[] = [...figura(c, [0.15, 0, 0.2], t, t > 15.3 ? "festeja" : "movil"), ...tripode(c, [-0.95, 0, -0.3])];
  L.push(...box(c, [1.7, 0.3, 1.5], [0.7, 0.6, 0.5], "#8a5a30"), ...box(c, [-1.9, 0.15, 1.2], [0.5, 0.3, 0.5], "#14505F"));
  [[-1.2, 0.8, 15.0], [1.0, 1.2, 15.36], [-0.6, 1.5, 15.6], [1.5, -0.2, 15.84], [-1.6, 0, 16.0]].forEach(([x, z, s], i) => {
    const q = Math.max(0, t - s); const y = Math.max(0.07, 2.82 - 4.4 * q * q), g = y > 0.07 ? q * (3 + i) : 0.25 * i, w = 0.5;
    if (t > s - 0.8) L.push(limb(c, [x - Math.cos(g) * w, y + (t < s ? 0 : Math.sin(g) * w), z], [x + Math.cos(g) * w, y - (t < s ? q * 0 + Math.max(0, t - s + 0.5) * 0.4 : Math.sin(g) * w), z], 0.06, "#6b4423"));
    if (q > 0.55) for (let j = 0; j < 7; j++) L.push(box(c, [x + (rnd(j, i) - 0.5) * (0.5 + q), 0.05 + rnd(j, i + 3) * 0.18 * Math.max(0, 1.4 - q), z - 0.1 - rnd(j, i + 5) * 0.2], [0.05 + rnd(j, i + 1) * 0.07, 0.04, 0.05], "#6b4423")[0]);
  });
  return (<><Mundo atras={a} items={L}>{hoyos.map(([x, z, r], i) => { const q = [pr(c, [x - r * 0.7, 2.88, z]), pr(c, [x + r * 0.7, 2.88, z]), pr(c, [x + r * 1.5 + 0.4, 0, z]), pr(c, [x - r * 0.3 + 0.4, 0, z])]; return <polygon key={i} points={q.map((p) => `${p.x},${p.y}`).join(" ")} fill="#ffc67a" opacity={0.14} />; })}</Mundo><Luz x={420} y={80} r={900} col="#ff9a36" o={0.45} /><Rec t={t} /></>);
};

/** la cámara va a la cara, sale por el objetivo y aparece el vídeo publicado con las visitas subiendo */
const Salida: React.FC<{ t: number }> = ({ t }) => {
  const acerca = lin(t, 16.15, 16.7, 0, 1), sale = lin(t, 16.75, 17.7, 0, 1);
  const mundo = (tt: number) => {
    const c: Cam = { p: [0.1 + 0.05 * acerca, 1.6 + 0.1 * acerca, -4.4 + 3.0 * acerca - 0.15 * sale], yaw: 0, pitch: 0.05 * (1 - acerca) };
    const a: It[] = sala(c, "#7b4a28", "#4b3120", 2.5, 2.2, 2.9); for (let i = -2.5; i < 2.5; i += 0.31) a.push(quad(c, [[i, 0, 2.19], [i + 0.035, 0, 2.19], [i + 0.02, 2.9, 2.19], [i - 0.01, 2.9, 2.19]], "#2c170a", 0.85));
    a.push(quad(c, [[-2.5, 2.9, -3], [2.5, 2.9, -3], [2.5, 2.9, 2.2], [-2.5, 2.9, 2.2]], "#2a1c14"));
    for (const [x, z, r] of [[-1.2, 0.9, 0.55], [0.9, 1.4, 0.42], [1.5, -0.1, 0.35]]) a.push(quad(c, [[x - r, 2.89, z - r * 0.4], [x - r * 0.2, 2.89, z - r], [x + r, 2.89, z - r * 0.3], [x + r * 0.6, 2.89, z + r * 0.8], [x - r * 0.7, 2.89, z + r * 0.6]], "#ffd7a0"));
    const L = [...figura(c, [0.15, 0, 0.2], tt, "festeja"), ...box(c, [1.7, 0.3, 1.5], [0.7, 0.6, 0.5], "#8a5a30"), ...box(c, [-1.9, 0.15, 1.2], [0.5, 0.3, 0.5], "#14505F"), limb(c, [-1.7, 0.07, 0.8], [-0.7, 0.07, 0.8], 0.06, "#6b4423"), limb(c, [0.6, 0.07, 1.2], [1.4, 0.07, 1.25], 0.06, "#6b4423")];
    return <Mundo atras={a} items={L} />;
  };
  const w = 1920 - 820 * sale, h = (w * 9) / 16, x = 960 - w / 2, y = 540 - h / 2 - 78 * sale;
  const n = Math.round(lin(t, 17.1, 19.6, 214, 2000000, Easing.in(Easing.exp)));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1300px 800px at 50% 45%, #5a2408, ${PO} 75%)` }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 30 * sale, boxShadow: sale ? `0 0 90px ${N}88` : "none", border: `${5 * sale}px solid ${C}` }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: "0 0" }}>{mundo(t)}</div>
        <div style={{ position: "absolute", left: 0, bottom: 0, height: 12 * sale, width: `${lin(t, 17.2, 19.9, 8, 80)}%`, background: "#ff0000" }} />
      </div>
      {sale > 0.82 && <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontFamily: F, color: C, opacity: (sale - 0.82) / 0.18, textShadow: "0 5px 24px #000" }}><div style={{ fontSize: 124, fontWeight: 800, lineHeight: 1.05 }}>{n.toLocaleString("de-DE")}</div><div style={{ fontSize: 40, fontWeight: 700, color: NC }}>visitas</div></div>}
      {Array.from({ length: 22 }, (_, i) => { const s = 17.6 + rnd(i, 1) * 1.9; if (t < s) return null; const q = t - s; return <div key={i} style={{ position: "absolute", left: 260 + rnd(i, 2) * 1400, top: 960 - q * 520, fontSize: 40 + rnd(i, 3) * 44, color: i % 2 ? NC : C, opacity: Math.max(0, 1 - q) }}>{i % 3 ? "♥" : "▲"}</div>; })}
    </AbsoluteFill>
  );
};

// ---------- palabras y Amin ----------
const CLAVE = ["estética", "decoraciones", "4.500", "zulo", "chabola", "millones", "final"];
const GRUPOS = (() => { const g: any[][] = [[]]; const cortes = [6, 11, 15, 18, 23, 27]; const idx = (PAL as any[]); const ini = ["y", "Con", "ni", "literalmente", "te", "con", "y", "lo"]; idx.forEach((p, i) => { const u = g[g.length - 1]; if (u.length && (u.length >= 5 || (ini.includes(p[0]) && u.length >= 3) || p[0] === "literalmente" || p[1] - u[u.length - 1][2] > 0.35)) g.push([]); g[g.length - 1].push(p); }); void cortes; return g; })();
const Palabras: React.FC<{ t: number }> = ({ t }) => {
  const k = GRUPOS.findIndex((g, i) => t >= g[0][1] - 0.05 && (i === GRUPOS.length - 1 || t < GRUPOS[i + 1][0][1] - 0.05));
  if (k < 0) return null;
  return (<div style={{ position: "absolute", top: 62, left: 250, right: 250, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 8px", fontFamily: F, fontSize: 60 }}>
    {GRUPOS[k].map((p: any, i: number) => { const ya = t >= p[1] - 0.05, act = ya && (i === GRUPOS[k].length - 1 || t < GRUPOS[k][i + 1][1] - 0.05), clave = CLAVE.includes(p[0]) && ya; return <span key={i} style={{ fontWeight: act || clave ? 800 : 500, color: act || clave ? C : "rgba(255,241,220,.5)", opacity: ya ? 1 : 0, background: clave ? N : "transparent", border: clave ? `3px solid ${C}` : "3px solid transparent", borderRadius: 8, padding: "0 10px", textShadow: "0 4px 18px rgba(0,0,0,.9)" }}>{p[0]}</span>; })}
  </div>);
};

const Prueba = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const desliza = lin(t, 10.8, 11.15, 0, 1), golpe = (a: number) => lin(t, a, a + 0.25, 1, 0, Easing.out(Easing.quad));
  return (
    <AbsoluteFill style={{ background: PO }}>
      {t < 4.3 && <Estudio t={t} />}
      {t >= 4.3 && t < 11.15 && <AbsoluteFill style={{ transform: `translateX(${-1920 * desliza}px)` }}><Cuarto t={t} /></AbsoluteFill>}
      {t >= 10.8 && t < 13.95 && <AbsoluteFill style={{ transform: `translateX(${1920 * (1 - desliza) - 1920 * lin(t, 13.75, 14.05, 0, 1)}px)` }}><Zulo t={t} /></AbsoluteFill>}
      {t >= 13.75 && t < 16.15 && <AbsoluteFill style={{ transform: `translateX(${1920 * (1 - lin(t, 13.75, 14.05, 0, 1))}px)` }}><Chabola t={t} /></AbsoluteFill>}
      {t >= 16.15 && <Salida t={t} />}
      <AbsoluteFill style={{ background: "#fff1dc", opacity: golpe(4.3) * (t >= 4.3 ? 0.55 : 0) }} />
      <AbsoluteFill style={{ background: "radial-gradient(1500px 950px at 50% 52%, transparent 50%, rgba(3,9,12,.82) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,9,12,.72) 0%, transparent 22%)" }} />
      <Palabras t={t} />
      <div style={{ position: "absolute", left: 60, bottom: 54, width: 330, height: 330, borderRadius: 999, overflow: "hidden", border: `7px solid ${NC}`, boxShadow: `0 0 46px ${N}99, 0 20px 50px rgba(0,0,0,.75)` }}><OffthreadVideo muted src={staticFile("k7719n/amin.mp4")} style={{ width: "100%", height: "100%" }} /></div>
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="H-Prueba" component={Prueba} width={1920} height={1080} fps={30} durationInFrames={600} />);
