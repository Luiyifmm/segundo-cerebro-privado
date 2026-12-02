**Comunicado:** spec completo abajo. No he podido medir el audio ni pasar `cortes.py`/`margenes.py`: solo tengo permiso en esta carpeta y no puedo usar ffmpeg. Todo sale de las 3 hojas de fotogramas y de la transcripción. Antes de renderizar hay que comprobar cuatro cosas (ver *Pendiente*).

```json
{
 "direccion": {
  "formato": "Comparativa en el súper (producto A vs B, leer la etiqueta) + cierre a cámara con consejo y CTA",
  "mensaje": "Dos yogures que parecen iguales no lo son: mira la etiqueta de atrás, no el envase de delante.",
  "emocion": "Curiosidad al principio («¿cuál me llevo?»), sorpresa con los números, y al final sensación de control: 30 segundos de mirar te ahorran picar.",
  "gancho": "El plano de Alba con un yogur en cada mano y el texto «¿Cuál te llevas?», como pide su nota. Lleva zoom out con sonido. Plantea un reto que el espectador quiere resolver antes que ella. Su nota manda sobre la regla de arrancar en la primera palabra.",
  "quitar": "Las pausas largas entre cifras (11.95–13.40, 14.95–15.70, 20.75–22.20, 23.95–25.47, 30.98–31.52), el tramo final de solo estanterías (44.4–46.9) y los huecos entre bloques.",
  "reforzar": "Las cuatro cifras en píldoras: verde para la proteína del bueno y rojo para el azúcar y la poca proteína del otro. Círculo rojo sobre cada tabla nutricional, como pide la alumna. Una comparativa final en tarjetas y un motion graphic «delante = publicidad / detrás = información».",
  "respirar": "Silencio antes de «Yo lo tengo claro» (36.6), después del golpe de «picando entre horas». Y el corte al selfie (46.9) con transición."
 },
 "decisiones": [
  {"t": 0.4, "recurso": "titulo «¿Cuál te llevas?» abajo (y 1250, la cara está arriba) + zoom out con sonido", "funcion": "gancho, plantea el reto", "regla": "nota del alumno > 15-11-L4"},
  {"t": 3.64, "recurso": "píldoras UI con el nombre de cada yogur", "funcion": "explicar: que se sepa cuál es cuál", "regla": "18-11-L6 / 6124-P6"},
  {"t": 15.7, "recurso": "foco: círculo rojo sobre la tabla del de proteínas (sin B/N)", "funcion": "señalar la prueba; lo pide la alumna", "regla": "nota del alumno > 18-11-M10"},
  {"t": 15.77, "recurso": "píldoras: 5,5 g azúcares añadidos / 10 g proteína (verde)", "funcion": "reforzar las cifras", "regla": "6124-P3 color con sentido"},
  {"t": 23.17, "recurso": "píldoras rojas: 4 g proteína / 14 g azúcares + círculo rojo en la segunda tabla", "funcion": "contrastar", "regla": "6124-P3 + nota del alumno"},
  {"t": 29.16, "recurso": "dos tarjetas A/B (💪 +Proteínas verde, 🍬 Sin lactosa rojo)", "funcion": "resumir la comparativa", "regla": "6118-P2 / 6118-P3"},
  {"t": 33.36, "recurso": "hit + píldora «Picas entre horas»", "funcion": "frase fuerte, impacto", "regla": "15-11-L3"},
  {"t": 36.6, "recurso": "stopdown (silencio antes del momento fuerte)", "funcion": "respirar y dar peso a la decisión", "regla": "18-11-M16"},
  {"t": 37.62, "recurso": "zoom de golpe en «Yo me llevo este» + píldora ✅", "funcion": "remate", "regla": "15-11-L8"},
  {"t": 40.23, "recurso": "píldoras de precio; sin subtítulos en 40.85–44.4", "funcion": "explicar sin mostrar palabras poco fiables («Date la vuelta», «mismo» con tiempos raros)", "regla": "13-P1"},
  {"t": 50.61, "recurso": "2 motion graphics sueltos: Delante → Publicidad (rojo) / Detrás → Información (verde), mg_deco formas", "funcion": "contraste A/B, idea central del vídeo", "regla": "18-11-M5 + 18-11-M3"},
  {"t": 56.58, "recurso": "zoom de golpe en «te ahorran media tarde»", "funcion": "recuperar la atención antes del CTA", "regla": "direccion-viral"},
  {"t": 58.5, "recurso": "CTA sin foto (no hay perfil), botón Mensaje → PLAN ✓", "funcion": "conectar", "regla": "18-11-L4 (sin foto disponible)"}
 ],
 "faltan_imagenes": [
  "Fotos de los dos yogures de Mercadona (fresa +Proteínas y fresa Sin lactosa) para las tarjetas A/B: sin navegador no se pueden bajar, van con emoji",
  "Foto de perfil de @albii_23 para el CTA"
 ],
 "spec": {
  "alumno": "Alba Galisteo del Pino",
  "titulo_salida": "Alba - dos yogures que parecen iguales",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.40, 2.85],
   [3.15, 7.95],
   [8.40, 11.95],
   [13.40, 14.95],
   [15.70, 19.50],
   [20.12, 20.75],
   [22.20, 23.95],
   [25.47, 28.62],
   [29.10, 30.98],
   [31.52, 34.80],
   [36.60, 38.47],
   [38.97, 44.40],
   [46.94, 62.10]
  ],
  "marca": {
   "nombre": "Alba Galisteo",
   "inicial": "A",
   "usuario": "@albii_23",
   "rol": "Nutrición fácil en el súper",
   "bueno": "#34C759",
   "malo": "#FF453A",
   "clave_font": "montserrat"
  },
  "cara_y": 0.3,
  "sub_y": 1450,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "degradado_desde": 0.62,
  "sombra": 220,
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [37.62, 38.42, 1.12],
   [56.58, 57.50, 1.10]
  ],
  "transiciones": [3.15, 8.40, 36.60, 46.94],
  "frases": [
   "@3.26|Ese es el de fresa",
   "de *proteínas* y",
   "@5.00|ese el de fresa",
   "de Mercadona *sin lactosa.*",
   "@8.48|Aparentemente parecen",
   "los dos *iguales,*",
   "pero si te fijas",
   "en la *parte de atrás,*",
   "@11.86|el de proteínas tiene",
   "@15.77|5,5 gramos de *!azúcares añadidos*",
   "y *10 gramos de proteínas.*",
   "@20.19|En cambio, el otro tiene",
   "@23.17|*!4 gramos* de proteínas",
   "y *!14 de azúcares añadidos.*",
   "@29.16|El que tenga más azúcares añadidos",
   "y *!menos proteína*",
   "es el que te *!sacia menos.*",
   "Por eso estás *!picando entre horas.*",
   "@36.66|Yo lo tengo *claro.*",
   "Yo me llevo *este.*",
   "@39.03|Te sale a *1,50.*",
   "Date la vuelta.",
   "@41.77|¿Qué te cuesta?",
   "@42.37|Casi lo mismo.",
   "@46.97|Antes de fiarte",
   "de la palabra *!fit* del envase,",
   "mírate los *ingredientes*",
   "y la *proteína.*",
   "@50.61|Lo que pone delante del envase",
   "es *!publicidad.*",
   "Lo que pone detrás",
   "es *información.*",
   "@55.16|*30 segundos* mirándolo",
   "te ahorran *media tarde picoteando.*",
   "@58.42|¿Quieres mi *lista de la compra*",
   "de la semana?",
   "@59.92|*Escríbeme PLAN*",
   "@60.99|y te la mando *$con el menú.*"
  ],
  "sin_subs": [
   [40.85, 44.40],
   [50.61, 55.15]
  ],
  "elementos": [
   {"tipo": "titulo", "t0": 0.40, "t1": 2.85, "y": 1250, "linea1": "Parecen iguales…", "linea2": "¿Cuál te llevas?", "col": "bueno"},
   {"tipo": "pildoras", "ui": true, "t0": 3.30, "t1": 7.95, "y": 330, "tam": 46,
    "items": [
     {"t": 3.64, "texto": "Fresa · +Proteínas", "emoji": "🍓"},
     {"t": 7.30, "texto": "Fresa · Sin lactosa", "emoji": "🍓"}
    ]},
   {"tipo": "foco", "t0": 15.70, "t1": 17.90, "x": 330, "y": 500, "ancho": 500, "alto": 520, "forma": "circulo", "color": "#FF3B30", "bn": false},
   {"tipo": "pildoras", "ui": true, "t0": 15.77, "t1": 19.50, "y": 1150, "tam": 46,
    "items": [
     {"t": 15.77, "texto": "5,5 g azúcares añadidos", "emoji": "🍬"},
     {"t": 17.63, "texto": "10 g de proteína", "marca": "si"}
    ]},
   {"tipo": "pildoras", "ui": true, "t0": 23.17, "t1": 28.62, "y": 330, "tam": 46,
    "items": [
     {"t": 23.17, "texto": "4 g de proteína", "marca": "no"},
     {"t": 26.29, "texto": "14 g azúcares añadidos", "marca": "no"}
    ]},
   {"tipo": "foco", "t0": 25.47, "t1": 27.30, "x": 325, "y": 890, "ancho": 460, "alto": 560, "forma": "circulo", "color": "#FF3B30", "bn": false},
   {"tipo": "tarjeta", "t0": 29.16, "t1": 34.80, "x": 300, "y": 650, "lado": 360, "emoji": "💪", "texto": "+Proteínas", "marca": "si", "t_marca": 31.68},
   {"tipo": "tarjeta", "t0": 29.44, "t1": 34.80, "x": 780, "y": 650, "lado": 360, "emoji": "🍬", "texto": "Sin lactosa", "marca": "no", "t_marca": 32.76},
   {"tipo": "pill", "t0": 34.06, "t1": 34.80, "y": 1150, "emoji": "🍪", "texto": "Picas entre horas", "col": "malo"},
   {"tipo": "pill", "t0": 37.83, "t1": 38.47, "y": 330, "emoji": "✅", "texto": "+Proteínas", "col": "bueno"},
   {"tipo": "pill", "t0": 40.23, "t1": 41.45, "y": 330, "emoji": "💶", "texto": "1,50 €", "col": "bueno"},
   {"tipo": "pill", "t0": 42.37, "t1": 44.40, "y": 1450, "emoji": "⚖️", "texto": "Casi el mismo precio", "col": "bueno"},
   {"tipo": "tarjeta", "suelta": true, "desenfoca": true, "grid": true, "claro": true, "t0": 50.61, "t1": 53.05, "x": 540, "y": 800, "lado": 380, "emoji": "📢", "texto_arriba": "Lo de delante", "texto": "Publicidad", "marca": "no", "tam": 64},
   {"tipo": "tarjeta", "suelta": true, "desenfoca": true, "grid": true, "claro": true, "t0": 53.07, "t1": 55.15, "x": 540, "y": 800, "lado": 380, "emoji": "🔎", "texto_arriba": "Lo de detrás", "texto": "Información", "marca": "si", "tam": 64},
   {"tipo": "cta", "t0": 58.50, "t_clic": 60.38, "y": 260, "boton": "Mensaje", "boton_hecho": "PLAN ✓"}
  ],
  "mg_deco": "formas",
  "musica": "young-folks-instrumentals.mp3",
  "musica_desde": 0,
  "stopdowns": [36.60],
  "eventos_extra": [
   {"t": 9.80, "type": "riser", "len": 1.0},
   {"t": 15.70, "type": "sub_drop"},
   {"t": 17.63, "type": "hit", "g": 0.7},
   {"t": 33.36, "type": "hit"},
   {"t": 43.90, "type": "riser", "len": 0.5},
   {"t": 53.07, "type": "magic"}
  ]
 }
}
```

