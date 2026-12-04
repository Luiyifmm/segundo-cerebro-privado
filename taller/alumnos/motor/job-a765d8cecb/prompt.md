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
- Alumno: José Fernández Casadevall · @josefitcasadevall
- Título: Trata sobre los componentes del preentreno. Explico que es un plus de motivación, pero no es la clave de la cadena para ganar músculo.
- Nota del alumno: Nota del alumno: Comparo el preentreno con ir bien vestido a entrenar. Que es un plus pero no la base principal de nuestro progreso. Mis colores de marca son el rojo negro y blanco. Lo digo para los subtítulos e imágenes que añadas
- Correcciones: —
- Guion: —
- Bruto: bruto.mov, 59.40 s, iPhone HLG (hdr: true), 1080x1920 en la salida.
- Marca propuesta del alumno (pendiente de revisar; la nota del alumno manda sobre ella): {}
- Foto de perfil para el CTA: no hay: CTA sin foto

Dónde está la persona (Vision, coordenadas de 1080x1920):
t=5.0 s: cara x 566–730, y 371–536; cabeza (con pelo) desde y≈298
t=14.8 s: cara x 373–585, y 439–651; cabeza (con pelo) desde y≈344
t=24.8 s: cara x 274–486, y 414–626; cabeza (con pelo) desde y≈318
t=34.6 s: cara x 312–532, y 415–636; cabeza (con pelo) desde y≈316
t=44.6 s: cara x 417–634, y 407–624; cabeza (con pelo) desde y≈310
t=54.4 s: cara x 376–595, y 443–662; cabeza (con pelo) desde y≈345
Legibilidad (control automático): ningún texto por debajo de 40 px; nada de emojis dentro de los textos (la letra no los tiene: salen como cuadrados; usa el campo "emoji"); una tarjeta normal (no «suelta») necesita lado ≥ 340; con «detras»: true, el texto no puede quedar detrás de la cabeza ni del cuerpo (ponlo por encima de la cabeza o a un lado).

Hojas de fotogramas del bruto (2 por segundo, tiempos en cada miniatura): MÍRALAS con Read antes de decidir: prep/hojas/hoja_01.jpg, prep/hojas/hoja_02.jpg, prep/hojas/hoja_03.jpg

