---
name: estilo-unico-reglas-aprobadas
description: El estilo aprobado de Luis vive en un solo archivo; desde el 23-11 el motor de alumnos lo usa vía ~/Videos-Remotion/alumnos/motor
metadata:
  node_type: memory
  type: project
  originSessionId: cdb82204-7450-4ca7-b86b-87a2ec5fe66e
  modified: 2026-11-23T22:07:59.340Z
---

El 23-11-2026 Luis revisó las propuestas de reglas. Lo aprobado está en `0 CLAUDE EDITOR/4 ENTRENAMIENTO/Estilo de edición · reglas aprobadas.md` (Regla = siempre; Recurso = solo si el vídeo lo pide; sección «Depende del vídeo»).

El motor automático de alumnos (`~/Proyectos/amin/edicion-motor/luis/`, agente launchd `com.luis.alumnos`) editaba con instrucciones propias del 31-10 y su propio montador, sin nada de ese estilo. Quedó parado (bootout) el 23-11; Luis luego ejecutó `launchctl enable`, así que volverá a arrancar si se reinicia el Mac.

Prueba 23-11: prototipo `3 PROYECTOS/Alumnos Trainer10x/PLANES/prueba-motor-2311/motor_estilo.py` (Claude sin pantalla escribe el spec v3 leyendo el estilo; scripts montan). Funciona de punta a punta en Álvaro #3 (~7 min, 1,5 USD); defectos: píldoras sobre la cabeza, tarjetas A/B diminutas, sin Flow. El login normal de `claude` caducó: usar el token `~/.config/claude-editor/claude-token`. 2.ª vuelta: control `legible.py` (letra <40 px, texto «detras» tapado, emojis en textos) + bucle de corrección; Álvaro #3 v2 y Carlos #10 salen bien en la hoja (~1,3 USD cada uno). CONECTADO el 23-11 («Conéctalo ya»): trabajador.py → editar_estilo() → `~/Videos-Remotion/alumnos/motor/` (LEEME ahí). Cambio local en edicion-motor sin commit. Agente launchd sin recargar (Neon sin cuota ese día).

**Why:** Luis vio que el motor no editaba con su estilo; había dos sistemas separados (motor y sistema de lotes `~/Videos-Remotion/alumnos/`).
**How to apply:** no copiar reglas a otros sitios; el siguiente paso aprobado en principio es que el motor use el sistema de lotes y lea ese archivo, probado primero con un vídeo en copia. Luis matiza mucho con «depende del vídeo»: no convertir recursos en obligatorios. Relacionado: [[editar-segun-formato]], [[lote-alumnos-sin-tokens]].
