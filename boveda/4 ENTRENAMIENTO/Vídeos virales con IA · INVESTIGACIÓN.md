# Vídeos virales con IA · INVESTIGACIÓN (PROPUESTA, 29-11-2026)

> **Continúa (02-12):** kits Señal Verde, Viegas y repos verificados → [[Vídeos animados con IA · RECURSOS (2026-12-02)]]; estilos nuevos 13 y 14.

> **Hecho después (29-11):** prototipo de la familia A construido → receta completa en [[8 BIBLIOTECA DE ESTILOS/12 Explicativo de línea (pictogramas)]]; vídeo `~/Videos-Remotion/motion/out/explicativo/vaso-prueba-v1.mp4`; referencias guardadas en `1 REFERENCIAS/Analizadas por Claude/Virales IA (2026-11-29)/`. RAM del Mac medida: 16 GB (vídeo IA local descartado).

Modo ENTRENAMIENTO. Nada de esto es regla hasta que Luis lo apruebe. No instalé nada ni generé ningún vídeo.
Leyenda: **[VISTO]** = lo comprobé con mis ojos en fotogramas · **[DEDUZCO]** = hipótesis razonada · **[NO VERIFICADO]** = dato de fuente secundaria.

---

## 0. Respuesta corta

Las 10 referencias **no son un único estilo**. Son dos familias con procesos totalmente distintos:

| Familia | Referencias | Cómo se hace | ¿Lo puedes hacer ya? |
|---|---|---|---|
| **A. Explicativo animado por código** (motion graphics generado por IA que escribe código) | Cubo de cangrejos (principal), Frame.io/REC, Cloe Park R2, AI.lution free tiers, Hugo Ciberseguridad, Entérate Informa (híbrido) | LLM escribe guion → voz TTS → LLM escribe la animación en HTML/React (Remotion, HyperFrames) → render. **Casi sin modelos de vídeo.** | **Sí.** Ya tienes Remotion, Claude, transcripción y biblioteca de SFX. Corre entero en el MacBook. |
| **B. Personajes 3D generados con IA** | Inframundo3D (niña/puerta), LUNA & TREY, Gorilla Health, HUSS HERO (tipo Roblox) | Imagen IA del personaje (referencia fija) → imagen-a-vídeo en la nube (Kling / Seedance / Veo / Wan) → montaje con voz y subtítulos | Sí, pero **en la nube**, pagando por segundo. Local en el Mac no es práctico. |

**Mi elección:** empezar por la familia A (la referencia principal es de ahí, coste casi cero, encaja con tu taller Remotion/Premiere y se automatiza). La familia B como segunda fase, con un servicio en la nube, solo para planos sueltos o un cliente que lo pague.

**Sobre proyectoatom.lat:** vende exactamente la familia A (resumen de su web, leída hoy): una carpeta de instrucciones que instalas en Claude/ChatGPT de escritorio + ElevenLabs para la voz; escribes un tema y sale un reel con guion, dibujos, animación y subtítulos. 29,90 $ pago único, oferta «solo 7 días» con contador, **sin reembolso**, cifras de vistas no verificables, requiere aparte Claude Pro/ChatGPT Plus. No menciona Kling, Veo ni Midjourney. **Conclusión:** confirma mi hipótesis sobre cómo se hacen; no lo necesitas — tu sistema ya tiene más piezas (Remotion, QC, SFX reales, Premiere). No compres ni instales su carpeta sin revisar antes qué ejecuta.

---

## A. Análisis de las referencias [VISTO en 8 fotogramas por vídeo]

Material: descargué las 10 a 720p (en el scratchpad de esta sesión, temporal) y saqué una hoja de 8 fotogramas por vídeo. **No escuché el audio** (NO VERIFICADO: voz, música y SFX).

### Familia A — explicativo por código

**1. Df5iCd6h3k8 · David Murillo «Poder Social» · cubo de cangrejos (90 s, 16,6 k likes) — REFERENCIA PRINCIPAL**
- Fondo negro con viñeta y textura; dibujos de **línea blanca fina** (cubo, cangrejos, figuras humanas de palitos) y **un solo color de acento: rojo** para el protagonista.
- Subtítulo palabra/frase arriba, blanco, sans pequeña, con palabra siguiente en gris (karaoke).
- Metáfora visual que se transforma: cangrejos en el cubo → personas en el cubo → el rojo intenta salir y lo bajan. Es «storytelling con iconos», no realismo.
- [DEDUZCO] Animación hecha en código (SVG/HTML animado o Remotion) o en AE con trazos; los dibujos pueden ser SVG generados por el LLM o imágenes IA vectorizadas. La limpieza del trazo y el mismo grosor en todo apunta a SVG.
- Lo que lo hace funcionar: idea universal (envidia), metáfora clara, una sola pieza visual por frase, contraste negro/blanco/rojo.

