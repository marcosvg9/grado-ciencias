// Laboratorios de inmunología. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B07.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Bacterias contra neutrófilos ----------
const defensa={
  // dB/dt = (k - cN)B. doble: minutos que tardan las bacterias en doblarse. N: neutrófilos por microlitro. c: eficacia, en mL/min.
  neto:(doble,N,c)=>Math.LN2/doble-c*N*1000,
  umbral:(doble,c)=>Math.LN2/doble/c/1000
}
laboratorio('neutrofilos',{
  titulo:'¿Bastan los neutrófilos?',
  texto:'Las bacterias se doblan y los neutrófilos se las comen. Busca el número a partir del cual gana el cuerpo. La escala vertical es logarítmica: cada unidad es diez veces más.',
  fichas:['B07.01'],
  probar:['Baja a 500 neutrófilos por microlitro. ¿Hacia dónde va la infección?','Con 200 neutrófilos, duplica el tiempo que tardan en doblarse las bacterias, como haría un antibiótico que las frena. ¿Qué cambia?','Cambia las bacterias iniciales. ¿Se mueve el umbral?'],
  modelo:defensa,
  montar(host){
    simple(host,{N:['Neutrófilos por microlitro',0,3000,50,1000,''],d:['Las bacterias se doblan cada',15,120,5,35,'min'],c:['Eficacia de cada neutrófilo',1,10,.5,5,'·10⁻⁸ mL/min'],b:['Bacterias al inicio (potencia de 10)',2,6,.5,4,'']},v=>{
      const c=v.c*1e-8,m=defensa.neto(v.d,v.N,c),u=defensa.umbral(v.d,c)
      return grafica({x:[0,10],y:[0,12],ejeX:'horas',ejeY:'bacterias (potencia de 10)',titulo:'Bacterias a lo largo del tiempo',series:[{f:t=>{const y=v.b+m*60*t/Math.LN10;return y<0||y>12?NaN:y}}]})+
        datos([['Neutrófilos necesarios',cifra(u)+' por μL'],['Resultado',Math.abs(m)<1e-4?'empate':m>0?'la infección crece':'la infección cede'],[m>0?'Se doblan cada':'Se reducen a la mitad cada',Math.abs(m)<1e-4?'nunca':cifra(Math.LN2/Math.abs(m))+' min']])
    })
  }
})

// ---------- Primera y segunda respuesta ----------
const respuesta={
  // Días hasta llegar a N células desde N0, con un retraso t0 en días y una división cada g horas.
  dias:(N0,N,t0,g)=>t0+g*Math.log(N/N0)/Math.LN2/24,
  celulas:(N0,t,t0,g)=>N0*2**(Math.max(0,t-t0)*24/g)
}
laboratorio('respuesta',{
  titulo:'La carrera de la memoria',
  texto:'Un clon de linfocitos crece hasta diez millones de células. Compara la primera vez con la segunda, en la que ya quedaban células de memoria y arrancan antes.',
  fichas:['B07.08','B07.03'],
  probar:['¿Cuántos días de ventaja da la memoria con los valores iniciales?','Reduce la memoria a 1000 células. ¿Cuánto se pierde?','¿Qué acorta más la primera respuesta: diez veces más células o dividirse dos horas antes?'],
  modelo:respuesta,
  montar(host){
    simple(host,{a:['Células la primera vez',10,1000,10,100,''],b:['Células de memoria',1000,100000,1000,10000,''],g:['Horas por división',6,16,1,10,'h'],r:['Retraso la primera vez',1,5,.5,3,'días'],s:['Retraso la segunda',0,3,.5,1,'días']},v=>{
      const meta=1e7,p=respuesta.dias(v.a,meta,v.r,v.g),q=respuesta.dias(v.b,meta,v.s,v.g),log=(n,t,r)=>{const y=Math.log10(respuesta.celulas(n,t,r,v.g));return y>7?7:y}
      return grafica({x:[0,18],y:[0,8],ejeX:'días',ejeY:'células del clon (potencia de 10)',titulo:'Crecimiento del clon en la primera y la segunda respuesta',series:[{f:t=>log(v.a,t,v.r),nombre:'primera vez'},{f:t=>log(v.b,t,v.s),nombre:'segunda vez'}]})+
        datos([['Primera vez',cifra(p)+' días'],['Segunda vez',cifra(q)+' días'],['Ventaja',cifra(p-q)+' días']])
    })
  }
})

