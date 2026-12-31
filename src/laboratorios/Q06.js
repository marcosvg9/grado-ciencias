// Laboratorios de química física. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q06.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

const R_GAS=8.314 // J/(mol·K)
const exponente=n=>'10'+String(n).replace(/[-\d]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]) // 10⁻⁵ sin etiquetas

// ---------- Entalpía contra entropía ----------
const gibbs={
  // H en kJ/mol, S en J/(mol·K), T en K. Devuelve kJ/mol.
  g:(H,S,T)=>H-T*S/1000,
  cambio:(H,S)=>S&&H/S>0?1000*H/S:null,
  K:(G,T)=>Math.exp(-1000*G/(R_GAS*T))
}
laboratorio('gibbs-reaccion',{
  titulo:'Entalpía contra entropía',
  texto:'Elige la entalpía y la entropía de una reacción y mira a qué temperaturas puede avanzar. Se supone que no cambian con la temperatura. La K es la constante de equilibrio.',
  fichas:['Q06.02'],
  probar:['Pon los datos de la caliza: 179 kJ/mol y 160 J/(mol·K). ¿Desde qué temperatura se descompone?','Haz los dos signos iguales y luego distintos. ¿Cuándo desaparece la temperatura de cambio?','Con ΔG = −20 kJ/mol a 298 K, ¿cuánto vale K?'],
  modelo:gibbs,
  montar(host){
    simple(host,{H:['ΔH',-200,200,1,-92,'kJ/mol'],S:['ΔS',-250,250,1,-198,'J/(mol·K)'],T:['Temperatura',100,1500,1,298,'K']},v=>{
      const G=gibbs.g(v.H,v.S,v.T),Tc=gibbs.cambio(v.H,v.S),K=gibbs.K(G,v.T)
      return grafica({x:[0,1500],y:[-600,600],ejeX:'temperatura (K)',ejeY:'energía (kJ/mol)',titulo:'ΔG frente a la temperatura',series:[{f:T=>gibbs.g(v.H,v.S,T),nombre:'ΔG'},{f:()=>v.H,nombre:'ΔH',raya:true},{puntos:[[0,0],[1500,0]],nombre:'cero',color:'var(--borde)'}],marcas:[{x:v.T,y:G,color:'var(--c1)'}]})+
        datos([['ΔG',cifra(G)+' kJ/mol'],['¿Puede avanzar?',Math.abs(G)<.05?'está en equilibrio':G<0?'sí':'no por sí sola'],['Temperatura de cambio',Tc?cifra(Tc)+' K':'no hay'],['K',K>1e6||K<1e-4?exponente(Math.round(Math.log10(K))):cifra(K)]])
    })
  }
})

// ---------- Reacciones en serie: A → B → C con vuelta opcional ----------
const enSerie={
  // Integra d[A], d[B] y d[C] con Runge-Kutta de orden 4. Constantes en 1/min, tiempo en min, [A]0 = 1.
  curvas({k1,km,k2},tf,n=600){
    const h=tf/n,f=([a,b])=>[-k1*a+km*b,k1*a-(km+k2)*b,k2*b],s=[[0,1,0,0]];let y=[1,0,0]
    const mas=(y,d,c)=>y.map((v,i)=>v+c*d[i])
    for(let i=1;i<=n;i++){const a=f(y),b=f(mas(y,a,h/2)),c=f(mas(y,b,h/2)),d=f(mas(y,c,h));y=y.map((v,j)=>v+h/6*(a[j]+2*b[j]+2*c[j]+d[j]));s.push([i*h,...y])}
    return s
  },
  maximo:s=>s.reduce((m,p)=>p[2]>m[2]?p:m),
  // Estado estacionario: B escaso, A cae con una constante efectiva.
  efectiva:({k1,km,k2})=>k1*k2/(km+k2)
}
laboratorio('en-serie',{
  titulo:'Un intermedio que sube y baja',
  texto:'Una sustancia A pasa a B, y B, a C. B también puede volver a A. La línea de puntos es C según el estado estacionario. Compara cuándo acierta.',
  fichas:['Q06.04','Q06.06'],
  probar:['Con k₋₁ = 0 y k₁ = k₂, ¿cuándo hay más B?','Haz k₂ veinte veces mayor que k₁. ¿Qué le pasa a B? ¿Se parecen las dos curvas de C?','Pon k₋₁ grande y k₂ pequeña. ¿Qué paso limita ahora?'],
  modelo:enSerie,
  montar(host){
    simple(host,{k1:['k₁, de A a B',.02,2,.02,.3,'1/min'],km:['k₋₁, de B a A',0,5,.05,0,'1/min'],k2:['k₂, de B a C',.02,5,.02,.1,'1/min'],t:['Tiempo total',2,100,1,30,'min']},v=>{
      const s=enSerie.curvas(v,v.t),m=enSerie.maximo(s),ke=enSerie.efectiva(v),fin=s.at(-1),p=s.filter((_,i)=>i%6===0)
      return grafica({x:[0,v.t],y:[0,1],ejeX:'tiempo (min)',ejeY:'concentración (mol/L)',titulo:'Evolución de A, B y C',series:[{puntos:p.map(x=>[x[0],x[1]]),nombre:'A'},{puntos:p.map(x=>[x[0],x[2]]),nombre:'B'},{puntos:p.map(x=>[x[0],x[3]]),nombre:'C'},{f:t=>1-Math.exp(-ke*t),nombre:'C, estado estacionario',raya:true,color:'var(--c4)'}],marcas:[{x:m[0],y:m[2],color:'var(--c2)'}]})+
        datos([['Máximo de B',cifra(m[2])+' mol/L'],['Llega a los',cifra(m[0])+' min'],['C al final',cifra(fin[3])+' mol/L'],['Constante efectiva',cifra(ke)+' 1/min']])
    })
  }
})

