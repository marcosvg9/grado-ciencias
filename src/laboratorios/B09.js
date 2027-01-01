// Laboratorios de zoología. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B09.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Metabolismo y tamaño ----------
const escala={
  // Ley de Kleiber: P = a m^b, con a en W/kg^b. Los ectotermos tienen una constante unas diez veces menor.
  gasto:(m,a,b)=>a*m**b,
  porKilo:(m,a,b)=>a*m**(b-1),
  // Comida diaria en gramos, con una energía por gramo y un rendimiento de asimilación.
  comida:(m,a,b,e,r)=>escala.gasto(m,a,b)*86400/(e*1000*r),
  // Exponente medido con dos puntos.
  exponente:(m1,P1,m2,P2)=>Math.log(P2/P1)/Math.log(m2/m1)
}
laboratorio('escala',{
  titulo:'Grande o pequeño, caliente o frío',
  texto:'El gasto en reposo no crece con la masa, sino con la masa elevada a tres cuartos. Compara un mamífero con un reptil del mismo tamaño y mira cuánto tiene que comer cada uno. Los dos ejes son logarítmicos.',
  fichas:['B09.09','B09.07'],
  probar:['¿Cuántas veces más gasta por kilo un animal de 20 g que uno de 2000 kg?','Pon el exponente en 1, como si el gasto fuera proporcional a la masa. ¿Qué le pasa a la recta?','¿Qué parte de su peso tiene que comer al día un mamífero de 10 g?'],
  modelo:escala,
  montar(host){
    simple(host,{m:['Masa del animal',.01,5000,.01,10,'kg'],b:['Exponente',.5,1,.01,.75,''],e:['Energía del alimento',5,30,1,18,'kJ/g'],r:['Aprovechamiento',.3,.9,.05,.7,'']},v=>{
      const A=3.4,AE=0.34,P=escala.gasto(v.m,A,v.b),PE=escala.gasto(v.m,AE,v.b),c=escala.comida(v.m,A,v.b,v.e,v.r)
      return grafica({x:[-2,3.7],y:[-2,4],ejeX:'masa (logaritmo, kg)',ejeY:'gasto (logaritmo, W)',titulo:'Gasto en reposo frente a masa, en escala logarítmica',series:[{f:x=>Math.log10(escala.gasto(10**x,A,v.b)),nombre:'endotermo'},{f:x=>Math.log10(escala.gasto(10**x,AE,v.b)),nombre:'ectotermo'}],marcas:[{x:Math.log10(v.m),y:Math.log10(P),texto:'tu animal'}]})+
        datos([['Gasto del endotermo',cifra(P)+' W'],['Gasto por kilo',cifra(escala.porKilo(v.m,A,v.b))+' W/kg'],['Gasto del ectotermo igual',cifra(PE)+' W'],['Comida diaria del endotermo',cifra(c)+' g, el '+cifra(100*c/(v.m*1000))+' % de su peso']])
    })
  }
})

// ---------- La curva de potencia del vuelo ----------
const vuelo={
  // P = k1/v + k2 v^3: sostenerse más rozamiento. k1 crece con el peso al cuadrado; k2, con el tamaño.
  potencia:(v,k1,k2)=>k1/v+k2*v**3,
  vMinima:(k1,k2)=>(k1/(3*k2))**.25,
  // La velocidad de alcance máximo es donde P/v es mínima, es decir donde la recta desde el origen toca la curva.
  vAlcance:(k1,k2)=>(k1/k2)**.25,
  // Horas de vuelo con una masa de grasa, 39 kJ/g y un rendimiento.
  horas:(grasa,P,rend)=>grasa*39000*rend/P/3600,
  distancia:(grasa,P,rend,v)=>vuelo.horas(grasa,P,rend)*3600*v/1000
}
laboratorio('vuelo',{
  titulo:'¿A qué velocidad conviene volar?',
  texto:'Volar despacio cuesta porque hay que sostenerse; volar deprisa cuesta por el rozamiento. Entre las dos hay un mínimo. Busca la velocidad que da más horas en el aire y la que da más kilómetros.',
  fichas:['B09.08'],
  probar:['¿Coincide la velocidad de potencia mínima con la de mayor alcance?','Sube la grasa al 40 % del peso. ¿Cuántos kilómetros más hace?','Sube el rozamiento, como si el ave llevara carga. ¿Qué velocidad le conviene entonces?'],
  modelo:vuelo,
  montar(host){
    simple(host,{k1:['Coste de sostenerse',40,300,10,120,''],k2:['Coste del rozamiento',.002,.02,.001,.006,''],g:['Grasa acumulada',2,40,1,20,'g'],r:['Rendimiento',.15,.35,.05,.25,'']},v=>{
      const vm=vuelo.vMinima(v.k1,v.k2),va=vuelo.vAlcance(v.k1,v.k2),Pm=vuelo.potencia(vm,v.k1,v.k2),Pa=vuelo.potencia(va,v.k1,v.k2)
      return grafica({x:[2,25],y:[0,Math.min(80,vuelo.potencia(25,v.k1,v.k2))],ejeX:'velocidad (m/s)',ejeY:'potencia (W)',titulo:'Potencia necesaria para volar a cada velocidad',series:[{f:x=>vuelo.potencia(x,v.k1,v.k2),nombre:'total'},{f:x=>v.k1/x,nombre:'sostenerse'},{f:x=>v.k2*x**3,nombre:'rozamiento'}],marcas:[{x:vm,y:Pm,texto:'mínimo'},{x:va,y:Pa,texto:'alcance'}]})+
        datos([['Velocidad de potencia mínima',cifra(vm)+' m/s'],['Más horas en el aire',cifra(vuelo.horas(v.g,Pm,v.r))+' h'],['Velocidad de mayor alcance',cifra(va)+' m/s'],['Distancia máxima',cifra(vuelo.distancia(v.g,Pa,v.r,va))+' km']])
    })
  }
})

