import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Mezcla } from "./componentes/audio";
import { Camara } from "./componentes/camara";
import { Acabado, Fondo } from "./componentes/fondo";
import { useFuentes } from "./componentes/fuentes";
import { Subtitulos } from "./componentes/subtitulos";
import { Transicionar } from "./componentes/transiciones";
import { ESCENAS } from "./escenas/registro";
import type { Guion } from "./guion/esquema.ts";
import { construirLinea, type EscenaT } from "./guion/tiempo.ts";

const ADELANTO = 8;

const Capa: React.FC<{ t: EscenaT; siguiente?: EscenaT; guion: Guion }> = ({ t, siguiente, guion }) => {
  const frame = useCurrentFrame();
  const s = t.escena;
  const Dibujo = ESCENAS[s.tipo];
  const adelanto = t.entrada ? ADELANTO : 0;
  // las anclas se desplazan lo mismo: siguen cayendo en el mismo instante del vídeo
  const conAdelanto = { ...t, palabras: t.palabras.map((w) => ({ ...w, desde: w.desde + adelanto, hasta: w.hasta + adelanto })) };
  const subs = s.animacion?.subtitulos ?? guion.subtitulos ?? true;
  return (
    <>
    <Transicionar frame={frame} duracion={t.duracion} entrada={t.entrada} salida={t.salida}
      tipoEntrada={s.animacion?.transicion ?? "fundido"} tipoSalida={siguiente?.escena.animacion?.transicion ?? "fundido"}>
      <Camara tipo={s.animacion?.camara ?? "acercar"} duracion={t.duracion + t.salida}>
        {/* el contenido arranca antes para llegar ya formado a mitad de la transición */}
        <Sequence from={-adelanto} layout="none"><Dibujo t={conAdelanto} guion={guion} /></Sequence>
      </Camara>
    </Transicionar>
      {/* fuera de la transición y solo dentro de su escena: nunca dos subtítulos a la vez */}
      {subs && frame < t.duracion && t.palabras.length > 0 && <Subtitulos palabras={t.palabras} />}
    </>
  );
};

export const VideoGuion: React.FC<{ guion: Guion }> = ({ guion }) => {
  const linea = useMemo(() => construirLinea(guion), [guion]);
  const fuentes = useFuentes();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Fondo linea={linea} />
      {fuentes && linea.escenas.map((t, i) => (
        <Sequence key={t.escena.id} name={t.escena.id} from={t.desde} durationInFrames={t.duracion + t.salida}>
          <Capa t={t} siguiente={linea.escenas[i + 1]} guion={guion} />
        </Sequence>
      ))}
      <Acabado />
      <Mezcla guion={guion} linea={linea} />
    </AbsoluteFill>
  );
};
