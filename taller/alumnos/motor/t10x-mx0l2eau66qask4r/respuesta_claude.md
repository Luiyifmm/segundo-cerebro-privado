**Comunicado:** el spec está listo (va abajo). Miré las tres hojas antes de decidir. El bruto trae dos cosas que la transcripción no cuenta:
- **0–5 s:** Alba quita la tapa y enseña el tupper a cámara. Es justo lo que pide su nota, así que lo uso como gancho y lo recorto a 2,4 s.
- **44–73,7 s:** imágenes suyas cocinando la lasaña (corta el calabacín, monta las capas, echa el queso, la mete al horno). No las uso: el spec que conozco no tiene b-roll de vídeo y los tramos van en orden. Sería el mejor b-roll para «lasaña de calabacín» y «tres partes», así que te lo dejo como propuesta.

No he renderizado nada. Tampoco he pasado `cortes.py`, `margenes.py` ni `caras`. Los cortes los comprobé contra la transcripción. Las posiciones las calculé con las 4 medidas de la cara y la hoja, sin medir fotograma a fotograma.

**Qué necesito de ti:** nada para lanzar el render. Si quieres usar su vídeo de cocina como b-roll, dime si el motor admite un tramo del bruto dentro de un `broll` o si lo hacemos en Premiere.

**Pendiente:**
- `cortes.py`, `margenes.py` y `render_v2.sh`, y que el paso `caras` dé 0 avisos.
- Riesgo 1: los títulos van a y = 250 y su cabeza empieza en y ≈ 363–391, así que pueden rozar el pelo. La cara no la tapan.
- Riesgo 2: el subtítulo del CTA está muy cerca de la barbilla (la cara llega a y ≈ 873 en t = 43).
- Sin verificar: «en», «tu» y «la» están marcadas «(?)» en la transcripción. Por la hoja, el sentido encaja.

