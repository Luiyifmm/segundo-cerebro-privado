import CoreGraphics
import Foundation
let l = CGWindowListCopyWindowInfo([.optionAll, .excludeDesktopElements], kCGNullWindowID) as! [[String: Any]]
for w in l {
  let o = w[kCGWindowOwnerName as String] as? String ?? ""
  let n = w[kCGWindowName as String] as? String ?? ""
  let b = w[kCGWindowBounds as String] as? [String: Any] ?? [:]
  let wd = b["Width"] as? Double ?? 0, h = b["Height"] as? Double ?? 0
  let layer = w[kCGWindowLayer as String] as? Int ?? 0
  if wd > 400 && h > 300 && layer == 0 && (o.contains("XTrainer") || o.contains("After Effects") || o.contains("Premiere")) {
    print("\(w[kCGWindowNumber as String]!)\t\(o)\t\(n)\t\(Int(wd))x\(Int(h))")
  }
}
