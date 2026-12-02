Comunicado: he mirado las dos hojas. Es un sketch: el entrenador (camiseta negra, libreta) dicta la dieta día a día y el cliente (gorra) obedece. Los cortes ya los hizo el alumno, así que no los toco. De 22 a 32 s el cliente asalta la nevera sin decir nada; entra el entrenador («¿Pero qué haces?») y el remate es «¿Es viernes?» (la transcripción pone «bienes»).

```json
{
 "direccion": {
  "formato": "Sketch de humor (cliente que sigue a rajatabla una dieta prohibitiva y estalla), con cortes ya hechos por el alumno",
  "mensaje": "Si la dieta te lo prohíbe todo de lunes a jueves, el viernes te comes la nevera.",
  "emocion": "Primero, agobio que va creciendo con cada prohibición. Después, la risa del asalto a la nevera, y al final identificarse («ese soy yo»).",
  "gancho": "Zoom out con su sonido en el primer segundo y título llamativo a media altura («Dieta estricta de lunes a jueves / Y LLEGA EL VIERNES…»), porque el alumno lo pide. Promete el desenlace sin contarlo. No va arriba porque ahí está la cara del entrenador.",
  "quitar": "Nada del montaje (la nota del alumno manda). Quito los subtítulos de las frases de los días porque la píldora del día ya es ese texto.",
  "reforzar": "Cada día es una píldora roja arriba: la lista de prohibiciones crece y sube la presión. Durante el asalto, la píldora «Jueves · 23:59» prepara el «¿Es viernes?». Zoom de golpe en «¿Pero qué haces?» y en el remate. La música pasa a épica cuando abre la nevera.",
  "respirar": "En el asalto a la nevera (22–32 s) solo hay imagen, música épica y una píldora. Corte de música justo antes de «¿Es viernes?» para que el remate caiga en silencio."
 },
 "decisiones": [
  {"t": 0.0, "recurso": "gancho: zoom out + sonido", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 0.1, "recurso": "titulo y=560 (0,1–3,6 s), dos niveles con remate en rojo", "funcion": "el gancho que pide el alumno; promete el viernes", "regla": "18-11-L10 (pedido del alumno) + 18-11-M5"},
  {"t": 1.75, "recurso": "pill por día (Lunes/Martes/Miércoles/Jueves) arriba, en rojo, con sin_subs en esas frases", "funcion": "acumular las prohibiciones como en un calendario; el gráfico ya es el texto", "regla": "15-11-L5 + color con sentido (6124-P3)"},
  {"t": 4.78, "recurso": "zoom 1,10 en «Vua, cómo me voy a poner»", "funcion": "subrayar la queja (primera risa)", "regla": "15-11-L8"},
  {"t": 9.75, "recurso": "transiciones en los cambios de escena 9,75 / 17,25 / 21,75", "funcion": "ritmo entre días; lo pide el alumno", "regla": "nota del alumno"},
  {"t": 21.75, "recurso": "cambio de música (funk → épica) con riser", "funcion": "cambio de emoción: el atracón como escena de película", "regla": "18-11-L13 + M14"},
  {"t": 22.2, "recurso": "pill «Jueves · 23:59» en azul de marca", "funcion": "preparar el remate «¿Es viernes?»", "regla": "15-11-L5"},
  {"t": 31.8, "recurso": "hit cuando entra el entrenador", "funcion": "golpe de giro", "regla": "15-11-L3"},
  {"t": 33.65, "recurso": "zoom 1,10 en «¿Pero qué haces?»", "funcion": "reforzar la pillada", "regla": "15-11-L8"},
  {"t": 35.95, "recurso": "stopdown + sub_drop + zoom 1,15 en «¿Es viernes?»", "funcion": "silencio antes del remate y zoom a quien lo dice", "regla": "18-11-M16 + 15-11-L8"}
 ],
 "faltan_imagenes": ["pan (foto real recortada) para la píldora del lunes", "chocolate (foto real recortada) para la del martes"],
 "spec": {
  "alumno": "Álvaro Cabrera",
  "video_id": "mwwfy0rrww6u1as8",
  "titulo_salida": "Álvaro - la dieta estricta y el viernes",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [[0.0, 37.88]],
  "marca": {
   "nombre": "Álvaro Cabrera",
   "inicial": "Á",
   "usuario": "@alvarocabrerafitness",
   "rol": "Hábitos sin dietas raras",
   "bueno": "#3A86FF",
   "malo": "#FF5F57",
   "clave_font": "sequel",
   "foto": "../_perfiles/alvarocabrerafitness.jpg"
  },
  "cara_y": 0.3,
  "sub_y": 1380,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [4.78, 5.82, 1.1],
   [33.65, 34.42, 1.1],
   [36.06, 36.6, 1.15]
  ],
  "transiciones": [9.75, 17.25, 21.75],
  "frases": [
   "@0.99|Vale.",
   "@1.75|Lunes, nada de *!pan.*",
   "@3.64|Vale.",
   "@4.78|Vua, cómo me voy a *!poner.*",
   "@5.66|Vua.",
   "@6.46|Martes, nada de *!chocolate.*",
   "@7.98|Vale.",
   "@10.72|No.",
   "@11.48|Miércoles, nada de *!salir a cenar*",
   "fuera con amigos.",
   "@15.34|Les digo que *!no.*",
   "@18.33|Eso es.",
   "@19.23|Jueves, *manzana* para cenar.",
   "@33.65|¿Pero qué *!haces?*",
   "@36.06|¿Es *viernes?*"
  ],
  "sin_subs": [
   [1.75, 3.62],
   [6.46, 7.97],
   [11.48, 13.52],
   [19.23, 20.85]
  ],
  "elementos": [
   {"tipo": "titulo", "t0": 0.1, "t1": 3.6, "y": 560, "linea1": "Dieta estricta de lunes a jueves", "linea2": "Y LLEGA EL VIERNES…", "col": "malo"},
   {"tipo": "pill", "t0": 1.75, "t1": 4.7, "y": 300, "emoji": "🍞", "texto": "Lunes · nada de pan", "col": "malo"},
   {"tipo": "pill", "t0": 6.46, "t1": 9.7, "y": 300, "emoji": "🍫", "texto": "Martes · nada de chocolate", "col": "malo"},
   {"tipo": "pill", "t0": 11.48, "t1": 17.2, "y": 300, "emoji": "🍽️", "texto": "Miércoles · nada de cenar fuera", "col": "malo"},
   {"tipo": "pill", "t0": 19.23, "t1": 21.7, "y": 300, "emoji": "🍏", "texto": "Jueves · manzana para cenar", "col": "malo"},
   {"tipo": "pill", "t0": 22.2, "t1": 25.0, "y": 300, "emoji": "🕛", "texto": "Jueves · 23:59", "col": "bueno"}
  ],
  "musicas": [
   {"archivo": "divkid-parisian-funk.mp3", "desde": 0, "t0": 0, "cruce": 1.0},
   {"archivo": "epic-and-dramatic-trailer-music.mp3", "desde": 0, "t0": 21.75}
  ],
  "stopdowns": [35.95],
  "eventos_extra": [
   {"t": 21.0, "type": "riser", "len": 0.75},
   {"t": 31.8, "type": "hit"},
   {"t": 33.2, "type": "riser", "len": 0.45},
   {"t": 36.06, "type": "sub_drop"}
  ]
 }
}
```

