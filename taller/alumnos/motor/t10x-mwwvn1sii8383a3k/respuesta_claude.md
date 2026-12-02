Comunicado: he mirado la hoja de fotogramas. El bruto tiene 3 planos: el gag inclinado (0–0,95 s), la broma de frente (1–2,9 s) y la explicación (3–7,8 s); después viene la demo en la polea (7,8 s–final). Este es el spec completo.

```json
{
 "direccion": {
  "formato": "Corrección de técnica (error común → cómo se hace) con un gag de gancho. Fitness rápido de unos 18 s.",
  "mensaje": "En las elevaciones laterales en polea, inclínate hacia la polea y no hacia el lado contrario, y no subas la mano por encima del hombro.",
  "emocion": "Primero risa e identificación («yo hago eso»); después claridad y ganas de probarlo en el gym.",
  "gancho": "Plano 0–0,95 s: él inclinado haciendo mal el ejercicio. Entra con zoom out y su sonido, y una píldora roja «Así no». Al segundo, corte a la broma «¿qué eres, la torre de Pisa o qué?» con zoom de golpe al remate. Aquí el gancho es la imagen del error y no un título, porque la broma solo se entiende si el espectador ve antes la inclinación (18-11-L10).",
  "quitar": "Nada. Solo hay una toma por frase y las pausas de la demo (8,9–9,45 / 10,35–11,07 / 11,57–12,59) son el propio movimiento del ejercicio: si las corto, el gesto salta en el mismo encuadre. Arranco en 0,0 aunque la primera palabra llega en 0,83, porque esos 0,8 s son el planteamiento visual del chiste. No es un hueco vacío.",
  "reforzar": "El contraste A/B, con píldoras ✕ «Lado contrario» / ✓ «Hacia la polea». El beneficio «mucho mayor», con zoom. Los tres pasos de la demo, con píldoras UI sobre las piernas, para no tapar ni la cara ni el brazo que sube. «Nunca» y «correctamente» llevan su impacto.",
  "respirar": "La demo en la polea (9,45–13,1 s): solo píldoras y subtítulo, sin zooms, para que se vea el recorrido completo del brazo. Hay un stopdown de música en «Nunca» (13,43) para que la advertencia pese."
 },
 "decisiones": [
  {"t": 0.0, "recurso": "Zoom out de entrada + whoosh/boom (gancho)", "funcion": "Recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 0.05, "recurso": "Píldora roja «Así no» sobre las piernas del plano inclinado", "funcion": "Contrastar: marca la postura como error antes de la broma", "regla": "6124-P3 (rojo = negativo)"},
  {"t": 2.04, "recurso": "Zoom de golpe 1,15 en «torre de Pisa» + hit", "funcion": "Remate del chiste", "regla": "15-11-L8"},
  {"t": 2.93, "recurso": "Transición zoom+desenfoque en el cambio de plano a la explicación", "funcion": "Pasar de la broma a la instrucción", "regla": "15-11-L3 (sonido en cada corte)"},
  {"t": 4.24, "recurso": "Píldoras UI ✕ «Lado contrario» / ✓ «Hacia la polea», cada una en su palabra", "funcion": "Contrastar A/B literal a cada frase", "regla": "6118-P2 + 18-11-L6"},
  {"t": 7.36, "recurso": "Zoom 1,10 en «mucho mayor»", "funcion": "Reforzar el beneficio", "regla": "18-11-M16 (impacto en frase fuerte)"},
  {"t": 7.85, "recurso": "Transición + riser corto a la demo", "funcion": "Cambio de bloque: de la teoría a la práctica", "regla": "15-11-L3 + 18-11-L12"},
  {"t": 9.53, "recurso": "Píldoras UI de pasos (✓ inclínate, ✓ hasta el hombro, ✕ nunca por encima) sobre las piernas, con sonido UI", "funcion": "Explicar la técnica paso a paso sin tapar la cara ni el brazo", "regla": "15-11-L5 + 18-11-L12"},
  {"t": 13.43, "recurso": "Stopdown de música + hit en «Nunca»", "funcion": "Silencio antes del momento fuerte; la advertencia pesa", "regla": "18-11-M16"},
  {"t": 16.92, "recurso": "Clave verde «correctamente» + magic + zoom suave 1,06", "funcion": "Remate final positivo", "regla": "6124-P3 + 18-11-M16"},
  {"t": 0.0, "recurso": "Música phonk viral de gym (Gigachad theme, phonk house)", "funcion": "Lo pide el alumno: música que enganche y sea viral en fitness", "regla": "Nota del alumno > 18-11-L13"},
  {"t": 15.63, "recurso": "SIN CTA", "funcion": "El alumno no pide seguir ni escribir y no hay foto de perfil. Un botón encima del final taparía la demo correcta, que es el remate del vídeo.", "regla": "Cada recurso necesita función"}
 ],
 "faltan_imagenes": [
  "Torre de Pisa recortada (Flow, croma verde) para una tarjeta inclinada junto a él en la broma (1–2,9 s). No hay emoji de la torre de Pisa (🗼 es la de Tokio), así que de momento va solo con zoom y subtítulo.",
  "Polea/cable recortada (Flow) para la tarjeta «Hacia la polea». De momento, píldora ✓ sin imagen."
 ],
 "spec": {
  "alumno": "José Fernández Casadevall",
  "titulo_salida": "José - elevaciones laterales torre de Pisa",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.0, 17.75]
  ],
  "marca": {
   "nombre": "José Fernández",
   "inicial": "J",
   "usuario": "@josefitcasadevall",
   "rol": "Entrenador personal · técnica",
   "bueno": "#34C759",
   "malo": "#FF453A",
   "clave_font": "montserrat"
  },
  "cara_y": 0.27,
  "sub_y": 900,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [2.04, 2.62, 1.15],
   [7.36, 7.78, 1.10],
   [16.92, 17.48, 1.06]
  ],
  "transiciones": [2.93, 7.85],
  "frases": [
   "Si no, ¿qué eres,",
   "*!la torre de Pisa* o qué?",
   "@2.98|Y si quieres *inclinarte,*",
   "no lo hagas hacia *!el lado contrario,*",
   "sino hacia *la polea,*",
   "porque así el recorrido",
   "será *mucho mayor.*",
   "@7.80|Usar la polea de soporte.",
   "@9.45|Te *inclinas un poco*",
   "y *subes*",
   "hasta aquí.",
   "@13.43|*!Nunca* la mano que suba",
   "por encima *!del hombro.*",
   "@15.63|Y así sí lo estarás haciendo",
   "*correctamente.*"
  ],
  "elementos": [
   {
    "tipo": "pill",
    "t0": 0.05,
    "t1": 0.95,
    "y": 1400,
    "emoji": "❌",
    "texto": "Así no",
    "col": "malo"
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 7.8,
    "y": 1300,
    "tam": 44,
    "items": [
     {"t": 4.24, "texto": "Lado contrario", "marca": "no"},
     {"t": 5.28, "texto": "Hacia la polea", "marca": "si"}
    ]
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 15.5,
    "y": 1300,
    "tam": 42,
    "items": [
     {"t": 9.53, "texto": "Inclínate un poco", "marca": "si"},
     {"t": 12.59, "texto": "Sube hasta el hombro", "marca": "si"},
     {"t": 13.43, "texto": "Nunca por encima", "marca": "no"}
    ]
   }
  ],
  "musica": "g3oxem-gigachad-theme-phonk-house-version.mp3",
  "musica_desde": 0,
  "stopdowns": [13.43],
  "eventos_extra": [
   {"t": 2.4, "type": "hit", "g": 0.8},
   {"t": 7.35, "type": "riser", "len": 0.5},
   {"t": 13.43, "type": "hit", "g": 0.7},
   {"t": 16.92, "type": "magic"}
  ]
 }
}
```

**Qué necesito de ti:** nada para lanzarlo. Si quieres la torre de Pisa o la polea en imagen, hay que generarlas en Flow (lo indico en `faltan_imagenes`).

**Pendiente / no comprobado:**
- No he podido abrir el generador (el sandbox solo me deja leer esta carpeta). Por eso solo uso campos que salen en los ejemplos (`pill`, `pildoras`, zooms, transiciones, eventos). Descarté `flecha` y `foco` porque no conozco sus campos, aunque una flecha a mano en «hasta aquí» sería lo ideal.
- `sub_y: 900` va sobre la camiseta negra, para que se lea; las píldoras en y 1300 van sobre el pantalón gris. No lo he comprobado en el fotograma animado.
- Sin pasar: `cortes.py`, `margenes.py` ni el paso `caras`. Los límites del tramo (0,0 y 17,75) caen fuera de palabras, pero el script no los ha medido.
- «Si no» (0,83) y «Usar la» (7,80) son palabras poco fiables. Las dejé literales, pero hay que escucharlas.
- No sé en qué segundo entra el drop de la música elegida.