**2. DfqE8hGx7No · REC · Frame.io (32 s)** — tarjetas tipo UI, acento naranja, maniquí/busto 3D desenfocado de fondo, marcos de «viewfinder» en las esquinas, palabras clave coloreadas. Interfaz recreada (no captura real). [DEDUZCO] HTML/Remotion.

**3. DgBSAthAtqE · Cloe Park · R2 (95 s)** — personajes «cubo» con ojos (mascotas), iconos, pasos numerados, código mostrado en tarjetas, acento magenta, «×2» grande. Personaje recurrente de ilustración plana + escena de persona en escritorio (dibujada). [DEDUZCO] código + ilustraciones.

**4. DgIeU4QgxEc · AI.lution · free tiers (77 s)** — rejilla de tarjetas verdes tipo bento/iOS, logotipos, títulos grandes arriba. Puro motion por código.

**5. DgS2ajZRUem · Hugo Fuentes · ciberseguridad (46 s)** — «3» enorme en morado, terminales falsas, tarjetas de interfaz, tipografías tipo hacker, CTA. Motion por código.

**6. DgODvwpP1rf · Entérate Informa · noticia animada (121 s, 49 k)** — **híbrido**: personaje 3D estilizado (tipo «avatar»), pantallas, tarjetas de cita con comillas, fondos de color plano, fotos de redes. El personaje parece imagen IA posada (no animación de cuerpo completo). [DEDUZCO] Imagen IA + recortes + motion por código o AE.

Rasgos comunes de la familia A: 1 idea por frase, subtítulo protagonista arriba o abajo, un color de acento, fondo oscuro, tarjetas/iconos que aparecen al ritmo de la voz, cámara virtual con zoom/paneo suave, voz en off (probablemente TTS o voz propia — NO VERIFICADO), sin rodaje.

### Familia B — personajes 3D generados

**7. DfMv3v4tS96 · Inframundo3D · terror (53 s, 230 k — el más viral)** — estilo animación 3D tipo estudio, habitación nocturna azul, niña de espaldas, puerta, cerrojo dorado; subtítulos blancos pequeños. Planos cortos (~3-5 s), cámara lenta y cinematográfica. El propio autor dice que está hecho con IA. [DEDUZCO] imagen fija de cada plano (Midjourney/Nano Banana/Flux) + imagen-a-vídeo (Kling/Seedance/Veo). La consistencia la dan una hoja de personaje y la misma paleta.

**8. DgIfamDRfzQ · LUNA & TREY · comedia (55 s, 67 k)** — personajes 3D caricaturescos expresivos, diálogo con lip-sync, palabra grande en mayúscula al pecho. [DEDUZCO] imagen IA + vídeo IA con audio/lip-sync (Veo 3.x o Kling con voz) o avatar parlante.

**9. DgJMfNcRlQ2 · Gorilla Health · anuncio (39 s, 25 k)** — **pantalla partida** gorila vs. hombre con rótulos «NIGHT MODE / NO MODE» y hora; mismo personaje en todos los planos (consistencia fuerte). Comparación visual repetida = formato. [DEDUZCO] personaje con referencia fija (elemento/«character») en Kling o Seedance.

**10. DgTQdoMg9Us · HUSS HERO · estilo bloques (61 s, 168 k)** — personajes de bloques en un pueblo de colores. [DEDUZCO] imagen IA + vídeo IA con estética de juego de bloques. **Ojo legal**: usa la marca de un juego en hashtags; no copiar la estética de una marca concreta.

---

## B. Herramientas (estado a noviembre 2026)

