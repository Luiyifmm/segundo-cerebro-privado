import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// PROPUESTA 24-11 · c114 «Palabra clave gigante como textura de fondo» (visto en EarnEdits): la palabra que resume la frase,
// enorme, tenue y cortada por los bordes; entra con un fundido corto y crece muy despacio (nada quieto). Fondo transparente.
export type PalabraFondoProps = { palabra: string; y?: number; opacidad?: number; tamano?: number; color?: string; deriva?: number; entrada?: number };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const PalabraFondo: React.FC<PalabraFondoProps> = ({ palabra, y = 500, opacidad = 0.14, tamano = 330, color = "#FFFFFF", deriva = 0.05, entrada = 0.2 }) => {
  const [h] = useState(() => delayRender("fuente"));
  useEffect(() => { new FontFace("SFB", `url(${staticFile("marca/f/sfpro-bold.otf")})`).load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h)); }, [h]);
  const f = useCurrentFrame(), { fps, durationInFrames } = useVideoConfig(), t = f / fps;
  const op = interpolate(t, [0, entrada], [0, opacidad], clamp);
  const k = 1 + deriva * (f / durationInFrames);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -200, right: -200, top: y - tamano / 2, textAlign: "center", fontFamily: "SFB", fontSize: tamano, lineHeight: 1, letterSpacing: -tamano * 0.05,
        color, opacity: op, transform: `scale(${k})`, whiteSpace: "nowrap", textTransform: "uppercase" }}>{palabra}</div>
    </AbsoluteFill>
  );
};
