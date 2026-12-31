// Construye la web a partir de PLAN.md y src/. Uso: node build.mjs
//   index.html  todo dentro de un archivo. Se abre con doble clic y es lo que lee check.mjs.
//   dist/       lo que se publica: una página ligera y el contenido en partes que se piden al usarlas.
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, cpSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
const read=file=>readFileSync(file,'utf8')
const huella=x=>createHash('sha256').update(x).digest('hex').slice(0,10)
// JSON que se puede poner dentro de un <script> sin cerrarlo por accidente.
const embed=json=>json.replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')

// ---------- 1. Plan ----------
const plan=read('PLAN.md'),blocks=[]
let area
for(const line of plan.split('\n')){
  if(/^## (Física|Química|Biología)$/.test(line)) area=line.slice(3)
  const block=line.match(/^### ([FQB]\d\d)\. (.+)$/)
  if(block) blocks.push({id:block[1],name:block[2],area,topics:[]})
  const topic=line.match(/^- \[.\] ([FQB]\d\d\.\d\d) (.+)$/)
  if(topic) blocks.at(-1).topics.push({id:topic[1],name:topic[2]})
}
const routes=plan.split('## Rutas de aprendizaje')[1].split('## Fases')[0].split('\n').filter(l=>l.startsWith('| ')).slice(1).map(l=>l.split('|').slice(1,4).map(x=>x.trim()))
if(blocks.length!==46||blocks.some(b=>b.topics.length<10||b.topics.length>12||b.topics.some((t,i)=>t.id!==`${b.id}.${String(i+1).padStart(2,'0')}`))||routes.length!==11)throw Error('Revisa el formato del plan')

// ---------- 2. Fichas y laboratorios ----------
// Los bloques se evalúan aquí y se guardan como datos. Las gráficas quedan ya dibujadas.
const topics=blocks.flatMap(b=>b.topics)
// Al construir no hay KaTeX: la fórmula de una leyenda se deja marcada y faBloques la dibuja en la página.
const context=vm.createContext({blocks,topics,ids:[],faMate:f=>'\u0003'+f+'\u0004'})
for(const f of ['graficos','ampliadas'])vm.runInContext(read(`src/${f}.js`),context,{filename:`src/${f}.js`})
for(const file of readdirSync('src/bloques').filter(f=>/^[FQB]\d\d\.js$/.test(f)).sort())
  vm.runInContext('{'+read('src/bloques/'+file)+'\n}',context,{filename:'src/bloques/'+file})
const extended=embed(vm.runInContext('JSON.stringify(ampliadas)',context)),fichas=JSON.parse(extended)
// Cada archivo de laboratorios va en su propia función para que sus nombres no choquen.
const labs=readdirSync('src/laboratorios').filter(f=>/^[FQB]\d\d\.js$/.test(f)).sort().map(f=>({parte:'lab-'+f.slice(0,3),js:`;(()=>{\n${read('src/laboratorios/'+f)}\n})()`}))
vm.runInContext(read('src/laboratorios.js'),context,{filename:'src/laboratorios.js'})
const listaLabs=labs.flatMap(({parte,js})=>{
  const antes=vm.runInContext('Object.keys(laboratorios)',context)
  vm.runInContext(js,context,{filename:parte})
  return JSON.parse(vm.runInContext('JSON.stringify(Object.values(laboratorios).map(({id,titulo,texto,fichas,probar})=>({id,titulo,texto,fichas,probar})))',context)).filter(l=>!antes.includes(l.id)).map(l=>({...l,parte}))
})

// ---------- 3. Secciones de la web ----------
// Una carpeta en src/secciones por cada una. Ver src/secciones/LEEME.md.
const sections=readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(({name})=>{
  const dir='src/secciones/'+name+'/'
  return {name,css:existsSync(dir+'estilo.css')?read(dir+'estilo.css'):'',js:`;(()=>{\n${read(dir+'seccion.js')}\n})()`}
})

// ---------- 4. Índice del buscador ----------
// Texto de una ficha sin fórmulas, figuras, cuentas ni direcciones, que solo ensuciarían los resultados.
const OMITIR=new Set(['f','figura','fuentes','calc','comprueba','u','nivel','requiere','abre','revisada'])
const lista=x=>typeof x==='string'?[x.replace(/\$[^$]+\$/g,' ')]:Array.isArray(x)?x.flatMap(lista):x&&typeof x==='object'?Object.entries(x).flatMap(([k,v])=>OMITIR.has(k)?[]:lista(v)):[]
const documentos=[
  // También entran los temas sin escribir, para que se vea que están en el plan.
  ...topics.map(({id,name})=>{const f=fichas[id];return f?{href:id,titulo:name,apartados:Object.values(f.niveles).flat().map(s=>s.t.replace(/\$[^$]+\$/g,'')),texto:lista(f).join(' ')}:{href:id,titulo:name,apartados:[],texto:name}}),
  ...listaLabs.map(l=>({href:'laboratorio/'+l.id,titulo:l.titulo,apartados:[],texto:lista([l.texto,l.probar]).join(' ')}))
]
vm.runInContext(read('src/buscador.js'),context,{filename:'src/buscador.js'})
context.documentos=documentos
const indice=embed(vm.runInContext('JSON.stringify(construirIndice(documentos))',context))

// ---------- 5. Código común ----------
const nucleo=['base','partes','secciones','mate','graficos','laboratorios','buscador','progreso','repaso','ampliadas'].map(f=>read(`src/${f}.js`)).join('\n')
const datosBase=`const {blocks,routes}=${embed(JSON.stringify({blocks,routes}))}`
const minutos=Object.fromEntries(Object.entries(fichas).map(([id,f])=>[id,f.minutos]))
// Qué añade cada sección y dónde. Se ejecuta aquí una vez para no tener que cargarlas al abrir la web.
const resumenSecciones=new Function(`${datosBase}
const partes={},fuentesMate=[],resumen={secciones:{},laboratorios:[]}
${nucleo}
const topics=blocks.flatMap(b=>b.topics),ids=${JSON.stringify(Object.keys(minutos))},title=id=>topics.find(t=>t.id===id).name,publicadas=b=>b.topics.filter(t=>ids.includes(t.id)).length,progress={}
const salida={}
let antes=[]
${sections.map(s=>s.js+`\nfor(const id of Object.keys(secciones).filter(id=>!antes.includes(id)))salida[id]='s-${s.name}'\nantes=Object.keys(secciones)`).join('\n')}
return Object.fromEntries(Object.entries(secciones).map(([id,s])=>[id,{menu:s.menu,orden:s.orden,parte:salida[id],necesita:s.necesita||[],
  bloque:s.bloque?Object.fromEntries(blocks.map(b=>[b.id,s.bloque(b)]).filter(x=>x[1])):{},
  ruta:s.ruta?Object.fromEntries(routes.map((r,i)=>[i,s.ruta(i,r[0])]).filter(x=>x[1])):{}}]))`)()
const datosResumen=`const resumen=${embed(JSON.stringify({secciones:resumenSecciones,minutos,laboratorios:listaLabs}))}`

// ---------- 6. KaTeX ----------
// Solo se usan los tipos de letra woff2, que leen todos los navegadores actuales.
const katexJs=read('vendor/katex/katex.min.js')
const tipos=readdirSync('vendor/katex/fuentes').map(f=>{const datos=readFileSync('vendor/katex/fuentes/'+f);return {f,datos,url:`partes/${f.replace('.woff2','')}.${huella(datos)}.woff2`}})
const katexCss=destino=>read('vendor/katex/katex.min.css').replace(/src:url\(fonts\/([^)]+\.woff2)\) format\("woff2"\)[^}]*/g,(_,f)=>`src:url(${destino(tipos.find(t=>t.f===f))}) format("woff2")`)

