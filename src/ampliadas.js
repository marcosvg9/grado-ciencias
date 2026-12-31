// ---------- Fichas ----------
// Los datos están en src/bloques/. build.mjs los evalúa y los inserta como JSON. Aquí solo se pintan.
const ampliadas={}
// En los archivos de bloque, el test se escribe empezando por el nivel. Aquí pasa al final para que
// el repaso y los exámenes lean siempre [pregunta, opciones, número de la buena, porqué, nivel].
function ampliar(id,ficha){
  if(ampliadas[id])throw Error('Ficha repetida: '+id)
  ampliadas[id]={...ficha,test:ficha.test.map(([nivel,...resto])=>[...resto,nivel])}
}

// ---------- Texto ----------
const faEscapar=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
// Marcas admitidas: $fórmula$, **negrita**, *cursiva*, x^{2}, a_{i} y [[F02.06]] para enlazar otra ficha.
function faTexto(s){
  // Las fórmulas se apartan primero para que ninguna otra marca las toque.
  const formulas=[]
  return faEscapar(String(s).replace(/\$([^$]+)\$/g,(_,f)=>'\u0001'+(formulas.push(f)-1)+'\u0002'))
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g,'$1<em>$2</em>')
    .replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>')
    .replace(/\[\[([FQB]\d\d\.\d\d)\]\]/g,(_,id)=>faEnlace(id))
    .replace(/\u0001(\d+)\u0002/g,(_,i)=>faMate(formulas[i]))
}
// Una ficha del plan que aún no está escrita sale en gris y sin enlace.
const faEnlace=id=>ids.includes(id)?`<a href="#${id}">${id} ${faEscapar(title(id))}</a>`:`<span class="falta" title="En preparación">${id} ${faEscapar(title(id))}</span>`
// Unidad de un ejercicio, escrita como «m/s^2».
const faUnidad=u=>faEscapar(u).replace(/\^(-?\d+)/g,'<sup>$1</sup>').replace(/\*/g,'·')
function faTabla({cab,filas,pie}){
  return `<div class="ancho"><table><thead><tr>${cab.map(c=>`<th>${faTexto(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(f=>`<tr>${f.map(c=>`<td>${faTexto(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${pie?`<p class="pie">${faTexto(pie)}</p>`:''}`
}
// Un bloque de texto es una cadena o un objeto con f (fórmula centrada), lista, pasos, tabla, figura o nota.
function faBloques(partes){
  return [].concat(partes||[]).map(p=>{
    if(typeof p==='string')return `<p>${faTexto(p)}</p>`
    if(p.f)return `<div class="formula" tabindex="0">${faMate(p.f,true)}</div>`
    if(p.lista)return `<ul>${p.lista.map(x=>`<li>${faTexto(x)}</li>`).join('')}</ul>`
    if(p.pasos)return `<ol class="pasos">${p.pasos.map(([t,x])=>`<li><b>${faTexto(t)}</b>${faBloques(x)}</li>`).join('')}</ol>`
    if(p.tabla)return faTabla(p.tabla)
    // Las fórmulas de una leyenda llegan marcadas desde build.mjs, que no dibuja fórmulas.
    if(p.figura)return `<figure>${p.figura.replace(/\u0003([^\u0004]+)\u0004/g,(_,f)=>faMate(f))}<figcaption>${faTexto(p.pie||'')}</figcaption></figure>`
    if(p.nota)return `<p class="nota">${faTexto(p.nota)}</p>`
    throw Error('Bloque desconocido: '+JSON.stringify(p).slice(0,80))
  }).join('')
}

// ---------- Ejercicios ----------
// Los resueltos van aparte del progreso: {F02.04:{e0:true}}.
let faHechos={}
try{faHechos=JSON.parse(localStorage.getItem(key+'-ejercicios'))||{}}catch{}
function faHecho(id,cual){
  faHechos[id]={...faHechos[id],[cual]:true}
  try{localStorage.setItem(key+'-ejercicios',JSON.stringify(faHechos))}catch{}
}
// Lee un número escrito a la española o a la inglesa: 1.200 · 3,5 · 3.5 · 2,1e3 · 2,1·10^3 · −4.
function faNumero(texto){
  texto=texto.trim().replace(/\s/g,'').replace(/[−–]/g,'-').replace(/(?:[·*x×])10\^?\(?(-?\d+)\)?$/i,'e$1')
  if(!texto)return NaN
  if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(texto))return texto
  return Number(texto.replace(',','.'))
}
// tol es la tolerancia relativa. Por defecto se admite un 1 %, que cubre los redondeos intermedios.
function faAcierta(texto,{r,tol=.01}){
  const leido=faNumero(texto)
  // «1.200» puede ser mil doscientos o uno con dos décimas: vale si cualquiera de las dos lecturas acierta.
  const lecturas=typeof leido==='string'?[Number(leido.replace(/\./g,'').replace(',','.')),Number(leido.replace(',','.'))]:[leido]
  return lecturas.some(n=>Number.isFinite(n)&&Math.abs(n-r)<=Math.max(Math.abs(r)*tol,1e-9))
}
const faBarajar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Formulario de respuesta. nombre lo distingue de los demás de la página.
const htmlRespuesta=(e,nombre)=>`<form class="respuesta" data-i="${nombre}"><input aria-label="Tu respuesta" autocomplete="off" inputmode="text">${e.u?`<span>${faUnidad(e.u)}</span>`:''}<button class="btn">Comprobar</button></form>`
const fechaLarga=f=>new Date(f+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})

// ---------- Página de una ficha ----------
function fichaAmpliada(id){
  const f=ampliadas[id],next=ids[ids.indexOf(id)+1],hasta=nivelElegido()
  // Todo lo que tiene nivel se filtra por el elegido. Se conserva el número original de cada pregunta y ejercicio.
  const entra=n=>niveles.indexOf(n)<=hasta
  const preguntas=f.test.flatMap((q,n)=>entra(q[4])?[n]:[]),minimo=Math.ceil(preguntas.length*.8)
  const labs=labsDe(id)
  const etiqueta=n=>`<span class="nivel n-${n}">${nombreNivel[niveles.indexOf(n)]}</span>`
  const seccionTexto=l=>l.map(s=>`<h3>${faTexto(s.t)}</h3>${faBloques(s.p)}`).join('')
  const ejercicio=(e,i)=>`<div class="caja"><p>${etiqueta(e.nivel)} <strong>${i+1}.</strong> ${faTexto(e.p)}</p>${htmlRespuesta(e,i)}<p class="veredicto" role="status">${faHechos[id]?.['e'+i]?'<span class="bien">✓ Resuelto.</span>':''}</p><details><summary>Pista</summary><p>${faTexto(e.pista)}</p></details><details><summary>Solución razonada</summary>${faBloques(e.sol)}</details></div>`
  const partes=[
    ['Matemáticas que necesitas',seccionTexto(f.matematicas.filter(m=>entra(m.nivel||'base')))],
    ...niveles.filter(entra).map(n=>['Nivel '+nombreNivel[niveles.indexOf(n)].toLowerCase(),seccionTexto(f.niveles[n])]),
    ['Formulario',f.formulas.map(x=>`<div class="formal"><b>${faTexto(x.n)}</b><div class="formula" tabindex="0">${faMate(x.f,true)}</div><p>${faTexto(x.d)}</p></div>`).join('')],
    ['Ejemplo resuelto',`<h3>${faTexto(f.ejemplo.t)}</h3>${faBloques(f.ejemplo.p)}${faBloques(f.ejemplo.fin)}`],
    ...(labs.length?[['Laboratorio','<div id="fa-labs"><p class="cargando">Preparando el laboratorio…</p></div>']]:[]),
    ['Ejercicios','<p>'+faTexto('Escribe el resultado con coma o con punto. Se admite un 1 % de diferencia por el redondeo. Si no se dice otra cosa, usa $g=9,81\\ud{m/s^2}$.')+'</p>'+f.ejercicios.map((e,i)=>entra(e.nivel)?ejercicio(e,i):'').join('')],
    ['Errores típicos',f.errores.map(([t,x])=>`<details><summary><strong>${faTexto(t)}</strong></summary><p>${faTexto(x)}</p></details>`).join('')],
    ['Test',`<p>Con ${minimo} aciertos de ${preguntas.length} completas la ficha en el nivel ${nombreNivel[hasta].toLowerCase()}. Puedes repetirlo las veces que quieras.</p><div class="quiz"></div>`],
    ['Resumen y fuentes',`${faBloques({lista:f.resumen})}<h3>Fuentes y lecturas</h3>${f.revisada?`<p class="nota">Esta ficha tiene datos que cambian con el tiempo. Se revisaron el ${fechaLarga(f.revisada)}. Si vas a usarlos, comprueba la fuente.</p>`:''}<ul class="fuentes">${f.fuentes.map(([t,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faTexto(t)} ↗</a></li>`).join('')}</ul>`]
  ]
  main.innerHTML=`<article class="fa d-${id[0]}"><a href="#${disciplinaDe(id).ruta}">← ${disciplinaDe(id).nombre}</a><label>Ficha ${id} · ${blocks.find(b=>b.id===id.slice(0,3)).name} · ${f.minutos} min</label>
  <h1>${title(id)}</h1><p class="pregunta">${faTexto(f.pregunta)}</p>
  <aside class="clave"><label>Idea clave</label><p>${faTexto(f.clave)}</p></aside>
  <p class="datos"><strong>Al terminar sabrás</strong></p><ul>${f.objetivos.map(o=>`<li>${faTexto(o)}</li>`).join('')}</ul>
  <p class="datos"><strong>Prerrequisitos</strong> ${f.requiere.length?f.requiere.map(faEnlace).join(' · '):'Ninguno. Puedes empezar por aquí.'}<br>${f.abre.length?`<strong>Te servirá para</strong> ${f.abre.map(faEnlace).join(' · ')}`:''}</p>
  <div class="elegir" role="group" aria-label="Hasta qué nivel quieres estudiar"><b>Estudiar hasta</b>${nombreNivel.map((n,i)=>`<button type="button" data-nivel="${i}" aria-pressed="${i===hasta}">${n}</button>`).join('')}</div>
  <div class="indice" role="navigation" aria-label="Índice de la ficha">${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div>
  <div class="guia"><details><summary></summary><div>${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div></details></div>
  ${partes.map(([t,html],i)=>`<section id="fa-${i}"><h2 tabindex="-1">${i+1} · ${t}</h2>${html}</section>`).join('')}
  <p class="fa-fin"><a class="btn" href="#${next||'repaso'}">${next?'Siguiente · '+title(next):'Ir al repaso'} →</a></p></article>`

  const paradas=[faGuia(id,partes.map(p=>p[0]))]
  cleanup=()=>paradas.forEach(p=>p?.())
  main.querySelectorAll('[data-nivel]').forEach(b=>b.onclick=()=>{
    guardarSeccion('nivel',{hasta:Number(b.dataset.nivel)})
    const y=scrollY
    render();scrollTo(0,y)
    main.querySelector(`[data-nivel="${b.dataset.nivel}"]`).focus({preventScroll:true})
  })
  main.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
    const s=$('#fa-'+b.dataset.ir)
    $('.guia details').open=false
    s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    s.querySelector('h2').focus({preventScroll:true})
  })
  main.querySelectorAll('form.respuesta').forEach(form=>form.onsubmit=e=>{
    e.preventDefault()
    const i=form.dataset.i,ok=faAcierta(form.querySelector('input').value,f.ejercicios[i])
    if(ok)faHecho(id,'e'+i)
    form.parentElement.querySelector('.veredicto').innerHTML=ok?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Todavía no. Revisa las unidades y el signo, o abre la pista.</span>'
  })
  // El laboratorio se descarga aparte y no retrasa la lectura.
  if(labs.length){
    const hueco=$('#fa-labs')
    Promise.all([...new Set(labs.map(l=>l.parte))].map(cargar)).then(()=>{
      if(!hueco.isConnected)return
      hueco.innerHTML=labs.map(l=>`<h3>${l.titulo}</h3>${htmlLab(l.id)}`).join('')
      labs.forEach(l=>paradas.push(laboratorios[l.id].montar($('#lab-'+l.id))))
    },()=>{hueco.innerHTML='<p>El laboratorio no se ha podido descargar.</p>'})
  }
  faTest($('.quiz'),id,f.test,preguntas,minimo,hasta)
}

// Barra que acompaña al bajar. Recuerda el apartado por el que ibas en cada ficha.
function faGuia(id,nombres){
  const guia=$('.guia'),resumenGuia=guia.querySelector('summary'),botones=[...guia.querySelectorAll('button')]
  // Se guarda el nombre y no el número, porque el índice cambia con el nivel elegido.
  const antes=nombres.indexOf((leerSeccion('lectura').fichas||{})[id])
  let actual=-1,pedido=0
  const mirar=()=>{
    pedido=0
    if(!guia.isConnected)return
    const n=nombres.findLastIndex((_,i)=>$('#fa-'+i).getBoundingClientRect().top<140)
    guia.classList.toggle('visible',n>=0)
    if(n<0){guia.querySelector('details').open=false;return}
    if(n===actual)return
    actual=n
    resumenGuia.textContent=`${id} · ${nombres[n]}`
    botones.forEach((b,i)=>{if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
    const l=leerSeccion('lectura').fichas||{}
    delete l[id];l[id]=nombres[n]
    guardarSeccion('lectura',{fichas:l})
  }
  const alMover=()=>{pedido||=requestAnimationFrame(mirar)}
  addEventListener('scroll',alMover,{passive:true})
  if(antes>0)$('.indice').insertAdjacentHTML('beforebegin',`<p><button class="suave" data-ir="${antes}">Seguir por «${nombres[antes]}» ↓</button></p>`)
  return ()=>{removeEventListener('scroll',alMover);cancelAnimationFrame(pedido)}
}

// ---------- Test ----------
// salen son los números de las preguntas del nivel elegido. Las opciones se barajan en cada intento.
function faTest(host,id,test,salen,minimo,hasta){
  const orden=salen.map(n=>faBarajar(test[n][1].map((_,i)=>i))),elegidas=salen.map(()=>null),logrado=nivelLogrado(id)
  host.innerHTML=(progress[id]===true?`<p class="bien">✓ Ficha completada en el nivel ${nombreNivel[logrado].toLowerCase()}.</p>`:'')+salen.map((n,k)=>`<h3>${k+1}. ${faTexto(test[n][0])}</h3>${orden[k].map(i=>`<button class="opcion" data-k="${k}" data-i="${i}" aria-pressed="false">${faTexto(test[n][1][i])}</button>`).join('')}<p class="porque" id="fa-q${k}" hidden></p>`).join('')+
    `<p class="veredicto" role="status"></p><button class="btn" id="fa-corregir">Corregir test</button>`
  const opciones=[...host.querySelectorAll('.opcion')],estado=host.querySelector('[role=status]'),boton=$('#fa-corregir')
  opciones.forEach(b=>b.onclick=()=>{
    elegidas[b.dataset.k]=Number(b.dataset.i)
    opciones.filter(o=>o.dataset.k===b.dataset.k).forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
  })
  boton.onclick=()=>{
    const faltan=elegidas.filter(x=>x===null).length
    if(faltan){estado.textContent=faltan===1?'Te falta una pregunta por responder.':`Te faltan ${faltan} preguntas por responder.`;return}
    const acierta=k=>elegidas[k]===test[salen[k]][2]
    const bien=salen.filter((_,k)=>acierta(k)).length,pasa=bien>=minimo
    salen.forEach((n,k)=>{const p=$('#fa-q'+k);p.hidden=false;p.innerHTML=(acierta(k)?'<span class="bien">✓ Correcto.</span> ':'<span class="mal">Incorrecto.</span> ')+faTexto(test[n][3])})
    opciones.forEach(b=>{
      b.disabled=true;b.style.opacity=1
      if(Number(b.dataset.i)===test[salen[b.dataset.k]][2])b.classList.add('right')
      else if(elegidas[b.dataset.k]===Number(b.dataset.i))b.classList.add('wrong')
    })
    progress[id]=pasa
    if(pasa)anotarNivel(id,hasta)
    anotarTest(id,pasa,salen.filter((_,k)=>!acierta(k)),salen)
    save()
    estado.textContent=`${bien} de ${salen.length} aciertos. ${pasa?'✓ Ficha completada en el nivel '+nombreNivel[hasta].toLowerCase()+'.':'Repasa las explicaciones y vuelve a intentarlo.'}`
    boton.textContent='Repetir test'
    boton.onclick=()=>{faTest(host,id,test,salen,minimo,hasta);$('.quiz').scrollIntoView()}
  }
}
// Nivel más alto con el que se ha superado cada ficha: {F02.04:1}.
const nivelLogrado=id=>(leerSeccion('niveles').fichas||{})[id]??0
function anotarNivel(id,n){
  const fichas=leerSeccion('niveles').fichas||{}
  fichas[id]=Math.max(n,fichas[id]??0)
  guardarSeccion('niveles',{fichas})
}
