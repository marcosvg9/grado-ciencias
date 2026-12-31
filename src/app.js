// ---------- Aplicación: estado, cabecera, plan y direcciones ----------
const $=s=>document.querySelector(s)
const main=$('main')
const topics=blocks.flatMap(b=>b.topics)
// ids son las fichas publicadas, en el orden del plan. El resto del plan sale como «En preparación».
const ids=topics.map(t=>t.id).filter(id=>Object.hasOwn(resumen.minutos,id))
const publicadas=b=>b.topics.filter(t=>ids.includes(t.id)).length
const title=id=>topics.find(t=>t.id===id).name
// progress[id] es true si se superó el test, false si se falló la última vez.
let progress={}, warning='', query='', pendingOnly=false
try {progress=JSON.parse(localStorage.getItem(key))||{}}catch{warning='No se pudo leer el progreso.'}
function save(){
  try{localStorage.setItem(key,JSON.stringify(progress))}
  catch{warning='El progreso solo se conserva en esta sesión.'}
  header()
}

// ---------- Tema claro y oscuro ----------
const oscuro=()=>document.documentElement.dataset.tema==='oscuro'
function ponerTema(si){
  if(si)document.documentElement.dataset.tema='oscuro'
  else delete document.documentElement.dataset.tema
  header()
}
$('header').addEventListener('click',e=>{
  if(!e.target.closest('.tema'))return
  const tema=oscuro()?'claro':'oscuro'
  guardarSeccion('tema',{tema});ponerTema(tema==='oscuro')
  $('.tema').focus()
})
// Mientras no se elija uno, sigue al del sistema.
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{if(!leerSeccion('tema').tema)ponerTema(e.matches)})
$('.saltar').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()}

// ---------- Cabecera ----------
function header(){
  const n=ids.filter(id=>progress[id]===true).length,toca=tocaHoy().length
  const paginas=[...disciplinas.map(d=>[d.ruta,d.nombre]),['rutas','Rutas'],['repaso','Repaso'+(toca?' · '+toca:'')],...menuSecciones().filter(s=>s.menu).map(s=>[s.id,s.menu])]
  // Una ficha marca en el menú la sección a la que pertenece.
  const page=location.hash.slice(1),actual=ids.includes(page)?disciplinaDe(page).ruta:page.split('/')[0]
  $('header').innerHTML=`<nav><a href="#plan" class="brand" aria-label="Física, Química y Biología, inicio"><b>FQB</b> Ciencias</a>
  <div class="menu">${paginas.map(([id,label])=>`<a href="#${id}" class="${actual===id?'active':''}">${label}</a>`).join('')}</div>
  <a class="meter" href="#progreso" aria-label="Mi progreso: ${n} de ${ids.length} fichas completadas">${n} / ${ids.length} <progress value="${n}" max="${ids.length}"></progress></a>
  <button class="tema" aria-label="Cambiar a tema ${oscuro()?'claro':'oscuro'}" title="Tema ${oscuro()?'claro':'oscuro'}">${oscuro()?'☀':'☾'}</button></nav>${warning}`
  // En el móvil el menú va en una línea que se desliza. Deja a la vista el apartado actual.
  const menu=$('.menu'),activo=menu.querySelector('.active')
  if(activo&&menu.scrollWidth>menu.clientWidth)menu.scrollLeft=activo.offsetLeft-menu.offsetLeft-40
}

