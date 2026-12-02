He mirado las tres hojas de fotogramas. Bash no tenía permiso, así que no pude medir el fotograma exacto del cambio de plano de la mano a la cara (está entre 2,0 y 2,5 s) ni pasar `cortes.py` ni `margenes.py`. Los tiempos y las posiciones los he comprobado a mano con la transcripción y las coordenadas de la cara.

```json
{
 "direccion": {
  "formato": "Talking head educativo de lista (problema → giro → 3 claves → cierre → CTA), fitness/hábitos",
  "mensaje": "No dejas el plan por falta de fuerza de voluntad: lo dejas porque no encaja con tu vida, y un plan que encaja tiene 3 cosas.",
  "emocion": "Identificación y alivio («no eres tú») que pasa a confianza («se diseña»)",
  "gancho": "Lo pidió la alumna: plano de Alba levantando la mano en señal de stop con «Deja de intentar ser disciplinada» y zoom out con sonido. Rompe la creencia del espectador antes de que hable. Justo después, un calendario donde el lunes va a tope y el miércoles ya lo has dejado: la mayoría se ve ahí.",
  "quitar": "Todas las pausas de más de 0,4 s, en las que Alba mira abajo o a un lado entre frases (a 7,98, 10,03, 14,91, 18,91, 22,59, 28,75, 31,51, 33,0, 38,5, 39,8, 48,95, 53,57, 56,03, 60,77, 63,0, 64,94, 66,51), y los 0,3 s vacíos del principio",
  "reforzar": "La tesis («tu plan no encaja con tu vida»), el contraste 40 h de trabajo frente a 3 h libres, las 3 claves con su título, un par A/B en cada clave y el giro «Esto no es disciplina, es organización» como gráfico a pantalla completa",
  "respirar": "En «Porque cuando un plan encaja en tu vida… / No necesitas obligarte cada día» (59–63 s) solo hay subtítulos, un zoom lento y la cara de Alba, sin gráficos. Hay un silencio de música justo antes de «Esto no es disciplina»."
 },
 "decisiones": [
  {"t": 0.3, "recurso": "Plano de stop con título «Deja de intentar / SER DISCIPLINADA» y zoom out con sonido", "funcion": "gancho: rompe la creencia; lo pide la alumna", "regla": "nota del alumno > 15-11-L4"},
  {"t": 2.5, "recurso": "Calendario semanal: lunes 🔥, martes 👍, miércoles ❌", "funcion": "identificación: el espectador ve su propia semana", "regla": "15-11-L5 (tarjetas tipo interfaz)"},
  {"t": 9.25, "recurso": "Tarjeta 🪫 «Fuerza de voluntad» que se marca ✕ en «no eres tú»", "funcion": "contrastar: quita la culpa", "regla": "6124-P6 / 6124-P3"},
  {"t": 13.55, "recurso": "Tarjeta 🧩 «Tu plan no encaja», golpe de zoom y hit en «encaja»", "funcion": "reforzar la tesis", "regla": "18-11-M16"},
  {"t": 16.6, "recurso": "Tarjeta 💼 «40 h a la semana», luego 🥱 «Reventada» con zoom", "funcion": "identificación", "regla": "18-11-M11"},
  {"t": 25.75, "recurso": "Tarjeta ⏳ «3 h libres al día» que se marca ✕ en «no nos sirve»", "funcion": "contrastar con las 40 h", "regla": "6118-P2"},
  {"t": 29.9, "recurso": "Motion graphic suelto con 3 objetos en órbita (kettlebell, plato, 🔧)", "funcion": "explicar: anuncia las 3 claves", "regla": "18-11-M4 + 18-11-M3 (objetos)"},
  {"t": 32.8, "recurso": "Título «Clave 1/2/3» con riser en cada cambio de bloque", "funcion": "estructura y recuperar la atención", "regla": "15-11-L3"},
  {"t": 35.4, "recurso": "Pares A/B: kettlebell «20-30 min» ✓ frente a 🕐 «Hora y media» ✕; plato «Una comida para todos» ✓ frente a 🍽️ «Dos menús» ✕", "funcion": "contrastar", "regla": "6118-P2 / 6124-P3"},
  {"t": 50.5, "recurso": "Tarjeta 🔧 «Ajuste cuando se tuerza»", "funcion": "explicar la clave 3", "regla": "6124-P6"},
  {"t": 54.16, "recurso": "Silencio de música y motion graphic con círculo: «Esto no es disciplina» / «ES ORGANIZACIÓN»", "funcion": "reforzar el giro como centro de atención", "regla": "18-11-M5 + 18-11-M16"},
  {"t": 58.2, "recurso": "Zoom de golpe y hit en «se diseña» (en serif)", "funcion": "emocionar con el remate", "regla": "15-11-L8 / 18-11-M17"},
  {"t": 63.5, "recurso": "CTA sin foto con el botón «Mensaje», que pasa a «Guía ✓»", "funcion": "conectar", "regla": "18-11-L4 (no hay foto)"}
 ],
 "faltan_imagenes": [
  "Foto de perfil de @albii_23 para el CTA",
  "Llave inglesa o agenda con ajustes (clave 3): uso el emoji 🔧",
  "Reloj de arena o reloj de pared (3 h / hora y media): uso emojis",
  "Maletín u oficina (40 h): uso el emoji 💼"
 ],
 "spec": {
  "alumno": "Alba Galisteo del Pino",
  "video_id": "mwwhfasfii3kzq6a",
  "titulo_salida": "Alba - deja de intentar ser disciplinada",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.3, 2.05],
   [2.5, 3.62],
   [4.26, 5.12],
   [5.64, 8.08],
   [8.62, 10.15],
   [10.92, 15.03],
   [15.78, 19.03],
   [20.06, 22.72],
   [23.88, 28.87],
   [29.9, 31.63],
   [32.76, 33.1],
   [34.03, 38.62],
   [39.53, 39.92],
   [41.93, 46.56],
   [47.33, 49.07],
   [50.32, 53.69],
   [54.16, 56.15],
   [56.98, 60.89],
   [61.47, 63.12],
   [63.43, 65.04],
   [65.33, 66.58],
   [67.3, 69.85]
  ],
  "marca": {
   "nombre": "Alba Galisteo",
   "inicial": "A",
   "usuario": "@albii_23",
   "rol": "Entrenadora · planes que encajan con tu vida",
   "bueno": "#34C759",
   "malo": "#FF453A",
   "clave_font": "montserrat"
  },
  "sub_y": 1470,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [13.55, 14.91, 1.12],
   [22.09, 22.72, 1.1],
   [27.57, 28.8, 1.1],
   [48.09, 49.0, 1.12],
   [58.2, 58.85, 1.12],
   [61.56, 63.05, 1.06]
  ],
  "transiciones": [2.5, 15.78, 34.03, 41.93, 50.32, 63.43],
  "frases": [
   "@2.54|Empiezas el lunes *a tope,*",
   "el martes *bien*",
   "y el miércoles ya lo has *!dejado.*",
   "@7.42|Y piensas,",
   "es que no tengo *!fuerza de voluntad.*",
   "@11.01|Y no,",
   "el problema *no eres tú.*",
   "Es que tu plan *!no encaja con tu vida.*",
   "@15.87|Yo trabajo *40 horas* a la semana,",
   "como casi todo el mundo.",
   "@20.15|Y pues llego a casa",
   "igual que tú, *!reventada.*",
   "@23.97|Así que un plan pensado",
   "para alguien con *3 horas libres* al día",
   "*!no nos sirve* ni a ti ni a mí.",
   "@29.99|Un plan que encaja tiene *3 cosas.*",
   "@32.85|1.",
   "@34.12|Entrenos que caben *en tu día.*",
   "20-30 minutos,",
   "nada de *!hora y media.*",
   "@39.62|2.",
   "@42.02|*Comida normal.*",
   "Que cocinas una vez",
   "y come *toda la casa.*",
   "Nada de hacer *!dos menús.*",
   "@47.42|Y 3. El *más importante.*",
   "@50.41|Que alguien *lo ajuste*",
   "cuando tu semana se tuerza.",
   "Porque *!se va a torcer.*",
   "@54.25|Esto no es *!disciplina,*",
   "es *organización.*",
   "@57.07|La constancia *!no se tiene,*",
   "*&se diseña.*",
   "@59.03|Porque cuando un plan",
   "*encaja en tu vida...*",
   "@61.56|No necesitas *!obligarte* cada día.",
   "@63.52|Si quieres un plan",
   "que *encaje en tu vida,*",
   "@65.41|*escríbeme por mensaje*",
   "y te envío *mi guía gratis.*",
   "@68.99|*$Semana sin tiempo.*"
  ],
  "sin_subs": [
   [0.3, 2.05],
   [2.5, 7.12],
   [29.9, 31.63],
   [32.76, 33.1],
   [39.53, 39.92],
   [54.16, 56.15]
  ],
  "elementos": [
   {
    "tipo": "titulo",
    "t0": 0.3,
    "t1": 2.05,
    "y": 250,
    "linea1": "Deja de intentar",
    "linea2": "SER DISCIPLINADA",
    "col": "malo"
   },
   {
    "tipo": "calendario",
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 2.5,
    "t1": 7.12,
    "y": 760,
    "ancho": 860,
    "dias": 7,
    "emoji": "💪",
    "titulo": "Tu semana",
    "por_dia": {
     "1": {"emoji": "🔥", "t": 2.85},
     "2": {"emoji": "👍", "t": 4.5},
     "3": {"emoji": "❌", "t": 6.68}
    },
    "orbita": [
     {"emoji": "🔥", "texto": "Lunes a tope", "x": 300, "y": 1130, "lado": 210, "t": 3.3},
     {"emoji": "🏳️", "texto": "Miércoles: lo dejas", "x": 780, "y": 1130, "lado": 210, "t": 6.68}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 9.25,
    "t1": 13.05,
    "x": 760,
    "y": 410,
    "lado": 340,
    "emoji": "🪫",
    "texto": "Fuerza de voluntad",
    "marca": "no",
    "t_marca": 12.57,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 13.55,
    "t1": 15.0,
    "x": 320,
    "y": 410,
    "lado": 340,
    "emoji": "🧩",
    "texto": "Tu plan no encaja",
    "marca": "no",
    "t_marca": 14.03,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 16.6,
    "t1": 19.0,
    "x": 760,
    "y": 410,
    "lado": 340,
    "emoji": "💼",
    "texto": "40 h a la semana",
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 21.2,
    "t1": 22.72,
    "x": 320,
    "y": 410,
    "lado": 340,
    "emoji": "🥱",
    "texto": "Reventada",
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 25.75,
    "t1": 28.85,
    "x": 760,
    "y": 410,
    "lado": 340,
    "emoji": "⏳",
    "texto": "3 h libres al día",
    "marca": "no",
    "t_marca": 27.69,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 29.9,
    "t1": 31.63,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "🧩",
    "texto": "Un plan que encaja",
    "tam": 58,
    "orbita": [
     {"img": "../_flow/v3/kettlebell.cut.png", "x": 220, "y": 1260, "lado": 210, "t": 30.55},
     {"img": "../_flow/nuevas/plato-rico.cut.png", "x": 540, "y": 1300, "lado": 210, "t": 30.95},
     {"emoji": "🔧", "x": 860, "y": 1260, "lado": 210, "t": 31.3}
    ]
   },
   {
    "tipo": "titulo",
    "t0": 32.8,
    "t1": 35.3,
    "y": 250,
    "linea1": "Clave 1",
    "linea2": "ENTRENOS CORTOS",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 35.4,
    "t1": 38.6,
    "x": 760,
    "y": 410,
    "lado": 340,
    "img": "../_flow/v3/kettlebell.cut.png",
    "texto": "20-30 min",
    "marca": "si",
    "t_marca": 37.0,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 37.8,
    "t1": 38.6,
    "x": 320,
    "y": 410,
    "lado": 340,
    "emoji": "🕐",
    "texto": "Hora y media",
    "marca": "no",
    "t_marca": 38.1,
    "detras": true
   },
   {
    "tipo": "titulo",
    "t0": 39.6,
    "t1": 42.75,
    "y": 250,
    "linea1": "Clave 2",
    "linea2": "COMIDA NORMAL",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 43.0,
    "t1": 46.5,
    "x": 760,
    "y": 410,
    "lado": 340,
    "img": "../_flow/nuevas/plato-rico.cut.png",
    "texto": "Una comida para todos",
    "marca": "si",
    "t_marca": 44.6,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 45.9,
    "t1": 46.5,
    "x": 320,
    "y": 410,
    "lado": 340,
    "emoji": "🍽️",
    "texto": "Dos menús",
    "marca": "no",
    "t_marca": 46.12,
    "detras": true
   },
   {
    "tipo": "titulo",
    "t0": 47.5,
    "t1": 50.35,
    "y": 250,
    "linea1": "Clave 3 · la más importante",
    "linea2": "QUE TE LO AJUSTEN",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 50.5,
    "t1": 53.65,
    "x": 760,
    "y": 410,
    "lado": 340,
    "emoji": "🔧",
    "texto": "Ajuste cuando se tuerza",
    "marca": "si",
    "t_marca": 53.21,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "circulo": true,
    "t0": 54.16,
    "t1": 56.15,
    "x": 540,
    "y": 860,
    "lado": 380,
    "emoji": "🗂️",
    "texto_arriba": "Esto no es disciplina",
    "texto": "ES ORGANIZACIÓN",
    "tam": 64
   },
   {
    "tipo": "cta",
    "t0": 63.5,
    "t_clic": 65.6,
    "y": 250,
    "boton": "Mensaje",
    "boton_hecho": "Guía ✓"
   }
  ],
  "mg_esquinas": [
   {"img": "../_flow/v3/kettlebell.cut.png", "pos": "si"},
   {"img": "../_flow/nuevas/plato-rico.cut.png", "pos": "id"}
  ],
  "mg_deco": "objetos",
  "eventos_extra": [
   {"t": 2.3, "type": "riser", "len": 0.4},
   {"t": 14.03, "type": "hit", "g": 0.8},
   {"t": 22.09, "type": "hit", "g": 0.7},
   {"t": 27.69, "type": "hit", "g": 0.8},
   {"t": 29.4, "type": "riser", "len": 0.6},
   {"t": 32.4, "type": "riser", "len": 0.4},
   {"t": 39.2, "type": "riser", "len": 0.4},
   {"t": 47.0, "type": "riser", "len": 0.6},
   {"t": 55.43, "type": "hit"},
   {"t": 58.37, "type": "hit", "g": 0.8},
   {"t": 63.1, "type": "riser", "len": 0.5}
  ],
  "stopdowns": [54.16],
  "musica": "luminary-joel-sunny-tiktok-version.mp3",
  "musica_desde": 0
 }
}
```

