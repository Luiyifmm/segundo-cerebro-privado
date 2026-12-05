// Voz, música (baja cuando hay voz) y sonidos con archivo propio. Los sonidos por "tipo" los pone real-sfx.
import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import type { Guion } from "../guion/esquema.ts";
import { fotogramaAncla, type LineaTiempo } from "../guion/tiempo.ts";

export const Mezcla: React.FC<{ guion: Guion; linea: LineaTiempo }> = ({ guion, linea }) => {
  const voz = guion.voz?.palabras ?? [];
  const alto = guion.musica?.volumen ?? 0.35, bajo = guion.musica?.volumenConVoz ?? 0.12;
  const volumenMusica = (f: number) => {
    const s = f / linea.fps;
    const d = Math.min(...voz.map((w) => Math.max(w.inicio - s, s - w.fin, 0)), 9); // distancia a la voz
    const nivel = interpolate(d, [0.1, 0.6], [bajo, alto], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return nivel * interpolate(f, [0, 15, linea.duracion - 30, linea.duracion], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  };
  return (
    <>
      {guion.voz && <Audio src={staticFile(guion.voz.archivo)} />}
      {guion.musica && <Audio src={staticFile(guion.musica.archivo)} volume={volumenMusica} loop loopVolumeCurveBehavior="extend" />}
      {linea.escenas.flatMap((t) => (t.escena.sfx ?? []).map((x, i) => {
        if (!x.archivo) return null;
        const f = x.ancla ? fotogramaAncla(t, x.ancla) ?? 0 : Math.round((x.en ?? 0) * linea.fps);
        return <Sequence key={`${t.escena.id}-${i}`} from={t.desde + f}><Audio src={staticFile(x.archivo)} volume={x.volumen ?? 0.7} /></Sequence>;
      }))}
    </>
  );
};
