Corregido: el único aviso era el bloque de píldoras de 13.43 s, que bajaba hasta y = 1644. Lo he subido de y 1300 a y 1200. Con tres píldoras de unos 115 px de alto, el borde inferior queda en unos 1544 px, dentro del margen (≤ 1580). No toca la cara (llega hasta y ≈ 661) ni los subtítulos (y = 900). El resto del spec no cambia. No he vuelto a pasar `margenes.py`: el 1544 es una estimación a partir del aviso anterior.

```json
{
  "direccion": {
    "formato": "Técnica de ejercicio con gancho de humor (broma + explicación paso a paso), fitness rápido",
    "mensaje": "En las elevaciones laterales en polea, si te inclinas, hazlo hacia la polea y sube solo hasta el hombro.",
    "emocion": "Risa al principio por verse reflejado en el error; después claridad y confianza para hacerlo bien.",
    "gancho": "La broma de la torre de Pisa desde la primera palabra, con zoom out de entrada y sonido; zoom de golpe en «Pisa» porque es el remate del chiste (15-11-L8).",
    "quitar": "El final en blanco tras «correctamente» (se corta en 17.75 s); no hay tomas repetidas ni lecturas de guion.",
    "reforzar": "El contraste lado contrario (rojo) frente a hacia la polea (verde), y los tres pasos de la técnica como píldoras UI.",
    "respirar": "Pausa natural entre «poco» y «subes» (10.35–11.21 s) y antes de «hasta aquí» (11.57–12.59 s): se deja ver el movimiento sin gráficos nuevos."
  },
  "decisiones": [
    {"t": 0.0, "recurso": "zoom out de entrada con sonido", "funcion": "recuperar la atención en el primer segundo", "regla": "15-11-L4"},
    {"t": 0.05, "recurso": "pill «Así no» en rojo", "funcion": "contrastar: marca la postura mal hecha que imita", "regla": "6124-P3"},
    {"t": 2.04, "recurso": "zoom de golpe en «la torre de Pisa» + hit", "funcion": "remate del chiste", "regla": "15-11-L8"},
    {"t": 4.24, "recurso": "píldoras UI ✕ lado contrario / ✓ hacia la polea", "funcion": "contrastar A/B con color de sentido", "regla": "18-11-L6 + 6124-P3"},
    {"t": 7.35, "recurso": "riser corto + transición al bloque de técnica", "funcion": "cambio de bloque", "regla": "15-11-L3"},
    {"t": 9.53, "recurso": "píldoras UI de los pasos (inclínate, sube hasta el hombro, nunca por encima); movidas a y 1200 para no salir de la zona segura", "funcion": "explicar paso a paso", "regla": "18-11-L6 + 18-11-L3"},
    {"t": 13.43, "recurso": "stopdown + hit en «Nunca»", "funcion": "reforzar la advertencia", "regla": "18-11-M16"},
    {"t": 16.92, "recurso": "zoom suave + magic en «correctamente»", "funcion": "remate positivo del cierre", "regla": "18-11-M16"},
    {"t": 0.0, "recurso": "música phonk de gimnasio (gigachad theme)", "funcion": "lo pide el alumno: música que enganche y sea viral en fitness", "regla": "nota del alumno + 18-11-L13"}
  ],
  "faltan_imagenes": [
    "Polea / máquina de cable para una tarjeta (no existe en la biblioteca); no hace falta, porque la polea se ve en el plano",
    "Foto de perfil de @josefitcasadevall: el vídeo va sin CTA con foto"
  ],
  "spec": {
    "alumno": "José Fernández Casadevall",
    "titulo_salida": "t10x-mwwvn1sii8383a3k",
    "bruto": "bruto.mov",
    "palabras": "prep/palabras.json",
    "tiempos": "bruto",
    "hdr": true,
    "version": "motor",
    "tramos": [[0.0, 17.75]],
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
    "zooms": [[2.04, 2.62, 1.15], [7.36, 7.78, 1.1], [16.92, 17.48, 1.06]],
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
      {"tipo": "pill", "t0": 0.05, "t1": 0.95, "y": 1400, "emoji": "❌", "texto": "Así no", "col": "malo"},
      {"tipo": "pildoras", "ui": true, "t1": 7.8, "y": 1300, "tam": 44, "items": [
        {"t": 4.24, "texto": "Lado contrario", "marca": "no"},
        {"t": 5.28, "texto": "Hacia la polea", "marca": "si"}
      ]},
      {"tipo": "pildoras", "ui": true, "t1": 15.5, "y": 1200, "tam": 42, "items": [
        {"t": 9.53, "texto": "Inclínate un poco", "marca": "si"},
        {"t": 12.59, "texto": "Sube hasta el hombro", "marca": "si"},
        {"t": 13.43, "texto": "Nunca por encima", "marca": "no"}
      ]}
    ],
    "musica": "g3oxem-gigachad-theme-phonk-house-version.mp3",
    "musica_desde": 0,
    "stopdowns": [13.43],
    "eventos_extra": [
      {"t": 2.4, "type": "hit", "g": 0.8},
      {"t": 7.35, "type": "riser", "len": 0.5},
      {"t": 13.43, "type": "hit", "g": 0.7},
      {"t": 16.92, "type": "magic"}
    ],
    "trabajo": "/private/tmp/motor-estilo/t10x-mwwvn1sii8383a3k"
  }
}
```