Qué necesito de ti: nada para lanzarlo. Si lo revisas, mira sobre todo estas tres cosas:
- el «No.» de 10,72 s;
- la entrada de la música épica;
- dónde caen las transiciones.

Pendiente (no comprobado):
- **Cambios de escena:** no pude medirlos con ffmpeg (no me dieron permiso). Las transiciones en 9,75 / 17,25 / 21,75 s están calculadas a ojo con la hoja, con un margen de ±0,25 s. Hay que mirarlas con `muestra.py` antes del render.
- **Caras:** las tengo calculadas a ojo con la hoja. Las píldoras van a y=300 para no tapar al entrenador, el título a y=560 y los subtítulos a 1380. Falta pasar `margenes.py`, `cortes.py` y el paso `caras`.
- **«No.» de 10,72 s:** no lo escuché. Puede que diga «Bueno».
- **«¿Es viernes?»:** la transcripción pone «bienes». Lo corregí por el contexto.
- **Arranque:** el vídeo empieza en 0,0 s, con 1 s de acción antes de la primera palabra. Lo dejo así porque el alumno dio los cortes por buenos, y eso choca con la regla 18-11-M13.
- **Música épica:** no comprobé que suene fuerte desde el segundo 0 (`desde: 0`).
- **Píldoras de pan y chocolate:** llevan emoji. Lo apunto en `faltan_imagenes`.
- **Mezcla:** falta pasar `earshot critique`.