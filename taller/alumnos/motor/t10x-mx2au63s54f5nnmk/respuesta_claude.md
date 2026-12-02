**Comunicado:** he decidido la edición. Abajo va el spec completo, junto a la dirección y la justificación de cada decisión. El vídeo baja de 83 s a unos 42 s. Quito los tiempos muertos de cocina, la frase del orégano (la transcripción sale rota) y el logo de CapCut del final (81–83 s).

**Pendiente / NO VERIFICADO:**
- No he escuchado nada. «Llegar» (7,46 s) puede ser «Acabo de llegar», y «inflatado» lo he escrito como «emplatado». Hay que confirmar los dos de oído.
- No sé si en las tomas sin transcripción (14–17 s, 45 s) dice algo. Puede haber voz que no salió transcrita.
- La cocina es muy clara. No he puesto degradado bajo los subtítulos porque no conozco los nombres exactos de esas claves del spec. Hay que comprobar en la hoja que se leen.
- Hay que pasar `cortes.py`, `margenes.py` y el paso `caras`.

```json
{
 "direccion": {
  "formato": "Receta contrarreloj (POV de un día real) con cierre a cámara y CTA",
  "mensaje": "Cenar sano después del trabajo no es cuestión de voluntad: con la cena decidida, 10 minutos bastan.",
  "emocion": "Identificación (llego reventada, con el bolso puesto) → ritmo y satisfacción viéndola cocinar → alivio («nos han sobrado 2 minutos y medio») → ganas de pedir el plan.",
  "gancho": "Lo que pide la nota: Alba entra con el bolso y enseña el temporizador a 10:00, con el texto «Cena en 10 minutos / con el bolso puesto». Le añado un zoom out de entrada con sub-drop. El reloj a la vista plantea el reto en menos de 3 s.",
  "quitar": "La entrada larga (0–3,4 s), el tramo en que coge el móvil (4,5–5,9 s), las esperas de cocción sin voz, la búsqueda del orégano (26,5–36,7 s, con la frase mal transcrita), la mayor parte del enrollado, el manoseo del móvil (61,5–63 s) y el logo de CapCut (81+ s). Resultado: unos 42 s, por debajo de 1 min, como pide la nota.",
  "reforzar": "Cada ingrediente con su tarjeta cuando lo nombra (o lo pone): ordena la receta. La prueba final (el móvil con 02:26) con zoom de golpe y una píldora verde. En la reflexión, contraste en color: voluntad en rojo, «decidida» en verde.",
  "respirar": "Un stopdown justo antes de la reflexión (67,75 s) para separar la carrera de la idea. La toma del plato emplatado (58,3 s) queda limpia, sin tarjetas."
 },
 "decisiones": [
  {"t": 3.4, "recurso": "zoom out de entrada + sub-drop", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 3.4, "recurso": "título «Cena en 10 minutos / CON EL BOLSO PUESTO»", "funcion": "gancho literal pedido por la alumna (la nota manda sobre 18-11-L10)", "regla": "nota del alumno"},
  {"t": 5.95, "recurso": "corte directo al temporizador a 10:00 a cámara", "funcion": "plantear el reto (el reloj es la promesa)", "regla": "nota del alumno"},
  {"t": 9.94, "recurso": "zoom de golpe + hit en «el tiempo empieza ya»", "funcion": "salida de la carrera, reforzar", "regla": "15-11-L3 / 18-11-L12"},
  {"t": 13.62, "recurso": "tarjeta con foto real de huevos (arriba a la derecha, lejos de la cabeza)", "funcion": "explicar el ingrediente", "regla": "6124-P6 / 18-11-L1"},
  {"t": 16.9, "recurso": "inserto de 1,5 s de manos en la sartén", "funcion": "ritmo, mostrar el proceso sin voz", "regla": "18-11-M11"},
  {"t": 42.19, "recurso": "tarjeta 🍅 Tomate (no hay foto)", "funcion": "explicar el ingrediente", "regla": "6124-P6"},
  {"t": 45.3, "recurso": "inserto del jamón + tarjeta 🥓 Jamón york", "funcion": "explicar un paso que no se dice en voz", "regla": "6124-P6"},
  {"t": 51.35, "recurso": "tarjeta 🧀 Queso (la foto de queso que hay es una tarrina: no sirve)", "funcion": "explicar el ingrediente", "regla": "6124-P6"},
  {"t": 58.38, "recurso": "zoom de golpe al plato + magic", "funcion": "deseo, plato terminado como protagonista", "regla": "16-11-L11"},
  {"t": 63.94, "recurso": "zoom al móvil con 02:26 + píldora verde «Sobran 2:30» + hit, sin subtítulos", "funcion": "la prueba del reto; el verde marca el logro", "regla": "16-11-L11 / 6124-P3"},
  {"t": 67.75, "recurso": "stopdown + transición + riser", "funcion": "cambio de bloque: de la carrera a la reflexión", "regla": "18-11-M16"},
  {"t": 69.44, "recurso": "claves de color: «reventada» y «voluntad» en rojo, «decidida» en verde; zoom de golpe en el remate", "funcion": "contrastar la falsa causa con la real", "regla": "6124-P3 / 15-11-L8"},
  {"t": 72.99, "recurso": "píldora ⏱️ 10 minutos por encima de la cabeza", "funcion": "reforzar la cifra de la promesa", "regla": "18-11-M5"},
  {"t": 75.53, "recurso": "CTA con botón Mensaje → PLAN ✓ (sin foto: no hay)", "funcion": "conversión", "regla": "18-11-L4 (sin foto disponible)"}
 ],
 "faltan_imagenes": [
  "Tomate en rodajas (foto real, croma): ahora va con emoji 🍅",
  "Lonchas de jamón york (foto real): ahora va con emoji 🥓",
  "Loncha de queso (la de la biblioteca es una tarrina de queso fresco): ahora va con emoji 🧀",
  "Foto de perfil de @albii_23 para el CTA"
 ],
 "spec": {
  "alumno": "Alba Galisteo del Pino",
  "video_id": "mx2au63s54f5nnmk",
  "titulo_salida": "Alba - cena en 10 minutos con el bolso puesto",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "hdr": true,
  "tiempos": "bruto",
  "version": "v3",
  "tramos": [
   [3.4, 4.5],
   [5.95, 7.25],
   [7.4, 12.12],
   [12.78, 14.2],
   [16.9, 18.4],
   [22.95, 26.2],
   [36.7, 39.05],
   [40.98, 43.6],
   [45.3, 46.5],
   [50.45, 55.0],
   [58.3, 59.6],
   [60.45, 61.45],
   [62.95, 64.95],
   [67.75, 80.7]
  ],
  "marca": {
   "nombre": "Alba Galisteo",
   "inicial": "A",
   "usuario": "@albii_23",
   "rol": "Cenas sanas sin excusas",
   "bueno": "#34C759",
   "malo": "#FF453A",
   "clave_font": "montserrat"
  },
  "cara_y": 0.5,
  "sub_y": 1380,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [9.94, 10.9, 1.12],
   [58.38, 59.6, 1.12],
   [63.94, 64.95, 1.1],
   [70.23, 71.6, 1.12]
  ],
  "transiciones": [7.4, 36.7, 58.3, 67.75],
  "frases": [
   "@7.46|Llegar de trabajar,",
   "ni me he quitado *el bolso,*",
   "así que *el tiempo empieza ya.*",
   "Sartén al fuego,",
   "@12.84|batimos *los huevos*",
   "@23.03|y lo echamos a la *sartén.*",
   "@36.79|Cortamos un trozo de la *tortilla.*",
   "@41.07|Le ponemos las rodajitas de *tomate.*",
   "@50.55|Le ponemos una lonchita de *queso*",
   "y enrollamos.",
   "@58.38|Y así queda *emplatado.*",
   "@60.52|Y nos han *sobrado*",
   "@63.94|2 minutos y medio.",
   "@67.84|Cuando llegas *!reventada*",
   "no te falta *!voluntad,*",
   "te falta tener la cena *decidida.*",
   "Cuando sabes qué vas a cenar,",
   "*10 minutos* te bastan",
   "para *cenar bien.*",
   "¿Quieres *7 cenas así*",
   "con su *lista de la compra?*",
   "Escribe por mensaje *PLAN*",
   "y te las mando."
  ],
  "sin_subs": [
   [62.95, 64.95]
  ],
  "elementos": [
   {
    "tipo": "titulo",
    "t0": 3.4,
    "t1": 7.25,
    "y": 250,
    "linea1": "Cena en 10 minutos",
    "linea2": "CON EL BOLSO PUESTO",
    "col": "bueno"
   },
   {
    "tipo": "tarjeta",
    "t0": 13.62,
    "t1": 18.4,
    "x": 780,
    "y": 450,
    "lado": 340,
    "texto": "Huevos",
    "img": "../_flow/nuevas/huevos.cut.png"
   },
   {
    "tipo": "tarjeta",
    "t0": 42.19,
    "t1": 43.6,
    "x": 780,
    "y": 450,
    "lado": 340,
    "texto": "Tomate",
    "emoji": "🍅"
   },
   {
    "tipo": "tarjeta",
    "t0": 45.35,
    "t1": 46.5,
    "x": 780,
    "y": 450,
    "lado": 340,
    "texto": "Jamón york",
    "emoji": "🥓"
   },
   {
    "tipo": "tarjeta",
    "t0": 51.35,
    "t1": 53.6,
    "x": 780,
    "y": 450,
    "lado": 340,
    "texto": "Queso",
    "emoji": "🧀"
   },
   {
    "tipo": "pill",
    "t0": 63.94,
    "t1": 64.95,
    "y": 420,
    "emoji": "⏱️",
    "texto": "Sobran 2:30",
    "col": "bueno"
   },
   {
    "tipo": "pill",
    "t0": 72.99,
    "t1": 75.05,
    "y": 450,
    "emoji": "⏱️",
    "texto": "10 minutos",
    "col": "bueno"
   },
   {
    "tipo": "cta",
    "t0": 75.53,
    "t_clic": 79.48,
    "y": 250,
    "boton": "Mensaje",
    "boton_hecho": "PLAN ✓"
   }
  ],
  "musica": "young-folks-instrumentals.mp3",
  "musica_desde": 0,
  "stopdowns": [67.75],
  "eventos_extra": [
   {"t": 3.42, "type": "sub_drop"},
   {"t": 6.6, "type": "riser", "len": 0.6},
   {"t": 10.7, "type": "hit", "g": 0.8},
   {"t": 58.4, "type": "magic"},
   {"t": 64.1, "type": "hit"},
   {"t": 67.2, "type": "riser", "len": 0.6},
   {"t": 75.1, "type": "riser", "len": 0.5}
  ]
 }
}
```

**Comprobaciones hechas a mano:**
- **Cortes:** ningún tramo empieza ni termina dentro de una palabra. Todos los bordes caen en huecos de la transcripción.
- **Zona segura:** todos los gráficos quedan entre y 250 y 1430 y por debajo de x 950.
- **Cara:** las tarjetas van arriba a la derecha, en tomas sin cara o con Alba de espaldas (cabeza desde y≈850). En la reflexión, las píldoras y el CTA quedan por encima de la cabeza (desde y≈638). Los subtítulos, a 1380, quedan bajo la barbilla (la cara llega hasta y 1220).

**Qué necesito de ti:** nada para lanzar el render. Si quieres, dime si es «emplatado» y si dice «Acabo de llegar».