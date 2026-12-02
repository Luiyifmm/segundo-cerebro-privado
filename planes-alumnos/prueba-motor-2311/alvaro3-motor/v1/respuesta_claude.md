**Comunicado:** el spec está decidido (abajo). He mirado las dos hojas, los recortes de los platos y la transcripción. Lo que vi en el bruto y condicionó todo: los platos del alumno ya están metidos en el vídeo (de 1,5 a 16 s, a la altura del pecho, a los lados). El de la derecha es el de dieta (pollo, arroz y brócoli) y el de la izquierda, el rico. Hay tres planos: de pie hasta unos 26,5 s, selfie y otro selfie desde unos 33,3 s.

**Qué necesito de ti:** nada para lanzarlo. No pude abrir el generador (acceso bloqueado fuera de esta carpeta), así que solo he usado elementos que salen en los ejemplos. `foco`, `rotulo` y `cartel` se quedan fuera aunque encajaban.

**Pendiente / no comprobado:**
- **Palabras corregidas de oído-lógica, no escuchadas:**
  - «como tener» → «comer durante»
  - «sacen / se hacen» → «sacia / se hace en»
  - «existe» → «sirve»
  - «la abandonas» → «lo abandonas»
  - «dieras» → «odias»
  - He quitado la «a» suelta de «apetezca a repetir».

  Hay que escucharlas antes de entregar. Puse anclas `@t|` para que, si me equivoco, no se desalinee lo siguiente.
- **Subtítulos y platos (0–16 s):** a 1150 pueden rozar los bordes de los platos del alumno; las líneas son cortas para que quepan en el hueco del centro. Hay que comprobarlo con `muestra.py` en 3, 8 y 14 s.
- **Cortes del propio alumno:** el de ~26,5 s (fotograma movido) y el de ~33,3 s (puede caer dentro de «sígueme») no los puedo medir sin ffmpeg. En 33,3 no puse transición por no saber el fotograma exacto.
- **Música:** la del perfil de marca, sin escucharla. Hay que pasar earshot.
- No he corrido `cortes.py`, `margenes.py` ni `caras`. Los tramos los revisé a mano contra la transcripción.