// ---------- Plan y buscador ----------
// letra limita la lista a una sección. Sin ella salen las tres.
let letraPlan=''
function list(){
  const q=query.trim()
  if(q)return resultados(q)
  let prev='',count=0
  $('#list').innerHTML=blocks.filter(b=>b.id.startsWith(letraPlan)).map(b=>{
    const rows=b.topics.filter(t=>!pendingOnly||ids.includes(t.id)&&progress[t.id]!==true)
    if(!rows.length)return ''
    count+=rows.length
    const heading=prev===b.area||letraPlan?'':`<h2>${b.area}</h2>`
    prev=b.area
    const hay=publicadas(b),completed=b.topics.filter(t=>progress[t.id]===true).length
    return heading+`<details class="d-${b.id[0]}" id="b${b.id}" ${pendingOnly?'open':''}>
    <summary><small>${b.id}</small><strong>${b.name}</strong><span>${hay?`${completed}/${hay} completados`:'En preparación'}</span></summary>
    ${rows.map(t=>link(t.id)).join('')}${pendingOnly||!hay?'':anadidosFijos('bloque',b.id)}</details>`
  }).join('')||'<p>No queda ninguna ficha pendiente entre las publicadas. <a href="#repaso">Ir al repaso →</a></p>'
  $('#count').textContent=count+(count===1?' tema':' temas')
}
// El buscador es común a las tres secciones y siempre busca en todas.
let verTodos=''
function resultados(q){
  if(falta('buscar')){
    $('#list').innerHTML='<p role="status">Preparando el buscador…</p>'
    cargar('buscar').then(()=>{if($('#list')&&query.trim())list()},()=>{if($('#list'))$('#list').innerHTML='<p>El buscador no se ha podido descargar. Comprueba la conexión y escribe otra vez.</p>'})
    return
  }
  const todos=buscar(indiceBusqueda,q).filter(r=>!pendingOnly||ids.includes(r.href)&&progress[r.href]!==true),visibles=verTodos===q?todos:todos.slice(0,30)
  $('#list').innerHTML=(visibles.map(r=>{
    const ficha=topics.some(t=>t.id===r.href),lista=ids.includes(r.href)
    const cuerpo=`<small>${ficha?r.href:'Laboratorio'}</small><div>${faEscapar(r.titulo)}<em>${ficha?disciplinaDe(r.href).nombre:''}${r.apartado?(ficha?' · ':'')+faTexto(r.apartado):''}</em></div>`
    if(ficha&&!lista)return `<div class="row resultado pending d-${r.href[0]}">${cuerpo}<span>En preparación</span></div>`
    return `<a class="row resultado${ficha?' d-'+r.href[0]:''}" href="#${r.href}">${cuerpo}<span>${ficha&&progress[r.href]===true?'✓ Completado':ficha&&progress[r.href]===false?'Repasar':'Abrir'} →</span></a>`
  }).join('')||'<p>No hay resultados. Prueba con menos palabras o desactiva el filtro.</p>')+(visibles.length<todos.length?`<p><button class="suelto" id="mas">Ver los ${todos.length} resultados</button></p>`:'')
  if($('#mas'))$('#mas').onclick=()=>{verTodos=q;list()}
  $('#count').textContent=todos.length+(todos.length===1?' resultado':' resultados')
}
function link(id){
  if(!ids.includes(id))return `<div class="row pending"><small>${id}</small>${title(id)}<span>En preparación</span></div>`
  return `<a class="row d-${id[0]}" href="#${id}"><small>${id}</small>${title(id)}<span>${progress[id]===true?'✓ '+nombreNivel[nivelLogrado(id)]:progress[id]===false?'Repasar':'Estudiar'} →</span></a>`
}
// Portada (sin letra) o página de una sección.
function plan(letra=''){
  letraPlan=letra
  const d=disciplinas.find(x=>x.letra===letra),next=siguienteFicha(),hoy=tocaHoy().length
  const cuenta=l=>({b:blocks.filter(b=>b.id[0]===l).length,t:topics.filter(t=>t.id[0]===l).length,f:ids.filter(i=>i[0]===l).length})
  const cabecera=d?`<h1>${d.nombre}</h1><p>${d.texto}. ${cuenta(letra).b} bloques y ${cuenta(letra).t} temas, con ${cuenta(letra).f} fichas publicadas.</p>`
    :`<section class="hero"><div><label>Grado autodidacta · ${blocks.length} bloques · ${topics.length} temas</label>
  <h1>Física, Química<br>y Biología</h1>
  <a class="btn" href="#${next||'repaso'}">${next?'Estudiar · '+next+' '+title(next):'Repasar las fichas'} →</a><p class="hoy">${hoy?`<a href="#repaso">Hoy te toca repasar ${hoy} ${hoy===1?'ficha':'fichas'} →</a>`:`${ids.length} fichas publicadas`}</p></div>
  <aside><label>Laboratorio · Tiro parabólico</label><div id="portada"></div><a href="#laboratorio/proyectil">Abrir el laboratorio ↗</a></aside></section>
  <div class="tres">${disciplinas.map(x=>`<a class="d-${x.letra}" href="#${x.ruta}"><strong>${x.nombre}</strong><span>${x.texto}</span><small>${cuenta(x.letra).b} bloques · ${cuenta(x.letra).t} temas</small></a>`).join('')}</div>`
  main.innerHTML=`${cabecera}<div class="tools"><input type="search" aria-label="Buscar en las tres secciones" placeholder="Buscar en Física, Química y Biología…"><label><input type="checkbox"> Solo pendientes</label><span id="count" aria-live="polite"></span></div><div id="list"></div>`
  if(!d)portada($('#portada'))
  const search=$('input[type=search]'),filter=$('input[type=checkbox]')
  search.value=query
  filter.checked=pendingOnly
  search.onfocus=()=>{if(falta('buscar'))cargar('buscar').catch(()=>{})}
  search.oninput=()=>{query=search.value;list()}
  filter.onchange=()=>{pendingOnly=filter.checked;list()}
  list()
}
// Trayectoria de la portada: un lanzamiento a 20 m/s en el que solo se elige el ángulo.
function portada(host){
  host.innerHTML='<svg viewBox="0 0 330 170" role="img" aria-label="Trayectoria de un proyectil"><path d="M10 158H320" stroke="#ffffff70" stroke-width="2"/><path class="huella" fill="none" stroke="#ffffff40" stroke-dasharray="4 5"/><path class="curva" fill="none" stroke="#ffd08a" stroke-width="3"/><circle r="5" fill="#ffd08a"/></svg><label for="angulo">Ángulo</label><input id="angulo" type="range" min="5" max="85" value="60"><output for="angulo"></output>'
  const v=20,g=9.81,escala=7.2,x0=10,y0=158,control=host.querySelector('input')
  // y = x·tan θ − g·x²/(2v²cos²θ), dibujada entre 0 y el alcance.
  const curva=a=>{
    const t=a*Math.PI/180,alcance=v*v*Math.sin(2*t)/g
    const d=Array.from({length:41},(_,i)=>{const x=alcance*i/40,y=x*Math.tan(t)-g*x*x/(2*(v*Math.cos(t))**2);return `${i?'L':'M'}${(x0+x*escala).toFixed(1)} ${(y0-y*escala).toFixed(1)}`}).join('')
    return {d,alcance}
  }
  host.querySelector('.huella').setAttribute('d',curva(45).d)
  const pintar=()=>{
    const {d,alcance}=curva(+control.value)
    host.querySelector('.curva').setAttribute('d',d)
    host.querySelector('circle').setAttribute('cx',x0+alcance*escala);host.querySelector('circle').setAttribute('cy',y0)
    host.querySelector('output').textContent=`${control.value}° a 20 m/s · alcance ${cifra(alcance)} m`
  }
  control.oninput=pintar
  pintar()
}

