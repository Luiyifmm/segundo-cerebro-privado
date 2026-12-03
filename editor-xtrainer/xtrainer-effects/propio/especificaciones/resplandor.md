# Especificación de comportamiento · Resplandor (Glow, `ADBE Glo2`)

Sala limpia: escrita **solo observando la salida** de After Effects 27.0 (renders de prueba con
`editor-propio/propio/ae/glow_pruebas.jsx`, 02-12-2026). No se ha leído código ni la instalación de AE.
Quien implemente esto en XTrainer Effects **no** debe abrir AE en la misma tarea.
Renders: `~/Videos-Remotion/editor-propio-pruebas/xfx/glow-spec/{cuadro,rampa,rojo,linea,texto}/*.png` (PNG con alfa, 1920×1080).

## Parámetros (orden y valores por defecto, tal como los guarda AE)
| # | matchName | Nombre (AE en español) | Defecto |
|---|---|---|---|
| 1 | ADBE Glo2-0001 | Resplandor a partir de | 2 (1 = canal alfa, 2 = canales de color) |
| 2 | ADBE Glo2-0002 | Umbral | 153 (escala 0–255; 153 = 60 %) |
| 3 | ADBE Glo2-0003 | Radio | 10 (px) |
| 4 | ADBE Glo2-0004 | Intensidad | 1 |
| 5 | ADBE Glo2-0005 | Original compuesto | 2 |
| 6 | ADBE Glo2-0006 | Operación | 3 |
| 7 | ADBE Glo2-0007 | Colores | 1 (originales); 2 = colores A y B |
| 8 | ADBE Glo2-0008 | Función de bucle de color | 3 |
| 9 | ADBE Glo2-0009 | Bucles de colores | 1 |
| 10 | ADBE Glo2-0010 | Fase de color | 0° |
| 11 | ADBE Glo2-0011 | Punto medio A y B | 0,5 |
| 12 | ADBE Glo2-0012 | Color A | blanco |
| 13 | ADBE Glo2-0013 | Color B | negro |
| 14 | ADBE Glo2-0014 | Dimensiones | 1 (horizontal y vertical); 2 = horizontal; 3 = vertical |

## Comportamiento medido

### 1. Forma del halo: gaussiana con σ ≈ 0,39 × Radio
Cuadro blanco de 300 px. Se ajustó el perfil del alfa fuera del borde a `A · ½ · erfc(d / (σ√2))` (borde de un semiplano emborronado), con un residuo máximo ≤ 0,007:

| Radio | σ ajustada | σ / Radio | Alfa en el borde | (columna anulada, ver nota) |
|---|---|---|---|---|
| 5 | 1,7 | 0,34 | 0,40 | 2 px |
| 10 | 3,7 | 0,37 | 0,45 | 4 px |
| 25 | 9,6 | 0,38 | 0,48 | 11 px |
| 50 | 19,3 | 0,39 | 0,49 | 21 px |
| 100 | 38,9 | 0,39 | 0,49 | 42 px |
| 200 | 78,0 | 0,39 | 0,48 | 82 px |

- **Regla:** halo = desenfoque gaussiano de la fuente del resplandor con **σ = Radio / 2,56**.
- **Corrección (03-12):** la última columna estaba mal medida (multiplicaba dos veces por el alfa). Medido de nuevo en el alfa: con radio 50, el alfa vale 0,149 a 20 px y 0,016 a 40 px. **El alcance (alfa < 0,02) ≈ 0,8 × Radio** (= 2,05 σ), coherente con la σ.
- Amplitud A ≈ 1: el desenfoque no se escala; en el borde de una forma maciza vale ~0,5.

### 2. Intensidad: multiplica el color del halo, lineal y recortado a 1; no toca el alfa
Remedido el 03-12 en AE 27.0 (`intensidad/`): cuadro blanco, radio 50, umbral por defecto. Los PNG de AE están premultiplicados; color real = rgb ÷ alfa.

