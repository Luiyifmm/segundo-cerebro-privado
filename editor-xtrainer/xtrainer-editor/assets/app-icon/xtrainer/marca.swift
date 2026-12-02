import Foundation
import CoreGraphics
import CoreText
import ImageIO
import UniformTypeIdentifiers
// Marca «X XTrainer Editor»: uso marca <salida.png> <tinta: claro|oscuro>
let a = CommandLine.arguments
let light = a[2] == "claro"
let H: CGFloat = 333, W: CGFloat = 2600
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
let ctx = CGContext(data: nil, width: Int(W), height: Int(H), bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
func rgb(_ h: UInt32, _ al: CGFloat = 1) -> CGColor { CGColor(srgbRed: CGFloat((h >> 16) & 255) / 255, green: CGFloat((h >> 8) & 255) / 255, blue: CGFloat(h & 255) / 255, alpha: al) }
// X con glow
let c = CGPoint(x: H / 2, y: H / 2), k = H * 0.27, w = H * 0.15
let x = CGMutablePath()
x.move(to: CGPoint(x: c.x - k, y: c.y - k)); x.addLine(to: CGPoint(x: c.x + k, y: c.y + k))
x.move(to: CGPoint(x: c.x + k, y: c.y - k)); x.addLine(to: CGPoint(x: c.x - k, y: c.y + k))
ctx.setLineCap(.round)
ctx.saveGState(); ctx.setShadow(offset: .zero, blur: H * 0.12, color: rgb(0x9b5cff, 0.95))
ctx.addPath(x); ctx.setLineWidth(w); ctx.setStrokeColor(rgb(0x8a3ff0)); ctx.strokePath(); ctx.restoreGState()
ctx.saveGState(); ctx.addPath(x.copy(strokingWithWidth: w, lineCap: .round, lineJoin: .round, miterLimit: 10)); ctx.clip()
let g = CGGradient(colorsSpace: cs, colors: [rgb(0xe2ccff), rgb(0xa66bff), rgb(0x7b2fdf)] as CFArray, locations: [0, 0.5, 1])!
ctx.drawLinearGradient(g, start: CGPoint(x: c.x, y: c.y + k + w), end: CGPoint(x: c.x, y: c.y - k - w), options: [])
ctx.restoreGState()
// texto: «XTrainer» en negrita + « Editor» en regular
func run(_ s: String, _ font: String, _ col: CGColor) -> NSAttributedString {
  NSAttributedString(string: s, attributes: [kCTFontAttributeName as NSAttributedString.Key: CTFontCreateWithName(font as CFString, H * 0.6, nil), kCTForegroundColorAttributeName as NSAttributedString.Key: col])
}
let ink = light ? rgb(0xffffff) : rgb(0x0b0910)
let t = NSMutableAttributedString(attributedString: run("XTrainer", "SFProDisplay-Bold", ink))
t.append(run(" Editor", "SFProDisplay-Regular", light ? rgb(0xc9b3ff) : rgb(0x5a24a8)))
let line = CTLineCreateWithAttributedString(t)
var asc: CGFloat = 0, desc: CGFloat = 0, lead: CGFloat = 0
let tw = CTLineGetTypographicBounds(line, &asc, &desc, &lead)
ctx.textPosition = CGPoint(x: H * 1.08, y: (H - (asc - desc)) / 2 + desc * 0.15)
CTLineDraw(line, ctx)
// recortar al ancho usado
let used = Int(H * 1.08 + CGFloat(tw) + H * 0.1)
let img = ctx.makeImage()!.cropping(to: CGRect(x: 0, y: 0, width: used, height: Int(H)))!
let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
