// Laboratorios de materiales e ingeniería química. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q13.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Punto cuántico ----------
const brus={
  // Energía en eV de un cristalito de CdSe de radio R en nm: hueco del material, encierro y atracción entre cargas.
  Eg:1.74,mu:.101,eps:9.5,
  E(R){return this.Eg+.376/(this.mu*R*R)-1.79*1.44/(this.eps*R)},
  onda(R){return 1240/this.E(R)},
  // Color aproximado de una longitud de onda visible. Fuera del visible devuelve gris.
  color(l){
    const t=[[380,[90,0,140]],[440,[30,0,255]],[490,[0,200,255]],[520,[0,220,60]],[575,[240,230,0]],[610,[255,130,0]],[650,[240,20,0]],[750,[110,0,0]]]
    if(l<380||l>750)return 'rgb(130,130,130)'
    const i=Math.max(1,t.findIndex(x=>l<=x[0])),[a,p]=t[i-1],[b,q]=t[i],f=(l-a)/(b-a)
    return `rgb(${p.map((x,k)=>Math.round(x+f*(q[k]-x))).join(',')})`
  }
}
laboratorio('color-punto-cuantico',{
  titulo:'Un color para cada tamaño',
  texto:'Cambia el diámetro de un cristalito de CdSe y mira de qué color brilla. El material es siempre el mismo. La fórmula de Brus es orientativa: por debajo de 3 nm exagera la energía.',
  fichas:['Q13.04'],
  probar:['Busca el diámetro que da verde de 530 nm.','¿Qué cambia más el color, pasar de 4 a 5 nm o de 8 a 9?','Hazlo muy grande. ¿A qué energía se acerca?'],
  modelo:brus,
  montar(host){
    simple(host,{d:['Diámetro',3,12,.1,5,'nm']},v=>{
      const R=v.d/2,E=brus.E(R),l=brus.onda(R),c=brus.color(l)
      return esquema({alto:130,titulo:'Cristalito de CdSe',piezas:[['circulo',280,65,v.d*5,{color:c,relleno:c}],['texto',280,18,l<380?'ultravioleta: no se ve':l>750?'infrarrojo: no se ve':`${Math.round(l)} nm`]]})+
        grafica({x:[3,12],y:[1.5,3.5],ejeX:'diámetro (nm)',ejeY:'energía de la luz (eV)',titulo:'Energía y tamaño',alto:230,series:[{f:d=>brus.E(d/2),nombre:'punto cuántico'},{f:()=>brus.Eg,nombre:'cristal grande',raya:true}],marcas:[{x:v.d,y:E,color:'var(--c2)'}]})+
        datos([['Energía',cifra(E)+' eV'],['Longitud de onda',cifra(l)+' nm'],['Energía de encierro',cifra(.376/(brus.mu*R*R))+' eV']])
    })
  }
})

// ---------- Recirculación con purga ----------
const circuito={
  // A se convierte en B. Entran F mol/s con una fracción y de inerte; el separador saca todo el B. De lo que
  // sobra se purga una parte p y el resto vuelve. X es la conversión en una pasada.
  resuelve(F,y,X,p){
    const a=F*(1-y)/(1-(1-p)*(1-X)),i=F*y/p,salida=a*(1-X)+i,purga=p*salida
    return {A:a,I:i,purga,inerte:i/(a+i),B:a*X,global:a*X/(F*(1-y)),vuelta:(1-p)*salida}
  }
}
laboratorio('purga-inerte',{
  titulo:'Recircula sin atascarte',
  texto:'Entran 100 mol/s de A con algo de inerte. El separador saca el producto y el resto vuelve, salvo la purga. Busca un buen equilibrio entre aprovechar A y no llenar el circuito de inerte.',
  fichas:['Q13.05','Q13.08'],
  probar:['Baja la purga al mínimo. ¿Qué pasa con el inerte en el reactor?','Con purga del 100 %, no hay recirculación. ¿Qué conversión global queda?','Baja la conversión por pasada al 10 %. ¿Cuánto gas da vueltas?'],
  modelo:circuito,
  montar(host){
    simple(host,{X:['Conversión por pasada',5,95,5,25,'%'],p:['Parte que se purga',.5,100,.5,5,'%'],y:['Inerte en la entrada',0,10,.5,1,'%']},v=>{
      const r=circuito.resuelve(100,v.y/100,v.X/100,v.p/100)
      return grafica({x:[.5,100],y:[0,100],ejeX:'parte que se purga (%)',ejeY:'porcentaje',titulo:'Efecto de la purga',series:[{f:p=>100*circuito.resuelve(100,v.y/100,v.X/100,p/100).global,nombre:'conversión global'},{f:p=>100*circuito.resuelve(100,v.y/100,v.X/100,p/100).inerte,nombre:'inerte a la entrada del reactor'}],marcas:[{x:v.p,y:100*r.global,color:'var(--c1)'},{x:v.p,y:100*r.inerte,color:'var(--c2)'}]})+
        datos([['Producto',cifra(r.B)+' mol/s'],['Conversión global',cifra(100*r.global)+' %'],['Purga',cifra(r.purga)+' mol/s'],['Gas que vuelve',cifra(r.vuelta)+' mol/s']])
    })
  }
})

