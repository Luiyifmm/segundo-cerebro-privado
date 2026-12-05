import React from "react";
import { Composition, Still } from "remotion";
import datos from "./linea.json";
import { FPS, Hoja, Sala1147 } from "./Video";

export const Root: React.FC = () => <>
  <Composition id="Sala1147" component={Sala1147} durationInFrames={Math.round(datos.duracion * FPS)} fps={FPS} width={1080} height={1920} />
  <Still id="Elenco" component={Hoja} width={1600} height={2060} />
</>;
