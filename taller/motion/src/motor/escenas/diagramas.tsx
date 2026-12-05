import React from "react";
import { useCurrentFrame } from "remotion";
import { Antetitulo, Nota, Titular } from "../componentes/texto";
import { SIMETRICA, Trazo, tramo } from "../componentes/animacion";
import { fotogramaAncla } from "../guion/tiempo.ts";
import { COLOR, SANS, SEGURA, SERIF } from "../tema";
import { Columna, type PropsEscena } from "./comun";

const Cabecera: React.FC<PropsEscena> = ({ t: { escena: s } }) => (
  <>
    {s.texto?.antetitulo && <Antetitulo texto={s.texto.antetitulo} />}
    {s.texto?.titulo && <Titular texto={s.texto.titulo} en={4} px={82} ancho={SEGURA.ancho} maxLineas={3} />}
  </>
);

/** Una fila de marcas por persona: se encienden tantas como veces asistió. */
export const Asistencia: React.FC<PropsEscena> = (props) => {
  const f = useCurrentFrame();
  const { t } = props;
  const filas = t.escena.datos!.filas!;
  const max = t.escena.datos!.maximo ?? Math.max(...filas.map((x) => x.valor));
  const ancho = 640, celda = ancho / max;
  return (
    <Columna hueco={64}>
      <Cabecera {...props} />
      <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        {filas.map((fila, i) => {
          const en = (fila.ancla ? fotogramaAncla(t, fila.ancla) : null) ?? 18 + i * 16;
          const entra = tramo(f, 6 + i * 4, 26 + i * 4);
          const lleno = tramo(f, en - 4, en + 6 + fila.valor * 1.5, SIMETRICA) * fila.valor;
          const mayor = fila.valor === max;
          return (
            <div key={i} style={{ width: SEGURA.ancho, opacity: entra, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
              <div style={{ width: 70, fontFamily: SERIF, fontStyle: "italic", fontWeight: 500, fontSize: 56, color: COLOR.humo }}>{fila.etiqueta}</div>
              <div style={{ width: ancho, display: "flex" }}>
                {Array.from({ length: max }, (_, k) => {
                  const on = Math.max(0, Math.min(1, lleno - k));
                  return (
                    <div key={k} style={{ width: celda, display: "flex", justifyContent: "center" }}>
                      <div style={{ width: 20, height: 68, borderRadius: 10, background: COLOR.linea, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", bottom: 0, width: "100%", height: `${on * 100}%`, background: mayor ? COLOR.acento : COLOR.hueso }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ width: 82, textAlign: "right", fontFamily: SERIF, fontWeight: 500, fontSize: 70, color: mayor && lleno > 0 ? COLOR.acento : COLOR.hueso, fontVariantNumeric: "lining-nums tabular-nums" }}>{f >= en - 4 ? Math.round(lleno) : ""}</div>
            </div>
          );
        })}
      </div>
      {t.escena.datos?.unidad && <Nota texto={t.escena.datos.unidad} en={20} />}
    </Columna>
  );
};

export const Curva: React.FC<PropsEscena> = (props) => {
  const f = useCurrentFrame();
  const d = props.t.escena.datos!;
  const W = 870, H = 660, x0 = 90, x1 = 820, y0 = 520, y1 = 60;
  const maxY = Math.max(...d.puntos!.map((p) => p.y));
  const pts = d.puntos!.map((p, i) => ({ x: x0 + 40 + (i / (d.puntos!.length - 1)) * (x1 - x0 - 80), y: y0 - 50 - (p.y / maxY) * (y0 - y1 - 90), n: p.x }));
  const camino = pts.map((p, i) => {
    if (!i) return `M ${p.x} ${p.y}`;
    const a = pts[i - 1], m = (p.x - a.x) / 2;
    return `C ${a.x + m} ${a.y}, ${p.x - m} ${p.y}, ${p.x} ${p.y}`;
  }).join(" ");
  const p = tramo(f, 24, 80, SIMETRICA);
  const fin = pts[pts.length - 1];
  const halo = tramo(f, 78, 100);
  return (
    <Columna hueco={50}>
      <Cabecera {...props} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Trazo p={tramo(f, 8, 30)} d={`M ${x0} ${y1} L ${x0} ${y0} L ${x1} ${y0}`} stroke={COLOR.linea} strokeWidth={3} />
        {pts.map((q, i) => (
          <g key={i} opacity={tramo(f, 18 + i * 5, 32 + i * 5)}>
            <line x1={q.x} y1={y0} x2={q.x} y2={q.y} stroke={COLOR.linea} strokeWidth={2} strokeDasharray="3 9" />
            <text x={q.x} y={y0 + 54} textAnchor="middle" fill={COLOR.humo} fontFamily={SANS} fontSize={34}>{q.n}</text>
          </g>
        ))}
        <Trazo p={p} d={camino} stroke={COLOR.acento} strokeWidth={6} />
        {pts.map((q, i) => (
          <circle key={i} cx={q.x} cy={q.y} r={11 * tramo(p * 1000, (i / pts.length) * 1000, (i / pts.length) * 1000 + 120)} fill={i === pts.length - 1 ? COLOR.acento : COLOR.hueso} />
        ))}
        <circle cx={fin.x} cy={fin.y} r={14 + 34 * halo} fill="none" stroke={COLOR.acento} strokeWidth={2} opacity={halo * 0.6} />
        {d.ejeY && <text transform={`translate(${x0 - 38} ${(y0 + y1) / 2}) rotate(-90)`} textAnchor="middle" fill={COLOR.humo} fontFamily={SANS} fontSize={34} opacity={tramo(f, 14, 34)}>{d.ejeY}</text>}
        {d.ejeX && <text x={(x0 + x1) / 2} y={H - 8} textAnchor="middle" fill={COLOR.humo} fontFamily={SANS} fontSize={32} opacity={tramo(f, 22, 40)}>{d.ejeX}</text>}
      </svg>
      {props.t.escena.texto?.nota && <Nota texto={props.t.escena.texto.nota} en={40} />}
    </Columna>
  );
};

export const Pasos: React.FC<PropsEscena> = (props) => {
  const f = useCurrentFrame();
  const { t } = props;
  const pasos = t.escena.datos!.pasos!;
  const salto = Math.min(34, Math.floor((t.duracion * 0.6) / pasos.length));
  return (
    <Columna hueco={80}>
      <Cabecera {...props} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        {pasos.map((paso, i) => {
          const en = 14 + i * salto;
          const p = tramo(f, en, en + 22);
          const ultimo = i === pasos.length - 1;
          return (
            <React.Fragment key={i}>
              {i > 0 && (
                <svg width={20} height={96}>
                  <Trazo p={tramo(f, en - 16, en + 4)} d="M 10 6 L 10 90" stroke={COLOR.acento} strokeWidth={3} />
                </svg>
              )}
              <div style={{ width: 620, height: 138, borderRadius: 24, border: `1.5px solid ${ultimo ? COLOR.acento : COLOR.linea}`, background: ultimo ? "rgba(217,165,102,0.12)" : "rgba(237,232,223,0.035)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.96 + 0.04 * p})`, fontFamily: SERIF, fontWeight: 500, fontSize: 70, color: ultimo ? COLOR.acento : COLOR.hueso }}>
                <span style={{ position: "absolute", left: 34, fontFamily: SANS, fontSize: 24, color: COLOR.humo }}>{String(i + 1).padStart(2, "0")}</span>
                {paso}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {t.escena.texto?.nota && <Nota texto={t.escena.texto.nota} en={14 + pasos.length * salto} />}
    </Columna>
  );
};
