// Para añadir un tipo de escena: crearlo, sumarlo a TIPOS_ESCENA y registrarlo aquí.
import type React from "react";
import type { TipoEscena } from "../guion/esquema.ts";
import type { PropsEscena } from "./comun";
import { Asistencia, Curva, Pasos } from "./diagramas";
import { EscenaMedio } from "./medio";
import { Cierre, Cifra, Frase, Gancho } from "./texto";

export const ESCENAS: Record<TipoEscena, React.FC<PropsEscena>> = {
  gancho: Gancho, frase: Frase, cifra: Cifra, asistencia: Asistencia,
  curva: Curva, pasos: Pasos, medio: EscenaMedio, cierre: Cierre,
};
