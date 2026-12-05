# Motor de vídeo por guion (faceless 9:16) · ENTRENAMIENTO, estilo sin aprobar

Un guion JSON → MP4 H.264 1080×1920. Usa el Remotion ya instalado en `motion/`; sin dependencias nuevas.
`src/Root.tsx` (el general) no se toca: el motor tiene su propio `index.ts`.

## Órdenes (desde `motion/`)
    node src/motor/render.mjs src/motor/guiones/mera-exposicion.json          # render + sonidos + hoja
    node src/motor/render.mjs <guion> --escena asistencia                     # una sola escena (sin sonidos por tipo)
    node src/motor/render.mjs <guion> --solo-validar | --sin-sfx
    npx remotion studio src/motor/index.ts --public-dir=public/motor          # vista previa
    node --test src/motor/pruebas/motor.test.mjs
    npx tsc -p src/motor/tsconfig.json
Salida: `out/motor/<id>/`. La prueba `pruebas/medios.json` usa material generado en `public/motor/pruebas/` (no está en git).

## Piezas
| Carpeta | Qué hace |
|---|---|
| `guion/` | formato y validación (`esquema.ts`), línea de tiempo (`tiempo.ts`), agrupado de subtítulos |
| `escenas/` | gancho, frase, cifra, asistencia, curva, pasos, medio, cierre; `registro.ts` las enlaza |
| `componentes/` | animación, texto, subtítulos, fondo y grano, cámara, transiciones, medios, audio, fuentes |
| `tema.ts` | colores, tipografías, zona segura |

## Guion
Por escena: `id`, `tipo`, `narracion`, `duracion` (s; si falta se estima), `descripcionVisual`, `texto`
(`*palabra*` = acento), `datos`, `animacion` (`camara`, `transicion`, `fondo`, `subtitulos`), `recurso`, `sfx`.
- Transiciones: corte, fundido, desenfoque, empuje, cortina, atraviesa. No alargan el vídeo.
- `sfx` con `tipo` → los coloca la skill `real-sfx` tras el render; con `archivo` → suena dentro de Remotion.
  `ancla` = palabra de la narración; `en` = segundos desde el inicio de la escena.
- `voz.palabras` (tiempos absolutos, formato de `voz/transcribir.sh`) sustituye a la estimación.
  **Sin voz, los tiempos son estimados.** Las duraciones de escena aún NO se ajustan solas a la voz.
- Máster a −14 LUFS solo si hay voz o música.

## Tipo de escena nuevo
Componente en `escenas/`, nombre en `TIPOS_ESCENA`, entrada en `registro.ts`, validación de sus datos.

## Licencias
Cormorant Garamond e Inter (OFL), copiadas de `~/Library/Fonts`. Revisar la licencia de Remotion según el tamaño de quien facture.
