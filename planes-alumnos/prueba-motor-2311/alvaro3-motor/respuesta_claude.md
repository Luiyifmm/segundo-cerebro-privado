**Comunicado**
El spec de Álvaro #3 está listo (abajo). Miré las dos hojas de fotogramas. Los platos ya los puso el alumno de 1,5 s a 16 s, a la altura del pecho y a los lados. Por eso los subtítulos van en y 1040, justo por encima de los platos. En el tramo selfie (27–32,3 s) la cara llega a y 1380, así que ahí no hay subtítulos: van un motion graphic y dos píldoras en y 1500.

He quitado cinco pausas de 0,4–0,6 s y el fotograma movido de 26,6 s. Ninguna unión queda dentro de una palabra.

**Qué necesito de ti**
Revisa estas palabras. La transcripción las marca como poco fiables y no he podido escucharlas:
- Pongo «¿Qué prefieres **comer durante** un año?», pero la transcripción dice «como tener». Es lo que más importa, porque es el gancho.
- Pongo «te **sacia** y se **hace en** minutos», pero la transcripción dice «te sacen y se hacen minutos». No se ve como subtítulo, porque ahí lo cuentan las píldoras.
- Pongo «no te **sirve** de nada si **lo** abandonas», pero la transcripción dice «no te existe… si la abandonas».
- Pongo «si **odias** lo que comes», pero la transcripción dice «dieras».
- He quitado una «a» de «apetezca a repetir».

Para que un error no arrastre los tiempos de las frases siguientes, cada bloque lleva su ancla `@t|`.

**Pendiente / no comprobado**
- No he corrido `cortes.py`, `margenes.py` ni el paso de caras. He comprobado los márgenes a mano y con caras estimadas.
- No sé cuánto ocupan en altura el CTA, las píldoras y la tarjeta en órbita.
- No he comprobado en fotogramas el corte del alumno en 33,42 s: lo he estimado entre los fotogramas de 33,0 y 33,5 s.
- La tarjeta del plato rico (x 800, y 420) puede rozar el pelo en 20,4 s, aunque no la cara.

