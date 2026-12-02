---
name: no-robar-foco-con-pulsaciones
description: No lanzar bucles de pulsaciones automáticas (osascript keystroke) que activan apps y roban el foco; preguntar cómo desatascar
metadata:
  node_type: memory
  type: feedback
  originSessionId: 60d9749b-1ade-4d96-9b2f-7eac6edf2167
  modified: 2026-12-02T03:33:00.660Z
---

Luis interrumpió dos veces (01-12-2026) un bucle que activaba After Effects y pulsaba Escape cada 2 s para cerrar ventanas «Guardar como». Cuando se le preguntó, eligió forzar el cierre de AE (solo había una copia mía abierta).

**Why:** las pulsaciones automáticas le quitan el foco y pueden escribir en lo que esté usando.

**How to apply:** si una app se atasca con una ventana, no hacer bucles de teclas. Una sola pulsación puntual vale; si hacen falta muchas, preguntar (opciones: forzar cierre si no hay trabajo suyo sin guardar, que lo haga él, o pulsaciones). En AE, evitar el atasco de raíz: cerrar cada proyecto con `CloseOptions.DO_NOT_SAVE_CHANGES` antes de abrir otro y no llamar a `ae_status` mientras corre un script largo. Ver [[editor-propio]].
