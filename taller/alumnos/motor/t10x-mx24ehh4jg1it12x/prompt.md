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
- Alumno: Pedro Marín · @marinfitcoach
- Título: Ranking del 1 al 10 de las mejores actividades físicas para perder peso.
- Nota del alumno: Añadir una escala vertical del 1 al 10 en un lateral del vídeo, con números blancos y círculos azul turquesa inicialmente vacíos. Cada vez que mencione una actividad, debe aparecer un icono representativo y, al decir su posición, desplazarse y reducir su tamaño hasta encajar en el círculo correspondiente. Los iconos deben permanecer ahí hasta completar el ranking. Añadir un efecto de sonido en cada colocación. Corregir las diferencias de encuadre entre las tomas, ya que en algunas aparezco más cerca y en otras más lejos. Introducir zooms dinámicos y transiciones naturales, sin que la escala tape mi cara. Añadir subtítulos dinámicos con palabras clave resaltadas y música de fondo que genere expectación, sin tapar mi voz. Eliminar silencios innecesarios y mantener un ritmo ágil. Dejar visible el ranking completo durante dos segundos al finalizar.
- Correcciones: —
- Guion: —
- Bruto: bruto.mov, 71.17 s, iPhone HLG (hdr: true), 1080x1920 en la salida.
- Marca propuesta del alumno (pendiente de revisar; la nota del alumno manda sobre ella): {}
- Foto de perfil para el CTA: no hay: CTA sin foto

Dónde está la persona (Vision, coordenadas de 1080x1920):
t=5.9 s: cara x 438–607, y 762–931; cabeza (con pelo) desde y≈686
t=17.8 s: cara x 405–571, y 1004–1170; cabeza (con pelo) desde y≈930
t=29.7 s: cara x 441–607, y 729–894; cabeza (con pelo) desde y≈654
t=41.5 s: cara x 537–709, y 816–989; cabeza (con pelo) desde y≈739
t=53.4 s: cara x 314–520, y 783–989; cabeza (con pelo) desde y≈690
t=65.2 s: cara x 399–567, y 857–1025; cabeza (con pelo) desde y≈781
Legibilidad (control automático): ningún texto por debajo de 40 px; nada de emojis dentro de los textos (la letra no los tiene: salen como cuadrados; usa el campo "emoji"); una tarjeta normal (no «suelta») necesita lado ≥ 340; con «detras»: true, el texto no puede quedar detrás de la cabeza ni del cuerpo (ponlo por encima de la cabeza o a un lado).

Hojas de fotogramas del bruto (2 por segundo, tiempos en cada miniatura): MÍRALAS con Read antes de decidir: prep/hojas/hoja_01.jpg, prep/hojas/hoja_02.jpg, prep/hojas/hoja_03.jpg

