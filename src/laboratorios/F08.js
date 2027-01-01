// Laboratorios de física estadística. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F08.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}
// Puntos de una curva entre a y b.
const puntos=(a,b,f,n=300)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n).map(x=>[x,f(x)])
// Números al azar con semilla: la misma semilla da siempre la misma simulación. Es el generador de Park y Miller.
const azar=semilla=>{let s=1+Math.floor(semilla)*48271%2147483646;return ()=>{s=s*16807%2147483647;return s/2147483647}}

// ---------- Velocidades de Maxwell ----------
const KB=1.380649e-23,UMA=1.66053907e-27
const maxwell={
  // Fracción de moléculas por cada m/s, con M en g/mol.
  f(v,M,T){const a=M*UMA/(2*KB*T);return 4*Math.PI*(a/Math.PI)**1.5*v*v*Math.exp(-a*v*v)},
  probable:(M,T)=>Math.sqrt(2*KB*T/(M*UMA)),
  media:(M,T)=>Math.sqrt(8*KB*T/(Math.PI*M*UMA)),
  eficaz:(M,T)=>Math.sqrt(3*KB*T/(M*UMA)),
  // Fracción más rápida que v: integral por Simpson desde v hasta diez veces la velocidad más probable.
  encima(v,M,T){const b=10*maxwell.probable(M,T);if(v>=b)return 0;const n=2000,h=(b-v)/n;let s=maxwell.f(v,M,T)+maxwell.f(b,M,T);for(let i=1;i<n;i++)s+=(i%2?4:2)*maxwell.f(v+i*h,M,T);return s*h/3}
}
laboratorio('maxwell',{
  titulo:'¿A qué velocidad van las moléculas?',
  texto:'Reparto de velocidades de un gas. La zona sombreada es la parte de las moléculas que supera la velocidad que elijas.',
  fichas:['F08.01','F08.02'],
  probar:['Pasa del helio (4) al xenón (131) sin tocar la temperatura. ¿Qué le pasa a la curva?','Duplica la temperatura. ¿Se duplica la velocidad media?','Con velocidad mínima de 1500 m/s y nitrógeno (28), compara 300 K y 600 K. ¿Cuánto crece la parte sombreada?'],
  modelo:maxwell,
  montar(host){
    simple(host,{M:['Masa molar',2,140,1,28,'g/mol'],T:['Temperatura',50,2000,10,300,'K'],v:['Velocidad mínima',0,4000,50,800,'m/s']},v=>{
      const f=x=>1000*maxwell.f(x,v.M,v.T),p=maxwell.probable(v.M,v.T),X=Math.max(1500,3.2*p),parte=maxwell.encima(v.v,v.M,v.T),cola=v.v<X?[[v.v,0],...puntos(v.v,X,f),[X,0]]:[]
      return grafica({x:[0,X],y:[0,f(p)*1.1],ejeX:'velocidad (m/s)',ejeY:'moléculas por cada m/s (por mil)',titulo:'Reparto de velocidades',series:[...(cola.length?[{puntos:cola,relleno:true,color:'var(--c2)'}]:[]),{puntos:puntos(0,X,f)}],marcas:[{x:p,y:f(p),texto:'más probable'}]})+
        datos([['Más probable',cifra(p)+' m/s'],['Media',cifra(maxwell.media(v.M,v.T))+' m/s'],['Eficaz',cifra(maxwell.eficaz(v.M,v.T))+' m/s'],['Por encima de la mínima',parte>=1e-3?cifra(100*parte)+' %':parte>1e-15?'1 de cada '+Number((1/parte).toPrecision(2)).toLocaleString('es-ES'):'prácticamente ninguna']])
    })
  }
})

