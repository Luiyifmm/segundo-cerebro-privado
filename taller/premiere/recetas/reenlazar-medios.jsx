// Reenlaza medios movidos: recorre TODO el proyecto y cambia cada ruta vieja por la nueva. No toca secuencias.
// CFG: {"proyecto":"/ruta/x.prproj","mapa":{"/ruta/vieja.mov":"/ruta/nueva.mov",...},"guardar":true,"simular":false}
// Creada el 18-11-2026 (orden de Descargas). Abre el proyecto si hace falta (sin cerrar otros), saltando el aviso «Vincular medios»: con él abierto el puente se queda colgado (pasó con Amin_1).
(function(){var C=__CFG__,p=null,base=C.proyecto.replace(/^.*\//,"");
// La ruta puede venir con otra normalización Unicode (ó): se compara también por nombre.
function busca(){for(var i=0;i<app.projects.numProjects;i++){var x=app.projects[i];if(x.path==C.proyecto||x.name==base)return x;}return null;}
p=busca();
if(!p){app.openDocument(C.proyecto,true,true,true,true);p=busca();}
if(!p)return "ERROR: no se pudo abrir "+C.proyecto;
var hechos=0,falla=[],vistos=0,pend=[];
function rec(it){for(var k=0;k<it.children.numItems;k++){var c=it.children[k];
 if(c.type==ProjectItemType.BIN){rec(c);continue;}
 var m="";try{m=c.getMediaPath();}catch(e){}
 if(m&&C.mapa[m]){vistos++;
  if(C.simular){pend.push(c.name);continue;}
  var ok=false;try{ok=c.canChangeMediaPath()&&c.changeMediaPath(C.mapa[m],true);}catch(e){}
  if(ok)hechos++;else falla.push(c.name);}}}
rec(p.rootItem);
var g="";if(C.guardar&&!C.simular&&hechos>0){try{p.save();g=" | guardado";}catch(e){g=" | ERROR al guardar";}}
return "proyecto "+p.name+" | coinciden "+vistos+" | reenlazados "+hechos+" | fallan "+falla.length+(falla.length?" ("+falla.join(", ")+")":"")+(C.simular?" | SIMULADO: "+pend.join(", "):"")+g;})();
