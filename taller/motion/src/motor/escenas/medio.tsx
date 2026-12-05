import React from "react";
import { Medio } from "../componentes/medios";
import { Antetitulo, Titular } from "../componentes/texto";
import { SEGURA } from "../tema";
import { Columna, type PropsEscena } from "./comun";

export const EscenaMedio: React.FC<PropsEscena> = ({ t: { escena: s }, guion }) => (
  <>
    <Medio recurso={guion.recursos![s.recurso!]} />
    <Columna arriba={260} abajo={760} hueco={40}>
      {s.texto?.antetitulo && <Antetitulo texto={s.texto.antetitulo} />}
      {s.texto?.titulo && <Titular texto={s.texto.titulo} en={6} px={96} ancho={SEGURA.ancho} />}
    </Columna>
  </>
);
