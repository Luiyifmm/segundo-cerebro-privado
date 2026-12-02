ObjC.import('AppKit');
function run(argv){
  var s = $.NSString.alloc.initWithUTF8String(argv[0]);
  var f = $.NSFont.fontWithNameSize('Apple Color Emoji', 160);
  var at = $.NSDictionary.dictionaryWithObjectForKey(f, $.NSFontAttributeName);
  var sz = s.sizeWithAttributes(at);
  var img = $.NSImage.alloc.initWithSize($.NSMakeSize(Math.ceil(sz.width), Math.ceil(sz.height)));
  img.lockFocus; s.drawAtPointWithAttributes($.NSMakePoint(0,0), at); img.unlockFocus;
  var rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
  rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $()).writeToFileAtomically(argv[1], true);
}
