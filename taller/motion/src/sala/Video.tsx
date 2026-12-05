import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Sequence, cancelRender, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import datos from "./linea.json";
import { Ansiedad, Cara, Curiosidad, Ego, Memoria, Nico, TINTA, salto } from "./personajes";

export const FPS = 30;
type Linea = (typeof datos.lineas)[number];
const HUESO = "#F1ECE1", ROJO = "#FF5A4E", VERDE = "#7BE0A2";
const NOMBRE: Record<string, [string, string]> = { ansiedad: ["ANSIEDAD", "#D7EE5B"], ego: ["EGO", "#B9A1F5"], memoria: ["MEMORIA", "#E8AD84"], curiosidad: ["CURIOSIDAD", "#74CDEB"] };

/** Cuándo empieza cada plano: al empezar su línea, 4 fotogramas antes. */
export const PLANOS = datos.lineas.map((l, i) => ({ l, desde: i === 0 ? 0 : Math.round(l.inicio * FPS) - 4 }))
  .map((p, i, a) => ({ ...p, hasta: i + 1 < a.length ? a[i + 1].desde : Math.round(datos.duracion * FPS) }));

const T: React.FC<{ y: number; s: number; c?: string; w?: number; children: React.ReactNode; x?: number; a?: "middle" | "start" | "end"; o?: number }> = ({ y, s, c = HUESO, w = 800, children, x = 540, a = "middle", o = 1 }) =>
  <text x={x} y={y} textAnchor={a} fontFamily="SalaSans" fontWeight={w} fontSize={s} fill={c} opacity={o}>{children}</text>;

const Elenco: React.FC<{ quien: string; t: number; f: number; cara?: Cara; x?: number; y?: number; k?: number; habla?: boolean; mira?: number; lentes?: boolean }> = ({ quien, f, x = 340, y = 560, k = 1, ...p }) => {
  const C = quien === "ansiedad" ? Ansiedad : quien === "ego" ? Ego : quien === "memoria" ? Memoria : Curiosidad;
  const e = salto(f);
  return <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse cx={200} cy={486} rx={150} ry={22} fill="#000" opacity={0.35} />
    <g transform={`translate(200 480) scale(${0.9 + 0.1 * e} ${1.12 - 0.12 * e}) translate(-200 -480)`}><C {...p} /></g></g>;
};

const Sala: React.FC<{ alarma: boolean; t: number; pantalla?: string }> = ({ alarma, t, pantalla = "jaja sí, estuvo bueno  ✓✓" }) => {
  const luz = alarma ? 0.5 + 0.5 * Math.sin(t * 10) : 0;
  return <g>
    <rect width={1080} height={1920} fill="#1A1D2E" />
    <rect x={110} y={262} width={860} height={250} rx={30} fill="#0D0F18" stroke="#39405F" strokeWidth={8} />
    <T y={330} s={30} c="#8C93B5" w={600}>EN LA PANTALLA GRANDE</T><T y={420} s={52} c={alarma ? ROJO : HUESO} w={600}>{pantalla}</T>
    <circle cx={190} cy={190} r={36} fill={ROJO} opacity={0.2 + luz * 0.8} /><circle cx={890} cy={190} r={36} fill={ROJO} opacity={0.2 + (alarma ? 1 - luz : 0) * 0.8} />
    <path d="M0 1050 H1080 V1920 H0 Z" fill="#242942" /><path d="M0 1050 H1080" stroke="#39405F" strokeWidth={8} />
    {alarma && <rect width={1080} height={1920} fill={ROJO} opacity={luz * 0.13} />}
  </g>;
};

const Burbuja: React.FC<{ y: number; x: number; w: number; lineas: string[]; mia?: boolean; o?: number; s?: number }> = ({ x, y, w, lineas, mia = true, o = 1, s = 46 }) =>
  <g opacity={o}><rect x={x} y={y} width={w} height={lineas.length * s * 1.3 + 46} rx={38} fill={mia ? "#4B6BFF" : "#2B2F3D"} />
    {lineas.map((l, i) => <T key={l} x={x + 36} y={y + 38 + s * 0.8 + i * s * 1.3} s={s} w={500} a="start">{l}</T>)}</g>;

const Telefono: React.FC<{ children: React.ReactNode; hora?: string }> = ({ children, hora = "11:47 p. m." }) => <g>
  <rect width={1080} height={1920} fill="#0B0C12" />
  <rect x={130} y={210} width={820} height={1130} rx={80} fill="#161823" stroke="#3A3F55" strokeWidth={10} />
  <T y={285} s={34} c="#8C93B5" w={600}>{hora}</T><circle cx={235} cy={365} r={42} fill="#C9779E" /><T x={300} y={382} s={46} a="start">Ella</T>
  <path d="M130 440 H950" stroke="#2B2F42" strokeWidth={5} />{children}</g>;