| Intensidad | Alfa a +0 / +5 / +20 / +40 px | Color real del halo (rgb ÷ alfa) |
|---|---|---|
| 0,1 | 0,490 / 0,392 / 0,149 / 0,016 | 0,10 |
| 0,25 | igual | 0,25 |
| 0,5 | igual | 0,50 |
| 0,75 | igual | 0,75 |
| 1 | igual | 1,00 |
| 1,5 | igual | 1,00 (recortado) |

- **Regla:** color del halo = mín(1, Intensidad × color de la fuente). Es **lineal**: no hay refuerzo previo (con intensidad 0,25, el blanco da 0,25 y no 0,92). El alfa del halo no depende de la intensidad. Dentro de la forma blanca, el original sigue a 1.
- Si una prueba antigua dice otra cosa (p. ej. «el blanco a 0,25 da 0,92»), comprobar en qué píxel y con qué ajustes se midió. Fuera de la forma y sobre transparente, AE 27 da lo de esta tabla.

### 2b. Grises: el color del halo no depende del valor, sino de cuánto supera el umbral
Medido el 03-12 (`grises/`): cuadro gris de nivel v, radio 25, umbral por defecto (153 = 0,6). Color real del halo (rgb ÷ alfa) fuera de la forma, y valor en el centro de la forma:

| v | Intensidad 0,5: halo / centro | Intensidad 1: halo / centro | Intensidad 2: halo / centro |
|---|---|---|---|
| 0,5 | 0,00 / 0,50 | 0,00 / 0,50 | 0,00 / 0,50 |
| 0,6 | 0,25 / 0,85 | 0,50 / 1,00 | 1,00 / 1,00 |
| 0,65 | 0,45 / 1,00 | 0,90 / 1,00 | 1,00 / 1,00 |
| 0,7 · 0,8 · 0,9 | 0,50 / 1,00 | 1,00 / 1,00 | 1,00 / 1,00 |

- **Regla (por canal):** fuerza = mín(1, máx(0, 8 × (v − umbral + 0,0625))); **color del halo = mín(1, Intensidad × fuerza)**. **No** se multiplica por v: un gris de 0,7 da un halo blanco, igual que el blanco.
- **Dentro de la forma:** resultado = mín(1, original + color del halo ponderado por el halo desenfocado). Con v = 0,6 e intensidad 0,5, el centro da 0,6 + 0,25 = 0,85; con intensidad 1, 1,1 → 1.
- **El alfa del halo sale del alfa de la capa desenfocado**, aunque el color no pase el umbral. Con v = 0,5 (bajo el umbral), el halo tiene alfa 0,29 a 5 px y color 0: un halo **negro** semitransparente. Con intensidad 0 (el caso «sin») sigue habiendo un halo de alfa con el radio por defecto (10): alfa 0,08 a 5 px.

### 3. Umbral: corte duro y la zona por encima se lleva a blanco
Franja con degradado de negro a blanco, radio 25:
- Lo que está **por debajo** del umbral queda exactamente igual que el original (0,01 · 0,09 · 0,17… sin cambios).
- Lo que está **por encima** pasa a **1,0 (blanco)** casi de inmediato, no de forma gradual.
- La transición en el umbral solo está suavizada por el desenfoque (con umbral 50 %, el píxel original de 0,49 sale a 0,93 por el halo vecino).
- Umbral 0 → toda la franja (salvo los primeros ~0,05) a blanco. Umbral 230 (90 %) o 255 → no cambia nada visible (el valor máximo de la franja es 0,82).
- **Regla:** la fuente del resplandor son los píxeles cuyo valor supera el umbral, con ganancia muy alta (saturan). Se desenfoca y se **suma** al original. Pendiente: medir la pendiente exacta justo por encima del umbral con una rampa más fina.

### 4. «A partir de»: alfa frente a color (cuadro rojo 1 · 0,2 · 0,1)
- **Canales de color (2, defecto), radio 50:** no se ve halo apreciable, porque solo el canal rojo supera el umbral del 60 %.
- **Canal alfa (1):** halo claro blanco-rosado alrededor y el borde interior se aclara. El halo usa el alfa como fuente, no el color.

