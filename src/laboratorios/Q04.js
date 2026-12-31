// Laboratorios de estados de agregación y disoluciones. Los cálculos van separados del dibujo, en modelo,
// para que check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q04.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Isotermas de Van der Waals ----------
const isotermas={
  // En variables reducidas (divididas entre las críticas), la ecuación es la misma para todos los gases.
  p:(v,t)=>8*t/(3*v-1)-3/(v*v),
  // Energía de Helmholtz reducida, salvo una función de la temperatura. Sirve para igualar áreas.
  a:(v,t)=>-8*t/3*Math.log(3*v-1)-3/v,
  raiz(f,a,b){let fa=f(a);for(let k=0;k<80;k++){const m=(a+b)/2,fm=f(m);if(fa*fm<=0)b=m;else{a=m;fa=fm}}return (a+b)/2},
  // Equilibrio entre líquido y vapor: la recta horizontal que deja áreas iguales (Maxwell).
  equilibrio(t){
    if(t>=1)return null
    const dp=v=>-24*t/(3*v-1)**2+6/v**3
    const v1=this.raiz(dp,.34,1),v2=this.raiz(dp,1,60) // mínimo y máximo de la onda
    const p=q=>x=>this.p(x,t)-q
    const lados=q=>[this.raiz(p(q),.3334,v1),this.raiz(p(q),v2,4000)]
    const area=q=>{const [l,g]=lados(q);return -(this.a(g,t)-this.a(l,t))-q*(g-l)}
    const q=this.raiz(area,Math.max(1e-4,this.p(v1,t)+1e-9),this.p(v2,t)-1e-9),[l,g]=lados(q)
    return {p:q,l,g}
  }
}
laboratorio('isotermas',{
  titulo:'Comprimir un gas real',
  texto:'Isotermas de Van der Waals en unidades del punto crítico: 1 es el valor crítico de cada magnitud. La raya horizontal es la presión a la que conviven líquido y vapor.',
  fichas:['Q04.03','Q04.06'],
  probar:['Baja la temperatura desde 1,10. ¿Cuándo aparece el tramo horizontal?','A temperatura 0,85, compara los volúmenes del líquido y del vapor. ¿Cuál cambia más al acercarse a 1?','¿Qué indica la parte de la onda donde la presión sube al aumentar el volumen?'],
  modelo:isotermas,
  montar(host){
    simple(host,{t:['Temperatura, T/Tc',.8,1.3,.01,.9,'']},({t})=>{
      const e=isotermas.equilibrio(t),series=[{f:v=>isotermas.p(v,t),nombre:'T/Tc = '+cifra(t)},{f:v=>isotermas.p(v,1),nombre:'isoterma crítica',raya:true}]
      if(e)series.push({puntos:[[e.l,e.p],[Math.min(e.g,5),e.p]],nombre:'líquido y vapor'})
      return grafica({x:[.4,5],y:[0,2],ejeX:'volumen, V/Vc',ejeY:'presión, p/pc',titulo:'Isotermas de Van der Waals',series,marcas:[{x:1,y:1,texto:'punto crítico'}]})+
        datos(e?[['Presión de vapor',cifra(e.p)+' pc'],['Volumen del líquido',cifra(e.l)+' Vc'],['Volumen del vapor',cifra(e.g)+' Vc'],['En CO₂ sería',cifra(t*304.13-273.15)+' °C y '+cifra(e.p*73.8)+' bar']]:[['Estado','una sola fase'],['Para Z = 1, presión ideal en Vc',cifra(8*t/3)+' pc'],['Presión real en Vc',cifra(isotermas.p(1,t))+' pc'],['En CO₂ sería',cifra(t*304.13-273.15)+' °C']])
    })
  }
})

// ---------- Difracción de un cristal cúbico ----------
const difraccion={
  tipos:['simple','centrada en el cuerpo','centrada en las caras'],
  atomos:[1,2,4],
  permitida:(tipo,h,k,l)=>tipo===0||(tipo===1?(h+k+l)%2===0:h%2===k%2&&k%2===l%2),
  // Picos hasta 2θ = 140°. Las familias con la misma suma h²+k²+l² coinciden y se juntan.
  picos(tipo,a,lam=154.06){
    const m=new Map()
    for(let h=1;h<9;h++)for(let k=0;k<=h;k++)for(let l=0;l<=k;l++){
      const s=h*h+k*k+l*l,sen=lam*Math.sqrt(s)/(2*a)
      if(sen<Math.sin(70*Math.PI/180)&&this.permitida(tipo,h,k,l)&&!m.has(s))m.set(s,{s,hkl:`${h}${k}${l}`,dos:2*Math.asin(sen)*180/Math.PI,d:a/Math.sqrt(s)})
    }
    return [...m.values()].sort((x,y)=>x.s-y.s)
  }
}
laboratorio('difraccion',{
  titulo:'La huella de un cristal',
  texto:'Posición de los picos de difracción de un polvo cristalino cúbico con rayos X de cobre (154,06 pm). Todos los picos se dibujan con la misma altura: el laboratorio no calcula intensidades.',
  fichas:['Q04.05'],
  probar:['Cambia el tipo de celda sin tocar el lado. ¿Qué picos desaparecen?','Aumenta el lado de la celda. ¿Hacia dónde se mueven los picos?','El cobre tiene picos a 43,3°, 50,4° y 74,1°. Búscalo con el lado de 361 pm.'],
  modelo:difraccion,
  montar(host){
    simple(host,{t:['Celda: 1 simple, 2 cuerpo, 3 caras',1,3,1,3,''],a:['Lado de la celda',250,600,1,361,'pm']},v=>{
      const p=difraccion.picos(v.t-1,v.a)
      return grafica({x:[10,140],y:[0,1.35],ejeX:'2θ (°)',ejeY:'señal',titulo:'Picos de difracción',series:p.map(q=>({puntos:[[q.dos,0],[q.dos,1]],color:'var(--c1)'})),marcas:p.slice(0,3).map((q,i)=>({x:q.dos,y:1,texto:q.hkl,color:'var(--c1)'}))})+
        datos([['Tipo',difraccion.tipos[v.t-1]],['Átomos por celda',difraccion.atomos[v.t-1]],['Primeros picos',p.slice(0,3).map(q=>cifra(q.dos)+'°').join(' · ')||'ninguno'],['h² + k² + l²',p.slice(0,6).map(q=>q.s).join(', ')||'—'],['Distancia entre planos '+(p[0]?.hkl||''),p[0]?cifra(p[0].d)+' pm':'—']])
    })
  }
})

