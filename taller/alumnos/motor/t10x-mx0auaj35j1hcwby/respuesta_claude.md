**Comunicado**

He decidido la edición completa del reel de Lorena. Antes de escribir el spec miré las tres hojas de fotogramas. Hay cuatro cosas del bruto que cambian la edición:

- **Los primeros 3 s ya vienen montados:** primer plano con la burbuja «@Lore_Abogada · Los abogados no deberían hacer publicidad…» y el rótulo «¿PUBLICIDAD = POCO SERIO?» grabado en la imagen. En esos segundos no hay ninguna palabra transcrita. Los dejo fuera porque el vídeo tiene que empezar en la primera palabra y ese texto no se puede quitar. El comentario lo vuelvo a hacer como burbuja de DM encima de su cabeza.
- **Lorena sale muy abajo en el plano** (cara entre y≈1040 y 1550). Los subtítulos no caben a la altura del pecho sin salir de la zona segura, así que van encima de la cabeza (sub_y 800), sobre la pared gris.
- **En el bruto no está grabado el CTA («escríbeme CLIENTES») ni lo de Bemon Legal Group / 16.000 visualizaciones.** No invento la voz. El CTA va solo en imagen (foto de perfil + botón «CLIENTES ✓») sobre la última frase, porque la nota de la alumna lo pide.
- No hay imágenes del tema (la biblioteca solo tiene comida y pesas). Uso emoji e iconos y un motion graphic con decoración de «formas».

