// Laboratorios de genética y genómica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B04.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// Azar repetible (mulberry32): la misma semilla da siempre la misma muestra.
const azar=semilla=>()=>{semilla=semilla+0x6D2B79F5|0;let t=Math.imul(semilla^semilla>>>15,1|semilla);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}

// ---------- Cruces de Mendel ----------
const mendel={
  // Probabilidad de fenotipo dominante según los genotipos de los padres (número de alelos dominantes: 0, 1 o 2).
  dominante:(a,b)=>1-(1-a/2)*(1-b/2),
  esperadas(a1,b1,a2,b2,n){const p=this.dominante(a1,b1),q=this.dominante(a2,b2);return [p*q,p*(1-q),(1-p)*q,(1-p)*(1-q)].map(x=>x*n)},
  // Sortea cada descendiente con la regla de las probabilidades.
  sortea(a1,b1,a2,b2,n,semilla){
    const r=azar(semilla),p=this.dominante(a1,b1),q=this.dominante(a2,b2),c=[0,0,0,0]
    for(let i=0;i<n;i++)c[(r()<p?0:2)+(r()<q?0:1)]++
    return c
  },
  // Solo suma las clases posibles. Grados de libertad: clases posibles menos una.
  ji(o,e){let s=0,k=-1;e.forEach((x,i)=>{if(x>0){s+=(o[i]-x)**2/x;k++}});return {s,gl:k}}
}
const critico=[0,3.841,5.991,7.814]
laboratorio('mendel',{
  titulo:'Un huerto de guisantes',
  texto:'Cruza dos plantas y cuenta la descendencia. Los genotipos se dan con el número de alelos dominantes de cada una: 2 es AA, 1 es Aa y 0 es aa. Los dos genes se reparten de forma independiente.',
  fichas:['B04.02','B04.03'],
  probar:['Cruza dos plantas AaBb con 160 descendientes. ¿Salen exactamente 90, 30, 30 y 10?','Cambia la muestra varias veces. ¿Cada cuánto pasa la ji cuadrado del valor crítico?','Haz un cruce de prueba con una planta aabb. ¿Qué proporción sale?'],
  modelo:mendel,
  montar(host){
    simple(host,{a1:['Alelos A de la planta 1',0,2,1,1,''],b1:['Alelos A de la planta 2',0,2,1,1,''],a2:['Alelos B de la planta 1',0,2,1,1,''],b2:['Alelos B de la planta 2',0,2,1,1,''],n:['Descendientes',16,1600,16,160,''],m:['Muestra número',1,50,1,1,'']},v=>{
      const e=mendel.esperadas(v.a1,v.b1,v.a2,v.b2,v.n),o=mendel.sortea(v.a1,v.b1,v.a2,v.b2,v.n,v.m*7919),{s,gl}=mendel.ji(o,e),max=Math.max(...e,...o)*1.15
      const barra=(i,y,c)=>`<rect x="${70+i*125+(c==='var(--c1)'?0:42)}" y="${200-170*y/max}" width="38" height="${170*y/max}" fill="${c}"></rect>`
      return `<svg viewBox="0 0 560 250" role="img" aria-label="Descendientes contados y esperados en cada clase"><line x1="50" y1="200" x2="540" y2="200" stroke="var(--tinta)"></line>${['A_ B_','A_ bb','aa B_','aa bb'].map((t,i)=>barra(i,o[i],'var(--c1)')+barra(i,e[i],'var(--c4)')+`<text x="${110+i*125}" y="222" text-anchor="middle" fill="var(--tinta)" font-size="14">${t}</text><text x="${89+i*125}" y="${194-170*o[i]/max}" text-anchor="middle" fill="var(--tinta)" font-size="12">${o[i]}</text>`).join('')}<text x="295" y="244" text-anchor="middle" fill="var(--tinta)" font-size="12">izquierda, contados; derecha, esperados</text></svg>`+
        datos([['Esperados',e.map(x=>cifra(x)).join(' : ')],['Ji cuadrado',gl?cifra(s):'no procede'],['Valor crítico (5 %)',gl?cifra(critico[gl]):'—'],['Encaja',!gl?'solo hay una clase':s<critico[gl]?'sí':'no']])
    })
  }
})

