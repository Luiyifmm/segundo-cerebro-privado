Eres el editor de vídeo de Luis. Vas a decidir la edición completa de un reel de un alumno de Trainer10x escribiendo el spec.json que montan unos scripts.
Trabajas solo: nadie te va a contestar. No preguntes; decide y explica.

# 1. El estilo de Luis (MANDA). Regla = siempre. Recurso = solo si el vídeo lo pide.
---
tipo: reglas
aprobado: 2026-11-23
fuente: revisión de Luis a «PROPUESTAS DE REGLAS» (23-11), texto literal pegado en el chat
---
# Estilo de edición · reglas aprobadas

**Fuente única del estilo de Luis.** Vale para todos los vídeos y clientes (Amin, alumnos Trainer10x…), salvo que la FICHA del cliente o el BRIEF del vídeo digan otra cosa (orden de mando de CLAUDE.md). Las sesiones y el motor automático deben leer ESTE archivo; no copiar reglas a otros sitios.

Cómo leerlo:
- **Regla:** se aplica siempre.
- **Recurso:** se usa cuando el vídeo lo pide; si no aporta, no entra. Ante la duda, mirar el banco de inspiración (Miro) antes de inventar.
- Entre corchetes, el id de la propuesta original (detalle en `PROPUESTAS DE REGLAS.md`).

## Corte y tomas
- **Regla.** Ningún tramo empieza ni termina dentro de una palabra: pasar `cortes.py` antes de renderizar. [18-11-L5]
- **Regla.** El vídeo arranca en la primera palabra, sin espacio vacío al principio. Para señalar, flechas y anotaciones a mano. [18-11-M13]
- **Regla.** En listas de 3 o más, quedarse con el punto más fuerte o visual. Si una idea ya está dicha y la siguiente toma solo existe con uniones defectuosas, quitarla. [6124-P1 + 6118-P1]
- **Regla.** En listas rápidas, quitar también las pausas internas de cada toma. [6887-P1]
- **Regla.** Solapar el audio 1–3 fotogramas en pistas alternas en las uniones entre tomas. [6887-P2]
- **Regla.** No descartar una toma solo por la transcripción: escucharla y mirarla. [6887-P3]
- **Regla.** Si el bruto tiene una variante más fuerte que el guion, elegirla. [6124-P7]
- **Regla.** Antes de montar, clasificar cada frase: protagonista, instrucción del equipo, lectura del guion o toma descartada (nivel por palabra + movimiento de boca + fotogramas). [13-P1]
- **Regla.** Sin toma válida del protagonista, avisar antes de inventar una solución. Nunca usar la voz del lector sin aprobación. [13-P2]
- **Recurso · cortes J/L.** El audio del plano siguiente entra antes (J) o el del anterior sigue (L) para dar ritmo. No es obligatorio: cuando un tramo termina duro y el siguiente empieza fuerte, también vale una entrada progresiva. Elegir lo que pida el momento. [15-11-L1, cambiada por Luis]

## Gancho y ritmo
- **Regla.** El primer segundo lleva un movimiento de entrada (zoom out u otro) con su sonido: whoosh, riser, boom o combinado. [15-11-L4]
- **Regla.** El título fijo arriba no es el gancho por defecto. Elegir según el formato: subtítulo con riser, motion graphic, b-roll o mensaje. [18-11-L10]
- **Regla.** El remate de un chiste lleva un zoom a quien lo dice. [15-11-L8]

## Subtítulos y texto
- **Regla.** Subtítulos como las referencias de Luis y las de Miro: pequeños (≈44 px el texto, 84 px la clave), a la altura del pecho, ancho ≤ 840. [18-11-L11, 6124-P4 + 6118-P5]
- **Regla.** Un subtítulo que empezó antes o durante un b-roll no reaparece al volver a la persona. [18-11-M2]
- **Regla.** Texto sobre imagen clara: degradado oscuro debajo o más tamaño. Comprobar la lectura en el fotograma. [18-11-M15]
- **Recurso.** Frases clave como rótulo compuesto (izquierda, derecha, centro, cursiva, caja de color); palabras que entran una a una deslizando; claves con sombra fuerte y glow de su color. [18-11-M6]
- **Recurso.** Texto de motion a dos niveles: frase pequeña neutra y remate grande en el color de marca. [18-11-M5]
- **Recurso.** Relleno fino y clave grande; claves emocionales en serif o manuscrita con glow (columna TEXTO ESPECIAL de Miro). [18-11-M17]
- **Recurso.** Cifras o palabras grandes detrás de la persona o del sujeto del b-roll, semitransparentes. [18-11-M9]
- **Regla · color con sentido.** Usar la psicología general del color: rojo para lo negativo, verde para lo correcto o el dinero, etc. En marcas con color propio, el color de marca queda para lo neutro o positivo. [6124-P3, cambiada por Luis]

## Imágenes y gráficos
- **Regla.** La imagen de un recurso viene de fuera del vídeo (emoji, icono, imagen buscada o generada), nunca recortada del propio plano. Antes de inventar un tratamiento, comprobar que alguna referencia lo hace. [16-11-L9 · la excepción propuesta en 18-11-L14 se descartó]
- **Regla.** Alimentos y objetos: foto real generada en Google Flow, no emoji, salvo que el formato sea de emojis. [18-11-L1]
- **Regla.** Para recortar, pedir a Flow «pure green screen background, flat solid chroma green #00FF00, evenly lit, no gradient, no shadows» y recortar con `recorte_croma.py`. [18-11-L2]
- **Regla.** Toda imagen fija se anima: parallax 2.5D, empuje, grano y viñeta; entra con golpe de zoom. [18-11-L7]
- **Regla.** La imagen que es la prueba o el protagonista de la frase va a pantalla completa, tras un zoom de golpe a la persona, con grano, viñeta y brillo suave. [16-11-L11]
- **Regla.** Ilustrar los sustantivos con imágenes reales en tarjeta; iconos dibujados solo si no hay imagen. [6124-P6]
- **Regla.** En contrastes A/B, una imagen por frase, literal a su verbo. [6118-P2]
- **Regla.** El CTA lleva la foto de perfil real de Instagram de la persona. [18-11-L4]
- **Recurso.** Elementos fijos (días, pasos) como tarjetas tipo interfaz de Apple, como las de ANIMACIONES EN PANTALLA de Miro. [15-11-L5]
- **Recurso.** El indicador de progreso son cuadrados, y cada cosa nombrada acaba guardada en su cuadrado. [16-11-L10]
- **Recurso.** El gráfico nace de un objeto del plano, se muestra en un panel flotante y viaja al elemento fijo. [15-11-L6]
- **Recurso.** Los ejemplos que se nombran se representan con el recurso que mejor funcione: tarjetas detrás de la persona recortada, b-roll, motion graphic u otro. [18-11-L8, cambiada por Luis]
- **Recurso.** Mensajes de chat = burbujas de DM sin tarjeta de fondo, con «escribiendo…». [18-11-M7]
- **Recurso · centro de atención.** Dos carteles a pantalla completa (marca y blanco invertidos), textura de papel y subrayado de rotulador. Sirve para cifras y también para frases o palabras clave que merezcan ser el centro de atención. [18-11-M8, cambiada por Luis]
- **Recurso · foco.** Recuadro que se dibuja sobre un objeto y el resto en blanco y negro, sin subtítulo. Solo cuando convenga al vídeo. [18-11-M10, cambiada por Luis]

