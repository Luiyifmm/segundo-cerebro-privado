// Coloca imágenes (PNG/JPG) una detrás de otra en UNA pista de vídeo, cada una de "inicio" a "fin" (segundos de la secuencia).
// Sirve para la lista acumulada (herramientas/lista-acumulada/lista.py escribe este JSON) y para cualquier serie de capas fijas.
// CFG: {"secuencia":"IMG_7337 · LISTA","pista":5,"bandeja":"7337 LISTA capas",
//       "imagenes":[{"archivo":"/ruta/7337_lista_01.png","inicio":1.77,"fin":2.56}, …],
//       "escala":100 (opcional: Movimiento › Escala de cada clip), "guardar":false (por defecto NO guarda),
//       "guardia":{"proyecto":"x.prproj","secuencia":"…"}}
// Se niega (sin tocar nada) si: la activa no es "secuencia", la pista no existe, falta algún archivo,
// los tramos se pisan entre sí, o la pista tiene algo entre el primer inicio y el último fin.
// Importa a la bandeja indicada (la crea si no existe) y reutiliza un elemento ya importado solo si es el MISMO archivo (por ruta).
(function(){var C=__CFG__,r=[];
function seg(x){var y=new Time();y.seconds=x;return y;}
var s=app.project.activeSequence;if(!s)return "ERROR: no hay secuencia activa";
if(C.secuencia&&s.name!=C.secuencia)return "ERROR: la activa es "+s.name;
if(!C.pista||C.pista<1||C.pista>s.videoTracks.numTracks)return "ERROR: la pista V"+C.pista+" no existe (hay "+s.videoTracks.numTracks+")";
var L=C.imagenes;if(!L||!L.length)return "ERROR: sin imágenes";
for(var i=0;i<L.length;i++){if(!(new File(L[i].archivo)).exists)return "ERROR: no existe "+L[i].archivo;
 if(!(L[i].fin>L[i].inicio))return "ERROR: tramo vacío en "+L[i].archivo;
 if(i>0&&L[i].inicio<L[i-1].fin-0.001)return "ERROR: se pisan "+L[i-1].archivo+" y "+L[i].archivo;}
// Ajustar inicio y fin a fotogramas de la secuencia: si no, Premiere ajusta el inicio y no el fin y quedan huecos de 1 f (parpadeo). Visto el 24-11.
var TB=Number(s.timebase),TPS=254016000000;function fot(x){return Math.round(x*TPS/TB)*TB/TPS;}
for(var i=0;i<L.length;i++){L[i].inicio=fot(L[i].inicio);L[i].fin=fot(L[i].fin);if(!(L[i].fin>L[i].inicio))return "ERROR: tramo de menos de 1 fotograma en "+L[i].archivo;}
var A=L[0].inicio,B=L[L.length-1].fin,tr=s.videoTracks[C.pista-1];
for(var k=0;k<tr.clips.numItems;k++){var c0=tr.clips[k];if(c0.end.seconds>A+0.001&&c0.start.seconds<B-0.001)return "ERROR: la pista V"+C.pista+" no está libre entre "+A+" y "+B+" ("+c0.name+" "+c0.start.seconds.toFixed(2)+"–"+c0.end.seconds.toFixed(2)+")";}
// bandeja
var root=app.project.rootItem,bin=null;
for(var i=0;i<root.children.numItems;i++){var ch=root.children[i];if(ch.type==2&&ch.name==C.bandeja){bin=ch;break;}}
if(!bin){bin=root.createBin(C.bandeja);r.push("bandeja creada: "+C.bandeja);}
function enBandeja(ruta){for(var i=0;i<bin.children.numItems;i++){var it=bin.children[i];try{if(it.type!=2&&it.getMediaPath()==ruta)return it;}catch(e){}}return null;}
var falta=[];for(var i=0;i<L.length;i++)if(!enBandeja(L[i].archivo))falta.push(L[i].archivo);
if(falta.length)app.project.importFiles(falta,true,bin,false);
// colocar en orden
var hechos=0;
for(var i=0;i<L.length;i++){var a=L[i],it=enBandeja(a.archivo);if(!it)return "ERROR: no se importó "+a.archivo+" (colocados "+hechos+")";
 tr.overwriteClip(it,a.inicio);var c=null;
 for(var k=0;k<tr.clips.numItems;k++)if(Math.abs(tr.clips[k].start.seconds-a.inicio)<0.02){c=tr.clips[k];break;}
 if(!c)return "ERROR: no encuentro el clip puesto en "+a.inicio+" (colocados "+hechos+")";
 c.end=seg(a.fin);try{c.outPoint=seg(c.inPoint.seconds+(a.fin-a.inicio));}catch(e){}
 if(C.escala){for(var q=0;q<c.components.numItems;q++)if(c.components[q].matchName=="AE.ADBE Motion"){c.components[q].properties[1].setValue(C.escala,true);break;}}
 hechos++;}
// releer
var lect=[];for(var k=0;k<tr.clips.numItems;k++){var c=tr.clips[k];if(c.end.seconds>A+0.001&&c.start.seconds<B-0.001)lect.push(c.name+" "+c.start.seconds.toFixed(3)+"–"+c.end.seconds.toFixed(3));}
r.push("colocados "+hechos+" en V"+C.pista+"; leídos "+lect.length+": "+lect.join(" | "));
if(C.guardar===true){app.project.save();r.push("guardado");}else r.push("sin guardar");
return r.join(" || ");})();