// ---------- Destilación ----------
const destilacion={
  vapor:(x,alfa)=>alfa*x/(1+(alfa-1)*x),
  liquido:(y,alfa)=>y/(alfa-(alfa-1)*y),
  // Escalones con reflujo total desde el líquido de la caldera hasta la pureza pedida.
  escalones(xb,xd,alfa){const p=[[xb,xb]];let x=xb,n=0;while(x<xd&&n<200){const y=this.vapor(x,alfa);p.push([x,y],[y,y]);x=y;n++}return {p,n,x}},
  fenske:(xb,xd,alfa)=>Math.log(xd/(1-xd)*(1-xb)/xb)/Math.log(alfa)
}
laboratorio('destilacion',{
  titulo:'Contar platos',
  texto:'Mezcla ideal de dos líquidos con reflujo total. La curva da la composición del vapor en equilibrio con cada líquido. Cada escalón es una vaporización seguida de una condensación.',
  fichas:['Q04.10'],
  probar:['Con una volatilidad relativa de 2,5, ¿cuántos escalones hacen falta para pasar del 10 al 99 %?','Acerca la volatilidad a 1,1. ¿Qué le pasa a la curva y a los escalones?','¿Cuesta más subir del 50 al 90 % o del 90 al 99 %?'],
  modelo:destilacion,
  montar(host){
    simple(host,{alfa:['Volatilidad relativa, α',1.1,10,.1,2.5,''],xb:['Volátil en la caldera',1,60,1,10,'%'],xd:['Pureza pedida arriba',70,99.5,.5,95,'%']},v=>{
      const b=v.xb/100,d=v.xd/100,e=destilacion.escalones(b,d,v.alfa)
      return grafica({x:[0,1],y:[0,1],ejeX:'fracción del volátil en el líquido, x',ejeY:'en el vapor, y',titulo:'Diagrama de McCabe y Thiele con reflujo total',series:[{f:x=>destilacion.vapor(x,v.alfa),nombre:'equilibrio'},{puntos:[[0,0],[1,1]],nombre:'y = x',color:'var(--borde)'},{puntos:e.p,nombre:'escalones'}],marcas:[{x:b,y:b},{x:d,y:d}]})+
        datos([['Escalones completos',e.n],['Mínimo según Fenske',cifra(destilacion.fenske(b,d,v.alfa))],['Pureza que se alcanza',cifra(100*e.x,4)+' %'],['Vapor del primer escalón',cifra(100*destilacion.vapor(b,v.alfa))+' %']])
    })
  }
})

// ---------- Propiedades coligativas ----------
const coligativas={
  // Nombre, masa molar e iones por fórmula. Factor de Van ’t Hoff ideal.
  solutos:[['azúcar',342.30,1],['NaCl',58.44,2],['CaCl₂',110.98,3],['etilenglicol',62.07,1]],
  calcular(i,gramos,T=298.15){
    const [nombre,M,n]=this.solutos[i],b=gramos/M // gramos por kilo de agua
    return {nombre,b,particulas:n*b,congela:-1.86*n*b,hierve:100+.512*n*b,osmotica:n*b*.997*1000*8.314*T/1e5}
  }
}
laboratorio('coligativas',{
  titulo:'Sal, azúcar o anticongelante',
  texto:'Qué le hace al agua una cantidad de soluto. Se supone que la disolución es diluida y que las sales se separan del todo en iones, así que con cantidades grandes los valores son orientativos.',
  fichas:['Q04.09'],
  probar:['Con los mismos gramos, ¿qué soluto baja más la congelación? ¿Es el que tiene más iones o el que pesa menos?','¿Cuántos gramos de NaCl hacen falta para llegar a −5 °C?','El agua de mar tiene unos 35 g de sal por kilo. ¿Qué presión osmótica sale?'],
  modelo:coligativas,
  montar(host){
    simple(host,{s:['Soluto: 1 azúcar, 2 NaCl, 3 CaCl₂, 4 etilenglicol',1,4,1,2,''],g:['Cantidad',0,100,1,35,'g por kg de agua']},v=>{
      const c=coligativas.calcular(v.s-1,v.g)
      return grafica({x:[0,100],y:[-7,0],ejeX:'gramos por kilo de agua',ejeY:'congelación (°C)',titulo:'Punto de congelación según el soluto',series:coligativas.solutos.map(([nombre],k)=>({f:g=>coligativas.calcular(k,g).congela,nombre,raya:k!==v.s-1})),marcas:[{x:v.g,y:c.congela}]})+
        datos([['Partículas',cifra(c.particulas)+' mol/kg'],['Congela a',cifra(c.congela)+' °C'],['Hierve a',cifra(c.hierve,5)+' °C'],['Presión osmótica a 25 °C',cifra(c.osmotica)+' bar']])
    })
  }
})