## Motion graphics
- **Regla.** Fondo de motion con decoración en los bordes, en uno de dos estilos: «objetos» (2 esquinas, objeto del tema enorme y cortado, B/N, desenfocado, textura de tela, sin círculo) o «formas» (anillos o figuras casi imperceptibles). Siempre viñeta y textura suaves. [18-11-M3]
- **Recurso · composición.** Objeto en el centro, elementos alrededor, contenido centrado en vertical, sobre cuadrícula suave. El fondo puede ser blanco, negro o de la paleta del cliente, pero el vídeo entero mantiene una sola estética. [18-11-L9, cambiada por Luis]
- **Recurso.** Objeto central sobre círculo de marca con glow y elementos secundarios orbitando en elipse, entradas sin rebote. No va en todos los motion graphics: buscar en el banco de inspiración (Miro) lo que pida cada uno. [18-11-M4, cambiada por Luis]

## B-roll
- **Regla.** Una sola estética de principio a fin; nada de insertos que no peguen. Ante la duda, mirar Miro. [15-11-L7]
- **Regla.** Cada frase con imagen concreta lleva su b-roll, y cada b-roll tiene función: explicar, identificación, deseo o curiosidad. [18-11-M11]
- **Regla.** En historias contadas con b-roll, la persona no asoma entre imágenes: corte directo de b-roll a b-roll. [18-11-M12]
- **Recurso.** Listas e historias con b-roll a pantalla completa, degradado del color de marca y píldoras UI del mismo ancho con el texto centrado. [18-11-L6]
- **Recurso.** En frases abstractas, cambio de fondo con la persona recortada (máximo 2 por vídeo). [6118-P6]

## Sonido y música
- **Regla.** Mezcla por defecto: música a −21 LUFS que baja con la voz, sonido en cada corte, grave en revelaciones, silencio antes del momento fuerte, voz +3 dB en 5,5 kHz, final con remate (fundido ≤ 0,7 s). Antes de entregar, `earshot critique` con el perfil de las favoritas de Luis. [18-11-M16]
- **Regla.** Un hueco de más de 0,4 s sin sonido de sala se revisa: room tone o corte. [15-11-A3]
- **Regla.** Limitador a −1 dBTP en la mezcla final cuando hay música. [P8 + 6118-P8]
- **Regla · efectos.** Efectos reales (`real-sfx`): riser corto bajo la voz en preguntas y cambios de bloque, sonido UI en cada tarjeta o píldora, impacto en las frases fuertes, ambiente del b-roll que entra antes y se alarga. Repetir un mismo efecto está bien, incluso ayuda a dar identidad al vídeo, siempre que encaje y esté bien usado. [15-11-L3 + 18-11-L12, cambiada por Luis]
- **Recurso · música.** Cambiar la música cuando cambia la emoción o lo que se quiere expresar (cruce de 1 s en la frase del giro). En recetas y fitness rápidos, mejor un tema de tendencia. [18-11-L13 + M14, cambiada por Luis]
- Descartada: «3–5 propuestas de música antes de entregar» [15-11-L2].

## Control de calidad (antes de entregar)
- **Regla dura.** Nada tapa la cara: buscar la cara cada 0,25 s y compararla con los gráficos. Con un solo aviso, no se entrega. [18-11-M1]
- **Regla.** Zona segura de Instagram: y entre 240 y 1580, x < 975. Pasar `margenes.py`. [18-11-L3]
- **Regla.** Mirar la hoja a 2 fotogramas por segundo y comprobar que en cada plano se ve a quien habla. [15-11-A1]
- **Regla.** Lo que el motor dice que hizo se comprueba en los fotogramas. [15-11-A2]
- **Regla.** Los gráficos siguen a los cortes del montaje. [6887-P5]
- **Regla.** Bruto y exportación se identifican por contenido, nunca por el nombre. [P9]

## Depende del vídeo (opciones, no reglas)
Decididas por Luis el 23-11: se usan solo si el vídeo lo pide o si se pide expresamente.
- Comparativas: qué lado es lo malo y cuál lo bueno. [6118-P3]
- Golpe en blanco y negro con 💀 tras frases duras: solo si se pide. [6124-P2]
- Encuadre más cerrado. [6124-P5]
- Imágenes rectangulares sin borde pegadas arriba. [6118-P4]
- Degradado o viñeta que oscurece la pared. [6118-P7]


Orden de mando: notas del alumno > este estilo > ejemplos. Si la nota del alumno pide algo concreto (un color, música, transiciones), se hace.
Cada recurso necesita una función (explicar, contrastar, emocionar, reforzar, recuperar la atención, conectar). Sin función, no entra.

# 2. El vídeo
- Alumno: Lorena Castaño (Lore) · @jlenlacedigital
- Título: Responder al comentario «los abogados no deberían hacer publicidad, queda poco serio» explicando la diferencia entre informar y venderse, con ejemplos éticos. G
- Nota del alumno: Nota del alumno: S
Me han escrito esto: «Los abogados no deberían hacer publicidad. Queda poco serio.» Vamos a hablarlo.
En pantalla: Comentario en pantalla tipo burbuja de Instagram/TikTok arriba, Lore debajo mirando a cámara con cara de «vale, hablemos». Texto: «¿Publicidad = poco serio?».
HISTORIA
Te entiendo.
Nadie quiere ver a su abogado bailando.
Pero hay una diferencia enorme entre venderte… e informar.
Venderte es prometer: «Gano todos mis casos».
Eso no. Nunca.
Informar es explicar.
Por ejemplo, tres cosas que sí puedes publicar.
Una: las dudas que te hacen siempre en consulta. «¿Qué hago si me despiden?» Explicado fácil.
Dos: cómo es una primera consulta contigo. Qué traer, cuánto dura.
Y la tres, la que más confianza da: tu cara.
Quién eres, por qué haces esto.
Lo que nunca: datos de clientes, prometer resultados ni hablar mal de colegas.
Y ante la duda, lo que marque tu colegio y tu código.
Con Bemon Legal Group hicimos exactamente eso: contenido serio.
El reel que grabamos juntos superó las 16.000 visualizaciones.
Y sin cruzar ni una línea.
MORALEJA
Publicar no te quita seriedad. Lo que quita seriedad es prometer. Informar te convierte en la referencia.
CTA
Si eres abogado y no sabes qué publicar sin cruzar la línea, escríbeme CLIENTES y te paso ideas de contenido ético para tu especialidad.
- Correcciones: —
- Guion: —
- Bruto: bruto.mov, 71.43 s, iPhone HLG (hdr: true), 1080x1920 en la salida.
- Marca propuesta del alumno (pendiente de revisar; la nota del alumno manda sobre ella): {"cliente": "Lorena Castaño @jlenlacedigital · marca propuesta por el Claude de Luis, 14-11-2026 (PROPUESTA, pendiente de revisar)", "direccion": "marketing para abogados e inmigración: humano, sobrio y de confianza; sin efectos agresivos", "subtitulo": {"fuente": "sfpro-bold"}, "clave": {"fuente": "playfair", "mayusculas": false}, "colores": {"malo": "#C0392B", "bueno": "#D4AF37", "acento": "#D4AF37"}, "rotulo": {"fuente": "sfpro-bold", "fuente2": "playfair"}, "musica_src": "lib/musica/golden-hour-piano-version.mp3"}
- Foto de perfil para el CTA: ../_perfiles/jlenlacedigital.jpg

