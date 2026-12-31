// Pide cada dirección externa de las fichas y lista las que ya no existen.
// Uso: node herramientas/revisar-enlaces.mjs. Lo ejecuta GitHub Actions el día 1 de cada mes.
// Solo cuenta como rota una respuesta 404 o 410, o un dominio que no existe. Muchos sitios rechazan programas con 403 o 429 y siguen funcionando.
import {readFileSync,readdirSync,appendFileSync} from 'node:fs'
import vm from 'node:vm'
const raiz=new URL('../',import.meta.url),donde=new Map(),hoy=Date.now(),viejas=[]
// Los bloques se ejecutan en lugar de leerse como texto, porque montan las direcciones con OS+'…' y wiki('…').
// Las figuras no hacen falta aquí, así que grafica y esquema no dibujan nada.
const contexto=vm.createContext({grafica:()=>'',esquema:()=>'',ampliar(id,f){
  for(const [,url] of f.fuentes){if(!donde.has(url))donde.set(url,new Set());donde.get(url).add(id)}
  if(f.revisada&&hoy-Date.parse(f.revisada)>183*864e5)viejas.push(id+', revisada el '+f.revisada)
}})
for(const f of readdirSync(new URL('src/bloques/',raiz)).filter(f=>/^[FQB]\d\d\.js$/.test(f)).sort())
  vm.runInContext('{'+readFileSync(new URL('src/bloques/'+f,raiz),'utf8')+'\n}',contexto,{filename:f})
async function estado(url){
  for(let intento=0;intento<3;intento++){
    try{
      const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{'user-agent':'Mozilla/5.0 (compatible; revisor-de-enlaces/1.0)',accept:'text/html,*/*'}})
      await r.body?.cancel()
      if(![429,500,502,503,504].includes(r.status))return r.status
    }catch(e){if(e.cause?.code==='ENOTFOUND')return 'el dominio no existe'}
    await new Promise(r=>setTimeout(r,3000*(intento+1)))
  }
  return 'sin respuesta'
}
// Ocho sitios a la vez y, dentro de cada uno, las páginas de una en una para no molestar.
const sitios=[...Map.groupBy(donde.keys(),u=>new URL(u).host).values()].sort((a,b)=>b.length-a.length),rotas=[],dudosas=[]
await Promise.all(Array.from({length:8},async()=>{
  for(let lista;lista=sitios.shift();){let seguidas=0;for(const url of lista){
    // Si un sitio deja de contestar tres veces seguidas, está limitando al programa: el resto queda para mirar a mano.
    const e=seguidas<3?await estado(url):'sin respuesta'
    seguidas=e==='sin respuesta'?seguidas+1:0
    if([404,410,'el dominio no existe'].includes(e))rotas.push([url,e])
    else if(e!==200)dudosas.push([url,e])
    if(seguidas<3)await new Promise(r=>setTimeout(r,300))
  }}
}))
const lineas=(t,l)=>l.length?`## ${t}\n\n${l.join('\n')}\n\n`:''
const informe=`# Revisión de enlaces\n\n${donde.size} direcciones. ${rotas.length} rotas.\n\n`+
  lineas('Rotas',rotas.map(([u,e])=>`- ${u} (${e}), en ${[...donde.get(u)].join(', ')}`))+
  lineas('Sin confirmar, para mirar a mano',dudosas.map(([u,e])=>`- ${u} (${e})`))+
  lineas('Fichas con datos que caducan y más de seis meses sin revisar',viejas.map(v=>'- '+v))
console.log(informe)
if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,informe)
process.exit(rotas.length||viejas.length?1:0)
