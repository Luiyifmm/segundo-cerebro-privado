Ya revisé las hojas de fotogramas. Es un plano fijo delante de una puerta amarilla, con varias tomas repetidas y en tres momentos se sale del encuadre (22,5 s, 105–107 s y 161–162 s). Con eso elegí las tomas y escribo el spec.

```json
{
  "direccion": {
    "formato": "Lista de 3 consejos a cámara (talking head con los pasos numerados), con gancho de contraste y CTA con remate de humor",
    "mensaje": "Puedes salir a cenar y perder grasa si organizas el día de la cena, la mesa y el día siguiente: una cena no engorda, engorda el «ya la he liado» de después.",
    "emocion": "Alivio («no tengo que renunciar a mi vida social») y control («tengo un plan»), con una sonrisa final.",
    "gancho": "La toma de 16,47 s («Puedes salir a cenar y perder grasa, pero no cuatro veces por semana sin ningún plan»). Es la toma más limpia y empieza en la primera palabra. Entra con un zoom out y sonido. Sobre la cabeza aparecen dos tarjetas reales (plato / balanza) que plantean el contraste. «No cuatro veces por semana sin ningún plan» va en rojo con un golpe de zoom. Funciona porque rompe la creencia de que salir a cenar arruina la dieta y deja abierta la pregunta del plan.",
    "quitar": "Todas las tomas falsas y los arranques repetidos («Estas tres cosas…» ×14, «Primero…» ×4, «Segundo, segundo», «No tienes que elegir…» ×8, «Y sígueme…» ×6). Quito también las tres salidas de plano (22,5 s, 105–107 s, 161–162 s), el bloque de 207–234 s sin voz y la duplicación «quédate/míralo hasta el final» (me quedo con una sola). Me quedo con las variantes más completas: «pides el doble y te comes el pan antes de que llegue a la mesa», «te tomas una y la disfrutas», «ya la he liado, qué más da, que viene después y te pones a comer» y «una puta cena para que sea solo eso, una cena». Duración ≈ 54 s.",
    "reforzar": "Los 3 pasos con su rótulo numerado y una transición en cada cambio de bloque. Las cosas que nombra, con tarjetas de imagen real detrás de él y sobre la cabeza: plato, balanza, pollo, brócoli, tarta, vino, mancuerna. Motion graphic con órbita para «estas tres cosas». Calendario semanal para la idea central «engorda el total, no una cena». Zoom al remate «me voy, que llego tarde y he quedado para salir a cenar».",
    "respirar": "Hay silencio de música (stopdown) justo antes de «Una cena no te hace engordar» (150,2 s) y un grave en «el total». Tras «No es todo o nada» va un impacto y luego un plano limpio sin gráficos (104,2–105 s). En «Sigues tu rutina normal, como si nada» solo queda una tarjeta tranquila."
  },
  "decisiones": [
    {"t": 16.45, "recurso": "Zoom out de entrada con sonido (gancho)", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
    {"t": 16.97, "recurso": "Tarjetas detrás: plato (cenar fuera) y balanza (perder grasa)", "funcion": "explicar el contraste del gancho con imágenes reales", "regla": "6124-P6 / 6118-P2"},
    {"t": 19.13, "recurso": "Golpe de zoom 1.12 + clave roja «no cuatro veces por semana sin ningún plan»", "funcion": "contrastar: el problema no es cenar, es no tener plan", "regla": "6124-P3 (color con sentido)"},
    {"t": 43.74, "recurso": "Motion graphic: tarjeta suelta con órbita (pizza, plato, tarta), deco «objetos» con vino y balanza", "funcion": "anunciar la estructura de 3 y abrir la intriga", "regla": "18-11-M4 / 18-11-M3"},
    {"t": 74.41, "recurso": "Rótulo «1 · El día de la cena / NO TE SALTES COMIDAS» + transición", "funcion": "marcar el bloque y que la lista se siga", "regla": "18-11-L10 (rótulo de bloque, no gancho)"},
    {"t": 77.59, "recurso": "Golpe de zoom en «muerta de hambre» + tarjetas en rojo «El doble» y «El pan»", "funcion": "identificación: la escena que todos conocemos", "regla": "6124-P6"},
    {"t": 83.77, "recurso": "Tarjetas pollo y brócoli con ✓ morado", "funcion": "explicar qué comer: es la parte correcta", "regla": "6124-P3 / 6124-P6"},
    {"t": 91.0, "recurso": "Rótulo «2 · En la mesa / ELIGE» + transición", "funcion": "marcar el bloque", "regla": "18-11-L10"},
    {"t": 93.24, "recurso": "Tarjetas tarta (compartir) y vino (una copa) con ✓", "funcion": "explicar con el objeto literal de cada frase", "regla": "6118-P2"},
    {"t": 104.21, "recurso": "Zoom 1.15 + impacto en «No es todo o nada»", "funcion": "reforzar la frase fuerte", "regla": "15-11-L3 + 18-11-L12"},
    {"t": 121.64, "recurso": "Riser corto + rótulo «3 · El que más cambia / EL DÍA SIGUIENTE» + transición", "funcion": "cambio de bloque y subir la expectativa del último punto", "regla": "15-11-L3"},
    {"t": 125.4, "recurso": "Tarjetas en rojo (mancuerna «Machacarte en el gym», plato de dieta «Castigarte sin comer») y después ✓ «Rutina normal»", "funcion": "contrastar lo que no hay que hacer con lo correcto", "regla": "6124-P3"},
    {"t": 150.2, "recurso": "Stopdown de música + zoom en «Una cena no te hace engordar»", "funcion": "emocionar: silencio antes de la revelación", "regla": "18-11-M16"},
    {"t": 151.63, "recurso": "Calendario semanal: lunes-jueves normal, viernes la cena (✓), sábado y domingo el atracón (✕); grave en «total»", "funcion": "explicar la idea abstracta «engorda el total» con un objeto visual", "regla": "15-11-L5 (tarjetas tipo interfaz)"},
    {"t": 192.71, "recurso": "Tarjetas «Vida social» (vino) y «Tu cuerpo» (mancuerna), las dos con ✓", "funcion": "explicar que no hay que elegir: las dos caben", "regla": "6118-P2"},
    {"t": 195.19, "recurso": "Golpe de zoom en «una puta cena» y clave final en manuscrita «una cena»", "funcion": "emocionar y cerrar la idea con su propia voz", "regla": "18-11-M17"},
    {"t": 241.64, "recurso": "CTA con foto de perfil real y botón «Seguir» → «Siguiendo ✓»", "funcion": "conectar / convertir", "regla": "18-11-L4"},
    {"t": 246.9, "recurso": "Zoom 1.18 al remate «me voy, que llego tarde…»", "funcion": "remate de humor que deja buen sabor y empuja a ver otra vez", "regla": "15-11-L8"},
    {"t": 16.45, "recurso": "Música phoenix-1901 (instrumental) en todo el vídeo", "funcion": "ritmo ligero y desenfadado, con un solo tono de principio a fin; el alumno pidió una música que cuadre", "regla": "18-11-L13 + M14 / nota del alumno"}
  ],
  "faltan_imagenes": [
    "Pan de mesa / cesta de pan (uso el emoji 🥖)",
    "Hamburguesa y donut para el atracón del finde en el calendario (uso emoji)",
    "Copa compartida / grupo cenando (b-roll de cena con amigos para el gancho: no existe; uso tarjetas)"
  ],
  "spec": {
    "alumno": "Álvaro Cabrera",
    "video_id": "mx04ovbl197bi7ss",
    "titulo_salida": "Álvaro - puedes salir a cenar y perder grasa",
    "bruto": "bruto.mov",
    "palabras": "prep/palabras.json",
    "tiempos": "bruto",
    "hdr": true,
    "version": "v3",
    "tramos": [
      [16.42, 22.50],
      [43.70, 48.40],
      [74.36, 80.97],
      [82.90, 86.06],
      [90.98, 94.28],
      [101.50, 105.05],
      [121.62, 130.12],
      [150.20, 155.98],
      [191.72, 197.20],
      [241.60, 248.45]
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
    "subs_tam": [44, 84],
    "subs_ancho": 840,
    "subs_fuente": "sf_med",
    "gancho": {"zoom_out": true, "sonido": true},
    "zooms": [
      [19.13, 20.03, 1.12],
      [21.41, 22.45, 1.08],
      [77.59, 78.13, 1.12],
      [104.21, 105.00, 1.15],
      [125.40, 125.90, 1.10],
      [150.25, 151.22, 1.12],
      [195.19, 195.65, 1.15],
      [246.90, 248.35, 1.18]
    ],
    "transiciones": [43.70, 74.36, 90.98, 121.62, 191.72, 241.60],
    "frases": [
      "@16.47|Puedes salir a *cenar*",
      "y *perder grasa,*",
      "pero *!no cuatro veces por semana*",
      "*!sin ningún plan.*",
      "@20.95|Y míralo hasta el final",
      "antes de *comentar.*",
      "@43.74|Estas *tres cosas*",
      "son las que hacen mis clientas",
      "@45.92|que tienen *cumpleaños,*",
      "*salidas* y *cenas*",
      "como todo el mundo.",
      "@74.41|*Primero,*",
      "el día de la cena",
      "*!no te saltes comidas.*",
      "@76.85|Si llegas a la cena",
      "*!muerta de hambre,*",
      "pides *!el doble*",
      "y te comes *!el pan*",
      "antes de que llegue a la mesa.",
      "@82.95|Comes *normal,*",
      "*proteína, verdura*",
      "y llegas *&tranquila* a la cena.",
      "@91.00|*Segundo,*",
      "en la mesa, *elige.*",
      "@92.74|Si quieres el *postre,*",
      "lo *compartes.*",
      "@101.55|Si quieres una *copa,*",
      "te tomas *una*",
      "y la *disfrutas.*",
      "@104.21|No es *!todo o nada.*",
      "@121.64|Y por último, *el tercero,*",
      "que es el que más *cambia las cosas.*",
      "@124.14|Al *día siguiente,*",
      "nada de *!machacarte en el gimnasio*",
      "y de *!castigarte sin comer.*",
      "@128.44|Sigues tu *rutina normal*",
      "como si *&nada.*",
      "@150.25|Una cena *no te hace engordar.*",
      "@151.63|Lo que te hace engordar",
      "es *el total,*",
      "@153.23|ya la he liado,",
      "*!qué más da,*",
      "@154.49|que viene después",
      "y te *!pones a comer.*",
      "@191.73|No tienes que elegir",
      "entre tu *vida social*",
      "o *tu cuerpo.*",
      "@194.07|Tienes que aprender a organizar",
      "una puta *cena*",
      "para que sea solo eso,",
      "*$una cena.*",
      "@241.64|Y *sígueme*",
      "si quieres aprender a *perder grasa*",
      "y organizarte",
      "y tener *un plan*",
      "con salidas fuera.",
      "@246.37|Y yo me voy que llego tarde",
      "y he quedado para *salir a cenar.*"
    ],
    "sin_subs": [
      [43.70, 45.90],
      [151.60, 155.98]
    ],
    "elementos": [
      {
        "tipo": "tarjeta",
        "t0": 16.97, "t1": 20.70,
        "x": 250, "y": 390, "lado": 260,
        "texto": "Cenar fuera",
        "detras": true,
        "img": "../_flow/nuevas/plato-rico.cut.png"
      },
      {
        "tipo": "tarjeta",
        "t0": 17.33, "t1": 20.70,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Perder grasa",
        "detras": true,
        "img": "../_flow/v3/balanza.cut.png"
      },
      {
        "tipo": "tarjeta",
        "suelta": true, "desenfoca": true, "grid": true, "claro": true,
        "t0": 43.74, "t1": 45.88,
        "x": 540, "y": 760, "lado": 380,
        "emoji": "🍽️",
        "texto": "3 cosas que hacen mis clientas",
        "tam": 58,
        "orbita": [
          {"img": "../_flow/nuevas/pizza.cut.png", "x": 220, "y": 1260, "lado": 210, "t": 44.14},
          {"img": "../_flow/nuevas/plato-rico.cut.png", "x": 540, "y": 1300, "lado": 210, "t": 44.48},
          {"img": "../_flow/nuevas/tarta.cut.png", "x": 860, "y": 1260, "lado": 210, "t": 44.88}
        ]
      },
      {
        "tipo": "titulo",
        "t0": 74.41, "t1": 76.40,
        "y": 250,
        "linea1": "1 · El día de la cena",
        "linea2": "NO TE SALTES COMIDAS",
        "col": "bueno"
      },
      {
        "tipo": "tarjeta",
        "t0": 78.93, "t1": 80.95,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Pides el doble",
        "detras": true,
        "img": "../_flow/nuevas/plato-rico.cut.png",
        "marca": "no", "t_marca": 79.13
      },
      {
        "tipo": "tarjeta",
        "t0": 79.93, "t1": 80.95,
        "x": 250, "y": 390, "lado": 260,
        "texto": "El pan",
        "detras": true,
        "emoji": "🥖",
        "marca": "no", "t_marca": 80.05
      },
      {
        "tipo": "tarjeta",
        "t0": 83.77, "t1": 86.04,
        "x": 250, "y": 390, "lado": 260,
        "texto": "Proteína",
        "detras": true,
        "img": "../_flow/nuevas/pollo.cut.png",
        "marca": "si", "t_marca": 84.21
      },
      {
        "tipo": "tarjeta",
        "t0": 84.27, "t1": 86.04,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Verdura",
        "detras": true,
        "img": "../_flow/nuevas/brocoli.cut.png",
        "marca": "si", "t_marca": 84.55
      },
      {
        "tipo": "titulo",
        "t0": 91.00, "t1": 92.70,
        "y": 250,
        "linea1": "2 · En la mesa",
        "linea2": "ELIGE",
        "col": "bueno"
      },
      {
        "tipo": "tarjeta",
        "t0": 93.24, "t1": 94.26,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Postre a medias",
        "detras": true,
        "img": "../_flow/nuevas/tarta.cut.png",
        "marca": "si", "t_marca": 93.78
      },
      {
        "tipo": "tarjeta",
        "t0": 102.05, "t1": 104.15,
        "x": 250, "y": 390, "lado": 260,
        "texto": "Una copa",
        "detras": true,
        "img": "../_flow/nuevas/vino.cut.png",
        "marca": "si", "t_marca": 103.31
      },
      {
        "tipo": "titulo",
        "t0": 121.64, "t1": 124.90,
        "y": 250,
        "linea1": "3 · El que más cambia",
        "linea2": "EL DÍA SIGUIENTE",
        "col": "bueno"
      },
      {
        "tipo": "tarjeta",
        "t0": 125.40, "t1": 128.40,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Machacarte en el gym",
        "detras": true,
        "img": "../_flow/v3/mancuerna.cut.png",
        "marca": "no", "t_marca": 125.60
      },
      {
        "tipo": "tarjeta",
        "t0": 127.08, "t1": 128.40,
        "x": 250, "y": 390, "lado": 260,
        "texto": "Castigarte sin comer",
        "detras": true,
        "img": "../_flow/nuevas/plato-dieta.cut.png",
        "marca": "no", "t_marca": 127.30
      },
      {
        "tipo": "tarjeta",
        "t0": 128.44, "t1": 130.10,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Rutina normal",
        "detras": true,
        "emoji": "🔁",
        "marca": "si", "t_marca": 129.12
      },
      {
        "tipo": "calendario",
        "desenfoca": true, "grid": true, "claro": true,
        "t0": 151.63, "t1": 155.96,
        "y": 760, "ancho": 860,
        "dias": 7,
        "emoji": "🥗",
        "titulo": "Tu semana",
        "t_llenar": [151.70, 152.20],
        "por_dia": {
          "5": {"img": "../_flow/nuevas/pizza.cut.png", "t": 152.30},
          "6": {"emoji": "🍔", "t": 153.49},
          "7": {"emoji": "🍩", "t": 154.05}
        },
        "orbita": [
          {"emoji": "✅", "texto": "Una cena", "x": 300, "y": 1130, "lado": 210, "t": 152.40},
          {"emoji": "❌", "texto": "Lo que viene después", "x": 780, "y": 1130, "lado": 210, "t": 154.61}
        ]
      },
      {
        "tipo": "tarjeta",
        "t0": 192.71, "t1": 195.10,
        "x": 250, "y": 390, "lado": 260,
        "texto": "Vida social",
        "detras": true,
        "img": "../_flow/nuevas/vino.cut.png",
        "marca": "si", "t_marca": 194.07
      },
      {
        "tipo": "tarjeta",
        "t0": 193.51, "t1": 195.10,
        "x": 830, "y": 390, "lado": 260,
        "texto": "Tu cuerpo",
        "detras": true,
        "img": "../_flow/v3/mancuerna.cut.png",
        "marca": "si", "t_marca": 194.07
      },
      {
        "tipo": "cta",
        "t0": 241.64, "t_clic": 242.04,
        "y": 250,
        "boton": "Seguir",
        "boton_hecho": "Siguiendo ✓"
      }
    ],
    "musica": "phoenix-1901-instrumental-hq.mp3",
    "musica_desde": 0,
    "stopdowns": [150.20],
    "eventos_extra": [
      {"t": 21.90, "type": "riser", "len": 0.6},
      {"t": 47.90, "type": "riser", "len": 0.5},
      {"t": 85.50, "type": "riser", "len": 0.5},
      {"t": 104.21, "type": "hit", "g": 0.8},
      {"t": 121.64, "type": "riser", "len": 0.6},
      {"t": 152.89, "type": "hit"},
      {"t": 191.72, "type": "riser", "len": 0.6},
      {"t": 246.90, "type": "hit", "g": 0.6}
    ],
    "mg_esquinas": [
      {"img": "../_flow/nuevas/vino.cut.png", "pos": "si"},
      {"img": "../_flow/v3/balanza.cut.png", "pos": "id"}
    ],
    "mg_deco": "objetos"
  }
}
```