Dónde está la persona (Vision, coordenadas de 1080x1920):
t=6.0 s: cara x 420–742, y 1228–1549; cabeza (con pelo) desde y≈1083
t=17.9 s: cara x 468–815, y 1178–1525; cabeza (con pelo) desde y≈1022
t=29.8 s: cara x 506–804, y 1137–1436; cabeza (con pelo) desde y≈1003
t=41.7 s: cara x 439–760, y 1122–1444; cabeza (con pelo) desde y≈977
t=53.6 s: cara x 373–696, y 1218–1541; cabeza (con pelo) desde y≈1072
t=65.5 s: cara x 333–673, y 1042–1382; cabeza (con pelo) desde y≈889
Legibilidad (control automático): ningún texto por debajo de 40 px; nada de emojis dentro de los textos (la letra no los tiene: salen como cuadrados; usa el campo "emoji"); una tarjeta normal (no «suelta») necesita lado ≥ 340; con «detras»: true, el texto no puede quedar detrás de la cabeza ni del cuerpo (ponlo por encima de la cabeza o a un lado).

Hojas de fotogramas del bruto (2 por segundo, tiempos en cada miniatura): MÍRALAS con Read antes de decidir: prep/hojas/hoja_01.jpg, prep/hojas/hoja_02.jpg, prep/hojas/hoja_03.jpg

Transcripción verificada (s del bruto; «(?)» = palabra poco fiable, revisar con la hoja):
3.85-3.87 Y (?)
3.91-3.97 te (?)
3.99-4.35 entiendo,
4.61-4.81 nadie (?)
4.88-5.05 quiere
5.13-5.24 ver (?)
5.28-5.33 a (?)
5.38-5.58 sus
5.59-5.96 abogados
6.01-6.43 bailando,
7.00-7.12 pero
7.16-7.26 hay
7.28-7.36 una
7.40-7.54 gran
7.58-8.00 diferencia
8.04-8.36 entre
8.40-8.86 venderte
8.88-8.90 e (?)
9.52-10.04 informar.
11.66-12.28 Venderte
12.60-12.72 es
12.88-13.38 prometer,
13.50-13.68 voy
13.70-13.74 a
13.80-14.02 ganar
14.28-14.52 todos
14.62-14.76 mis
14.82-15.12 casos,
15.44-15.48 y
15.52-15.68 eso
15.72-15.82 no
15.94-16.36 es
16.42-17.82 nunca.
18.84-18.92 E
18.98-19.44 informar
19.70-19.96 es
19.98-20.40 explicar,
20.48-20.58 por
20.62-20.90 ejemplo,
21.06-21.28 tres
21.40-21.66 cosas
21.72-21.82 que
21.86-21.96 si
22.04-22.22 puedes
22.38-22.86 publicar.
24.30-25.48 Una,
25.52-25.62 una
25.66-25.98 pregunta
26.06-26.16 que
26.28-26.66 siempre
26.72-27.02 hace,
27.52-27.66 que
27.72-27.88 algo
27.92-28.05 si
28.11-28.20 me
28.25-28.79 despiden,
29.23-29.30 se
29.43-29.62 puede
29.68-30.14 explicar
30.69-31.39 fácilmente.
32.29-32.45 dos,
32.61-32.77 como
32.81-32.91 es
32.95-33.07 una
33.13-33.49 consulta
33.59-34.03 contigo
34.21-34.31 que
34.43-34.85 trae
35.07-35.47 cuánto
35.59-35.97 dura
35.99-36.01 y (?)
37.19-37.39 tres,
37.55-37.63 la
37.67-37.77 que
37.85-37.99 más
38.03-38.57 confianza
38.59-38.63 va (?)
39.07-39.19 tu
39.27-39.65 cara
39.91-40.19 porque
40.25-40.65 haces
40.73-41.05 esto
42.21-42.27 y
42.31-42.41 lo
42.45-42.55 que
42.63-42.87 nunca
42.93-43.29 debes
43.35-43.69 hacer
43.93-44.05 es
44.43-44.57 dar
44.61-45.19 información
45.25-45.31 de
45.41-45.55 tus
45.63-45.99 clientes
46.05-46.25 porque
46.27-46.35 es (?)
46.39-46.89 información
46.95-47.35 privada
47.99-48.21 hablar
48.27-48.35 más
48.39-48.47 de
48.57-49.19 colegas
50.99-51.03 y
51.13-51.35 sobre
51.41-51.62 todo (?)
51.72-52.13 prometer
52.17-52.63 resultados
52.66-52.72 que (?)
52.73-52.77 no (?)
52.80-53.23 son
53.34-53.98 seguras
55.32-55.42 y
55.50-55.72 ante
55.78-55.86 la
55.94-56.14 duda (?)
56.20-56.28 lo
56.30-56.38 que (?)
56.50-56.76 marque
56.82-56.86 es (?)
56.94-57.08 tu
57.44-57.92 colegio
57.94-57.96 y (?)
58.16-58.30 tu
58.34-58.68 código
60.21-60.51 Entonces,
60.59-61.09 publicar
61.19-61.27 no
61.33-61.39 te
61.53-61.77 quita
61.85-62.35 seriedad.
65.91-65.97 Lo
66.01-66.09 que
66.15-66.35 quita
66.43-66.81 seriedad
66.83-66.87 es (?)
67.03-67.80 prometer
68.66-68.74 y
68.82-69.40 informarte,
69.48-69.90 convierte
69.94-70.02 en
70.06-70.68 referencia.

# 3. Imágenes que EXISTEN (no inventes rutas; si no hay imagen, usa emoji)
- Del alumno (en la carpeta): ninguna
- Biblioteca de recortes (objetos sobre transparente, sirven para mg_esquinas o tarjetas): ../_flow/emoji/mujeres3.cut.png, ../_flow/nuevas/aceite.cut.png, ../_flow/nuevas/aceitunas.cut.png, ../_flow/nuevas/agua.cut.png, ../_flow/nuevas/aguacate.cut.png, ../_flow/nuevas/arroz.cut.png, ../_flow/nuevas/brocoli.cut.png, ../_flow/nuevas/grupo-blanco.cut.png, ../_flow/nuevas/grupo-morado.cut.png, ../_flow/nuevas/grupo-naranja.cut.png, ../_flow/nuevas/grupo-rojo.cut.png, ../_flow/nuevas/grupo-verde.cut.png, ../_flow/nuevas/huevos.cut.png, ../_flow/nuevas/manzana.cut.png, ../_flow/nuevas/pizza.cut.png, ../_flow/nuevas/plato-dieta.cut.png, ../_flow/nuevas/plato-rico.cut.png, ../_flow/nuevas/pollo.cut.png, ../_flow/nuevas/queso-blanco.cut.png, ../_flow/nuevas/salchichas.cut.png, ../_flow/nuevas/tarta.cut.png, ../_flow/nuevas/vacuno.cut.png, ../_flow/nuevas/vino.cut.png, ../_flow/v3/balanza.cut.png, ../_flow/v3/kettlebell.cut.png, ../_flow/v3/mancuerna.cut.png
No puedes generar imágenes nuevas (Google Flow no está disponible sin pantalla). Si una idea pide una imagen que no existe, usa emoji o otro recurso y anótalo en «faltan_imagenes».