// ---------- Distancia entre genes ----------
const mapa={
  haldane:d=>.5*(1-Math.exp(-2*d)), // d en morgan
  inversa:r=>-.5*Math.log(1-2*r),
  // Simula n meiosis: el número de cruces de una cromátida entre los genes sigue Poisson de media d.
  // Un número impar de cruces da un gameto recombinante.
  simula(d,n,semilla){
    const r=azar(semilla);let rec=0,dobles=0
    for(let i=0;i<n;i++){let k=0,p=r();const L=Math.exp(-d);while(p>L){k++;p*=r()}if(k%2)rec++;if(k>1)dobles++}
    return {rec,dobles}
  }
}
laboratorio('mapa-genetico',{
  titulo:'Medir la distancia entre dos genes',
  texto:'Coloca dos genes a la distancia real que quieras y cuenta los descendientes recombinantes de un cruce de prueba. Se supone que los cruces no se afectan entre sí.',
  fichas:['B04.05'],
  probar:['Pon 5 centimorgan. ¿Se parece el porcentaje a la distancia?','Aleja los genes a 100. ¿Por qué ves menos del 50 %?','Repite con 100 descendientes y con 2000. ¿Cuánto baila la estimación?'],
  modelo:mapa,
  montar(host){
    simple(host,{d:['Distancia real',1,200,1,20,'cM'],n:['Descendientes',100,2000,100,500,''],m:['Muestra número',1,50,1,1,'']},v=>{
      const {rec,dobles}=mapa.simula(v.d/100,v.n,v.m*104729+v.n),f=rec/v.n
      return grafica({x:[0,200],y:[0,60],ejeX:'distancia real (cM)',ejeY:'recombinantes (%)',titulo:'Porcentaje de recombinantes según la distancia',series:[{f:x=>100*mapa.haldane(x/100),nombre:'esperado'},{f:x=>x<=60?x:NaN,nombre:'1 % por cM',raya:true}],marcas:[{x:v.d,y:100*f,texto:'medido',color:'var(--c2)'}]})+
        datos([['Recombinantes',`${rec} de ${v.n}`],['Distancia sin corregir',cifra(100*f)+' cM'],['Distancia corregida',f<.5?cifra(100*mapa.inversa(f))+' cM':'parecen independientes'],['Con dos cruces o más',dobles+' gametos']])
    })
  }
})

// ---------- Selección artificial ----------
const cria={
  // Densidad y cola de la normal. La cola se integra con Simpson: basta para dibujar y para la intensidad.
  fi:z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI),
  cola(z){const n=400,h=(8-z)/n;let s=this.fi(z)+this.fi(8);for(let i=1;i<n;i++)s+=(i%2?4:2)*this.fi(z+i*h);return s*h/3},
  umbral(p){let a=-5,b=5;for(let i=0;i<60;i++){const m=(a+b)/2;this.cola(m)>p?a=m:b=m}return (a+b)/2},
  intensidad(p){return this.fi(this.umbral(p))/p},
  // Respuesta por generación en las unidades del carácter.
  respuesta(p,h2,sd){return this.intensidad(p)*h2*sd}
}
laboratorio('seleccion-artificial',{
  titulo:'Criar solo a los mejores',
  texto:'Un carácter con media 100. En cada generación se reproducen solo los que quedan a la derecha de la línea. Se supone que la variación genética no se agota, algo que solo vale durante unas cuantas generaciones.',
  fichas:['B04.07','B05.02'],
  probar:['Pon la heredabilidad a cero. ¿Sirve de algo elegir a los mejores?','Compara elegir el 50 % y el 5 %. ¿Se gana diez veces más?','¿Cuántas generaciones hacen falta para subir una desviación típica?'],
  modelo:cria,
  montar(host){
    simple(host,{p:['Se reproduce',1,90,1,20,'%'],h:['Heredabilidad',0,1,.05,.4,''],s:['Desviación típica',2,20,1,10,''],g:['Generaciones',1,10,1,1,'']},v=>{
      const p=v.p/100,z=cria.umbral(p),R=cria.respuesta(p,v.h,v.s),m=100+R*v.g,campana=c=>x=>cria.fi((x-c)/v.s)/v.s,alto=cria.fi(0)/v.s*1.15,u=100+z*v.s
      return grafica({x:[100-4*v.s,Math.max(100+4*v.s,m+3*v.s)],y:[0,alto],ejeX:'valor del carácter',ejeY:'densidad',titulo:'Población inicial y población seleccionada',series:[{f:campana(100),nombre:'al empezar'},{f:campana(m),nombre:'tras la selección',raya:true}],marcas:[{x:u,y:campana(100)(u),texto:'corte',color:'var(--c2)'}]})+
        datos([['Ventaja de los padres (S)',cifra(cria.intensidad(p)*v.s)],['Respuesta por generación (R)',cifra(R)],['Media final',cifra(m)]])
    })
  }
})

