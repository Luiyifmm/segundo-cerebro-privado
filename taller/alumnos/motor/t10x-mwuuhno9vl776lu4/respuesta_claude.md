Hecho: el spec para el reel de Jorge está abajo. No he renderizado nada ni he pasado `cortes.py`, `margenes.py` ni el control de caras.

- **Corte:** quedan cinco tramos. Solo he quitado silencios entre tomas, como pedía Jorge, y paso de 36,1 s a unos 33,5 s.
- **Clip del antes y después (10–12,9 s):** las hojas muestran que el bruto lleva dentro un clip de sus propias piernas. Es la prueba del vídeo, así que lo dejo entero y le pongo una pausa con riser justo antes.
- **Gancho:** la primera frase es un cliente que le habla. La muestro como un mensaje directo de Instagram, con zoom out y sonido al empezar. A los 2,94 s, «Falso.» lleva un golpe de zoom y un impacto.
- **Lista de tres causas:** las tres se quedan como píldoras debajo del pecho. Son el contenido central, y quitar dos dejaría el mensaje cojo.
- **Semana y finde:** un gráfico de calendario con la pizza y el vino en sábado y domingo. Luego un silencio, y el remate («ya sabemos lo que haces») con zoom a la cara.
- **Genética:** el gráfico central es «No es un factor limitante».
- **Final:** botón de seguir con su foto de perfil.