# 4. Música disponible (nombre exacto del archivo para "musica")
90mh-but-it-s-a-chill-lofi-type-beat.mp3, after-hours-instrumental-slowed-reverb.mp3, alexander-rybak-fairytale-slowed-sub-espanol.mp3, all-time-low-jon-bellion-version-sad-lyring.mp3, aloe-blacc-i-need-a-dollar-instrumental.mp3, anbr-quantum.mp3, ardie-son-infinite-circles-no-backing-vocals.mp3, bakar-hell-n-back-instrumental.mp3, billy-idol-eyes-without-a-face-instrumental-1983.mp3, bloody-mary-remix.mp3, call-me-slowed-1.mp3, caravan.mp3, cochise-tell-em-instrumental-remix-slowed-reverb.mp3, connor-price-haviah-mighty-koren-trendsetter-instr.mp3, d-savage-private-jet-instrumental-no-synth.mp3, dana-and-alden-dragonfly-slowed-reverb-to-perfecti.mp3, danny-shields-tethered-to-the-sky.mp3, divkid-parisian-funk.mp3, drake-another-late-night-ft-lil-yachty.mp3, drake-first-person-shooter-instrumental-feat-j-col.mp3, drake-heart-on-my-sleeve-ft-the-weeknd-official-in.mp3, dvrst-close-eyes-slowed-reverb.mp3, dvrst-dream-space.mp3, dxrk-rave-official-audio.mp3, easy.mp3, echo-sax-end-by-caleb-arredondo.mp3, echo-sax-end.mp3, else-paris.mp3, empire-of-the-sun-walking-on-a-dream-instrumental.mp3, end-song-project-x-soundtrack.mp3, enemy-imagine-dragons-x-j-i-d-edit-audio.mp3, epic-and-dramatic-trailer-music.mp3, essence.mp3, fdream-thelema.mp3, frank-ocean-lost-instrumental.mp3, frank-saint-slowed.mp3, future-last-breath-creed-motivation-2.mp3, g3oxem-gigachad-theme-phonk-house-version.mp3, golden-hour-piano-version.mp3, hal-walker-low-key-gliding-k08beatz-remix.mp3, hand-covers-bruise-hd-from-the-soundtrack-to-the-s.mp3, hans-zimmer-cornfield-chase.mp3, hensonn-sahara.mp3, home-resonance-432-hz-slowed-reverb.mp3, i-was-only-temporary-slowed-reverb.mp3, i-was-only-temporary.mp3, ice-spice-in-ha-mood-instrumental.mp3, if-it-s-real-then-i-ll-stay.mp3, in-this-shirt-the-irrepressibles-tiktok-version.mp3, interstellar-main-theme-hans-zimmer-epic-instrumen.mp3, j-i-d-surround-sound-feat-21-savage-baby-tate.mp3, joel-sunny-luminary-original-song-official-audio.mp3, kanye-west-runaway-instrumental.mp3, ken-car-on-yale-instrumental.mp3, ken-carson-swag-overload-closest-instrumental-prod.mp3, kendrick-lamar-not-like-us-instrumental-drake-diss.mp3, life-in-rio-brazilian-phonk.mp3, lifes-journey-begins.mp3, like-that-metro-boomin-future.mp3, lil-uzi-vert-20-min-instrumental.mp3, lost-forever.mp3, low-mileage-hold-you-ncs-release.mp3, luminary-joel-sunny-tiktok-version.mp3, luna-bala-slowed.mp3, lyrics-another-love-tiktok-version.mp3, m-i-a-paper-planes-instrumental.mp3, metamorphosis.mp3, metro-boomin-space-cadet-instrumental.mp3, metro-boomin-too-many-nights-instrumental-128-ytsh.mp3, metro-boomin-walk-em-down-don-t-kill-civilians-ins.mp3, mf-doom-rapp-snitch-knishes-instrumental.mp3, mo-beats-righteous-pepe-lore-song.mp3, montagem-ladrao-ultra-slowed.mp3, mr-carmack-money-is-for-rent-not-for-the-soul.mp3, mr-kitty-after-dark.mp3, musica-de-violin-epica-musica-sin-copyright-2.mp3, musica-lofi-sin-copyright-25.mp3, neheart-x-reidenshi-snowfall.mp3, nessas-cadela-slowed.mp3, oppenheimer-can-you-hear-the-music.mp3, phoenix-1901-instrumental-hq.mp3, plage-coquillage-kiss-song-best-part-only.mp3, plage-coquillage-kiss-song-instrumental-hope-core-.mp3, ragnbone-man-human-official-video.mp3, rain-ryuichi-sakamoto-studio-version.mp3, red-silhouette-challenge-put-your-head-on-my-shoul.mp3, reprise-class-act-anbr-adrian-berenguer.mp3, sahara.mp3, seekae-test-recognise-flume-re-work.mp3, set-fire-to-the-rain-sped-up-tiktok-version.mp3, snowfall.mp3, steve-lacy-dark-red-instrumental.mp3, stories-1.mp3, suspense-horror-piano-and-music-box.mp3, sweetly-jvonpgw34ti-1.mp3, synthwave-goose-blade-runner-2049.mp3, tension-cinematic-nocopyright-background-music-the.mp3, thank-you-instrumental-tyler-the-creator-1.mp3, the-cinematic-orchestra-to-build-a-home-there-is-a.mp3, the-game-hate-it-or-love-it-instrumental.mp3, the-lost-soul-down-slowed-reverb.mp3, the-most-beautiful-outro-dragonfly-by-dana-and-ald.mp3, the-racer.mp3, the-weeknd-after-hours-audio-320.mp3, tings-baby-smoove-instrumental-reprod-bryce.mp3, tom-odell-another-love-official-instrumental-video.mp3, tom-odell-another-love-slowed-down-1.mp3, tommy-richman-million-dollar-baby-instrumental.mp3, tv-girl-lovers-rock-instrumental.mp3, vampire-heart.mp3, villiam-lane-particles-slowed.mp3, vj-narvent-memory-reboot.mp3, weedmane-x-suicideyear-suicide-year.mp3, wilee-night-drive-b9vh-jz1744-140.mp3, will-van-de-crommert-concerto-grosso.mp3, yann-tiersen-comptine-d-un-autre-ete-amelie.mp3, yeat-bigger-than-everything-instrumental-prod-bnyx.mp3, yeat-money-so-big-instrumental.mp3, yehezkel-raz-as-long-as-in-the-heart.mp3, young-folks-instrumentals.mp3

# 5. Formato del spec.json (manual del sistema de lotes)
## spec.json (lo esencial)
- `tramos` (s del bruto), `palabras`, `hdr` (iPhone HLG → tonemap), `audio: "ninguno"` (vídeos sin voz), `ganancia_db`.
- `marca`: bueno/malo/clave_font (sequel|montserrat|playfair|poppins), `usuario` (@ del panel: tabla `t10x.clientes.instagram`), rol.
- `frases`: literales de lo que DICE (nunca parafrasear: se desalinea). `*clave*` color bueno, `*!clave*` malo, `*~clave*` crema. Lo que va tras la clave se une a la línea de la clave. `?texto` = pregunta de otra persona (caja blanca). `@t|` ancla la frase a un tiempo del montaje (obligatorio tras cada pregunta y en saltos de toma). `frases_desde` para empezar tarde. `sin_subs` para tramos donde el gráfico ya es el texto.
- `elementos`: `titulo` (gancho), `tarjeta` (emoji + texto, `marca` si/no, `blanca`), `pildoras` (✓/✕ o `emoji`), `columnas` (alimento flota arriba al nombrarlo y vuela a su columna con `t_col`, rodeando la cara), `texto` (vídeos sin voz), `pill`, `cta` (@ + botón que cambia en `t_clic`).
- `zooms` [t0,t1,z], `transiciones` [t] (zoom + desenfoque), `cara_y`, `sub_y`, `degradado_*`, `sombra*` (fondo claro: subir), `musica`, `musica_desde`, `ganancias` por tipo de efecto.

