// Comprueba la web construida. Uso: node build.mjs && node check.mjs
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'
import {contrastar,unidad} from './herramientas/unidades.mjs'

// ---------- 0. La calculadora con unidades también se prueba ----------
contrastar('90[km/h]*4[s]',100,'m',1e-12)
contrastar('0.5*2[kg]*(3[m/s])^2',9,'J',1e-12)
contrastar('t=sqrt(2*20[m]/g); g*t',Math.sqrt(2*9.81*20),'m/s',1e-12)
contrastar('8.314[J/mol/K]*300[K]*1[mol]/(1[L])',2494.2,'kPa',1e-6)
for(const mala of ['1[m]+1[s]','sen(1[m])','2^(1[kg])','1[m]*','1[pum]'])assert.throws(()=>contrastar(mala,1,''),undefined,mala)
assert.throws(()=>contrastar('2[m]*3[m]',6,'m'))

// ---------- 1. El código de la página se ejecuta sin navegador hasta donde empieza a pintar ----------
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const nombres='buscar,indiceBusqueda,blocks,topicos,routes,secciones,ampliadas,resumen,laboratorios,reSiguiente,crearCopia,leerCopia,aplicarCopia,faAcierta,faNumero,faTexto,comaMate,macrosMate,bloquesDeRuta,cifra,marcasEje'
const web=new Function('ids','title','publicadas','progress',
  script.slice(0,script.indexOf('// ---------- Aplicación: estado'))+`\nconst topicos=blocks.flatMap(b=>b.topics)\nids.push(...Object.keys(resumen.minutos))\nreturn {${nombres},katex:globalThis.katex||self?.katex}`)
globalThis.self=globalThis
const lista=[],plan={}
const w=web(lista,id=>plan[id],b=>b.topics.filter(t=>lista.includes(t.id)).length,{})
const {blocks,routes,secciones,ampliadas,resumen,laboratorios,buscar,indiceBusqueda,katex}=w
for(const t of w.topicos)plan[t.id]=t.name

// ---------- 2. Plan ----------
const ids=new Set(w.topicos.map(t=>t.id)),texto=readFileSync('PLAN.md','utf8')
assert.equal(ids.size,485);assert.equal(blocks.length,46)
assert.deepEqual(['F','Q','B'].map(l=>blocks.filter(b=>b.id[0]===l).length),[17,13,16])
for(const [n,b] of routes)assert(n&&(b.startsWith('Todos')||b.split(' → ').every(x=>blocks.some(k=>k.id===x))),n)
const publicadas=Object.keys(ampliadas)
assert.deepEqual(Object.keys(resumen.minutos).sort(),[...publicadas].sort())
for(const id of ids)assert.equal(texto.includes(`- [x] ${id} `),publicadas.includes(id),`La casilla de ${id} en PLAN.md no coincide con lo escrito`)
// Un bloque se publica entero o no se publica.
for(const b of blocks){const n=b.topics.filter(t=>ampliadas[t.id]).length;assert(n===0||n===b.topics.length,`El bloque ${b.id} tiene ${n} fichas`)}

// ---------- 3. Fórmulas ----------
// Todas las cadenas de la ficha. Las que van en f son fórmulas centradas; en las demás, lo que hay entre $.
let formulas=0
function dibujar(tex,donde){
  formulas++
  try{katex.renderToString(w.comaMate(tex),{throwOnError:true,strict:'error',macros:{...w.macrosMate}})}
  catch(e){assert.fail(`${donde}: fórmula mal escrita «${tex}». ${e.message}`)}
}
function recorrer(x,donde,clave=''){
  if(typeof x==='string'){
    if(clave==='f')return dibujar(x,donde)
    if(['calc','u'].includes(clave)||x.startsWith('https://'))return
    for(const m of x.matchAll(/\u0003([^\u0004]+)\u0004/g))dibujar(m[1],donde)
    assert.equal((x.match(/\$/g)||[]).length%2,0,`${donde}: hay un $ sin pareja en «${x.slice(0,80)}»`)
    for(const m of x.matchAll(/\$([^$]+)\$/g))dibujar(m[1],donde)
    // Una barra de LaTeX fuera de una fórmula se vería tal cual.
    if(clave!=='figura')assert(!/\\[a-z]/.test(x.replace(/\$[^$]+\$/g,'')),`${donde}: LaTeX fuera de una fórmula en «${x.slice(0,80)}»`)
  }
  else if(Array.isArray(x))x.forEach(y=>recorrer(y,donde,clave==='comprueba'?'calc':clave))
  else if(x&&typeof x==='object')for(const [k,v] of Object.entries(x))recorrer(v,donde,k)
}

