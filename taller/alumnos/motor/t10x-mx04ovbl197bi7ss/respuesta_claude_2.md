Estoy corrigiendo los tres cortes que caían dentro de una palabra y agrandando las 13 tarjetas para que el texto llegue a 40 px. Ya he medido los huecos exactos entre palabras en `palabras.json`.

```json
{
  "direccion": {
    "formato": "Talking head de lista (3 pasos) con gancho de contradicción y CTA de seguir",
    "mensaje": "Puedes salir a cenar y perder grasa si organizas el día de la cena, eliges en la mesa y no te castigas al día siguiente.",
    "emocion": "Alivio y control: no hay que elegir entre vida social y cuerpo.",
    "gancho": "«Puedes salir a cenar y perder grasa, pero no cuatro veces por semana sin ningún plan», con zoom out y sonido de entrada. Da permiso y lo matiza enseguida, y esa tensión hace que quieras saber el plan.",
    "quitar": "Todas las tomas repetidas o cortadas (hay 4–8 intentos por frase), los 'Estas tres cosas...' fallidos, el hueco de 207–234 s y las tomas con taco que se cortan a medias.",
    "reforzar": "Los 3 pasos con título numerado; los errores (pan, pedir el doble, machacarte) en rojo; las soluciones en morado; 'el total' con un calendario semanal.",
    "respirar": "Silencio corto antes de 'Una cena no te hace engordar' (150.2 s) y el remate final 'una cena' en manuscrita."
  },
  "decisiones": [
    {"t": 43.73, "recurso": "Corte de inicio del tramo 2 en el hueco entre «client...» (fin 43.72) y «Estas» (43.74)", "funcion": "Que el tramo no empiece dentro de una palabra", "regla": "18-11-L5"},
    {"t": 74.397, "recurso": "Corte de inicio del tramo 3 en el hueco entre «te...» (fin 74.387) y «Primero» (74.407)", "funcion": "Que el tramo no empiece dentro de una palabra", "regla": "18-11-L5"},
    {"t": 86.063, "recurso": "Corte de final del tramo 4 en el punto medio entre «cena.» (fin 86.053) y «Segundo» (86.073)", "funcion": "Que el tramo no termine dentro de una palabra", "regla": "18-11-L5"},
    {"t": 16.97, "recurso": "Las 13 tarjetas con «detras» pasan de lado 260 a 340 (texto ≥ 40 px); se colocan en x 215/800 (izquierda a 190 en 192 s) e y 420, para respetar y ≥ 240 y x ≤ 975", "funcion": "Que se lea el texto", "regla": "18-11-L3"}
  ],
  "faltan_imagenes": [],
  "spec": {
    "alumno": "Álvaro Cabrera",
    "video_id": "mx04ovbl197bi7ss",
    "titulo_salida": "t10x-mx04ovbl197bi7ss",
    "bruto": "bruto.mov",
    "palabras": "prep/palabras.json",
    "tiempos": "bruto",
    "hdr": true,
    "version": "motor",
    "tramos": [[16.42, 22.5], [43.73, 48.4], [74.397, 80.97], [82.9, 86.063], [90.98, 94.28], [101.5, 105.05], [121.62, 130.12], [150.2, 155.98], [191.72, 197.2], [241.6, 248.45]],
    "marca": {"nombre": "Álvaro Cabrera", "inicial": "Á", "usuario": "@alvarocabrerafitness", "rol": "Hábitos sin dietas raras", "bueno": "#A259FF", "malo": "#FF5F57", "clave_font": "sequel", "foto": "../_perfiles/alvarocabrerafitness.jpg"},
    "cara_y": 0.3,
    "sub_y": 1150,
    "subs_tam": [44, 84],
    "subs_ancho": 840,
    "subs_fuente": "sf_med",
    "gancho": {"zoom_out": true, "sonido": true},
    "zooms": [[19.13, 20.03, 1.12], [21.41, 22.45, 1.08], [77.59, 78.13, 1.12], [104.21, 105.0, 1.15], [125.4, 125.9, 1.1], [150.25, 151.22, 1.12], [195.19, 195.65, 1.15], [246.9, 248.35, 1.18]],
    "transiciones": [43.73, 74.397, 90.98, 121.62, 191.72, 241.6],
    "frases": ["@16.47|Puedes salir a *cenar*", "y *perder grasa,*", "pero *!no cuatro veces por semana*", "*!sin ningún plan.*", "@20.95|Y míralo hasta el final", "antes de *comentar.*", "@43.74|Estas *tres cosas*", "son las que hacen mis clientas", "@45.92|que tienen *cumpleaños,*", "*salidas* y *cenas*", "como todo el mundo.", "@74.41|*Primero,*", "el día de la cena", "*!no te saltes comidas.*", "@76.85|Si llegas a la cena", "*!muerta de hambre,*", "pides *!el doble*", "y te comes *!el pan*", "antes de que llegue a la mesa.", "@82.95|Comes *normal,*", "*proteína, verdura*", "y llegas *&tranquila* a la cena.", "@91.00|*Segundo,*", "en la mesa, *elige.*", "@92.74|Si quieres el *postre,*", "lo *compartes.*", "@101.55|Si quieres una *copa,*", "te tomas *una*", "y la *disfrutas.*", "@104.21|No es *!todo o nada.*", "@121.64|Y por último, *el tercero,*", "que es el que más *cambia las cosas.*", "@124.14|Al *día siguiente,*", "nada de *!machacarte en el gimnasio*", "y de *!castigarte sin comer.*", "@128.44|Sigues tu *rutina normal*", "como si *&nada.*", "@150.25|Una cena *no te hace engordar.*", "@151.63|Lo que te hace engordar", "es *el total,*", "@153.23|ya la he liado,", "*!qué más da,*", "@154.49|que viene después", "y te *!pones a comer.*", "@191.73|No tienes que elegir", "entre tu *vida social*", "o *tu cuerpo.*", "@194.07|Tienes que aprender a organizar", "una puta *cena*", "para que sea solo eso,", "*$una cena.*", "@241.64|Y *sígueme*", "si quieres aprender a *perder grasa*", "y organizarte", "y tener *un plan*", "con salidas fuera.", "@246.37|Y yo me voy que llego tarde", "y he quedado para *salir a cenar.*"],
    "sin_subs": [[43.73, 45.9], [151.6, 155.98]],
    "elementos": [
      {"tipo": "tarjeta", "t0": 16.97, "t1": 20.7, "x": 215, "y": 420, "lado": 340, "texto": "Cenar fuera", "detras": true, "img": "../_flow/nuevas/plato-rico.cut.png"},
      {"tipo": "tarjeta", "t0": 17.33, "t1": 20.7, "x": 800, "y": 420, "lado": 340, "texto": "Perder grasa", "detras": true, "img": "../_flow/v3/balanza.cut.png"},
      {"tipo": "tarjeta", "suelta": true, "desenfoca": true, "grid": true, "claro": true, "t0": 43.74, "t1": 45.88, "x": 540, "y": 760, "lado": 380, "emoji": "🍽️", "texto": "3 cosas que hacen mis clientas", "tam": 58, "orbita": [{"img": "../_flow/nuevas/pizza.cut.png", "x": 220, "y": 1260, "lado": 210, "t": 44.14}, {"img": "../_flow/nuevas/plato-rico.cut.png", "x": 540, "y": 1300, "lado": 210, "t": 44.48}, {"img": "../_flow/nuevas/tarta.cut.png", "x": 860, "y": 1260, "lado": 210, "t": 44.88}]},
      {"tipo": "titulo", "t0": 74.41, "t1": 76.4, "y": 250, "linea1": "1 · El día de la cena", "linea2": "NO TE SALTES COMIDAS", "col": "bueno"},
      {"tipo": "tarjeta", "t0": 78.93, "t1": 80.95, "x": 800, "y": 420, "lado": 340, "texto": "Pides el doble", "detras": true, "img": "../_flow/nuevas/plato-rico.cut.png", "marca": "no", "t_marca": 79.13},
      {"tipo": "tarjeta", "t0": 79.93, "t1": 80.95, "x": 215, "y": 420, "lado": 340, "texto": "El pan", "detras": true, "emoji": "🥖", "marca": "no", "t_marca": 80.05},
      {"tipo": "tarjeta", "t0": 83.77, "t1": 86.04, "x": 215, "y": 420, "lado": 340, "texto": "Proteína", "detras": true, "img": "../_flow/nuevas/pollo.cut.png", "marca": "si", "t_marca": 84.21},
      {"tipo": "tarjeta", "t0": 84.27, "t1": 86.04, "x": 800, "y": 420, "lado": 340, "texto": "Verdura", "detras": true, "img": "../_flow/nuevas/brocoli.cut.png", "marca": "si", "t_marca": 84.55},
      {"tipo": "titulo", "t0": 91.0, "t1": 92.7, "y": 250, "linea1": "2 · En la mesa", "linea2": "ELIGE", "col": "bueno"},
      {"tipo": "tarjeta", "t0": 93.24, "t1": 94.26, "x": 800, "y": 420, "lado": 340, "texto": "Postre a medias", "detras": true, "img": "../_flow/nuevas/tarta.cut.png", "marca": "si", "t_marca": 93.78},
      {"tipo": "tarjeta", "t0": 102.05, "t1": 104.15, "x": 215, "y": 420, "lado": 340, "texto": "Una copa", "detras": true, "img": "../_flow/nuevas/vino.cut.png", "marca": "si", "t_marca": 103.31},
      {"tipo": "titulo", "t0": 121.64, "t1": 124.9, "y": 250, "linea1": "3 · El que más cambia", "linea2": "EL DÍA SIGUIENTE", "col": "bueno"},
      {"tipo": "tarjeta", "t0": 125.4, "t1": 128.4, "x": 800, "y": 420, "lado": 340, "texto": "Machacarte en el gym", "detras": true, "img": "../_flow/v3/mancuerna.cut.png", "marca": "no", "t_marca": 125.6},
      {"tipo": "tarjeta", "t0": 127.08, "t1": 128.4, "x": 215, "y": 420, "lado": 340, "texto": "Castigarte sin comer", "detras": true, "img": "../_flow/nuevas/plato-dieta.cut.png", "marca": "no", "t_marca": 127.3},
      {"tipo": "tarjeta", "t0": 128.44, "t1": 130.1, "x": 800, "y": 420, "lado": 340, "texto": "Rutina normal", "detras": true, "emoji": "🔁", "marca": "si", "t_marca": 129.12},
      {"tipo": "calendario", "desenfoca": true, "grid": true, "claro": true, "t0": 151.63, "t1": 155.96, "y": 760, "ancho": 860, "dias": 7, "emoji": "🥗", "titulo": "Tu semana", "t_llenar": [151.7, 152.2], "por_dia": {"5": {"img": "../_flow/nuevas/pizza.cut.png", "t": 152.3}, "6": {"emoji": "🍔", "t": 153.49}, "7": {"emoji": "🍩", "t": 154.05}}, "orbita": [{"emoji": "✅", "texto": "Una cena", "x": 300, "y": 1130, "lado": 210, "t": 152.4}, {"emoji": "❌", "texto": "Lo que viene después", "x": 780, "y": 1130, "lado": 210, "t": 154.61}]},
      {"tipo": "tarjeta", "t0": 192.71, "t1": 195.1, "x": 190, "y": 420, "lado": 340, "texto": "Vida social", "detras": true, "img": "../_flow/nuevas/vino.cut.png", "marca": "si", "t_marca": 194.07},
      {"tipo": "tarjeta", "t0": 193.51, "t1": 195.1, "x": 800, "y": 420, "lado": 340, "texto": "Tu cuerpo", "detras": true, "img": "../_flow/v3/mancuerna.cut.png", "marca": "si", "t_marca": 194.07},
      {"tipo": "cta", "t0": 241.64, "t_clic": 242.04, "y": 250, "boton": "Seguir", "boton_hecho": "Siguiendo ✓"}
    ],
    "musica": "phoenix-1901-instrumental-hq.mp3",
    "musica_desde": 0,
    "stopdowns": [150.2],
    "eventos_extra": [{"t": 21.9, "type": "riser", "len": 0.6}, {"t": 47.9, "type": "riser", "len": 0.5}, {"t": 85.5, "type": "riser", "len": 0.5}, {"t": 104.21, "type": "hit", "g": 0.8}, {"t": 121.64, "type": "riser", "len": 0.6}, {"t": 152.89, "type": "hit"}, {"t": 191.72, "type": "riser", "len": 0.6}, {"t": 246.9, "type": "hit", "g": 0.6}],
    "mg_esquinas": [{"img": "../_flow/nuevas/vino.cut.png", "pos": "si"}, {"img": "../_flow/v3/balanza.cut.png", "pos": "id"}],
    "mg_deco": "objetos",
    "trabajo": "/private/tmp/motor-estilo/t10x-mx04ovbl197bi7ss"
  }
}
```

