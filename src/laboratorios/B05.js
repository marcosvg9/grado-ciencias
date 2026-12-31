// Laboratorios de evolución. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B05.mjs).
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

// ---------- Selección de un alelo ----------
const seleccion={
  // Una generación en una población muy grande. p: frecuencia de A. w: eficacias de AA, Aa y aa. u: mutación de A a a.
  paso(p,[AA,Aa,aa],u=0){const q=1-p,m=p*p*AA+2*p*q*Aa+q*q*aa;return m?(p*p*AA+p*q*Aa)/m*(1-u):p},
  serie(p,w,n,u=0){const s=[p];for(let i=0;i<n;i++)s.push(p=this.paso(p,w,u));return s}
}
laboratorio('seleccion',{
  titulo:'El camino de un alelo',
  texto:'Frecuencia de un alelo A en una población enorme, donde el azar no pesa. Elige cuánto deja cada genotipo, con 1 como referencia.',
  fichas:['B05.02','B05.04'],
  probar:['Da ventaja a AA y Aa, y luego solo a AA. ¿Cuál sube antes desde el 1 %?','Haz que gane el heterocigoto. ¿Dónde se detiene?','Haz que pierda el heterocigoto y mueve la frecuencia inicial. ¿De qué depende el final?'],
  modelo:seleccion,
  montar(host){
    simple(host,{p:['Frecuencia inicial de A',.01,.99,.01,.01,''],a:['Eficacia de AA',0,1.5,.01,1,''],b:['Eficacia de Aa',0,1.5,.01,1,''],c:['Eficacia de aa',0,1.5,.01,.8,''],n:['Generaciones',20,1000,20,100,'']},v=>{
      const s=seleccion.serie(v.p,[v.a,v.b,v.c],v.n),fin=s.at(-1),medio=s.findIndex(x=>x>=.5)
      return grafica({x:[0,v.n],y:[0,1],ejeX:'generaciones',ejeY:'frecuencia de A',titulo:'Frecuencia del alelo A a lo largo de las generaciones',series:[{f:t=>s[Math.min(v.n,Math.round(t))]}]})+
        datos([['Frecuencia final',cifra(fin)],['Llega al 50 %',v.p>=.5?'empieza por encima':medio<0?'no llega':medio+' generaciones'],['Heterocigotos al final',cifra(200*fin*(1-fin))+' %']])
    })
  }
})

// ---------- Deriva ----------
const deriva={
  // Modelo de Wright y Fisher: los 2N alelos de cada generación se sacan al azar de la anterior.
  linea(N,p,n,semilla){
    const r=azar(semilla),s=[p]
    for(let i=0;i<n;i++){let k=0;for(let j=0;j<2*N;j++)if(r()<p)k++;p=k/(2*N);s.push(p)}
    return s
  },
  variedad:(N,t)=>(1-1/(2*N))**t
}
laboratorio('deriva',{
  titulo:'Diez islas y mucha suerte',
  texto:'Diez poblaciones iguales, sin selección ni mutación. Cada línea es la frecuencia de un mismo alelo en una de ellas. Lo que ves es solo azar.',
  fichas:['B05.03','B04.08'],
  probar:['Con 10 individuos, ¿cuántas islas pierden o fijan el alelo en 100 generaciones?','Pasa a 200 individuos. ¿Qué cambia?','Empieza con el alelo al 10 %. ¿En cuántas islas acaba ganando?'],
  modelo:deriva,
  montar(host){
    simple(host,{N:['Individuos por isla',5,200,5,20,''],p:['Frecuencia inicial',.05,.95,.05,.5,''],n:['Generaciones',20,200,10,100,''],m:['Muestra número',1,50,1,1,'']},v=>{
      const L=Array.from({length:10},(_,i)=>deriva.linea(v.N,v.p,v.n,v.m*1000+i)),fin=L.map(s=>s.at(-1)),X=t=>50+480*t/v.n,Y=p=>200-175*p
      return `<svg viewBox="0 0 560 240" role="img" aria-label="Frecuencia del alelo en diez poblaciones"><line x1="50" y1="200" x2="530" y2="200" stroke="var(--tinta)"></line><line x1="50" y1="25" x2="530" y2="25" stroke="var(--borde)"></line>${L.map((s,i)=>`<polyline points="${s.map((p,t)=>X(t).toFixed(1)+','+Y(p).toFixed(1)).join(' ')}" fill="none" stroke="var(--c${i%4+1})" stroke-width="1.8"></polyline>`).join('')}<text x="42" y="30" text-anchor="end" fill="var(--tinta)" font-size="12">1</text><text x="42" y="204" text-anchor="end" fill="var(--tinta)" font-size="12">0</text><text x="290" y="226" text-anchor="middle" fill="var(--tinta)" font-size="13">generaciones (hasta ${v.n})</text></svg>`+
        datos([['Islas que lo han fijado',fin.filter(p=>p===1).length],['Islas que lo han perdido',fin.filter(p=>p===0).length],['Media de las diez',cifra(fin.reduce((a,b)=>a+b)/10)],['Variedad que queda, en teoría',cifra(100*deriva.variedad(v.N,v.n))+' %']])
    })
  }
})

