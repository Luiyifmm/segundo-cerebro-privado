import React from "react";
import { Composition } from "remotion";
import muestra from "./guiones/mera-exposicion.json";
import { validarGuion, type Guion } from "./guion/esquema.ts";
import { construirLinea } from "./guion/tiempo.ts";
import { LIENZO } from "./tema";
import { VideoGuion } from "./Video";

/** Una sola composición: el guion llega como props (--props) y decide duración y fps. */
export const RootMotor: React.FC = () => (
  <Composition
    id="Guion" component={VideoGuion} width={LIENZO.ancho} height={LIENZO.alto} fps={30} durationInFrames={1}
    defaultProps={{ guion: muestra as unknown as Guion }}
    calculateMetadata={({ props }) => {
      const errores = validarGuion(props.guion);
      if (errores.length) throw new Error("Guion no válido:\n" + errores.join("\n"));
      const l = construirLinea(props.guion);
      return { durationInFrames: l.duracion, fps: l.fps, defaultOutName: props.guion.id };
    }}
  />
);