## Lecciones del lote 17-11 (propuestas, no reglas)
- Fondo claro + color de marca pastel (coral de María) no se lee: degradado 235 desde 0,52 y sombra 255.
- Clics de píldoras quedan inaudibles bajo la voz: +8 dB; whoosh −4; `--sfx-trim-db −4` con voz.
- Pops repetidos bajan la variedad: rotar entre 9 grabaciones (`sonido.py` lo hace solo).
- Elementos que viajan no cruzan la cara (curva por el lado).
- zsh: no meter órdenes en variables ni hacer `set -- $par`; usar los scripts.
- Pedido del alumno que exige fotos de internet (productos de Mercadona): preguntar antes de descargar; no sustituir en silencio.
- Fotos de Mercadona (permiso de Luis 17-11): navegador integrado en `tienda.mercadona.es/search-results?query=…` (rechazar cookies), leer `.product-cell img` y bajar `prod-mercadona.imgix.net/images/<id>?fit=crop&h=600&w=600` a `_fotos-mercadona/`. En el spec: `"img"` en items de `columnas` y en `tarjeta`. Personas reales de internet: no.
- Zoom largo = reencuadre (ejercicios pequeños en plano): no lleva golpe (el generador solo pone golpe en zooms < 1,5 s).
- Transcripción con frases repetidas en bucle o voz < −40 dB: repetir con `--modelo large-v3` (y `--ganancia`).
- Un alumno que se contradice (palomitas «engordar porque son poco calóricas»): cortar la frase o preguntar, y decirlo en la auditoría.
- Fotos de Mercadona sin navegador: NO es posible (su buscador va tras protección antibots). Seguir con el navegador integrado.

## v2 (17/18-11, tras la auditoría de Luis) — herramientas y elementos nuevos
Scripts nuevos en la carpeta del lote (`PLANES/lote-1711/`), todos sin tokens:
- `cortes.py [carpeta…] [--arreglar]` → avisa de tramos que empiezan o terminan DENTRO de una palabra (Luis lo cazó 3 veces). Correr SIEMPRE antes de renderizar.
- `margenes.py [carpeta…]` → cajas de cada elemento y de los subtítulos contra la zona segura de Reels (y 240–1580, x < 975). Correr SIEMPRE.
- `muestra.py <carpeta> t1 t2 …` → pinta solo esos instantes (s del bruto) en una tira: probar antes de animar el vídeo entero.
- `render_v2.sh <carpeta>` → anim + hoja + sonido seguidos (para lanzar en segundo plano y en cola).
- `preparar_broll.py img…` (entorno ecc-taste) → capas para parallax: `.fg.png` (sujeto, Vision) y `.bg.png` (fondo con hueco rellenado).
- `recorte_croma.py img…` (ecc-taste) → recorte de objetos de Flow sobre croma: Vision + clave verde solo en el borde → `.cut.png`.
- `v1_a_bruto.py` → pasa un spec v1 (tiempos de montaje) a tiempos del bruto para rehacerlo.
Elementos nuevos del spec: `broll` (imagen animada tipo AE: parallax 2.5D, empuje, grano, viñeta, `tinte` = degradado del color de marca, `texto_grande`, `etiquetas` = píldoras UI; `modo: ventana`), `post_ig` (imagen que se aleja hasta ser una publicación de Instagram), `mensaje` (chat con «escribiendo…»), `calendario` (`claro`, `por_dia`, `especial` con `emoji2`, `orbita`), `pildoras` con `ui: true` (mismo ancho, texto centrado) y `mover: [t, y]`, `tarjeta` con `suelta` + `desenfoca` + `grid` + `claro` + `orbita` (motion graphic centrado), `detras: true` (la persona recortada fotograma a fotograma queda delante: paso `sujeto`), CTA con `marca.foto`.
Ajustes: `subs_tam` [relleno, clave] y `subs_ancho` (referencias: [44, 84] y 840, sub_y a la altura del pecho), `gancho: {zoom_out, sonido}`, `pregunta_xy`, `version` (nombre de salida), `musicas` (varias con cruce), `capas_sonido` (archivos concretos con t/dur/db/fades = J y L).
Imágenes: Google Flow en el navegador integrado (Nano Banana = 0 créditos). Para recortar: «pure green screen background, flat solid chroma green #00FF00, evenly lit, no gradient, no shadows». En el agente de Flow, Intro NO envía: pulsar el botón. Bajar a 768×1376 desde la URL firmada `flow-content.google/image/…` del visor (curl sin cookies).
Fallos arreglados en el generador (estaban en v1): tiempos ≥ 99 s no se pasaban al montaje (ahora solo 99 exacto = «hasta el final»); `sin_subs` no ocultaba subtítulos que empezaban dentro del rango; frase anclada sin palabras transcritas duraba 0 s.
Recetas aprendidas: ver `0 CLAUDE EDITOR/4 ENTRENAMIENTO/PROPUESTAS DE REGLAS.md` § 2026-11-18 (PENDIENTES de Luis).

## v3 (18-11 tarde, segunda auditoría de Luis)
- Paso nuevo `caras` (lo corre `render_v2.sh` al final): cara con Vision cada 0,25 s vs fotograma animado; avisa si algo la tapa. **0 avisos o no se entrega.**
- `render_v2.sh` ahora hace base → sujeto (si hay «detras») → anim → hoja → sonido → caras.
- Elementos nuevos: `rotulo` (piezas con x/y/align/fuente marca|playfair|mano|sf_med, caja, tiempos), `dm` (burbujas de Instagram, «escribiendo…»), `foco` (recuadro + resto en B/N), `cartel` (pantalla completa con textura y subrayado), `flecha` (a mano, texto manuscrito con *palabra* en rojo), `texto_fondo` en `broll` (letras detrás del sujeto), `detras: true` vale para cualquier elemento.
- Motion graphic (`tarjeta` `suelta`+`claro`): `circulo` (con glow), `texto_arriba`/`texto_abajo` (dos niveles), `gira` (órbitas en elipse con profundidad), `mg_deco`: `objetos` (2 esquinas, `mg_esquinas` enormes en B/N desenfocados + textura de tela, sin círculo) | `formas` (anillos casi blancos) | `circulos`.
- Subtítulos: palabras entran una a una (`subs_palabra`), claves con sombra fuerte + glow, `*^clave*` = clave en caja; pacing: no reaparecen tras un b-roll.
- Flow: la imagen grande ya no se baja con curl (necesita sesión): se descarga desde la página (`=s2000`, una cada 5 s; si van seguidas se pierden) a Descargas y se mueve al lote.
- **Audio (18-11):** `earshot critique <mp4> --profile ~/Videos-Remotion/herramientas/earshot/perfiles/favoritas-luis.json` (CLI: `~/Videos-Remotion/herramientas/earshot/.venv/bin/python -m earshot …`). Spec: `stopdowns` [t], `musicas[].filtro` (ffmpeg), `musicas[].db`, `ticks_auto: false` si sale «busy». La música se repite sola si es más corta que el vídeo.
- **Subtítulos (Miro texto especial):** `subs_fuente: sf_med`; `*&clave*` serif, `*$clave*` script (Aston Script).

