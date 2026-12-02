# Editor propio · XTrainer Editor + XTrainer Effects

Programa de edición propio de Luis, sin Adobe, para que **el programa edite bien solo** (Claude no edita vídeos aquí; los brutos son material de prueba).

| Pieza | Qué es | Base | En el Mac |
|---|---|---|---|
| **XTrainer Editor** | Editor tipo Premiere | Fork de FilmCraft 0.21 (Rust, MIT/Apache), rama `propio` | `~/Videos-Remotion/editor-propio` |
| **XTrainer Effects** | Motion graphics tipo After Effects, conectado al editor | Fork de EffectCraft (mismo equipo que FilmCraft, Rust, MIT/Apache), rama `propio` | `~/Videos-Remotion/x-effects` |

El código de FilmCraft/EffectCraft es público (github.com/storytold); aquí solo va lo nuestro.

## Qué hay en esta carpeta
- `xtrainer-editor/` → `CLAUDE.md`, `MAPA.md`, **`FASES.md`** (estado, fases y traspasos: leer primero), `propio/` (scripts del taller: un clic de reel, subtítulos, convertidor MOGRT), `docs-propio/` (los 748 comandos), logo, `commits.txt` y `parches/` (nuestros commits; `git am parches/*.patch` sobre FilmCraft en el commit base `431d5df` los reaplica, salvo los iconos binarios que están en `assets/`).
- `xtrainer-effects/` → XTrainer Effects: `propio/LEEME.md` (fases, medidas, traspaso), `propio/*.py` (medidor, MOGRT → .mov con alfa), `commits.txt` y `parches/` sobre EffectCraft.
- `pruebas-mogrt/` → lo medido al convertir los MOGRT de AE: informes por plantilla, hojas motor vs miniatura de AE.
- `sincronizar.sh` → vuelve a copiar todo. Se ejecuta al cerrar cada sesión del editor.

## Decisiones (con fecha)
- 30-11: todo propio; empezar por lo grande. Fase 0 (base) hecha; un clic de bruto a MP4 funciona.
- 01-12: nombre **XTrainer Editor**, X morada con glow, acento #7b2fdf.
- 01-12: importar lo de Adobe: presets de Premiere (103) importados; «Mis MOGRT» lista los 404 MOGRT instalados.
- 01-12: motor con **animadores de texto por carácter** + convertidor MOGRT de AE → `.fcgt`. Fieles: «Texto Rebote Dinámico», «Texto Cinemático». Huecos medidos en los 69 favoritos: motion blur 38, glow alfa 33, CC Light Sweep 26+12…
- 01-12: Luis aprueba **XTrainer Effects** (fork de EffectCraft) conectado al editor, por fases: 0 prueba medida con los 69 `.aep` → 1 render con alfa al editor → 2 plantillas vivas en el editor → 3 sus scripts/plugins de AE rehechos como funciones propias (comportamiento, no código: los `.jsxbin` y plugins de pago no se copian).
- 02-12: XTrainer Effects fases 0 y 1 hechas: 27/71 MOGRT entran sin pérdidas (de 10) tras arreglar el español del importador y el selector de expresión; MOGRT → .mov con alfa y textos cambiados, comprobado en XTrainer Editor.
- 02-12 (2): importador de XTrainer Effects con Vibrance, Posterize Time, «Más opciones» del texto y estrechamiento de trazo: 55/71 MOGRT sin pérdidas.

## Reglas del proyecto
Sala limpia (Premiere/AE solo como especificación de comportamiento), dependencias solo con licencia permisiva, commits pequeños en `propio`, nada se publica sin el sí de Luis, una sesión = una tarea con traspaso de ≤ 10 líneas en `FASES.md`.