const Cuarto: React.FC<{ t: number; cara: Cara; hora: string; cerrado?: boolean }> = ({ t, cara, hora, cerrado }) => <g>
  <rect width={1080} height={1920} fill="#10132A" />
  <rect x={640} y={250} width={300} height={330} rx={20} fill="#1D2450" stroke={TINTA} strokeWidth={10} /><circle cx={850} cy={340} r={46} fill="#EDE8C8" />
  <rect x={120} y={290} width={400} height={170} rx={24} fill="#05060A" /><T x={320} y={410} s={104} c={ROJO}>{hora}</T>
  <g transform="translate(240 600)"><Nico t={t} cara={cerrado ? "feliz" : cara} mira={cerrado ? 0 : 0.2} /></g>
  <path d="M0 1130 Q540 1060 1080 1130 V1920 H0 Z" fill="#394266" stroke={TINTA} strokeWidth={10} />
  {!cerrado && <g><ellipse cx={540} cy={1080} rx={330} ry={260} fill="#8FB4FF" opacity={0.1} /><rect x={455} y={1060} width={170} height={270} rx={28} fill="#161823" stroke={TINTA} strokeWidth={10} /></g>}
</g>;

const Escena: React.FC<{ l: Linea; f: number; t: number }> = ({ l, f, t }) => {
  const habla = t < l.fin - 0.06 && t > l.inicio, seg = Math.max(0, t - l.inicio), dur = l.fin - l.inicio;
  const nombre = (q: string, y = 1135) => <g><rect x={340} y={y - 52} width={400} height={74} rx={37} fill={TINTA} /><T y={y} s={40} c={NOMBRE[q][1]}>{NOMBRE[q][0]}</T></g>;
  switch (l.plano) {
    case "cuarto": return <Cuarto t={t} cara="neutral" hora="11:47" />;
    case "chat": {
      const q = l.quien === "curiosidad";
      return <><Telefono hora={q ? "11:55 p. m." : "11:47 p. m."}><g transform={`translate(0 ${(1 - salto(f, 8)) * 40})`}><Burbuja x={330} y={600} w={570} lineas={["jaja sí, estuvo bueno"]} /></g>
        <T x={890} y={760} s={32} c="#8C93B5" w={500} a="end">8:44 p. m. ✓✓</T>{q && <T y={1030} s={150} c="#74CDEB" o={salto(f, 20)}>¿…?</T>}</Telefono>
        {q && <Elenco quien="curiosidad" t={t} f={f} x={560} y={930} k={0.85} habla={habla} mira={-0.6} />}</>;
    }
    case "visto": return <><Telefono><Burbuja x={330} y={600} w={570} lineas={["jaja sí, estuvo bueno"]} />
      <g transform={`translate(890 770) scale(${1 + salto(f, 14) * 0.7})`}><T x={0} y={0} s={36} c="#5FD3FF" a="end">Visto ✓✓</T></g></Telefono>
      {seg > 1.3 && <g transform="translate(300 880) scale(.8)"><Nico t={t} cara="sorpresa" /></g>}</>;
    case "sala": {
      const q = l.quien, alarma = q === "ansiedad" || q === "ego" || q === "memoria";
      const calma = q === "curiosidad";
      const otros = ["ansiedad", "ego", "memoria", "curiosidad"].filter((o) => o !== q);
      return <><Sala alarma={alarma && !calma} t={t} />
        {otros.map((o, i) => <Elenco key={o} quien={o} t={t + i} f={99} x={[85, 395, 705][i]} y={1125} k={0.5} cara={calma ? "sorpresa" : o === "curiosidad" ? "neutral" : undefined} mira={i === 0 ? 0.7 : i === 2 ? -0.7 : 0} />)}
        <Elenco quien={q} t={t} f={f} y={545} habla={habla} cara={q === "memoria" ? "neutral" : l.id === "l12" ? "neutral" : undefined} />
        {nombre(q, 1105)}</>;
    }
    case "testamento": {
      const todo = "¿Todo bien? ¿Dije algo? Perdón si te molestó, de verdad no quería, si fue por lo de ayer te explico, es que a veces…";
      const largo = l.id === "l08" ? interpolate(seg, [0.8, dur], [0, 0.65], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : interpolate(seg, [0, dur], [0.65, 1], { extrapolateRight: "clamp" });
      const txt = todo.slice(0, Math.floor(todo.length * largo));
      const filas = txt.split(" ").reduce<string[]>((a, w) => { const u = a[a.length - 1]; if ((u + " " + w).length > 27) a.push(w); else a[a.length - 1] = (u + " " + w).trim(); return a; }, [""]);
      return <Telefono><Burbuja x={330} y={500} w={570} lineas={["jaja sí, estuvo bueno"]} />{txt && <Burbuja x={190} y={660} w={710} lineas={filas} o={0.8} s={44} />}
        <T y={1270} s={34} c="#8C93B5" w={500}>escribiendo… {txt.length} caracteres</T></Telefono>;
    }
    case "pizarra": {
      const dos = l.id === "l14";
      return <><Sala alarma={false} t={t} pantalla={dos ? "SOBREPENSAR" : "¿QUÉ SABEMOS?"} />
        <g><rect x={110} y={560} width={860} height={440} rx={26} fill={HUESO} stroke={TINTA} strokeWidth={10} />
          <T x={170} y={640} s={40} c="#5A5F73" a="start">SABEMOS</T><T x={170} y={715} s={54} c={TINTA} a="start">✓  Lo vio</T>
          <path d="M150 765 H930" stroke="#C9C3B5" strokeWidth={5} /><T x={170} y={835} s={40} c="#5A5F73" a="start">INVENTAMOS</T>
          {["Le caigo mal", "Hay otro", "Hice el ridículo"].map((s, i) => <T key={s} x={170 + [0, 360, 0][i]} y={900 + [0, 0, 68][i]} s={44} c={ROJO} a="start" o={salto(f, dos ? 0 : 12 + i * 12)}>✗ {s}</T>)}</g>
        <Elenco quien="curiosidad" t={t} f={99} x={90} y={1000} k={0.65} habla={habla && !dos} mira={0.6} />
        <Elenco quien="ansiedad" t={t} f={99} x={620} y={1000} k={0.65} cara="sorpresa" mira={-0.6} /></>;
    }
    case "sinlentes": return <><Sala alarma={false} t={t} />
      <Elenco quien="ego" t={t} f={f} x={240} y={560} k={1.5} lentes={seg < 0.15} cara={seg < 0.15 ? "sobrado" : "triste"} habla={habla} />
      {seg >= 0.15 && <g transform={`translate(${120 + seg * 40} ${Math.min(1360, 800 + seg * seg * 900)}) rotate(${Math.min(160, seg * 220)})`}><path d="M0 0 h80 v20 q-8 32 -40 32 t-40 -32 z M104 0 h80 v20 q-8 32 -40 32 t-40 -32 z M-10 0 h204" fill={TINTA} stroke={TINTA} strokeWidth={10} /></g>}</>;
    case "borrar": {
      const p = interpolate(seg, [1.2, dur + 0.15], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const filas = ["¿Todo bien? ¿Dije algo?", "Perdón si te molesté,", "de verdad no quería,", "si fue por lo de ayer", "te explico, es que a veces…"].slice(0, Math.ceil(p * 5));
      return <Telefono hora="11:58 p. m."><Burbuja x={330} y={500} w={570} lineas={["jaja sí, estuvo bueno"]} />{p > 0 ? <Burbuja x={190} y={660} w={710} lineas={filas} o={0.8} s={44} /> : <T y={900} s={60} c={VERDE} o={salto(f, Math.round((dur + 0.1) * 30))}>Borrado.</T>}</Telefono>;
    }
    case "nuevo": return <Telefono hora="Mañana · 1:10 p. m."><Burbuja x={330} y={500} w={570} lineas={["jaja sí, estuvo bueno"]} />
      <g opacity={salto(f, 45)} transform={`translate(0 ${(1 - salto(f, 45)) * 60})`}><Burbuja x={190} y={760} w={710} lineas={["Pasé por los tacos", "que dijiste.", "¿Cuál se pide ahí? 🌮"]} s={54} /></g>
      <T y={1250} s={38} c={VERDE} w={600} o={salto(f, 110)}>Corto · concreto · se puede contestar</T></Telefono>;
    case "dormir": return <><Cuarto t={t} cara="neutral" hora="12:02" cerrado={seg > 2.6} />{seg > 3 && <T x={820} y={720} s={90} c="#8C93B5">z z z</T>}</>;
    case "asoma": return <><Cuarto t={t} cara="neutral" hora="12:03" cerrado />
      <rect width={1080} height={1920} fill="#05060A" opacity={0.45} /><Elenco quien="ansiedad" t={t} f={f} x={560} y={interpolate(salto(f), [0, 1], [1400, 800])} k={1} habla={habla} cara="neutral" mira={-0.7} /></>;
    case "todos": return <><Sala alarma t={t} pantalla="¿STICKER?" />{["ego", "curiosidad", "memoria"].map((q, i) => <Elenco key={q} quien={q} t={t + i} f={f} x={[40, 340, 640][i]} y={720} k={0.9} habla={habla} lentes={false} cara="panico" />)}<T y={650} s={170} c={ROJO} o={salto(f)}>¡NO!</T></>;
    default: return <><rect width={1080} height={1920} fill="#1A1D2E" /><T y={430} s={74}>¿Quién maneja tu sala</T><T y={525} s={74} c="#74CDEB">a las 11:47?</T>
      {["ansiedad", "ego", "memoria", "curiosidad"].map((q, i) => <g key={q}><Elenco quien={q} t={t + i} f={f - i * 4} x={[150, 590, 150, 590][i]} y={[610, 610, 990, 990][i]} k={0.7} cara={q === "curiosidad" ? "feliz" : undefined} /><T x={[290, 730, 290, 730][i]} y={[1000, 1000, 1385, 1385][i]} s={32} c={NOMBRE[q][1]}>{NOMBRE[q][0]}</T></g>)}</>;
  }
};

const Subtitulo: React.FC<{ l: Linea; t: number }> = ({ l, t }) => {
  if (l.plano === "final" || l.plano === "todos") return null;
  const grupos: Linea["palabras"][] = [[]];
  l.palabras.forEach((p) => { let g = grupos[grupos.length - 1]; if (g.length && (g.length >= 4 || (g.map((x) => x.w).join(" ") + p.w).length > 22 || /[.?!…:]$/.test(g[g.length - 1].w))) { g = []; grupos.push(g); } g.push(p); });
  const i = Math.max(0, grupos.findLastIndex((g) => g[0].t - 0.12 <= t));
  if (t > l.fin + 0.18) return null;
  return <div style={{ position: "absolute", left: 105, width: 870, top: 1420, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 18, fontFamily: "SalaSans", fontWeight: 800, fontSize: 64, lineHeight: 1.18 }}>
    {grupos[i].map((p, k) => <span key={k} style={{ color: p.t - 0.07 <= t ? "#fff" : "rgba(255,255,255,.45)", WebkitTextStroke: `12px ${TINTA}`, paintOrder: "stroke fill" }}>{p.w}</span>)}</div>;
};

const useFuentes = () => {
  const [lista, set] = useState(false); const [h] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.all([["Medium", "500"], ["SemiBold", "600"], ["Bold", "800"]].map(async ([a, w]) => { document.fonts.add(await new FontFace("SalaSans", `url(${staticFile(`fuentes/Inter-${a}.ttf`)})`, { weight: w }).load()); }))
    .then(() => { set(true); continueRender(h); }).catch(cancelRender); }, [h]);
  return lista;
};