### 5. Colores A y B: un degradado A↔B que recorre la fuerza del resplandor
Segunda tanda (`rojo-alfa/`, `rampa-ab/`): cuadro rojo (1 · 0,2 · 0,1), «a partir de» = alfa, radio 50, A = amarillo (1 · 0,9 · 0,2), B = azul (0,1 · 0,3 · 1).
Los PNG de AE salen con el color **premultiplicado** (rgb ≤ alfa); el color real del halo es rgb ÷ alfa.
- Sea **t** el valor del resplandor ya desenfocado (0 lejos, ~0,5 en el borde, 1 dentro de la forma). El color del resplandor es un degradado A↔B evaluado en t, y se **suma** al original (operación por defecto). Dentro del cuadro: rojo + azul = rosa-magenta (1 · 0,5 · 1); en el borde: amarillo; más lejos vuelve hacia el azul.
- **Función de bucle** (parámetro 8):
  - 3 (defecto): **triángulo** B (t = 0) → A (t = 0,5) → B (t = 1);
  - 1: **diente de sierra** B (t = 0) → A (t = 1). Dentro sale amarillo (rojo + amarillo, recortado);
  - 2: **diente de sierra** A (t = 0) → B (t = 1).
- **Bucles** = 3: el ciclo se repite 3 veces dentro del recorrido de t; se ven anillos amarillos y azules.
- **Fase**: desplaza el ciclo (90° = un cuarto; 180° = medio ciclo). Con 180°, el interior pasa de B a A (amarillo).
- **Punto medio** (0,25 / 0,75): cambia dónde se reparte la mezcla de A y B dentro de cada tramo. Con 0,75 el borde exterior sale más amarillo, y con 0,25 más mezclado. Pendiente de medir la curva exacta.
- En la franja de negro a blanco con «a partir de» = alfa: el alfa es 1 en toda la franja, así que t = 1 en toda ella → azul sumado al gris (negro → azul; blanco → casi blanco). Borde amarillo.
- Con «a partir de» = color y umbral 128: por debajo del umbral, intacto; por encima, azul claro sumado; en la transición, una franja amarilla (t ≈ 0,5).

### 6. Original compuesto, Operación y Dimensiones (cuadro rojo, a partir de alfa, radio 50)
Resultado observado por valor (los nombres de los menús no se pueden leer por script; los anoto por lo que se ve):
- Original compuesto: **1** → el original queda casi igual, con un borde exterior oscuro y suave (el resplandor apenas se ve). **2** (defecto) y **3** → interior rojo con el borde interior y exterior aclarado hacia blanco-rosa. Se ven iguales en este caso.
- Operación (con Original compuesto = 2):
  - 1 → solo el anillo del resplandor; el interior queda negro o transparente;
  - 2 y 5 → el original sin resplandor visible;
  - 3 (defecto) y 6 → resplandor sumado (bordes aclarados; el 6, un poco más suave);
  - 4 → interior oscuro con un anillo rojo;
  - 7 → interior oscuro con un anillo rosa claro;
  - 8 → interior oscuro con un anillo rojo apagado.
  Hipótesis por verificar: 3 = suma, 6 = trama (pantalla), 7 y 8 = tipos de diferencia o resta. Hay que confirmarlo con un fondo gris uniforme.
- Intensidad con «a partir de» = alfa: 0,5 → el borde se aclara menos; 2 → el anillo del borde llega a blanco puro (la intensidad satura hacia blanco).
- Dimensiones = 2 (horizontal): solo se aclaran los lados izquierdo y derecho. El desenfoque va solo en el eje X.

## Qué comprobar en XTrainer Effects (tarea de código, aparte)
1. σ del halo = Radio / 2,56 (no σ = Radio). En las plantillas, el halo de XTrainer Effects se ve más ancho y difuso.
2. La intensidad multiplica el color y lo recorta a 1. No debe ampliar el alfa ni el tamaño del halo.
3. Umbral: lo de debajo queda intacto y lo de encima satura a blanco.
4. «A partir de» alfa y los colores A/B se aplican también dentro de la forma; el color A/B es un degradado evaluado en t, con las funciones del punto 5.
Prueba de aceptación: los mismos casos renderizados en XTrainer Effects frente a estos PNG, con diferencia media < 3/255 en los perfiles.
