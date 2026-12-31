// Laboratorios de estructura atómica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q01.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}
// Subíndice de los rótulos SVG y cifras de los superíndices, que en texto normal se escriben con caracteres propios.
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).replace(/\d/g,d=>SUP[d])

// ---------- Líneas de un átomo con un electrón ----------
const RINF=1.0973731568e7 // constante de Rydberg, en 1/m
const saltos={
  // Longitud de onda en nanómetros del salto entre n2 y n1, en el vacío. M es la masa del núcleo en masas del electrón.
  linea({Z,n1,n2,M=Infinity}){return 1e9*(1+1/M)/(RINF*Z*Z*(1/n1**2-1/n2**2))},
  limite({Z,n1}){return 1e9*n1**2/(RINF*Z*Z)},
  zona:l=>l<380?'ultravioleta':l<=750?'visible':'infrarrojo',
  // Color aproximado de una longitud de onda visible, para pintar la raya.
  color(l){
    const [,r,g,b]=[[440,.45,0,.8],[490,0,.35,1],[510,0,.75,.6],[580,.35,.7,0],[600,.9,.65,0],[645,1,.35,0],[751,.85,0,0]].find(([max])=>l<max)||[0,.5,.5,.5]
    return `rgb(${[r,g,b].map(x=>Math.round(255*x)).join(',')})`
  }
}
laboratorio('espectro-hidrogeno',{
  titulo:'El código de barras del hidrógeno',
  texto:'Elige el nivel al que llega el electrón y la carga del núcleo. Se dibujan las diez primeras líneas de la serie. Solo sirve para átomos con un electrón: H, He⁺, Li²⁺ y Be³⁺.',
  fichas:['Q01.03'],
  probar:['¿Qué serie del hidrógeno se ve a simple vista? ¿Cuántas de sus líneas caen en el visible?','Pasa a He⁺ y llega al nivel 4. Compara sus líneas con las del hidrógeno que llegan al nivel 2.','¿Hacia qué valor se amontonan las líneas de cada serie? ¿Qué energía representa?'],
  modelo:saltos,
  montar(host){
    simple(host,{n1:['Nivel de llegada',1,5,1,2,''],Z:['Carga del núcleo, Z',1,4,1,1,''],k:['Nivel de salida: tantos por encima',1,10,1,1,'']},v=>{
      const n2=v.n1+v.k,l=saltos.linea({...v,n2}),fin=saltos.limite(v),ini=saltos.linea({...v,n2:v.n1+1})
      const px=x=>40+(x-fin)/(ini-fin)*480
      const piezas=[['linea',30,130,530,130,{color:'var(--borde)'}]]
      for(let k=10;k>=1;k--){
        const x=saltos.linea({...v,n2:v.n1+k}),visible=saltos.zona(x)==='visible'
        piezas.push(['linea',px(x),k===v.k?25:50,px(x),130,{color:visible?saltos.color(x):'var(--borde)',grosor:k===v.k?5:2.5}])
      }
      piezas.push(['linea',px(fin),50,px(fin),130,{color:'var(--tinta)',raya:true}],['texto',34,152,`límite, ${cifra(fin,4)} nm`,{ancla:'start'}],['texto',526,152,`${cifra(ini,4)} nm`,{ancla:'end'}])
      return esquema({alto:170,titulo:`Líneas de la serie que termina en el nivel ${v.n1}`,piezas})+
        `<p class="leyenda"><span>Las rayas de color son visibles. Las demás, en gris, no se ven. La más alta es la elegida.</span></p>`+
        datos([['Salto',`${n2} → ${v.n1}`],['Longitud de onda',cifra(l,4)+' nm'],['Energía del fotón',cifra(1239.842/l,4)+' eV'],['Zona',saltos.zona(l)],['Energía para ionizar desde ese nivel',cifra(1239.842/fin,4)+' eV']])
    })
  }
})

