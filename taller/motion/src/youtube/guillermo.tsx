// Estilo observado en @GuillermoBusiness. PROPUESTA, sin aprobar.
import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { Empuje, suave, useT } from "./base";

const CLARO = "radial-gradient(ellipse 80% 85% at 50% 50%,#fbfbfb 0%,#f0f0f0 55%,#b9b9b9 125%)";

/** Subtítulo puntual, centrado: palabras que aparecen de gris a blanco y se van una a una. [texto, segundo] */
export const SubCentro: React.FC<{ palabras: [string, number][]; sale: number; y?: number }> = ({ palabras, sale, y = 660 }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", top: y, width: 1920, textAlign: "center", fontFamily: "YTSF", fontWeight: 650, fontSize: 60, letterSpacing: -0.6, color: "#fff", textShadow: "0 2px 18px rgba(0,0,0,.45)" }}>
      {palabras.map(([p, s], i) => (<span key={i} style={{ marginRight: 15, opacity: suave(t, s, 0.24) * (1 - suave(t, sale + i * 0.08, 0.16)) }}>{p}</span>))}
    </div>
  );
};

/** Cifra enorme en la parte alta, con sombra amplia. */
export const CifraGrande: React.FC<{ texto: string; sale: number; y?: number }> = ({ texto, sale, y = 120 }) => {
  const t = useT();
  const a = suave(t, 0, 0.35);
  return (
    <div style={{ position: "absolute", top: y, width: 1920, textAlign: "center", fontFamily: "YTSF", fontWeight: 760, fontSize: 178, letterSpacing: -2, color: "#fff",
      textShadow: "0 6px 44px rgba(0,0,0,.35)", opacity: a * (1 - suave(t, sale, 0.2)), transform: `scale(${0.94 + 0.06 * a + t * 0.006})`, filter: `blur(${(1 - a) * 8}px)` }}>
      {texto}
    </div>
  );
};

/** Cabecera de sección: rombo negro con número + píldora gris que se abre. */
export const Pauta: React.FC<{ rotulo: string; numero: string; texto: string; dur: number }> = ({ rotulo, numero, texto, dur }) => {
  const t = useT();
  const a = suave(t, 0, 0.3, Easing.out(Easing.back(1.5)));
  const b = suave(t, 0.22, 0.65, Easing.inOut(Easing.cubic));
  const ancho = Math.max(560, texto.length * 15.4 + 240);
  return (
    <AbsoluteFill style={{ background: CLARO }}>
      <Empuje dur={dur} hasta={1.08}>
        <div style={{ position: "absolute", left: 700, top: 440, height: 190, width: ancho * b, overflow: "hidden", borderRadius: "0 95px 95px 0", background: "#ebebeb", boxShadow: "0 10px 30px rgba(0,0,0,.05)" }}>
          <div style={{ position: "absolute", left: 156, top: 78, whiteSpace: "nowrap", fontFamily: "YTSF", fontWeight: 560, fontSize: 31, color: "#0b0b0b" }}>{texto}</div>
        </div>
        <div style={{ position: "absolute", left: 635, top: 540, transform: `scale(${a})` }}>
          <div style={{ position: "absolute", left: -141, top: -141, width: 282, height: 282, borderRadius: 22, transform: "rotate(45deg)", border: "1.6px solid #555", background: "#f7f7f7" }} />
          <div style={{ position: "absolute", left: -128, top: -128, width: 256, height: 256, borderRadius: 18, transform: "rotate(45deg)", background: "#000" }} />
          <div style={{ position: "absolute", left: -140, top: -92, width: 280, textAlign: "center", fontFamily: "YTSF", fontWeight: 560, fontSize: 150, color: "#f5f5f5" }}>{numero}</div>
        </div>
        <div style={{ position: "absolute", left: 432, top: 256, width: 400, textAlign: "center", fontFamily: "YTSF", fontWeight: 530, fontSize: 54, color: "#0a0a0a", opacity: suave(t, 0.1, 0.25) }}>{rotulo}</div>
      </Empuje>
    </AbsoluteFill>
  );
};

/** Página blanca: pasos numerados (texto al lado) unidos con línea discontinua hacia el recorte de abajo. */
export const Pasos: React.FC<{ pasos: string[]; dur: number; cada?: number; foto?: string }> = ({ pasos, dur, cada = 0.9, foto }) => {
  const t = useT();
  const xs = pasos.map((_, i) => 960 + (i - (pasos.length - 1) / 2) * 590);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Empuje dur={dur} hasta={1.04}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {xs.map((x, i) => (<path key={i} d={x === 960 ? `M960 330 V440` : `M${x} 330 L${x - Math.sign(x - 960) * 12} 570 H${960 + Math.sign(x - 960) * 240}`} fill="none" stroke="#111" strokeWidth={3} strokeDasharray="10 9" opacity={suave(t, i * cada + 0.25, 0.4)} />))}
        </svg>
        {foto ? <Img src={staticFile(foto)} style={{ position: "absolute", bottom: 0, left: 660, width: 600, filter: "drop-shadow(0 0 40px rgba(0,0,0,.18))" }} /> : null}
        {pasos.map((p, i) => {
          const a = suave(t, i * cada, 0.3, Easing.out(Easing.back(1.6)));
          return (
            <div key={i} style={{ position: "absolute", left: xs[i] - 175, top: 184, display: "flex", alignItems: "center", gap: 18, fontFamily: "YTSF", opacity: Math.min(1, a) }}>
              <div style={{ width: 118, height: 118, borderRadius: 59, background: "#121212", color: "#fff", fontSize: 56, fontWeight: 650, lineHeight: "118px", textAlign: "center", transform: `scale(${a})` }}>{i + 1}</div>
              <div style={{ width: 290, fontSize: 33, lineHeight: "36px", fontWeight: 650, color: "#0b0b0b" }}>{p}</div>
            </div>
          );
        })}
      </Empuje>
    </AbsoluteFill>
  );
};

/** Pantalla partida: la persona queda a la izquierda (transparente) y a la derecha un documento que se desplaza. */
export const Documento: React.FC<{ titulo: string; parrafos: string[]; dur: number; oscuro?: boolean; ancho?: number; lado?: "izq" | "der" }> = ({ titulo, parrafos, dur, oscuro, ancho = 1020, lado = "der" }) => {
  const t = useT();
  const a = suave(t, 0, 0.4, Easing.out(Easing.cubic));
  const tinta = oscuro ? "#eee" : "#111";
  return (
    <div style={{ position: "absolute", left: lado === "der" ? 1920 - ancho * a : -ancho * (1 - a), top: 0, width: ancho, height: 1080, overflow: "hidden", background: oscuro ? "#0d0d0e" : "#fafafa", fontFamily: "YTSF", color: tinta }}>
      <div style={{ padding: "0 170px", transform: `translateY(${220 - t * 34}px)` }}>
        <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 34 }}>{titulo}</div>
        {parrafos.map((p, i) => (
          <div key={i} style={{ fontSize: 22, lineHeight: "36px", marginBottom: 36, opacity: suave(t, 0.2 + i * 0.12, 0.3) }}
            dangerouslySetInnerHTML={{ __html: p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\*(.+?)\*/g, "<b>$1</b>").replace(/==(.+?)==/g, '<mark style="background:rgba(214,168,40,.45);color:inherit">$1</mark>') }} />
        ))}
      </div>
    </div>
  );
};
