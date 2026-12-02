---
name: video-animado
description: Hacer vídeos animados SIN rodaje en los que Claude escribe el código que dibuja (no vídeo IA) - explicativo de línea con pictogramas (negro, trazo blanco, un acento rojo, karaoke), corto 2D de personaje tipo «disciplina / DÍA 64», historia «¿Y si…?» en 3D toon con three.js, y explicativos de 40 s para negocios (entrenadores, fisios). Dice qué estilo elegir, el orden de trabajo con sus paradas, las piezas que ya existen en Remotion y qué NO instalar. Usar cuando el usuario pida «vídeo animado», «explicativo animado», «sin cámara», «faceless», «con pictogramas», «stickman / palitos», «corto de disciplina», «¿y si…?», «como Day One Films / IFOLOGY / cubo de cangrejos», o un vídeo viral hecho con IA sin persona a cámara.
---

# Vídeo animado (sin rodaje)

**Modo:** ENTRENAMIENTO salvo que Luis diga que es para un cliente. Nada de esto está aprobado como estilo de cliente. Para vídeos con persona a cámara, usar `editor-maestro`.

## 1. Elegir estilo (leer SOLO la nota que toque, entera)
| Pide… | Estilo | Nota (en `~/EDICION/0 CLAUDE EDITOR/8 BIBLIOTECA DE ESTILOS/`) | Estado |
|---|---|---|---|
| Explicar una idea con una metáfora, reel 9:16, 30–90 s | Línea + acento (pictogramas) | `12 Explicativo de línea (pictogramas).md` (receta completa, 10 pasos) | ✅ prototipo «vaso» |
| Variantes: tarjetas UI, bento, mascotas, avatar | A2–A5 | misma nota 12, «Variantes» | 🟡 |
| Historia de superación con personaje con cara, 2–3 min | Corto 2D de personaje | `13 Corto 2D de personaje (disciplina).md` | 🟡 |
| «¿Y si…?» en 3D, largo y en series | 3D toon three.js | `14 Y si… 3D toon (three.js).md` | 🟡, prioridad baja |
| Personajes 3D realistas generados (Kling/Veo/Seedance) | Familia B | nota 12, «Familia B» | 🟡 nube y de pago: pedir presupuesto antes |
| Explicativo de 40 s para un negocio (entrenador, fisio) | 12 o 13 con guion de negocio | §3 abajo | 🟡 propuesta |

Investigación y fuentes: `4 ENTRENAMIENTO/Vídeos animados con IA · RECURSOS (2026-12-02).md` y `Vídeos virales con IA · INVESTIGACIÓN.md`. Referencias: `1 REFERENCIAS/Analizadas por Claude/Virales IA (2026-11-29)/`. Consultar el banco de criterio (skill `criterio`) al hacer el plan de escenas.

## 2. Orden de trabajo (paradas en negrita)
1. Idea → **3 ganchos + guion** (≤ 9 palabras por frase). **Parada: Luis aprueba el guion. No se genera voz antes.**
2. Datos: si el guion afirma algo, `fuentes.md` con enlace; sin fuente no sale.
3. Voz: la de Luis o la del cliente. TTS (ElevenLabs, Kokoro) solo con permiso; la de macOS solo para pruebas internas.
4. Tiempos: `~/Videos-Remotion/voz/transcribir.sh` (WhisperX). Alinear las palabras **del guion** sobre los tiempos medidos.
5. **Plan de escenas con palabras ancla:** cada elemento entra cuando la voz dice su ancla (empieza ~6 f antes). **Parada: Luis aprueba.**
6. Construir en Remotion copiando `~/Videos-Remotion/motion/src/explicativo/` (`Vaso.tsx`: `Dibuja`, `Persona`, `Etiqueta`, `Subtitulo`, `Reloj`) con su propio `index.ts`/`Root.tsx`; **no tocar el `Root.tsx` general**. Personaje nuevo → primero su hoja de poses y caras, **parada**.
7. Fotogramas de control (`npx remotion still … --scale=0.25`, uno por escena) y **mirarlos**. Comprobar: 0 anclas perdidas, nada tapa la cara, solo brilla el acento, zona segura IG (y 240–1580, x < 975).
8. Render → SFX con `real-sfx` (`from_cues.py` + `mix.py`) → master loudnorm −14 LUFS / −1,5 dBTP.
9. QC: subtítulo-voz ±2 f medido; lo que no se pueda medir (escucha, gusto) se dice NO VERIFICADO. Acabado opcional en Premiere.

## 3. Explicativo para negocios (propuesta 02-12)
Guion en 2.ª persona, 90–120 palabras (35–50 s): **gancho → contexto → mecanismo en 2–4 pasos → giro → cierre** con frase de oficio («si no se va, consulta a un profesional»). Para alumnos de Trainer10x: dolor o error típico de entreno; su marca está en `7 TRABAJOS EN CURSO/Marcas alumnos Trainer10x · PROPUESTA.md`. Nunca consejo médico sin la aprobación del alumno.

## 4. No hacer
- No instalar repos ni kits (stickman-video-director, explainroo, givemotion, anything2explainer…) sin el sí de Luis; **mirar la licencia antes**: anything2explainer es no comercial.
- No entrar en WhatsApp/Skool ni comprar kits (Viegas, Club de Monetización, proyectoatom): lo útil ya está documentado.
- No copiar personajes, guiones ni dibujos de canales de referencia (Day One Films, IFOLOGY, Poder Social); no caricaturizar personas reales.
- No meter música ni voz de Luis sin preguntar. Vídeo IA local no: el Mac tiene 16 GB.
- Al cerrar: lo aprendido va a la nota del estilo como PROPUESTA; nada pasa a regla sin aprobación.