**Comunicado**
- Escribí el spec del vídeo #6 de Álvaro sin montar ni renderizar nada. Son 10 tramos y salen unos 54 s.
- Elegí las tomas mirando las hojas de fotogramas 01, 02, 04, 05, 07, 08 y 10. En las tomas que elegí no hay ninguna de las salidas de plano. Las hojas 03, 06 y 09 no las miré.
- Repasé a mano los tramos contra la transcripción: ninguno empieza ni termina dentro de una palabra. Hay cuatro uniones muy justas, con 1 o 2 centésimas de margen: 80,97, 86,06, 90,98 y 191,72.
- El alumno pidió las palabras destacadas en morado, y su nota manda sobre la marca propuesta. Por eso puse morado (#A259FF) y no el azul de esa marca.
- Para el resto de la nota: los subtítulos van en sf_med y las palabras clave en Sequel más grandes (también una en serif y otra en manuscrita). Hay transiciones en cada bloque y la música es Phoenix 1901.
- Mantuve el «una puta cena» porque es su forma de rematar la idea.

**Qué necesito de ti**
- Nada para seguir.
- Cuando lo revises, mira si el «puta» y la broma final («me voy, que llego tarde») encajan con la marca del alumno.

**Pendiente**
- Pasar `cortes.py`, `margenes.py` y `render_v2.sh` (incluido el paso de caras). No lo hice.
- Tampoco comprobé que el generador acepte las tarjetas con `marca: "no"` y sin `t_marca`, ni el campo `t_llenar` del calendario con esos tiempos.
- La cara no la medí: me guío por la posición de Vision. Las tarjetas van por encima de la cabeza (y 260–520). En las tomas en las que se acerca a cámara (150 s y 191 s) la cabeza sube hasta y≈512–540, así que hay que confirmarlo en los fotogramas.
- La lectura del texto sobre el fondo amarillo claro no la comprobé. Si el rótulo de arriba no se lee, hay que subir la sombra o añadir un degradado.
- Faltan imágenes reales del pan y del atracón del finde (hamburguesa, donut); de momento van con emoji. Si se generan en Flow, se cambian.