// ---------- Tubo o tanque ----------
const reactores={
  // Concentración a la salida respecto a la entrada, para orden uno y N tanques iguales con k·τ total.
  tanques(kt,N){return 1/(1+kt/N)**N},
  tubo(kt){return Math.exp(-kt)},
  // Lo que queda del intermedio B en A → B → C, con q = k2/k1 y kt = k1·τ.
  intermedioTubo(kt,q){return Math.abs(q-1)<1e-9?kt*Math.exp(-kt):(Math.exp(-q*kt)-Math.exp(-kt))/(1-q)},
  intermedioTanque(kt,q){return kt/((1+kt)*(1+q*kt))}
}
laboratorio('tubo-o-tanque',{
  titulo:'¿Tubo o tanque?',
  texto:'La reacción A → B es de orden uno, y B puede estropearse y dar C. Las líneas continuas son la conversión de A; las de rayas, el B que se obtiene en un tubo y en un solo tanque.',
  fichas:['Q13.06'],
  probar:['¿Cuántos tanques en fila hacen falta para parecerse al tubo?','Con k₂/k₁ = 0,1, ¿dónde hay más B, y cuánto más en el tubo?','Pon k₂/k₁ = 0. ¿Tiene sentido pararse antes?'],
  modelo:reactores,
  montar(host){
    simple(host,{kt:['k₁ · tiempo',.1,10,.1,2.3,''],N:['Tanques en fila',1,20,1,1,''],q:['k₂/k₁',0,1,.05,.1,'']},v=>{
      const X=100*(1-reactores.tubo(v.kt)),Y=100*(1-reactores.tanques(v.kt,v.N))
      return grafica({x:[0,10],y:[0,100],ejeX:'k₁ · tiempo de residencia',ejeY:'% de A inicial',titulo:'Conversión y producto intermedio',series:[{f:t=>100*(1-reactores.tubo(t)),nombre:'conversión, tubo'},{f:t=>100*(1-reactores.tanques(t,v.N)),nombre:'conversión, tanques'},{f:t=>100*reactores.intermedioTubo(t,v.q),nombre:'B en el tubo',raya:true,color:'var(--c1)'},{f:t=>100*reactores.intermedioTanque(t,v.q),nombre:'B en un tanque',raya:true,color:'var(--c2)'}],marcas:[{x:v.kt,y:X,color:'var(--c1)'},{x:v.kt,y:Y,color:'var(--c2)'}]})+
        datos([['Conversión en el tubo',cifra(X)+' %'],['Conversión en los tanques',cifra(Y)+' %'],['B en el tubo',cifra(100*reactores.intermedioTubo(v.kt,v.q))+' %'],['B en un tanque',cifra(100*reactores.intermedioTanque(v.kt,v.q))+' %']])
    })
  }
})

// ---------- Escalones de McCabe y Thiele ----------
const columna={
  vapor(x,a){return a*x/(1+(a-1)*x)},
  liquido(y,a){return y/(a-(a-1)*y)},
  // Reflujo mínimo con la alimentación como líquido en su punto de ebullición, de composición z.
  Rmin(a,z,xD){const y=this.vapor(z,a);return (xD-y)/(y-z)},
  fenske(a,xD,xB){return Math.log(xD/(1-xD)*(1-xB)/xB)/Math.log(a)},
  // Rectas de operación: por encima de z la de enriquecimiento; por debajo, la que une el cruce con (xB, xB).
  opera(x,R,z,xD,xB){const arriba=t=>R/(R+1)*t+xD/(R+1);return x>=z?arriba(x):xB+(x-xB)*(arriba(z)-xB)/(z-xB)},
  // Devuelve los puntos de la escalera y el número de etapas. null si el reflujo no basta.
  escalera(a,R,z,xD,xB){
    if(R<=this.Rmin(a,z,xD))return null
    const p=[[xD,xD]];let y=xD,n=0
    while(n<200){const x=this.liquido(y,a);p.push([x,y]);n++;if(x<=xB){p.push([x,Math.max(x,0)]);break}y=this.opera(x,R,z,xD,xB);p.push([x,y])}
    return {p,n}
  }
}
laboratorio('escalones-mccabe',{
  titulo:'Cuenta los platos de una columna',
  texto:'Entra una mezcla con el 50 % del componente volátil. Cada escalón es una etapa ideal entre la curva de equilibrio y las rectas de operación.',
  fichas:['Q13.07'],
  probar:['Sube el reflujo. ¿Hasta qué número de etapas se puede bajar?','Acércate al reflujo mínimo. ¿Qué pasa con los escalones?','Con α = 1,3, compara las etapas con las de α = 2,5.'],
  modelo:columna,
  montar(host){
    simple(host,{a:['Volatilidad relativa α',1.2,6,.1,2.5,''],R:['Reflujo',.2,20,.1,2,''],D:['Pureza arriba',80,99,1,95,'%'],B:['Volátil que queda abajo',1,20,1,5,'%']},v=>{
      const xD=v.D/100,xB=v.B/100,z=.5,e=columna.escalera(v.a,v.R,z,xD,xB),y=columna.opera(z,v.R,z,xD,xB)
      return grafica({x:[0,1],y:[0,1],ejeX:'volátil en el líquido',ejeY:'volátil en el vapor',titulo:'Método de McCabe y Thiele',series:[{f:x=>columna.vapor(x,v.a),nombre:'equilibrio'},{f:x=>x,nombre:'diagonal',raya:true,color:'var(--borde)'},...(e?[{puntos:[[xB,xB],[z,y],[xD,xD]],nombre:'rectas de operación',color:'var(--c3)'},{puntos:e.p,nombre:'escalones',color:'var(--c2)'}]:[])]})+
        datos([['Etapas ideales',e?String(e.n):'imposible: sube el reflujo'],['Reflujo mínimo',cifra(Math.max(0,columna.Rmin(v.a,z,xD)))],['Mínimo de etapas',cifra(columna.fenske(v.a,xD,xB))],['Calor relativo',cifra(v.R+1)+' por mol de producto']])
    })
  }
})
