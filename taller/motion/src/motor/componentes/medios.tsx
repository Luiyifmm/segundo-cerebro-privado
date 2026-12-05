// Imagen o vídeo a pantalla completa, con oscurecido para que el texto se lea.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from "remotion";
import type { Recurso } from "../guion/esquema.ts";
import { COLOR, SANS, SEGURA } from "../tema";

export const Medio: React.FC<{ recurso: Recurso }> = ({ recurso }) => {
  const estilo: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.75) contrast(1.05)" };
  return (
    <AbsoluteFill>
      {recurso.tipo === "video" ? <OffthreadVideo muted src={staticFile(recurso.src)} style={estilo} /> : <Img src={staticFile(recurso.src)} style={estilo} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,7,10,0.8) 0%, rgba(6,7,10,0.15) 35%, rgba(6,7,10,0.25) 60%, rgba(6,7,10,0.92) 100%)" }} />
      {recurso.credito && <div style={{ position: "absolute", left: SEGURA.x, top: SEGURA.abajo - 40, fontFamily: SANS, fontSize: 24, color: COLOR.humo }}>{recurso.credito}</div>}
    </AbsoluteFill>
  );
};