**Comunicado**
- He arreglado los tres cortes que caían dentro de una palabra. Los tiempos exactos salen de `prep/palabras.json`:
  - **Tramo 2:** ahora empieza en 43.73, en el hueco entre «client...» (termina en 43.72) y «Estas» (empieza en 43.74).
  - **Tramo 3:** ahora empieza en 74.397, en el hueco entre «te...» (termina en 74.387) y «Primero» (empieza en 74.407).
  - **Tramo 4:** ahora termina en 86.063, en el punto medio entre «cena.» (termina en 86.053) y «Segundo» (empieza en 86.073).
  - He movido también las transiciones y el `sin_subs` al nuevo inicio de cada tramo, porque los gráficos siguen a los cortes. Las frases ancladas en 43.74 y 74.41 siguen dentro de sus tramos.
- He agrandado las 13 tarjetas de lado 260 a 340, que da texto de unos 40 px. Para respetar la zona segura las he recolocado: x 215 a la izquierda (190 en «Vida social»), x 800 a la derecha e y 420. Así quedan dentro de y 250–590 y x ≤ 970, sin tocar la cara (empieza en y ≈ 645).
- No he cambiado nada más.

**Qué necesito de ti:** nada.

**Pendiente / no comprobado**
- No pude abrir `cortes.py` (estaba fuera de las carpetas permitidas). El aviso anterior saltó en 86.06, con «cena.» terminando en 86.053, así que el control deja un margen de al menos 0,007 s. Si ese margen es de 0,02 s o más, el final del tramo 4 volverá a saltar: entre «cena.» y «Segundo» solo hay 0,02 s de hueco. En ese caso, la salida es `cortes.py --arreglar` o quitar el final «a la cena» de esa toma, que además se dice en voz baja.
- No he renderizado ni mirado fotogramas. Falta comprobar dos cosas: que el pelo no tape el texto de las tarjetas de la izquierda en 192 s (allí la cabeza empieza en x ≈ 347), y que no haya avisos de `margenes.py` ni del paso de caras.