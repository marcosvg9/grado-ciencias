// Laboratorios de célula, metabolismo e histología. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B03.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Tamaño de una célula ----------
const tamano={
  // Esfera de radio r (μm). Con consumo uniforme q (mol/m³/s) y difusión D (μm²/s),
  // la concentración baja del borde al centro en q·r²/(6D).
  sv:r=>3/r,
  caida:(r,q,D)=>q*r*r/(6*D),
  perfil:(x,r,q,D,c0)=>c0-q*(r*r-x*x)/(6*D),
  // Radio con el que el centro se queda justo a cero.
  maximo:(q,D,c0)=>Math.sqrt(6*D*c0/q)
}
laboratorio('tamano-celula',{
  titulo:'Por qué las células son pequeñas',
  texto:'Una célula esférica consume oxígeno en todo su volumen y lo recibe por su superficie. La curva muestra la concentración desde el centro hasta el borde. Una milimolar equivale a un mol por metro cúbico. Se supone difusión sin corrientes internas.',
  fichas:['B03.02','B03.03'],
  probar:['Aumenta el radio hasta que el centro se quede sin oxígeno. ¿Qué radio es?','Divide el consumo entre cuatro. ¿Cuánto crece el radio máximo?','Baja la difusión, como en un citoplasma espeso. ¿Qué pasa?'],
  modelo:tamano,
  montar(host){
    simple(host,{r:['Radio',1,1000,1,100,'μm'],q:['Consumo',1,100,1,20,'μM/s'],D:['Difusión',100,2500,50,2000,'μm²/s'],c0:['Oxígeno en el borde',10,250,5,200,'μM']},v=>{
      const q=v.q/1000,c0=v.c0/1000,m=tamano.maximo(q,v.D,c0),c=x=>Math.max(0,1000*tamano.perfil(x,v.r,q,v.D,c0))
      return grafica({x:[0,v.r],y:[0,v.c0*1.1],ejeX:'distancia al centro (μm)',ejeY:'oxígeno (μM)',titulo:'Concentración de oxígeno dentro de la célula',series:[{f:c,nombre:'oxígeno'}]})+
        datos([['Superficie entre volumen',cifra(tamano.sv(v.r))+' por μm'],['Oxígeno en el centro',v.r>m?'agotado':cifra(c(0))+' μM'],['Radio máximo sin zona muerta',cifra(m)+' μm']])
    })
  }
})

// ---------- Energía del transporte ----------
const R=8.314,F=96485
const transporte={
  // Energía de meter un mol de soluto con carga z. V: voltaje interior menos exterior (V). Resultado en kJ/mol.
  entrar:(dentro,fuera,z,V,T=310.15)=>(R*T*Math.log(dentro/fuera)+z*F*V)/1000,
  // Voltaje con el que el ion queda en equilibrio (Nernst), en voltios.
  nernst:(dentro,fuera,z,T=310.15)=>R*T/(z*F)*Math.log(fuera/dentro)
}
laboratorio('transporte',{
  titulo:'¿Cuánto cuesta cruzar la membrana?',
  texto:'Energía necesaria para meter un mol de soluto en la célula, a 37 °C. Si sale negativa, entra solo en cuanto encuentra un canal. Un ATP da unos 50 kJ/mol dentro de la célula.',
  fichas:['B03.03'],
  probar:['Pon los datos del sodio: 12 dentro, 145 fuera, carga +1, −70 mV. ¿Cuánta energía da al entrar?','Pon los del potasio: 140 dentro y 4 fuera. ¿Está cerca del equilibrio?','Pon carga 0. ¿Influye el voltaje?'],
  modelo:transporte,
  montar(host){
    simple(host,{d:['Concentración dentro',.1,200,.1,12,'mM'],f:['Concentración fuera',.1,200,.1,145,'mM'],z:['Carga',-2,2,1,1,''],V:['Voltaje de la membrana',-120,60,1,-70,'mV']},v=>{
      const e=V=>transporte.entrar(v.d,v.f,v.z,V/1000),q=e(v.V),n=v.z?1000*transporte.nernst(v.d,v.f,v.z):null
      const ext=Math.max(5,Math.abs(e(-120)),Math.abs(e(60)))*1.1
      return grafica({x:[-120,60],y:[-ext,ext],ejeX:'voltaje interior (mV)',ejeY:'energía de entrar (kJ/mol)',titulo:'Energía necesaria para meter un mol de soluto según el voltaje',series:[{f:e}],marcas:[{x:v.V,y:q,color:'var(--c1)'}]})+
        datos([['Energía de entrar',cifra(q)+' kJ/mol'],['Sin ayuda',Math.abs(q)<.3?'en equilibrio':q<0?'entra':'sale'],['Voltaje de equilibrio',n===null?'no depende':cifra(n)+' mV']])
    })
  }
})