// ---------- Vacunación y brotes ----------
const brote={
  // Parte inmune que hace falta con mezcla uniforme.
  umbral:R0=>1-1/R0,
  // Parte de la población que acaba infectada, z = s(1 - exp(-R0 z)), por punto fijo. s: parte susceptible al empezar.
  final(R0,s){if(R0*s<=1)return 0;let z=s;for(let i=0;i<5000;i++)z=s*(1-Math.exp(-R0*z));return z}
}
laboratorio('rebano',{
  titulo:'El muro de inmunes',
  texto:'Parte de la población que acaba contagiada en un brote, según cuántos se hayan vacunado antes. Se supone que todos se mezclan por igual.',
  fichas:['B07.09'],
  probar:['Con R₀ de 15, como el sarampión, ¿qué cobertura apaga el brote?','Baja la eficacia al 80 %. ¿Sigue habiendo una cobertura suficiente?','Con R₀ de 2, vacuna al 40 %. ¿Cuánta gente no vacunada se libra?'],
  modelo:brote,
  montar(host){
    simple(host,{R:['R₀',1.2,18,.2,15,''],E:['Eficacia frente al contagio',40,100,1,97,'%'],V:['Vacunados',0,100,1,90,'%']},v=>{
      const e=v.E/100,sus=V=>1-V/100*e,z=brote.final(v.R,sus(v.V)),nec=100*brote.umbral(v.R)/e
      return grafica({x:[0,100],y:[0,100],ejeX:'vacunados (%)',ejeY:'contagiados (%)',titulo:'Contagiados al final del brote según la cobertura de vacunación',series:[{f:V=>100*brote.final(v.R,sus(V))}],marcas:[{x:v.V,y:100*z,texto:'tu caso'}]})+
        datos([['Cobertura necesaria',nec>100?'no basta con vacunar':cifra(nec)+' %'],['Contagios por caso al empezar',cifra(v.R*sus(v.V))],['Acaba contagiado',cifra(100*z)+' % de la población'],['Sin vacuna sería',cifra(100*brote.final(v.R,1))+' %']])
    })
  }
})

// ---------- Dosis repetidas de un anticuerpo ----------
const monoclonal={
  // Concentración a los t días con dosis cada tau que suben C0. media: semivida en días.
  nivel(t,C0,tau,media){let c=0;for(let k=0;k*tau<=t+1e-9;k++)c+=C0*2**(-(t-k*tau)/media);return c},
  minimo:(C0,tau,media)=>{const q=2**(-tau/media);return C0*q/(1-q)},
  ocupacion:(C,Kd)=>C/(C+Kd)
}
laboratorio('monoclonal',{
  titulo:'Un anticuerpo cada tres semanas',
  texto:'Concentración en sangre de un anticuerpo de 150 000 g/mol que se repite. Debajo, la parte de la diana que queda tapada justo antes de la dosis siguiente.',
  fichas:['B07.11','B07.04'],
  probar:['Con los valores iniciales, pasa de 21 a 42 días entre dosis. ¿Cuánto cambia la ocupación?','Dobla la dosis. ¿Qué gana la concentración y qué gana la ocupación?','Sube Kd a 100 nM. ¿Importa ahora la dosis?'],
  modelo:monoclonal,
  montar(host){
    simple(host,{D:['Dosis',50,1000,10,210,'mg'],tau:['Días entre dosis',7,63,7,21,'días'],m:['Semivida',5,40,1,21,'días'],K:['Kd',.5,100,.5,3,'nM']},v=>{
      const C0=v.D/6,min=monoclonal.minimo(C0,v.tau,v.m),max=min+C0,aNM=c=>c/150*1000
      return grafica({x:[0,200],y:[0,Math.ceil(max*1.1/10)*10],ejeX:'días',ejeY:'concentración (mg/L)',titulo:'Concentración del anticuerpo con dosis repetidas',series:[{f:t=>monoclonal.nivel(t,C0,v.tau,v.m)}]})+
        datos([['Máximo estable',cifra(max)+' mg/L'],['Mínimo estable',cifra(min)+' mg/L'],['Mínimo',cifra(aNM(min))+' nM'],['Diana tapada en el mínimo',cifra(100*monoclonal.ocupacion(aNM(min),v.K))+' %']])
    })
  }
})
