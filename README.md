# Segundo cerebro privado · edición de vídeo (completo)

**Otra IA: lee primero [PARA OTRA IA · EMPIEZA AQUÍ](PARA%20OTRA%20IA%20·%20EMPIEZA%20AQUÍ.md).**

**PRIVADO.** Copia completa de todo lo aprendido editando con Claude, con clientes y alumnos incluidos. No hacer público:
contiene datos de terceros (nombres, Instagram, guiones, correcciones) y la infraestructura de proyectos de clientes.
La versión pública y anonimizada es `Luiyifmm/segundo-cerebro-edicion`.

| Carpeta | Qué es | Origen en el Mac |
|---|---|---|
| `boveda/` | Bóveda de Obsidian completa: índice, clientes, trabajos, entrenamiento, estilos, formatos, banco de criterio, referencias, archivo | `~/EDICION/0 CLAUDE EDITOR` |
| `skills/` | Todas las skills de Claude Code (propias y de terceros) | `~/.claude/skills` |
| `memoria/` | Memoria persistente de Claude (`edicion/` y `general/`) | `~/.claude/projects/*/memory` |
| `claude/CLAUDE.md` | Reglas globales del director | `~/.claude/CLAUDE.md` |
| `planes-alumnos/` | Planes, specs y hojas de cada alumno + el lote 17-11 (generador, sonido, auditoría) | `~/EDICION/3 PROYECTOS/Alumnos Trainer10x/PLANES` |
| `chats/` | Las 176 conversaciones con Claude en Markdown (sin imágenes ni salidas de herramientas; secretos y correo tapados). Regenerar: `python3 taller/herramientas/chats_a_md.py chats` | `~/.claude/projects/*/*.jsonl` |
| `editor-automatico/` | Trabajador que edita solo los vídeos del panel (manual, director, revisor, normas, fichas, motor) | `~/Proyectos/amin/edicion-motor` |
| `ejemplos-premium/` | Planes y decisiones de los ejemplos premium | `~/Proyectos/amin/trabajos` |
| `edicion-mac/` | Organización de ~/EDICION y LÉEME de materiales | `~/EDICION` |
| `taller/` | Código del taller (Premiere, voz, sistema, motion, herramientas): solo código y textos | `~/Videos-Remotion` |
| `herramientas-claude/` | Correcciones y canales de referencia del editor de YouTube | `~/.claude/herramientas` |
| `editor-xtrainer/` | Editor propio (XTrainer Editor, fork de FilmCraft) y XTrainer Effects: fases, decisiones, scripts, nuestros parches y pruebas medidas. Actualizar: `editor-xtrainer/sincronizar.sh` | `~/Videos-Remotion/editor-propio`, `~/Videos-Remotion/x-effects` |

Fuera a propósito: credenciales (`~/.config`), vídeos/audios/proyectos (.mp4 .wav .aep .prproj), archivos > 3–10 MB (salvo las 6 referencias favoritas en vídeo),
entornos de Python, modelos, cachés y renders intermedios. Abre `boveda/` como bóveda en Obsidian.

## Actualizar y abrir

- **Actualizar todo:** `./sincronizar-todo.sh` (copia y hace commit) · `--seco` (solo muestra qué cambiaría) · `--chats` (regenera chats/) · `--subir` (además hace push). Filtra secretos antes del commit. `editor-automatico/` y `ejemplos-premium/` son repos de Amin: no se sincronizan solos.
- **Obsidian:** la raíz de este repo es una bóveda de Obsidian (`.obsidian/` con la misma configuración que la bóveda de trabajo). Obsidian → «Abrir carpeta como bóveda» → `~/segundo-cerebro-privado`. Se trabaja en `~/EDICION/0 CLAUDE EDITOR`; esta es la copia completa para consultar (bóveda + memorias + skills + chats + taller).
