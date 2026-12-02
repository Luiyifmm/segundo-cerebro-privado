Me quedo con 15 tomas (de 288 s a unos 50 s) y meto el clip de la clienta con el antes y después. El spec de abajo no lo he montado ni renderizado.

**Qué necesito de ti:** nada para lanzarlo. Antes de entregar hay que comprobar estas cosas:
- **Silencios al final de las palabras largas.** No me dejaron medirlos con ffmpeg (la orden necesitaba permiso). En la transcripción «mantenerla» va de 5,36 a 7,20 s y puede llevar un segundo de aire. Escúchalo y recórtalo si sobra.
- **El antes y después de la clienta.** La foto ya viene metida en el bruto (de 234,5 a 237,8 s) y no se puede sacar a pantalla completa. Le he quitado los subtítulos ahí para que no la tapen.
- **Lectura del subtítulo.** Va a la altura del pecho, sobre la camiseta gris claro. No he puesto degradado ni sombra porque no pude abrir el generador para ver cómo se llaman esos campos. Mira un fotograma y súbelos si no se lee.
- **Música.** He puesto una sola pista (`phoenix-1901-instrumental-hq.mp3`) con el nombre corto. No uso el campo de varias músicas porque pide rutas completas que no he podido comprobar.

**Pendiente:** antes de renderizar, pasar `cortes.py` y `margenes.py`. Después, `render_v2.sh` (comprueba que nada tape la cara: 0 avisos o no se entrega) y `earshot critique`.

