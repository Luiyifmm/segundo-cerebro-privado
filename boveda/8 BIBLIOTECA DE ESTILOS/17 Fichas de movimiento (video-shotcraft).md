---
tipo: referencia
actualizado: 2026-12-05
estado: PROPUESTA (sin probar)
---
# Fichas de movimiento (video-shotcraft)

Biblioteca externa de movimientos hechos en Remotion: 124 fichas con tiempos, curvas, fallos conocidos y código. **No es un estilo ni una skill instalada:** se consulta y se adapta una ficha cuando una escena lo pide.

- Origen: https://github.com/Vincentwei1021/video-shotcraft (Apache-2.0), copia del 05-12-2026, commit c358f0c
- Copia local: `~/Videos-Remotion/externos/video-shotcraft/` (no se sube al segundo cerebro)
- Verla en movimiento: https://vincentwei1021.github.io/video-shotcraft/
- Ficha: `references/shots/<categoría>/<nombre>.md` (en chino) · código: `demos/<categoría>/<nombre>/`

## Fichas candidatas para YouTube (16:9)

Elegidas por su descripción; **ninguna probada aquí.**

| Momento | Ficha | Qué hace | Puede encajar en |
|---|---|---|---|
| Abrir capítulo | `typography/title-demote-to-label` | El título grande encoge y queda arriba como nombre de la sección | Guillermo, Alex |
| Tarjeta de idea / respiro | `typography/paper-title-card` | Frase palabra a palabra sobre papel, una destacada | Alex A2 documento |
| Frase de apertura | `typography/lead-word-zoom-assemble` | La primera palabra llena la pantalla y se completa la frase | Alex |
| Destacar una palabra | `typography/marker-underline-title` | Subrayado de rotulador bajo la clave | Guillermo documento |
| Texto al ritmo de la voz | `typography/type-rhythm-sync` | Palabras que se rellenan al decirlas (con tiempos de WhisperX) | Cualquiera |
| Señalar una prueba | `ui-entrance/draw-svg-trace` | Un trazo rodea el elemento | Guillermo tablero y documento |
| Recorrer un documento | `camera/cursor-flyover` | La cámara va de zona en zona con un cursor | Clase con documento, grabaciones |
| Antes y después | `data/before-after-slider-scrub` | Una barra descubre la versión nueva | Pruebas con datos reales |
| Cifras | `data/chart-live-moves` | Tres tipos de gráfico animado | Alex |
| Historia o fechas | `data/timeline-travel` | Recorrido por una línea de tiempo | Explicativos |
| Cambio de escena | `transition/line-carry-transition` | Una línea lleva de una escena a la siguiente | Una vez por vídeo |
| Cambio de escena | `transition/circle-match-iris` | Un círculo abre la escena nueva | Gráficos redondos |
| Corte disimulado | `transition/transition-hidden-cut` | El corte se esconde tras un golpe de luz o un objeto | Cualquiera |

## Cómo usar una
1. Mirarla en la galería y elegir.
2. Leer la ficha **y su código** completos.
3. Copiar a `~/Videos-Remotion/motion/src/youtube/` y vestirla con la letra, el color y el contenido del vídeo (quitar su marca).
4. Prueba corta en una copia; mirar fotogramas; esperar el sí.
5. Anotar aquí el resultado (✅ probada / descartada).

## Límites
- Hechas a 1920×1080 y 30 fps: en vertical hay que recomponer, y a otros fps ajustar tiempos.
- Pensadas para anuncios de producto; varias dan por hecho capturas de una web.
- El autor declara que algunas imitan anuncios sin permiso de sus creadores: usar la técnica, no copiar el aspecto.
- **No usar** su plantilla, música, descarga de efectos, publicación automática ni editor web. El sonido sigue con `real-sfx`.
- Su código usa Remotion 4.0.484 en la plantilla; el taller declara ^4.0.534. Compatibilidad sin comprobar.

Relacionado: [[8 BIBLIOTECA DE ESTILOS/00 Índice]] · [[15 YouTube · Alex DiLorenzo]] · [[16 YouTube · Guillermo Hernández]]
