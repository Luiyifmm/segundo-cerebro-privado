---
name: editor-propio
description: "Editor propio XTrainer Editor (fork FilmCraft) + XTrainer Effects (fork EffectCraft); preparar el programa, no editar vídeos; sincronizar al segundo cerebro al cerrar"
metadata:
  node_type: memory
  type: project
  originSessionId: e6ee215c-8f2e-47a7-824c-0f6298153387
  modified: 2026-12-02T04:27:24.351Z
---

XTrainer Editor = fork de FilmCraft en `~/Videos-Remotion/editor-propio` (rama `propio`); leer CLAUDE.md + MAPA.md + FASES.md. Objetivo: preparar el PROGRAMA para que edite solo; no editar vídeos ahí.

01-12-2026: Luis aprobó **XTrainer Effects** (fork de github.com/storytold/effectcraft, mismo equipo que FilmCraft, Rust MIT/Apache, importa .aep, expresiones AE, ScriptUI) en `~/Videos-Remotion/x-effects`, conectado al editor, por fases: 0 prueba medida con los 69 .aep de MOGRT favoritos → 1 render con alfa al editor → 2 plantillas vivas en el editor → 3 sus scripts/plugins de AE rehechos como funciones propias (comportamiento, nunca código; los .jsxbin y plugins de pago no se copian).

**Al cerrar cada sesión del editor:** ejecutar `~/segundo-cerebro-privado/editor-xtrainer/sincronizar.sh`, commit y push en `segundo-cerebro-privado` (Luis: «ve guardando toda la información del editor en GitHub, en el segundo cerebro más completo»).
**Why:** Luis quiere el historial del editor en su segundo cerebro de GitHub.
**How to apply:** sincronizar tras actualizar FASES.md; el script copia docs, `propio/`, logo, parches de nuestros commits y pruebas medidas.

01-12-2026: Luis decidió dejar `segundo-cerebro-privado` PÚBLICO aunque contiene clientes y chats (se le avisó); no volver a preguntar salvo que cambie algo.

Estado al 03-12-2026: fase 2 (plantillas vivas, «Mis MOGRT») hecha; segunda ronda de interfaz a medias en la rama `wip-segunda-ronda` del editor; máscara de objeto sin empezar. Detalle en FASES.md › Traspaso.

Relacionado: [[sistema-amin-trabajador]], [[no-robar-foco-con-pulsaciones]]. Historia del 30-11 (por qué FilmCraft): memoria de ~/EDICION `editor-propio-filmcraft`. Sincronizar todo lo demás: `~/segundo-cerebro-privado/sincronizar-todo.sh`.
