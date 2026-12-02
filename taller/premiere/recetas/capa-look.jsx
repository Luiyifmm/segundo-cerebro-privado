// Capa de "look" (grano, viñeta, color) con efectos NATIVOS sobre una CAPA DE AJUSTE en una pista LIBRE. No toca los clips del usuario.
// Premiere no crea capas de ajuste por script: usa una que ya esté en el proyecto (isAdjustmentLayer). Si no hay, se niega:
// créala con Archivo › Nuevo › Capa de ajuste.
// CFG: {"secuencia":"…","pista":4,"desde":0,"hasta":30 (por defecto, el final de la secuencia),
//       "preset":"sutil" | "retro" | "ninguno",
//       "valores":{"Ruido":{"<parámetro>":valor}, …} (opcional: se suman o pisan los del preset),
//       "listar":true (devuelve los parámetros reales de cada efecto, con sus valores),
//       "nombre":"LOOK · sutil" (nombre del clip en la línea de tiempo), "guardar":false, "guardia":{…}}
// Se niega si la pista no existe o no está libre en [desde, hasta], o si un efecto o un parámetro no existe.
(function(){var C=__CFG__;app.enableQE();var r=[];
// Parámetros por nombre visible, o "#n" (índice) cuando el nombre se repite (Lumetri: #14 Temperatura básica, #16 Saturación básica,
// #20 Contraste básico, #40 Película descolorida). Medidos con "listar" el 24-11 (Premiere 2026 en español).
// Por defecto Ruido entra a Intensidad 50 y Viñeta a 100: demasiado; los presets los bajan.
var PRESETS={
 "sutil":{"Ruido":{"Intensidad":6,"Saturación":0},"Viñeta":{"Viñeta":20,"Calado":80,"Aberración cromática":0}},
 "retro":{"Ruido":{"Intensidad":16,"Saturación":0},"Viñeta":{"Viñeta":40,"Calado":70,"Aberración cromática":0},
          "Color de Lumetri":{"#40":25,"#16":85,"#14":8}}};
function seg(x){var y=new Time();y.seconds=x;return y;}
function efecto(n){var f=qe.project.getVideoEffectByName(n);if(!f||!f.name)throw new Error("no existe el efecto \""+n+"\" (mira efectos-lista.jsx)");return f;}
function comp(cl,n){for(var i=cl.components.numItems-1;i>=0;i--)if(cl.components[i].displayName==n)return cl.components[i];return null;}
var s=app.project.activeSequence;if(!s)return "ERROR: no hay secuencia activa";
if(C.secuencia&&s.name!=C.secuencia)return "ERROR: la activa es "+s.name;
if(!C.pista||C.pista<2||C.pista>s.videoTracks.numTracks)return "ERROR: la pista V"+C.pista+" no existe o es V1 (hay "+s.videoTracks.numTracks+")";
var TB=Number(s.timebase),TPS=254016000000;function fot(x){return Math.round(x*TPS/TB)*TB/TPS;}
var A=fot(C.desde||0),B=fot(C.hasta!=null?C.hasta:s.end/TPS);if(!(B>A))return "ERROR: tramo vacío";
var tr=s.videoTracks[C.pista-1];
for(var k=0;k<tr.clips.numItems;k++){var c0=tr.clips[k];if(c0.end.seconds>A+0.001&&c0.start.seconds<B-0.001)return "ERROR: la pista V"+C.pista+" no está libre entre "+A+" y "+B+" ("+c0.name+")";}
// capa de ajuste del proyecto
var adj=null;function rec(b){for(var i=0;i<b.children.numItems&&!adj;i++){var c=b.children[i];if(c.type==2)rec(c);else{try{if(c.isAdjustmentLayer())adj=c;}catch(e){}}}}rec(app.project.rootItem);
if(!adj)return "ERROR: el proyecto no tiene ninguna capa de ajuste (Archivo › Nuevo › Capa de ajuste) y por script no se puede crear";
// valores: preset + los del CFG
var P=C.preset||"sutil";if(P!="ninguno"&&!PRESETS[P])return "ERROR: preset desconocido "+P;
var V={},base=P=="ninguno"?{}:PRESETS[P];
for(var e in base)if(base.hasOwnProperty(e)){V[e]={};for(var q in base[e])if(base[e].hasOwnProperty(q))V[e][q]=base[e][q];}
if(C.valores)for(var e in C.valores)if(C.valores.hasOwnProperty(e)){if(!V[e])V[e]={};for(var q in C.valores[e])if(C.valores[e].hasOwnProperty(q))V[e][q]=C.valores[e][q];}
var lista=[];for(var e in V)if(V.hasOwnProperty(e))lista.push(e);
for(var i=0;i<lista.length;i++)efecto(lista[i]);
// colocar la capa
tr.overwriteClip(adj,A);var cl=null;for(var k=0;k<tr.clips.numItems;k++)if(Math.abs(tr.clips[k].start.seconds-A)<0.02){cl=tr.clips[k];break;}
if(!cl)return "ERROR: no encuentro la capa colocada";
cl.end=seg(B);try{cl.outPoint=seg(cl.inPoint.seconds+(B-A));}catch(x){}
if(C.nombre)cl.name=C.nombre;
var qt=qe.project.getActiveSequence().getVideoTrackAt(C.pista-1),qi=null;
for(var j=0;j<qt.numItems;j++){var it=qt.getItemAt(j);if(it&&it.type=="Clip"&&Math.abs(it.start.secs-A)<0.02){qi=it;break;}}
if(!qi)return "ERROR: no encuentro la capa en QE";
for(var i=0;i<lista.length;i++){qi.addVideoEffect(efecto(lista[i]));
 var cp=comp(cl,lista[i]);if(!cp)return "ERROR: no aparece el efecto "+lista[i];
 if(C.listar){var L=[];for(var p=0;p<cp.properties.numItems;p++){var v;try{v=cp.properties[p].getValue();}catch(x){v="?";}L.push(p+":"+cp.properties[p].displayName+"="+v);}r.push(lista[i]+" → "+L.join(", "));}
 for(var q in V[lista[i]])if(V[lista[i]].hasOwnProperty(q)){var pp=null;if(q.charAt(0)=="#"){var ix=parseInt(q.substr(1),10);if(ix>=0&&ix<cp.properties.numItems)pp=cp.properties[ix];}
  else for(var p=0;p<cp.properties.numItems;p++)if(cp.properties[p].displayName==q){pp=cp.properties[p];break;}
  if(!pp)return "ERROR: el efecto "+lista[i]+" no tiene el parámetro \""+q+"\" (usa \"listar\":true)";
  pp.setValue(V[lista[i]][q],true);var leido=pp.getValue();r.push(lista[i]+" · "+q+" = "+leido);}}
r.unshift("capa «"+cl.name+"» V"+C.pista+" "+cl.start.seconds.toFixed(3)+"–"+cl.end.seconds.toFixed(3)+" · preset "+P);
if(C.guardar===true){app.project.save();r.push("guardado");}else r.push("sin guardar");
return r.join(" || ");})();
