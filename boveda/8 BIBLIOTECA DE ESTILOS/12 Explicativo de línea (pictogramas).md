---
tipo: estilo
estado: ✅ probado (prototipo 29-11-2026), sin aprobar
formato: 9:16
origen: estudio de 10 reels virales (29-11-2026)
---
# 12 · Explicativo de línea (pictogramas)

> **Para otra IA:** esta nota basta para rehacer el estilo desde cero. Lee primero «Qué es», luego «Receta paso a paso». El código de ejemplo que funciona está en `~/Videos-Remotion/motion/src/explicativo/` (archivo `Vaso.tsx`). Investigación completa: [[4 ENTRENAMIENTO/Vídeos virales con IA · INVESTIGACIÓN]]. Referencias descargadas: `1 REFERENCIAS/Analizadas por Claude/Virales IA (2026-11-29)/`.

## Qué es
Reel vertical **sin rodaje** que explica **una idea con una sola metáfora visual**: dibujos de línea blanca sobre negro que se trazan solos al ritmo de una voz en off, con **un único color de acento (rojo)** para lo que importa (el protagonista, el dolor, el problema). Subtítulo karaoke arriba. Todo se genera con código (Remotion o HyperFrames); **no usa modelos de vídeo IA**.

- Referencia principal: David Murillo «Poder Social», reel `Df5iCd6h3k8`: el cubo de cangrejos. 90 s, 16,6 k likes (29-11).
- Para qué sirve: reflexiones, psicología, hábitos, negocio, cualquier idea que quepa en una metáfora (envidia → cubo de cangrejos; estrés → vaso de agua).
- Por qué funciona: se entiende sin sonido, una imagen por frase, alto contraste, idea universal que la gente comparte («si te vino alguien a la cabeza…»).

![[ejemplos/12 referencia cubo cangrejos (su vídeo).jpg]]
![[ejemplos/12 prototipo vaso de agua (nuestro).png]]

## Rasgos con números (los de nuestro prototipo, medidos en el código)
| Elemento | Valor |
|---|---|
| Lienzo | 1080 × 1920, 30 fps |
| Fondo | `#0b0b0b` + degradado radial (centro `#1c1c1c` en 50 % / 55 %, borde `#000`): viñeta suave |
| Línea | blanco roto `#F2F0EA`, grosor **6 px** (detalles 4 px), extremos y uniones redondeados |
| Acento | rojo `#E5322D`, **uno solo**. Se usa para el protagonista, el dolor o el problema. Nunca de adorno |
| Secundario | gris `#5c5c5c` para etiquetas de apoyo («= siempre», «1 min / 24 h») |
| Trazado | cada forma se dibuja con `strokeDashoffset` de 1 → 0 (pathLength = 1) en **15–40 fotogramas**, con curva `bezier(0.33, 0, 0.2, 1)` |
| Relleno | el agua o el interior va al **18 % de opacidad** del color de la línea |
| Subtítulo | arriba, `top: 330 px`, márgenes de 70 px, Helvetica Neue **bold 52 px**, interlineado 1,2, centrado. Ya dicho = blanco; por decir = gris `#4a4a4a` (karaoke) |
| Texto de escena | Helvetica Neue **800**, entre 38 y 110 px, letter-spacing −1. Entra subiendo 20 px y con fundido |
| Cámara | zoom continuo de 1,00 a 1,06 durante todo el vídeo (respiración, nunca quieto) |
| Cambio de escena | fundido cruzado de **6 fotogramas** de entrada y **8** de salida, más un spring de escala de 0,96 a 1 (damping 200) |
| Escena | 1 frase de voz = 1 escena. Empieza **6 fotogramas antes** de que se diga |
| Silencio entre frases | 0,38 s; inicio 0,4 s; cola final 1,2 s |
| Ruido | temblor del brazo: `sin(frame·1.9)·2.2°` × intensidad (0–1). Solo cuando hay esfuerzo o dolor |
| Sonido | `real-sfx`: whoosh en la entrada de escena (g 0,4–0,6), thump al aterrizar algo, hit cuando aparece el rojo (g 0,7–1,0), tick en relojes, chime en el cierre. Master a **−14 LUFS**, pico ≤ −1,5 dBTP |

