// Punto de entrada propio (no toca las composiciones de siempre).
//   Capa con transparencia para Premiere:
//   npx remotion render src/youtube/index.tsx YT-Capa out/capa.mov --props=plan.json --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
//   Demos: YT-Demo-Alex · YT-Demo-Guillermo
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, Sequence, staticFile } from "remotion";
import { Avisos, CifraAmarilla, Destello, Mancha, MonoOscuro, PaginaTrama, SubEscalera, TituloOro } from "./alex";
import { CifraGrande, Documento, Pasos, Pauta, SubCentro } from "./guillermo";
import demoAlex from "./demo-alex.json";
import demoGuillermo from "./demo-guillermo.json";

const PIEZAS: Record<string, React.FC<any>> = {
  "alex.subEscalera": SubEscalera, "alex.tituloOro": TituloOro, "alex.paginaTrama": PaginaTrama, "alex.destello": Destello,
  "alex.mancha": Mancha, "alex.avisos": Avisos, "alex.monoOscuro": MonoOscuro, "alex.cifraAmarilla": CifraAmarilla,
  "g.subCentro": SubCentro, "g.cifraGrande": CifraGrande, "g.pauta": Pauta, "g.pasos": Pasos, "g.documento": Documento,
};

export type Evento = { pieza: string; ini: number; dur: number; datos?: Record<string, unknown> };
export type Plan = { fps: number; duracion: number; fondo?: string; eventos: Evento[] };

const Capa: React.FC<Plan> = ({ fps, fondo, eventos }) => (
  <AbsoluteFill>
    {fondo ? <Img src={staticFile(fondo)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
    {eventos.map((e, i) => {
      const P = PIEZAS[e.pieza];
      if (!P) throw new Error("pieza desconocida: " + e.pieza);
      return (
        <Sequence key={i} from={Math.round(e.ini * fps)} durationInFrames={Math.max(1, Math.round(e.dur * fps))}>
          <P dur={e.dur} {...(e.datos ?? {})} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

const comp = (id: string, plan: Plan) => (
  <Composition id={id} component={Capa as React.FC<any>} width={1920} height={1080} fps={plan.fps} durationInFrames={Math.round(plan.duracion * plan.fps)} defaultProps={plan}
    calculateMetadata={({ props }: any) => ({ fps: props.fps, durationInFrames: Math.round(props.duracion * props.fps) })} />
);

registerRoot(() => (
  <>
    {comp("YT-Capa", { fps: 25, duracion: 2, eventos: [] })}
    {comp("YT-Demo-Alex", demoAlex as Plan)}
    {comp("YT-Demo-Guillermo", demoGuillermo as Plan)}
  </>
));