```json
{
 "direccion": {
  "formato": "Talking head de mito y verdad, con prueba personal (antes y después) y lista de causas. Fitness rápido, informal, de tú a tú.",
  "mensaje": "Si tus piernas no crecen no es por la genética: te falla el sistema, la nutrición o la constancia (sobre todo el finde).",
  "emocion": "Que se sienta pillado («ese soy yo», sobre todo con el finde) y luego con esperanza: «si lo hago bien, crecen sí o sí».",
  "gancho": "La queja del cliente como mensaje de Instagram que se escribe sobre el pecho, con zoom out y sonido de entrada. Luego un corte seco a «Falso.» con golpe de zoom e impacto. Funciona porque es la queja del espectador y se la rompe en menos de 3 s.",
  "quitar": "Solo silencios entre tomas: 2,14→2,94 (se queda en 0,7 s), 24,80→25,86 y 26,48→27,57 (se quedan en ~0,45 s cada uno). Tras «A mí tampoco me crecían» dejo ~0,6 s de silencio como pausa antes de mostrar la prueba. Ninguna frase se quita.",
  "reforzar": "El clip del antes y después (prueba, 10–12,9 s), las 3 causas (píldoras), la semana frente al finde (calendario), «no es un factor limitante» (gráfico central) y el remate «sí o sí».",
  "respirar": "La pausa antes del clip (9,05–9,9). El «y… ya sabemos lo que haces» (silencio 23,36–23,88 antes del remate). Y el cierre 32,5–35,8 con la persona limpia y un zoom lento."
 },
 "decisiones": [
  {"t": 0.36, "recurso": "dm (mensaje de Instagram con «escribiendo…») + zoom out de entrada con sonido", "funcion": "identificación: es la queja del espectador; el zoom out marca el arranque", "regla": "18-11-M7 + 15-11-L4 + 18-11-L10"},
  {"t": 2.94, "recurso": "golpe de zoom 1.15 + impacto + clave roja «Falso.»", "funcion": "contrastar: romper la creencia", "regla": "15-11-L8 + color con sentido (6124-P3)"},
  {"t": 7.87, "recurso": "zoom 1.10 en «A mí tampoco me crecían»", "funcion": "conectar: confesión personal", "regla": "recurso de zoom con función"},
  {"t": 9.05, "recurso": "silencio + riser hacia el clip del antes y después, sonido «magic» al aparecer", "funcion": "emocionar: silencio antes del momento fuerte, la prueba", "regla": "18-11-M16"},
  {"t": 10.1, "recurso": "pill «Mis piernas, antes y ahora» encima del clip (y 400)", "funcion": "explicar qué se está viendo", "regla": "16-11-L11 (la prueba a pantalla completa ya viene así en el bruto)"},
  {"t": 13.77, "recurso": "píldoras UI de la lista de 3 causas, debajo de los subtítulos (y 1330)", "funcion": "explicar y retener la lista; se mantiene entera porque es el núcleo del mensaje", "regla": "18-11-L6 (píldoras UI) · excepción razonada a 6124-P1"},
  {"t": 20.6, "recurso": "calendario motion graphic: lunes–viernes llenos, sábado pizza, domingo vino; deco «objetos»", "funcion": "identificación + contraste visual semana/finde", "regla": "15-11-L5 + 18-11-M3 + 18-11-L1 (alimentos con foto real, recortes existentes)"},
  {"t": 23.88, "recurso": "corte de vuelta a la persona + zoom 1.15 en el remate «ya sabemos lo que haces»", "funcion": "humor: remate del chiste", "regla": "15-11-L8"},
  {"t": 25.86, "recurso": "impacto + clave roja «Así no funciona.»", "funcion": "reforzar la frase fuerte", "regla": "efectos 15-11-L3"},
  {"t": 30.41, "recurso": "tarjeta suelta (motion graphic claro) 🧬 «No es un factor limitante»", "funcion": "contrastar: el giro del vídeo", "regla": "18-11-M5 + 18-11-M3"},
  {"t": 32.48, "recurso": "zoom lento 1.06 + clave «sí o sí» en amarillo", "funcion": "cierre con esperanza", "regla": "color con sentido"},
  {"t": 33.3, "recurso": "CTA con foto de perfil, botón Seguir → Siguiendo", "funcion": "conversión al final de la promesa", "regla": "18-11-L4"},
  {"t": 0.0, "recurso": "música connor-price trendsetter (la de la marca propuesta), sin cambios", "funcion": "ritmo de fitness rápido", "regla": "18-11-L13 (fitness rápido: tema de tendencia)"}
 ],
 "faltan_imagenes": [
  "ADN o genética en foto real para el gráfico de 30,4 s (ahora va emoji 🧬)",
  "Cerveza o copas de finde para el domingo del calendario (va vino.cut.png, que existe)"
 ],
 "spec": {
  "alumno": "Jorge Robledo",
  "video_id": "mwuuhno9vl776lu4",
  "titulo_salida": "Jorge - No crecen tus piernas",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.36, 2.30],
   [2.86, 24.95],
   [25.78, 26.62],
   [27.48, 35.85]
  ],
  "marca": {
   "nombre": "Jorge Robledo",
   "inicial": "J",
   "usuario": "@robledojorge8",
   "rol": "Entrenador personal",
   "bueno": "#FFD60A",
   "malo": "#FF4D4D",
   "clave_font": "sequel",
   "foto": "../_perfiles/robledojorge8.jpg"
  },
  "cara_y": 0.45,
  "sub_y": 1180,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [2.94, 3.40, 1.15],
   [7.87, 9.05, 1.10],
   [23.88, 24.85, 1.15],
   [25.86, 26.55, 1.10],
   [32.48, 35.80, 1.06]
  ],
  "transiciones": [12.95, 27.48],
  "frases": [
   "Jorge, es que a mí no me crecen las piernas.",
   "@2.94|*!Falso.*",
   "Tus piernas *sí que crecen.*",
   "Otra cosa es que estés haciendo *!todo mal*",
   "y que por eso no te crezcan las piernas.",
   "@7.87|A mí *tampoco me crecían.*",
   "@12.97|O no estás aplicando un *sistema de entrenamiento* adecuado,",
   "@15.03|o no estás dando a tu cuerpo los *nutrientes*",
   "que necesita para *recuperarse,*",
   "@18.15|o no estás aplicando la *constancia* que necesita.",
   "@20.33|Igual te tiras toda la semana muy bonito,",
   "haciendo todo muy bien,",
   "llega el *!fin de semana* y",
   "@23.88|ya sabemos *!lo que haces.*",
   "@25.86|*!Así no funciona.*",
   "@27.57|La genética juega un papel *fundamental*",
   "en el desarrollo muscular de las piernas,",
   "pero *no es un factor limitante,*",
   "ni mucho menos.",
   "@32.48|Si haces las cosas *bien,*",
   "tus piernas van a crecer *sí o sí.*"
  ],
  "elementos": [
   {
    "tipo": "dm",
    "t0": 0.36,
    "t1": 2.30,
    "y": 1480,
    "emoji": "🙋‍♂️",
    "items": [
     {"t": 0.75, "texto": "Jorge, es que a mí no me crecen las piernas"}
    ],
    "escribiendo": 0.3
   },
   {
    "tipo": "pill",
    "t0": 10.1,
    "t1": 12.9,
    "y": 400,
    "emoji": "📈",
    "texto": "Mis piernas, antes y ahora",
    "col": "bueno"
   },
   {
    "tipo": "pildoras",
    "ui": true,
    "t1": 20.30,
    "y": 1330,
    "tam": 44,
    "items": [
     {"t": 13.77, "texto": "Sistema de entrenamiento", "emoji": "🏋️"},
     {"t": 16.05, "texto": "Nutrientes", "emoji": "🥩"},
     {"t": 19.03, "texto": "Constancia", "emoji": "📅"}
    ]
   },
   {
    "tipo": "calendario",
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 20.60,
    "t1": 23.86,
    "y": 760,
    "ancho": 860,
    "dias": 7,
    "emoji": "💪",
    "titulo": "Tu semana",
    "t_llenar": [20.93, 22.40],
    "por_dia": {
     "6": {"img": "../_flow/nuevas/pizza.cut.png", "t": 23.04},
     "7": {"img": "../_flow/nuevas/vino.cut.png", "t": 23.30}
    },
    "orbita": [
     {"emoji": "✅", "texto": "Lunes a viernes", "x": 300, "y": 1130, "lado": 210, "t": 21.27},
     {"emoji": "❌", "texto": "El finde", "x": 780, "y": 1130, "lado": 210, "t": 23.04}
    ]
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 30.41,
    "t1": 32.45,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "🧬",
    "texto_arriba": "La genética influye",
    "texto": "No es un factor limitante",
    "tam": 58
   },
   {
    "tipo": "cta",
    "t0": 33.30,
    "t_clic": 34.58,
    "y": 250,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   }
  ],
  "sin_subs": [
   [0.36, 2.30],
   [20.60, 23.86],
   [30.41, 32.45]
  ],
  "mg_deco": "objetos",
  "mg_esquinas": [
   {"img": "../_flow/v3/mancuerna.cut.png", "pos": "si"},
   {"img": "../_flow/nuevas/plato-dieta.cut.png", "pos": "id"}
  ],
  "musica": "connor-price-haviah-mighty-koren-trendsetter-instr.mp3",
  "musica_desde": 0,
  "stopdowns": [9.05, 23.40],
  "eventos_extra": [
   {"t": 2.94, "type": "hit"},
   {"t": 9.10, "type": "riser", "len": 0.8},
   {"t": 10.0, "type": "magic"},
   {"t": 12.55, "type": "riser", "len": 0.4},
   {"t": 20.05, "type": "riser", "len": 0.5},
   {"t": 23.88, "type": "hit", "g": 0.7},
   {"t": 25.86, "type": "hit"},
   {"t": 27.10, "type": "riser", "len": 0.5},
   {"t": 31.32, "type": "hit", "g": 0.8}
  ]
 }
}
```

**Lo que no está comprobado:**
- **Inicio del clip:** según la hoja de fotogramas entra entre 9,5 y 10,0 s. Los efectos de sonido van puestos a 10,0 s; hay que ajustarlos si la muestra (`muestra.py`) dice otra cosa.
- **Persona del antes y después:** que el clip sea de Jorge lo deduzco de «a mí tampoco me crecían» y de los tatuajes. Si es un cliente, hay que cambiar el texto de la pill.
- **Letra de las palabras clave:** la marca pide komet, pero el spec solo admite sequel, montserrat, playfair o poppins. He puesto sequel, que es la más parecida.
- **Píldoras abajo (y 1330):** tapan las manos mientras Jorge cuenta con los dedos, no la cara. Arriba no caben sin quedar detrás de la cabeza. `margenes.py` tiene que confirmar que el borde de abajo queda por encima de 1580.
- **CTA:** Jorge no pide nada en voz. El botón de seguir lo añadí yo; si no gusta, se quita sin tocar nada más.
- **Lista de tres:** contradice la regla de quedarse con el punto más fuerte. La mantengo entera a propósito porque es el contenido central del vídeo.