### B1. Lo que ya tienes y cubre la familia A
| Pieza | Herramienta | Dónde corre |
|---|---|---|
| Guion y escenas | Claude (Claude Code) | nube (tu suscripción) |
| Animación | **Remotion** (ya en `~/Videos-Remotion`) o **HyperFrames** (HeyGen, HTML→MP4, Apache-2.0, trae skills para Claude) | **Mac local** |
| Subtítulos con tiempos | `voz/transcribir.sh` (WhisperX) | Mac local |
| SFX reales | skill `real-sfx` + earshot | Mac local |
| Acabado | Premiere / AE | Mac local |
| Voz | tu voz o la del cliente; TTS (ElevenLabs u otro) **solo con permiso** | nube |

### B2. Generación de imagen (familia B, y para personajes de la A)
- **Comercial**: Nano Banana / Gemini imagen (ya lo usas vía Google Flow, 0 créditos), Midjourney, GPT Image, Flux (BFL). Todos con imagen de referencia para mantener personaje. Nube.
- **Abierto**: Flux (variantes dev/schnell; ojo, la licencia de *dev* no es comercial para el modelo, revisar), Qwen-Image. En Mac funcionan vía ComfyUI/MPS o MLX pero lentos. [NO VERIFICADO tiempos]

### B3. Imagen-a-vídeo (familia B) — precios muy dispares entre fuentes [NO VERIFICADO, comprobar en el proveedor]
| Modelo | Fuerte en | Precio orientativo |
|---|---|---|
| **Seedance 2.5** (ByteDance) | Mejor puntuación I2V y consistencia de personaje | el más caro |
| **Kling 3.0** | Mejor relación calidad-precio | ~0,09 $/s (API, sin audio) |
| **Veo 3.1** (Google) | Audio y lip-sync nativos, 4K | 0,05 $/s (Lite 720p) a 0,60 $/s (4K) |
| **Wan 3.0 / 2.x** (Alibaba) | Barato; 2.2 abierto (Apache-2.0) | 0,05–0,20 $/s |

### B4. Local en tu MacBook Air M5 — realidad
- **Wan 2.2 TI2V 5B** corre en Mac con ≥24 GB (ComfyUI con MPS) [NO VERIFICADO: no sé cuánta RAM tiene tu Air]. El 14B pide ~128 GB → no. Un Air además se calienta y baja rendimiento en renders largos.
- Conclusión: **vídeo generativo en local no merece la pena en este equipo**. Si algún día se quiere, mejor alquilar GPU NVIDIA por horas (RunPod/Vast/ComfyUI en la nube) que comprar hardware.