Transcripción verificada (s del bruto; «(?)» = palabra poco fiable, revisar con la hoja):
0.10-0.48 Salir (?)
0.50-0.52 a (?)
0.54-1.58 correr. (?)
1.60-1.76 Mala
1.80-2.02 opción
2.08-2.16 si
2.20-2.40 tienes
2.46-2.64 30 (?)
2.72-2.90 kilos
2.92-3.00 de
3.04-3.50 sobrepeso,
3.56-3.62 te (?)
3.68-3.80 vas
3.82-3.84 a (?)
3.94-4.20 joder
4.26-4.36 las
4.48-4.88 rodillas (?)
5.04-5.10 en
5.12-5.20 el
5.24-5.44 puesto
5.50-5.70 número
5.78-5.84 8. (?)
5.86-6.78 Hacer
6.86-7.28 abdominales (?)
7.30-7.42 para (?)
7.52-7.76 perder
7.82-7.88 la
7.94-8.32 barriga.
9.10-9.36 Puesto
9.42-9.92 número
9.94-9.98 7,
10.02-10.08 no
10.12-10.20 se
10.24-10.40 puede
10.46-10.70 perder
10.74-10.78 la
10.82-11.04 grasa
11.08-11.16 de
11.20-11.38 forma
11.44-11.94 localizada.
12.35-12.77 Caminar.
13.30-13.43 Una
13.48-13.56 muy
13.61-13.74 buena
13.79-13.98 opción
14.01-14.04 si (?)
14.15-14.29 eres
14.33-14.91 sedentario,
15.07-15.41 aparte
15.55-15.61 no
15.65-15.81 tiene
15.85-16.15 impacto
16.21-16.55 ninguno. (?)
16.85-17.07 Puesto
17.13-17.33 número
17.41-17.53 2. (?)
17.63-18.11 Pilates.
18.43-18.69 Ideal
18.71-18.85 para
18.91-19.31 trabajar
19.39-19.43 la
19.49-19.97 coordinación
20.01-20.05 y (?)
20.07-20.13 la (?)
20.17-20.59 estabilidad,
20.71-20.83 pero
20.97-21.05 no
21.09-21.17 es
21.21-21.29 lo (?)
21.33-21.53 mejor
21.59-21.65 si (?)
21.69-21.93 quieres
21.97-22.19 perder
22.27-22.57 grasa.
22.95-23.17 Puesto
23.23-23.47 número
23.55-23.69 6. (?)
23.99-24.43 Clases
24.47-24.93 dirigidas.
25.31-25.41 Muy
25.45-25.97 entretenido,
26.15-26.29 pero
26.49-26.57 no
26.63-26.79 está
26.81-27.13 adaptado
27.15-27.17 a (?)
27.21-27.35 tus
27.41-27.95 necesidades.
28.23-28.45 Puesto
28.51-28.75 número
28.89-29.03 9. (?)
29.41-29.85 Natación.
30.23-30.39 Te (?)
30.47-30.51 lo
30.53-30.63 suele (?)
30.65-31.01 recomendar
31.07-31.11 en
31.15-31.51 México.
31.59-31.67 Es (?)
31.69-31.77 una
31.79-32.11 actividad
32.15-32.27 sin (?)
32.33-32.67 impacto
32.71-32.75 y (?)
32.79-33.09 trabajas
33.13-33.25 todo
33.29-33.35 el (?)
33.39-33.67 cuerpo,
33.97-34.09 pero (?)
34.23-34.33 no
34.37-34.47 es
34.51-34.57 lo
34.61-34.89 ideal
34.95-35.07 para
35.13-35.33 perder (?)
35.35-35.41 la (?)
35.45-35.80 grasa. (?)
35.99-36.22 Puesto (?)
36.27-36.45 número
36.52-36.55 4. (?)
36.58-38.04 Entrenamiento (?)
38.06-38.10 en (?)
38.12-38.80 grupo. (?)
38.82-38.96 Puede
38.98-39.46 ayudarte
39.50-39.54 a (?)
39.60-40.04 motivarte
40.08-40.24 dado
40.26-40.34 que (?)
40.38-40.70 trabajas
40.74-40.86 con
40.92-41.10 otras
41.16-41.54 personas,
41.76-41.92 pero
42.06-42.16 no
42.20-42.34 está (?)
42.36-42.68 apostado
42.72-42.98 realmente
43.00-43.02 a (?)
43.06-43.14 tu (?)
43.16-43.52 objetivo (?)
43.56-43.62 ni (?)
43.66-43.68 a (?)
43.70-43.86 tus (?)
43.90-44.42 necesidades. (?)
44.72-44.94 Puesto (?)
45.00-45.20 número (?)
45.22-45.28 5. (?)
45.32-46.46 Entrenamiento (?)
46.48-46.92 funcional.
47.30-47.38 Muy
47.40-47.54 buena
47.58-47.83 opción
47.88-47.95 si (?)
47.97-48.30 aumentas
48.33-48.37 la
48.41-48.88 intensidad
48.97-49.03 y (?)
49.07-49.39 progresas
49.41-49.53 con (?)
49.57-49.61 el (?)
49.67-49.89 tiempo. (?)
50.29-50.49 Puesto
50.51-50.73 número (?)
50.75-50.79 3. (?)
50.81-51.95 Bicicleta (?)
51.97-52.27 estática. (?)
52.61-52.75 Mucha
52.79-52.97 gente
52.99-53.07 se (?)
53.11-53.15 la (?)
53.21-53.41 compra
53.45-53.69 pensando
53.75-53.83 que (?)
53.85-53.95 con
53.99-54.17 eso
54.21-54.31 van
54.33-54.35 a
54.41-54.61 bajar
54.63-54.67 10 (?)
54.95-55.25 kilos (?)
55.31-55.35 y (?)
55.39-55.43 al (?)
55.47-55.67 final
55.71-55.91 acaba
55.93-56.09 como (?)
56.15-56.59 perchero
56.61-56.65 en (?)
56.69-56.75 el (?)
56.79-57.11 trasero (?)
57.15-57.21 de (?)
57.25-57.33 tu (?)
57.37-57.65 casa. (?)
58.31-58.61 Puesto
58.65-58.83 número
58.85-58.97 10. (?)
59.82-60.70 Entrenamiento (?)
60.72-60.76 de (?)
60.78-61.16 fuerza. (?)
61.24-61.44 Puesto
61.48-61.70 número
61.76-61.90 1. (?)
62.06-62.14 Te (?)
62.16-62.32 ayuda
62.34-62.36 a
62.40-62.60 perder
62.70-63.05 grasa,
63.12-63.37 ganar
63.43-63.81 músculo
63.83-63.85 y (?)
64.01-64.45 adonificar
64.49-64.59 tu (?)
64.63-64.93 cuerpo. (?)
65.19-65.27 No
65.29-65.55 solamente
65.57-65.87 quemas (?)
65.89-66.27 calorías
66.37-66.67 durante
66.71-66.77 el
66.83-67.19 entreno
67.27-67.43 sino
67.50-67.78 también
67.86-68.26 después.
68.86-68.90 Y
68.94-69.10 esto
69.16-69.24 lo
69.32-69.60 sabes
69.66-69.86 porque
69.94-70.22 sigues
70.24-70.26 a
70.30-70.44 esta
70.50-70.82 cuenta. (?)