// ---------- Fotosíntesis de una hoja ----------
const luz={
  G:42.75,Km:710, // partes por millón, a 25 °C, para plantas C3 (Bernacchi y otros, 2001)
  // Flujo de electrones: curva que sube con pendiente alfa y se satura en jmax (curvatura 0,7).
  J(I,jmax,a=.3,c=.7){const s=a*I+jmax;return (s-Math.sqrt(s*s-4*c*a*I*jmax))/(2*c)},
  rubisco(Ci,v){return v*(Ci-this.G)/(Ci+this.Km)},
  porLuz(Ci,J){return J/4*(Ci-this.G)/(Ci+2*this.G)},
  neta(I,Ci,v,jmax,Rd){return Math.min(this.rubisco(Ci,v),this.porLuz(Ci,this.J(I,jmax)))-Rd}
}
laboratorio('luz',{
  titulo:'La hoja y sus dos frenos',
  texto:'Modelo de Farquhar de una planta C₃ a 25 °C. La fotosíntesis va al ritmo del proceso más lento: la Rubisco o el transporte de electrones. La respiración de la hoja se resta al final.',
  fichas:['B03.07'],
  probar:['¿A qué luz la hoja no gana ni pierde carbono?','Con mucha luz, sube el dióxido de carbono. ¿Cuánto crece la fotosíntesis?','Duplica la Rubisco sin tocar los electrones. ¿Cuándo sirve de algo?'],
  modelo:luz,
  montar(host){
    simple(host,{I:['Luz',0,2000,10,1000,'μmol/m²/s'],Ci:['CO₂ dentro de la hoja',50,1000,10,280,'ppm'],v:['Rubisco (Vcmax)',10,150,5,60,'μmol/m²/s'],j:['Electrones (Jmax)',20,300,5,110,'μmol/m²/s']},v=>{
      const Rd=.015*v.v,A=I=>luz.neta(I,v.Ci,v.v,v.j,Rd),r=luz.rubisco(v.Ci,v.v)-Rd,a=A(v.I)
      // Punto de compensación por bisección. Si ni con plena luz compensa, no existe.
      let lo=0,hi=2000;for(let i=0;i<50;i++){const m=(lo+hi)/2;A(m)<0?lo=m:hi=m}
      return grafica({x:[0,2000],y:[-5,Math.max(10,r*1.3)],ejeX:'luz (μmol/m²/s)',ejeY:'CO₂ fijado (μmol/m²/s)',titulo:'Fotosíntesis neta según la luz',series:[{f:A,nombre:'fotosíntesis neta'},{f:I=>luz.porLuz(v.Ci,luz.J(I,v.j))-Rd,nombre:'límite de la luz',raya:true},{f:()=>r,nombre:'límite de la Rubisco',raya:true}],marcas:[{x:v.I,y:a,color:'var(--c1)'}]})+
        datos([['Fotosíntesis neta',cifra(a)+' μmol/m²/s'],['Limita',luz.rubisco(v.Ci,v.v)<luz.porLuz(v.Ci,luz.J(v.I,v.j))?'la Rubisco':'la luz'],['Luz de compensación',A(2000)<0?'no la alcanza':cifra(hi)+' μmol/m²/s']])
    })
  }
})

// ---------- Ciclo celular y crecimiento ----------
const ciclo={
  // Fracción de células en la fase final de duración t, en una población que se dobla cada T.
  final:(t,T)=>2**(t/T)-1,
  // Reparto de G1, S y G2+M (en %) a partir de las duraciones.
  reparto(g1,s,g2){const T=g1+s+g2,m=this.final(g2,T),sm=this.final(s+g2,T);return [1-sm,sm-m,m].map(x=>100*x)},
  crecimiento:(T,muerte)=>Math.LN2/T-muerte
}
laboratorio('ciclo-celular',{
  titulo:'El ritmo de un cultivo',
  texto:'Elige cuánto dura cada fase y cuántas células mueren. A la izquierda del gráfico partes de una sola célula. Los porcentajes son los que vería un citómetro, en una población sin muerte selectiva.',
  fichas:['B03.10'],
  probar:['Pon 11, 8 y 5 horas. ¿Coincide el porcentaje de G₁ con su parte del tiempo?','Sube la muerte hasta que el cultivo deje de crecer. ¿Qué relación tiene con el ciclo?','Acorta solo G₁. ¿Qué fase gana peso?'],
  modelo:ciclo,
  montar(host){
    simple(host,{g1:['Duración de G₁',1,40,1,11,'h'],s:['Duración de S',4,12,1,8,'h'],g2:['Duración de G₂ y M',2,8,1,5,'h'],d:['Muerte',0,5,.1,.5,'% por hora']},v=>{
      const T=v.g1+v.s+v.g2,k=ciclo.crecimiento(T,v.d/100),[a,b,c]=ciclo.reparto(v.g1,v.s,v.g2),f=t=>Math.exp(k*t),g=t=>2**(t/T),dias=7
      return grafica({x:[0,dias],y:[0,g(24*dias)*1.05],ejeX:'días',ejeY:'células por cada una inicial',titulo:'Crecimiento del cultivo con muerte y sin ella',series:[{f:x=>f(24*x),nombre:'con muerte'},{f:x=>g(24*x),nombre:'sin muerte',raya:true}]})+
        datos([['Duración del ciclo',cifra(T)+' h'],['G₁, S, G₂+M',`${cifra(a)} / ${cifra(b)} / ${cifra(c)} %`],['Se dobla cada',k>1e-6?cifra(Math.LN2/k)+' h':'no crece']])
    })
  }
})
