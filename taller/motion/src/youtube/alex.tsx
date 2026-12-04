// Estilo observado en @alexdilorenzoo: "noche" (oro + Inter) y "oscuro" (monoespaciada). PROPUESTA, sin aprobar.
import React from "react";
import { AbsoluteFill, Easing, interpolate, interpolateColors } from "remotion";
import { Empuje, suave, useT, Vineta } from "./base";

const ORO = "linear-gradient(105deg,#f9e39a 0%,#f2c75c 45%,#dfa23c 100%)";

/** Subtítulo en escalera: la palabra entra dorada y borrosa y se asienta en blanco. Cada palabra: [texto, segundo]. */
export const SubEscalera: React.FC<{ lineas: [string, number][][]; x: number; y: number; sale?: number }> = ({ lineas, x, y, sale }) => {
  const t = useT();
  const fuera = sale ? 1 - suave(t, sale, 0.16) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: fuera, fontFamily: "YTInter", fontWeight: 700, fontSize: 50, letterSpacing: -0.8, lineHeight: "40px" }}>
      {lineas.map((l, i) => (
        <div key={i} style={{ marginLeft: i * 46, whiteSpace: "nowrap" }}>
          {l.map(([p, s], j) => {
            const a = suave(t, s, 0.24);
            return (
              <span key={j} style={{ display: "inline-block", marginRight: 13, opacity: a, filter: `blur(${(1 - a) * 9}px)`, transform: `translateX(${(1 - a) * 14}px)`,
                color: interpolateColors(t, [s + 0.2, s + 0.55], ["#e6c14e", "#ffffff"]), textShadow: "0 2px 14px rgba(0,0,0,.35)" }}>
                {p}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Letras: React.FC<{ texto: string; ini: number; paso?: number; estilo: React.CSSProperties; relleno?: string; desde?: number }> = ({ texto, ini, paso = 0.075, estilo, relleno, desde = 230 }) => {
  const t = useT();
  return (
    <div style={{ display: "flex", justifyContent: "center", ...estilo }}>
      {texto.split("").map((c, i) => {
        const a = suave(t, ini + i * paso, 0.5, Easing.out(Easing.exp));
        return (
          <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: Math.min(1, a * 1.6), transform: `translateY(${(1 - a) * desde}px)`, filter: `blur(${(1 - a) * 14}px)`,
            ...(relleno ? { background: relleno, WebkitBackgroundClip: "text", color: "transparent" } : {}) }}>
            {c}
          </span>
        );
      })}
    </div>
  );
};

/** Cifra dorada + palabra blanca sobre negro cálido, letras que suben una a una. */
export const TituloOro: React.FC<{ arriba: string; abajo: string; dur: number }> = ({ arriba, abajo, dur }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%,#201f1d 0%,#12110f 75%)" }}>
    <Empuje dur={dur} hasta={1.08}>
      <AbsoluteFill style={{ justifyContent: "center", fontFamily: "YTOswald", fontWeight: 600, filter: "drop-shadow(0 0 22px rgba(255,214,120,.22))" }}>
        <div style={{ transform: "scaleX(.56)" }}><Letras texto={arriba} ini={0} relleno={ORO} estilo={{ fontSize: 430, lineHeight: "430px", whiteSpace: "nowrap" }} /></div>
        <div style={{ transform: "scaleX(.92)", marginTop: -6 }}><Letras texto={abajo} ini={0.3} estilo={{ fontSize: 245, lineHeight: "260px", color: "#f4f2ec" }} /></div>
      </AbsoluteFill>
    </Empuje>
    <Vineta fuerza={0.45} />
  </AbsoluteFill>
);

/** Página clara con trama de píxel y viñeta: palabra dorada grande + dos palabras pequeñas. */
export const PaginaTrama: React.FC<{ palabra: string; debajo: string; dur: number }> = ({ palabra, debajo, dur }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 75% at 50% 50%,#f4f4f3 0%,#e6e6e5 55%,#8f8f8e 120%)" }}>
      <Empuje dur={dur} hasta={1.06}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ transform: "scaleX(.45)", width: 1920 }}><Letras texto={palabra} ini={0.05} paso={0.07} desde={300} relleno="linear-gradient(100deg,#c99343,#e3b65c 55%,#d3a25a)" estilo={{ fontFamily: "YTOswald", fontWeight: 600, fontSize: 305, lineHeight: "330px", whiteSpace: "nowrap" }} /></div>
          <div style={{ fontFamily: "YTInter", fontWeight: 500, fontSize: 62, color: "#55534a", letterSpacing: -1, marginTop: -12 }}>
            {debajo.split(" ").map((p, i) => (<span key={i} style={{ opacity: suave(t, 0.45 + i * 0.28, 0.25), marginRight: 14 }}>{p}</span>))}
          </div>
        </AbsoluteFill>
      </Empuje>
      <AbsoluteFill style={{ opacity: 0.5, backgroundImage: "repeating-linear-gradient(0deg,rgba(0,0,0,.09) 0 1px,transparent 1px 6px),repeating-linear-gradient(90deg,rgba(0,0,0,.09) 0 1px,transparent 1px 6px)" }} />
    </AbsoluteFill>
  );
};

/** Destello de luz para volver al plano (≈0,2 s). */
export const Destello: React.FC = () => {
  const t = useT();
  const a = interpolate(t, [0, 0.1, 0.28], [0, 0.85, 0], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%,#fffdf4 0%,#ffeec2 60%,#d9b46a 100%)", opacity: a, mixBlendMode: "screen" }} />;
};

/** Mancha negra que crece y tapa el plano (entrada a un gráfico, ≈0,3 s). */
export const Mancha: React.FC<{ color?: string }> = ({ color = "#12110f" }) => {
  const t = useT();
  const r = interpolate(t, [0, 0.32], [0, 1450], { extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const pts = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const k = 1 + 0.13 * Math.sin(a * 3 + t * 14) + 0.07 * Math.sin(a * 5 - t * 9);
    return `${960 + Math.cos(a) * r * k},${540 + Math.sin(a) * r * k * 0.9}`;
  }).join(" ");
  return (<svg width={1920} height={1080} style={{ position: "absolute", filter: "blur(6px)" }}><polygon points={pts} fill={color} /></svg>);
};

/** Tarjetas de aviso apiladas: cada una empuja a la anterior. */
export const Avisos: React.FC<{ avisos: { titulo: string; texto: string; inicial: string }[]; x: number; y: number; cada?: number }> = ({ avisos, x, y, cada = 0.4 }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: "YTSF" }}>
      {avisos.map((v, i) => {
        const a = suave(t, i * cada, 0.26, Easing.out(Easing.back(1.4)));
        const detras = suave(t, (i + 1) * cada, 0.26) + suave(t, (i + 2) * cada, 0.26);
        if (t < i * cada || detras > 1.9) return null;
        return (
          <div key={i} style={{ position: "absolute", width: 610, height: 124, borderRadius: 30, background: "rgba(40,38,36,.55)", backdropFilter: "blur(22px)", display: "flex", alignItems: "center", gap: 22, padding: "0 24px",
            opacity: a * (1 - detras * 0.5), transform: `translateY(${(1 - a) * -46 - detras * 40}px) scale(${(0.86 + 0.14 * a) * (1 - detras * 0.06)})` }}>
            <div style={{ width: 72, height: 72, borderRadius: 18, background: "#7b6cf0", color: "#fff", fontSize: 46, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{v.inicial}</div>
            <div style={{ color: "#f2f2f2", fontSize: 27, lineHeight: "36px" }}><b>{v.titulo}</b><br />{v.texto}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- variante "oscuro": monoespaciada ---------- */
const aberracion = "-4px 0 rgba(255,120,40,.8), 4px 0 rgba(60,140,255,.8), 0 0 26px rgba(255,255,255,.3)";

/** Pantalla oscura con texto en mayúsculas que se teclea. *palabra* = negrita; (palabra) = rodeada a mano. */
export const MonoOscuro: React.FC<{ lineas: string[]; dur: number; porLetra?: number }> = ({ lineas, dur, porLetra = 0.038 }) => {
  const t = useT();
  let n = 0;
  const salida = suave(t, dur - 0.18, 0.18);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%,#2a2a2e 0%,#1d1d20 70%)" }}>
      <Empuje dur={dur} hasta={1.05}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: "YTMono", fontWeight: 500, fontSize: 122, lineHeight: "102px", color: "#f6f6f4", textShadow: aberracion, filter: `brightness(${1 + salida * 0.7})` }}>
          {lineas.map((linea, i) => (
            <div key={i} style={{ marginTop: linea === "" ? 105 : 0, display: "flex", gap: 56 }}>
              {linea.split(" ").filter(Boolean).map((cruda, j) => {
                const negrita = cruda.startsWith("*"), rodeo = cruda.startsWith("(");
                const p = cruda.replace(/[*()]/g, "");
                const ini = n * porLetra;
                const trazos = p.split("").map((c, k) => (<span key={k} style={{ opacity: suave(t, (n + k) * porLetra, 0.09) }}>{c}</span>));
                n += p.length + 1;
                const d = suave(t, ini + p.length * porLetra, 0.32);
                return (
                  <span key={j} style={{ position: "relative", fontWeight: negrita || rodeo ? 700 : 500 }}>
                    {trazos}
                    {rodeo && (
                      <svg style={{ position: "absolute", left: -34, top: -8, overflow: "visible" }} width={p.length * 73 + 68} height={134}>
                        <ellipse cx={p.length * 36.7 + 34} cy={67} rx={p.length * 36.7 + 38} ry={62} fill="none" stroke="#f6f6f4" strokeWidth={5} pathLength={1} strokeDasharray={1.08} strokeDashoffset={1.08 * (1 - d)} strokeLinecap="round" transform={`rotate(-3 ${p.length * 36.7 + 34} 67)`} />
                      </svg>
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </AbsoluteFill>
      </Empuje>
      <Vineta fuerza={0.4} />
    </AbsoluteFill>
  );
};

/** Cifra amarilla + etiqueta, a un lado de la cabeza. */
export const CifraAmarilla: React.FC<{ cifra: string; etiqueta: string; x: number; y: number }> = ({ cifra, etiqueta, x, y }) => {
  const t = useT();
  const a = suave(t, 0, 0.3, Easing.out(Easing.back(1.7)));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, textAlign: "center", fontFamily: "YTMono", transform: `scale(${0.6 + 0.4 * a})`, opacity: Math.min(1, a * 1.5), filter: "drop-shadow(0 4px 16px rgba(0,0,0,.4))" }}>
      <div style={{ fontWeight: 700, fontSize: 190, lineHeight: "180px", background: "linear-gradient(180deg,#fff27a,#f2c81f)", WebkitBackgroundClip: "text", color: "transparent" }}>{cifra}</div>
      <div style={{ fontWeight: 500, fontSize: 76, color: "#fff", opacity: suave(t, 0.18, 0.25) }}>{etiqueta}</div>
    </div>
  );
};