// ---------- Dos sólidos que se reparten cuantos ----------
const cuantos={
  // Logaritmo natural del número de maneras de repartir q cuantos entre N osciladores: (q+N-1)!/(q!(N-1)!).
  lnMultiplicidad(N,q){let s=0;for(let i=1;i<N;i++)s+=Math.log((q+i)/i);return s},
  // Probabilidad de que el primer sólido tenga 0, 1, 2… cuantos de los q que hay en total.
  reparto(NA,NB,q){const l=Array.from({length:q+1},(_,i)=>cuantos.lnMultiplicidad(NA,i)+cuantos.lnMultiplicidad(NB,q-i)),m=Math.max(...l),p=l.map(x=>Math.exp(x-m)),s=p.reduce((a,b)=>a+b,0);return p.map(x=>x/s)}
}
laboratorio('cuantos',{
  titulo:'¿Por qué el calor se reparte?',
  texto:'Dos sólidos pegados comparten cuantos de energía, y todos los repartos concretos son igual de probables. Cada barra dice con qué probabilidad tiene el primero esa cantidad.',
  fichas:['F08.03','F08.04'],
  probar:['Con 5, 5 y 10 cuantos, ¿es raro que el primero los tenga todos?','Sube a 100, 100 y 200. ¿Qué le pasa a la anchura del pico?','Pon 50 osciladores en uno y 100 en el otro. ¿Cómo se reparte la energía?'],
  modelo:cuantos,
  montar(host){
    simple(host,{A:['Osciladores del primero',1,150,1,30,''],B:['Osciladores del segundo',1,150,1,30,''],q:['Cuantos en total',1,200,1,60,'']},v=>{
      const p=cuantos.reparto(v.A,v.B,v.q),max=Math.max(...p),media=p.reduce((s,x,i)=>s+x*i,0),dt=Math.sqrt(p.reduce((s,x,i)=>s+x*(i-media)**2,0)),mas=p.indexOf(max)
      // Histograma dibujado como una línea escalonada cerrada, con una barra por cantidad de cuantos.
      const barras=[[-.5,0],...p.flatMap((x,i)=>[[i-.5,100*x],[i+.5,100*x]]),[v.q+.5,0]]
      const todos=p[v.q]
      return grafica({x:[-.5,v.q+.5],y:[0,110*max],ejeX:'cuantos en el primer sólido',ejeY:'probabilidad (%)',titulo:'Reparto de la energía entre dos sólidos',series:[{puntos:barras,relleno:true}]})+
        datos([['Reparto más probable',mas+' y '+(v.q-mas)],['Media del primero',cifra(media)+' cuantos'],['Desviación típica',cifra(dt)+' cuantos'],['Que el primero los tenga todos',todos>=1e-4?cifra(100*todos)+' %':todos>0?'1 de cada 10 elevado a '+Math.round(-Math.log10(todos)):'imposible en la práctica']])
    })
  }
})

// ---------- Capacidad calorífica de un sólido ----------
const solido={
  // Modelo de Einstein: capacidad partida por 3R, con t = T/Θ.
  einstein(t){const x=1/t;return x>700?0:x*x*Math.exp(-x)/(1-Math.exp(-x))**2},
  // Modelo de Debye: 3t³ por la integral de x⁴eˣ/(eˣ-1)² hasta 1/t, por Simpson. Más allá de x = 60 no aporta.
  debye(t){const X=Math.min(60,1/t),n=600,h=X/n,g=x=>x<1e-6?x*x:x**4*Math.exp(-x)/(1-Math.exp(-x))**2;let s=g(0)+g(X);for(let i=1;i<n;i++)s+=(i%2?4:2)*g(i*h);return 3*t**3*s*h/3}
}
laboratorio('calor-solido',{
  titulo:'¿Cuánto cuesta calentar un cristal?',
  texto:'Capacidad calorífica de un sólido según los modelos de Einstein y de Debye. La temperatura de Debye mide lo rígido que es: plomo, 105 K; cobre, 343 K; diamante, 2230 K.',
  fichas:['F08.05','F08.06'],
  probar:['Compara el plomo y el diamante a 300 K. ¿Cuál está «descongelado»?','Con el cobre, baja de 20 K a 10 K. ¿Por cuánto se divide el valor de Debye?','¿Qué modelo cae más deprisa al enfriar?'],
  modelo:solido,
  montar(host){
    simple(host,{D:['Temperatura de Debye',80,2400,1,343,'K'],T:['Temperatura',2,1000,1,100,'K']},v=>{
      // La temperatura de Einstein que da la misma frecuencia cuadrática media es √(3/5) veces la de Debye.
      const E=Math.sqrt(.6)*v.D,R3=3*8.314462618,d=T=>R3*solido.debye(T/v.D),e=T=>R3*solido.einstein(T/E)
      return grafica({x:[0,1000],y:[0,28],ejeX:'temperatura (K)',ejeY:'capacidad calorífica (J/(mol·K))',titulo:'Capacidad calorífica de un sólido',series:[{puntos:[[0,R3],[1000,R3]],nombre:'Dulong y Petit',raya:true,color:'var(--gris)'},{puntos:puntos(2,1000,d),nombre:'Debye'},{puntos:puntos(2,1000,e),nombre:'Einstein'}],marcas:[{x:v.T,y:d(v.T)}]})+
        datos([['Debye',cifra(d(v.T))+' J/(mol·K)'],['Einstein',e(v.T)<1e-6?'casi cero':cifra(e(v.T))+' J/(mol·K)'],['Del valor clásico',cifra(100*d(v.T)/R3)+' %']])
    })
  }
})