// ---------- Saturación del reloj ----------
const saturacion={
  observada:d=>.75*(1-Math.exp(-4*d/3)),
  corregida:p=>-.75*Math.log(1-4*p/3),
  // Cambia letras al azar en una secuencia de n posiciones, d cambios por letra de media.
  simula(d,n,semilla){
    const r=azar(semilla),a=new Uint8Array(n)
    for(let i=0;i<Math.round(d*n);i++){const k=Math.floor(r()*n);a[k]=(a[k]+1+Math.floor(r()*3))%4}
    return a.reduce((s,x)=>s+(x>0),0)/n
  }
}
laboratorio('saturacion',{
  titulo:'El reloj que se atasca',
  texto:'Dos secuencias se separan y acumulan cambios al azar. El punto es lo que se vería al compararlas, y la recta, lo que se vería si ninguna letra cambiara dos veces.',
  fichas:['B05.08','B05.07'],
  probar:['¿Hasta qué diferencia puedes fiarte de contar letras sin corregir?','Pon un gen de 100 letras y otro de 5000. ¿Cuál da una fecha más estable al cambiar de muestra?','Con 3 cambios por letra, ¿se puede saber cuánto tiempo ha pasado?'],
  modelo:saturacion,
  montar(host){
    simple(host,{T:['Tiempo desde la separación',1,1500,1,200,'Ma'],r:['Ritmo por línea',.1,2,.1,1,'·10⁻⁹ /año'],n:['Letras comparadas',100,5000,100,1000,''],m:['Muestra número',1,50,1,1,'']},v=>{
      const d=2*v.T*v.r/1000,p=saturacion.simula(d,v.n,v.m*7+v.n),c=p<.749?saturacion.corregida(p):null,max=Math.max(1,d*1.2)
      return grafica({x:[0,max],y:[0,1],ejeX:'cambios reales por letra',ejeY:'letras distintas',titulo:'Parte de letras distintas según los cambios reales',series:[{f:saturacion.observada,nombre:'esperado'},{f:x=>x<=1?x:NaN,nombre:'sin repetir letra',raya:true}],marcas:[{x:d,y:p,texto:'medido',color:'var(--c2)'}]})+
        datos([['Diferencia medida',cifra(100*p)+' %'],['Fecha sin corregir',cifra(1000*p/(2*v.r))+' Ma'],['Fecha corregida',c===null?'imposible':cifra(1000*c/(2*v.r))+' Ma']])
    })
  }
})

// ---------- Halcones y palomas ----------
const halcones={
  // Pagos de Maynard Smith: dos halcones pelean, dos palomas reparten.
  pago:(p,V,C)=>({h:p*(V-C)/2+(1-p)*V,g:(1-p)*V/2}),
  equilibrio:(V,C)=>Math.min(1,V/C),
  // Dinámica del replicador con una eficacia de base.
  serie(p,V,C,n,base=10){const s=[p];for(let i=0;i<n;i++){const {h,g}=this.pago(p,V,C),H=base+h,G=base+g;p=p*H/(p*H+(1-p)*G);s.push(p)}return s}
}
laboratorio('halcones',{
  titulo:'Halcones y palomas',
  texto:'Unos animales pelean siempre y otros se retiran. Cada estrategia deja más descendientes según con quién se encuentre. A los pagos se suma una eficacia de base de 10.',
  fichas:['B05.04','B05.05'],
  probar:['Haz que la herida cueste más que el recurso. ¿Dónde se estabiliza la mezcla?','Cambia la proporción inicial. ¿Afecta al final?','¿Qué pasa si el recurso vale más que la herida?'],
  modelo:halcones,
  montar(host){
    simple(host,{V:['Valor del recurso',.5,10,.5,2,''],C:['Coste de la herida',.5,10,.5,8,''],p:['Halcones al empezar',1,99,1,5,'%'],n:['Generaciones',20,300,10,100,'']},v=>{
      const s=halcones.serie(v.p/100,v.V,v.C,v.n),e=halcones.equilibrio(v.V,v.C),{h,g}=halcones.pago(e,v.V,v.C)
      return grafica({x:[0,v.n],y:[0,100],ejeX:'generaciones',ejeY:'halcones (%)',titulo:'Porcentaje de halcones a lo largo de las generaciones',series:[{f:t=>100*s[Math.min(v.n,Math.round(t))],nombre:'población'},{f:()=>100*e,nombre:'equilibrio',raya:true}]})+
        datos([['Equilibrio',cifra(100*e)+' % de halcones'],['Pago medio en él',cifra(e<1?g:h)],['Pago si todos fueran palomas',cifra(v.V/2)]])
    })
  }
})