// ---------- Patrón isotópico ----------
const patron={
  CL:[[34.96885,.7576],[36.96590,.2424]],BR:[[78.91834,.5069],[80.91629,.4931]],
  // Probabilidad de cada número k de isótopos pesados entre todos los átomos: se va añadiendo un átomo cada vez.
  calcular(cl,br){
    let p=[1]
    const sumar=q=>{const n=Array(p.length+1).fill(0);p.forEach((x,i)=>{n[i]+=x*(1-q);n[i+1]+=x*q});p=n}
    for(let i=0;i<cl;i++)sumar(this.CL[1][1])
    for(let i=0;i<br;i++)sumar(this.BR[1][1])
    return p
  },
  media:iso=>iso.reduce((s,[m,f])=>s+m*f,0)
}
laboratorio('isotopos',{
  titulo:'Reconocer el cloro y el bromo por sus picos',
  texto:'Una molécula con átomos de cloro y de bromo da un grupo de picos separados dos unidades de masa. El más ligero, M, tiene solo isótopos ligeros. Se deja fuera el carbono 13, que añade picos pequeños en M+1.',
  fichas:['Q01.02'],
  probar:['Con un solo halógeno, distingue el cloro del bromo por la altura de los dos picos.','¿Cuántos picos hay con tres cloros? Busca la regla.','Un compuesto da tres picos con alturas 1 : 2 : 1. ¿Qué halógenos tiene?'],
  modelo:patron,
  montar(host){
    simple(host,{cl:['Átomos de cloro',0,5,1,2,''],br:['Átomos de bromo',0,4,1,0,'']},v=>{
      const p=patron.calcular(v.cl,v.br),max=Math.max(...p)
      return grafica({x:[-1,20],y:[0,110],ejeX:'unidades de masa por encima de M',ejeY:'altura (el mayor = 100)',titulo:'Patrón isotópico',series:p.map((x,i)=>({puntos:[[2*i,0],[2*i,100*x/max]],color:'var(--c1)'})),marcas:p.map((x,i)=>({x:2*i,y:100*x/max,color:'var(--c1)',texto:100*x/max>=1?String(Math.round(100*x/max)):''}))})+
        datos([['Número de picos',p.length],['Moléculas sin isótopos pesados',cifra(100*p[0])+' %'],['Pico más alto',max===p[0]?'M':'M+'+2*p.indexOf(max)]])
    })
  }
})

// ---------- Configuración y carga efectiva ----------
// Orden de llenado hasta Z = 54, con n, l y capacidad.
const LLENAR=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1]]
// Configuraciones que se salen de la regla: electrones reales en ns y en (n−1)d.
const RAROS={24:[1,5],29:[1,10],41:[1,4],42:[1,5],44:[1,7],45:[1,8],46:[0,10],47:[1,10]}
const SIMBOLOS='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ')
const pantalla={
  configuracion(Z){
    let quedan=Z;const c=[]
    for(const [n,l] of LLENAR){if(!quedan)break;const e=Math.min(quedan,4*l+2);c.push({n,l,e});quedan-=e}
    if(RAROS[Z]){
      const s=c.findLast(o=>o.l===0),d=c.findLast(o=>o.l===2)
      ;[s.e,d.e]=RAROS[Z]
    }
    return c.filter(o=>o.e).sort((a,b)=>a.n-b.n||a.l-b.l)
  },
  // Según Hund: hasta la mitad, todos desapareados. A partir de ahí, uno menos por cada electrón.
  desapareados(Z){return this.configuracion(Z).reduce((s,{l,e})=>s+Math.min(e,4*l+2-e),0)},
  // Constante de pantalla con las reglas de Slater para un electrón del subnivel (n,l).
  sigma(Z,n,l){
    let s=0
    for(const o of this.configuracion(Z)){
      const e=o.e-(o.n===n&&o.l===l?1:0),mismo=o.n===n&&(l<2?o.l<2:o.l===l)
      if(mismo)s+=e*(n===1?.3:.35)
      else if(l<2){if(o.n===n-1)s+=.85*e;else if(o.n<n-1)s+=e}
      else if(o.n<n||o.n===n&&o.l<l)s+=e
    }
    return s
  }
}
const letra='spd'
laboratorio('slater',{
  titulo:'Carga efectiva elemento a elemento',
  texto:'Configuración electrónica y carga nuclear efectiva de cada subnivel, con las reglas de Slater, del hidrógeno al xenón. La curva es la del electrón más externo, el de mayor $n$.',
  fichas:['Q01.05','Q01.06'],
  probar:['Recorre el segundo periodo, de Z = 3 a 10. ¿Cuánto sube la carga efectiva en cada paso?','¿Qué ocurre al pasar del neón al sodio, o del argón al potasio?','De Z = 21 a 30, ¿por qué crece tan despacio la carga efectiva del 4s?'],
  modelo:pantalla,
  montar(host){
    const externo=Z=>{const c=pantalla.configuracion(Z),n=Math.max(...c.map(o=>o.n)),o=c.filter(x=>x.n===n).at(-1);return [o.n,o.l]}
    const curva=Array.from({length:54},(_,i)=>[i+1,i+1-pantalla.sigma(i+1,...externo(i+1))])
    simple(host,{Z:['Número atómico, Z',1,54,1,11,'']},({Z})=>{
      const c=pantalla.configuracion(Z)
      return grafica({x:[0,55],y:[0,10],ejeX:'Z',ejeY:'carga efectiva del electrón externo',titulo:'Carga nuclear efectiva del electrón más externo según Slater',series:[{puntos:curva}],marcas:[{x:Z,y:curva[Z-1][1],texto:SIMBOLOS[Z-1],color:'var(--c2)'}]})+
        `<p><strong>${SIMBOLOS[Z-1]}</strong>: ${c.map(o=>o.n+letra[o.l]+sup(o.e)).join(' ')}</p>`+
        datos([['Electrones desapareados',pantalla.desapareados(Z)],...c.map(o=>['Z* de un '+o.n+letra[o.l],cifra(Z-pantalla.sigma(Z,o.n,o.l),4)])])
    })
  }
})