// ---------- Fermiones y bosones en una escalera de niveles ----------
const ocupacion={
  // Ocupación media de un nivel de energía E (en unidades de la separación), con potencial químico mu y temperatura t.
  fermi:(E,mu,t)=>1/(Math.exp((E-mu)/t)+1),
  bose:(E,mu,t)=>1/(Math.exp((E-mu)/t)-1),
  // Potencial químico que hace que la suma de ocupaciones sea N. Se busca por bisección: la suma crece con mu.
  mu(tipo,N,t,niveles=400){
    const suma=m=>{let s=0;for(let i=0;i<niveles;i++)s+=ocupacion[tipo](i,m,t);return s}
    let a=-60*t-10,b=tipo==='bose'?-1e-12:niveles/2
    for(let i=0;i<200;i++){const c=(a+b)/2;if(suma(c)<N)a=c;else b=c}
    return (a+b)/2
  }
}
laboratorio('ocupacion',{
  titulo:'¿Cómo se sientan fermiones y bosones?',
  texto:'El mismo número de partículas en una escalera de niveles igual de separados, sin espín. A la izquierda, fermiones; a la derecha, bosones. La barra es la ocupación media de cada nivel.',
  fichas:['F08.07','F08.08'],
  probar:['Baja la temperatura al mínimo. ¿Dónde está cada familia?','Súbela al máximo con 2 partículas. ¿Se parecen las dos?','¿Puede pasar de 1 la ocupación de un nivel de fermiones?'],
  modelo:ocupacion,
  montar(host){
    simple(host,{N:['Partículas',2,10,1,6,''],t:['Temperatura, en separaciones',.1,10,.1,.5,'']},v=>{
      const mf=ocupacion.mu('fermi',v.N,v.t),mb=ocupacion.mu('bose',v.N,v.t),piezas=[],energia=(tipo,m)=>{let s=0;for(let i=0;i<400;i++)s+=i*ocupacion[tipo](i,m,v.t);return s}
      for(const [x,tipo,m,c,nombre] of [[50,'fermi',mf,'var(--c1)','fermiones'],[320,'bose',mb,'var(--c2)','bosones']]){
        for(let i=0;i<14;i++){const y=272-18*i,n=ocupacion[tipo](i,m,v.t);piezas.push(['linea',x,y,x+200,y,{color:'var(--gris)',grosor:1}]);if(n>.004)piezas.push(['linea',x,y-5,x+200*Math.min(1,n/v.N),y-5,{color:c,grosor:8}])}
        piezas.push(['texto',x+100,298,nombre])
      }
      // Escala: un nivel lleno de fermiones llega hasta esta raya.
      piezas.push(['linea',50+200/v.N,20,50+200/v.N,276,{color:'var(--c3)',raya:true}],['texto',50+200/v.N,14,'1 partícula'])
      const s=n=>cifra(n)
      return esquema({alto:306,titulo:'Ocupación de los niveles por fermiones y bosones',piezas})+
        datos([['Nivel más bajo, fermiones',s(ocupacion.fermi(0,mf,v.t))],['Nivel más bajo, bosones',s(ocupacion.bose(0,mb,v.t))],['Energía de los fermiones',s(energia('fermi',mf))+' separaciones'],['Energía de los bosones',s(energia('bose',mb))+' separaciones']])
    })
  }
})