Transcripción verificada (s del bruto; «(?)» = palabra poco fiable, revisar con la hoja):
0.09-0.19 Hoy
0.23-0.31 te
0.35-0.59 traigo
0.66-0.71 el
0.76-1.22 pre-entreno,
1.24-1.90 suplemento
2.10-2.18 que
2.22-2.30 no
2.38-2.88 necesitas.
2.90-3.08 ¿Y
3.14-3.24 por
3.28-3.40 qué
3.46-3.64 digo
3.72-3.90 esto?
4.12-4.30 Porque
4.32-4.38 al
4.40-4.60 final
4.66-4.74 es
4.78-4.84 un
4.88-5.26 suplemento
5.30-5.40 que
5.44-5.48 no
5.50-5.56 te
5.58-5.72 hace (?)
5.76-5.98 ganar
6.04-6.22 masa
6.26-6.62 muscular
6.80-6.90 por
6.94-7.04 sí
7.12-7.30 solo.
7.42-7.78 Entonces, (?)
7.88-7.98 ¿por
8.00-8.08 qué
8.12-8.20 yo
8.24-8.40 tomo
8.46-8.88 pre-entreno?
9.06-9.16 Por
9.21-9.24 el
9.29-9.51 simple
9.53-9.73 hecho
9.77-9.83 que
9.85-10.05 también
10.09-10.19 muy (?)
10.21-10.33 bien
10.41-10.63 vestido
10.65-10.67 a
10.75-11.05 gimnasio, (?)
11.33-11.47 para
11.71-11.87 venir
11.91-12.03 con
12.05-12.19 esa
12.21-12.59 motivación
12.61-12.63 y (?)
12.65-12.87 esas
12.89-13.13 ganas,
13.43-13.57 pues
13.61-13.73 esto
13.75-13.95 también
13.99-14.07 es
14.11-14.19 una
14.23-14.43 ayuda.
14.45-14.69 ¿Y
14.73-14.79 de
14.83-14.91 qué
14.95-15.01 se
15.09-15.45 compone?
15.61-15.75 Pues
15.79-15.85 el
15.87-16.07 primer
16.11-16.59 componente
16.61-16.63 y (?)
16.67-16.79 el
16.82-16.91 que
16.95-17.09 más
17.14-17.23 vas
17.25-17.30 a
17.34-17.52 notar
17.57-17.64 es
17.66-17.70 la
17.74-18.10 cafeína.
18.22-18.28 Te (?)
18.30-18.36 va
18.38-18.40 a
18.42-18.62 dar (?)
18.66-18.72 el
18.80-19.00 foco
19.06-19.50 mental...
19.92-19.96 y
20.00-20.20 también
20.22-20.34 esa
20.38-20.70 energía
20.78-20.88 para
20.94-21.28 entrenar.
21.34-21.54 Segundo
21.56-21.60 es
21.64-21.68 la
21.72-22.04 taurina,
22.06-22.14 que
22.18-22.36 también
22.38-22.54 está
22.58-22.90 relacionada
22.94-23.04 con
23.06-23.12 el
23.16-23.59 rendimiento,
23.70-23.80 pero
23.86-23.93 yo
23.95-24.00 no
24.02-24.09 lo
24.12-24.25 veo
24.29-24.39 tan
24.45-24.61 útil
24.63-24.75 como
24.81-24.85 la
24.89-25.29 cafeína.
25.39-25.45 En (?)
25.47-25.71 tercer
25.77-25.99 lugar,
26.47-26.67 tiene
26.75-27.23 citrulina
27.27-27.61 malato,
27.75-27.89 que
28.07-28.19 es
28.37-28.47 mi
28.53-28.97 favorito
28.99-29.01 y (?)
29.21-29.27 es
29.31-29.49 porque
29.51-29.59 nos
29.65-29.93 ayuda (?)
30.19-30.21 a
30.23-30.57 activar
30.61-30.67 el
30.71-30.89 flujo
30.95-31.37 sanguíneo,
31.39-31.41 a (?)
31.59-31.71 dar
31.75-31.87 esa
31.91-32.33 sensación
32.35-32.43 de
32.49-32.75 bombeo
32.77-32.85 al
32.89-33.29 entrenar.
33.69-33.75 Y
33.85-33.97 por
34.03-34.31 último,
34.33-34.67 está
34.73-34.77 la
34.81-35.37 betalanina,
35.41-35.47 que
35.49-35.57 es
35.59-35.73 como
35.79-35.85 el
35.89-36.03 más
36.07-36.37 querido,
36.40-36.53 porque
36.58-36.70 te (?)
36.72-36.76 da (?)
36.77-36.85 esa
36.91-37.27 sensación
37.34-37.40 de
37.45-37.76 picazón
37.78-37.88 que (?)
37.90-37.92 a (?)
37.94-38.08 mucha
38.12-38.28 gente
38.34-38.40 le
38.44-38.68 gusta,
38.70-38.84 pero
38.88-39.32 realmente
39.68-39.74 es
39.78-39.84 un
39.88-40.28 componente
40.36-40.46 más
40.52-40.90 enfocado
40.94-41.08 para
41.16-41.52 deportes
41.54-41.62 de
41.66-41.80 alto
41.88-42.32 rendimiento
42.34-42.36 y (?)
42.80-43.22 entrenos
43.34-43.52 más
43.62-43.92 largos.
44.20-44.62 Entonces,
45.06-45.24 tienes
45.26-45.34 que
45.40-45.58 tomar (?)
45.62-46.16 pre-entreno.
46.54-46.66 Pues
46.68-46.86 hazte
46.90-46.98 la
47.00-47.28 pregunta
47.30-47.34 de (?)
47.36-47.64 si
47.70-47.80 ir
47.86-48.00 bien
48.06-48.34 vestido
48.36-48.42 al (?)
48.48-48.98 gimnasio
49.00-49.02 a (?)
49.16-49.26 ti
49.28-49.36 te (?)
49.38-49.64 ayuda
49.70-49.72 o
49.76-49.84 no.
49.94-50.02 Es
50.06-50.16 una
50.18-50.40 ayuda
50.48-50.64 más,
51.14-51.30 pero
51.34-51.40 no
51.42-51.48 es
51.52-51.58 lo
51.62-51.74 más
51.78-52.12 esencial
52.16-52.24 de
52.26-52.32 la
52.38-52.66 cadena
52.78-52.90 para
52.92-53.04 ganar (?)
53.06-53.30 masa
53.34-53.78 muscular. (?)
54.06-54.10 Y (?)
54.14-54.22 si
54.24-54.46 quieres
54.48-54.54 que (?)
54.56-54.70 hable (?)
54.74-54.84 más
54.92-55.10 sobre
55.14-55.36 estos
55.46-55.72 temas,
55.80-56.38 suplementos,
56.42-56.51 qué
56.52-56.60 es
56.65-57.05 necesario
57.06-57.09 y
57.15-57.24 qué
57.30-57.38 no,
57.89-58.05 dale
58.07-58.09 a (?)
58.11-58.35 seguir.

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
