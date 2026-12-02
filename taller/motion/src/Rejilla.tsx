import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// PROPUESTA 24-11 · Rejilla de imágenes (equivalente propio al «Grid plugin» de EarnEdits).
// Las imágenes entran en cascada (o cada una en su segundo, p. ej. cuando se nombra), la rejilla se mueve despacio (nada quieto)
// y opcionalmente se RESALTA una (las demás se apagan). Fondo transparente por defecto → ProRes 4444 con alfa para Premiere.
// Lienzo 1080×1920: en secuencias 4K de Amin, Escala 200 en Premiere.
// Render (≈5 s para 4 s, comprobado 24-11): desde ~/Videos-Remotion/motion
//   npx remotion render src/index.ts Rejilla salida.mov --codec prores --prores-profile 4444 --image-format png --pixel-format yuva444p10le --props='{"imagenes":[…],"columnas":4,"duracion":4}'
// Luego a Premiere con premiere/recetas/imagenes-en-secuencia.jsx (vale para .mov) o a mano en una pista libre.
// Zona segura de IG (1080×1920: y 240–1580): con 10 imágenes, 4 columnas caben; con 3 columnas la 4.ª fila baja a ~1700.
export type RejillaProps = {
  imagenes: string[]; // rutas dentro de public/
  columnas?: number; // 3
  margen?: number; // px a cada lado (60)
  hueco?: number; // px entre celdas (22)
  y?: number; // borde superior de la rejilla (420)
  proporcion?: number; // alto / ancho de cada celda (1 = cuadrada)
  radio?: number; // esquinas (26)
  tiempos?: number[]; // segundo de entrada de cada imagen; si falta, cascada
  inicio?: number; // cascada: primer segundo (0.1)
  paso?: number; // cascada: segundos entre imágenes (0.07)
  entrada?: number; // duración de la entrada de cada celda (0.35 s)
  resaltar?: { indice: number; t: number; color?: string } | null;
  deriva?: number; // zoom lento total en la duración (0.03 = +3 %)
  fondo?: string; // "transparent" o un color CSS
  duracion?: number; // segundos (5)
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// salida rápida, llegada suave con un leve rebase (back-out)
const backOut = (x: number) => { const c = 1.4; const u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

export const Rejilla: React.FC<RejillaProps> = ({
  imagenes, columnas = 3, margen = 60, hueco = 22, y = 420, proporcion = 1, radio = 26,
  tiempos, inicio = 0.1, paso = 0.07, entrada = 0.35, resaltar = null, deriva = 0.03, fondo = "transparent", duracion = 5,
}) => {
  const frame = useCurrentFrame(), { fps, width } = useVideoConfig(), t = frame / fps;
  const anchoCelda = (width - 2 * margen - (columnas - 1) * hueco) / columnas, altoCelda = anchoCelda * proporcion;
  const filas = Math.ceil(imagenes.length / columnas), altoTotal = filas * altoCelda + (filas - 1) * hueco;
  const zoom = 1 + deriva * interpolate(t, [0, duracion], [0, 1], clamp);
  const r = resaltar ? easeOut(interpolate(t, [resaltar.t, resaltar.t + 0.3], [0, 1], clamp)) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: fondo }}>
      <div style={{ position: "absolute", left: margen, top: y, width: width - 2 * margen, height: altoTotal, transform: `scale(${zoom})`, transformOrigin: "50% 50%" }}>
        {imagenes.map((src, i) => {
          const fila = Math.floor(i / columnas), col = i % columnas;
          // la última fila incompleta se centra
          const enFila = fila === filas - 1 ? imagenes.length - fila * columnas : columnas;
          const desplaz = ((columnas - enFila) * (anchoCelda + hueco)) / 2;
          const t0 = tiempos?.[i] ?? inicio + i * paso;
          const p = interpolate(t, [t0, t0 + entrada], [0, 1], clamp);
          const esRes = resaltar && resaltar.indice === i;
          const escala = (0.82 + 0.18 * backOut(p)) * (esRes ? 1 + 0.08 * r : 1);
          const opac = interpolate(p, [0, 0.4], [0, 1], clamp) * (resaltar && !esRes ? 1 - 0.65 * r : 1);
          return (
            <div key={i} style={{
              position: "absolute", left: desplaz + col * (anchoCelda + hueco), top: fila * (altoCelda + hueco), width: anchoCelda, height: altoCelda,
              borderRadius: radio, overflow: "hidden", opacity: opac, transform: `scale(${escala})`, zIndex: esRes ? 2 : 1,
              boxShadow: `0 18px 50px rgba(0,0,0,0.45)${esRes ? `, 0 0 0 ${8 * r}px ${resaltar?.color ?? "#1E8BFF"}` : ""}`,
            }}>
              <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