# 3. Imágenes que EXISTEN (no inventes rutas; si no hay imagen, usa emoji)
- Del alumno (en la carpeta): ninguna
- Biblioteca de recortes (objetos sobre transparente, sirven para mg_esquinas o tarjetas): ../_flow/nuevas/aceite.cut.png, ../_flow/nuevas/aceitunas.cut.png, ../_flow/nuevas/agua.cut.png, ../_flow/nuevas/aguacate.cut.png, ../_flow/nuevas/arroz.cut.png, ../_flow/nuevas/brocoli.cut.png, ../_flow/nuevas/grupo-blanco.cut.png, ../_flow/nuevas/grupo-morado.cut.png, ../_flow/nuevas/grupo-naranja.cut.png, ../_flow/nuevas/grupo-rojo.cut.png, ../_flow/nuevas/grupo-verde.cut.png, ../_flow/nuevas/huevos.cut.png, ../_flow/nuevas/manzana.cut.png, ../_flow/nuevas/pizza.cut.png, ../_flow/nuevas/plato-dieta.cut.png, ../_flow/nuevas/plato-rico.cut.png, ../_flow/nuevas/pollo.cut.png, ../_flow/nuevas/queso-blanco.cut.png, ../_flow/nuevas/salchichas.cut.png, ../_flow/nuevas/tarta.cut.png, ../_flow/nuevas/vacuno.cut.png, ../_flow/nuevas/vino.cut.png, ../_flow/v3/balanza.cut.png, ../_flow/v3/kettlebell.cut.png, ../_flow/v3/mancuerna.cut.png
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
