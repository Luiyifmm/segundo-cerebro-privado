# Lista acumulada (PROPUESTA · 24-11-2026)

Formato LISTA RÁPIDA: los ítems aparecen numerados según los dice la persona y se quedan en pantalla. Cada vez que entra uno, cambia de PNG: el estado n muestra los ítems 1…n.

## Dos pasos
1. **PNG + JSON**, sin Premiere:
   ```
   ~/Videos-Remotion/herramientas/entornos/whisperx/bin/python ~/Videos-Remotion/herramientas/lista-acumulada/lista.py spec.json --maqueta
   ```
   Salen `<nombre>_lista_01…NN.png` (transparentes, tamaño `lienzo`), `<nombre>_colocar.json` y, con `--maqueta`, `<nombre>_maqueta.jpg` (el último estado sobre gris).
2. **A Premiere**, en una pista libre (con su guardia):
   ```
   ~/Videos-Remotion/premiere/recetas/correr-receta.sh ~/Videos-Remotion/premiere/recetas/imagenes-en-secuencia.jsx <carpeta>/<nombre>_colocar.json
   ```

## Campos del spec (ejemplo completo: `ejemplo-7337.json`)
- `nombre`, `salida`: prefijo de los archivos y carpeta. No sobrescribe sin `"sobrescribir": true`.
- `lienzo`: [2160, 3840] para secuencias 4K de Amin. En secuencias 1080×1920, `"escala": 50` en `premiere`.
- `fuente`, `tamano`, `color_numero`, `color_texto`, `numero` (formato del número: `"{n} "`, `"{n}. "`…), `sombra` (o `null`).
- `y0` (y de la primera fila), `paso` (px entre filas), `columnas`: `[{"x":40,"filas":6,"limite":1500},{"x":1560,"filas":6}]`. Se llena la primera columna y luego la siguiente. `"alinear":"derecha"` toma `x` como borde derecho. `limite` avisa si un texto se mete en la otra columna.
- `items`: `[{"texto":"…","t":segundos de la SECUENCIA en que entra}]`; `fin`: cuándo desaparece la lista.
- `premiere`: se copia tal cual al JSON de la receta (`secuencia`, `pista`, `bandeja`, `escala`, `guardia`, `guardar`).

Los tiempos salen de la transcripción verificada, ya llevada a la secuencia (como en 7337). Una palabra sin tiempo fiable se marca como estimada en el ESTADO.

## Comprobado (24-11)
- `lista.py` con `ejemplo-7337.json` da **los 12 PNG idénticos píxel a píxel** a los entregados en 7337 (`3 PROYECTOS/Lotes de edición/IMG_7337 · LISTA capas/`).
- Receta en la copia `_PRUEBAS CLAUDE/recetas-2026-11-06/Prueba lista acumulada 2026-11-24.prproj` › «Prueba recetas» (1080×1920), V8, escala 50:
  - 12 clips seguidos y sin huecos (inicio y fin ajustados a fotograma);
  - una segunda pasada reutiliza los 12 PNG de la bandeja, sin importarlos dos veces;
  - se niega si la pista está ocupada (probado en V10);
  - fotogramas mirados a 2,0 · 4,6 · 6,5 · 7,9 s: 1, 4, 5 y 5 ítems, como toca.
- **No comprobado:** una secuencia 4K real de Amin, `"alinear":"derecha"`, `"guardar":true`, ni la reproducción en tiempo real.