```json
{
 "direccion": {
  "formato": "Talking head educativo con lista de 3 claves + prueba social (clienta) + CTA de seguir",
  "mensaje": "Si ya bajaste y lo recuperaste, no te falta saber perder grasa: te falta saber mantenerla, y estas 3 claves lo cambian.",
  "emocion": "Identificación al principio («me pasó a mí»), alivio y confianza con las claves, y deseo con la prueba de la clienta.",
  "gancho": "La primera frase tal cual, con zoom out y su sonido, más una tarjeta de báscula con ✕ en «recuperado». Toca un dolor concreto (el rebote) en 3 s y da la vuelta con «te falta saber mantenerla», que entra con un zoom de golpe.",
  "quitar": "Todas las tomas repetidas y falsos arranques (unas 40). Fuera la toma «Te escondidas» (89–92 s), «tercera clave, la más impor…», los «Tus cenas fuera…» cortados y las tomas de «rebote» incompletas. Fuera también los huecos sin voz (48–59, 182–199 y 268–274 s), los planos en que mira al suelo o se va (284–288 s) y las pausas de más de 0,35 s.",
  "reforzar": "Cada clave con su titular de bloque y su transición. La clave 3 («la más importante») y los «12 meses» como motion graphic. Los contrastes en píldoras ✓/✕ y la prueba de la clienta (−7 kg, +5 meses) con su píldora, un impacto y una bajada de música antes.",
  "respirar": "La bajada de música justo antes de la clienta (234 s) y el cambio de bloque en la clave 3 con la pantalla de motion."
 },
 "decisiones": [
  {"t": 0.84, "recurso": "zoom out de entrada + sonido (gancho) + sub_drop", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 1.2, "recurso": "tarjeta con báscula detrás de la persona, ✕ en «recuperado»", "funcion": "identificación: el rebote", "regla": "6124-P6"},
  {"t": 4.78, "recurso": "zoom de golpe + clave serif «mantenerla»", "funcion": "reforzar el giro del gancho", "regla": "18-11-M17"},
  {"t": 10.47, "recurso": "burbujas de DM con «escribiendo…»", "funcion": "identificación: las mujeres que le escriben", "regla": "18-11-M7"},
  {"t": 22.65, "recurso": "píldoras UI ✓ «Cómo bajar» / ✕ «Lo que viene después», por encima de la cabeza", "funcion": "contrastar lo que saben con lo que les falta", "regla": "18-11-L6"},
  {"t": 59.01, "recurso": "transición + titular «Clave 1»", "funcion": "estructurar la lista y recuperar la atención", "regla": "15-11-L3"},
  {"t": 62.49, "recurso": "tarjetas plato de dieta ✕ y «Vuelve todo» ✕ + zoom en «vuelve todo»", "funcion": "explicar causa → consecuencia", "regla": "6118-P2"},
  {"t": 72.81, "recurso": "transición + titular «Clave 2» + riser", "funcion": "cambio de bloque", "regla": "15-11-L3"},
  {"t": 75.42, "recurso": "tarjetas pizza y tarta en rojo + zoom en «el viernes»", "funcion": "identificación con el atracón escondido", "regla": "6124-P3"},
  {"t": 161.84, "recurso": "motion graphic «Clave 3 · La más importante» (fondo claro, esquinas con objetos, círculo con glow)", "funcion": "subrayar que es la clave que más importa", "regla": "18-11-M3 + 18-11-M5"},
  {"t": 163.76, "recurso": "píldoras A/B ✓ dieta a tu vida / ✕ tu vida a la dieta + zoom", "funcion": "contrastar", "regla": "6118-P2"},
  {"t": 167.54, "recurso": "píldoras UI con emoji para cenas fuera, trabajo y horarios", "funcion": "ilustrar los ejemplos que nombra", "regla": "18-11-L8"},
  {"t": 179.1, "recurso": "motion graphic «12 meses» con órbita «Seguimiento diario»", "funcion": "presentar su método con la cifra como centro de atención", "regla": "18-11-M4"},
  {"t": 215.04, "recurso": "píldoras Bajar: rápido / Mantenerlo: lo que cuesta", "funcion": "reforzar la tesis del vídeo", "regla": "18-11-L6"},
  {"t": 234.05, "recurso": "toma de la clienta con su antes/después (ya en el bruto) + bajada de música + impacto + píldora «−7 kg · +5 meses», sin subtítulos", "funcion": "prueba social (pedido expreso del alumno)", "regla": "nota del alumno + 18-11-M16"},
  {"t": 263.33, "recurso": "transición + riser en «Si lo piensas» + tarjetas Rebote ✕ / Vivir después ✓", "funcion": "explicar la causa real del rebote", "regla": "15-11-L3"},
  {"t": 280.41, "recurso": "CTA con foto de perfil y botón Seguir → Siguiendo", "funcion": "convertir", "regla": "18-11-L4"},
  {"t": 0, "recurso": "claves en morado #A259FF, letra sequel a 84 px (relleno sf_med a 44 px), rojo para lo negativo", "funcion": "palabras destacadas en morado y más grandes (pedido del alumno)", "regla": "nota del alumno + 6124-P3"},
  {"t": 0, "recurso": "música phoenix-1901 (una sola pista; se mezcla al nivel por defecto de la regla de sonido)", "funcion": "energía constante para retener", "regla": "nota del alumno + 18-11-M16"}
 ],
 "faltan_imagenes": [
  "Foto del antes/después de la clienta en archivo aparte para sacarla a pantalla completa (ahora solo está metida en el bruto, en la mitad de abajo)",
  "Foto real de cenas fuera / oficina / reloj para la clave 3 (van con emoji)",
  "Foto real de una persona en la báscula para el gancho (va con el recorte de la báscula)"
 ],
 "spec": {
  "alumno": "Álvaro Cabrera",
  "video_id": "mx06frnxro8338z6",
  "titulo_salida": "Álvaro - 3 claves para mantener la grasa perdida",
  "bruto": "bruto.mp4",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.80, 4.32],
   [4.74, 7.21],
   [10.47, 12.45],
   [21.63, 25.30],
   [59.01, 60.87],
   [61.31, 63.17],
   [63.45, 65.25],
   [72.81, 78.07],
   [161.84, 165.92],
   [167.36, 170.36],
   [179.10, 182.04],
   [214.78, 218.36],
   [234.05, 237.87],
   [263.33, 268.58],
   [278.45, 283.80]
  ],
  "marca": {
   "nombre": "Álvaro Cabrera",
   "inicial": "Á",
   "usuario": "@alvarocabrerafitness",
   "rol": "Pierde grasa y mantenla",
   "bueno": "#A259FF",
   "malo": "#FF5F57",
   "clave_font": "sequel",
   "foto": "../_perfiles/alvarocabrerafitness.jpg"
  },
  "cara_y": 0.4,
  "sub_y": 1150,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [4.78, 5.6, 1.12],
   [24.45, 25.25, 1.1],
   [64.73, 65.21, 1.12],
   [77.02, 78.03, 1.1],
   [164.92, 165.88, 1.12],
   [169.56, 170.32, 1.08],
   [217.40, 218.32, 1.1],
   [267.40, 268.54, 1.12]
  ],
  "transiciones": [59.01, 72.81, 161.84, 179.10, 214.78, 263.33, 278.45],
  "frases": [
   "@0.84|Si tú ya has *bajado de peso*",
   "y la has *!recuperado,*",
   "no hace falta saber perder grasa.",
   "@4.78|Te falta saber *&mantenerla.*",
   "@10.51|Y esto lo veo cada semana",
   "con las mujeres que me escriben.",
   "@21.67|Saben perfectamente *cómo bajar,*",
   "lo que nadie les ha enseñado",
   "es *!lo que viene después.*",
   "@59.05|*Clave número 1.*",
   "No bajes *!pasando hambre.*",
   "@61.35|Si para perder grasa",
   "tienes que comer *!poquísimo,*",
   "@63.49|en cuanto sueltes un poco,",
   "*!vuelve todo.*",
   "@72.85|*Clave número 2.*",
   "No te prohíbas *lo que te gusta.*",
   "@75.30|Lo prohibido es al final",
   "lo que acabas comiendo",
   "*!a escondidas el viernes.*",
   "@161.88|Y la tercera clave,",
   "la *más importante.*",
   "@163.76|*Adapta la dieta a tu vida.*",
   "Y no *!tu vida a la dieta.*",
   "@167.40|Tus cenas fuera, tu trabajo,",
   "tus horarios.",
   "Todo *tiene que caber.*",
   "@179.12|Por eso yo trabajo *12 meses*",
   "con mis clientas",
   "con *seguimiento diario.*",
   "@214.82|Porque bajar se baja *rápido.*",
   "Lo que cuesta realmente",
   "es aprender a *&mantenerlo.*",
   "@234.09|Como una clienta mía",
   "que ha perdido *7 kilos*",
   "y lleva más de *5 meses manteniéndolo.*",
   "@263.37|Si lo piensas,",
   "el *!rebote* no aparece",
   "por hacer dieta.",
   "@265.90|Aparece porque nadie te ha enseñado",
   "a *vivir después de la dieta.*",
   "@278.47|Y si tú no quieres",
   "volver a empezar *!de cero* otra vez,",
   "@280.41|*sígueme en esta cuenta*",
   "porque te enseño a perder grasa,",
   "pero sobre todo *$a mantenerla.*"
  ],
  "sin_subs": [
   [10.47, 12.45],
   [161.84, 163.40],
   [179.10, 182.04],
   [234.05, 237.87]
  ],
  "elementos": [
   {
    "tipo": "tarjeta",
    "t0": 1.2, "t1": 4.3,
    "x": 800, "y": 420, "lado": 340,
    "img": "../_flow/v3/balanza.cut.png",
    "texto": "Recuperado",
    "marca": "no", "t_marca": 2.3,
    "detras": true
   },
   {
    "tipo": "dm",
    "t0": 10.47, "t1": 12.45,
    "y": 1480,
    "emoji": "👩",
    "items": [
     {"t": 10.6, "texto": "Ya bajé de peso…"},
     {"t": 11.2, "texto": "y lo he vuelto a coger"},
     {"t": 11.9, "texto": "¿me ayudas?"}
    ],
    "escribiendo": 0.3
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 25.3,
    "y": 290,
    "tam": 46,
    "items": [
     {"t": 22.65, "texto": "Cómo bajar", "marca": "si"},
     {"t": 24.71, "texto": "Lo que viene después", "marca": "no"}
    ]
   },
   {
    "tipo": "titulo",
    "t0": 59.05, "t1": 60.85,
    "y": 250,
    "linea1": "Clave 1",
    "linea2": "SIN PASAR HAMBRE",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 62.49, "t1": 65.25,
    "x": 190, "y": 420, "lado": 340,
    "img": "../_flow/nuevas/plato-dieta.cut.png",
    "texto": "Comer poquísimo",
    "marca": "no", "t_marca": 62.71,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 64.73, "t1": 65.25,
    "x": 800, "y": 420, "lado": 340,
    "emoji": "📈",
    "texto": "Vuelve todo",
    "marca": "no",
    "detras": true
   },
   {
    "tipo": "titulo",
    "t0": 72.85, "t1": 74.89,
    "y": 250,
    "linea1": "Clave 2",
    "linea2": "NO TE LO PROHÍBAS",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 75.42, "t1": 78.07,
    "x": 190, "y": 420, "lado": 340,
    "img": "../_flow/nuevas/pizza.cut.png",
    "texto": "Lo prohibido",
    "marca": "no", "t_marca": 75.6,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 77.02, "t1": 78.07,
    "x": 800, "y": 420, "lado": 340,
    "img": "../_flow/nuevas/tarta.cut.png",
    "texto": "El viernes",
    "marca": "no",
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "circulo": true,
    "t0": 161.88, "t1": 163.4,
    "x": 540, "y": 860, "lado": 380,
    "emoji": "🔑",
    "texto_arriba": "Clave 3",
    "texto": "La más importante",
    "tam": 64
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 165.92,
    "y": 290,
    "tam": 46,
    "items": [
     {"t": 163.76, "texto": "La dieta a tu vida", "marca": "si"},
     {"t": 164.92, "texto": "Tu vida a la dieta", "marca": "no"}
    ]
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 170.36,
    "y": 290,
    "tam": 46,
    "items": [
     {"t": 167.54, "texto": "Cenas fuera", "emoji": "🍽️"},
     {"t": 168.22, "texto": "Trabajo", "emoji": "💼"},
     {"t": 168.86, "texto": "Horarios", "emoji": "⏰"}
    ]
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "circulo": true,
    "t0": 179.1, "t1": 182.04,
    "x": 540, "y": 820, "lado": 380,
    "emoji": "📅",
    "texto_arriba": "Mi método",
    "texto": "12 meses",
    "tam": 72,
    "orbita": [
     {"emoji": "👩", "texto": "Con mis clientas", "x": 280, "y": 1300, "lado": 210, "t": 180.32},
     {"emoji": "✅", "texto": "Seguimiento diario", "x": 800, "y": 1300, "lado": 210, "t": 181.28}
    ]
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 218.36,
    "y": 290,
    "tam": 46,
    "items": [
     {"t": 215.04, "texto": "Bajar: rápido", "emoji": "⚡"},
     {"t": 217.52, "texto": "Mantenerlo: lo que cuesta", "marca": "si"}
    ]
   },
   {
    "tipo": "pill",
    "t0": 235.65, "t1": 237.87,
    "y": 400,
    "emoji": "📉",
    "texto": "−7 kg · +5 meses manteniéndolo",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 264.27, "t1": 268.58,
    "x": 800, "y": 420, "lado": 340,
    "img": "../_flow/v3/balanza.cut.png",
    "texto": "Rebote",
    "marca": "no", "t_marca": 264.27,
    "detras": true
   },
   {
    "tipo": "tarjeta",
    "t0": 267.48, "t1": 268.58,
    "x": 190, "y": 420, "lado": 340,
    "img": "../_flow/nuevas/plato-rico.cut.png",
    "texto": "Vivir después",
    "marca": "si",
    "detras": true
   },
   {
    "tipo": "cta",
    "t0": 280.41, "t_clic": 281.6,
    "y": 250,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   }
  ],
  "mg_esquinas": [
   {"img": "../_flow/nuevas/plato-dieta.cut.png", "pos": "si"},
   {"img": "../_flow/v3/balanza.cut.png", "pos": "id"}
  ],
  "mg_deco": "objetos",
  "musica": "phoenix-1901-instrumental-hq.mp3",
  "musica_desde": 0,
  "stopdowns": [234.05],
  "eventos_extra": [
   {"t": 0.82, "type": "sub_drop"},
   {"t": 24.7, "type": "riser", "len": 0.6},
   {"t": 64.73, "type": "hit", "g": 0.8},
   {"t": 72.85, "type": "riser", "len": 0.6},
   {"t": 161.88, "type": "riser", "len": 0.8},
   {"t": 165.22, "type": "hit", "g": 0.7},
   {"t": 179.12, "type": "magic"},
   {"t": 234.5, "type": "hit"},
   {"t": 263.37, "type": "riser", "len": 0.7},
   {"t": 267.48, "type": "hit", "g": 0.7}
  ]
 }
}
```

**Sin comprobar:**
- **Encaje de los gráficos con la persona.** Las tarjetas laterales (y 420, de 250 a 590) y las píldoras de arriba (y 290) las he colocado con las 6 muestras de cara que me diste y con las hojas, no midiendo cada fotograma.
- **Campos de los motion graphics.** No sé si el generador acepta tal cual `texto_arriba` y `circulo` en las pantallas de motion.
- **Palabras con el acento corregido.** He escrito «prohíbas» y «cero» (la transcripción pone «prohibas» y «ceo»). Si el alineador no las casa, esos subtítulos pueden salir desfasados.
- **Mensajes del DM.** «Ya bajé de peso…», «y lo he vuelto a coger» y «¿me ayudas?» son ilustrativos: él no los lee en el vídeo.