// ---------- Cuerpo negro ----------
const planck={
  // Emisión por metro cuadrado, estereorradián y micrómetro, en W, con la longitud de onda en micrómetros.
  B(l,T){const x=14387.768776/(l*T);return x>700?0:1.191042972e8/l**5/Math.expm1(x)},
  maximo:T=>2897.771955/T,
  total:T=>5.670374419e-8*T**4,
  // Parte de la emisión entre dos longitudes de onda, con la serie de la integral de Planck.
  parte(a,b,T){const F=l=>{const x=14387.768776/(l*T);let s=0;for(let n=1;n<=400;n++)s+=Math.exp(-n*x)*(x**3/n+3*x*x/n**2+6*x/n**3+6/n**4);return 15/Math.PI**4*s};return F(b)-F(a)}
}
laboratorio('cuerpo-negro',{
  titulo:'¿De qué color brilla lo caliente?',
  texto:'Emisión de un cuerpo negro. Entre las líneas a trazos está la luz visible. La escala vertical se adapta, así que fíjate también en los números.',
  fichas:['F08.09'],
  probar:['Pon 310 K, tu temperatura. ¿Dónde está el máximo?','Busca la temperatura en que más parte de la energía es luz visible. ¿Se parece a la del Sol?','Duplica la temperatura. ¿Por cuánto se multiplica la potencia?'],
  modelo:planck,
  montar(host){
    simple(host,{T:['Temperatura',300,12000,10,2700,'K']},v=>{
      const m=planck.maximo(v.T),X=Math.max(1.2,4.5*m),top=planck.B(m,v.T),f=l=>100*planck.B(l,v.T)/top,vis=planck.parte(.4,.7,v.T),P=planck.total(v.T)
      // Lo que predecía la física clásica, hasta donde cabe en el dibujo.
      const clasica=l=>100*1.191042972e8/l**4*v.T/14387.768776/top
      return grafica({x:[0,X],y:[0,115],ejeX:'longitud de onda (μm)',ejeY:'emisión (% del máximo)',titulo:'Espectro de un cuerpo negro',series:[{puntos:puntos(X/400,X,f,400),nombre:'Planck'},{puntos:puntos(X/400,X,clasica,400).filter(p=>p[1]<=115),nombre:'física clásica',raya:true},{puntos:[[.4,0],[.4,115]],raya:true,color:'var(--gris)'},{puntos:[[.7,0],[.7,115]],raya:true,color:'var(--gris)'}]})+
        datos([['Máximo',m<1?cifra(1000*m)+' nm':cifra(m)+' μm'],['Potencia',P<1e6?cifra(P/1000)+' kW/m²':cifra(P/1e6)+' MW/m²'],['En luz visible',vis<1e-5?'casi nada':cifra(100*vis)+' %']])
    })
  }
})

// ---------- Movimiento browniano ----------
const browniano={
  // Coeficiente de difusión en μm²/s de una esfera de radio a (μm) en un fluido de viscosidad eta (mPa·s).
  D:(a,T,eta)=>KB*T/(6*Math.PI*eta*1e-3*a*1e-6)*1e12,
  // Camino en dos dimensiones: en cada paso de dt segundos, dos desplazamientos gaussianos de varianza 2·D·dt.
  camino(D,t,pasos,semilla){const r=azar(semilla),s=Math.sqrt(2*D*t/pasos),p=[[0,0]];for(let i=0;i<pasos;i++){const g=Math.sqrt(-2*Math.log(r())),a=2*Math.PI*r(),u=p[i];p.push([u[0]+s*g*Math.cos(a),u[1]+s*g*Math.sin(a)])}return p}
}
laboratorio('browniano',{
  titulo:'¿Hasta dónde llega un grano que tiembla?',
  texto:'Cinco granos salen del mismo punto y los empujan las moléculas del líquido. El círculo es la distancia típica que predice Einstein. Cambia de intento para repetir.',
  fichas:['F08.10'],
  probar:['Cambia varias veces de intento. ¿Cuántos granos suelen acabar fuera del círculo?','Multiplica el tiempo por 4. ¿Por cuánto se multiplica el radio del círculo?','Reduce el radio del grano a la décima parte. ¿Llega diez veces más lejos?'],
  modelo:browniano,
  montar(host){
    simple(host,{a:['Radio del grano',.05,2,.05,.5,'μm'],T:['Temperatura',275,370,1,293,'K'],eta:['Viscosidad',.3,10,.1,1,'mPa·s'],t:['Tiempo',5,300,5,30,'s'],s:['Intento',1,50,1,1,'']},v=>{
      const D=browniano.D(v.a,v.T,v.eta),R=Math.sqrt(4*D*v.t),W=2.4*R,E=145/W,caminos=Array.from({length:5},(_,i)=>browniano.camino(D,v.t,300,10*v.s+i)),c=['var(--c1)','var(--c2)','var(--c3)','var(--gris)','var(--tinta)']
      // Un camino muy largo se recorta al marco para no salirse del dibujo.
      const S=p=>[280+E*Math.max(-1.8*W,Math.min(1.8*W,p[0])),155-E*Math.max(-W,Math.min(W,p[1]))]
      const piezas=caminos.flatMap((p,i)=>{const f=S(p[300]);return [['trazo',p.map((q,j)=>(j?'L':'M')+S(q).map(z=>z.toFixed(1)).join(' ')).join(''),{color:c[i],grosor:1}],['circulo',f[0],f[1],5,{color:c[i],relleno:c[i]}]]})
      const raiz=Math.sqrt(caminos.reduce((s,p)=>s+p[300][0]**2+p[300][1]**2,0)/5)
      return esquema({alto:310,titulo:'Caminos de cinco granos brownianos',piezas:[['circulo',280,155,E*R,{color:'var(--tinta)'}],...piezas]})+
        datos([['Coeficiente de difusión',cifra(D)+' μm²/s'],['Distancia típica',cifra(R)+' μm'],['La de estos cinco',cifra(raiz)+' μm'],['Fuera del círculo',caminos.filter(p=>Math.hypot(...p[300])>R).length+' de 5']])
    })
  }
})

