---
tipo: investigacion
estado: PROPUESTA (modo ENTRENAMIENTO), nada aprobado
fecha: 2026-12-02
continua: "[[Vídeos virales con IA · INVESTIGACIÓN]]"
---
# Vídeos animados con IA · RECURSOS analizados (02-12-2026)

> Sigue a [[Vídeos virales con IA · INVESTIGACIÓN]] (29-11) y al estilo [[8 BIBLIOTECA DE ESTILOS/12 Explicativo de línea (pictogramas)]]. Luis pasó 2 kits PDF, 2 páginas web y 2 listas de repositorios (generadas por otra IA). Aquí queda **lo que sirve**, lo que no y por qué. No instalé nada ni generé ningún vídeo.
> Leyenda: **[LEÍDO]** lo leí entero · **[VERIFICADO]** comprobado en GitHub hoy · **[NO VERIFICADO]** cifra de la fuente, sin comprobar.

## 0. Conclusión corta
1. **Confirma nuestro camino:** los cuatro recursos serios hacen lo mismo que nuestro estilo 12: *Claude escribe código que dibuja* (no vídeo IA) + voz + tiempos por palabra + render. Nuestra receta ya tiene más control (WhisperX, SFX reales, QC, Premiere).
2. **Novedades útiles** (lo que no teníamos):
   - dos estilos nuevos de la misma familia → [[8 BIBLIOTECA DE ESTILOS/13 Corto 2D de personaje (disciplina)]] y [[8 BIBLIOTECA DE ESTILOS/14 Y si… 3D toon (three.js)]];
   - la regla **«cada elemento entra cuando la voz lo nombra» + control «0 anclas perdidas»** (Viegas) → mejor que nuestro «escena = frase»;
   - **explicativo para negocios** (Viegas: fontanero, dentista, fisio) → encaja con **los alumnos de Trainer10x** (entrenadores): «por qué te duele la rodilla en la sentadilla» en 40 s sin rodar;
   - **voz local gratis Kokoro** (vía explainroo) para prototipos, en lugar de la voz de macOS;
   - el **paso de comparar con capturas de referencia, una diferencia cada vez** (kit 3D) → ya lo hacemos con `criterio`; confirma el método.
3. **No hace falta comprar ni instalar nada** para seguir. Los kits completos de Viegas y del Club están detrás de WhatsApp/Skool/comunidad: no entrar.