**Comunicado**
- El vídeo empieza con el plano de stop y el texto que pidió Alba. Su nota manda sobre la regla de «arrancar en la primera palabra».
- Para lo que pidió de los cortes y de cuando mira abajo, he quitado todas las pausas de más de 0,4 s. Las veces que mira abajo o a un lado caen en esos huecos.
- Las 3 claves llevan cada una su título y un par A/B con ✓ y ✕.
- El giro «Esto no es disciplina, es organización» va como gráfico a pantalla completa, con un silencio de música justo antes.
- No hay marca de Alba, así que he usado colores con sentido: verde para lo correcto y rojo para lo negativo.

**Qué necesito de ti**
Nada para lanzar el render. Si tienes la foto de perfil de @albii_23, súmala al CTA (`marca.foto`).

**Pendiente / no comprobado**
- Sin Bash no pude medir el fotograma exacto del cambio de plano entre 2,0 y 2,5 s. El tramo del stop acaba en 2,05 y el siguiente empieza en 2,50: si el cambio cae fuera de ese margen, pueden colarse unos fotogramas del plano equivocado. Hay que mirarlo con `muestra.py`.
- `cortes.py`, `margenes.py` y el paso `caras` siguen sin pasar.
- Dentro de las frases puede quedar alguna mirada hacia abajo o a un lado (hacia 20 s y 24,5–25,5 s). No se puede cortar sin perder texto.
- No sé si el calendario funciona sin `t_llenar`, ni si la tarjeta `suelta` admite `texto_arriba` junto con `circulo`. Hay que comprobarlo en la muestra.
- No he escuchado la música elegida (luminary, versión de TikTok).