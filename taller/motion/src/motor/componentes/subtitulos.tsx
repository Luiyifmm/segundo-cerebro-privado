// Subtítulos por unidades de sentido: se corta en puntuación y no se deja una palabra suelta.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { PalabraF } from "../guion/tiempo.ts";
import { COLOR, SANS, SEGURA, SUBTITULO_Y } from "../tema";
import { tramo } from "./animacion";
import { agrupar } from "../guion/subtitulos.ts";

export const Subtitulos: React.FC<{ palabras: PalabraF[] }> = ({ palabras }) => {
  const f = useCurrentFrame();
  const grupos = agrupar(palabras);
  const i = grupos.findIndex((g, k) => f >= g[0].desde - 3 && f < (grupos[k + 1]?.[0].desde ?? g[g.length - 1].hasta + 18) - 3);
  if (i < 0) return null;
  const g = grupos[i];
  const p = tramo(f, g[0].desde - 3, g[0].desde + 5);
  return (
    <div style={{ position: "absolute", left: SEGURA.x, width: SEGURA.ancho, top: SUBTITULO_Y, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: 1.3, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, textShadow: "0 2px 18px rgba(0,0,0,0.85)" }}>
      {g.map((w, k) => (
        <span key={k} style={{ color: f >= w.desde ? COLOR.hueso : "rgba(237,232,223,0.45)" }}>{w.texto} </span>
      ))}
    </div>
  );
};
