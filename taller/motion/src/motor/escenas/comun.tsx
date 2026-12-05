import React from "react";
import { AbsoluteFill } from "remotion";
import type { Guion } from "../guion/esquema.ts";
import type { EscenaT } from "../guion/tiempo.ts";
import { SEGURA } from "../tema";

export type PropsEscena = { t: EscenaT; guion: Guion };

/** Columna centrada dentro de la zona segura, por encima de los subtítulos. */
export const Columna: React.FC<{ arriba?: number; abajo?: number; hueco?: number; children: React.ReactNode }> =
  ({ arriba = SEGURA.arriba, abajo = 1380, hueco = 52, children }) => (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: SEGURA.x, width: SEGURA.ancho, top: arriba, height: abajo - arriba, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: hueco }}>{children}</div>
    </AbsoluteFill>
  );
