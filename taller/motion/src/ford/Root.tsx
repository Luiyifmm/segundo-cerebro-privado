import React from "react";
import { Composition } from "remotion";
import { FordExplicativo, DURACION_FORD } from "./Ford";
import { FordExplicativo25, DURACION_FORD25 } from "./Ford25";

export const RootFord: React.FC = () => (
  <>
    <Composition id="FordExplicativo" component={FordExplicativo} durationInFrames={DURACION_FORD} fps={30} width={1080} height={1920} />
    <Composition id="FordExplicativo25" component={FordExplicativo25} durationInFrames={DURACION_FORD25} fps={60} width={1080} height={1920} />
  </>
);