## v4 (01/02-12, lote 01-12 con el motor de estilo `~/Videos-Remotion/alumnos/motor/`)
- Cola sin tokens del lote: `PLANES/lote-0112/cola.py` (motor_estilo.py por vídeo, salta los hechos; log `cola.log`). Si el motor inventa un elemento que no existe (KeyError/TypeError en el render), arreglar el spec a mano y `./render_v2.sh <job>` + `verificar.py <motor> <job>`: no repetir la IA.
- Elementos nuevos en `reel_alumno.py` del motor: `flash` (pantalla de color en modo trama + brillo + turbulencia; `col`, `dur`, `fuerza`, `turb`, `brillo`; acompañar con campana en `capas_sonido`) · `foco` con `forma: "circulo"`, `bn: false`, `grosor` · spec `realce_voz: true` (presencia, cuerpo, de-esser, compresión; equivalente ffmpeg, no el preset de Premiere).
- Emojis con tono de piel o ZWJ (👩🏽, 👱‍♀️) salen como caja (Pillow sin raqm). Pintarlos a PNG con `osascript -l JavaScript ~/Videos-Remotion/alumnos/motor/emoji_png.js "<emojis>" _flow/emoji/<n>.cut.png` (AppKit) y usar `img`. Swift no compila en este Mac.
- `verificar.py`: la duración esperada redondea cada tramo al fotograma siguiente (antes daba FALLA falsa con ≥ 10 tramos).
- Cortes: Whisper NO transcribe repeticiones, trabas ni arranques en falso. Revisar huecos > 0,5 s dentro de un tramo con la envolvente (astats) y transcribir el trozo aislado (large-v3); se encontraron 3 en un lote.
- Los textos en `dm` no pintan emojis: ponerlos en `emoji` (avatar).
- Auditoría: `auditoria.py` copiado a cada lote admite vídeos sin MP4 (ranking de Pedro).


### ejemplo 1 (otro vídeo; sus rutas de imágenes NO existen aquí)
```json
{
 "alumno": "Álvaro Cabrera",
 "video_id": "mwjouppp1f7pmdon",
 "titulo_salida": "Álvaro - si te sientes hinchada",
 "bruto": "bruto.mp4",
 "palabras": "prep/palabras.json",
 "hdr": true,
 "tramos": [
  [
   0.0,
   32.95
  ],
  [
   33.25,
   38.62
  ],
  [
   42.0,
   53.45
  ]
 ],
 "marca": {
  "nombre": "Álvaro Cabrera",
  "inicial": "Á",
  "usuario": "@alvarocabrerafitness",
  "rol": "Hábitos sin dietas raras",
  "bueno": "#A259FF",
  "malo": "#FF5F57",
  "clave_font": "sequel",
  "foto": "../_perfiles/alvarocabrerafitness.jpg"
 },
 "cara_y": 0.3,
 "sub_y": 1150,
 "zooms": [
  [
   22.11,
   22.7,
   1.12
  ],
  [
   51.02,
   51.6,
   1.08
  ]
 ],
 "transiciones": [
  13.38,
  42.0
 ],
 "elementos": [
  {
   "tipo": "broll",
   "img": "../_flow/mujer-gym.png",
   "t0": 7.18,
   "t1": 13.3,
   "tinte": "#A259FF",
   "texto_grande": {
    "t": 7.72,
    "texto": "en 21 días",
    "arriba": "Clienta · 27 años",
    "y": 1180,
    "tam": 96
   },
   "etiquetas": [
    {
     "t": 8.74,
     "texto": "−4 kg de grasa y retención de líquidos",
     "marca": "si"
    },
    {
     "t": 12.68,
     "texto": "Sin pastillas raras",
     "marca": "si"
    }
   ],
   "y_etiquetas": 1310,
   "tam_etiquetas": 38
  },
  {
   "tipo": "tarjeta",
   "t0": 15.4,
   "t1": 18.8,
   "x": 290,
   "y": 560,
   "lado": 380,
   "texto": "Bollería",
   "detras": true,
   "emoji": "🍩"
  },
  {
   "tipo": "tarjeta",
   "t0": 16.3,
   "t1": 18.8,
   "x": 800,
   "y": 600,
   "lado": 340,
   "texto": "Snacks",
   "detras": true,
   "emoji": "🍟"
  },
  {
   "tipo": "tarjeta",
   "t0": 19.77,
   "t1": 22.75,
   "x": 790,
   "y": 560,
   "lado": 380,
   "texto": "Agua",
   "marca": "no",
   "t_marca": 22.11,
   "detras": true,
   "emoji": "💧"
  },
  {
   "tipo": "broll",
   "img": "../_flow/mujer-come-sano.png",
   "t0": 27.13,
   "t1": 29.93,
   "tinte": "#A259FF",
   "sentido": -1
  },
  {
   "tipo": "broll",
   "img": "../_flow/mujer-espejo.png",
   "t0": 29.95,
   "t1": 32.93,
   "tinte": "#A259FF",
   "etiquetas": [
    {
     "t": 30.41,
     "texto": "Verse mucho mejor",
     "marca": "si"
    },
    {
     "t": 31.75,
     "texto": "Más confianza",
     "marca": "si"
    }
   ],
   "y_etiquetas": 1330
  },
  {
   "tipo": "pildoras",
   "ui": true,
   "t1": 27.13,
   "y": 640,
   "items": [
    {
     "t": 24.59,
     "texto": "Ultraprocesados",
     "marca": "no"
    },
    {
     "t": 24.75,
     "texto": "Poca agua",
     "marca": "no"
    },
    {
     "t": 24.91,
     "texto": "Saltarse comidas",
     "marca": "no"
    }
   ],
   "tam": 46,
   "detras": true
  },
  {
   "tipo": "broll",
   "img": "../_flow/medico-hinchada.png",
   "t0": 33.4,
   "t1": 38.6,
   "tinte": "#A259FF",
   "texto_grande": {
    "t": 35.13,
    "texto": "Ve a tu médico",
    "y": 1250,
    "tam": 96
   },
   "etiquetas": [
    {
     "t": 35.81,
     "texto": "Siempre por delante",
     "marca": "si"
    },
    {
     "t": 36.9,
     "texto": "Puedes tener otros problemas digestivos",
     "emoji": "⚠️"
    }
   ],
   "y_etiquetas": 1380
  },
  {
   "tipo": "titulo",
   "t0": 0.1,
   "t1": 3.4,
   "y": 250,
   "linea1": "Antes de tomarte nada…",
   "linea2": "REVISA ESTO",
   "col": "bueno"
  },
  {
   "tipo": "tarjeta",
   "t0": 1.0,
   "t1": 3.3,
   "x": 820,
   "y": 640,
   "lado": 230,
   "emoji": "💊",
   "texto": "Todavía no",
   "marca": "no",
   "t_marca": 1.44
  },
  {
   "tipo": "dm",
   "t0": 3.6,
   "t1": 7.15,
   "y": 1480,
   "emoji": "👩",
   "items": [
    {
     "t": 4.2,
     "texto": "Oye…"
    },
    {
     "t": 5.3,
     "texto": "siempre me siento hinchada"
    },
    {
     "t": 6.5,
     "texto": "¿me puedes ayudar?"
    }
   ],
   "escribiendo": 0.45
  },
  {
   "tipo": "pildoras",
   "ui": true,
   "t1": 29.93,
   "y": 640,
   "mover": [
    27.13,
    1200
   ],
   "items": [
    {
     "t": 24.59,
     "texto": "Ultraprocesados",
     "marca": "no"
    },
    {
     "t": 24.75,
     "texto": "Poca agua",
     "marca": "no"
    },
    {
     "t": 24.91,
     "texto": "Saltarse comidas",
     "marca": "no"
    }
   ],
   "tam": 46,
   "t0": 27.13
  },
  {
   "tipo": "tarjeta",
   "t0": 43.42,
   "t1": 46.98,
   "x": 330,
   "y": 400,
   "lado": 260,
   "emoji": "💊",
   "texto": "Bote",
   "marca": "no",
   "t_marca": 43.58
  },
  {
   "tipo": "tarjeta",
   "t0": 45.16,
   "t1": 46.98,
   "x": 750,
   "y": 400,
   "lado": 260,
   "emoji": "🥗",
   "texto": "Hábitos",
   "marca": "si",
   "blanca": true
  },
  {
   "tipo": "cta",
   "t0": 48.98,
   "t_clic": 49.98,
   "y": 250,
   "boton": "Mensaje",
   "boton_hecho": "Enviado ✓"
  }
 ],
 "frases": [
  "Si te sientes *!hinchada,*",
  "no te tomes *nada todavía.*",
  "Primero, revisa *tus hábitos.*",
  "Una clienta mía de *27 años*",
  "me escribió porque siempre",
  "se sentía *!hinchada.*",
  "En sus primeros *21 días*",
  "bajó *4 kilos,*",
  "entre grasa y *retención de líquidos,*",
  "y dejó de tener el abdomen *hinchado,*",
  "sin *pastillas raras.*",
  "¿Y qué es lo que *miré con ella?*",
  "Primero, los *!ultraprocesados*",
  "y lo que picaba durante el día",
  "sin *darse cuenta.*",
  "Segundo, ¿cuánta *agua*",
  "bebía *de verdad*",
  "a lo largo del día?",
  "Spoiler: *!muy poca.*",
  "Y tercero, ¿qué es lo que *más cambió?*",
  "Dejó de *!saltarse comidas*",
  "para luego llegar a la cena",
  "con un *!hambre tremenda.*",
  "Y con estas *tres cosas*",
  "y mejorar sus *hábitos de alimentación,*",
  "empezó a verse *mucho mejor*",
  "y recuperar su *confianza.*",
  "Eso sí, si la *!hinchazón*",
  "no se va o te molesta *mucho,*",
  "ve a *tu médico,*",
  "esto *siempre por delante,*",
  "porque puedes tener otros *problemas digestivos.*",
  "Muchas veces la hinchazón",
  "no sale con un *!bote de suplementos,*",
  "sale cambiando *pequeños hábitos*",
  "que puedes mantener en tu *día a día.*",
  "Si te sientes así",
  "y no sabes por dónde *empezar,*",
  "*escríbeme por mensaje*",
  "y te mando *mi guía*",
  "para cambiar hábitos *&poco a poco*",
  "de manera *$sostenible.*"
 ],
 "eventos_extra": [
  {
   "t": 0.02,
   "type": "sub_drop"
  },
  {
   "t": 6.15,
   "type": "riser",
   "len": 1.0
  },
  {
   "t": 26.35,
   "type": "riser",
   "len": 0.8
  },
  {
   "t": 29.95,
   "type": "magic"
  },
  {
   "t": 32.6,
   "type": "riser",
   "len": 0.7
  }
 ],
 "version": "v3",
 "tiempos": "bruto",
 "sin_subs": [
  [
   7.18,
   13.3
  ],
  [
   27.13,
   32.95
  ],
  [
   33.4,
   38.62
  ],
  [
   3.6,
   7.15
  ]
 ],
 "musicas": [
  {
   "archivo": "~/EDICION/editing luiyi pack/Música/musica clasica suspensa.mp3",
   "desde": 63,
   "t0": 0,
   "cruce": 1.0
  },
  {
   "archivo": "~/EDICION/editing luiyi pack/Música/Música de fondo (pack)/Golden Hour_ Piano Version.mp3",
   "desde": 0,
   "t0": 13.38
  }
 ],
 "subs_tam": [
  44,
  84
 ],
 "subs_ancho": 840,
 "subs_fuente": "sf_med",
 "stopdowns": [
  7.18
 ],
 "subs_broll": true,
 "subs_arriba_y": 330
}
```