```json
{
 "direccion": {
  "formato": "Respuesta a un comentario + lista de 3 (sí) y lista de 3 (no) + moraleja",
  "mensaje": "Publicar no quita seriedad; lo que la quita es prometer, e informar te convierte en la referencia.",
  "emocion": "Tranquilidad y confianza: el abogado escéptico se siente entendido y ve un camino ético.",
  "gancho": "El comentario del hater en burbuja de DM sobre la cabeza mientras ella dice «Te entiendo, nadie quiere ver a sus abogados bailando», con zoom out de entrada y su sonido. Funciona por identificación: es justo la objeción que tiene el público objetivo. Sustituye a la tarjeta del bruto (0–3 s), que no tiene voz y lleva el texto grabado.",
  "quitar": "Los 3 s del principio ya montados sin voz, las pausas internas de la lista (27.0–27.5, 28.8–29.2, 30.1–30.7, 38.6–39.0), el hueco largo de 62.7–65.85 y la pausa antes de 'informar'.",
  "reforzar": "El contraste venderte (rojo) / informar (dorado); la promesa prohibida 'Gano todos mis casos' tachada en 'nunca'; las dos listas como píldoras UI que se van llenando (✓ dorado y luego ✕ rojo); 'tu cara' con zoom; la moraleja con título y 'prometer' con silencio previo, grave y zoom.",
  "respirar": "Pequeño silencio tras 'publicar no te quita seriedad' (62.35–62.70) y un stopdown antes de 'Lo que quita seriedad es prometer' (65.85)."
 },
 "decisiones": [
  {"t": 3.89, "recurso": "Zoom out de entrada con sonido + DM con el comentario del hater encima de la cabeza", "funcion": "identificación / gancho", "regla": "15-11-L4, 18-11-L10, 18-11-M7"},
  {"t": 6.0, "recurso": "Zoom de golpe en 'bailando'", "funcion": "remate del chiste", "regla": "15-11-L8"},
  {"t": 8.4, "recurso": "Píldoras UI Venderte ✕ / Informar ✓", "funcion": "contrastar", "regla": "6118-P2, 6124-P3"},
  {"t": 13.5, "recurso": "Tarjeta 🏆 'Gano todos mis casos' que se marca en rojo en 'nunca' + impacto + zoom", "funcion": "hacer visible la promesa prohibida", "regla": "18-11-M5, 15-11-L3"},
  {"t": 18.78, "recurso": "Transición suave de bloque", "funcion": "recuperar la atención", "regla": "15-11-L3"},
  {"t": 21.06, "recurso": "Motion graphic suelto claro '3 cosas que sí puedes publicar' con deco 'formas', sin subtítulos, riser antes", "funcion": "anunciar la estructura / curiosidad", "regla": "18-11-M3, 18-11-L9"},
  {"t": 24.3, "recurso": "Píldoras UI ✓ que se van acumulando (índice de progreso)", "funcion": "explicar y ordenar la lista", "regla": "15-11-L5, 18-11-L6"},
  {"t": 27.52, "recurso": "Pregunta del cliente en caja blanca", "funcion": "identificación con la duda real", "regla": "18-11-M7"},
  {"t": 39.07, "recurso": "Zoom de golpe en 'tu cara'", "funcion": "reforzar el punto que más confianza da", "regla": "6124-P1"},
  {"t": 42.15, "recurso": "Transición + píldoras ✕ en rojo", "funcion": "contrastar lo que nunca se hace", "regla": "6124-P3"},
  {"t": 51.72, "recurso": "Impacto en 'prometer resultados'", "funcion": "frase fuerte, enlaza con la moraleja", "regla": "15-11-L3"},
  {"t": 56.5, "recurso": "Tarjeta ⚖️ 'Tu colegio y tu código'", "funcion": "explicar la norma de referencia", "regla": "6124-P6"},
  {"t": 60.14, "recurso": "Título de moraleja en dorado, sin subtítulos", "funcion": "centro de atención", "regla": "18-11-M5"},
  {"t": 65.85, "recurso": "Stopdown + grave + zoom en 'prometer'", "funcion": "emocionar / momento fuerte", "regla": "18-11-M16"},
  {"t": 69.0, "recurso": "CTA con foto de perfil, botón 'CLIENTES ✓' (solo en imagen)", "funcion": "conectar / pedido de la nota de la alumna", "regla": "18-11-L4"}
 ],
 "faltan_imagenes": [
  "Foto real (Flow) de abogada en consulta con cliente para el punto 2 (b-roll de la primera consulta)",
  "Objeto recortado del tema (balanza de la justicia, maza de juez, código legal) para mg_esquinas en vez de la deco 'formas'",
  "Captura del reel con Bemon Legal Group (16.000 visualizaciones): no está grabado en el bruto; habría que pedir a la alumna esa toma y la del CTA"
 ],
 "spec": {
  "alumno": "Lorena Castaño",
  "video_id": "mx0auaj35j1hcwby",
  "titulo_salida": "Lorena - Publicidad para abogados, ¿poco serio?",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "hdr": true,
  "tiempos": "bruto",
  "version": "v3",
  "tramos": [
   [3.89, 6.55],
   [6.95, 8.95],
   [9.42, 10.20],
   [11.55, 17.95],
   [18.78, 22.95],
   [24.22, 27.08],
   [27.45, 28.85],
   [29.18, 30.20],
   [30.62, 31.45],
   [32.20, 35.98],
   [37.12, 38.68],
   [39.00, 41.15],
   [42.15, 47.42],
   [47.92, 49.25],
   [50.93, 54.05],
   [55.26, 58.75],
   [60.14, 62.70],
   [65.85, 68.10],
   [68.50, 71.35]
  ],
  "marca": {
   "nombre": "Lorena Castaño",
   "inicial": "L",
   "usuario": "@jlenlacedigital",
   "rol": "Contenido ético para abogados",
   "bueno": "#D4AF37",
   "malo": "#C0392B",
   "clave_font": "playfair",
   "foto": "../_perfiles/jlenlacedigital.jpg"
  },
  "sub_y": 800,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "sombra": 255,
  "pregunta_xy": [540, 600],
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [6.00, 6.50, 1.10],
   [16.42, 17.85, 1.10],
   [39.05, 39.70, 1.12],
   [67.00, 67.85, 1.12],
   [69.90, 70.80, 1.06]
  ],
  "transiciones": [18.78, 42.15, 60.14],
  "frases": [
   "@3.91|Te entiendo,",
   "nadie quiere ver",
   "a sus abogados *!bailando,*",
   "@7.00|pero hay una *gran diferencia*",
   "entre *!venderte*",
   "e *informar.*",
   "@11.66|Venderte es *!prometer:*",
   "«voy a ganar",
   "todos mis casos»,",
   "y eso no es *!nunca.*",
   "@18.84|E informar es *explicar.*",
   "Por ejemplo,",
   "*tres cosas* que sí puedes publicar.",
   "@24.30|*Una:*",
   "una pregunta que siempre hacen:",
   "@27.52|?¿Qué hago si me despiden?",
   "@29.23|Se puede explicar *fácilmente.*",
   "@32.29|*Dos:* cómo es una consulta contigo,",
   "qué traer, *cuánto dura.*",
   "@37.19|*Tres:* la que más confianza da:",
   "@39.07|*tu cara,*",
   "por qué haces esto.",
   "@42.21|Y lo que *!nunca* debes hacer",
   "es dar *!información de tus clientes,*",
   "porque es información privada,",
   "@47.99|*!hablar mal* de colegas",
   "@50.99|y sobre todo, *!prometer resultados*",
   "que no son seguros.",
   "@55.32|Y ante la duda,",
   "lo que marque tu *colegio y tu código.*",
   "@60.21|Entonces, publicar",
   "no te quita *seriedad.*",
   "@65.91|Lo que quita seriedad",
   "es *!prometer.*",
   "@68.66|Y informar te convierte",
   "en *referencia.*"
  ],
  "sin_subs": [
   [21.06, 22.95],
   [60.14, 62.70]
  ],
  "elementos": [
   {
    "tipo": "dm",
    "t0": 3.89,
    "t1": 6.55,
    "y": 600,
    "emoji": "👤",
    "items": [
     {"t": 3.95, "texto": "Los abogados no deberían hacer publicidad."},
     {"t": 5.0, "texto": "Queda poco serio."}
    ],
    "escribiendo": 0.35
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 10.20,
    "y": 420,
    "tam": 46,
    "items": [
     {"t": 8.40, "texto": "Venderte", "marca": "no"},
     {"t": 9.52, "texto": "Informar", "marca": "si"}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 13.50,
    "t1": 17.90,
    "x": 540,
    "y": 470,
    "lado": 340,
    "emoji": "🏆",
    "texto": "«Gano todos mis casos»",
    "marca": "no",
    "t_marca": 16.42
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 21.06,
    "t1": 22.95,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "📲",
    "texto": "3 cosas que sí puedes publicar",
    "tam": 58
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 41.15,
    "y": 330,
    "tam": 46,
    "items": [
     {"t": 24.30, "texto": "1 · Las dudas de consulta", "marca": "si"},
     {"t": 32.29, "texto": "2 · Tu primera consulta", "marca": "si"},
     {"t": 37.19, "texto": "3 · Tu cara", "marca": "si"}
    ]
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 54.05,
    "y": 330,
    "tam": 46,
    "items": [
     {"t": 44.61, "texto": "Datos de clientes", "marca": "no"},
     {"t": 47.99, "texto": "Hablar mal de colegas", "marca": "no"},
     {"t": 51.72, "texto": "Prometer resultados", "marca": "no"}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 56.50,
    "t1": 58.75,
    "x": 540,
    "y": 470,
    "lado": 340,
    "emoji": "⚖️",
    "texto": "Tu colegio y tu código",
    "marca": "si",
    "blanca": true
   },
   {
    "tipo": "titulo",
    "t0": 60.21,
    "t1": 62.70,
    "y": 250,
    "linea1": "Publicar",
    "linea2": "no te quita seriedad",
    "col": "bueno"
   },
   {
    "tipo": "cta",
    "t0": 69.00,
    "t_clic": 70.10,
    "y": 250,
    "boton": "Mensaje",
    "boton_hecho": "CLIENTES ✓"
   }
  ],
  "musica": "golden-hour-piano-version.mp3",
  "musica_desde": 0,
  "mg_deco": "formas",
  "stopdowns": [65.85],
  "eventos_extra": [
   {"t": 16.42, "type": "hit", "g": 0.6},
   {"t": 20.46, "type": "riser", "len": 0.6},
   {"t": 40.60, "type": "riser", "len": 0.5},
   {"t": 51.72, "type": "hit", "g": 0.6},
   {"t": 59.60, "type": "riser", "len": 0.5},
   {"t": 67.03, "type": "sub_drop"}
  ]
 }
}
```

**Qué necesito de ti**

Nada para lanzarlo. Si quieres el vídeo completo según la nota, habría que pedirle a Lorena la toma del CTA («escríbeme CLIENTES…») y la de Bemon Legal Group.

**Pendiente / no comprobado**

- **Sin acceso a la carpeta:** se denegaron los permisos para listarla y buscar en el generador. No he comprobado si `sombra`, `pregunta_xy` (como [x, y]) y el anclaje vertical de `dm` y = 600 existen o funcionan como supongo.
- **Reencuadre:** no he puesto `cara_y` porque la persona está baja en el plano. Si el generador reencuadra con ese valor, hay que revisarlo.
- **Lectura sobre la pared:** los subtítulos sobre la pared gris clara pueden leerse mal. Hay que comprobarlo con `muestra.py` en 7.5 s, 28 s, 45 s y 66 s.
- **Palabras corregidas:** escribí «qué hago», «seguros» y «colegio y tu código» (sin el «es» poco fiable). Hay que revisar la alineación de esas líneas.
- **Aún sin pasar:** `cortes.py`, `margenes.py`, `caras` y `earshot`. Los cortes los revisé a mano contra la transcripción; ningún tramo empieza ni termina dentro de una palabra.