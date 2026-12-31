// Exámenes: preguntas de los test y problemas numéricos de varias fichas, corregidos al final.
// Solo entran las fichas publicadas y el nivel que se tenga elegido.
const tipos={bloque:{preguntas:20,problemas:3,minutos:40},ruta:{preguntas:30,problemas:4,minutos:60},seccion:{preguntas:40,problemas:5,minutos:80},grado:{preguntas:50,problemas:6,minutos:100}}
// Lo guardado: curso es el examen a medias y hechos, la lista de los terminados.
const guardado=()=>({hechos:[],...leerSeccion('examenes')})
const poner=cambios=>guardarSeccion('examenes',{...guardado(),...cambios})
const escritos=l=>l.filter(b=>publicadas(blocks.find(x=>x.id===b))>0)
// Lee «bF02», «r2», «sF» o «grado». Devuelve undefined si no existe o si aún no tiene bloques escritos.
function leerTipo(cual){
  const b=/^b[FQB]\d\d$/.test(cual)&&blocks.find(x=>x.id===cual.slice(1)),i=/^r\d+$/.test(cual)?+cual.slice(1):-1,d=/^s[FQB]$/.test(cual)&&disciplinas.find(x=>x.letra===cual[1])
  const t=b?{...tipos.bloque,nombre:b.id+' · '+b.name,todos:[b.id]}:routes[i]?{...tipos.ruta,nombre:routes[i][0],todos:bloquesDeRuta(i)}
    :d?{...tipos.seccion,nombre:'Examen de '+d.nombre,todos:blocks.filter(x=>x.id[0]===d.letra).map(x=>x.id)}:cual==='grado'?{...tipos.grado,nombre:'Examen del grado',todos:blocks.map(x=>x.id)}:null
  if(!t)return
  const bloques=escritos(t.todos)
  // Con un solo bloque escrito, el examen de una ruta sería igual que el del bloque.
  if(!bloques.length||!b&&bloques.length<2)return
  return {...t,cual,bloques}
}
const fichasDe=b=>blocks.find(x=>x.id===b).topics.map(t=>t.id).filter(id=>ids.includes(id))
// Reparte n elementos entre bloques y, dentro de cada uno, entre fichas. de(id) da los números disponibles en una ficha.
function repartir(bloques,n,de){
  const colas=faBarajar(bloques).map(b=>{
    const fichas=faBarajar(fichasDe(b)).map(id=>faBarajar(de(id)).map(k=>[id,k]))
    return Array.from({length:Math.max(0,...fichas.map(f=>f.length))},(_,v)=>fichas.flatMap(f=>f[v]?[f[v]]:[])).flat()
  })
  const lista=[]
  for(let v=0;lista.length<n&&colas.some(c=>c[v]);v++)for(const c of colas)if(c[v]&&lista.length<n)lista.push(c[v])
  return lista
}
function componer(bloques,preguntas,problemas,hasta=2){
  const entra=n=>niveles.indexOf(n)<=hasta
  return {
    lista:repartir(bloques,preguntas,id=>ampliadas[id].test.flatMap((q,k)=>entra(q[4])?[k]:[])).map(([id,k])=>[id,k,faBarajar(ampliadas[id].test[k][1].map((_,i)=>i))]),
    problemas:repartir(bloques,problemas,id=>ampliadas[id].ejercicios.flatMap((e,k)=>entra(e.nivel)?[k]:[]))
  }
}
// Nota sobre diez: el test vale seis puntos y los problemas, cuatro.
const calificar=(bien,total,resueltos,problemas)=>Math.round((bien/total*6+resueltos/problemas*4)*10)/10
const coma=x=>x.toLocaleString('es-ES',{maximumFractionDigits:1})
const dia=t=>new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})
const mejor=cual=>{const l=guardado().hechos.filter(h=>h.cual===cual);return l.length?Math.max(...l.map(h=>h.nota)):null}
const partesDe=bloques=>['katex',...[...new Set(bloques)].map(b=>'b'+b)]

