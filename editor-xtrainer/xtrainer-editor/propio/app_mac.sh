#!/bin/zsh
# app_mac.sh — crea o actualiza ~/Applications/«XTrainer Editor.app» y «XTrainer Effects.app»
# (nombre e icono propios en el Dock, la barra de menús y Spotlight). Volver a ejecutarlo tras cada compilación:
# copia el binario de target/release dentro de la app.
# Uso: propio/app_mac.sh [editor|effects|todo]
set -e
R=~/Videos-Remotion
crear() { # nombre id binario icono-1024
  local app=~/Applications/"$1.app" tmp=$(mktemp -d)
  [[ -x "$3" ]] || { echo "falta $3 (compilar antes)"; return 1; }
  mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
  cp -f "$3" "$app/Contents/MacOS/$1"
  mkdir "$tmp/i.iconset"
  for s in 16 32 128 256 512; do
    sips -z $s $s "$4" --out "$tmp/i.iconset/icon_${s}x${s}.png" >/dev/null
    sips -z $((s*2)) $((s*2)) "$4" --out "$tmp/i.iconset/icon_${s}x${s}@2x.png" >/dev/null
  done
  iconutil -c icns "$tmp/i.iconset" -o "$app/Contents/Resources/icono.icns"; rm -rf "$tmp"
  cat > "$app/Contents/Info.plist" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>$1</string>
  <key>CFBundleDisplayName</key><string>$1</string>
  <key>CFBundleExecutable</key><string>$1</string>
  <key>CFBundleIdentifier</key><string>$2</string>
  <key>CFBundleIconFile</key><string>icono</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>LSMinimumSystemVersion</key><string>13.0</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSMicrophoneUsageDescription</key><string>$1 usa el micrófono para grabar voz en off.</string>
</dict></plist>
PL
  codesign --force -s - "$app" 2>/dev/null || true
  touch "$app"; /System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$app" 2>/dev/null || true
  echo "listo: $app"
}
q=${1:-todo}
[[ $q == editor || $q == todo ]] && crear "XTrainer Editor" com.xtrainer.editor $R/editor-propio/target/release/filmcraft $R/editor-propio/assets/app-icon/xtrainer/mac-1024.png
[[ $q == effects || $q == todo ]] && crear "XTrainer Effects" com.xtrainer.effects $R/x-effects/target/release/effectcraft $R/x-effects/assets/app-icon/xtrainer/mac-1024.png
