// Calculadora con unidades. check.mjs la usa para rehacer las cuentas de las fichas.
//   calcular('90[km/h]*4[s]')  →  {v:100, d:[1,0,0,0,0,0,0]}, es decir, 100 metros.
// Cada cantidad guarda su valor en unidades del SI y los exponentes de las siete unidades básicas,
// de modo que sumar metros y segundos, o calcular el seno de una longitud, produce un error.
const BASE=['m','kg','s','A','K','mol','cd']
const dim=(...x)=>BASE.map((_,i)=>x[i]||0)
const L=dim(1),M=dim(0,1),T=dim(0,0,1),A=dim(0,0,0,1),K=dim(0,0,0,0,1),MOL=dim(0,0,0,0,0,1),CD=dim(0,0,0,0,0,0,1),UNO=dim()
const F=dim(1,1,-2),E=dim(2,1,-2),V=dim(2,1,-3,-1)
// [factor para pasar al SI, dimensiones]
const UNIDADES={
  m:[1,L],kg:[1,M],s:[1,T],A:[1,A],K:[1,K],mol:[1,MOL],cd:[1,CD],
  g:[1e-3,M],t:[1e3,M],u:[1.66053906892e-27,M],min:[60,T],h:[3600,T],d:[86400,T],L:[1e-3,dim(3)],
  rad:[1,UNO],'°':[Math.PI/180,UNO],rev:[2*Math.PI,UNO],rpm:[2*Math.PI/60,dim(0,0,-1)],'%':[.01,UNO],
  Hz:[1,dim(0,0,-1)],N:[1,F],J:[1,E],W:[1,dim(2,1,-3)],Pa:[1,dim(-1,1,-2)],bar:[1e5,dim(-1,1,-2)],atm:[101325,dim(-1,1,-2)],
  eV:[1.602176634e-19,E],cal:[4.184,E],C:[1,dim(0,0,1,1)],V:[1,V],Ω:[1,dim(2,1,-3,-2)],F:[1,dim(-2,-1,4,2)],T:[1,dim(0,1,-2,-1)],
  Wb:[1,dim(2,1,-2,-1)],H:[1,dim(2,1,-2,-2)],Bq:[1,dim(0,0,-1)],Gy:[1,dim(2,0,-2)],Sv:[1,dim(2,0,-2)],M:[1e3,dim(-3,0,0,0,0,1)]
}
const PREFIJOS={T:1e12,G:1e9,M:1e6,k:1e3,h:1e2,d:.1,c:1e-2,m:1e-3,'μ':1e-6,n:1e-9,p:1e-12,f:1e-15}
// El nombre entero tiene preferencia: «min» son minutos, no miliin; «m», metros.
function simple(n){
  if(Object.hasOwn(UNIDADES,n))return UNIDADES[n]
  const p=PREFIJOS[n[0]],u=n.slice(1)
  if(p&&Object.hasOwn(UNIDADES,u))return [p*UNIDADES[u][0],UNIDADES[u][1]]
  throw Error('Unidad desconocida: '+n)
}
// Lee «kg*m/s^2». Todo lo que sigue a cada / divide solo a la unidad siguiente: m/s/s es m/s^2.
export function unidad(texto){
  let v=1,d=[...UNO],signo=1
  if(!texto||texto==='1')return {v,d}
  for(const x of texto.split(/([*·/])/)){
    if(x==='/'){signo=-1;continue}
    if(x==='*'||x==='·'){signo=1;continue}
    if(x==='1')continue
    const [,nombre,exp]=x.match(/^([^\d^-]+)(?:\^?(-?\d+))?$/)||(()=>{throw Error('Unidad mal escrita: '+texto)})()
    const e=signo*Number(exp||1),[f,dd]=simple(nombre)
    v*=f**e;d=d.map((y,i)=>y+dd[i]*e)
  }
  return {v,d}
}
const igual=(a,b)=>a.every((x,i)=>Math.abs(x-b[i])<1e-9)
export const nombreDim=d=>d.map((e,i)=>e?BASE[i]+(e===1?'':'^'+Number(e.toFixed(3))):'').filter(Boolean).join('·')||'sin unidades'
const exigir=(a,b,donde)=>{if(!igual(a.d,b.d))throw Error(`No se pueden ${donde} ${nombreDim(a.d)} y ${nombreDim(b.d)}`)}
const pura=(a,f)=>{if(!igual(a.d,UNO))throw Error(`${f} necesita un número sin unidades y recibe ${nombreDim(a.d)}`);return a.v}
const FUNCIONES={
  sqrt:a=>({v:Math.sqrt(a.v),d:a.d.map(x=>x/2)}),abs:a=>({v:Math.abs(a.v),d:a.d}),
  hypot:(a,b)=>{exigir(a,b,'componer');return {v:Math.hypot(a.v,b.v),d:a.d}},
  atan2:(a,b)=>{exigir(a,b,'comparar');return {v:Math.atan2(a.v,b.v),d:UNO}},
  ...Object.fromEntries([['sen','sin'],['cos','cos'],['tan','tan'],['asen','asin'],['acos','acos'],['atan','atan'],['exp','exp'],['ln','log'],['cosh','cosh'],['tanh','tanh']].map(([n,f])=>[n,a=>({v:Math[f](pura(a,n)),d:UNO})]))
}
// Constantes que se pueden usar por su nombre.
const CONSTANTES={g:{v:9.81,d:dim(1,0,-2)},pi:{v:Math.PI,d:UNO}}
// Evalúa una o varias operaciones separadas por «;». Admite nombres: «t=20[m/s]/g; 2*t».
export function calcular(texto){
  const vars=Object.create(CONSTANTES)
  let r
  for(const parte of texto.split(';')){
    const [,nombre,cuerpo]=parte.match(/^\s*([a-zA-Z]\w*)\s*=(.+)$/s)||[,null,parte]
    r=evaluar(cuerpo,vars)
    if(nombre)vars[nombre]=r
  }
  if(!Number.isFinite(r.v))throw Error('Resultado no finito: '+texto)
  return r
}
// Analizador por descenso: suma → producto → signo → potencia → número, nombre o paréntesis.
function evaluar(texto,vars){
  const fichas=texto.match(/\d+(?:\.\d+)?(?:e[+-]?\d+)?|\[[^\]]*\]|[a-zA-Z]\w*|[-+*/^(),]|\S/g)||[]
  let i=0
  const toma=x=>fichas[i]===x&&++i
  const pide=x=>{if(!toma(x))throw Error(`Falta «${x}» en ${texto}`)}
  function suma(){
    let a=producto()
    for(;;){
      const s=toma('+')?1:toma('-')?-1:0
      if(!s)return a
      const b=producto();exigir(a,b,'sumar');a={v:a.v+s*b.v,d:a.d}
    }
  }
  function producto(){
    let a=signo()
    for(;;){
      const s=toma('*')?1:toma('/')?-1:0
      if(!s)return a
      const b=signo();a={v:s>0?a.v*b.v:a.v/b.v,d:a.d.map((x,k)=>x+s*b.d[k])}
    }
  }
  function signo(){if(toma('-')){const a=signo();return {v:-a.v,d:a.d}}return potencia()}
  function potencia(){
    const a=atomo()
    if(!toma('^'))return a
    const e=pura(signo(),'El exponente')
    return {v:a.v**e,d:a.d.map(x=>x*e)}
  }
  function atomo(){
    const x=fichas[i++]
    if(x==='('){const a=suma();pide(')');return a}
    if(/^\d/.test(x)){
      if(fichas[i]?.startsWith('[')){const u=unidad(fichas[i++].slice(1,-1));return {v:x*u.v,d:u.d}}
      return {v:Number(x),d:UNO}
    }
    if(Object.hasOwn(FUNCIONES,x)&&toma('(')){
      const args=[suma()]
      while(toma(','))args.push(suma())
      pide(')')
      return FUNCIONES[x](...args)
    }
    if(x&&x in vars)return vars[x]
    throw Error(`No entiendo «${x}» en ${texto}`)
  }
  const r=suma()
  if(i<fichas.length)throw Error(`Sobra «${fichas[i]}» en ${texto}`)
  return r
}
// Comprueba que una cuenta da el valor r en la unidad u, con un error relativo máximo.
export function contrastar(cuenta,r,u,error=.005){
  const c=calcular(cuenta),q=unidad(u||'')
  if(!igual(c.d,q.d))throw Error(`${cuenta} tiene dimensiones ${nombreDim(c.d)} y la respuesta está en ${u||'nada'}`)
  const v=c.v/q.v
  if(Math.abs(v-r)>Math.max(Math.abs(v)*error,1e-9))throw Error(`${cuenta} = ${v} ${u||''}, pero la ficha dice ${r}`)
  return v
}