function inicio(){
  const e=guardado(),fila=cual=>{const t=leerTipo(cual),m=mejor(cual);return t?`<a class="row" href="#examenes/${cual}"><div>${t.nombre}</div><span>${m===null?'Empezar':'Mejor nota: '+coma(m)} →</span></a>`:''}
  const grupo=(titulo,texto,filas)=>filas.join('')?`<h2>${titulo}</h2><p>${texto}</p>${filas.join('')}`:''
  const describe=t=>`${t.preguntas} preguntas y ${t.problemas} problemas. Unos ${t.minutos} minutos.`
  main.innerHTML=`<article class="fa examenes"><h1>Exámenes</h1><p>Aquí no se corrige hasta el final, como en un examen de verdad. Las preguntas y los problemas salen al azar de las fichas publicadas, hasta el nivel que tengas elegido: ahora, ${nombreNivel[nivelElegido()].toLowerCase()}. El test vale seis puntos y los problemas, cuatro.</p>
  ${e.curso&&leerTipo(e.curso.cual)?`<div class="caja"><strong>Tienes un examen a medias: ${leerTipo(e.curso.cual).nombre}</strong><p>Llevas ${e.curso.resp.filter(x=>x!==null).length} de ${e.curso.lista.length} preguntas.</p><a class="btn" href="#examenes/curso">Continuar →</a></div>`:''}
  ${grupo('El grado entero',describe(tipos.grado),[fila('grado')])}
  ${grupo('Por sección',describe(tipos.seccion),disciplinas.map(d=>fila('s'+d.letra)))}
  ${grupo('Por ruta',describe(tipos.ruta),routes.map((_,i)=>leerTipo('r'+i)?.todos.length===blocks.length?'':fila('r'+i)))}
  ${grupo('Por bloque',describe(tipos.bloque),blocks.map(b=>fila('b'+b.id)))}
  ${leerTipo('grado')?'':'<p class="nota">Los exámenes por ruta, por sección y del grado aparecerán cuando haya más bloques publicados.</p>'}
  ${e.hechos.length?`<h2>Tus últimos exámenes</h2>${faTabla({cab:['Fecha','Examen','Test','Problemas','Nota'],filas:e.hechos.slice(-10).reverse().map(h=>[dia(h.fecha),leerTipo(h.cual)?.nombre||h.cual,h.bien+' de '+h.total,h.resueltos+' de '+h.problemas,coma(h.nota)])})}`:''}</article>`
}
function portadilla(t){
  const e=guardado(),m=mejor(t.cual)
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <ul><li>${t.preguntas} preguntas de test y ${t.problemas} problemas con respuesta numérica.</li><li>Nivel ${nombreNivel[nivelElegido()].toLowerCase()}. Se cambia en cualquier ficha.</li><li>Tiempo orientativo: ${t.minutos} minutos. No se corta si te pasas.</li><li>Puedes cerrar la web y seguir después. Se guarda lo que lleves.</li><li>Las preguntas que falles irán a tu lista de repaso.</li>${t.bloques.length<t.todos.length?`<li>Entran los ${t.bloques.length} bloques publicados, de ${t.todos.length}.</li>`:''}</ul>
  ${m===null?'':`<p>Tu mejor nota: <strong>${coma(m)}</strong></p>`}${e.curso?`<p>Al empezar este se borra el que tienes a medias.</p>`:''}
  <p><button class="btn" id="ex-ya">Empezar el examen</button></p><p id="ex-aviso" role="status"></p></article>`
  $('#ex-ya').onclick=()=>{
    $('#ex-ya').disabled=true;$('#ex-aviso').textContent='Preparando las preguntas…'
    Promise.all(partesDe(t.bloques).map(cargar)).then(()=>{
      const x=componer(t.bloques,t.preguntas,t.problemas,nivelElegido())
      poner({curso:{cual:t.cual,...x,resp:x.lista.map(()=>null),nums:x.problemas.map(()=>''),desde:Date.now()}})
      location.hash='examenes/curso'
    },()=>{$('#ex-aviso').textContent='No se han podido descargar las preguntas. Comprueba la conexión.';$('#ex-ya').disabled=false})
  }
}
// Descarga los bloques de un examen a medias antes de seguirlo.
function conPreguntas(c,seguir){
  const faltan=partesDe([...c.lista,...c.problemas].map(x=>x[0].slice(0,3))).filter(falta)
  if(!faltan.length)return seguir()
  main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
  const aqui=location.hash
  Promise.all(faltan.map(cargar)).then(()=>{if(location.hash===aqui)seguir()},()=>{if(location.hash===aqui)sinCarga()})
}
function hacer(){
  const c=guardado().curso,t=c&&leerTipo(c.cual)
  if(!t){location.replace('#examenes');return}
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1><p class="ex-barra" role="status"><span id="ex-van"></span><span id="ex-reloj"></span></p>
  <div class="quiz">${c.lista.map(([id,n,orden],k)=>{const [p,o]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3>${orden.map(i=>`<button class="opcion" data-k="${k}" data-i="${i}" aria-pressed="${c.resp[k]===i}">${faTexto(o[i])}</button>`).join('')}`}).join('')}</div>
  <h2>Problemas</h2><p>${faTexto('Escribe solo el número, en la unidad indicada. Si hace falta, usa $g=9,81\\ud{m/s^2}$.')}</p>${c.problemas.map(([id,n],j)=>{const e=ampliadas[id].ejercicios[n];return `<div class="caja"><p><strong>${j+1}.</strong> ${faTexto(e.p)}</p><p class="respuesta"><input data-j="${j}" aria-label="Respuesta del problema ${j+1}" autocomplete="off" value="${faEscapar(c.nums[j])}"> ${faUnidad(e.u||'')}</p></div>`}).join('')}
  <p id="ex-aviso" role="status"></p><p class="actions"><button class="btn" id="ex-fin">Entregar</button><button class="suelto" id="ex-no">Abandonar</button></p></article>`
  const van=()=>{$('#ex-van').textContent=`${c.resp.filter(x=>x!==null).length} de ${c.lista.length} contestadas`}
  const reloj=()=>{const r=$('#ex-reloj');if(r)r.textContent=`${Math.floor((Date.now()-c.desde)/60000)} de ${t.minutos} min`}
  van();reloj()
  const cada=setInterval(reloj,20000);cleanup=()=>clearInterval(cada)
  $('.quiz').onclick=e=>{
    const b=e.target.closest('.opcion');if(!b)return
    c.resp[b.dataset.k]=+b.dataset.i
    for(const x of main.querySelectorAll(`.opcion[data-k="${b.dataset.k}"]`))x.setAttribute('aria-pressed',x===b)
    van();poner({curso:c})
  }
  main.querySelectorAll('input[data-j]').forEach(x=>x.oninput=()=>{c.nums[x.dataset.j]=x.value;poner({curso:c})})
  let avisado=false
  $('#ex-fin').onclick=()=>{
    const libres=c.resp.filter(x=>x===null).length+c.nums.filter(x=>!x.trim()).length
    if(libres&&!avisado){avisado=true;$('#ex-aviso').textContent=`Te ${libres===1?'queda 1 respuesta':'quedan '+libres+' respuestas'} en blanco. Pulsa otra vez para entregar igualmente.`;return}
    corregir(c,t)
  }
  let seguro=false
  $('#ex-no').onclick=()=>{
    if(!seguro){seguro=true;$('#ex-no').textContent='Sí, borrar este examen';return}
    poner({curso:null});location.hash='examenes'
  }
}
function corregir(c,t){
  const ok=c.lista.map(([id,n],k)=>c.resp[k]===ampliadas[id].test[n][2]),bien=ok.filter(Boolean).length
  const okp=c.problemas.map(([id,n],j)=>faAcierta(c.nums[j],ampliadas[id].ejercicios[n])),resueltos=okp.filter(Boolean).length
  const e=leerSeccion('errores'),fecha=Date.now()
  c.lista.forEach(([id,n],k)=>{if(ok[k])delete e[id+':'+n];else e[id+':'+n]=reHoy()})
  guardarSeccion('errores',e)
  c.problemas.forEach(([id,n],j)=>{if(okp[j])faHecho(id,'e'+n)})
  const nota=calificar(bien,ok.length,resueltos,okp.length)
  poner({curso:null,hechos:[...guardado().hechos,{cual:c.cual,fecha,bien,total:ok.length,resueltos,problemas:okp.length,nota}].slice(-60)})
  cleanup();cleanup=()=>{}
  const flojas=[...new Set([...c.lista.filter((_,k)=>!ok[k]),...c.problemas.filter((_,j)=>!okp[j])].map(([id])=>id))].sort()
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <p class="ex-nota"><strong>${coma(nota)}</strong> sobre 10</p><p>${bien} de ${ok.length} en el test y ${resueltos} de ${okp.length} problemas. Has tardado ${Math.max(1,Math.round((fecha-c.desde)/60000))} min.</p>
  ${flojas.length?`<h2>Para repasar</h2>${flojas.slice(0,12).map(link).join('')}<p>Las preguntas están en <a href="#errores">tu lista de falladas</a>.</p>`:'<p class="bien">✓ Examen perfecto.</p>'}
  <h2>Problemas</h2>${c.problemas.map(([id,n],j)=>{const x=ampliadas[id].ejercicios[n];return `<div class="caja"><p><strong>${j+1}.</strong> ${faTexto(x.p)}</p><p>${okp[j]?'<span class="bien">✓ Correcto.</span>':`<span class="mal">${c.nums[j].trim()?'Incorrecto':'En blanco'}.</span>`} Resultado: <strong>${cifra(x.r,5)} ${faUnidad(x.u||'')}</strong></p><details><summary>Solución razonada</summary>${faBloques(x.sol)}</details><p>${faEnlace(id)}</p></div>`}).join('')}
  <h2>Test</h2><div class="quiz">${c.lista.map(([id,n],k)=>{const [p,o,b,porque]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3><p>${ok[k]?'<span class="bien">✓ Correcto.</span>':`<span class="mal">${c.resp[k]===null?'En blanco':'Incorrecto'}.</span>${c.resp[k]===null?'':' Dijiste «'+faTexto(o[c.resp[k]])+'».'}`} La buena es: <strong>${faTexto(o[b])}</strong>. ${faTexto(porque)} ${faEnlace(id)}</p>`}).join('')}</div>
  <p class="actions"><a class="btn" href="#examenes/${t.cual}">Hacer otro →</a></p></article>`
  scrollTo(0,0);main.focus({preventScroll:true})
}
seccion('examenes',{menu:'Exámenes',orden:5,tipos,leerTipo,componer,calificar,
  bloque:b=>leerTipo('b'+b.id)?`<p class="mas"><a href="#examenes/b${b.id}">Examen del bloque →</a></p>`:'',
  ruta:i=>leerTipo('r'+i)?`<p class="mas"><a href="#examenes/r${i}">Examen de la ruta →</a></p>`:'',
  pintar(ruta){
    if(!ruta)return inicio()
    if(ruta==='curso'){const c=guardado().curso;return c?conPreguntas(c,hacer):inicio()}
    const t=leerTipo(ruta);return t?portadilla(t):inicio()
  }})