```json
{
 "direccion": {
  "formato": "Comparativa A/B «comer esto o esto» (serie #3), talking head con los platos ya puestos por el alumno + bloque de consejo + CTA",
  "mensaje": "La mejor dieta no es la más estricta, es la que puedes mantener: come algo rico que te apetezca repetir.",
  "emocion": "Identificación («a mí me pasa: aguanto 2 semanas y lo dejo») y después alivio.",
  "gancho": "Pregunta directa «¿Qué prefieres comer durante un año?» con zoom out y su sonido + riser bajo la pregunta + golpe en cada «esto» mientras aparecen sus platos, y una píldora «📅 1 año» encima de la cabeza. Es una elección y obliga a decidir; el título fijo no es el gancho por defecto (18-11-L10).",
  "quitar": "Los huecos de más de 0,4 s (9,3–9,7; 11,9–12,3; 15,6–16,1; 23,1–23,6; 26,5–27,0; 32,2–32,7) y el aire inicial. No hay tomas repetidas.",
  "reforzar": "Las semanas que aguantas (contador en píldoras), lo bueno del plato rico (píldoras ✓ en morado), el contraste «comer menos y peor» frente a «algo que te apetezca repetir» (tarjetas A/B) y la tesis en un motion graphic a pantalla completa.",
  "respirar": "Silencio antes de la tesis (27,0) y la transición a «Ahora mira este» (12,24)."
 },
 "decisiones": [
  {"t": 0.25, "recurso": "gancho zoom out + sonido, riser bajo la pregunta", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 1.19, "recurso": "pill «📅 1 año» encima de la cabeza", "funcion": "reforzar la condición de la pregunta", "regla": "18-11-L10"},
  {"t": 1.77, "recurso": "hit en cada «esto» (los platos del alumno ya entran)", "funcion": "contrastar", "regla": "15-11-L3"},
  {"t": 3.67, "recurso": "pill roja «La dieta de siempre»", "funcion": "explicar qué plato es el malo; rojo = negativo", "regla": "6124-P3"},
  {"t": 6.55, "recurso": "píldoras UI ⏳ 1 sem / 2 sem / 🍀 3", "funcion": "identificación: contador de lo poco que dura", "regla": "18-11-L6"},
  {"t": 10.02, "recurso": "riser corto + zoom de golpe en «¿qué pasa?»", "funcion": "pregunta y cambio de bloque", "regla": "15-11-L3"},
  {"t": 10.84, "recurso": "tarjeta pizza (foto real) tachada «Vuelves a lo de antes»", "funcion": "ilustrar el sustantivo con imagen real", "regla": "6124-P6"},
  {"t": 12.24, "recurso": "transición + magic en «Ahora mira este»", "funcion": "giro al plato bueno", "regla": "nota del alumno"},
  {"t": 13.44, "recurso": "píldoras UI ✓ moradas: rico / sacia / minutos", "funcion": "reforzar; mismo componente que las semanas, ahora en positivo", "regla": "18-11-L6"},
  {"t": 17.58, "recurso": "zoom + «absolutamente todas» en serif", "funcion": "énfasis; otra fuente para la palabra (pedido del alumno)", "regla": "18-11-M17"},
  {"t": 19.82, "recurso": "tarjeta plato dieta ✕ «Comer menos y peor» / tarjeta plato rico ✓ «Que te apetezca repetir»", "funcion": "contraste A/B, una imagen por frase", "regla": "6118-P2"},
  {"t": 20.56, "recurso": "zoom de golpe + hit en «peor»", "funcion": "frase fuerte", "regla": "15-11-L3"},
  {"t": 23.88, "recurso": "tarjeta con SU plato de dieta, tachada en «nada»", "funcion": "conectar con la imagen del principio", "regla": "6124-P6"},
  {"t": 27.0, "recurso": "stopdown + motion graphic suelto (plato rico en el centro, círculo, órbita ❌ estricta / ✅ la que mantienes, deco objetos)", "funcion": "la tesis del vídeo, centro de atención", "regla": "18-11-M3 / 18-11-M4 / 18-11-M5"},
  {"t": 31.3, "recurso": "pill roja «📈 Rebote asegurado» + hit", "funcion": "reforzar la consecuencia", "regla": "6124-P3"},
  {"t": 32.85, "recurso": "CTA abajo con foto de perfil, botón Seguir → Siguiendo ✓", "funcion": "conectar / convertir; abajo porque en el selfie la cara ocupa la parte alta", "regla": "18-11-L4 / 18-11-M1"}
 ],
 "faltan_imagenes": [
  "Báscula o gráfico subiendo para «el rebote está asegurado» (usé el emoji 📈)",
  "Calendario o reloj real para las semanas y «en minutos» (usé ⏳ y emoji en píldoras)"
 ],
 "spec": {
  "alumno": "Álvaro Cabrera",
  "titulo_salida": "Álvaro - comer esto o esto #3",
  "bruto": "bruto.mp4",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.25, 9.45],
   [9.68, 12.08],
   [12.24, 15.82],
   [16.08, 23.32],
   [23.54, 26.56],
   [27.0, 32.4],
   [32.7, 34.95]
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
  "cara_y": 0.33,
  "sub_y": 1150,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "subs_palabra": true,
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [10.02, 10.4, 1.1],
   [17.58, 18.3, 1.08],
   [20.5, 20.85, 1.12],
   [31.2, 32.2, 1.06]
  ],
  "transiciones": [12.24, 16.08, 27.0, 32.7],
  "frases": [
   "¿Qué prefieres comer durante",
   "un *año?*",
   "@1.77|*Esto…*",
   "@2.47|o *esto.*",
   "@3.35|Este es el plato",
   "que todo el mundo te pone",
   "cuando pidas una *!dieta.*",
   "@5.97|Lo aguantas una *semana,*",
   "puede que *dos,*",
   "o con mucha suerte,",
   "*tres.*",
   "@9.78|Y luego, ¿qué pasa?",
   "@10.62|Que lo *!dejas*",
   "y vuelves *!al de antes.*",
   "@12.34|Ahora *mira este.*",
   "@13.44|Está *rico,*",
   "te *sacia*",
   "y se hace en *minutos.*",
   "@16.16|Y la mayoría de las veces,",
   "por no decir *&absolutamente todas,*",
   "@18.70|lo que te ayuda realmente",
   "no es *!comer menos*",
   "y *!peor.*",
   "@21.24|Lo que te ayuda es comer algo",
   "que te *apetezca repetir.*",
   "@23.64|Porque el plato *perfecto*",
   "no te sirve *!de nada*",
   "si lo abandonas",
   "al *!décimo día.*",
   "@27.09|La mejor dieta",
   "no es la más *!estricta,*",
   "es la que puedes *mantener,*",
   "@30.0|porque si odias lo que comes,",
   "el *!rebote está asegurado.*",
   "@32.78|Y *sígueme*",
   "para más platos que no te hagan",
   "*$odiar la dieta.*"
  ],
  "sin_subs": [
   [27.0, 29.85]
  ],
  "elementos": [
   {"tipo": "pill", "t0": 1.19, "t1": 2.95, "y": 400, "emoji": "📅", "texto": "1 año", "col": "bueno"},
   {"tipo": "pill", "t0": 3.67, "t1": 5.65, "y": 400, "emoji": "🥦", "texto": "La dieta de siempre", "col": "malo"},
   {"tipo": "pildoras", "ui": true, "t1": 9.45, "y": 330, "tam": 42, "detras": true,
    "items": [
     {"t": 6.55, "texto": "1 semana", "emoji": "⏳"},
     {"t": 7.43, "texto": "2 semanas", "emoji": "⏳"},
     {"t": 9.07, "texto": "3, con suerte", "emoji": "🍀"}
    ]},
   {"tipo": "tarjeta", "t0": 10.84, "t1": 12.08, "x": 800, "y": 420, "lado": 240, "texto": "Vuelves a lo de antes", "img": "../_flow/nuevas/pizza.cut.png", "marca": "no", "t_marca": 11.24, "detras": true},
   {"tipo": "pildoras", "ui": true, "t1": 15.82, "y": 330, "tam": 42, "detras": true,
    "items": [
     {"t": 13.68, "texto": "Está rico", "marca": "si"},
     {"t": 14.38, "texto": "Te sacia", "marca": "si"},
     {"t": 15.34, "texto": "En minutos", "marca": "si"}
    ]},
   {"tipo": "tarjeta", "t0": 19.82, "t1": 23.32, "x": 800, "y": 420, "lado": 260, "texto": "Comer menos y peor", "img": "../_flow/nuevas/plato-dieta.cut.png", "marca": "no", "t_marca": 20.56, "detras": true},
   {"tipo": "tarjeta", "t0": 21.84, "t1": 23.32, "x": 260, "y": 420, "lado": 260, "texto": "Que te apetezca repetir", "img": "platos/izq.cut.png", "marca": "si", "t_marca": 22.82, "blanca": true, "detras": true},
   {"tipo": "tarjeta", "t0": 23.88, "t1": 26.56, "x": 800, "y": 420, "lado": 260, "texto": "El plato «perfecto»", "img": "platos/der.cut.png", "marca": "no", "t_marca": 25.05, "detras": true},
   {"tipo": "tarjeta", "suelta": true, "desenfoca": true, "grid": true, "claro": true, "circulo": true,
    "t0": 27.0, "t1": 29.85, "x": 540, "y": 800, "lado": 380,
    "img": "platos/izq.cut.png",
    "texto_arriba": "La mejor dieta…",
    "texto": "La que puedes mantener",
    "tam": 58,
    "orbita": [
     {"emoji": "❌", "texto": "La más estricta", "x": 290, "y": 1280, "lado": 210, "t": 28.21},
     {"emoji": "✅", "texto": "La que mantienes", "x": 790, "y": 1280, "lado": 210, "t": 29.43}
    ]},
   {"tipo": "pill", "t0": 31.3, "t1": 32.4, "y": 1420, "emoji": "📈", "texto": "Rebote asegurado", "col": "malo"},
   {"tipo": "cta", "t0": 32.85, "t_clic": 33.1, "y": 1430, "boton": "Seguir", "boton_hecho": "Siguiendo ✓"}
  ],
  "mg_esquinas": [
   {"img": "../_flow/v3/balanza.cut.png", "pos": "si"},
   {"img": "../_flow/nuevas/brocoli.cut.png", "pos": "id"}
  ],
  "mg_deco": "objetos",
  "eventos_extra": [
   {"t": 0.3, "type": "riser", "len": 1.1},
   {"t": 1.77, "type": "hit", "g": 0.7},
   {"t": 2.59, "type": "hit", "g": 0.7},
   {"t": 9.7, "type": "riser", "len": 0.5},
   {"t": 12.34, "type": "magic"},
   {"t": 20.56, "type": "hit", "g": 0.8},
   {"t": 26.05, "type": "riser", "len": 0.5},
   {"t": 27.09, "type": "hit"},
   {"t": 31.3, "type": "hit", "g": 0.8},
   {"t": 32.45, "type": "riser", "len": 0.4}
  ],
  "stopdowns": [27.0],
  "musica": "phoenix-1901-instrumental-hq.mp3",
  "musica_desde": 0
 }
}
```

**Lo hice yo:** los tramos, la dirección y todo el spec. **Ya estaba:** el corte y los platos del alumno. Uso el morado `#A259FF` en lugar del azul de la marca propuesta porque lo pide su nota. El cambio de tamaño y de letra va en las palabras clave: sequel a 84 px, serif en «absolutamente todas» y manuscrita en «odiar la dieta».