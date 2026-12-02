---
tipo: estilo
estado: 🟡 documentado (02-12-2026), sin construir ni aprobar
formato: 16:9 (YouTube, 2–3 min) · adaptable a 9:16
origen: kit gratuito Señal Verde «Cortos 2D animados con Claude» (nov-2026), referencia de formato Day One Films
---
# 13 · Corto 2D de personaje (disciplina)

> Pariente del [[12 Explicativo de línea (pictogramas)]]: mismo negro y un solo acento, pero **con un personaje propio con cara** y una **historia de progreso en días**, en vez de una metáfora explicada. Fuente y análisis: [[4 ENTRENAMIENTO/Vídeos animados con IA · RECURSOS (2026-12-02)]].

## Qué es
Corto narrado de 2–3 min sobre **una sola idea** (disciplina, dopamina, compararte, empezar de cero). Fondo negro, un personaje simple y original, un color de acento con significado fijo, frases escritas a mano y un contador de días en la esquina. Claude escribe el guion y dibuja cada escena con código. Sin vídeo IA.
- Referencia de formato (no copiar): canal Day One Films, «vídeos de más de 5 M de vistas» [NO VERIFICADO].
- Para quién: canal propio de Luis, alumnos de Trainer10x (disciplina de entreno encaja de lleno), cualquier marca personal de superación.

## Las 7 reglas (del kit)
1. **Fondo negro casi vacío:** solo el objeto que la historia necesita (cama, escalera, móvil), en línea simple.
2. **Personaje propio:** cuerpo simple, cabeza grande, **contorno grueso**, cara que cambia con 2–3 rasgos (cejas, ojos, boca). Un detalle propio (gorro, bufanda, color). Nunca parecido a otro canal.
3. **Un acento** (p. ej. rojo) que **siempre significa lo mismo** (tentación, alarma o esfuerzo). Solo el acento brilla (resplandor suave) y deja un poco de luz sobre el personaje.
4. **Letra a mano** (p. ej. Gochi Hand, Google Fonts, licencia libre), mayúsculas: contador «DÍA 64» **arriba a la izquierda**, frases de ≤ 6 palabras, palabra clave en el acento.
5. **Movimiento dibujado:** **12 dibujos por segundo** (render a 30 fps), líneas de velocidad, **temblor de cámara de 0,2 s** en los golpes, cortes al ritmo de la voz. Que no parezcan figuras que se deslizan.
6. **Sonido:** voz grave y tranquila, piano o ambiente, golpes secos en los momentos fuertes. Música −20 dB bajo la voz, master −14 LUFS.
7. **Historia:** empieza en el fondo (día 1, la caída) → 3 avances con el contador (DÍA 1, 47, 164…) → **recaída** (casi lo deja) → cierre con **una frase que se queda**. ~330 palabras ≈ 2 min 30 s. Gancho en los 3 primeros segundos; nada de «en este vídeo».

Paleta base del kit: fondo `#0B0B0B`, blanco hueso para personaje y textos, gris para sombras, 1 acento. Nada tapa la cara.

## Cómo se haría aquí (propuesta)
- **Motor:** el kit usa Python + pycairo con `frame(t)`. Aquí lo haríamos en **Remotion** (como `Vaso.tsx`): mismas piezas `Dibuja`, `Etiqueta`, `Subtitulo`, más un componente `Personaje` con poses como funciones y **escalonado a 12 fps** (`Math.floor(frame/2.5)`) para el aspecto dibujado.
- **Hoja de personaje primero:** 8 poses (de pie, caminando, corriendo, sentado, acostado, cansado, decidido, celebrando) + 6 caras (neutral, triste, enfadado, sorprendido, concentrado, feliz). *Parada: Luis aprueba la hoja.* Se guarda en un `ESTILO.md` del canal y se reutiliza.
- **Cuadros de prueba** (3 por escena) antes de renderizar; lista de revisión del kit: ¿negro de verdad y vacío?, ¿solo brilla el acento?, ¿se lee la cara en el móvil?, ¿algo tapa la cara?, ¿misma letra?, ¿se ve dibujado a 12 fps?
- **Tiempos** con `voz/transcribir.sh`, **SFX** con `real-sfx`, master −14 LUFS, `.srt`. Resto igual que la receta del 12.
- **Miniatura:** negro, 1–3 palabras a mano con punto final («EMPIEZA.»), personaje en primer plano con expresión fuerte y el objeto del acento brillando. Título «PALABRA. | Un corto animado».

## Prompts del kit (resumen, para adaptar)
1. Ideas: 20 ideas con título de 1–2 palabras con punto, lección, situación cotidiana, objeto en acento y su significado, giro final. «Cosas que la gente siente pero no dice».
2. Guion: 330 palabras, gancho / fondo / 3 avances con contador / recaída / cierre; escenas numeradas con lo que se ve, el texto a mano y qué va en acento.
3–4. ESTILO.md y hoja de personaje (ver arriba).
5. Escena: tramos de segundos con acción, texto y acento; 3 cuadros de prueba.
6. Correcciones (lista de arriba).
7. Montaje: tiempos por frase → duración de escena; música −20 dB con fundidos; golpes; −14 LUFS; H.264 CRF 18; `.srt`.
8. Publicación: 5 títulos, miniatura, descripción de 3 líneas con pregunta y 3 hashtags.

## Errores comunes (del kit)
Llenar la pantalla · varios acentos · cara ilegible en el móvil · renderizar sin cuadros de prueba · copiar personaje, textos o historias de otro canal (YouTube no monetiza copias).

## Estado
02-12-2026: solo documentado. Siguiente paso posible (fase 3 de la nota de recursos): hoja del personaje propio en Remotion. Licencia: código propio; letra Gochi Hand (OFL); SFX del pack de Luis.