// ---------- Direcciones ----------
// El título de la pestaña sigue al de la página.
function titular(){
  const h=main.querySelector('h1'),id=location.hash.slice(1)
  document.title=!h||$('.hero')?'Física, Química y Biología · Grado autodidacta':(ids.includes(id)?id+' ':'')+h.textContent.trim()+' · Grado de Ciencias'
}
function render(){
  pintarPagina()
  titular()
}
// Partes que necesita cada página antes de pintarse. En la versión de un solo archivo ya está todo.
function necesita(page){
  const [first,resto]=page.split('/')
  if(ids.includes(page))return ['katex','b'+page.slice(0,3)]
  if(first==='errores')return ['katex',...new Set(preguntasFalladas().map(k=>'b'+k.slice(0,3)))]
  if(first==='laboratorio'&&parteLab(resto))return ['katex','s-laboratorio',parteLab(resto)]
  const s=resumen.secciones[first]
  return Object.hasOwn(resumen.secciones,first)?[s.parte,...s.necesita]:[]
}
function pintarPagina(){
  cleanup()
  cleanup=()=>{}
  const page=location.hash.slice(1),faltan=necesita(page).filter(falta)
  header()
  if(faltan.length){
    main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
    const aqui=()=>location.hash.slice(1)===page
    Promise.all(faltan.map(cargar)).then(()=>{if(aqui())render()},()=>{if(aqui())sinCarga()})
    return
  }
  const [first,...rest]=page.split('/'),d=disciplinas.find(x=>x.ruta===page)
  if(page==='progreso')paginaProgreso()
  else if(page==='repaso')paginaRepaso()
  else if(page==='errores')paginaErrores()
  else if(page==='rutas')paginaRutas()
  else if(d)plan(d.letra)
  else if(Object.hasOwn(secciones,first))secciones[first].pintar(rest.join('/'))
  else if(ids.includes(page))fichaAmpliada(page)
  else{
    // #bF02 y los códigos de fichas sin escribir abren su bloque en el plan.
    const block=blocks.find(b=>'b'+b.id===page||b.topics.some(t=>t.id===page))
    if(block){query='';pendingOnly=false}
    plan(block?block.id[0]:'')
    if(block){
      const el=$('#b'+block.id)
      el.open=true
      el.scrollIntoView()
      return
    }
  }
  scrollTo(0,0)
}
function sinCarga(){
  main.innerHTML='<article><h1>No se ha podido abrir</h1><p>Puede que no haya conexión o que la web se haya actualizado mientras la tenías abierta. Tu progreso sigue guardado.</p><p><button class="btn">Recargar la página</button></p></article>'
  main.querySelector('button').onclick=()=>location.reload()
}
window.onhashchange=render
sembrarRepaso()
render()
prepararSinConexion()
