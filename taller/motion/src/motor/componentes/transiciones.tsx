// Biblioteca de transiciones. p = avance 0→1; entra=true para la escena nueva.
import React from "react";
import { AbsoluteFill } from "remotion";
import type { Transicion } from "../guion/esquema.ts";
import { COLOR } from "../tema";
import { tramo, SIMETRICA } from "./animacion";

const lineal = (x: number) => x;
const sale = (p: number) => 1 - tramo(p * 100, 0, 50, lineal);   // la vieja desaparece del todo…
const llega = (p: number) => tramo(p * 100, 44, 90, lineal);    // …antes de que entre la nueva

export function estiloTransicion(tipo: Transicion, p: number, entra: boolean): React.CSSProperties {
  const op = entra ? llega(p) : sale(p);
  const resto = entra ? 1 - p : p;
  switch (tipo) {
    case "corte": return {};
    case "fundido": return { opacity: op };
    case "desenfoque": return { opacity: op, filter: `blur(${resto * 34}px)` };
    case "empuje": return { opacity: op, transform: `translateY(${(entra ? 1 : -1) * resto * 320}px)` };
    case "atraviesa": return { opacity: op, transform: `scale(${entra ? 1 - 0.18 * resto : 1 + 0.35 * resto})` };
    case "cortina": return { clipPath: entra ? `inset(${(1 - p) * 100}% 0 0 0)` : `inset(0 0 ${p * 100}% 0)` };
  }
}

export const Transicionar: React.FC<{ frame: number; duracion: number; entrada: number; salida: number; tipoEntrada: Transicion; tipoSalida: Transicion; children: React.ReactNode }> =
  ({ frame, duracion, entrada, salida, tipoEntrada, tipoSalida, children }) => {
    let estilo: React.CSSProperties = {};
    if (entrada && frame < entrada) estilo = estiloTransicion(tipoEntrada, tramo(frame, 0, entrada, SIMETRICA), true);
    else if (salida && frame >= duracion) estilo = estiloTransicion(tipoSalida, tramo(frame, duracion, duracion + salida, SIMETRICA), false);
    const entrando = entrada > 0 && frame < entrada && tipoEntrada === "cortina";
    return (
      <>
        <AbsoluteFill style={estilo}>{children}</AbsoluteFill>
        {entrando && <div style={{ position: "absolute", left: 0, width: "100%", height: 3, top: `${(1 - tramo(frame, 0, entrada, SIMETRICA)) * 100}%`, background: COLOR.acento }} />}
      </>
    );
  };
