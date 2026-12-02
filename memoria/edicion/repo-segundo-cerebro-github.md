---
name: repo-segundo-cerebro-github
description: "Repo GitHub Luiyifmm/segundo-cerebro-privado = copia exportada del sistema local; se actualiza con sincronizar-todo.sh; público por decisión de Luis (02-12)"
metadata:
  node_type: memory
  type: reference
  originSessionId: cfdb1db7-1786-42f2-9ff5-8e471dfb30a0
  modified: 2026-11-17T17:28:02.943Z
---

`github.com/Luiyifmm/segundo-cerebro-privado`. **Visibilidad (02-12):** está PÚBLICO (Luis lo decidió el 01-12), aunque el README dice «privado, no hacer público»; el filtro automático de Claude Code bloquea los `push` por llevar datos de clientes. 02-12: Luis lo reconfirmó: **queda público y se sube** (`git push` funcionó con su confirmación). No volver a preguntar salvo que cambie algo. Es una **exportación** del sistema local, no la fuente: `boveda/` = `~/EDICION/0 CLAUDE EDITOR`, `skills/` = `~/.claude/skills`, `taller/` = `~/Videos-Remotion`, más `chats/` (176 conversaciones en Markdown), `memoria/`, `planes-alumnos/`, `editor-automatico/`.

- Punto de entrada: `PARA OTRA IA · EMPIEZA AQUÍ.md` (orden de lectura, gustos, errores ya cometidos, huecos).
- Referencias: `boveda/1 REFERENCIAS/00 ÍNDICE DE REFERENCIAS Y ESTUDIOS.md` (383 vídeos con enlace, ruta en el PC y notas/chats que los estudian). Los vídeos NO están en el repo salvo las 6 `favoritas/` (mandan sobre todo lo demás); están en el PC.
- Obsidian: la bóveda local `~/EDICION/0 CLAUDE EDITOR` ES el vault abierto en Obsidian (sin plugins). Se lee y escribe como archivos .md; usar [[enlaces]] de Obsidian al crear notas.
- **Actualizar (desde 02-12):** `~/segundo-cerebro-privado/sincronizar-todo.sh` (`--seco` = qué cambiaría, `--chats` = regenera chats, `--subir` = push). Copia bóveda, skills (sin `synced/`), las dos memorias, CLAUDE.md, código del taller y planes; sin vídeos, > 10 MB, entornos ni credenciales; filtro de secretos antes del commit. `editor-automatico/` y `ejemplos-premium/` (repos de Amin) NO se sincronizan solos.
- Para trabajar, leer en local (más rápido y al día); el repo sirve para buscar en `chats/` cómo se aprendió algo.

Relacionado: [[empezar-por-editor-maestro]], [[editar-segun-formato]].
