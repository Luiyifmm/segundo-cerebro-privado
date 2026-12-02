---
name: editor-propio-filmcraft
description: "Proyecto editor de vídeo propio sin Premiere/AE, base FilmCraft (Rust), clonado en ~/Videos-Remotion/externos/filmcraft"
metadata:
  node_type: memory
  type: project
  originSessionId: 87b7d4df-4590-484e-80e5-5abdacf5de95
  modified: 2026-12-01T01:23:17.718Z
---

30-11-2026: Luis decidió crear su propio editor (vídeo + motion) que NO dependa de Premiere ni After Effects. Base: fork de FilmCraft (github.com/storytold/filmcraft, MIT/Apache, Rust+egui+wgpu, ~650 comandos, servidor MCP propio). La app "X.app" instalada es FilmCraft 0.20.1. Clon de estudio en ~/Videos-Remotion/externos/filmcraft (v0.21.0). Rust no está instalado (instalarlo requiere su sí).

**Why:** quiere botones de un clic (subtítulos, zooms, fondo, versiones por red) en una herramienta propia.
**How to apply:** trabajar por fases aprobadas una a una; plugins de Adobe NO se pueden portar; reutilizar el taller (WhisperX, cortar silencios, cambiar fondo, Remotion) como motores de las automatizaciones.

01-12-2026: el fork ya existe (XTrainer Editor en `~/Videos-Remotion/editor-propio`, rama `propio`) y Luis aprobó XTrainer Effects (`~/Videos-Remotion/x-effects`). Detalle vigente y regla de sincronizar: memoria general `editor-propio` (`~/.claude/projects/-Users-luiyi/memory/editor-propio.md`) y `FASES.md` del editor.
