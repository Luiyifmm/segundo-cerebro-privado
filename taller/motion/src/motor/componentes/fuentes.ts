import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import { SANS, SERIF } from "../tema";

const CARAS: [string, string, FontFaceDescriptors][] = [
  [SERIF, "CormorantGaramond-Medium", { weight: "500" }],
  [SERIF, "CormorantGaramond-MediumItalic", { weight: "500", style: "italic" }],
  [SANS, "Inter-Regular", { weight: "400" }],
  [SANS, "Inter-Medium", { weight: "500" }],
  [SANS, "Inter-SemiBold", { weight: "600" }],
];
let carga: Promise<unknown> | null = null;

/** Devuelve true cuando las fuentes están listas (necesario antes de medir texto). */
export function useFuentes(): boolean {
  const [lista, setLista] = useState(false);
  const [espera] = useState(() => delayRender("fuentes"));
  useEffect(() => {
    carga ??= Promise.all(CARAS.map(async ([familia, archivo, d]) => {
      const f = new FontFace(familia, `url(${staticFile(`fuentes/${archivo}.ttf`)})`, d);
      document.fonts.add(await f.load());
    }));
    carga.then(() => { setLista(true); continueRender(espera); }).catch(cancelRender);
  }, [espera]);
  return lista;
}