// ---------- Distribución radial ----------
const factorial=n=>n<2?1:n*factorial(n-1)
const radial={
  // Función radial del átomo con un electrón, con r en radios de Bohr. Usa polinomios asociados de Laguerre.
  R(n,l,Z,r){
    const x=2*Z*r/n,k=n-l-1,a=2*l+1;let L=0
    for(let i=0;i<=k;i++)L+=(-1)**i*factorial(k+a)/(factorial(k-i)*factorial(a+i)*factorial(i))*x**i
    return Math.sqrt((2*Z/n)**3*factorial(k)/(2*n*factorial(n+l)))*Math.exp(-x/2)*x**l*L
  },
  P(n,l,Z,r){return r*r*this.R(n,l,Z,r)**2},
  media:(n,l,Z)=>(3*n*n-l*(l+1))/(2*Z),
  // Integral de P entre 0 y R por la regla de Simpson.
  dentro(n,l,Z,R,m=2000){const h=R/m;let s=0;for(let i=0;i<=m;i++)s+=(i%m?i%2?4:2:1)*this.P(n,l,Z,i*h);return s*h/3}
}
laboratorio('radial',{
  titulo:'¿A qué distancia está el electrón?',
  texto:'Distribución radial exacta de un átomo con un solo electrón. La zona sombreada es la probabilidad de encontrarlo a menos de la distancia elegida.',
  fichas:['Q01.04'],
  probar:['Cuenta los puntos donde la curva del 3s, el 3p y el 3d toca el eje. ¿Coinciden con $n-l-1$?','Compara el 2s y el 2p a menos de un radio de Bohr del núcleo. ¿Cuál penetra más?','Duplica Z. ¿Qué le pasa a la distancia media?'],
  modelo:radial,
  montar(host){
    simple(host,{n:['n',1,4,1,2,''],l:['l (como mucho, n − 1)',0,3,1,0,''],Z:['Carga del núcleo, Z',1,3,1,1,''],R:['Distancia',.5,40,.5,2,'a₀']},v=>{
      const l=Math.min(v.l,v.n-1),X=Math.max(6,2.6*v.n*v.n+4)/v.Z**.5,f=x=>radial.P(v.n,l,v.Z,x)
      let alto=0;for(let i=1;i<400;i++)alto=Math.max(alto,f(X*i/400))
      const nombre=v.n+'spdf'[l]
      return grafica({x:[0,X],y:[0,alto*1.1],ejeX:'r / a_{0}',ejeY:'P(r)',titulo:'Distribución radial del orbital '+nombre,series:[{f:x=>x<=v.R?f(x):NaN,relleno:true,color:'var(--c2)',nombre:'a menos de la distancia elegida'},{f,nombre,color:'var(--c1)'}]})+
        datos([['Orbital',nombre+(l<v.l?' (l no puede ser mayor)':'')],['Probabilidad hasta ahí',cifra(100*radial.dentro(v.n,l,v.Z,v.R))+' %'],['Distancia media',cifra(radial.media(v.n,l,v.Z))+' a₀, '+cifra(52.918*radial.media(v.n,l,v.Z))+' pm'],['Nodos radiales',v.n-l-1],['Energía',cifra(-13.606*v.Z**2/v.n**2)+' eV']])
    })
  }
})