// ---------- 4. Fichas ----------
const niveles=['base','intermedio','carrera'],palabras=x=>typeof x==='string'?x.split(/\s+/).length:x&&typeof x==='object'?Object.entries(x).reduce((s,[k,v])=>s+(k==='figura'?0:palabras(v)),0):0
let cuentas=0
for(const [id,f] of Object.entries(ampliadas)){
  assert(ids.has(id),id)
  for(const k of ['minutos','pregunta','clave','objetivos','requiere','abre','matematicas','niveles','formulas','ejemplo','ejercicios','errores','test','resumen','fuentes'])assert(f[k],id+' sin '+k)
  for(const otra of [...f.requiere,...f.abre,...[...JSON.stringify(f).matchAll(/\[\[([^\]\s]+)\]\]/g)].map(m=>m[1])])assert(ids.has(otra)&&otra!==id,id+' enlaza '+otra)
  assert(f.objetivos.length>=3&&f.matematicas.length>=1&&f.formulas.length>=3&&f.errores.length>=3&&f.resumen.length>=3,id+': falta contenido')
  assert(f.formulas.every(x=>x.n&&x.f&&x.d),id+' formulario')
  recorrer(f,id)
  for(const n of niveles){
    assert(f.niveles[n]?.length>=2&&f.niveles[n].every(s=>s.t&&s.p.length),`${id}: el nivel ${n} necesita dos apartados`)
    assert(f.ejercicios.filter(e=>e.nivel===n).length>=2,`${id}: faltan ejercicios de nivel ${n}`)
    assert(f.test.filter(q=>q[4]===n).length>=3,`${id}: faltan preguntas de nivel ${n}`)
  }
  // Ejemplo resuelto: pasos y cuentas rehechas con sus unidades.
  assert(f.ejemplo.p.some(x=>x.pasos?.length>=3)&&f.ejemplo.comprueba.length>=1,id+' ejemplo')
  for(const [cuenta,r,u] of f.ejemplo.comprueba){try{contrastar(cuenta,r,u);cuentas++}catch(e){assert.fail(`${id}, ejemplo. ${e.message}`)}}
  // Ejercicios: la cuenta da la respuesta, la web la aceptaría y la solución la menciona.
  f.ejercicios.forEach((e,i)=>{
    const donde=`${id}, ejercicio ${i+1}`
    assert(e.p&&e.pista&&e.sol&&typeof e.r==='number'&&e.calc,donde+' incompleto')
    unidad(e.u)
    let exacto
    try{exacto=contrastar(e.calc,e.r,e.u);cuentas++}catch(x){assert.fail(`${donde}. ${x.message}`)}
    for(const n of [e.r,exacto])assert(w.faAcierta(String(n).replace('.',','),e),donde+': la web rechaza la respuesta buena '+n)
    assert(!w.faAcierta(String(e.r*1.05),e)&&!w.faAcierta(String(-e.r),e),donde+': la web acepta una respuesta mala')
    const sol=[e.sol].flat().join(' ').replace(/\\,|\u00a0/g,'')
    assert(sol.includes(String(e.r).replace('.',',')),`${donde}: la solución no menciona ${e.r}`)
  })
  for(const [pregunta,opciones,buena,porque,nivel] of f.test){
    assert(pregunta&&porque&&opciones[buena]&&opciones.length>=3&&niveles.includes(nivel),`${id}: ${pregunta}`)
    assert.equal(new Set(opciones).size,opciones.length,id)
  }
  assert(f.fuentes.length>=2&&new Set(f.fuentes.map(x=>x[1])).size===f.fuentes.length&&f.fuentes.every(([t,u])=>t&&/^https:\/\/\S+$/.test(u)),id+' necesita dos fuentes enlazadas')
  if(f.revisada)assert.match(f.revisada,/^\d{4}-\d\d-\d\d$/)
  assert(palabras(f)>1500,`${id} es demasiado corta: ${palabras(f)} palabras`)
}
// La respuesta buena no puede delatarse por ser la más larga ni por estar siempre en el mismo sitio de los datos.
const tests=Object.values(ampliadas).flatMap(f=>f.test)
const larga=tests.filter(([,o,b])=>o.every((x,i)=>i===b||x.length<o[b].length)).length/tests.length
const sitios=[0,1,2].map(i=>tests.filter(q=>q[2]===i).length/tests.length)
console.log(`${tests.length} preguntas. La buena es la más larga en el ${Math.round(larga*100)} %. Posiciones: ${sitios.map(x=>Math.round(x*100)+' %').join(', ')}.`)
assert(larga<.45&&sitios.every(x=>x>.2&&x<.5),'Los test dan pistas')
// Ninguna ficha puede pedirse a sí misma a través de sus prerrequisitos.
const visto={}
const seguir=(id,camino)=>{
  assert(visto[id]!==1,'Prerrequisitos en círculo: '+[...camino,id].join(' → '))
  if(visto[id])return
  visto[id]=1
  ampliadas[id]?.requiere.forEach(otra=>seguir(otra,[...camino,id]))
  visto[id]=2
}
publicadas.forEach(id=>seguir(id,[]))

