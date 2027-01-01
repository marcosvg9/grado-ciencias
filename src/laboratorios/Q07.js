// Laboratorios de equilibrio, ácidos y bases. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q07.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// Busca el pH en que f(h) cambia de signo. f crece al bajar el pH.
const biseccionPH=f=>{let a=-1,b=15;for(let i=0;i<60;i++){const m=(a+b)/2;f(10**-m)>0?a=m:b=m}return (a+b)/2}

// ---------- Amoniaco: temperatura y presión ----------
const amoniaco={
  // Constante en bar⁻². ΔH y ΔS dependen de T con ΔCp constante (−45,3 J/mol·K).
  K(T){const c=-.0453,H=-91.8+c*(T-298.15),S=-.1981+c*Math.log(T/298.15);return Math.exp(-(H-T*S)/(.008314*T))},
  // Un mol de N₂ y tres de H₂, gases ideales. Avance x por bisección.
  avance(T,P){const K=this.K(T);let a=0,b=1;for(let i=0;i<60;i++){const x=(a+b)/2,n=4-2*x,Q=(2*x/n)**2/((1-x)/n*(3*(1-x)/n)**3)/P**2;Q<K?a=x:b=x}return (a+b)/2},
  porcentaje(T,P){const x=this.avance(T,P);return 100*2*x/(4-2*x)}
}
laboratorio('sintesis-amoniaco',{
  titulo:'Más frío, más presión, más amoniaco',
  texto:'Porcentaje de amoniaco en el equilibrio con una parte de nitrógeno y tres de hidrógeno. Los gases se tratan como ideales, así que a presiones muy altas el valor real es algo mayor.',
  fichas:['Q07.02','Q07.03'],
  probar:['A 450 °C, ¿qué presión hace falta para llegar al 30 %?','A 25 °C casi todo sería amoniaco. ¿Por qué no se fabrica así?','Compara subir la presión de 10 a 20 bar con subirla de 200 a 210.'],
  modelo:amoniaco,
  montar(host){
    simple(host,{t:['Temperatura',25,600,5,450,'°C'],p:['Presión',1,400,1,200,'bar']},v=>{
      const T=v.t+273.15,x=amoniaco.avance(T,v.p),c=[0,1,2].map(i=>[1,50,200][i])
      return grafica({x:[0,600],y:[0,100],ejeX:'temperatura (°C)',ejeY:'amoniaco en el equilibrio (%)',titulo:'Rendimiento de la síntesis de amoniaco',series:[...c.map(p=>({f:t=>amoniaco.porcentaje(t+273.15,p),nombre:p+' bar',raya:true})),{f:t=>amoniaco.porcentaje(t+273.15,v.p),nombre:'tu presión',color:'var(--c4)'}],marcas:[{x:v.t,y:amoniaco.porcentaje(T,v.p),color:'var(--c4)'}]})+
        datos([['Amoniaco',cifra(amoniaco.porcentaje(T,v.p))+' %'],['Nitrógeno convertido',cifra(100*x)+' %'],['K',amoniaco.K(T)<.001?amoniaco.K(T).toExponential(1).replace('.',',').replace(/e([-+]\d+)/,(_,e)=>' · 10'+String(+e).replace(/[-\d]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])):cifra(amoniaco.K(T))]])
    })
  }
})

