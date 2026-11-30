/* Barra superior común */
{
const P=[['index.html','Inicio'],['guia.html','Guía 80/20'],['examen.html','Examen'],['verbal.html','Verbal'],['espacial.html','Espacial'],['cartas-series.html','Series']];
const here=(location.pathname.split('/').pop()||'index.html');
const b=document.createElement('div');b.className='barra';
b.innerHTML='<div class="in"><a class="marca" href="index.html"><i>M</i>Oposición Metro 2026</a><nav aria-label="Secciones">'+
  P.map(([h,t])=>'<a href="'+h+'"'+(h===here?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav></div>';
const slot=document.getElementById('barra');
if(slot)slot.replaceWith(b);else document.body.prepend(b);
}
