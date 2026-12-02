import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

// XTrainer Editor: X morada con glow sobre baldosa oscura.
// uso: logo <salida.png> <px> <macos 0|1>
let a = CommandLine.arguments
let out = a[1], N = CGFloat(Double(a[2])!), mac = a[3] == "1"
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
let ctx = CGContext(data: nil, width: Int(N), height: Int(N), bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
let tile = mac ? N * 824 / 1024 : N
let o = (N - tile) / 2
let rect = CGRect(x: o, y: o, width: tile, height: tile)
let path = CGPath(roundedRect: rect, cornerWidth: tile * 0.225, cornerHeight: tile * 0.225, transform: nil)
func rgb(_ h: UInt32, _ al: CGFloat = 1) -> CGColor { CGColor(srgbRed: CGFloat((h >> 16) & 255) / 255, green: CGFloat((h >> 8) & 255) / 255, blue: CGFloat(h & 255) / 255, alpha: al) }
// fondo: degradado radial muy oscuro con un halo morado al centro
ctx.saveGState(); ctx.addPath(path); ctx.clip()
ctx.setFillColor(rgb(0x0b0910)); ctx.fill(rect)
let g = CGGradient(colorsSpace: cs, colors: [rgb(0x7b2fdf, 0.38), rgb(0x7b2fdf, 0.0)] as CFArray, locations: [0, 1])!
let c = CGPoint(x: N / 2, y: N / 2)
ctx.drawRadialGradient(g, startCenter: c, startRadius: 0, endCenter: c, endRadius: tile * 0.62, options: [])
// la X: dos trazos redondeados; glow en capas (sombra de color) y núcleo claro
let k = tile * 0.235, w = tile * 0.13
let x = CGMutablePath()
x.move(to: CGPoint(x: c.x - k, y: c.y - k)); x.addLine(to: CGPoint(x: c.x + k, y: c.y + k))
x.move(to: CGPoint(x: c.x + k, y: c.y - k)); x.addLine(to: CGPoint(x: c.x - k, y: c.y + k))
ctx.setLineCap(.round)
for (blur, al) in [(tile * 0.16, 0.9), (tile * 0.07, 1.0)] {
  ctx.saveGState(); ctx.setShadow(offset: .zero, blur: blur, color: rgb(0x9b5cff, al))
  ctx.addPath(x); ctx.setLineWidth(w); ctx.setStrokeColor(rgb(0x8a3ff0)); ctx.strokePath(); ctx.restoreGState()
}
// núcleo: degradado lila → morado dentro del trazo
ctx.saveGState(); ctx.addPath(x.copy(strokingWithWidth: w, lineCap: .round, lineJoin: .round, miterLimit: 10)); ctx.clip()
let g2 = CGGradient(colorsSpace: cs, colors: [rgb(0xe2ccff), rgb(0xa66bff), rgb(0x7b2fdf)] as CFArray, locations: [0, 0.5, 1])!
ctx.drawLinearGradient(g2, start: CGPoint(x: c.x, y: c.y + k + w), end: CGPoint(x: c.x, y: c.y - k - w), options: [])
ctx.restoreGState()
ctx.restoreGState()
let img = ctx.makeImage()!
let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