// ---------- Curva de valoración ----------
const valoracion={
  // 25 mL de ácido a concentración ca con NaOH 0,100 M. pKs: lista de pKa. Balance de cargas exacto.
  pH(pKs,ca,V){
    const na=.1*V/(25+V),c=ca*25/(25+V),K=pKs.map(p=>10**-p)
    return biseccionPH(h=>{let t=1,s=1,q=0;K.forEach((k,i)=>{t*=k/h;s+=t;q+=(i+1)*t});return na+h-1e-14/h-c*q/s})
  },
  equivalencia:ca=>ca*250
}
laboratorio('valoracion',{
  titulo:'Dibuja una curva de valoración',
  texto:'Se valoran 25 mL de un ácido de un protón con NaOH 0,100 M. El punto verde es la equivalencia. La franja marca dónde cambia de color el indicador: 1 es naranja de metilo; 2, rojo de metilo; 3, azul de bromotimol, y 4, fenolftaleína.',
  fichas:['Q07.09','Q07.06'],
  probar:['Sube el pKₐ. ¿Qué le pasa al salto? ¿Desde qué valor deja de verse?','Con un pKₐ de 5, ¿qué indicadores cambian dentro del salto?','Pon el volumen en la mitad de la equivalencia y compara el pH con el pKₐ.'],
  modelo:valoracion,
  montar(host){
    const ind=[['Naranja de metilo',3.1,4.4,'rojo','amarillo'],['Rojo de metilo',4.4,6.2,'rojo','amarillo'],['Azul de bromotimol',6,7.6,'amarillo','azul'],['Fenolftaleína',8.2,10,'incoloro','rosa']]
    simple(host,{k:['pKₐ del ácido',-2,11,.1,4.8,''],c:['Concentración',.02,.15,.01,.1,'M'],i:['Indicador',1,4,1,4,''],V:['NaOH añadido',0,50,.1,12.5,'mL']},v=>{
      const p=valoracion.pH([v.k],v.c,v.V),eq=valoracion.equivalencia(v.c),[n,a,b,x,y]=ind[v.i-1],curva=Array.from({length:201},(_,j)=>[j*.25,valoracion.pH([v.k],v.c,j*.25)])
      const V=q=>{let lo=0,hi=200;for(let j=0;j<50;j++){const m=(lo+hi)/2;valoracion.pH([v.k],v.c,m)<q?lo=m:hi=m}return lo}
      return grafica({x:[0,50],y:[0,14],ejeX:'NaOH 0,100 M (mL)',ejeY:'pH',titulo:'Curva de valoración',series:[{puntos:curva,nombre:'pH'},{puntos:[[0,a],[50,a]],nombre:'cambio del indicador',raya:true,color:'var(--c2)'},{puntos:[[0,b],[50,b]],raya:true,color:'var(--c2)'}],marcas:[{x:v.V,y:p,color:'var(--c1)'},{x:eq,y:valoracion.pH([v.k],v.c,eq),color:'var(--c3)'}]})+
        datos([['pH',p.toFixed(2).replace('.',',')],['Equivalencia',cifra(eq)+' mL, pH '+valoracion.pH([v.k],v.c,eq).toFixed(2).replace('.',',')],['Color de la disolución',p<a?x:p>b?y:'cambiando'],['El indicador acaba de cambiar a los',cifra(V(b))+' mL']])
    })
  }
})

// ---------- Tampón ----------
const tampon={
  // Moles de base y ácido débiles en V litros; n: moles de ácido fuerte (positivo) o de sosa (negativo). Exacto.
  pH(pK,nA,nHA,n,V=1){const K=10**-pK,C=(nA+nHA)/V,carga=(nA-n)/V;return biseccionPH(h=>carga+h-1e-14/h-C*K/(K+h))},
  agua:(n,V=1)=>biseccionPH(h=>-n/V+h-1e-14/h)
}
laboratorio('tampon-quimico',{
  titulo:'Rompe un tampón',
  texto:'Un litro de tampón recibe ácido o base fuertes. Compara su pH con el de un litro de agua pura. Hacia la izquierda se añade HCl y hacia la derecha, NaOH.',
  fichas:['Q07.08'],
  probar:['¿Cuánto HCl hace falta para que el pH baje una unidad? ¿Y con el doble de concentración?','Empieza con un 90 % de base. ¿Aguanta mejor el ácido o la sosa?','¿Qué cambia si solo se mueve el pKₐ?'],
  modelo:tampon,
  montar(host){
    simple(host,{k:['pKₐ',3,11,.05,4.75,''],C:['Concentración total',.01,.5,.01,.2,'M'],f:['Parte en forma de base',5,95,5,50,'%'],n:['NaOH (+) o HCl (−)',-200,200,5,-20,'mmol']},v=>{
      const a=v.C*v.f/100,h=v.C-a,pH=n=>tampon.pH(v.k,a,h,-n/1000),p0=pH(0),p=pH(v.n)
      return grafica({x:[-200,200],y:[0,14],ejeX:'HCl añadido  ←  mmol  →  NaOH añadido',ejeY:'pH',titulo:'pH del tampón y del agua',series:[{f:pH,nombre:'tampón'},{f:n=>tampon.agua(-n/1000),nombre:'agua pura',raya:true}],marcas:[{x:v.n,y:p,color:'var(--c1)'}]})+
        datos([['pH inicial',p0.toFixed(2).replace('.',',')],['pH ahora',p.toFixed(2).replace('.',',')],['Agua pura estaría a',tampon.agua(-v.n/1000).toFixed(2).replace('.',',')],['Aguanta hasta',cifra(1000*a)+' mmol de HCl o '+cifra(1000*h)+' de NaOH']])
    })
  }
})