// ---------- Leer un genoma a trozos ----------
const cobertura={
  sinLeer:C=>Math.exp(-C),
  // Coloca n lecturas de longitud L al azar en un genoma circular de G letras y cuenta cuántas cubren cada una.
  simula(G,L,n,semilla){
    const r=azar(semilla),c=new Array(G).fill(0)
    for(let i=0;i<n;i++){const s=Math.floor(r()*G);for(let j=0;j<L;j++)c[(s+j)%G]++}
    let huecos=0;for(let i=0;i<G;i++)if(!c[i]&&c[(i+G-1)%G])huecos++
    return {c,huecos,cubierto:c.filter(x=>x>0).length/G}
  }
}
laboratorio('cobertura',{
  titulo:'Un genoma a pedacitos',
  texto:'Un genoma circular de 2000 letras se lee con trozos al azar. La silueta muestra cuántas veces se ha leído cada letra. Los tramos a cero son huecos.',
  fichas:['B04.09'],
  probar:['Consigue una cobertura media de 1. ¿Cuánto queda sin leer?','¿Qué cobertura hace falta para que no quede ningún hueco?','Con la misma cobertura, usa lecturas largas. ¿Hay más o menos huecos?'],
  modelo:cobertura,
  montar(host){
    const G=2000
    simple(host,{n:['Lecturas',5,400,5,60,''],L:['Longitud',20,400,10,100,'letras'],m:['Muestra número',1,50,1,1,'']},v=>{
      const C=v.n*v.L/G,{c,huecos,cubierto}=cobertura.simula(G,v.L,v.n,v.m*15485863),max=Math.max(4,...c),X=i=>40+490*i/G,Y=k=>190-160*k/max
      let d=`M${X(0)} ${Y(0)}`;for(let i=0;i<G;i+=4)d+=`L${X(i).toFixed(1)} ${Y(c[i]).toFixed(1)}`
      return `<svg viewBox="0 0 560 230" role="img" aria-label="Número de lecturas a lo largo del genoma"><path d="${d}L${X(G)} ${Y(0)}z" fill="var(--c1)"></path><line x1="40" y1="190" x2="530" y2="190" stroke="var(--tinta)"></line><line x1="40" y1="${Y(C)}" x2="530" y2="${Y(C)}" stroke="var(--c2)" stroke-dasharray="6 5"></line><text x="34" y="${Y(max)+5}" text-anchor="end" fill="var(--tinta)" font-size="12">${max}</text><text x="34" y="194" text-anchor="end" fill="var(--tinta)" font-size="12">0</text><text x="285" y="218" text-anchor="middle" fill="var(--tinta)" font-size="13">posición en el genoma; la línea de rayas es la media</text></svg>`+
        datos([['Cobertura media',cifra(C)],['Leído en esta muestra',cifra(100*cubierto)+' %'],['Esperado',cifra(100*(1-cobertura.sinLeer(C)))+' %'],['Huecos',huecos]])
    })
  }
})
