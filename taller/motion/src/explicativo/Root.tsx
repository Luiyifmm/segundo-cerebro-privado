import React from "react";
import { Composition } from "remotion";
import { VasoExplicativo, DURACION_VASO } from "./Vaso";

export const RootExplicativo: React.FC = () => (
  <Composition id="VasoExplicativo" component={VasoExplicativo} durationInFrames={DURACION_VASO} fps={30} width={1080} height={1920} />
);