**Qué necesito de ti:** nada para lanzarlo. Si tienes 30 s, confirma si al final dice «Escríbeme **plan**» (la transcripción pone «de plan» y yo he escrito PLAN).

**Pendiente (no lo he comprobado):**
- **`cortes.py` va a avisar en 44.40.** «mismo» sale de 43.87 a 46.91 con tiempos poco fiables. En la hoja, a partir de 45 s solo hay estanterías, así que corto en 44.40. Hay que escucharlo.
- **Tengo que adivinar cómo se escribe el círculo rojo.** El manual solo trae `foco` como recuadro con blanco y negro, así que he puesto `"forma": "circulo"` y `"bn": false`, que he supuesto yo. Si el generador no lo admite, el círculo hay que hacerlo a mano. Además la etiqueta la sostiene con la mano y se mueve. He puesto el círculo en los tramos donde está más quieta (15.7–17.9 y 25.5–27.3), pero hay que mirarlo con `muestra.py`.
- **`degradado_desde` y `sombra` también los he supuesto yo.** Los fondos del súper son claros y los subtítulos los necesitan para leerse.
- **Los subtítulos van más bajos de lo normal (`sub_y` 1450 en vez de 1150).** En el selfie la cara ocupa el centro del plano y la barbilla llega a y ≈ 1300–1400, así que a 1150 taparían la boca. Hay que pasar `caras` y `margenes.py`.
- **El vídeo no empieza en la primera palabra.** Abre con 2,4 s del plano de Alba sin voz, porque lo pide su nota, que manda sobre la regla. No sé si ahí hay voz o solo ruido.
- **Faltan las fotos de los yogures y la de perfil:** las tarjetas A/B van con emoji y el CTA sin foto.