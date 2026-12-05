// Tipografía cinética: *clave* en cursiva y acento; ajuste de tamaño medido en el navegador.
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { COLOR, SANS, SERIF } from "../tema";
import { tramo } from "./animacion";

type Ficha = { t: string; clave: boolean };

export function fichas(texto: string): Ficha[] {
  let dentro = false;
  return texto.trim().split(/\s+/).map((w) => {
    const abre = w.startsWith("*"), cierra = /\*[.,;:?!»)]*$/.test(w);
    const clave = dentro || abre;
    if (abre) dentro = true;
    if (cierra) dentro = false;
    return { t: w.replace(/\*/g, ""), clave };
  });
}

let lienzo: CanvasRenderingContext2D | null = null;
function partir(f: Ficha[], px: number, ancho: number): { lineas: Ficha[][]; cabe: boolean } {
  lienzo ??= document.createElement("canvas").getContext("2d")!;
  const medir = (x: Ficha) => { lienzo!.font = `${x.clave ? "italic " : ""}500 ${px}px ${SERIF}`; return lienzo!.measureText(x.t).width; };
  const lineas: Ficha[][] = [[]];
  let w = 0, cabe = true;
  for (const x of f) {
    const a = medir(x), hueco = w ? px * 0.24 : 0;
    if (a > ancho) cabe = false;
    if (w && w + hueco + a > ancho) { lineas.push([x]); w = a; }
    else { lineas[lineas.length - 1].push(x); w += hueco + a; }
  }
  return { lineas, cabe };
}

export const Titular: React.FC<{ texto: string; en?: number; px?: number; ancho: number; maxLineas?: number; paso?: number }> =
  ({ texto, en = 0, px = 128, ancho, maxLineas = 4, paso = 3 }) => {
    const frame = useCurrentFrame();
    const { lineas, tam } = useMemo(() => {
      const f = fichas(texto);
      let tam = px, r = partir(f, tam, ancho);
      while (tam > 48 && (!r.cabe || r.lineas.length > maxLineas)) { tam -= 4; r = partir(f, tam, ancho); }
      return { lineas: r.lineas, tam };
    }, [texto, px, ancho, maxLineas]);
    let n = 0;
    return (
      <div style={{ fontFamily: SERIF, fontWeight: 500, fontSize: tam, lineHeight: 1.04, color: COLOR.hueso, textAlign: "center", width: ancho, textShadow: "0 3px 28px rgba(0,0,0,0.55)" }}>
        {lineas.map((linea, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "center", gap: tam * 0.24, whiteSpace: "nowrap" }}>
            {linea.map((x, k) => {
              const ini = en + n++ * paso;
              const p = tramo(frame, ini, ini + 24);
              return (
                <span key={k} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * tam * 0.28}px)`, filter: p < 1 ? `blur(${(1 - p) * 12}px)` : undefined, color: x.clave ? COLOR.acento : undefined, fontStyle: x.clave ? "italic" : "normal" }}>{x.t}</span>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

export const Antetitulo: React.FC<{ texto: string; en?: number }> = ({ texto, en = 0 }) => {
  const p = tramo(useCurrentFrame(), en, en + 26);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: p }}>
      <div style={{ width: 90 * p, height: 2, background: COLOR.acento }} />
      <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 32, letterSpacing: 9 - p * 3, textTransform: "uppercase", color: COLOR.humo, textAlign: "center" }}>{texto}</div>
    </div>
  );
};

export const Nota: React.FC<{ texto: string; en?: number }> = ({ texto, en = 0 }) => {
  const p = tramo(useCurrentFrame(), en, en + 24);
  return <div style={{ fontFamily: SANS, fontWeight: 400, fontSize: 36, color: COLOR.humo, textAlign: "center", opacity: p }}>{texto}</div>;
};
