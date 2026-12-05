import React from "react";
import { useCurrentFrame } from "remotion";
import { Antetitulo, Nota, Titular } from "../componentes/texto";
import { Trazo, tramo } from "../componentes/animacion";
import { COLOR, SANS, SEGURA, SERIF } from "../tema";
import { Columna, type PropsEscena } from "./comun";

export const Gancho: React.FC<PropsEscena> = ({ t: { escena: s } }) => {
  const f = useCurrentFrame();
  return (
    <Columna arriba={360} abajo={1460} hueco={70}>
      {s.texto?.antetitulo && <Antetitulo texto={s.texto.antetitulo} en={-20} />}
      <Titular texto={s.texto!.titulo!} en={-16} paso={2} px={156} ancho={SEGURA.ancho} />
      <svg width={420} height={50} viewBox="0 0 420 50">
        <Trazo p={tramo(f, 30, 62)} d="M 8 30 C 110 8, 250 46, 412 16" stroke={COLOR.acento} strokeWidth={3} />
      </svg>
    </Columna>
  );
};

export const Frase: React.FC<PropsEscena> = ({ t: { escena: s } }) => (
  <Columna>
    {s.texto?.antetitulo && <Antetitulo texto={s.texto.antetitulo} />}
    <Titular texto={s.texto!.titulo!} en={4} px={122} ancho={SEGURA.ancho} />
    {s.texto?.nota && <Nota texto={s.texto.nota} en={24} />}
  </Columna>
);

export const Cifra: React.FC<PropsEscena> = ({ t: { escena: s } }) => {
  const f = useCurrentFrame();
  const p = tramo(f, 4, 40);
  const r = 330;
  return (
    <Columna hueco={30}>
      {s.texto?.antetitulo && <Antetitulo texto={s.texto.antetitulo} />}
      <div style={{ position: "relative", width: r * 2, height: r * 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={r * 2} height={r * 2} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
          <circle cx={r} cy={r} r={r - 4} fill="none" stroke={COLOR.linea} strokeWidth={2} />
          <circle cx={r} cy={r} r={r - 4} fill="none" stroke={COLOR.acento} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        </svg>
        <div style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 380, color: COLOR.hueso, opacity: tramo(f, 0, 18), fontVariantNumeric: "lining-nums tabular-nums" }}>
          {Math.round(s.datos!.valor! * p)}<span style={{ fontSize: 150, color: COLOR.acento }}>{s.datos?.sufijo}</span>
        </div>
      </div>
      {s.texto?.titulo && <Titular texto={s.texto.titulo} en={16} px={76} ancho={SEGURA.ancho} />}
      {s.texto?.nota && <Nota texto={s.texto.nota} en={30} />}
    </Columna>
  );
};

export const Cierre: React.FC<PropsEscena> = ({ t: { escena: s } }) => {
  const f = useCurrentFrame();
  return (
    <Columna arriba={360} abajo={1480} hueco={80}>
      <Titular texto={s.texto!.titulo!} en={4} px={140} ancho={SEGURA.ancho} paso={5} />
      {s.texto?.nota && (
        <div style={{ opacity: tramo(f, 34, 56), border: `1.5px solid ${COLOR.acento}`, borderRadius: 60, padding: "24px 52px", fontFamily: SANS, fontWeight: 500, fontSize: 36, color: COLOR.hueso }}>{s.texto.nota}</div>
      )}
      {s.texto?.antetitulo && <div style={{ fontFamily: SANS, fontSize: 30, color: COLOR.humo, opacity: tramo(f, 44, 70), textAlign: "center" }}>{s.texto.antetitulo}</div>}
    </Columna>
  );
};