// ---------- 5. Laboratorios ----------
for(const l of Object.values(laboratorios)){
  assert(l.titulo&&l.texto&&l.probar.length>=2&&l.fichas.length&&l.fichas.every(id=>publicadas.includes(id))&&typeof l.montar==='function',l.id)
  recorrer([l.texto,l.probar],'laboratorio '+l.id)
}
for(const f of readdirSync('src/laboratorios').filter(f=>/^[FQB]\d\d\.js$/.test(f))){
  const prueba='./src/laboratorios/comprobar-'+f.replace('.js','.mjs')
  assert(existsSync(prueba),`Los laboratorios de ${f} no tienen comprobación`)
  ;(await import(prueba)).default(laboratorios,assert)
}
assert.deepEqual(w.marcasEje(0,10,5),[0,2,4,6,8,10])
assert.deepEqual([w.cifra(1234.5),w.cifra(.012345),w.cifra(-0)],['1230','0,0123','0'])

// ---------- 6. Respuestas numéricas ----------
for(const [t,n] of [['3,5',3.5],['3.5',3.5],['−4',-4],['2,1e3',2100],['2,1·10^3',2100],['7,8·10^-3',.0078]])assert.equal(w.faNumero(t),n,t)
assert(w.faAcierta('1.700',{r:1700})&&w.faAcierta('1700',{r:1700})&&w.faAcierta('3.040',{r:3.04})&&!w.faAcierta('',{r:0})&&!w.faAcierta('hola',{r:3}))

// ---------- 7. Secciones y exámenes ----------
for(const name of readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)){
  assert(secciones[name]?.pintar,'La sección '+name+' no se ha registrado')
  const file='./src/secciones/'+name+'/comprobar.mjs'
  if(existsSync(file))await (await import(file)).default({secciones,ampliadas,blocks,assert})
}

