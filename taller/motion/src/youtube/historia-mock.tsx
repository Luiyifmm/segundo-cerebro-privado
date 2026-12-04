// Fotogramas de diseño del estilo «historia» (AMIN_1203_01). PROPUESTA. Paleta 60-30-10: naranja · petróleo · crema.
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, Img, registerRoot, staticFile } from "remotion";
const F = "H";
if (typeof document !== "undefined") {
  const h = delayRender("f");
  Promise.all([["Medium", "500"], ["Bold", "700"], ["ExtraBold", "800"]].map(([f, w]) => new FontFace(F, `url(${staticFile(`fonts/youtube/Montserrat-${f}.ttf`)})`, { weight: w }).load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
}
const N = "#F2661A", NC = "#FF8A2B", P = "#0C2A33", PO = "#06141A", C = "#FFF1DC";
const img = (n: string) => staticFile("k7719n/" + n);
const G = "0 0 26px rgba(255,138,43,.75), 0 4px 22px rgba(0,0,0,.75)";
const T: React.FC<any> = ({ s, w = 800, c = C, st, children }) => <div style={{ fontFamily: F, fontSize: s, fontWeight: w, color: c, lineHeight: 1.04, letterSpacing: s > 100 ? -s * 0.02 : 0, textShadow: "0 3px 18px rgba(0,0,0,.7)", ...st }}>{children}</div>;
const Fondo = () => <Img src={img("fondo.jpg")} style={{ width: 1920, height: 1080 }} />;
const Persona: React.FC<{ n: string; x?: number }> = ({ n, x = 0 }) => <Img src={img(n)} style={{ position: "absolute", top: 0, left: x, width: 1920, height: 1080 }} />;
const Vineta = () => <AbsoluteFill style={{ background: "radial-gradient(1500px 950px at 52% 44%, transparent 48%, rgba(3,9,12,.72) 100%)" }} />;

const Dia: React.FC<{ x: number; d: string; foco?: boolean; giro?: number }> = ({ x, d, foco, giro = 0 }) => (
  <div style={{ position: "absolute", left: x, top: foco ? 250 : 310, width: foco ? 520 : 430, height: foco ? 680 : 560, borderRadius: 34, background: `linear-gradient(170deg, ${P}, ${PO})`, border: `${foco ? 4 : 2}px solid ${foco ? NC : "rgba(255,241,220,.25)"}`, boxShadow: foco ? `0 0 70px ${N}99, 0 40px 80px rgba(0,0,0,.6)` : "0 30px 60px rgba(0,0,0,.5)", filter: foco ? undefined : "blur(7px) brightness(.7)", transform: `perspective(1400px) rotateY(${giro}deg)`, overflow: "hidden" }}>
    <div style={{ background: foco ? N : "#3b2a20", padding: "22px 0", textAlign: "center" }}><T s={foco ? 70 : 54} c={foco ? PO : C} st={{ textShadow: "none" }}>{d}</T></div>
    <div style={{ margin: "34px auto 0", width: foco ? 250 : 200, height: foco ? 390 : 310, borderRadius: 20, background: "linear-gradient(165deg,#6d3314,#1b1210)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={80} height={80}><path d="M22 12 L68 40 L22 68 Z" fill={C} opacity={0.85} /></svg>
    </div>
    <T s={foco ? 34 : 28} w={700} st={{ textAlign: "center", marginTop: 30 }}>publicado · sin respuesta</T>
  </div>
);
const Semana = () => (
  <AbsoluteFill><Fondo /><Vineta />
    <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center" }}><T s={92}>Llevas meses <span style={{ color: NC }}>publicando</span></T></div>
    <Dia x={170} d="LUNES" giro={22} /><Dia x={1320} d="MIÉRCOLES" giro={-22} /><Dia x={700} d="MARTES" foco />
    <div style={{ position: "absolute", left: 60, bottom: 50, width: 360, height: 360, borderRadius: 999, overflow: "hidden", border: `7px solid ${NC}`, boxShadow: `0 0 50px ${N}aa, 0 20px 50px rgba(0,0,0,.7)`, background: P }}>
      <Img src={img("fondo.jpg")} style={{ position: "absolute", width: 1920, height: 1080, left: -820, top: -340 }} />
      <Img src={img("a.png")} style={{ position: "absolute", width: 1113, height: 626, left: -404, top: -186 }} />
    </div>
  </AbsoluteFill>
);

const Reel: React.FC<{ x: number; y: number; r: number; b?: number; k: number }> = ({ x, y, r, b = 0, k }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 250, height: 445, borderRadius: 26, border: `3px solid ${C}55`, transform: `perspective(1300px) rotateY(${r}deg)`, filter: b ? `blur(${b}px) brightness(.75)` : undefined, background: [`linear-gradient(160deg,#a8460f,#24120b)`, `linear-gradient(160deg,#14505f,#06141a)`, `linear-gradient(160deg,#c9701f,#2a1408)`][k % 3], boxShadow: "0 30px 60px rgba(0,0,0,.6)" }}>
    <div style={{ position: "absolute", left: 22, right: 70, bottom: 54, height: 14, borderRadius: 9, background: `${C}cc` }} />
    <div style={{ position: "absolute", left: 22, right: 120, bottom: 28, height: 12, borderRadius: 9, background: `${C}66` }} />
    <svg width={250} height={445} style={{ position: "absolute" }}><path d="M105 190 L160 222 L105 254 Z" fill={C} opacity={0.75} /></svg>
  </div>
);
const Reels = () => (
  <AbsoluteFill><Fondo />
    <Reel x={20} y={400} r={38} b={6} k={0} /><Reel x={275} y={445} r={26} b={2} k={1} /><Reel x={545} y={490} r={12} k={2} /><Reel x={1135} y={490} r={-12} k={1} /><Reel x={1405} y={445} r={-26} b={2} k={0} /><Reel x={1660} y={400} r={-38} b={6} k={2} />
    <div style={{ position: "absolute", top: 55, width: "100%", textAlign: "center" }}><T s={54} w={700}>lo más importante son los buenos</T></div>
    <div style={{ position: "absolute", top: 125, width: "100%", textAlign: "center" }}><T s={270} st={{ textShadow: G }}>GANCHOS</T></div>
    <Persona n="b.png" /><Vineta />
  </AbsoluteFill>
);
const Prueba: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 330, height: 215, borderRadius: 22, background: `${PO}e6`, border: `2px dashed ${C}77`, transform: `rotate(${r}deg)`, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}><T s={28} w={500} c={`${C}bb`}>captura real<br />de visitas</T></div>
);
const Millones = () => (
  <AbsoluteFill><Fondo />
    <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center" }}><T s={300} st={{ textShadow: G }}>+100</T></div>
    <Persona n="c.png" x={-190} /><Vineta />
    <Prueba x={110} y={400} r={-5} /><Prueba x={1470} y={370} r={5} /><Prueba x={1430} y={640} r={-3} />
    <div style={{ position: "absolute", bottom: 56, width: "100%", textAlign: "center" }}><T s={104}><span style={{ color: NC }}>MILLONES</span> de visitas</T><T s={36} w={500}>en orgánico para mis clientes</T></div>
  </AbsoluteFill>
);
const Panel = () => (
  <AbsoluteFill style={{ background: PO }}>
    <div style={{ position: "absolute", width: 700, height: 1080, overflow: "hidden" }}><div style={{ position: "absolute", left: -827, width: 1920, height: 1080 }}><Fondo /><Persona n="d.png" /></div></div>
    <div style={{ position: "absolute", left: 700, width: 1220, height: 1080, borderLeft: `3px solid ${NC}`, background: `radial-gradient(900px 600px at 95% -10%, ${N}8c, transparent 68%), linear-gradient(160deg, ${P}, ${PO})` }}>
      <div style={{ position: "absolute", left: 90, top: 110 }}><T s={74}>LO QUE VAS A VER</T></div>
      {["El delay", "La estética visual", "Comunicación clara", "La idea ganadora"].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: 100, top: 345 + i * 138, display: "flex", gap: 34, alignItems: "center", opacity: i < 2 ? 1 : 0.28 }}><T s={80} c={NC} st={{ width: 90 }}>{i + 1}.</T><T s={46} w={700}>{x}</T></div>
      ))}
    </div>
  </AbsoluteFill>
);
const Paleta = () => (
  <AbsoluteFill style={{ flexDirection: "row" }}>
    {[[60, N, "NARANJA", "#F2661A · fondo, luz, acento", PO], [30, P, "PETRÓLEO", "#0C2A33 · sombras, paneles", C], [10, C, "CREMA", "#FFF1DC · texto y detalle", PO]].map(([p, bg, n, d, c]: any) => (
      <div key={n} style={{ width: `${p === 10 ? 17 : p === 30 ? 29 : 54}%`, background: bg, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 18, textAlign: "center", padding: 16, boxSizing: "border-box" }}>
        <T s={p === 10 ? 110 : 190} c={c} st={{ textShadow: "none" }}>{p}%</T><T s={p === 10 ? 36 : 56} c={c} st={{ textShadow: "none" }}>{n}</T><T s={p === 10 ? 20 : 30} w={500} c={c} st={{ textShadow: "none" }}>{d}</T>
      </div>
    ))}
  </AbsoluteFill>
);
const L: [string, React.FC][] = [["H-Semana", Semana], ["H-Reels", Reels], ["H-Millones", Millones], ["H-Panel", Panel], ["H-Paleta", Paleta]];
registerRoot(() => <>{L.map(([id, c]) => <Composition key={id} id={id} component={c} width={1920} height={1080} fps={30} durationInFrames={1} />)}</>);
