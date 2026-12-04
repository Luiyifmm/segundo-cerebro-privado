// Fotogramas de diseño (PROPUESTA) para IMG_7719, referencia Kallaway nok9rnFQcb4. Solo estáticos.
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, Img, registerRoot, staticFile } from "remotion";

const F = "K7";
if (typeof document !== "undefined") {
  const h = delayRender("montserrat");
  Promise.all(
    [["Medium", "500"], ["Bold", "700"], ["ExtraBold", "800"]].map(([f, w]) =>
      new FontFace(F, `url(${staticFile(`fonts/youtube/Montserrat-${f}.ttf`)})`, { weight: w }).load().then((x) => document.fonts.add(x)),
    ),
  ).then(() => continueRender(h));
}
const AZUL = "#1E8BFF";
const img = (n: string) => staticFile("k7719/" + n);
const brillo = "0 0 18px rgba(255,255,255,.55), 0 0 60px rgba(30,139,255,.55)";
const T: React.FC<{ x: number; y: number; s: number; w?: number; c?: string; g?: string; children: React.ReactNode }> = ({ x, y, s, w = 800, c = "#fff", g, children }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: F, fontSize: s, fontWeight: w, color: c, textShadow: g, whiteSpace: "nowrap", lineHeight: 1.05, letterSpacing: s > 100 ? -s * 0.02 : 0 }}>{children}</div>
);
const Persona: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <Img src={img("persona.png")} style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "1067px 1080px" }} />
);

const Titular = () => (
  <AbsoluteFill>
    <Img src={img("fondo.jpg")} />
    <T x={318} y={52} s={54} w={700}>Tus vídeos fallan por tus</T>
    <T x={290} y={104} s={330} g={brillo}>HOOKS</T>
    <Persona x={-107} y={105} />
    <T x={1330} y={520} s={46} w={700} g="0 0 14px rgba(0,0,0,.8)">y así se arreglan</T>
  </AbsoluteFill>
);

const Panel = () => (
  <AbsoluteFill style={{ background: "#0b0c10" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 1080, overflow: "hidden" }}>
      <Img src={img("fondo.jpg")} style={{ position: "absolute", left: -900, width: 1920 }} />
      <Persona x={-717} />
    </div>
    <div style={{ position: "absolute", left: 700, top: 0, width: 1220, height: 1080, background: "radial-gradient(900px 600px at 85% 0%, rgba(30,139,255,.55), transparent 65%), radial-gradient(800px 700px at 100% 110%, rgba(30,139,255,.30), transparent 70%), #0b0c10" }} />
    <T x={800} y={150} s={76} g={brillo}>LAS 4 PIEZAS</T>
    <T x={802} y={245} s={34} w={500} c="#aab4c4">de un vídeo que retiene</T>
    {["El delay", "La estética visual", "Comunicación clara", "La idea ganadora"].map((p, i) => (
      <React.Fragment key={p}>
        <T x={810} y={385 + i * 135} s={78} c={AZUL} g="0 0 26px rgba(30,139,255,.9)">{i + 1}.</T>
        <T x={930} y={405 + i * 135} s={46} w={700}>{p}</T>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);

const Grafico = () => (
  <AbsoluteFill style={{ background: "radial-gradient(1100px 800px at 50% 50%, #12305e, #0a0b10 70%)" }}>
    <T x={150} y={150} s={40} w={700} c={AZUL}>PIEZA 1</T>
    <T x={146} y={200} s={130} g={brillo}>EL DELAY</T>
    <svg width={1920} height={1080} style={{ position: "absolute", filter: "drop-shadow(0 0 18px #1E8BFF)" }}>
      <line x1={160} y1={690} x2={1760} y2={690} stroke="#33415c" strokeWidth={6} />
      <line x1={160} y1={690} x2={560} y2={690} stroke={AZUL} strokeWidth={10} />
      <circle cx={160} cy={690} r={16} fill="#fff" />
      <circle cx={560} cy={690} r={22} fill={AZUL} />
    </svg>
    <T x={140} y={790} s={36} w={500}>empieza el vídeo</T>
    <T x={470} y={520} s={110} g={brillo}>0,3 s</T>
    <T x={470} y={730} s={36} w={700}>ya se entiende de qué va</T>
    <T x={1390} y={620} s={36} w={500} c="#7d8aa3">tarde: se fue</T>
  </AbsoluteFill>
);

const Natural = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={img("natural.jpg")} style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(1.38)", transformOrigin: "100% 38%" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 55% 40%, transparent 30%, rgba(3,8,20,.80) 100%), linear-gradient(90deg, rgba(3,8,20,.75), transparent 45%)" }} />
    <T x={110} y={790} s={92} g="0 0 20px rgba(0,0,0,.7)">El <span style={{ color: AZUL, textShadow: "0 0 30px rgba(30,139,255,.9)" }}>delay</span></T>
    <T x={114} y={900} s={34} w={500}>Pieza 1 de 4 · tu gancho tarda demasiado.</T>
  </AbsoluteFill>
);

const Root = () => (
  <>
    {([["K-Titular", Titular], ["K-Panel", Panel], ["K-Grafico", Grafico], ["K-Natural", Natural]] as const).map(([id, C]) => (
      <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Root);
