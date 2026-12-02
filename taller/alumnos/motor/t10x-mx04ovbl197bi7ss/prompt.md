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
- Alumno: Álvaro Cabrera · @alvarocabrerafitness
- Título: #6 · Puedes salir a cenar y perder grasa, pero con un plan: cómo organizar el día de la cena y el día siguiente.
- Nota del alumno: elige los clips que mejor queden, y haciendo los cortes que sean necesarios , metele una música que cuadre, mete transiciones , subtítulos con palabras destacadas en morado y otra fuente de letra y/o tamaño , y efectos de sonido cuando sean necesarios, tmb mete algún zoom cuando sea necesario y edítalo de manera que genere estímulos que genere la mayor retención para que los espectadores se queden hasta el final
- Correcciones: —
- Guion: —
- Bruto: bruto.mov, 248.55 s, iPhone HLG (hdr: true), 1080x1920 en la salida.
- Marca propuesta del alumno (pendiente de revisar; la nota del alumno manda sobre ella): {"cliente": "Álvaro Cabrera @alvarocabrerafitness · marca propuesta por el Claude de Luis, 14-11-2026 (PROPUESTA, pendiente de revisar)", "direccion": "cercano y seguro; hábitos del día a día", "subtitulo": {"fuente": "sfpro-bold"}, "clave": {"fuente": "sequel", "mayusculas": true}, "colores": {"malo": "#FF5F57", "bueno": "#3A86FF", "acento": "#3A86FF"}, "rotulo": {"fuente": "sequel", "fuente2": "sfpro-black"}, "musica_src": "lib/musica/phoenix-1901-instrumental-hq.mp3"}
- Foto de perfil para el CTA: ../_perfiles/alvarocabrerafitness.jpg

Dónde está la persona (Vision, coordenadas de 1080x1920):
t=20.7 s: cara x 390–638, y 685–933; cabeza (con pelo) desde y≈574
t=62.1 s: cara x 397–633, y 669–905; cabeza (con pelo) desde y≈563
t=103.6 s: cara x 405–640, y 689–924; cabeza (con pelo) desde y≈584
t=145.0 s: cara x 308–601, y 644–936; cabeza (con pelo) desde y≈512
t=186.4 s: cara x 347–633, y 646–932; cabeza (con pelo) desde y≈518
t=227.8 s: cara x 367–623, y 652–908; cabeza (con pelo) desde y≈537
Legibilidad (control automático): ningún texto por debajo de 40 px; nada de emojis dentro de los textos (la letra no los tiene: salen como cuadrados; usa el campo "emoji"); una tarjeta normal (no «suelta») necesita lado ≥ 340; con «detras»: true, el texto no puede quedar detrás de la cabeza ni del cuerpo (ponlo por encima de la cabeza o a un lado).

Hojas de fotogramas del bruto (2 por segundo, tiempos en cada miniatura): MÍRALAS con Read antes de decidir: prep/hojas/hoja_01.jpg, prep/hojas/hoja_02.jpg, prep/hojas/hoja_03.jpg, prep/hojas/hoja_04.jpg, prep/hojas/hoja_05.jpg, prep/hojas/hoja_06.jpg, prep/hojas/hoja_07.jpg, prep/hojas/hoja_08.jpg, prep/hojas/hoja_09.jpg, prep/hojas/hoja_10.jpg

