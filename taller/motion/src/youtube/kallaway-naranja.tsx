// Estilo «Kallaway» (referencia nok9rnFQcb4) adaptado a Amin. PROPUESTA (AMIN_1203_01). Lienzo 1920×1080.
// Composiciones: K7-Video (montaje completo sobre base.mp4) y K7-Capa (solo gráficos, transparente donde no hay fondo).
// Se renderiza con --public-dir=<borrador>/pub (base.mp4, fondo.jpg, capas/, fonts/).
import React from "react";
import {
  AbsoluteFill, Composition, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo,
  registerRoot, Sequence, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";

const F = "K7";
if (typeof document !== "undefined") {
  const h = delayRender("montserrat");
  Promise.all(
    [["Medium", "500"], ["Bold", "700"], ["ExtraBold", "800"]].map(([f, w]) =>
      new FontFace(F, `url(${staticFile(`fonts/Montserrat-${f}.ttf`)})`, { weight: w }).load().then((x) => document.fonts.add(x)),
    ),
  ).then(() => continueRender(h));
}

const AZUL = "#F2661A";
const BRILLO = "0 0 18px rgba(255,255,255,.50), 0 0 60px rgba(242,102,26,.60)";
const SOMBRA = "0 3px 16px rgba(0,0,0,.85), 0 0 40px rgba(0,0,0,.55)";

const useT = () => useCurrentFrame() / useVideoConfig().fps;
const s = (t: number, ini: number, dur = 0.35) =>
  interpolate(t, [ini, ini + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
/** aparición: opacidad + desenfoque + subida */
const entra = (p: number, dy = 24): React.CSSProperties => ({ opacity: p, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined, transform: `translateY(${(1 - p) * dy}px)` });
const sale = (t: number, dur: number, d = 0.18) => 1 - s(t, dur - d, d);

const Txt: React.FC<{ tam: number; peso?: number; color?: string; sombra?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ tam, peso = 800, color = "#fff", sombra, style, children }) => (
  <div style={{ fontFamily: F, fontSize: tam, fontWeight: peso, color, textShadow: sombra, lineHeight: 1.08, letterSpacing: tam > 100 ? -tam * 0.02 : 0, ...style }}>{children}</div>
);

/** palabra a palabra; *entre asteriscos* = azul */
const Palabras: React.FC<{ texto: string; ini?: number; paso?: number }> = ({ texto, ini = 0, paso = 0.09 }) => {
  const t = useT();
  let azul = false;
  return (
    <>
      {texto.split(" ").map((w, i) => {
        const abre = w.startsWith("*") || w.startsWith("«*"); const cierra = /\*[».,?!]*$/.test(w);
        const es = azul || abre; if (abre) azul = true; if (cierra) azul = false;
        return (
          <span key={i} style={{ display: "inline-block", marginRight: "0.26em", ...entra(s(t, ini + i * paso, 0.28), 16), color: es ? AZUL : undefined, textShadow: es ? "0 0 26px rgba(242,102,26,.85), 0 3px 14px rgba(0,0,0,.8)" : undefined }}>
            {w.replace(/\*/g, "")}
          </span>
        );
      })}
    </>
  );
};

const FondoGrafico: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const t = useT();
  const e = s(t, 0, 0.22);
  return (
    <AbsoluteFill style={{ opacity: e * sale(t, dur, 0.14), background: "radial-gradient(1200px 850px at 50% 45%, #8a3c12 0%, #06141A 38%, #06141A 74%)" }}>
      <AbsoluteFill style={{ transform: `scale(${1.04 - 0.04 * e + 0.035 * (t / dur)})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Titular: React.FC<any> = ({ arriba, grande, capa, dur, tam = 270 }) => {
  const t = useT(); const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const n = Math.max(1, Math.round(dur * fps));
  const size = Math.min(tam, 1700 / (grande.length * 0.74));
  return (
    <AbsoluteFill>
      <Img src={staticFile("fondo.jpg")} style={{ width: 1920, height: 1080 }} />
      <div style={{ position: "absolute", top: 52, width: "100%", textAlign: "center" }}><Txt tam={54} peso={700}><Palabras texto={arriba} /></Txt></div>
      <div style={{ position: "absolute", top: 128, width: "100%", textAlign: "center", ...entra(s(t, 0.12, 0.4), 50) }}>
        <Txt tam={size} sombra={BRILLO} style={{ whiteSpace: "nowrap", transform: `scale(${1 + 0.04 * (t / dur)})` }}>{grande}</Txt>
      </div>
      <Img src={staticFile(`${capa}/${String(Math.min(fr, n - 1)).padStart(5, "0")}.png`)} style={{ position: "absolute", width: 1920, height: 1080 }} />
    </AbsoluteFill>
  );
};

const Frase: React.FC<any> = ({ texto, dur }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ opacity: sale(t, dur) }}>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,9,12,.82) 0%, rgba(3,9,12,0) 36%)", opacity: s(t, 0, 0.3) }} />
      <div style={{ position: "absolute", left: 110, right: 110, bottom: 72, textAlign: "center" }}><Txt tam={64} sombra={SOMBRA}><Palabras texto={texto} /></Txt></div>
    </AbsoluteFill>
  );
};

const Rotulo: React.FC<any> = ({ titulo, sub, dur }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ opacity: sale(t, dur) }}>
      <div style={{ position: "absolute", left: 110, bottom: 130 }}>
        <div style={entra(s(t, 0, 0.35))}><Txt tam={96} sombra={BRILLO}>{titulo}</Txt></div>
        <div style={{ height: 6, width: 300 * s(t, 0.15, 0.4), background: AZUL, boxShadow: `0 0 20px ${AZUL}`, margin: "10px 0 14px" }} />
        <div style={entra(s(t, 0.25, 0.35))}><Txt tam={38} peso={500} sombra={SOMBRA}>{sub}</Txt></div>
      </div>
    </AbsoluteFill>
  );
};

const Cifra: React.FC<any> = ({ grande, sub, dur, tam }) => {
  const t = useT();
  const size = tam ?? Math.min(150, 460 / (grande.length * 0.68));
  return (
    <AbsoluteFill style={{ opacity: sale(t, dur) }}>
      <AbsoluteFill style={{ background: "linear-gradient(270deg, rgba(3,9,12,.80) 0%, rgba(3,9,12,0) 40%)", opacity: s(t, 0, 0.3) }} />
      <div style={{ position: "absolute", right: 60, top: 330, width: 440, textAlign: "right" }}>
        <div style={{ ...entra(s(t, 0, 0.4), 40) }}><Txt tam={size} sombra={BRILLO}>{grande}</Txt></div>
        <div style={{ marginTop: 18, ...entra(s(t, 0.25, 0.35)) }}><Txt tam={36} peso={700} sombra={SOMBRA}>{sub}</Txt></div>
      </div>
    </AbsoluteFill>
  );
};

const Panel: React.FC<any> = ({ titulo, sub, items, dur, ini, cx }) => {
  const t = useT(); const { fps } = useVideoConfig();
  const e = s(t, 0, 0.4); const x = s(t, dur - 0.22, 0.22);
  const ancho = 700;
  // la columna sigue a la cabeza: posición medida en cada corte (cabeza.py)
  const centro = (cx ?? [[0, 960]]).reduce((v: number, c: number[]) => (t + 0.001 >= c[0] ? c[1] : v), 960);
  const corre = Math.min(1220, Math.max(0, centro - ancho / 2));
  const paso = items.length > 4 ? 118 : 138;
  return (
    <AbsoluteFill style={{ background: "#06141A", opacity: s(t, 0, 0.12) * (1 - x) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920 - (1920 - ancho) * e, height: 1080, overflow: "hidden" }}>
        <OffthreadVideo muted src={staticFile("base.mp4")} startFrom={Math.round(ini * fps)} style={{ position: "absolute", left: -corre * e, top: 0, width: 1920, height: 1080 }} />
      </div>
      <div style={{ position: "absolute", left: 1920 - (1920 - ancho) * e, top: 0, width: 1920 - ancho, height: 1080, overflow: "hidden", borderLeft: "2px solid rgba(242,102,26,.55)", background: "radial-gradient(900px 620px at 88% -5%, rgba(242,102,26,.52), transparent 66%), radial-gradient(820px 720px at 105% 112%, rgba(242,102,26,.28), transparent 70%), #06141A" }}>
        <div style={{ position: "absolute", left: 90, top: 110, right: 60 }}>
          <Txt tam={titulo.length > 18 ? 54 : 74} sombra={BRILLO}><Palabras texto={titulo} ini={0.15} /></Txt>
          {sub ? <div style={{ marginTop: 14, ...entra(s(t, 0.35)) }}><Txt tam={32} peso={500} color="#FFF1DC">{sub}</Txt></div> : null}
        </div>
        {items.map((it: any, i: number) => {
          const p = s(t, Math.max(0.35 + i * 0.05, it.en), 0.35);
          return (
            <div key={i} style={{ position: "absolute", left: 100, top: 345 + i * paso, display: "flex", alignItems: "center", gap: 34, ...entra(p, 30) }}>
              <Txt tam={80} color={AZUL} sombra="0 0 28px rgba(242,102,26,.9)" style={{ width: 90 }}>{i + 1}.</Txt>
              <Txt tam={46} peso={700} style={{ maxWidth: 930 }}>{it.t}</Txt>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Seccion: React.FC<any> = ({ n, titulo, dur }) => {
  const t = useT();
  const nombres = ["Delay", "Estética", "Comunicación", "Idea ganadora"];
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center" }}>
        <div style={entra(s(t, 0.08))}><Txt tam={44} peso={700} color={AZUL} style={{ letterSpacing: 10 }}>PIEZA {n}</Txt></div>
        <div style={{ marginTop: 18, ...entra(s(t, 0.2, 0.45), 40) }}><Txt tam={Math.min(150, 1650 / (titulo.length * 0.72))} sombra={BRILLO} style={{ whiteSpace: "nowrap" }}>{titulo}</Txt></div>
      </div>
      <div style={{ position: "absolute", left: 310, width: 1300, top: 720, height: 4, background: "rgba(255,255,255,.14)" }} />
      <div style={{ position: "absolute", left: 310, top: 720, height: 4, background: AZUL, boxShadow: `0 0 22px ${AZUL}`, width: (1300 / 3) * (Math.max(0, n - 2) + (n > 1 ? s(t, 0.35, 0.7) : 0)) }} />
      {nombres.map((nm, i) => {
        const act = i + 1 === n; const hecho = i + 1 <= n;
        return (
          <div key={nm} style={{ position: "absolute", left: 310 + (1300 / 3) * i - 150, width: 300, top: 700, textAlign: "center", ...entra(s(t, 0.25 + i * 0.07)) }}>
            <div style={{ width: act ? 44 : 26, height: act ? 44 : 26, borderRadius: 99, margin: "0 auto", marginTop: act ? 0 : 9, background: hecho ? AZUL : "#0C2A33", boxShadow: act ? `0 0 34px ${AZUL}` : "none", border: act ? "4px solid #fff" : "none", boxSizing: "border-box" }} />
            <Txt tam={30} peso={act ? 800 : 500} color={act ? "#fff" : "#8fa6ab"} style={{ marginTop: act ? 22 : 31 }}>{nm}</Txt>
          </div>
        );
      })}
    </FondoGrafico>
  );
};

const Delay: React.FC<any> = ({ dur }) => {
  const t = useT();
  const p = s(t, 0.5, 1.0); const fin = Math.max(0.6, dur - 1.7);
  const q = s(t, fin, 0.5);
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", left: 160, top: 170, ...entra(s(t, 0.05)) }}><Txt tam={110} sombra={BRILLO}>Se tiene que entender</Txt></div>
      <svg width={1920} height={1080} style={{ position: "absolute", filter: `drop-shadow(0 0 16px ${AZUL})` }}>
        <line x1={170} y1={650} x2={1750} y2={650} stroke="#0C2A33" strokeWidth={6} />
        <line x1={170} y1={650} x2={170 + 520 * p} y2={650} stroke={AZUL} strokeWidth={12} strokeLinecap="round" />
        <circle cx={170} cy={650} r={18} fill="#fff" />
        <circle cx={170 + 520 * p} cy={650} r={26} fill={AZUL} stroke="#fff" strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 540, width: 300, top: 430, textAlign: "center", ...entra(q, 40) }}><Txt tam={150} sombra={BRILLO} style={{ whiteSpace: "nowrap", display: "flex", justifyContent: "center" }}>0,3 s</Txt></div>
      <div style={{ position: "absolute", left: 150, top: 710 }}><Txt tam={36} peso={500} color="#FFF1DC">empieza el vídeo</Txt></div>
      <div style={{ position: "absolute", left: 480, width: 420, top: 710, textAlign: "center", ...entra(q) }}><Txt tam={38} peso={800}>de qué trata</Txt></div>
    </FondoGrafico>
  );
};

const Tarjeta: React.FC<{ x: number; p: number; borde: string; children: React.ReactNode }> = ({ x, p, borde, children }) => (
  <div style={{ position: "absolute", left: x, top: 270, width: 760, height: 540, borderRadius: 36, border: `3px solid ${borde}`, boxShadow: `0 0 50px ${borde}66, inset 0 0 70px ${borde}22`, background: "rgba(12,42,51,.78)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, textAlign: "center", padding: 40, boxSizing: "border-box", ...entra(p, 50) }}>{children}</div>
);

const Contraste: React.FC<any> = ({ a, b, dur }) => {
  const t = useT();
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", top: 110, width: "100%", textAlign: "center" }}><Txt tam={72} sombra={BRILLO}><Palabras texto="Esto no tiene sentido" /></Txt></div>
      {[a, b].map((c: any, i: number) => (
        <Tarjeta key={i} x={i ? 1020 : 140} p={s(t, c.en, 0.45)} borde="#ff4457">
          <Txt tam={34} peso={500} color="#FFF1DC">Hablas de</Txt>
          <Txt tam={96}>{c.tema}</Txt>
          <Txt tam={44} peso={700} style={entra(s(t, c.en + 0.5))}>{c.mal}</Txt>
          <svg width={110} height={110} style={entra(s(t, c.en + 1.0))}><path d="M20 20 L90 90 M90 20 L20 90" stroke="#ff4457" strokeWidth={16} strokeLinecap="round" /></svg>
        </Tarjeta>
      ))}
    </FondoGrafico>
  );
};

const Palabra: React.FC<any> = ({ arriba, grande, sub, dur }) => {
  const t = useT();
  return (
    <FondoGrafico dur={dur}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 24 }}>
        <div style={entra(s(t, 0.05))}><Txt tam={56} peso={700}>{arriba}</Txt></div>
        <div style={entra(s(t, 0.2, 0.5), 50)}><Txt tam={Math.min(220, 1700 / (grande.length * 0.74))} sombra={BRILLO} style={{ whiteSpace: "nowrap" }}>{grande}</Txt></div>
        <Txt tam={46} peso={500} color="#FFF1DC"><Palabras texto={sub} ini={0.8} /></Txt>
      </AbsoluteFill>
    </FondoGrafico>
  );
};

const Reencuadre: React.FC<any> = ({ cambio, dur }) => {
  const t = useT();
  const raya = s(t, cambio - 0.35, 0.3); const nuevo = s(t, cambio, 0.45);
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center" }}><Txt tam={48} peso={700} color={AZUL}><Palabras texto="Cambia la frase" /></Txt></div>
      <div style={{ position: "absolute", top: 320, width: "100%", display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", opacity: 1 - 0.6 * nuevo }}>
          <div style={entra(s(t, 0.15))}><Txt tam={120} color="#FFF1DC">«Tengo miedo»</Txt></div>
          <div style={{ position: "absolute", left: 0, top: "52%", height: 12, width: `${raya * 100}%`, background: "#ff4457", boxShadow: "0 0 24px #ff4457" }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 640, width: "100%", textAlign: "center", ...entra(nuevo, 60) }}><Txt tam={132} sombra={BRILLO}>«Estoy emocionado»</Txt></div>
    </FondoGrafico>
  );
};

const Comparar: React.FC<any> = ({ cambio, dur }) => {
  const t = useT();
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", top: 110, width: "100%", textAlign: "center" }}><Txt tam={72} sombra={BRILLO}><Palabras texto="No es lo mismo" /></Txt></div>
      <Tarjeta x={140} p={s(t, 0.35, 0.45)} borde="#8fa6ab">
        <Txt tam={72}>REFERENCIA</Txt><Txt tam={42} peso={500} color="#FFF1DC">algo en lo que te inspiras</Txt>
      </Tarjeta>
      <Tarjeta x={1020} p={s(t, cambio, 0.45)} borde={AZUL}>
        <Txt tam={64} sombra={BRILLO}>IDEA GANADORA</Txt><Txt tam={42} peso={700}>ya funciona en el mercado:<br />está validada</Txt>
      </Tarjeta>
    </FondoGrafico>
  );
};

const Nichos: React.FC<any> = ({ a, b, c, dur }) => {
  const t = useT();
  return (
    <FondoGrafico dur={dur}>
      <div style={{ position: "absolute", top: 110, width: "100%", textAlign: "center" }}><Txt tam={66} sombra={BRILLO}><Palabras texto="Nicho: salud" /></Txt></div>
      {[["Vídeo A", "5 formas de perder grasa", a], ["Vídeo B", "5 cosas que no hacer si no quieres ganar grasa", b]].map(([k, v, en]: any, i) => (
        <Tarjeta key={k} x={i ? 1020 : 140} p={s(t, en, 0.45)} borde={AZUL}>
          <Txt tam={32} peso={700} color={AZUL}>{k}</Txt><Txt tam={64}>{v}</Txt>
        </Tarjeta>
      ))}
      <div style={{ position: "absolute", top: 880, width: "100%", textAlign: "center", ...entra(s(t, c, 0.45), 30) }}><Txt tam={62} sombra={BRILLO}>Misma temática = <span style={{ color: AZUL }}>idea ganadora</span></Txt></div>
    </FondoGrafico>
  );
};

const Cta: React.FC<any> = ({ titulo, sub, dur }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ opacity: sale(t, dur) }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 80, display: "flex", justifyContent: "center", ...entra(s(t, 0, 0.45), 60) }}>
        <div style={{ padding: "26px 54px", borderRadius: 26, background: "rgba(12,42,51,.90)", border: `3px solid ${AZUL}`, boxShadow: `0 0 46px ${AZUL}88`, textAlign: "center" }}>
          <Txt tam={58}>{titulo}</Txt>
          <Txt tam={32} peso={500} color="#FFF1DC" style={{ marginTop: 8 }}>{sub} ↓</Txt>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PIEZAS: Record<string, React.FC<any>> = { titular: Titular, frase: Frase, rotulo: Rotulo, cifra: Cifra, panel: Panel, seccion: Seccion, delay: Delay, contraste: Contraste, palabra: Palabra, reencuadre: Reencuadre, comparar: Comparar, nichos: Nichos, cta: Cta };

type Plan = { fps: number; frames: number; eventos: any[] };
const Montaje: React.FC<{ plan: Plan; conBase: boolean }> = ({ plan, conBase }) => (
  <AbsoluteFill style={{ background: conBase ? "#000" : undefined }}>
    {conBase ? <OffthreadVideo muted src={staticFile("base.mp4")} style={{ width: 1920, height: 1080 }} /> : null}
    {plan.eventos.map((e, i) => {
      const C = PIEZAS[e.pieza]; const from = Math.round(e.ini * plan.fps); const n = Math.max(1, Math.round(e.fin * plan.fps) - from);
      return <Sequence key={i} from={from} durationInFrames={n} name={`${e.pieza} ${i}`}><C {...e} dur={n / plan.fps} /></Sequence>;
    })}
  </AbsoluteFill>
);

const Root = () => (
  <>
    {([["K7-Video", true], ["K7-Capa", false]] as const).map(([id, conBase]) => (
      <Composition key={id} id={id} component={Montaje as any} width={1920} height={1080} fps={30} durationInFrames={30}
        defaultProps={{ plan: { fps: 30, frames: 30, eventos: [] }, conBase }}
        calculateMetadata={({ props }: any) => ({ durationInFrames: props.plan.frames, fps: props.plan.fps, props: { ...props, conBase } })} />
    ))}
  </>
);
registerRoot(Root);