export const Sala1147: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / FPS;
  if (!useFuentes()) return null;
  const p = PLANOS.find((x) => frame >= x.desde && frame < x.hasta) ?? PLANOS[PLANOS.length - 1];
  // Las líneas seguidas del mismo plano comparten cámara; el cambio de personaje es corte.
  const f = frame - p.desde, zoom = 1 + Math.min(f / 150, 1) * 0.035;
  return <AbsoluteFill style={{ background: TINTA }}>
    <svg viewBox="0 0 1080 1920" style={{ transform: `scale(${zoom})`, transformOrigin: "50% 42%" }}><Escena key={p.l.id} l={p.l} f={f} t={t} /></svg>
    <Subtitulo l={p.l} t={t} />
    <Sequence><Audio src={staticFile("voz.wav")} /></Sequence>
  </AbsoluteFill>;
};

export const Hoja: React.FC = () => {
  if (!useFuentes()) return null;
  const filas: [string, string, Cara[]][] = [["ansiedad", "Imagina lo peor, y rápido", ["panico", "sorpresa", "triste"]], ["ego", "Quiere quedar bien a toda costa", ["sobrado", "panico", "triste"]], ["memoria", "Archiva cada vergüenza", ["neutral", "sorpresa", "feliz"]], ["curiosidad", "Pregunta qué sabemos de verdad", ["pensando", "sorpresa", "feliz"]]];
  return <AbsoluteFill style={{ background: "#1A1D2E" }}><svg viewBox="0 0 1600 2060">
    <T x={70} y={110} s={64} a="start">LA SALA · elenco (propuesta)</T>
    {filas.map(([q, d, caras], i) => <g key={q} transform={`translate(0 ${160 + i * 365})`}><T x={70} y={130} s={46} c={NOMBRE[q][1]} a="start">{NOMBRE[q][0]}</T><T x={70} y={185} s={27} w={500} a="start">{d}</T>
      {caras.map((c, k) => <Elenco key={c} quien={q} t={1} f={99} x={650 + k * 310} y={0} k={0.68} cara={c} lentes={!(q === "ego" && k > 0)} />)}</g>)}
    <g transform="translate(90 1590) scale(.62)"><Nico t={1} cara="neutral" /></g><g transform="translate(560 1590) scale(.62)"><Nico t={1} cara="panico" /></g><g transform="translate(1030 1590) scale(.62)"><Nico t={1} cara="feliz" /></g>
    <T x={70} y={2040} s={34} a="start">NICO · el dueño de la sala</T></svg></AbsoluteFill>;
};