// ---------- Branquias a contracorriente ----------
const branquia={
  // Fracción del oxígeno que capta la sangre en un intercambiador con N tramos, en paralelo o a contracorriente.
  // En cada tramo, la sangre toma una parte f de la diferencia que encuentra.
  contracorriente(N,f){
    let agua=Array(N+1).fill(1),sangre=Array(N+1).fill(0)
    for(let it=0;it<800;it++){
      for(let i=1;i<=N;i++){const d=f*(agua[i-1]-sangre[i]);agua[i]=agua[i-1]-d;sangre[i-1]=sangre[i]+d}
    }
    return {sangre:sangre[0],agua:agua[N]}
  },
  paralelo(N,f){
    let a=1,s=0
    for(let i=0;i<N;i++){const d=f*(a-s);a-=d;s+=d}
    return {sangre:s,agua:a}
  },
  extraccion(r){return 1-r.agua}
}
laboratorio('branquias',{
  titulo:'Por qué la branquia va al revés',
  texto:'En una branquia, el agua y la sangre circulan en sentidos contrarios. Compara lo que se consigue así con lo que se lograría si fueran en el mismo sentido. El oxígeno del agua que entra vale 1.',
  fichas:['B09.06'],
  probar:['Con los dos flujos en el mismo sentido, ¿puede la sangre pasar de la mitad?','Sube el número de tramos. ¿Hasta dónde llega cada montaje?','¿Qué hace falta para extraer más del 80 % del oxígeno del agua?'],
  modelo:branquia,
  montar(host){
    simple(host,{N:['Tramos de la branquia',1,30,1,10,''],f:['Intercambio en cada tramo',.05,.6,.05,.25,'']},v=>{
      const c=branquia.contracorriente(v.N,v.f),p=branquia.paralelo(v.N,v.f)
      return grafica({x:[1,30],y:[0,100],ejeX:'tramos',ejeY:'oxígeno (%)',titulo:'Oxígeno que capta la sangre según el número de tramos',series:[{f:n=>100*branquia.contracorriente(Math.max(1,Math.round(n)),v.f).sangre,nombre:'a contracorriente'},{f:n=>100*branquia.paralelo(Math.max(1,Math.round(n)),v.f).sangre,nombre:'en el mismo sentido'}],marcas:[{x:v.N,y:100*c.sangre,texto:'tu branquia'}]})+
        datos([['Sangre que sale, a contracorriente',cifra(100*c.sangre)+' %'],['Agua que sale',cifra(100*c.agua)+' %'],['Oxígeno extraído del agua',cifra(100*branquia.extraccion(c))+' %'],['En el mismo sentido, la sangre llega a',cifra(100*p.sangre)+' %']])
    })
  }
})

// ---------- La regla de Hamilton ----------
const hamilton={
  // rB > C: conviene ayudar si el beneficio para los parientes, ponderado por el parentesco, supera el coste.
  balance:(r,B,n,C)=>r*B*n-C,
  // Beneficio mínimo por pariente para que compense.
  minimo:(r,n,C)=>C/(r*n),
  // Parientes que hacen falta.
  cuantos:(r,B,C)=>C/(r*B)
}
laboratorio('parentesco',{
  titulo:'¿Compensa avisar?',
  texto:'Dar la voz de alarma cuesta riesgo y salva a otros. Con la regla de Hamilton, el comportamiento se extiende si el beneficio para los parientes, multiplicado por el parentesco, supera el coste.',
  fichas:['B09.10','B05.02'],
  probar:['Con hermanos y tres salvados, ¿qué coste máximo compensa?','Cambia a primos. ¿Cuántos harían falta para lo mismo?','Pon el parentesco de hermanas de himenóptero, 0,75. ¿Qué cambia?'],
  modelo:hamilton,
  montar(host){
    simple(host,{r:['Parentesco',.03,.8,.005,.5,''],B:['Beneficio por pariente',.01,.5,.01,.06,''],n:['Parientes salvados',1,10,1,3,''],C:['Coste para quien avisa',.005,.3,.005,.03,'']},v=>{
      const bal=hamilton.balance(v.r,v.B,v.n,v.C)
      return grafica({x:[0,.8],y:[0,Math.max(.3,v.C*2)],ejeX:'parentesco',ejeY:'coste',titulo:'Cuándo compensa ayudar, según el parentesco y el coste',series:[{f:r=>r*v.B*v.n,nombre:'coste máximo que compensa'}],marcas:[{x:v.r,y:v.C,texto:bal>0?'compensa':'no compensa'}]})+
        datos([['Beneficio ponderado',cifra(v.r*v.B*v.n)],['Balance',cifra(bal)+(bal>0?' (compensa)':' (no compensa)')],['Beneficio mínimo por pariente',cifra(hamilton.minimo(v.r,v.n,v.C))],['Parientes necesarios',cifra(hamilton.cuantos(v.r,v.B,v.C))]])
    })
  }
})