## Gramática visual (cómo se cuenta)
1. **Gancho = pregunta + objeto solo en el centro**, grande (escala 2,2). Ej.: «¿Cuánto pesa este vaso?».
2. **Dato que desarma**: etiqueta grande bajo el objeto («200 g»).
3. **Escalada en 3 pasos**: el mismo personaje con un medidor que sube (reloj 1 min → 1 h → 24 h). En cada paso se pone algo en rojo y aumentan el temblor y la inclinación.
4. **Giro**: se vuelve al objeto solo, igual que al principio («pesa lo mismo»). La repetición visual es el remate.
5. **Traducción de la metáfora**: el objeto pasa a rojo con la palabra real («PREOCUPACIONES»).
6. **Solución en acción**: el personaje suelta el objeto; él vuelve a blanco y el objeto queda rojo, fuera de él.
7. **Cierre / CTA**: palabra grande («Guárdalo») + frase gris + el objeto pequeño como firma.

Reglas:
- Una sola metáfora por vídeo.
- Los objetos que se repiten salen **siempre con la misma forma y posición** (consistencia sin IA).
- El rojo **cuenta la historia**: dónde está el rojo = dónde está el problema.
- Nada entra sin función (FICHA y CLAUDE.md: idea, emoción, qué se pierde).
- Zona segura de IG: lo importante entre y = 240 y 1580, con x < 975.

## Piezas reutilizables (en `Vaso.tsx`)
- `Dibuja`: cualquier path SVG que se traza solo (`t` de 0 a 1).
- `Persona`: muñeco de palitos. Props: `brazo` (grados; −5 = horizontal, 70 = brazo caído), `inclina` (torso), `color` (brazo), `cuerpo`, `vaso`, `temblor`. Pies en (x, y); cabeza de radio 58 a −550 px.
- `Vaso`: trapecio de 120 × 160 con agua y línea de superficie; prop `s` para la escala.
- `Reloj`: círculo con agujas que giran (`vueltas`) y una etiqueta debajo.
- `Etiqueta`: texto que entra subiendo.
- `Subtitulo`: karaoke leído de `public/explicativo/tiempos.json`.

Para otra metáfora, hay que dibujar nuevos objetos como paths SVG sencillos: líneas y curvas, ≤ 10 nodos, con el mismo grosor. Si cuesta dibujarlos a mano, se genera la imagen «white line icon on pure black, single stroke, minimal» (Google Flow / Nano Banana, 0 créditos) y se vectoriza (potrace) antes de animar.

## Receta paso a paso (≈ 1–2 h por vídeo una vez hecha la plantilla)
1. **Idea → guion** (Claude): 8–12 frases cortas (≤ 9 palabras), estructura de la «Gramática visual». *Parada: Luis aprueba el guion.*
2. **Voz**: la de Luis o la del cliente (lo mejor). Para pruebas, la de macOS: `say -v Mónica -r 168 -o lN.aiff "frase"`, y luego `ffmpeg -nostdin … -ar 48000 -ac 1 lN.wav` (⚠ hay que poner **`-nostdin`** dentro de bucles `while read`, si no ffmpeg se come las líneas). ElevenLabs u otra voz clonada, solo con permiso.
3. **Tiempos**: con voz de prueba por frases, se encadenan con `adelay` y se escribe `tiempos.json` (`{lineas:[{texto,ini,fin}], total}`). Con voz real: `~/Videos-Remotion/voz/transcribir.sh` (WhisperX), que da tiempos por palabra medidos.
4. **Plan de escenas**: qué objeto o acción, qué entra en rojo y qué medidor por frase. *Parada: Luis aprueba.*
5. **Composición**: se copia `src/explicativo/Vaso.tsx` y se cambia el `switch` de escenas. Se registra con su propio `index.ts` / `Root.tsx` (**no tocar el `Root.tsx` general**).
6. **Fotogramas de control**:
   `npx remotion still src/explicativo/index.ts <Id> f.png --frame=N --scale=0.25`, uno por escena, unidos con `hstack`. Mirarlos antes de seguir.