// ---------- 8. Buscador ----------
const busca=q=>buscar(indiceBusqueda,q).map(r=>r.href)
assert.equal(busca('f02.').length,10)
assert.equal(busca('tiro parabolico')[0],'F02.06')
assert(busca('Coriolis').includes('F02.10')&&busca('mrua').includes('F02.04')&&busca('proyectil').includes('laboratorio/proyectil'))
// También encuentra temas de las otras secciones que aún no están escritos.
assert(busca('mendel').includes('B04.02')&&busca('nernst').includes('Q08.05'))
assert(!busca('zzzz').length)

// ---------- 9. Repaso y copia de seguridad ----------
// Sube de caja solo si ya tocaba, y un fallo vuelve al principio.
const {reSiguiente,crearCopia,leerCopia,aplicarCopia}=w
assert.deepEqual(reSiguiente(undefined,true,100),[0,100])
assert.deepEqual(reSiguiente([0,100],true,102),[0,100])
assert.deepEqual(reSiguiente([0,100],true,103),[1,103])
assert.deepEqual(reSiguiente([2,100],false,101),[0,101])
// Ida y vuelta, sin tocar otras webs del mismo dominio y sin perder nada si no cabe.
class Almacen{
  constructor(datos,limite=Infinity){this.m=new Map(Object.entries(datos));this.limite=limite}
  get length(){return this.m.size}
  key(i){return [...this.m.keys()][i]??null}
  getItem(k){return this.m.get(k)??null}
  removeItem(k){this.m.delete(k)}
  setItem(k,v){if(v.length>this.limite)throw Error('lleno');this.m.set(k,v)}
}
const K='grado-ciencias-v1'
const copia=leerCopia(JSON.stringify(crearCopia(new Almacen({[K]:'{"F02.01":true}',[K+'-niveles']:'{"fichas":{"F02.01":2}}','grado-informatica-v1':'{}'}))))
assert.equal(Object.keys(copia.datos).length,2)
const destino=new Almacen({[K]:'{"F02.02":true}','otra-web':'2'})
aplicarCopia(destino,copia)
assert.equal(destino.getItem(K),'{"F02.01":true}');assert.equal(destino.getItem('otra-web'),'2')
const lleno=new Almacen({[K]:'{}'},5)
assert.throws(()=>aplicarCopia(lleno,copia));assert.equal(lleno.getItem(K),'{}')
for(const malo of ['x','{}','{"web":"grado-informatica","version":1,"datos":{}}','{"web":"grado-ciencias","version":1,"datos":{"otra-web":"1"}}'])assert.throws(()=>leerCopia(malo))

// ---------- 10. Lo que se publica ----------
// La página inicial es ligera, y cada parte existe y se puede leer.
const ligera=readFileSync('dist/index.html','utf8')
assert(ligera.length<400000,'La página inicial pesa demasiado: '+ligera.length)
new Script(ligera.split('<script>')[1].split('</script>')[0])
const leer=nombre=>JSON.parse(ligera.match(new RegExp(`^const ${nombre}=(.+)$`,'m'))[1])
const partes=leer('partes'),tipos=leer('fuentesMate')
assert.deepEqual(readdirSync('dist/partes').map(f=>'partes/'+f).sort(),[...Object.values(partes).map(p=>p.url),...tipos].sort())
for(const {url} of Object.values(partes))new Script(readFileSync('dist/'+url,'utf8'))
assert(tipos.every(t=>ligera.includes(`url(${t})`))&&!/url\(fonts\//.test(ligera+html),'Falta algún tipo de letra de KaTeX')
for(const b of blocks)assert.equal(Boolean(partes['b'+b.id]),publicadas.some(id=>id.startsWith(b.id)))
for(const s of Object.values(resumen.secciones))assert([s.parte,...s.necesita].every(p=>partes[p]))
for(const l of resumen.laboratorios)assert(partes[l.parte],l.id)
new Script(readFileSync('dist/sw.js','utf8'))
console.log(`${publicadas.length} fichas, ${formulas} fórmulas, ${cuentas} cuentas con unidades, ${Object.keys(laboratorios).length} laboratorios y ${Object.keys(partes).length} partes verificadas.`)
