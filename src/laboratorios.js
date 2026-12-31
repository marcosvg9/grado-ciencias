// ---------- Laboratorios ----------
// Cada bloque puede tener un archivo src/laboratorios/F02.js con llamadas a laboratorio(). Se descarga al abrirlo.
const laboratorios={}
/* opciones: titulo, texto (una frase), fichas (códigos donde aparece), probar (preguntas para explorar),
   modelo (cálculos sin pantalla, para que check.mjs los contraste) y montar(host), que devuelve cómo pararlo. */
function laboratorio(id,opciones){
  if(laboratorios[id])throw Error('Laboratorio repetido: '+id)
  laboratorios[id]={id,...opciones}
}
// resumen.laboratorios lo escribe build.mjs, para saber qué hay sin descargar nada.
const labsDe=ficha=>resumen.laboratorios.filter(l=>l.fichas.includes(ficha))
const parteLab=id=>resumen.laboratorios.find(l=>l.id===id)?.parte
function htmlLab(id){
  const l=laboratorios[id]
  return `<p>${faTexto(l.texto)}</p><div class="lab" id="lab-${id}"></div><p><strong>Pruébalo</strong></p>${faBloques({lista:l.probar})}`
}
/* Barra de controles deslizantes. defs: {clave:[nombre, mínimo, máximo, paso, valor, unidad]}.
   Devuelve un objeto con los valores actuales y llama a alCambiar cada vez que uno se mueve. */
function controles(host,defs,alCambiar){
  const v=Object.fromEntries(Object.entries(defs).map(([k,d])=>[k,d[4]]))
  host.classList.add('lab-controles')
  host.innerHTML=Object.entries(defs).map(([k,[nombre,min,max,paso,valor]])=>
    `<label>${faTexto(nombre)}<output></output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${paso}" value="${valor}"></label>`).join('')
  host.querySelectorAll('input').forEach(i=>{
    const d=defs[i.dataset.k],poner=()=>{
      v[i.dataset.k]=Number(i.value)
      const t=cifra(v[i.dataset.k],4)+(d[5]?' '+d[5]:'')
      i.previousElementSibling.textContent=t
      i.setAttribute('aria-valuetext',t)
    }
    poner()
    i.oninput=()=>{poner();alCambiar(v)}
  })
  return v
}
// Reloj de una animación. paso(t) recibe los segundos transcurridos y devuelve false para terminar.
function animar(paso){
  let marco,inicio
  const seguir=ahora=>{inicio??=ahora;if(paso((ahora-inicio)/1000)!==false)marco=requestAnimationFrame(seguir)}
  marco=requestAnimationFrame(seguir)
  return ()=>cancelAnimationFrame(marco)
}
