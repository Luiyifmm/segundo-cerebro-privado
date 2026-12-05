# La sala — piloto «11:47» (04-12-2026, propuesta sin aprobar)
Serie animada por código: salud mental + relaciones. Plan y guiones: https://claude.ai/artifact/7DhAFo7MYvQLLSVh47JeTg

Desde `motion/`:
1. `python3 src/sala/voz_prueba.py`  → voz de PRUEBA (voces del Mac) y `linea.json`
2. `~/Videos-Remotion/voz/transcribir.sh public/sala/voz.wav --idioma es` y `python3 src/sala/alinear.py`
3. `python3 src/sala/render.py`  → `out/sala/sala-1147-piloto.mp4` + `hoja.png`
Elenco: `npx remotion still src/sala/index.ts Elenco out/sala/elenco.png --public-dir=public/sala`

- Guion: `guion.json` · personajes: `personajes.tsx` · planos: `Video.tsx` · efectos: lista en `render.py`.
- Con voz real: sustituir el paso 1 (medir cada línea sobre la grabación) y repetir 2 y 3.
- Fuentes Inter copiadas a `public/sala/fuentes/`.