### ejemplo 2 (otro vídeo; sus rutas de imágenes NO existen aquí)
```json
{
 "alumno": "Carlos López Segura",
 "video_id": "mwl5jrup90lrue1o",
 "titulo_salida": "Carlos - 3 errores por los que no bajas la barriga",
 "bruto": "bruto.mov",
 "palabras": "prep/palabras.json",
 "tiempos": "bruto",
 "tramos": [
  [
   1.15,
   5.6
  ],
  [
   7.7,
   11.6
  ],
  [
   12.0,
   14.7
  ],
  [
   16.7,
   19.5
  ],
  [
   19.75,
   27.1
  ],
  [
   30.05,
   32.45
  ],
  [
   35.35,
   38.5
  ],
  [
   39.55,
   42.8
  ],
  [
   43.45,
   55.05
  ],
  [
   55.1,
   62.0
  ],
  [
   62.95,
   71.4
  ]
 ],
 "marca": {
  "nombre": "Carlos López",
  "inicial": "C",
  "usuario": "@carloslopseg",
  "rol": "Entrenador · nutrición sin excusas",
  "bueno": "#FFC233",
  "malo": "#FF453A",
  "clave_font": "montserrat",
  "foto": "../_perfiles/carloslopseg.jpg"
 },
 "cara_y": 0.3,
 "sub_y": 1150,
 "zooms": [
  [
   1.15,
   5.6,
   1.08
  ],
  [
   16.8,
   19.4,
   1.12
  ],
  [
   30.17,
   32.4,
   1.12
  ],
  [
   43.56,
   45.42,
   1.12
  ],
  [
   55.21,
   61.9,
   1.06
  ]
 ],
 "transiciones": [
  7.7,
  16.7,
  30.05,
  43.45,
  62.95
 ],
 "frases": [
  "@1.29|¿Comes bien",
  "y *!no bajas la barriga?*",
  "No es tu genética,",
  "son *estos tres errores.*",
  "@7.84|Un cliente mío de 34 años",
  "me decía lo mismo:",
  "«Carlos, *yo como bien»*.",
  "@12.14|Los quitamos",
  "y bajó *20 kilos en 3 meses.*",
  "@16.80|*Error número 1:*",
  "comer sano",
  "*!no es comer poco.*",
  "@19.85|El aceite a chorro,",
  "@21.11|puñado de frutos secos,",
  "@22.61|el plato de arroz integral hasta arriba,",
  "sí, todo muy sano",
  "y *!todo suma.*",
  "@30.17|*Error número 2:*",
  "te quedas *!corto de proteína.*",
  "@35.45|Comes,",
  "a la hora tienes hambre otra vez",
  "y *!acabas picando.*",
  "@39.68|Y encima, si quieres",
  "*mantener músculo* mientras bajas,",
  "la necesitas.",
  "@43.56|*El tercero,*",
  "el que más gente frena.",
  "@45.44|El viernes, *!cena.*",
  "@47.57|El sábado, *!cañas.*",
  "@49.03|El domingo, «total,",
  "@50.81|ya el lunes comienzo».",
  "@52.35|Y lo que habías conseguido",
  "en toda una semana",
  "*!se va en dos días.*",
  "@55.21|La barriga *!no baja* por comer limpio,",
  "la barriga baja",
  "cuando *comes menos* de lo que necesitas",
  "*los siete días* de la semana,",
  "no los cuatro.",
  "@63.05|Y si quieres saber",
  "cuáles son *tus tres errores,*",
  "escríbeme *CAMBIO* por mensaje",
  "y me cuentas tu peso,",
  "cómo entrenas y qué comes.",
  "Y te lo digo *$gratis.*"
 ],
 "elementos": [
  {
   "tipo": "tarjeta",
   "suelta": true,
   "desenfoca": true,
   "grid": true,
   "claro": true,
   "t0": 3.99,
   "t1": 5.55,
   "x": 540,
   "y": 760,
   "lado": 380,
   "emoji": "⚠️",
   "texto": "3 errores que frenan tu barriga",
   "tam": 58,
   "orbita": [
    {
     "img": "../_flow/nuevas/aceite.cut.png",
     "x": 220,
     "y": 1260,
     "lado": 210,
     "t": 4.35
    },
    {
     "img": "../_flow/nuevas/pollo.cut.png",
     "x": 540,
     "y": 1300,
     "lado": 210,
     "t": 4.6
    },
    {
     "img": "../_flow/nuevas/pizza.cut.png",
     "x": 860,
     "y": 1260,
     "lado": 210,
     "t": 4.85
    }
   ]
  },
  {
   "tipo": "pill",
   "t0": 12.98,
   "t1": 14.6,
   "y": 950,
   "emoji": "📉",
   "texto": "−20 kg en 3 meses",
   "col": "bueno"
  },
  {
   "tipo": "titulo",
   "t0": 16.8,
   "t1": 19.45,
   "y": 250,
   "linea1": "Error 1",
   "linea2": "SANO ≠ POCO",
   "col": "malo"
  },
  {
   "tipo": "tarjeta",
   "t0": 19.97,
   "t1": 22.55,
   "x": 250,
   "y": 420,
   "lado": 260,
   "texto": "Aceite a chorro",
   "detras": true,
   "img": "../_flow/nuevas/aceite.cut.png"
  },
  {
   "tipo": "tarjeta",
   "t0": 21.11,
   "t1": 27.0,
   "x": 830,
   "y": 420,
   "lado": 260,
   "texto": "Frutos secos a puñados",
   "detras": true,
   "img": "../_fotos-mercadona/frutos-secos.jpg"
  },
  {
   "tipo": "tarjeta",
   "t0": 22.61,
   "t1": 27.0,
   "x": 250,
   "y": 420,
   "lado": 260,
   "texto": "Arroz hasta arriba",
   "detras": true,
   "img": "../_flow/nuevas/arroz.cut.png"
  },
  {
   "tipo": "pill",
   "t0": 26.37,
   "t1": 27.05,
   "y": 950,
   "emoji": "➕",
   "texto": "Todo suma",
   "col": "malo"
  },
  {
   "tipo": "titulo",
   "t0": 30.17,
   "t1": 32.4,
   "y": 250,
   "linea1": "Error 2",
   "linea2": "POCA PROTEÍNA",
   "col": "malo"
  },
  {
   "tipo": "tarjeta",
   "t0": 31.51,
   "t1": 38.45,
   "x": 830,
   "y": 420,
   "lado": 260,
   "texto": "Proteína",
   "detras": true,
   "img": "../_flow/nuevas/pollo.cut.png",
   "marca": "no",
   "t_marca": 31.6
  },
  {
   "tipo": "tarjeta",
   "t0": 37.66,
   "t1": 38.45,
   "x": 250,
   "y": 420,
   "lado": 260,
   "texto": "Acabas picando",
   "detras": true,
   "emoji": "🍪"
  },
  {
   "tipo": "tarjeta",
   "t0": 40.48,
   "t1": 42.75,
   "x": 830,
   "y": 420,
   "lado": 260,
   "texto": "Mantener músculo",
   "detras": true,
   "emoji": "💪",
   "marca": "si",
   "t_marca": 40.82
  },
  {
   "tipo": "titulo",
   "t0": 43.56,
   "t1": 45.4,
   "y": 250,
   "linea1": "Error 3",
   "linea2": "EL FINDE",
   "col": "malo"
  },
  {
   "tipo": "calendario",
   "desenfoca": true,
   "grid": true,
   "claro": true,
   "t0": 45.42,
   "t1": 55.0,
   "y": 760,
   "ancho": 860,
   "dias": 7,
   "emoji": "🥗",
   "titulo": "Tu semana",
   "t_llenar": [
    45.5,
    45.95
   ],
   "por_dia": {
    "5": {
     "img": "../_flow/nuevas/pizza.cut.png",
     "t": 46.12
    },
    "6": {
     "emoji": "🍺",
     "t": 47.69
    },
    "7": {
     "emoji": "🛋️",
     "t": 49.17
    }
   },
   "orbita": [
    {
     "emoji": "✅",
     "texto": "Lunes a jueves",
     "x": 300,
     "y": 1130,
     "lado": 210,
     "t": 45.6
    },
    {
     "emoji": "❌",
     "texto": "Se va en 2 días",
     "x": 780,
     "y": 1130,
     "lado": 210,
     "t": 54.05
    }
   ]
  },
  {
   "tipo": "cta",
   "t0": 63.1,
   "t_clic": 66.1,
   "y": 250,
   "boton": "Mensaje",
   "boton_hecho": "CAMBIO ✓"
  }
 ],
 "musica": "divkid-parisian-funk.mp3",
 "musica_desde": 0,
 "subs_tam": [
  44,
  84
 ],
 "subs_ancho": 840,
 "version": "v3",
 "sin_subs": [
  [
   3.99,
   5.6
  ],
  [
   45.42,
   55.05
  ]
 ],
 "eventos_extra": [
  {
   "t": 1.2,
   "type": "riser",
   "len": 1.5
  },
  {
   "t": 16.2,
   "type": "riser",
   "len": 0.6
  },
  {
   "t": 26.37,
   "type": "hit",
   "g": 0.8
  },
  {
   "t": 29.6,
   "type": "riser",
   "len": 0.6
  },
  {
   "t": 42.9,
   "type": "riser",
   "len": 0.6
  },
  {
   "t": 54.05,
   "type": "hit"
  }
 ],
 "gancho": {
  "zoom_out": true,
  "sonido": false
 },
 "mg_esquinas": [
  {
   "img": "../_flow/v3/mancuerna.cut.png",
   "pos": "si"
  },
  {
   "img": "../_flow/nuevas/plato-dieta.cut.png",
   "pos": "id"
  }
 ],
 "mg_deco": "objetos",
 "subs_fuente": "sf_med",
 "stopdowns": [
  45.42
 ]
}
```

# 6. Qué devuelves
Un único bloque ```json con:
{"direccion": {"formato": "...", "mensaje": "una frase", "emocion": "...", "gancho": "qué y por qué", "quitar": "...", "reforzar": "...", "respirar": "dónde"},
  "decisiones": [{"t": 3.3, "recurso": "tarjeta suelta con órbita", "funcion": "...", "regla": "id del estilo, p. ej. 18-11-M4"}],
  "faltan_imagenes": ["..."],
  "spec": { ... spec.json completo con "tiempos": "bruto", "bruto": "<archivo del bruto>", "palabras": "prep/palabras.json" ... } }
Comprueba antes de devolver: tramos que no corten palabras, nada en y < 240 ni y > 1580 ni x > 975 (salvo pantallas completas), nada sobre la cara, "frases" literales de lo que dice (sin parafrasear), subtítulos [44, 84] / 840.
