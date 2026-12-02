Lo que hice: miré las 3 hojas de fotogramas y decidí la edición. Lo que no comprobé: no ejecuté `cortes.py`, `margenes.py`, `muestra.py` ni el paso `caras`. Las posiciones las calculé a mano con los datos de Vision y las hojas.

**Comunicado**
- **Formato:** cabeza parlante educativa, con una lista de 4 componentes y la analogía del alumno ("ir bien vestido") como columna del vídeo.
- **Gancho:** el vídeo arranca con "suplemento que no necesitas", con zoom out, whoosh y una tarjeta 🥤 tachada. La afirmación ya choca por sí sola, así que no hace falta título arriba.
- **Lista de 4:** me salto la regla de "quedarse con el punto más fuerte" porque los 4 componentes son el tema del vídeo según su título. Quito todas las pausas internas.
- **Colores:** su marca es roja, así que el rojo hace de color clave y también de negativo. La regla del rojo para lo negativo queda subordinada a su nota.
- **Dos gráficos animados a pantalla completa:**
  - La analogía de ir bien vestido.
  - El remate "no es lo esencial". La órbita de este (entreno, dieta, descanso) muestra qué sí es la base. Él no lo dice: es una ayuda visual añadida por mí.

```json
{
 "direccion": {
  "formato": "Cabeza parlante educativa: lista de 4 componentes, sostenida por una analogía (ir bien vestido al gimnasio) que abre y cierra el vídeo",
  "mensaje": "El preentreno es un plus de motivación, como ir bien vestido a entrenar, pero no es la base para ganar músculo.",
  "emocion": "Sorpresa al principio («no lo necesitas»), curiosidad en la lista y alivio al final: lo que importa es otra cosa",
  "gancho": "Arranca en la primera palabra con zoom out y whoosh. Una tarjeta 🥤 «Pre-entreno» se marca en negativo en «no necesitas». La contradicción (un fitness que lo toma y dice que no hace falta) ya funciona como gancho, así que no pongo título arriba (18-11-L10)",
  "quitar": "Pausas de más de 0,3 s entre bloques (19.5, 26.0, 33.3, 39.3, 42.4, 44.6, 46.2, 50.6, 57.4) y el aire final. La lista de 4 se mantiene entera porque es el tema del vídeo, pero sin pausas internas",
  "reforzar": "La analogía de la ropa (gráfico animado con 👕, motivación y ganas), cada componente con su tarjeta en el lado libre de la cara, el remate «no es lo esencial» como segundo gráfico animado con la base real (entreno, dieta, descanso) y el CTA de seguir",
  "respirar": "En la pregunta «¿Y de qué se compone?» (14.45, riser antes de la lista) y en el silencio antes de «pero no es lo más esencial» (51.08)"
 },
 "decisiones": [
  {"t": 0.05, "recurso": "gancho zoom out + whoosh + sub_drop", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
  {"t": 0.76, "recurso": "tarjeta 🥤 «Pre-entreno» que pasa a negativo en «no necesitas» (2.38), con impacto", "funcion": "contrastar: el objeto que sostiene frente a la frase que lo niega", "regla": "18-11-L10 / 15-11-L3"},
  {"t": 5.76, "recurso": "tarjeta 💪 «Masa muscular» en negativo a la izquierda (la cara está a la derecha) + zoom de golpe en «por sí solo»", "funcion": "reforzar la tesis", "regla": "6124-P6"},
  {"t": 7.5, "recurso": "riser corto bajo la pregunta", "funcion": "cambio de bloque", "regla": "15-11-L3"},
  {"t": 9.21, "recurso": "gráfico animado con tarjeta suelta, fondo claro y cuadrícula: 👕 «Ir bien vestido», en órbita 🔥 Motivación y ⚡ Ganas; esquinas mancuerna y kettlebell (mg_deco objetos); sin subtítulos", "funcion": "explicar la analogía que pidió el alumno; es el centro del mensaje", "regla": "18-11-M3 / 18-11-M5 / nota del alumno"},
  {"t": 14.45, "recurso": "transición + riser bajo «¿Y de qué se compone?»", "funcion": "anunciar la lista y respirar", "regla": "15-11-L3"},
  {"t": 17.74, "recurso": "tarjetas por componente, alternando el lado libre de la cara (☕ Cafeína, 🧪 Taurina en negativo en «no lo veo tan útil», 🩸 Citrulina en positivo en «mi favorito», ⚡ Beta-alanina)", "funcion": "explicar: que cada nombre técnico tenga cara", "regla": "6124-P6 / 18-11-L8"},
  {"t": 24.29, "recurso": "zoom de golpe en «tan útil como la cafeína»", "funcion": "contrastar la taurina con la cafeína", "regla": "15-11-L8 (remate)"},
  {"t": 43.9, "recurso": "riser + transición en «Entonces, ¿tienes que tomar pre-entreno?» y zoom", "funcion": "cambio de bloque hacia la conclusión", "regla": "15-11-L3"},
  {"t": 46.9, "recurso": "tarjeta 👕 «¿Te ayuda?» (vuelve la analogía)", "funcion": "conectar el cierre con la analogía", "regla": "18-11-L8"},
  {"t": 51.08, "recurso": "silencio antes + impacto + gráfico animado «Una ayuda más / No es lo esencial» con órbita Entreno (mancuerna), Dieta (plato), 😴 Descanso", "funcion": "reforzar el mensaje final y mostrar cuál es la base de verdad", "regla": "18-11-M16 / 18-11-M5 / 18-11-M3"},
  {"t": 55.8, "recurso": "CTA @josefitcasadevall con botón Seguir → Siguiendo ✓ (sin foto: no la hay)", "funcion": "conversión", "regla": "18-11-L4 (sin foto disponible)"},
  {"t": 0, "recurso": "música de tendencia con energía (Trendsetter), −21 LUFS con bajada bajo la voz", "funcion": "ritmo de vídeo fitness rápido", "regla": "18-11-M14 / 18-11-M16"}
 ],
 "faltan_imagenes": [
  "Bote de preentreno genérico (foto real en Flow, croma) para la tarjeta del gancho: va con emoji 🥤",
  "Taza o grano de café para Cafeína: emoji ☕",
  "Taurina, citrulina malato y beta-alanina (polvo o cápsula, foto real de producto genérico): emojis 🧪 🩸 ⚡",
  "Camiseta o ropa de gimnasio doblada (para la analogía): emoji 👕",
  "Foto de perfil de Instagram para el CTA (@josefitcasadevall)"
 ],
 "spec": {
  "alumno": "José Fernández Casadevall",
  "titulo_salida": "José - el preentreno no lo necesitas",
  "bruto": "bruto.mov",
  "palabras": "prep/palabras.json",
  "tiempos": "bruto",
  "hdr": true,
  "version": "v3",
  "tramos": [
   [0.05, 19.56],
   [19.88, 26.05],
   [26.41, 33.36],
   [33.63, 39.38],
   [39.62, 42.42],
   [42.74, 44.68],
   [45.0, 46.22],
   [46.48, 50.7],
   [51.08, 53.88],
   [54.02, 57.44],
   [57.83, 58.45]
  ],
  "marca": {
   "nombre": "José Fernández",
   "inicial": "J",
   "usuario": "@josefitcasadevall",
   "rol": "Entrenador · fuerza y suplementación sin humo",
   "bueno": "#E3262F",
   "malo": "#FF453A",
   "clave_font": "sequel"
  },
  "cara_y": 0.3,
  "sub_y": 1150,
  "subs_tam": [44, 84],
  "subs_ancho": 840,
  "subs_fuente": "sf_med",
  "gancho": {"zoom_out": true, "sonido": true},
  "zooms": [
   [6.26, 7.3, 1.1],
   [24.29, 25.29, 1.1],
   [45.06, 46.16, 1.1]
  ],
  "transiciones": [14.45, 45.0],
  "frases": [
   "Hoy te traigo el *pre-entreno,*",
   "suplemento que *!no necesitas.*",
   "¿Y por qué digo esto?",
   "@4.12|Porque al final es un suplemento",
   "que *!no te hace ganar*",
   "*masa muscular* por sí solo.",
   "@7.42|Entonces, ¿por qué yo tomo *pre-entreno?*",
   "@9.06|Por el simple hecho que también",
   "muy bien vestido a gimnasio,",
   "para venir con esa motivación y esas ganas,",
   "pues esto también es una ayuda.",
   "@14.45|¿Y de qué se compone?",
   "@15.61|Pues el primer componente",
   "y el que más vas a notar es la *cafeína.*",
   "Te va a dar el *foco mental...*",
   "@19.92|y también esa *energía* para entrenar.",
   "@21.34|Segundo es la *taurina,*",
   "que también está relacionada con el rendimiento,",
   "pero yo *!no lo veo tan útil* como la cafeína.",
   "@25.39|En tercer lugar,",
   "@26.47|tiene *citrulina malato,*",
   "que es *mi favorito*",
   "y es porque nos ayuda a activar el *flujo sanguíneo,*",
   "a dar esa sensación de *bombeo* al entrenar.",
   "@33.69|Y por último, está la *betalanina,*",
   "que es como el más querido,",
   "porque te da esa sensación de *picazón*",
   "que a mucha gente le gusta, pero realmente",
   "@39.68|es un componente más enfocado",
   "para deportes de *alto rendimiento* y",
   "@42.80|entrenos más largos.",
   "@44.20|Entonces,",
   "@45.06|¿tienes que tomar *pre-entreno?*",
   "@46.54|Pues hazte la pregunta",
   "de si ir *bien vestido* al gimnasio",
   "a ti te ayuda o no.",
   "@49.94|Es una *ayuda más,*",
   "@51.14|pero *!no es lo más esencial*",
   "de la cadena para ganar masa muscular.",
   "@54.06|Y si quieres que hable más sobre estos temas,",
   "suplementos, qué es necesario y qué no,",
   "@57.89|*dale a seguir.*"
  ],
  "sin_subs": [
   [9.06, 14.43],
   [51.08, 53.88]
  ],
  "elementos": [
   {
    "tipo": "tarjeta",
    "t0": 0.76,
    "t1": 3.9,
    "x": 800,
    "y": 760,
    "lado": 340,
    "emoji": "🥤",
    "texto": "Pre-entreno",
    "marca": "no",
    "t_marca": 2.38
   },
   {
    "tipo": "tarjeta",
    "t0": 5.76,
    "t1": 7.36,
    "x": 260,
    "y": 820,
    "lado": 340,
    "emoji": "💪",
    "texto": "Masa muscular",
    "marca": "no",
    "t_marca": 6.8
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 9.21,
    "t1": 14.43,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "👕",
    "texto_arriba": "Como ir",
    "texto": "Bien vestido",
    "tam": 64,
    "circulo": true,
    "orbita": [
     {"emoji": "🔥", "texto": "Motivación", "x": 230, "y": 1240, "lado": 210, "t": 12.21},
     {"emoji": "⚡", "texto": "Ganas", "x": 540, "y": 1290, "lado": 210, "t": 12.89},
     {"emoji": "✅", "texto": "Una ayuda", "x": 850, "y": 1240, "lado": 210, "t": 14.11}
    ]
   },
   {
    "tipo": "tarjeta",
    "t0": 17.74,
    "t1": 21.3,
    "x": 800,
    "y": 820,
    "lado": 340,
    "emoji": "☕",
    "texto": "1 · Cafeína",
    "marca": "si",
    "t_marca": 18.8
   },
   {
    "tipo": "tarjeta",
    "t0": 21.72,
    "t1": 25.99,
    "x": 240,
    "y": 820,
    "lado": 340,
    "emoji": "🧪",
    "texto": "2 · Taurina",
    "marca": "no",
    "t_marca": 24.0
   },
   {
    "tipo": "tarjeta",
    "t0": 26.75,
    "t1": 33.36,
    "x": 800,
    "y": 820,
    "lado": 340,
    "emoji": "🩸",
    "texto": "3 · Citrulina",
    "marca": "si",
    "t_marca": 28.53
   },
   {
    "tipo": "tarjeta",
    "t0": 34.81,
    "t1": 43.92,
    "x": 240,
    "y": 820,
    "lado": 340,
    "emoji": "⚡",
    "texto": "4 · Beta-alanina"
   },
   {
    "tipo": "tarjeta",
    "t0": 47.0,
    "t1": 50.7,
    "x": 800,
    "y": 820,
    "lado": 340,
    "emoji": "👕",
    "texto": "¿Te ayuda?",
    "marca": "si",
    "t_marca": 49.38
   },
   {
    "tipo": "tarjeta",
    "suelta": true,
    "desenfoca": true,
    "grid": true,
    "claro": true,
    "t0": 51.08,
    "t1": 53.88,
    "x": 540,
    "y": 760,
    "lado": 380,
    "emoji": "🥤",
    "texto_arriba": "Una ayuda más",
    "texto": "No es lo esencial",
    "marca": "no",
    "tam": 60,
    "orbita": [
     {"img": "../_flow/v3/mancuerna.cut.png", "texto": "Entreno", "x": 230, "y": 1240, "lado": 210, "t": 52.38},
     {"img": "../_flow/nuevas/plato-dieta.cut.png", "texto": "Dieta", "x": 540, "y": 1290, "lado": 210, "t": 52.58},
     {"emoji": "😴", "texto": "Descanso", "x": 850, "y": 1240, "lado": 210, "t": 52.8}
    ]
   },
   {
    "tipo": "cta",
    "t0": 55.8,
    "t_clic": 58.11,
    "y": 250,
    "boton": "Seguir",
    "boton_hecho": "Siguiendo ✓"
   }
  ],
  "mg_esquinas": [
   {"img": "../_flow/v3/mancuerna.cut.png", "pos": "si"},
   {"img": "../_flow/v3/kettlebell.cut.png", "pos": "id"}
  ],
  "mg_deco": "objetos",
  "musica": "connor-price-haviah-mighty-koren-trendsetter-instr.mp3",
  "musica_desde": 0,
  "stopdowns": [51.08],
  "eventos_extra": [
   {"t": 0.02, "type": "sub_drop"},
   {"t": 2.38, "type": "hit", "g": 0.7},
   {"t": 2.5, "type": "riser", "len": 0.4},
   {"t": 7.45, "type": "riser", "len": 0.45},
   {"t": 9.21, "type": "magic"},
   {"t": 13.95, "type": "riser", "len": 0.5},
   {"t": 43.75, "type": "riser", "len": 0.45},
   {"t": 51.14, "type": "hit"},
   {"t": 57.89, "type": "riser", "len": 0.4}
  ]
 }
}
```

**Qué necesito de ti**
- Nada para lanzar el render. Si quieres fotos reales en lugar de emojis (bote, café, polvos, camiseta) o su foto de perfil para el CTA, hay que hacerlas en Flow con pantalla.

**Pendiente (todo NO VERIFICADO)**
- **Antes de renderizar:** pasar `cortes.py` y `margenes.py`.
- **Después del render:**
  - El paso `caras` tiene que dar 0 avisos. El que más riesgo tiene es la tarjeta del gancho, porque entre 2.5 y 3.5 s él se acerca a cámara.
  - `earshot critique` con el perfil de las favoritas de Luis.
- **Campos que no he visto funcionar en otros vídeos:** `texto_arriba`, `circulo` y `marca` en una tarjeta suelta. Si el generador no los acepta, quitarlos.
- **Subtítulos bajo el pecho:** los pongo en y = 1150, como en los ejemplos, para no chocar con las tarjetas laterales. La regla pide la altura del pecho, así que es una desviación consciente.
- **Transcripción:** "muy bien vestido a gimnasio" (9.9–11.05 s) parece mal transcrita. No afecta porque ese tramo va sin subtítulos.