7. **Render**: `npx remotion render src/explicativo/index.ts <Id> out/explicativo/x.mp4 --codec h264 --crf 18` (27 s ≈ 1 min en el M5).
8. **SFX**: lista de eventos escrita a mano a partir de los inicios de escena (ejemplo: `src/explicativo/sfx-eventos.json`), y luego, desde `~/.claude/skills/real-sfx`:
   `python3 scripts/from_cues.py eventos.json --video x.mp4 --out cues.json --ui library` y después `python3 scripts/mix.py cues.json --out x_sfx.mp4 --voice-safe`.
9. **Master**: `ffmpeg -i x_sfx.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 256k final.mp4`.
10. **QC**: escucharlo (no verificado por IA) y comprobar subtítulo-voz ±2 f con la transcripción medida. Música por emoción solo con permiso. Acabado opcional en Premiere.

## Variantes vistas en las mismas referencias (misma familia, otra piel)
| Variante | Referencia | Rasgos | Cómo |
|---|---|---|---|
| **A1 Línea + acento** (esta nota) | Poder Social (cubo de cangrejos) | negro, trazo blanco, rojo, karaoke arriba | Remotion ✅ |
| **A2 Tarjetas de interfaz** | REC (Frame.io), Hugo Fuentes (ciberseguridad) | marcos de visor en las esquinas, tarjetas de interfaz recreadas, palabras clave coloreadas (naranja o morado), número gigante «3», terminales falsas | HTML/Remotion; reutilizar estilo 07/01 |
| **A3 Rejilla bento** | AI.lution (free tiers) | tarjetas redondeadas verde menta en rejilla, logotipos, título grande arriba, la tarjeta activa crece | Remotion (`Rejilla.tsx` ya existe) |
| **A4 Mascotas + pasos** | Cloe Park (R2) | personajes «cubo» con ojos, iconos, pasos numerados, código en tarjetas, acento magenta, «×2» enorme | Remotion + SVG de mascota |
| **A5 Avatar + noticias** | Entérate Informa | personaje 3D posado (imagen IA) + tarjetas de cita con comillas + fondos planos de color | imagen IA (Flow) + recortes + Remotion. ⚠ No caricaturizar a personas reales |

## Familia B (otro estilo; no es este): personajes 3D generados con IA
Inframundo3D (230 k), HUSS (168 k), LUNA & TREY (67 k), Gorilla Health (25 k).
- **Proceso:**
  1. hoja de personaje (4–6 vistas) con imagen IA;
  2. fotograma clave por plano usando la hoja como referencia;
  3. imagen a vídeo en la nube (Kling 3.0 por precio, Seedance 2.5 por consistencia, Veo 3.1 si hay diálogo con sincronía labial);
  4. 3–4 tomas por plano y elegir;
  5. montaje en Premiere.
- **Rasgos:** planos de 3–5 s, cámara lenta de cine, paleta fija por vídeo, palabra en mayúscula al pecho, pantalla partida comparativa (Gorilla: «NIGHT MODE / NO MODE» con hora).
- **Coste estimado:** 20–75 $ por vídeo de 60 s (sin verificar).
- **No corre en local:** el MacBook tiene 16 GB y Wan 2.2 5B pide ≥ 24 GB.
- **Legal:** no imitar personajes, marcas ni estéticas de juegos o estudios concretos.
- **Estado:** 🟡 documentado, sin probar.

## Estado y aprendizajes
- 29-11-2026: prototipo «vaso de agua», 27 s, voz de macOS, 19 SFX reales. Archivo: `~/Videos-Remotion/motion/out/explicativo/vaso-prueba-v1.mp4`. **Sin aprobar por Luis y sin escuchar por IA.**
- Ritmo: la voz de macOS es rápida. Con voz real habrá que dar ~0,6 s a los giros (pasos 4 y 6).
- Pendiente: medir los tiempos por palabra con WhisperX (ahora se reparten por longitud), una plantilla que lea el plan de escenas desde un JSON y una segunda metáfora para comprobar que la plantilla generaliza.
- Producto comercial que vende esta familia: proyectoatom.lat (29,90 $). Analizado y **no hace falta**: nuestro sistema ya cubre todo lo que promete.

## Licencia
Código propio (Remotion: revisar si hace falta licencia de empresa según el tamaño de quien facture). SFX del pack propio de Luis. Las referencias descargadas son material de terceros, **solo para estudio**: no se publican ni se copian sus guiones ni sus dibujos.
