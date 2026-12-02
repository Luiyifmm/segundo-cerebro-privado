#!/bin/zsh
# Copia al segundo cerebro todo lo del editor propio (XTrainer Editor) y de XTrainer Effects:
# documentos, scripts del taller, logo, lista de commits y parches de NUESTROS commits
# (el código de FilmCraft/EffectCraft no se copia: es público en github.com/storytold).
# Uso: editor-xtrainer/sincronizar.sh   (luego: git add editor-xtrainer && git commit)
set -e
DEST="$(cd "$(dirname "$0")" && pwd)"
sync_repo() {  # <repo local> <subcarpeta destino> <commit base de upstream>
  local SRC="$1" OUT="$DEST/$2" BASE="$3"
  [ -d "$SRC/.git" ] || { echo "sin repo: $SRC"; return; }
  mkdir -p "$OUT"
  for f in CLAUDE.md MAPA.md FASES.md; do [ -f "$SRC/$f" ] && cp "$SRC/$f" "$OUT/"; done
  for d in propio docs-propio assets/app-icon/xtrainer; do
    [ -d "$SRC/$d" ] && { mkdir -p "$OUT/$d"; rsync -a --delete --exclude '__pycache__' --exclude '*.pyc' "$SRC/$d/" "$OUT/$d/"; }
  done
  git -C "$SRC" log --format='%h %ad %s' --date=short "$BASE..propio" > "$OUT/commits.txt"
  rm -rf "$OUT/parches"; mkdir -p "$OUT/parches"
  git -C "$SRC" format-patch -q --no-binary -o "$OUT/parches" "$BASE..propio"
  echo "$2: $(wc -l < "$OUT/commits.txt" | tr -d ' ') commits, $(du -sh "$OUT" | cut -f1)"
}
# base = último commit de upstream sobre el que empieza la rama propio
sync_repo "$HOME/Videos-Remotion/editor-propio" "xtrainer-editor" "431d5df"
[ -d "$HOME/Videos-Remotion/x-effects/.git" ] && sync_repo "$HOME/Videos-Remotion/x-effects" "xtrainer-effects" "$(git -C "$HOME/Videos-Remotion/x-effects" merge-base propio main 2>/dev/null || echo propio)"
# lo que se midió en las pruebas (informes y hojas, sin vídeos)
P="$HOME/Videos-Remotion/editor-propio-pruebas/mogrt-ae"
if [ -d "$P" ]; then
  mkdir -p "$DEST/pruebas-mogrt"
  rsync -a --delete --include '*/' --include '*.informe.json' --include 'hoja-*.png' --include '*-1?f.png' --include '_indice.json' --include '_rasgos.json' --include '_salida.txt' --exclude '*' "$P/" "$DEST/pruebas-mogrt/"
  find "$DEST/pruebas-mogrt" -type d -empty -delete
  echo "pruebas-mogrt: $(du -sh "$DEST/pruebas-mogrt" | cut -f1)"
fi