```json
{
 "direccion": {
  "formato": "Serie práctica de cocina y nutrición (parte 1 de una serie): talking head con una lista de 3 pasos y CTA a la parte 2",
  "mensaje": "Un tupper bueno se monta siempre igual, en tres partes (algo que llene, proteína y la verdura que te guste), y si te apetece te lo comes y no picas.",
  "emocion": "Identificación y ganas («el mío también da pena»), seguidas de sensación de que es fácil, y curiosidad por la parte 2",
  "gancho": "Lo pide la alumna: abre la tapa hacia cámara y enseña la comida, con el título «Tuppers que NO dan pena · Parte 1», zoom out y sonido de entrada. Recorto el silencio de 5 s a 2,4 s (tapa y tupper a cámara). Después la frase de dolor, «los tuppers de los demás huelen mejor que el tuyo», cierra el gancho con un zoom en «quédate».",
  "quitar": "Los 5,3 s de silencio iniciales (quedan 2,4 s), las pausas internas de las listas (14.9→16.2, 17.7→19.4, 24.1→24.7) y la pausa de 3,2 s entre proteína y verdura (26.4→29.6). El bruto de cocina (44–73.7) queda fuera porque el spec no tiene b-roll de vídeo.",
  "reforzar": "La estructura de 3 partes con un título por bloque (1 de 3, 2 de 3, 3 de 3) y una tarjeta con imagen real para cada alimento que nombra. La frase clave «un tupper que te apetece es un tupper que te comes» va como motion graphic que junta las 3 partes. «No picas entre horas» se marca en rojo.",
  "respirar": "Tras «quédate.» (zoom y corte), en el motion graphic de la frase clave (con un stopdown antes) y en el CTA, que lleva un zoom lento y sin gráficos encima de la cara."
 },
 "decisiones": [
  {"t": 0.0, "recurso": "Tramos 0–1.5 (tapa) y 2.9–4.0 (tupper a cámara), con título «Tuppers que NO dan pena · PARTE 1», zoom out de entrada y sub_drop", "funcion": "Gancho visual pedido por la alumna: la curiosidad de ver qué hay dentro", "regla": "nota del alumno + 15-11-L4"},
  {"t": 2.9, "recurso": "Transición con golpe (hit) al enseñar el tupper", "funcion": "Recuperar la atención y marcar el «mira qué llevo»", "regla": "18-11-M16 (sonido en cada corte)"},
  {"t": 8.16, "recurso": "Zoom de golpe en «quédate»", "funcion": "Cerrar el gancho con fuerza", "regla": "15-11-L8"},
  {"t": 9.36, "recurso": "Tarjeta 🥒 «Lasaña de calabacín» a la izquierda", "funcion": "Identificar el plato (el tupper en plano queda pequeño y fuera de la zona segura)", "regla": "6124-P6"},
  {"t": 14.29, "recurso": "Títulos de bloque «1 de 3 / QUE LLENE», «2 de 3 / PROTEÍNA», «3 de 3 / VERDURA», cada uno con riser corto", "funcion": "Explicar la estructura y orientar al espectador en la lista", "regla": "15-11-L3 + 18-11-L12 (riser en cambio de bloque)"},
  {"t": 16.19, "recurso": "Tarjetas con imagen real que se sustituyen en el mismo sitio (arroz, pasta, patata, pollo, pescado, huevos, brócoli), con sonido UI en cada una", "funcion": "Ilustrar cada sustantivo; lista rápida y visual", "regla": "6124-P6 + 6887-P1"},
  {"t": 31.7, "recurso": "Zoom y tarjeta «La que te dé pena» marcada en rojo", "funcion": "Contrastar y rematar la frase con gracia", "regla": "15-11-L8 + 6124-P3"},
  {"t": 32.8, "recurso": "Motion graphic suelto (claro, rejilla, deco «objetos») con las 3 partes orbitando y el texto de la frase clave; stopdown antes", "funcion": "Reforzar la idea central y juntar los 3 pasos en un tupper", "regla": "18-11-M3 + 18-11-M4 + 18-11-M16"},
  {"t": 37.64, "recurso": "Tarjeta 🍪 «Picar entre horas» que pasa a ✕ y golpe", "funcion": "Mostrar el beneficio final como contraste", "regla": "6124-P3 + 15-11-L3"},
  {"t": 40.09, "recurso": "CTA «Seguir → Siguiendo ✓», tarjeta 🗓️ «Parte 2 · próxima semana» y zoom lento", "funcion": "Conectar con la serie y generar curiosidad por la parte 2. Sin foto de perfil porque no la hay.", "regla": "18-11-L4 (sin foto disponible)"},
  {"t": 0.0, "recurso": "Música young-folks-instrumentals (alegre, de tendencia)", "funcion": "Tono ligero de descanso de comida; recetas rápidas", "regla": "18-11-L13"}
 ],
 "faltan_imagenes": [
  "Foto real de lasaña de calabacín (Flow); mejor aún, usar su propio bruto de cocina 44–73.7 s como b-roll si el motor lo admite",
  "Pasta (Flow, croma) — de momento emoji 🍝",
  "Patata (Flow, croma) — de momento emoji 🥔",
  "Pescado (Flow, croma) — de momento emoji 🐟",
  "Verdura triste o mustia para «la que te dé pena» — de momento emoji 🥀",
  "Galletas o snack para «picar entre horas» — de momento emoji 🍪",
  "Tupper con las 3 partes para el centro del motion graphic — de momento emoji 🍱"
 ],
 "spec": {
  "alumno": "Alba Galisteo del Pino",
  "video_id": "mx0l2eau66qask4r",
  "titulo_salida": "Alba - Tuppers que no dan pena parte 1",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.0, 1.5],
   [2.9, 4.0],
   [5.22, 8.85],
   [9.26, 11.35],
   [11.55, 13.8],
   [14.15, 15.05],
   [16.08, 17.85],
   [19.35, 20.95],
   [21.48, 24.2],
   [24.62, 26.55],
   [29.5, 31.2],
   [31.6, 35.3],
   [35.66, 38.65],
   [39.95, 43.75]
  ],
  "marca": {
   "nombre": "Alba Galisteo",
   "inicial": "A",
   "usuario": "@albii_23",
   "rol": "Comer bien también en el trabajo",
   "bueno": "#2ECC71",
   "malo": "#FF453A",
   "clave_font": "poppins"
  },
  "cara_y": 0.3,
  "sub_y": 1150,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [8.16, 8.85, 1.1],
   [12.96, 13.75, 1.08],
   [31.7, 32.68, 1.12],
   [37.28, 38.6, 1.08],
   [40.09, 43.7, 1.05]
  ],
  "transiciones": [2.9, 5.22, 21.48, 29.5, 39.95],
  "frases": [
   "@5.32|Si en tu trabajo",
   "los tuppers de los demás",
   "*!huelen mejor* que el tuyo,",
   "*quédate.*",
   "@9.36|Hoy llevo *lasaña de calabacín.*",
   "@11.70|Los monto siempre igual,",
   "en *tres partes.*",
   "@14.29|Una *que llene,*",
   "@16.19|que sea una base de *arroz,*",
   "@19.45|*pasta, patata.*",
   "@21.61|Una *proteína,*",
   "ya sea *pollo,*",
   "@24.72|*pescado, huevo.*",
   "@29.62|Y la *verdura* que más te guste.",
   "@31.70|*!No la que te dé pena.*",
   "@32.80|Y un tupper que *te apetece*",
   "es un tupper *que te comes.*",
   "@35.76|Y si te lo comes *a gusto,*",
   "luego *!no picas* entre horas.",
   "@40.09|*Sígueme*",
   "que la *parte 2* todavía está mejor.",
   "Y la subo *la semana que viene.*"
  ],
  "sin_subs": [
   [0.0, 4.0],
   [32.78, 35.3]
  ],
  "elementos": [
   {
    "tipo": "titulo",
    "t0": 0.0,
    "t1": 8.85,
    "y": 250,
    "linea1": "Tuppers que NO dan pena",
    "linea2": "PARTE 1",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 9.36,
    "t1": 11.35,
    "x": 230,
    "y": 430,
    "lado": 340,
    "emoji": "🥒",
    "texto": "Lasaña de calabacín",
    "marca": "si"
   },
   {
    "tipo": "titulo",
    "t0": 14.29,
    "t1": 20.95,
    "y": 250,
    "linea1": "1 de 3",
    "linea2": "QUE LLENE",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 14.29,
    "t1": 15.05,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Que llene",
    "img": "../_flow/nuevas/plato-rico.cut.png"
   },
   {
    "tipo": "tarjeta",
    "t0": 17.25,
    "t1": 17.85,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Arroz",
    "img": "../_flow/nuevas/arroz.cut.png"
   },
   {
    "tipo": "tarjeta",
    "t0": 19.45,
    "t1": 20.15,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Pasta",
    "emoji": "🍝"
   },
   {
    "tipo": "tarjeta",
    "t0": 20.19,
    "t1": 20.95,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Patata",
    "emoji": "🥔"
   },
   {
    "tipo": "titulo",
    "t0": 21.61,
    "t1": 26.5,
    "y": 250,
    "linea1": "2 de 3",
    "linea2": "PROTEÍNA",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 23.41,
    "t1": 24.2,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Pollo",
    "img": "../_flow/nuevas/pollo.cut.png"
   },
   {
    "tipo": "tarjeta",
    "t0": 24.72,
    "t1": 25.74,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Pescado",
    "emoji": "🐟"
   },
   {
    "tipo": "tarjeta",
    "t0": 25.78,
    "t1": 26.55,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Huevo",
    "img": "../_flow/nuevas/huevos.cut.png"
   },
   {
    "tipo": "titulo",
    "t0": 29.62,
    "t1": 32.68,
    "y": 250,
    "linea1": "3 de 3",
    "linea2": "VERDURA",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 29.84,
    "t1": 31.2,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "La que más te guste",
    "img": "../_flow/nuevas/brocoli.cut.png",
    "marca": "si",
    "t_marca": 30.48
   },
   {
    "tipo": "tarjeta",
    "t0": 31.7,
    "t1": 32.68,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "La que te dé pena",
    "emoji": "🥀",
    "marca": "no",
    "t_marca": 31.75
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 32.8,
    "t1": 35.3,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "🍱",
    "texto": "Si te apetece, te lo comes",
    "tam": 58,
    "orbita": [
     {"img": "../_flow/nuevas/arroz.cut.png", "x": 220, "y": 1260, "lado": 210, "t": 33.0},
     {"img": "../_flow/nuevas/pollo.cut.png", "x": 540, "y": 1300, "lado": 210, "t": 33.24},
     {"img": "../_flow/nuevas/brocoli.cut.png", "x": 860, "y": 1260, "lado": 210, "t": 33.44}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 37.28,
    "t1": 38.65,
    "x": 230,
    "y": 430,
    "lado": 340,
    "texto": "Picar entre horas",
    "emoji": "🍪",
    "marca": "no",
    "t_marca": 37.64
   },
   {
    "tipo": "cta",
    "t0": 40.09,
    "t_clic": 40.6,
    "y": 250,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   },
   {
    "tipo": "tarjeta",
    "t0": 42.41,
    "t1": 43.75,
    "x": 230,
    "y": 560,
    "lado": 340,
    "texto": "Parte 2 · próxima semana",
    "emoji": "🗓️",
    "marca": "si"
   }
  ],
  "mg_deco": "objetos",
  "mg_esquinas": [
   {"img": "../_flow/nuevas/plato-rico.cut.png", "pos": "si"},
   {"img": "../_flow/nuevas/aguacate.cut.png", "pos": "id"}
  ],
  "musica": "young-folks-instrumentals.mp3",
  "musica_desde": 0,
  "stopdowns": [32.8],
  "eventos_extra": [
   {"t": 0.02, "type": "sub_drop"},
   {"t": 2.92, "type": "hit", "g": 0.8},
   {"t": 13.69, "type": "riser", "len": 0.6},
   {"t": 21.0, "type": "riser", "len": 0.6},
   {"t": 29.0, "type": "riser", "len": 0.6},
   {"t": 32.8, "type": "magic"},
   {"t": 37.64, "type": "hit", "g": 0.8},
   {"t": 39.5, "type": "riser", "len": 0.6}
  ]
 }
}
```