### B5. Repositorios que merecen la pena (los demás, no)
| Repo | Para qué | Licencia | Veredicto |
|---|---|---|---|
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | Animación en React → MP4 | gratis para individuos/equipos pequeños; **licencia de empresa** a partir de cierto tamaño | **Ya lo usas. Núcleo de la familia A.** |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | HTML → MP4, skills para Claude | Apache-2.0 | Alternativa a Remotion; probar solo si Remotion se queda corto. No instalar sin tu sí. |
| [comfyanonymous/ComfyUI](https://github.com/comfyanonymous/ComfyUI) | Nodos para imagen/vídeo | GPL-3.0 (el programa; los modelos van aparte) | Solo para fase B en GPU alquilada. |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | Vídeo abierto | Apache-2.0 | Fase B si se quiere coste mínimo en GPU alquilada. |
| WhisperX | Tiempos por palabra | BSD | Ya lo usas. |

Descartados por ahora: modelos de vídeo locales grandes (no caben), «generadores automáticos de reels» cerrados (menos control que tu taller), y cualquier plantilla tipo ATOM de pago.

---

## C. Workflows

### Workflow B (recomendado) — mejor calidad/precio, familia A
1. **Idea** (1 frase) → Claude escribe guion de 45–90 s con gancho y **una metáfora visual central** (ej.: cubo de cangrejos). *Humano aprueba.*
2. **Voz**: Luis/cliente graba, o TTS con permiso. → `transcribir.sh` para tiempos por palabra.
3. **Plan de escenas**: Claude asigna a cada frase un pictograma/tarjeta (JSON: tiempo, texto, elemento, acción). *Humano aprueba.*
4. **Biblioteca visual**: SVG de línea (LLM o Nano Banana en blanco sobre negro + vectorizar). Un acento de color.
5. **Render Remotion** de la composición desde el JSON (plantilla «Línea blanca + acento»).
6. **Sonido**: `real-sfx` en los cambios de escena + música por emoción (pedir permiso de música).
7. **Premiere**: importar MP4, ajuste final, QC (`qc/LEEME.md`), exportar.
- Coste: ~0 € variable (más TTS si se usa). Tiempo: primera vez 1–2 días (montar plantilla); después 1–2 h por vídeo. Calidad: igual a las referencias A.

### Workflow A — máxima calidad, familia B
Hoja de personaje (Nano Banana/Midjourney, 4–6 vistas) → fotograma clave por plano con referencia → Seedance 2.5 o Veo 3.1 (lip-sync) 3–4 tomas por plano → elegir → upscale si hace falta → Premiere: montaje, subtítulos, SFX, música, color unificado.
- Coste estimado [NO VERIFICADO]: 60 s × ~3 tomas × 0,10–0,40 $/s ≈ **20–75 $ por vídeo**. Tiempo: 4–8 h. Problemas: manos, deriva del personaje, movimientos raros; muchas tomas tiradas.

### Workflow C — escalable
El B convertido en script (`idea → guion → voz → tiempos → JSON → render → SFX → MP4`), con dos paradas humanas (guion y plan de escenas) y QC al final. Para la familia B: mismo esquema llamando a la API del proveedor (fal.ai/Replicate/oficial) con una capa «generador» intercambiable.

---

## D-E. Arquitectura (cambiar de modelo sin rehacer)
```
idea ─► guion (LLM) ─► voz (grabada | TTS) ─► tiempos (WhisperX)
     ─► plan_escenas.json  ◄── punto de aprobación
         ├─ escenas "código"  ─► Remotion  ─┐
         └─ escenas "IA"     ─► adaptador_imagen ─► adaptador_video (Kling|Seedance|Veo|Wan) ─┤
                                                                                         ▼
                                         ensamblar ─► SFX/música ─► QC ─► Premiere / MP4
```
Cada adaptador recibe el mismo JSON (prompt, imagen de referencia, duración) y devuelve un archivo; cambiar de proveedor = cambiar un adaptador.

## F. Fases (se aprueban una a una)
1. **Prototipo A** (abajo). 2. Plantilla Remotion reutilizable + script de JSON. 3. Automatizar extremo a extremo con 2 paradas. 4. Prueba de un plano de familia B en la nube (1 vídeo, presupuesto cerrado). 5. Decidir si se ofrece a Amin/alumnos.

## G. Primer prototipo
- **Reproducir:** la estructura de la referencia principal (cubo de cangrejos) con **otra metáfora propia** (no copiar su guion ni dibujos).
- **Herramientas:** Claude + Remotion + WhisperX + real-sfx + Premiere. **Nada que instalar.**
- **Generar:** guion 45 s, voz (tuya), 6–8 SVG de línea, plan JSON, render, sonido.
- **Evaluar:** lado a lado con la referencia: legibilidad de la metáfora en 1 s, sincronía subtítulo-voz ±2 f medida, limpieza del trazo, retención subjetiva (¿se entiende sin sonido?), horas invertidas.
- **Resolver antes de escalar:** fuente de dibujos consistente, plantilla de cámara, voz (propia vs TTS y su licencia).

## H. Legal y comercial
- Remotion: revisar si tu caso necesita licencia de empresa (depende del tamaño de la organización que factura).
- Modelos en la nube: la salida suele ser utilizable comercialmente en planes de pago; **revisar los términos de cada uno** antes de entregar a un cliente [NO VERIFICADO por proveedor].
- No reproducir personajes, marcas ni estéticas reconocibles (p. ej. juegos de bloques de una marca, personajes de estudios).
- Personas reales (noticias tipo Entérate): imagen y caricatura de personas reales tiene riesgo; evitar.
- Voces clonadas solo con consentimiento escrito de la persona.

## Fuentes
- [OpenRouter: image-to-video compared](https://openrouter.ai/blog/insights/image-to-video-models-compared/) · [MarkTechPost nov-2026](https://www.marktechpost.com/2026/11/13/best-ai-video-generation-models-2026/) · [EggStriker precios](https://www.eggstriker.com/en/blog/ai-video-model-pricing-comparison-2026)
- [ComfyUI docs Wan 2.2 (Apache-2.0)](https://docs.comfy.org/tutorials/video/wan/wan2_2) · [ModelFit: Wan en Mac](https://modelfit.io/guides/local-video-generation-mac/)
- [HyperFrames (HeyGen)](https://github.com/heygen-com/hyperframes)
- Página analizada: proyectoatom.lat (leída el 29-11-2026)