Transcripción verificada (s del bruto; «(?)» = palabra poco fiable, revisar con la hoja):
1.21-1.37 Puedes
1.41-1.57 salir
1.59-1.61 a (?)
1.69-1.89 cenar
1.93-1.97 y (?)
2.01-2.23 perder
2.27-2.51 grasa,
3.03-3.17 pero
3.21-3.29 no (?)
3.33-3.51 cuatro
3.57-3.87 semanas. (?)
4.19-4.37 Puedes
4.41-4.59 salir
4.63-6.29 a... (?)
6.31-6.49 Puedes
6.55-6.73 salir
6.79-6.81 a
6.85-7.05 cenar
7.09-7.13 y (?)
7.17-7.35 perder
7.41-7.69 grasa,
8.25-8.39 pero (?)
8.43-8.49 no
8.55-8.73 cuatro
8.77-8.93 veces
8.97-9.07 por
9.11-9.39 semana
9.41-9.55 sin (?)
9.57-9.79 ningún (?)
9.85-10.01 plan.
10.51-10.55 Y (?)
10.57-10.75 quédate (?)
10.77-10.95 hasta (?)
10.97-11.01 el (?)
11.05-11.25 final
11.29-11.41 antes
11.43-11.49 de (?)
11.51-11.83 comentar. (?)
12.51-12.69 Puedes
12.73-12.91 salir
12.95-12.97 a
13.01-13.23 cenar
13.27-13.31 y (?)
13.37-13.57 perder
13.61-13.89 grasa,
14.07-14.17 pero
14.21-14.29 no
14.33-14.49 cuatro
14.51-14.67 veces
14.73-14.81 por
14.87-15.15 semana.
16.47-16.63 Puedes
16.67-16.85 salir
16.89-16.91 a
16.97-17.19 cenar
17.23-17.27 y (?)
17.33-17.53 perder
17.59-17.85 grasa,
18.71-18.83 pero
19.13-19.19 no
19.23-19.41 cuatro
19.47-19.63 veces
19.65-19.75 por
19.79-20.03 semana
20.17-20.29 sin (?)
20.31-20.53 ningún
20.57-20.73 plan. (?)
20.95-20.99 Y
21.03-21.25 míralo (?)
21.27-21.39 hasta (?)
21.41-21.47 el (?)
21.51-21.81 final
21.85-21.99 antes
22.01-22.07 de
22.11-22.45 comentar. (?)
23.59-23.77 Estas
23.81-23.95 tres
23.97-24.71 cosas...
24.75-24.93 Estas
24.99-25.11 tres
25.17-25.89 cosas...
25.93-26.13 Estas
26.17-26.31 tres
26.35-26.53 cosas
26.59-26.67 son
26.71-26.77 los
26.79-27.19 que... (?)
27.23-27.39 Estas
27.43-27.57 tres
27.61-27.81 cosas
27.97-28.01 es
28.05-28.09 lo
28.11-28.19 que
28.21-28.55 hacen... (?)
29.39-29.55 Estas
29.59-29.73 tres
29.79-29.99 cosas
30.11-30.21 son
30.23-30.31 las
30.33-30.41 que (?)
30.45-30.59 hacen (?)
30.64-30.75 mis
30.77-31.16 clientas
31.38-32.40 que... (?)
32.44-32.59 Estas
32.63-32.77 tres
32.84-33.02 cosas
33.08-33.16 son
33.20-33.28 las
33.30-33.36 que (?)
33.40-33.52 hacen
33.56-33.66 mis
33.70-33.94 clientas
33.98-34.06 que (?)
34.10-34.32 tienen
34.40-34.76 salidas,
34.84-35.34 cumpleaños...
36.16-36.34 Estas
36.40-36.54 tres
36.60-36.78 cosas
36.86-36.94 son
36.96-37.04 los (?)
37.06-37.84 que... (?)
37.86-38.02 Estas
38.06-38.18 tres
38.24-38.44 cosas
38.56-38.66 son
38.72-38.80 las
38.86-39.04 cosas
39.06-39.14 que (?)
39.18-39.88 hacen... (?)
39.90-40.06 Estas
40.10-40.24 tres
40.30-40.52 cosas
40.70-40.80 son (?)
40.84-40.92 los (?)
40.96-41.62 que... (?)
41.64-41.80 Estas
41.84-41.98 tres
42.04-42.26 cosas
42.44-42.52 es
42.54-42.60 lo
42.62-42.72 que
42.76-42.88 hacen (?)
42.96-43.02 mis (?)
43.50-43.72 client... (?)
43.74-43.92 Estas
43.94-44.10 tres
44.14-44.36 cosas
44.48-44.60 son
44.64-44.72 las
44.74-44.84 que (?)
44.88-45.00 hacen
45.04-45.16 mis
45.20-45.46 clientas
45.48-45.54 que (?)
45.92-46.12 tienen
46.18-46.62 cumpleaños,
46.64-47.04 salidas
47.06-47.08 y (?)
47.46-47.66 cenas
47.70-47.82 como
47.88-47.98 todo
48.02-48.08 el (?)
48.10-48.32 mundo. (?)
49.08-49.24 Estas
49.28-49.42 tres
49.48-49.74 cosas...
50.26-50.42 Estas
50.46-50.60 tres
50.66-51.46 cosas... (?)
51.50-51.66 Estas
51.70-51.84 tres
51.90-52.16 cosas
52.56-52.68 son
52.72-52.80 las
52.82-53.60 que...
53.64-53.82 Estas
53.84-53.98 tres
54.04-54.26 cosas
54.66-54.77 son
54.83-54.91 las
54.92-55.01 que
55.02-55.16 hacen (?)
55.23-55.80 mis... (?)
55.83-55.98 Estas
56.02-56.19 tres
56.24-56.47 cosas
56.87-56.97 son
56.99-57.07 las
57.09-57.15 que (?)
57.19-57.31 hacen
57.35-57.47 mis
57.49-58.03 clientas...
58.20-58.30 que
58.34-58.54 tienen
58.64-58.94 cenas,
59.04-59.82 salidas... (?)
59.84-60.00 Estas
60.02-60.18 tres
60.24-60.48 cosas
60.80-60.88 son (?)
60.94-61.02 las
61.04-61.10 que (?)
61.12-61.24 hacen (?)
61.28-61.40 mis
61.44-61.74 clientas
61.78-61.86 que
61.90-62.10 tienen
62.38-62.68 cenas,
62.80-63.28 cumpleaños
63.30-63.32 y (?)
63.76-63.98 salidas
64.00-64.12 de (?)
64.20-64.38 cena (?)
64.40-64.64 afuera, (?)
64.70-64.82 como (?)
64.90-65.00 todo
65.04-65.10 el (?)
65.12-65.32 mundo. (?)
65.78-66.06 Primero,
66.50-67.18 el... (?)
67.20-67.48 Primero,
67.74-68.02 primero,
68.40-68.46 el
68.48-68.62 día
68.66-68.72 de
68.74-68.80 la
68.86-69.06 cena
69.20-69.24 no (?)
69.32-69.42 te (?)
69.44-69.64 saltes
69.70-70.03 comidas. (?)
70.31-70.61 Primero,
71.03-71.06 el
71.08-71.20 día
71.22-71.28 de
71.31-71.34 la
71.41-71.53 cena
71.61-71.64 no (?)
71.70-71.83 te (?)
71.85-72.05 saltes
72.09-72.41 comidas. (?)
72.75-72.83 Si (?)
72.87-73.09 llegas
73.13-73.23 con
73.25-73.31 un
73.35-73.51 hambre
73.55-74.39 te... (?)
74.41-74.71 Primero,
75.03-75.07 el
75.09-75.21 día
75.23-75.29 de
75.31-75.35 la (?)
75.41-75.51 cena
75.57-75.65 no
75.67-75.77 te (?)
75.79-75.99 saltes (?)
76.03-76.37 comidas. (?)
76.85-76.91 Si (?)
76.95-77.21 llegas
77.23-77.25 a (?)
77.29-77.33 la
77.37-77.53 cena
77.59-77.79 muerta
77.81-77.89 de
77.93-78.13 hambre,
78.45-78.73 pides
78.77-78.85 el
78.93-79.13 doble
79.15-79.17 y (?)
79.49-79.55 te (?)
79.59-79.79 comes
79.83-79.89 el
79.93-80.05 pan
80.17-80.29 antes
80.31-80.37 de
80.39-80.45 que
80.49-80.63 llegue (?)
80.65-80.67 a (?)
80.69-80.75 la (?)
80.77-80.93 mesa. (?)
81.01-81.29 Comes
81.33-81.71 normal,
81.77-82.23 proteína,
82.31-82.67 verdura...
82.95-83.21 Comes
83.27-83.63 normal,
83.77-84.21 proteína,
84.27-84.55 verdura
84.57-84.59 y (?)
84.61-85.07 llegas
85.11-85.41 tranquila
85.43-85.45 a (?)
85.47-85.53 la (?)
85.59-86.05 cena. (?)
86.07-86.69 Segundo,
86.71-87.13 segundo...
87.47-87.55 En
87.59-87.63 la
87.69-87.89 mesa,
88.08-88.36 elige.
88.58-88.89 Segundo,
89.36-89.42 en
89.46-89.52 la
89.56-89.74 mesa,
89.78-90.08 elige.
90.40-90.48 Si (?)
90.50-90.58 te
90.62-90.96 gusta... (?)
91.00-91.36 Segundo,
91.80-91.86 en
91.88-91.94 la
91.98-92.14 mesa,
92.18-92.48 elige.
92.74-92.82 Si (?)
92.86-93.12 quieres
93.14-93.18 el
93.24-93.52 postre,
93.64-93.72 lo
93.78-94.22 compartes. (?)
94.84-94.92 Si (?)
94.94-95.18 quieres
95.22-95.30 una
95.36-95.56 copa,
95.92-96.00 te (?)
96.02-96.68 la...
96.72-97.06 Segundo,
97.40-97.74 segundo,
98.10-98.18 en
98.22-98.28 la
98.32-98.50 mesa,
98.52-98.92 elige.
99.30-99.38 Si (?)
99.40-99.44 te (?)
99.46-99.72 apetece
99.76-99.82 el
99.86-100.16 postre,
100.36-100.41 lo
100.53-100.70 puedes
100.75-101.17 compartir.
101.55-101.61 Si (?)
101.65-101.89 quieres
101.91-101.99 una
102.05-102.25 copa,
102.47-102.55 te (?)
102.63-102.85 tomas
102.91-103.03 una
103.05-103.07 y (?)
103.23-103.29 la
103.31-103.75 disfrutas. (?)
104.21-104.25 No
104.29-104.37 es
104.45-104.63 todo
104.69-104.71 o (?)
104.79-104.99 nada. (?)
107.71-107.77 Y
107.81-109.03 por... (?)
109.77-109.81 Y
109.85-109.97 por
110.03-110.23 último,
110.29-110.35 el
110.39-110.71 tercero.
110.99-111.05 Y
111.09-111.17 por
111.23-111.41 último,
111.45-111.53 el (?)
111.57-111.85 tercero.
111.99-112.07 Es (?)
112.11-112.15 el (?)
112.17-112.23 que
112.29-112.37 más
112.41-112.61 cambia
112.63-112.72 las (?)
112.75-113.02 cosas. (?)
113.66-113.69 Y (?)
113.73-113.83 por
113.92-114.10 último,
114.14-114.20 el
114.24-114.56 tercero.
114.76-114.84 Es (?)
114.88-114.92 el (?)
114.94-115.00 que (?)
115.06-115.16 más (?)
115.18-115.38 cambia
115.40-115.48 las (?)
115.52-115.76 cosas. (?)
116.14-116.20 Al
116.24-116.36 día
116.42-116.84 siguiente...
117.10-117.18 No (?)
117.22-117.28 te
117.32-117.64 castigues
117.66-117.82 sin (?)
117.86-118.10 comer
118.40-118.46 o (?)
118.50-118.96 machacándote
118.98-119.02 en
119.04-119.12 el (?)
119.16-119.56 gimnasio.
119.90-119.94 Y
120.00-120.32 tercero,
120.62-120.68 que (?)
120.70-120.76 es (?)
120.78-120.84 el (?)
120.88-120.94 que (?)
120.98-121.60 más... (?)
121.64-121.68 Y
121.70-121.78 por
121.84-122.00 último
122.02-122.14 el (?)
122.18-122.48 tercero,
122.66-122.72 que (?)
122.74-122.78 es
122.80-122.88 el (?)
122.90-122.98 que
123.00-123.08 más
123.12-123.28 cambia
123.34-123.42 las (?)
123.46-123.68 cosas. (?)
124.14-124.20 Al
124.22-124.36 día (?)
124.40-124.76 siguiente,
125.10-125.24 nada
125.26-125.34 de
125.40-125.90 machacarte
126.04-126.08 en (?)
126.10-126.18 el (?)
126.22-126.58 gimnasio
126.60-126.62 y (?)
126.96-127.02 de
127.08-127.48 castigarte
127.50-127.62 sin (?)
127.64-128.40 comer. (?)
128.44-128.66 Sigues
128.68-128.72 tu (?)
128.78-129.06 rutina (?)
129.12-129.40 normal
129.56-129.70 como (?)
129.76-129.86 si (?)
129.90-130.06 nada. (?)
130.32-130.42 Una
130.48-130.60 cena
130.62-130.66 no (?)
130.70-130.76 te (?)
130.80-130.96 hace
130.98-131.38 engordar.
131.84-131.92 Una
131.98-132.16 cena
132.18-132.22 no (?)
132.24-132.36 te (?)
132.40-132.56 hace
132.58-132.90 engordar.
133.18-133.26 Una
133.32-133.46 cena
133.52-133.56 no
133.60-133.64 te (?)
133.66-133.76 hace (?)
133.78-134.10 engordar. (?)
134.44-134.50 Lo (?)
134.52-134.58 que
134.60-134.64 te (?)
134.66-134.76 hace (?)
134.78-135.10 engordar
135.44-135.52 es
135.56-135.62 el
136.32-136.60 total.
137.28-137.36 Una
137.44-137.54 cena
137.56-137.60 no (?)
137.62-137.68 te (?)
137.72-137.86 hace
137.88-138.26 engordar.
138.72-138.76 Lo (?)
138.78-138.84 que
138.90-138.94 te (?)
138.96-139.04 hace (?)
139.06-139.40 engordar
139.46-139.56 es (?)
139.94-140.04 el
140.32-140.60 total.
141.10-141.20 Ya
141.22-141.32 que
141.37-141.44 más (?)
141.49-141.60 da.
142.10-142.15 Y
142.19-142.25 te (?)
142.28-142.50 pones
142.53-142.54 a (?)
142.59-142.91 liarla.
143.32-143.43 Una
143.49-143.59 cena
143.60-143.65 no (?)
143.66-143.72 te (?)
143.75-143.88 hace
143.91-144.26 engordar.
144.72-144.78 Lo
144.82-144.91 que
144.93-144.97 te (?)
145.01-145.31 engorda
145.41-145.49 es
145.53-145.83 el... (?)
145.87-145.95 Una
145.99-146.11 cena
146.13-146.17 no (?)
146.19-146.23 te (?)
146.27-146.41 hace
146.43-146.71 engordar.
147.28-147.34 Lo
147.38-147.44 que
147.50-147.54 te (?)
147.56-147.64 hace (?)
147.66-147.96 engordar
148.06-148.14 es (?)
148.20-148.28 el
148.66-148.92 total,
149.42-149.52 ya
149.56-149.64 que (?)
149.68-149.80 más (?)
149.82-149.98 da.
150.25-150.34 Una
150.41-150.53 cena
150.54-150.59 no (?)
150.60-150.66 te (?)
150.75-150.84 hace
150.87-151.22 engordar.
151.63-151.69 Lo
151.71-151.79 que
151.83-151.87 te (?)
151.89-151.97 hace (?)
151.99-152.29 engordar
152.35-152.43 es (?)
152.47-152.55 el
152.89-153.17 total,
153.23-153.31 ya
153.35-153.39 la (?)
153.41-153.45 he (?)
153.49-153.73 liado,
153.77-153.85 que (?)
153.91-154.01 más (?)
154.05-154.17 da.
154.49-154.57 Que (?)
154.61-154.79 viene
154.83-155.11 después
155.13-155.15 y (?)
155.29-155.33 te (?)
155.37-155.59 pones
155.61-155.63 a (?)
155.65-155.93 comer.
156.19-156.29 Una
156.35-156.47 cena
156.49-156.53 no (?)
156.55-156.61 te (?)
156.63-156.77 hace
156.79-157.15 engordar.
157.53-157.57 Lo
157.61-157.67 que
157.69-157.73 te (?)
157.75-157.83 hace (?)
157.85-158.19 engordar
158.27-158.35 es (?)
158.41-158.49 el
158.85-159.13 total,
159.23-159.29 ya (?)
159.35-159.39 la (?)
159.41-159.45 he (?)
159.47-159.73 liado,
159.79-159.89 que (?)
159.93-160.03 más
160.07-160.21 da.
160.47-160.55 Que (?)
160.59-160.77 viene
160.81-163.38 después. (?)
164.56-164.62 No
164.66-164.82 tienes
164.84-164.92 que
164.94-165.16 elegir
165.22-165.36 entre
165.52-165.70 vida
165.76-166.06 social (?)
166.38-166.44 o
166.48-166.56 tu (?)
166.60-166.88 cuerpo.
167.12-167.20 No
167.24-167.40 tienes
167.42-167.48 que (?)
167.50-167.74 elegir
167.80-167.96 entre
168.12-168.30 vida
168.38-168.68 social
169.06-169.08 o
169.14-169.34 cuidar
169.36-169.44 tu (?)
169.48-170.72 cuerpo.
170.74-170.82 No
170.84-171.02 tienes
171.04-171.12 que
171.14-171.38 elegir
171.44-172.48 entre...
172.50-172.58 No
172.60-172.76 tienes
172.78-172.86 que
172.90-173.14 elegir
173.18-173.34 entre
173.44-173.53 tu
173.54-173.69 vida
173.75-174.04 social
174.34-174.38 o
174.43-174.65 cuidar
174.67-174.75 tu
174.79-175.01 cuerpo.
175.43-175.57 Tienes
175.61-175.67 que
175.69-175.87 aprender
175.89-175.91 a (?)
175.95-176.59 organizarte
176.62-176.63 y (?)
176.68-176.85 salir
176.90-176.91 a (?)
176.96-177.58 poder...
177.60-177.68 No
177.70-177.88 tienes
177.90-177.96 que
177.98-178.24 elegir
178.28-178.48 entre
178.54-178.60 tu (?)
178.64-178.80 vida
178.88-179.12 social
179.14-180.42 o... (?)
180.46-180.52 No
180.56-180.72 tienes (?)
180.74-180.82 que
180.84-181.10 elegir
181.14-181.32 entre (?)
181.38-182.00 cuidar... (?)
182.02-182.08 No
182.12-182.28 tienes
182.30-182.36 que
182.38-182.62 elegir
182.66-182.78 entre
182.86-182.94 tu
182.96-183.14 vida
183.18-183.46 social (?)
183.78-183.82 o
183.86-184.02 cuidar
184.10-184.18 tu (?)
184.22-184.46 cuerpo.
184.72-184.88 Tienes
184.90-184.96 que
184.98-185.16 aprender
185.18-185.20 a (?)
185.24-185.58 organizar
185.76-185.86 una
185.92-186.12 cena
186.42-186.60 como
186.64-186.82 eso,
187.00-187.64 solamente...
187.66-187.72 No
187.76-187.92 tienes
187.96-188.02 que
188.04-188.28 elegir
188.32-188.46 entre
188.54-188.60 tu
188.64-188.80 vida
188.86-189.14 social
189.16-189.18 o (?)
189.38-189.46 tu
189.50-189.76 cuerpo.
190.12-190.26 Tienes
190.28-190.34 que (?)
190.37-190.54 aprender
190.56-190.59 a (?)
190.60-190.97 organizar
191.19-191.27 una
191.35-191.71 puta...
191.73-191.79 No
191.83-191.99 tienes
192.01-192.09 que
192.11-192.33 elegir
192.37-192.55 entre
192.61-192.67 tu
192.71-192.85 vida
192.89-193.15 social
193.17-193.19 o (?)
193.39-193.47 tu (?)
193.51-193.77 cuerpo.
194.07-194.21 Tienes
194.23-194.29 que
194.31-194.49 aprender
194.51-194.53 a (?)
194.55-194.89 organizar
195.03-195.13 una
195.19-195.39 puta
195.45-195.61 cena
195.85-195.95 para
195.97-196.03 que (?)
196.07-196.21 sea
196.23-196.37 solo
196.41-196.59 eso,
196.77-196.85 una
196.91-197.11 cena. (?)
197.33-197.39 Y
197.45-197.77 sígueme... (?)
198.63-198.67 Y
198.73-199.01 sígueme (?)
199.29-199.37 si
199.41-199.65 quieres (?)
199.67-199.97 aprender... (?)
200.87-200.91 Y
200.97-201.25 sígueme (?)
201.47-201.53 si (?)
201.55-201.75 quieres (?)
201.77-201.99 aprender
202.03-202.05 a
202.09-202.27 perder
202.29-202.43 grasa
202.45-202.53 y... (?)
203.58-203.62 Y
203.70-203.98 sígueme
204.20-204.28 si
204.30-204.54 quieres
204.56-204.84 aprender
204.86-204.88 a (?)
204.90-205.30 perder
205.32-205.42 grasa (?)
205.44-205.46 y
205.50-206.04 organizarte
206.32-206.54 mientras
206.56-206.78 sales (?)
206.82-206.84 a (?)
206.90-207.16 cenar. (?)
234.77-234.83 Y
234.89-235.17 sígueme
235.37-235.43 si (?)
235.45-235.67 quieres (?)
235.69-235.93 aprender
235.95-235.97 a (?)
236.01-236.15 perder (?)
236.17-236.41 grasa
236.69-236.73 y
236.81-237.31 organizarte
237.34-237.38 y (?)
237.41-237.62 tener
237.68-237.72 un
237.78-237.92 plan
238.20-238.38 aunque
238.42-238.58 tengas
238.64-238.78 que... (?)
239.54-239.60 Y
239.66-239.94 sígueme
240.12-240.20 si (?)
240.22-240.44 quieres (?)
240.46-240.74 aprender
240.76-240.78 a (?)
240.82-241.08 perder...
241.64-241.70 Y
241.76-242.04 sígueme
242.28-242.34 si (?)
242.38-242.60 quieres (?)
242.62-242.88 aprender
242.90-242.92 a (?)
242.96-243.10 perder (?)
243.12-243.40 grasa
243.68-243.72 y
243.78-244.26 organizarte
244.28-244.30 y
244.34-244.54 tener
244.60-244.64 un (?)
244.68-244.84 plan
245.14-245.24 con
245.28-245.56 salidas
245.65-245.84 fuera. (?)
246.37-246.43 Y
246.47-246.55 yo
246.57-246.63 me
246.67-246.79 voy
246.83-246.89 que
246.91-247.11 llego
247.15-247.31 tarde
247.33-247.35 y (?)
247.37-247.41 he (?)
247.57-247.75 quedado
247.77-247.87 para (?)
247.89-248.05 salir (?)
248.07-248.09 a (?)
248.17-248.35 cenar. (?)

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