// ---------- Arrhenius ----------
const arrhenius={
  k:(Ea,T,lnA=30)=>Math.exp(lnA-1000*Ea/(R_GAS*T)),
  cociente:(Ea,T1,T2)=>Math.exp(1000*Ea/R_GAS*(1/T1-1/T2)),
  // Fracción de choques con energía por encima de la barrera (dos grados de libertad).
  fraccion:(Ea,T)=>Math.exp(-1000*Ea/(R_GAS*T))
}
laboratorio('arrhenius',{
  titulo:'La barrera y el termómetro',
  texto:'Compara la velocidad a cualquier temperatura con la que tendría a 25 °C. El catalizador rebaja la barrera sin cambiar el factor A.',
  fichas:['Q06.05','Q06.07'],
  probar:['Busca la barrera con la que la velocidad se duplica al pasar de 25 a 35 °C.','¿Cuántas veces más lenta va a 4 °C una reacción de 80 kJ/mol?','¿A qué temperatura habría que calentar para igualar un catalizador que baja 20 kJ/mol?'],
  modelo:arrhenius,
  montar(host){
    simple(host,{E:['Energía de activación',10,150,1,53,'kJ/mol'],t:['Temperatura',-20,150,1,35,'°C'],c:['Rebaja del catalizador',0,50,1,0,'kJ/mol']},v=>{
      const T=v.t+273.15,q=arrhenius.cociente(v.E,298.15,T),con=Math.max(v.E-v.c,1),qc=arrhenius.fraccion(con,T)/arrhenius.fraccion(v.E,298.15),d=x=>Math.log10(x),dur=60/qc
      const tiempo=dur<1?cifra(dur*60)+' s':dur<120?cifra(dur)+' min':dur<2880?cifra(dur/60)+' h':cifra(dur/1440)+' d'
      return grafica({x:[-20,150],y:[-6,Math.max(4,Math.ceil(d(arrhenius.fraccion(con,423.15)/arrhenius.fraccion(v.E,298.15))))],ejeX:'temperatura (°C)',ejeY:'log₁₀ de la velocidad relativa',titulo:'Velocidad respecto a 25 °C',series:[{f:t=>Math.max(-6,d(arrhenius.cociente(v.E,298.15,t+273.15))),nombre:'sin catalizador'},...(v.c?[{f:t=>Math.max(-6,d(arrhenius.fraccion(con,t+273.15)/arrhenius.fraccion(v.E,298.15))),nombre:'con catalizador'}]:[])],marcas:[{x:v.t,y:d(qc),color:'var(--c1)'}]})+
        datos([['Sin catalizador',cifra(q)+' veces la de 25 °C'],['Con catalizador',cifra(qc)+' veces'],['Lo que tardaba 1 h tarda',tiempo],['Choques eficaces','1 de cada '+exponente(Math.round(-Math.log10(arrhenius.fraccion(con,T))))]])
    })
  }
})

// ---------- Reacción entre dos gases adsorbidos ----------
const superficie={
  theta(KA,pA,KB,pB){const d=1+KA*pA+KB*pB;return [KA*pA/d,KB*pB/d]},
  velocidad(KA,pA,KB,pB){const [a,b]=this.theta(KA,pA,KB,pB);return a*b},
  // La velocidad es máxima cuando K_A p_A = 1 + K_B p_B.
  optima:(KA,KB,pB)=>(1+KB*pB)/KA
}
laboratorio('superficie',{
  titulo:'Atascar un catalizador',
  texto:'A y B se adsorben en los mismos sitios y reaccionan entre ellos (Langmuir-Hinshelwood). La velocidad es proporcional al producto de las dos ocupaciones.',
  fichas:['Q06.09','Q06.07'],
  probar:['Sube la presión de A poco a poco. ¿Por qué la velocidad acaba bajando?','Aumenta la unión de A. ¿Qué le ocurre a la presión óptima?','Consigue que A y B ocupen lo mismo. ¿Es siempre lo mejor?'],
  modelo:superficie,
  montar(host){
    simple(host,{a:['Unión de A',.5,50,.5,10,'1/bar'],b:['Unión de B',.5,50,.5,2,'1/bar'],pA:['Presión de A',.01,2,.01,.5,'bar'],pB:['Presión de B',.05,2,.05,1,'bar']},v=>{
      const [ta,tb]=superficie.theta(v.a,v.pA,v.b,v.pB),op=superficie.optima(v.a,v.b,v.pB)
      return grafica({x:[0,2],y:[0,1],ejeX:'presión de A (bar)',ejeY:'ocupación y velocidad relativa',titulo:'Ocupación y velocidad',series:[{f:p=>superficie.theta(v.a,p,v.b,v.pB)[0],nombre:'sitios con A'},{f:p=>superficie.theta(v.a,p,v.b,v.pB)[1],nombre:'sitios con B'},{f:p=>4*superficie.velocidad(v.a,p,v.b,v.pB),nombre:'velocidad × 4'}],marcas:[{x:v.pA,y:4*ta*tb,color:'var(--c3)'}]})+
        datos([['Sitios con A',cifra(100*ta)+' %'],['Sitios con B',cifra(100*tb)+' %'],['Vacíos',cifra(100*(1-ta-tb))+' %'],['Presión óptima de A',cifra(op)+' bar']])
    })
  }
})