## 1. Fuentes y veredicto
| Fuente | Qué es | Útil | Veredicto |
|---|---|---|---|
| Kit PDF Señal Verde **«Cortos 2D animados con Claude»** [LEÍDO] | Estilo «Day One Films»: negro, personaje propio, 1 acento, letra a mano, contador «DÍA 64», 2–3 min, 8 prompts | Alto | → estilo **13** |
| Kit PDF Señal Verde **«¿Y si…? animación 3D con Claude»** [LEÍDO] | Estilo «IFOLOGY»: three.js + sombreado toon + barras de cine, 2.ª persona, series largas, 8 prompts | Medio (16:9 largo, render pesado) | → estilo **14** (🟡) |
| [Viegas Estudio · vídeos explicativos](https://viegasestudio.com/recursos-gratis/r-0ac2925d/guias/videos-explicativos/) [LEÍDO página pública] | Flujo de 7 pasos con skill `videos-explicativos-claude` + ElevenLabs; el kit (.zip) solo tras WhatsApp + Skool | Alto (método), el zip no | Lo aprovechable está en §2. No descargar el zip |
| [Club de Monetización · vídeos animados](https://gratis.clubdemonetizacion.com/videos-animados) [LEÍDO] | Portada de 474 caracteres: «descarga el kit, pega el prompt»; los 2 kits gratis = los PDF de Señal Verde; el resto, en comunidad de pago | Nulo aparte de los PDF | Descartado |
| Listas de repositorios (texto pegado de otra IA) | 15 nombres sin enlaces | Mixto: varios no existen tal cual | Verificados uno a uno en §3 |

## 2. Lo que aporta Viegas (método, página pública)
Flujo: entrevista corta (≤ 4 preguntas) → investigación con `fuentes.md` (**sin fuente no sale**) → guion → voz con tiempos → animación anclada → revisión → render.
- **Guion:** 2.ª persona, **90–120 palabras (35–50 s)**. Estructura **gancho → contexto → mecanismo en 2–4 pasos → giro → cierre**. Propone **3 ganchos**. **Nada se gasta (voz) hasta aprobar el guion.**
- **Anclas:** cada dibujo entra en el instante en que la voz dice su palabra ancla; la palabra ancla tiene que existir tal cual en el texto de la voz. Revisión previa al render: hoja de fotogramas + gancho + **«0 anclas perdidas»**.
- **Render:** 1080×1920, **60 fps con desenfoque de movimiento**, música + SFX, loudnorm −14 LUFS en dos pasadas.
- **Voz ElevenLabs:** velocidad ≤ 1,05, guion entero de una vez (no frase a frase), 2–3 tomas; plan gratuito no es comercial (con atribución); Starter (6 $/mes) sí. ~650 caracteres ≈ créditos por vídeo [NO VERIFICADO].
- **Errores que documenta:** Whisper falla con MP3 → pasar a WAV; subtítulos con palabras mal oídas → alinear las palabras **del guion** sobre los tiempos de Whisper (lo mismo que hacemos); negro al final → `-shortest`.
- Venta: enlaces de afiliado a ElevenLabs, captación por WhatsApp/Skool.

**Qué cambio propongo en nuestra receta (estilo 12), pendiente de tu sí:** pasar de «1 frase = 1 escena» a «1 elemento = 1 palabra ancla» dentro de la frase, y añadir al QC la comprobación de anclas (cada ancla del plan existe en la transcripción WhisperX y su elemento entra ±2 f).

## 3. Repositorios: verificados en GitHub hoy (02-12)
| Repo | ★ | Licencia | Qué es | Veredicto |
|---|---|---|---|---|
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | — | gratis individual / empresa según tamaño | Motor React → MP4 | **Ya es nuestro motor.** |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | — | Apache-2.0 | HTML → MP4 | Ya instalado (skills `hyperframes*`). |
| [kaomei/stickman-video-director](https://github.com/kaomei/stickman-video-director) | 9,6 k | MIT | Skill: guion → vídeo de palitos, **18 estilos** (A1 blanco/negro, B1 línea mínima…) | **Estudiar** sus estilos A1/B1 para el 12 y el 13 (MIT: se puede reutilizar con atribución). No instalar sin tu sí. |
| [vincentsch/explainroo](https://github.com/vincentsch/explainroo) | 1,5 k | MIT | Explicativos y demos de producto; **voz local Kokoro**, tiempos por palabra, graba la app real | El nº 1 en la prueba de awesome-claude-video-skills (2 min de brief a vídeo). Interesante **solo por Kokoro** (voz de prueba gratis y local). |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | 3,8 k | **PolyForm Noncommercial** | Tema → explicativo negro con Remotion, TTS, barra de capítulos, QC cuantitativo, reparto multiagente | **Solo estudio**: no se puede usar para clientes. Mirar su QC y storyboard como idea. |
| [Azure12355/weilanx-claude-videos](https://github.com/Azure12355/weilanx-claude-videos) | 294 | MIT | Remotion + SVG, 8 kits de estilo, **destila un estilo desde vídeos de referencia**, sonido sintetizado | Estudiar sus «recipe cards» de estilo. Su audio sintético no: usamos SFX reales. |
| [givemotion/givemotion](https://github.com/givemotion/givemotion) | 120 | MIT | Motor código → vídeo para agentes (alternativa a Remotion) | Muy nuevo. **No hace falta**: ya tenemos Remotion y HyperFrames. |
| [mutonby/openshorts](https://github.com/mutonby/openshorts) | 10 k | MIT | Vídeo largo → clips 9:16 con detección de momentos y reencuadre | Otro problema (clipping). Anotado por si un cliente trae podcasts largos. |
| [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) | 3,3 k | — | Catálogo de 589 repos; probaron 16 de punta a punta | **La lista buena.** Dato útil: Claude Code *sin skill* pasó sus 4 controles en 4,4 min → una skill solo vale si aporta un look, un flujo o metraje. |
| [imjszhang/awesome-code-video](https://github.com/imjszhang/awesome-code-video) | 15 | — | Lista de plantillas video-as-code | Pequeña; la anterior la cubre. |
| MotionExplainer | 0 | — | Varios repos sueltos sin estrellas | Ignorar. |
| «Open Edits», «Marketing Videos» | — | — | **No encontrados** con esos nombres | La otra IA probablemente los inventó o los nombró mal. |
| Manim | — | MIT | Animación matemática en Python | Ya tenemos skill `manim-video`. |

Regla que sale de aquí (propuesta): **antes de instalar un repo, mirar su licencia**; «open source» no siempre deja usarlo con clientes (anything2explainer).

## 4. Respuesta a la pregunta de la otra IA
«¿Animaciones ya hechas para reutilizar, o que Claude las cree desde un prompt?» → **las dos cosas ya están cubiertas**: lo hecho a mano vive en `~/Videos-Remotion` (Vaso.tsx, Rejilla.tsx, recetas Premiere, MOGRT) y lo generado por prompt es el flujo del estilo 12. Falta una **biblioteca de efectos documental tipo Vox/EarnEdits** (cámara 3D sobre foto, mapa con ruta, periódico, recorte con sombra): ver estilo 06 Vox collage, el banco de criterio c114–c119 y XTrainer Effects.

## 5. Legal (de los kits, coincide con lo nuestro)
- YouTube no monetiza contenido «no auténtico» (en masa, genérico, de plantilla) → cada vídeo con visión propia ([política](https://support.google.com/youtube/answer/1311392)).
- Animación que claramente no es real: no hay que marcarla como IA; escenas que parecen reales sí ([política](https://support.google.com/youtube/answer/14328491)).
- Monetización YouTube: 1.000 subs + 4.000 h, o 10 M vistas de Shorts en 90 días; **desde el 01-02-2027 los canales nuevos: 8.000 h o 20 M** [NO VERIFICADO, lo dice el kit].
- Personaje, textos e historias propios; música, SFX y modelos 3D con licencia (Kenney = CC0).

## 6. Fases propuestas (se aprueban una a una)
1. Aplicar «anclas» al estilo 12 y rehacer el vaso de agua con voz real (tuya). 
2. Prueba de 40 s del **explicativo para un alumno de Trainer10x** (estilo 12 o 13) con su voz.
3. Estilo 13: diseñar el personaje propio (hoja de 8 poses) en Remotion/SVG.
4. Estilo 14 (3D) solo si hay un cliente o canal propio que lo pida: es el más caro en horas de render.