// ---------- 7. Páginas ----------
// El tema se pone antes de pintar nada para que no haya un destello.
const temaInicial="try{var t=(JSON.parse(localStorage.getItem('grado-ciencias-v1-tema'))||{}).tema}catch(e){}if(t==='oscuro'||t!=='claro'&&matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.dataset.tema='oscuro'"
const pagina=(cabecera,cssMate,guion)=>`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Física, Química y Biología · Grado autodidacta</title>
<meta name="description" content="Grado autodidacta de Física, Química y Biología en español: fichas en tres niveles, ejercicios con solución, laboratorios, test y exámenes.">
${cabecera}<style>${cssMate}
${['style','estudio','ampliadas'].map(f=>read(`src/${f}.css`)).join('\n')}
${sections.map(s=>s.css).join('\n')}</style><body><script id="tema">${temaInicial}</script><a class="saltar" href="#contenido">Saltar al contenido</a><header></header><main id="contenido" tabindex="-1"></main><footer>Grado autodidacta · Física, Química y Biología · <a href="#acerca">Cómo está hecha y licencias</a></footer>
<script>${guion}</script></body></html>`

// Un solo archivo, con todo dentro. En la web se ofrece como completa.html.
const completa=pagina('',katexCss(t=>'data:font/woff2;base64,'+t.datos.toString('base64')),`${datosBase}
const partes={},fuentesMate=[]
${datosResumen}
const indiceBusqueda=${indice}
${katexJs}
${nucleo}
Object.assign(ampliadas,${extended})
${labs.map(l=>l.js).join('\n')}
${sections.map(s=>s.js).join('\n')}
${read('src/app.js')}`)
writeFileSync('index.html',completa)