```json
{
 "direccion": {
  "formato": "Contraste A/B con plato (\"comer esto o esto\") que acaba en una idea; persona hablando a cámara con los platos ya puestos por el alumno",
  "mensaje": "La mejor dieta no es la más estricta, sino la que te apetece repetir y puedes mantener.",
  "emocion": "Primero sentirse identificado con el cansancio de la dieta de siempre, luego alivio y ganas de probar el plato rico.",
  "gancho": "Pregunta directa con zoom out y riser + whoosh, en el momento en que aparecen los dos platos. La elección entre los dos platos ya es el gancho visual, así que no hace falta un título fijo arriba.",
  "quitar": "Pausas largas entre bloques (9,3–9,7; 15,7–16,1; 23,15–23,6; 32,3–32,7), el fotograma movido de 26,6 s y el silencio inicial.",
  "reforzar": "Cuánto se aguanta la dieta típica (píldoras de semanas en rojo), lo que tiene el plato bueno (píldoras ✓ en morado), el contraste \"menos y peor\" frente a \"apetezca repetir\" con foto real de cada plato, y la frase central como motion graphic.",
  "respirar": "16,1–19,5 (solo subtítulos y un golpe de zoom en \"absolutamente todas\") y 23,6–25,4 (subtítulos y un empujón suave)."
 },
 "decisiones": [
  {"t": 0.25, "recurso": "zoom out de entrada + riser/whoosh (gancho)", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4, 18-11-L10"},
  {"t": 0.29, "recurso": "subtítulos sf_med 44/84, claves en Sequel morado; algunas en serif (mira este, odiar la dieta) y una manuscrita (repetir)", "funcion": "lo que pide el alumno: palabras destacadas en morado, con otro tamaño y otra fuente", "regla": "18-11-L11, 18-11-M17, nota del alumno"},
  {"t": 3.67, "recurso": "píldora roja \"El plato de dieta de siempre\" arriba", "funcion": "identificación con el plato de dieta típico", "regla": "6124-P3 (rojo = negativo)"},
  {"t": 6.4, "recurso": "píldoras UI 1 semana / 2 / con suerte 3 (sin subtítulos)", "funcion": "convertir en algo visible cuánto dura la dieta", "regla": "18-11-L6, 15-11-L5"},
  {"t": 9.74, "recurso": "riser bajo \"¿qué pasa?\" + reencuadre 1,06 que tapa el salto de corte", "funcion": "tensión en la pregunta", "regla": "15-11-L3"},
  {"t": 10.84, "recurso": "tarjeta con foto de pizza \"Vuelta a lo de antes\" ✕", "funcion": "explicar qué es \"lo de antes\" con una imagen concreta", "regla": "6124-P6, 18-11-L1"},
  {"t": 12.34, "recurso": "golpe de zoom en \"Ahora mira este\" + riser", "funcion": "marcar el giro hacia el plato bueno", "regla": "15-11-L3"},
  {"t": 13.44, "recurso": "píldoras ✓ morado: rico / sacia / minutos (sin subtítulos), en el mismo sitio que las rojas", "funcion": "contraste con el bloque de la dieta típica", "regla": "6118-P2, 18-11-L6"},
  {"t": 16.12, "recurso": "transición zoom + desenfoque al cambiar de bloque", "funcion": "lo que pide el alumno (transición en los cambios de plano); separa el bloque del problema del de la solución", "regla": "nota del alumno"},
  {"t": 17.58, "recurso": "golpe de zoom + hit en \"absolutamente todas\"", "funcion": "reforzar la frase fuerte", "regla": "15-11-L3"},
  {"t": 19.82, "recurso": "tarjetas A/B: plato de dieta ✕ \"Menos y peor\" frente a plato rico ✓ \"Te apetece repetir\"", "funcion": "contraste, una imagen por frase", "regla": "6118-P2, 6124-P6"},
  {"t": 23.6, "recurso": "transición en el cambio de plano (más cerrado)", "funcion": "ocultar el salto y dar ritmo", "regla": "nota del alumno"},
  {"t": 25.46, "recurso": "píldora roja \"Abandonas el día 10\" + hit", "funcion": "reforzar la consecuencia", "regla": "15-11-L3"},
  {"t": 27.0, "recurso": "stopdown + motion graphic centrado (plato rico en círculo morado, texto a dos niveles, órbita estricta ✕ / la mantienes ✓, decoración de objetos)", "funcion": "la frase central del vídeo pasa a ser el centro de atención; además tapa el plano selfie, donde la cara no deja sitio para subtítulos", "regla": "18-11-M5, 18-11-M3, 18-11-M4, 18-11-M16"},
  {"t": 30.0, "recurso": "dos píldoras rojas en y 1500 (\"Si odias lo que comes\", \"Rebote asegurado\") + hit en rebote, sin subtítulos", "funcion": "reforzar el aviso sin tapar la cara, que llega a y 1380", "regla": "18-11-M1, 6124-P3"},
  {"t": 33.45, "recurso": "CTA con foto de perfil y botón Seguir → Siguiendo ✓, en y 1300 (la cara queda arriba)", "funcion": "cierre que convierte", "regla": "18-11-L4"},
  {"t": 0.0, "recurso": "música phoenix-1901 (instrumental animado, la propuesta en la marca)", "funcion": "ritmo positivo de hábitos; un solo tema, porque en 35 s la emoción no cambia de verdad", "regla": "18-11-M16, 18-11-L13"}
 ],
 "faltan_imagenes": [
  "Gráfica o báscula subiendo para \"el rebote está asegurado\" (uso emoji 📈)",
  "Calendario o tarjeta tipo Apple \"Día 10\" (uso emoji 📅)"
 ],
 "spec": {
  "alumno": "Álvaro Cabrera",
  "titulo_salida": "Álvaro - comer esto o esto",
  "bruto": "bruto.mp4",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.25, 9.31],
   [9.74, 15.67],
   [16.12, 23.15],
   [23.6, 26.56],
   [27.0, 32.3],
   [32.72, 34.95]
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
  "sub_y": 1040,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [9.74, 11.9, 1.06],
   [12.34, 12.98, 1.12],
   [17.58, 18.3, 1.12],
   [23.82, 24.4, 1.08],
   [31.2, 32.2, 1.08],
   [33.59, 34.4, 1.05]
  ],
  "transiciones": [16.12, 23.6, 33.42],
  "frases": [
   "@0.29|¿Qué prefieres *comer*",
   "durante *un año?*",
   "@1.77|*Esto…*",
   "o *esto.*",
   "@3.35|Este es el plato",
   "que todo el mundo te pone",
   "cuando pidas una *!dieta.*",
   "@5.97|Lo aguantas *!una semana,*",
   "puede que *!dos,*",
   "o con mucha suerte, *!tres.*",
   "@9.78|Y luego, *¿qué pasa?*",
   "@10.62|Que *!lo dejas*",
   "y vuelves *!al de antes.*",
   "@12.34|Ahora *&mira este.*",
   "@13.44|Está *rico,*",
   "te sacia y se hace en *minutos.*",
   "@16.16|Y la mayoría de las veces,",
   "por no decir *absolutamente todas,*",
   "@18.70|lo que te ayuda *realmente*",
   "no es comer *!menos y peor.*",
   "@21.24|Lo que te ayuda es comer algo",
   "que te apetezca *$repetir.*",
   "@23.64|Porque *el plato perfecto*",
   "no te sirve *!de nada*",
   "si lo abandonas *!al décimo día.*",
   "@27.09|La mejor dieta no es *!la más estricta,*",
   "es la que puedes *mantener,*",
   "@30.00|porque si *!odias* lo que comes,",
   "el rebote *!está asegurado.*",
   "@32.78|Y *sígueme*",
   "@33.42|para más *platos*",
   "que no te hagan *&odiar la dieta.*"
  ],
  "sin_subs": [
   [5.9, 9.31],
   [13.4, 15.67],
   [27.0, 32.3],
   [32.72, 33.42]
  ],
  "elementos": [
   {
    "tipo": "pill",
    "t0": 3.67,
    "t1": 5.9,
    "y": 300,
    "emoji": "😩",
    "texto": "El plato de dieta de siempre",
    "col": "malo"
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 9.31,
    "y": 270,
    "tam": 42,
    "items": [
     {"t": 6.4, "texto": "Una semana", "emoji": "😐"},
     {"t": 7.43, "texto": "Puede que dos", "emoji": "😓"},
     {"t": 9.07, "texto": "Con suerte, tres", "emoji": "🍀"}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 10.84,
    "t1": 11.95,
    "x": 800,
    "y": 470,
    "lado": 340,
    "img": "../_flow/nuevas/pizza.cut.png",
    "texto": "Vuelta a lo de antes",
    "marca": "no",
    "t_marca": 11.24
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 15.67,
    "y": 270,
    "tam": 42,
    "items": [
     {"t": 13.44, "texto": "Está rico", "marca": "si"},
     {"t": 14.28, "texto": "Te sacia", "marca": "si"},
     {"t": 15.12, "texto": "Listo en minutos", "marca": "si"}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 19.82,
    "t1": 23.15,
    "x": 230,
    "y": 430,
    "lado": 340,
    "img": "../_flow/nuevas/plato-dieta.cut.png",
    "texto": "Menos y peor",
    "marca": "no",
    "t_marca": 20.56
   },
   {
    "tipo": "tarjeta",
    "t0": 21.84,
    "t1": 23.15,
    "x": 800,
    "y": 420,
    "lado": 340,
    "img": "../_flow/nuevas/plato-rico.cut.png",
    "texto": "Te apetece repetir",
    "marca": "si",
    "t_marca": 22.82
   },
   {
    "tipo": "pill",
    "t0": 25.46,
    "t1": 26.56,
    "y": 300,
    "emoji": "📅",
    "texto": "Abandonas el día 10",
    "col": "malo"
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "circulo": true,
    "t0": 27.09,
    "t1": 29.85,
    "x": 540,
    "y": 880,
    "lado": 380,
    "img": "../_flow/nuevas/plato-rico.cut.png",
    "texto_arriba": "La mejor dieta no es la más estricta",
    "texto": "LA QUE PUEDES MANTENER",
    "tam": 58,
    "orbita": [
     {"img": "../_flow/nuevas/plato-dieta.cut.png", "texto": "Estricta", "marca": "no", "x": 260, "y": 1340, "lado": 210, "t": 28.21},
     {"emoji": "🔁", "texto": "La mantienes", "x": 820, "y": 1340, "lado": 210, "t": 29.43}
    ]
   },
   {
    "tipo": "pill",
    "t0": 30.0,
    "t1": 31.18,
    "y": 1500,
    "emoji": "😖",
    "texto": "Si odias lo que comes",
    "col": "malo"
   },
   {
    "tipo": "pill",
    "t0": 31.2,
    "t1": 32.3,
    "y": 1500,
    "emoji": "📈",
    "texto": "Rebote asegurado",
    "col": "malo"
   },
   {
    "tipo": "cta",
    "t0": 33.45,
    "t_clic": 34.3,
    "y": 1300,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   }
  ],
  "mg_deco": "objetos",
  "mg_esquinas": [
   {"img": "../_flow/v3/balanza.cut.png", "pos": "si"},
   {"img": "../_flow/v3/mancuerna.cut.png", "pos": "id"}
  ],
  "musica": "phoenix-1901-instrumental-hq.mp3",
  "musica_desde": 0,
  "stopdowns": [27.0],
  "eventos_extra": [
   {"t": 9.74, "type": "riser", "len": 0.6},
   {"t": 11.95, "type": "riser", "len": 0.4},
   {"t": 17.58, "type": "hit", "g": 0.8},
   {"t": 20.56, "type": "hit", "g": 0.6},
   {"t": 26.07, "type": "hit", "g": 0.8},
   {"t": 27.09, "type": "magic"},
   {"t": 31.3, "type": "hit", "g": 0.9},
   {"t": 32.72, "type": "riser", "len": 0.6}
  ]
 }
}
```