// ---------- Modelo de Ising ----------
const ising={
  Tc:2/Math.log(1+Math.SQRT2),
  // Imanación exacta de una cuadrícula infinita (Onsager y Yang), con la temperatura en J/k.
  exacta:T=>T>=ising.Tc?0:(1-Math.sinh(2/T)**-4)**.125,
  // Algoritmo de Metropolis en una cuadrícula L×L cerrada sobre sí misma. Devuelve los espines tras unas pasadas.
  simula(L,T,pasadas,ordenado,semilla){
    const r=azar(semilla),s=Int8Array.from({length:L*L},()=>ordenado||r()<.5?1:-1),p4=Math.exp(-4/T),p8=Math.exp(-8/T)
    for(let n=0;n<pasadas;n++)for(let y=0;y<L;y++)for(let x=(n+y)%2,k=0;k<L;k++){
      // Se recorre por filas; el cambio se acepta siempre si baja la energía y con probabilidad e^(-ΔE/T) si sube.
      const X=(x+k)%L,i=y*L+X,h=s[y*L+(X+1)%L]+s[y*L+(X+L-1)%L]+s[((y+1)%L)*L+X]+s[((y+L-1)%L)*L+X],d=s[i]*h
      if(d<=0||r()<(d===2?p4:p8))s[i]=-s[i]
    }
    return s
  },
  iman:s=>s.reduce((a,b)=>a+b,0)/s.length,
  // Energía por espín en unidades de J: cada pareja de vecinos se cuenta una vez.
  energia(s,L){let e=0;for(let y=0;y<L;y++)for(let x=0;x<L;x++)e-=s[y*L+x]*(s[y*L+(x+1)%L]+s[((y+1)%L)*L+x]);return e/(L*L)}
}
laboratorio('ising',{
  titulo:'¿Cuándo se ponen de acuerdo los vecinos?',
  texto:'Cada cuadro es un pequeño imán que prefiere apuntar como sus cuatro vecinos. Azul, hacia arriba; blanco, hacia abajo. La temperatura crítica es 2,27.',
  fichas:['F08.10'],
  probar:['Parte del desorden con temperatura 1,5 y sube las pasadas. ¿Cómo crecen las manchas?','Parte del orden y cruza 2,27. ¿Qué le pasa a la imanación?','Cerca de 2,3, fíjate en el tamaño de las manchas. ¿Hay uno típico?'],
  modelo:ising,
  montar(host){
    simple(host,{T:['Temperatura',1,5,.05,2.3,'J/k'],n:['Pasadas',0,400,10,200,''],o:['Empieza: 0 desordenado, 1 ordenado',0,1,1,1,''],s:['Intento',1,20,1,1,'']},v=>{
      const L=60,s=ising.simula(L,v.T,v.n,v.o===1,v.s),q=5;let d=''
      // Cada tramo seguido de espines hacia arriba en una fila se dibuja como un solo rectángulo.
      for(let y=0;y<L;y++)for(let x=0;x<L;x++)if(s[y*L+x]>0){const a=x;while(x<L&&s[y*L+x]>0)x++;d+=`M${130+a*q} ${5+y*q}h${(x-a)*q}v${q}h${-(x-a)*q}z`}
      return esquema({alto:310,titulo:'Cuadrícula de espines del modelo de Ising',piezas:[['trazo','M130 5h300v300h-300z',{color:'var(--gris)'}],...(d?[['trazo',d,{color:'none',relleno:'var(--c1)'}]]:[])]})+
        datos([['Imanación',cifra(ising.iman(s))],['La exacta, sin contar el signo',cifra(ising.exacta(v.T))],['Energía por espín',cifra(ising.energia(s,L))+' J'],['Fase',v.T<ising.Tc?'ordenada':'desordenada']])
    })
  }
})