// La versión publicada. El nombre de cada parte lleva la huella de su contenido: si cambia, cambia el nombre.
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/partes',{recursive:true})
const partes={}
function parte(nombre,js){
  const url=`partes/${nombre}.${huella(js)}.js`
  writeFileSync('dist/'+url,js)
  partes[nombre]={url,bytes:Buffer.byteLength(js)}
}
for(const b of blocks){
  const suyas=Object.fromEntries(Object.entries(fichas).filter(([id])=>id.startsWith(b.id+'.')))
  if(Object.keys(suyas).length)parte('b'+b.id,`Object.assign(ampliadas,${embed(JSON.stringify(suyas))})`)
}
for(const l of labs)parte(l.parte,l.js)
for(const s of sections)parte('s-'+s.name,s.js)
parte('katex',katexJs)
parte('buscar','indiceBusqueda='+indice)
for(const t of tipos)writeFileSync('dist/'+t.url,t.datos)
const ligera=pagina(`<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="iconos/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="iconos/icono-192.png"><meta name="theme-color" content="#1c2142">
`,katexCss(t=>t.url),`${datosBase}
const partes=${JSON.stringify(partes)}
const fuentesMate=${JSON.stringify(tipos.map(t=>t.url))}
${datosResumen}
let indiceBusqueda
${nucleo}
${read('src/app.js')}`)
writeFileSync('dist/index.html',ligera)
writeFileSync('dist/completa.html',completa)
cpSync('src/iconos','dist/iconos',{recursive:true})
cpSync('vendor/katex/LICENSE','dist/licencia-katex.txt')
writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:'Física, Química y Biología',short_name:'Grado Ciencias',lang:'es',start_url:'./',scope:'./',display:'standalone',background_color:'#f0f1f6',theme_color:'#1c2142',
  icons:[{src:'iconos/icono-192.png',sizes:'192x192',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}))
writeFileSync('dist/sw.js',read('src/sw.js').replace('/*PARTES*/',[...Object.values(partes),...tipos].map(p=>JSON.stringify(p.url)).join(','))
  .replace('/*VERSION*/',huella(ligera)))
console.log(`${Object.keys(fichas).length} fichas. Página inicial de ${Math.round(Buffer.byteLength(ligera)/1024)} KB y ${Object.keys(partes).length} partes.`)
