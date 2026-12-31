// Laboratorios de ondas y acústica. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F09.mjs).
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

// ---------- Oscilador amortiguado ----------
const amortiguado={
  // Posición de un cuerpo que se suelta desde x = 1 en reposo: x'' + 2·g·x' + w0²·x = 0.
  x(w0,g,t){
    if(Math.abs(g-w0)<1e-9)return (1+g*t)*Math.exp(-g*t)
    if(g<w0){const w=Math.sqrt(w0*w0-g*g);return Math.exp(-g*t)*(Math.cos(w*t)+g/w*Math.sin(w*t))}
    const s=Math.sqrt(g*g-w0*w0),a=-g+s,b=-g-s
    return (a*Math.exp(b*t)-b*Math.exp(a*t))/(a-b)
  }
}
laboratorio('amortiguado',{
  titulo:'¿Cuánto freno necesita una puerta?',
  texto:'Un cuerpo unido a un muelle se suelta desde un metro. El rozamiento se da como parte del crítico: con 1 vuelve al centro lo antes posible sin pasarse.',
  fichas:['F09.01','F09.02'],
  probar:['Quita el rozamiento. ¿Depende la amplitud del tiempo?','Compara 0,7, 1 y 2. ¿Con cuál se queda antes cerca del centro?','¿Cambia mucho el periodo con un rozamiento de 0,1?'],
  modelo:amortiguado,
  montar(host){
    simple(host,{T:['Periodo sin rozamiento',.5,4,.1,2,'s'],z:['Rozamiento, partido por el crítico',0,3,.05,.1,'']},v=>{
      const w0=2*Math.PI/v.T,g=v.z*w0,x=t=>amortiguado.x(w0,g,t),libre=v.z<1
      // Último instante en que está a más de un 5 % del centro.
      let fin=0;for(let t=0;t<=400;t+=.002*v.T)if(Math.abs(x(t))>.05)fin=t;else if(g>0&&t>60*v.T)break
      const env=libre&&g>0?[1,-1].map(s=>({f:t=>s*Math.exp(-g*t)/Math.sqrt(1-v.z*v.z),color:'var(--gris)',raya:true,...(s>0&&{nombre:'envolvente'})})):[]
      return grafica({x:[0,12],y:[-1.1,1.1],ejeX:'tiempo (s)',ejeY:'posición (m)',titulo:'Posición de un oscilador con rozamiento',series:[{puntos:puntos(0,12,x,600),nombre:'cuerpo'},...env.map(e=>({...e,puntos:puntos(0,12,e.f).filter(p=>Math.abs(p[1])<=1.1),f:undefined}))]})+
        datos([['Régimen',v.z===0?'sin rozamiento':libre?'oscila y se apaga':v.z===1?'crítico':'vuelve sin oscilar'],['Periodo real',libre?cifra(v.T/Math.sqrt(1-v.z*v.z))+' s':'no oscila'],['Factor de calidad',v.z?cifra(1/(2*v.z)):'infinito'],['Queda a menos del 5 %',v.z?'tras '+cifra(fin)+' s':'nunca']])
    })
  }
})

// ---------- Resonancia ----------
const resonancia={
  // Amplitud respecto a la que daría la misma fuerza quieta, y retraso en grados. x = w/w0.
  amplitud:(x,Q)=>1/Math.hypot(1-x*x,x/Q),
  retraso:(x,Q)=>Math.atan2(x/Q,1-x*x)*180/Math.PI,
  // Máximo de la amplitud: solo existe si Q supera 1/√2.
  pico:Q=>Q>Math.SQRT1_2?Math.sqrt(1-1/(2*Q*Q)):0
}
laboratorio('resonancia',{
  titulo:'Empujar al ritmo justo',
  texto:'Una fuerza que se repite empuja a un oscilador. La curva da la amplitud del movimiento, medida en veces la que daría esa fuerza sin oscilar.',
  fichas:['F09.02','F09.03'],
  probar:['Con un factor de calidad de 20, ¿cuánto se amplifica en la resonancia?','¿Qué retraso hay justo en la frecuencia propia? ¿Depende del factor de calidad?','Empuja al doble de la frecuencia propia. ¿Sirve de algo reducir el rozamiento?'],
  modelo:resonancia,
  montar(host){
    simple(host,{x:['Frecuencia de la fuerza, partida por la propia',.05,2.5,.01,.8,''],Q:['Factor de calidad',.5,30,.5,5,'']},v=>{
      const A=resonancia.amplitud(v.x,v.Q),p=resonancia.pico(v.Q),alto=1.1*Math.max(1.2,resonancia.amplitud(p,v.Q))
      return grafica({x:[0,2.5],y:[0,alto],ejeX:'frecuencia de la fuerza / frecuencia propia',ejeY:'amplitud relativa',titulo:'Curva de resonancia',series:[{puntos:puntos(0,2.5,x=>resonancia.amplitud(x,v.Q),1000)},{puntos:[[1,0],[1,alto]],color:'var(--gris)',raya:true}],marcas:[{x:v.x,y:A,color:'var(--c2)'}]})+
        datos([['Amplificación',cifra(A)+' veces'],['Retraso respecto a la fuerza',cifra(resonancia.retraso(v.x,v.Q))+'°'],['Amplitud máxima',p?'a '+cifra(p)+' de la propia':'sin pico'],['Anchura de la resonancia',cifra(100/v.Q)+' % de la propia']])
    })
  }
})

// ---------- Un pulso que llega a una unión ----------
const union={
  // Cuerda 1 (densidad 1) en x<0 y cuerda 2 (densidad m) en x>0, con igual tensión. Velocidades 1 y 1/√m.
  coef(m){const z=Math.sqrt(m);return {r:(1-z)/(1+z),t:2/(1+z),v2:1/z,R:((1-z)/(1+z))**2}},
  forma:s=>Math.exp(-s*s/.18),
  // Desplazamiento en x en el instante t. El pulso sale de x = −4 y alcanza la unión en t = 4.
  y(x,t,m){const c=this.coef(m),f=s=>this.forma(s-4);return x<0?f(t-x)+c.r*f(t+x):c.t*f(t-x/c.v2)}
}
// f(s) con s = t − x/v: el centro del pulso está en s = 4 cuando llega a la unión en t = 4.
laboratorio('union',{
  titulo:'Un pulso cambia de cuerda',
  texto:'Dos cuerdas están atadas y tienen la misma tensión. Un pulso viene por la izquierda y, en la unión, una parte vuelve y otra pasa. Mueve el tiempo para seguirlo.',
  fichas:['F09.04','F09.05','F09.06'],
  probar:['¿Vuelve del derecho o del revés si la segunda cuerda es más pesada?','Iguala las dos cuerdas. ¿Queda algún eco?','El pulso que pasa a una cuerda más ligera es más alto que el original. ¿Lleva más energía?'],
  modelo:union,
  montar(host){
    simple(host,{t:['Tiempo',0,8,.05,2,'s'],m:['Densidad de la segunda cuerda, partida por la de la primera',.1,20,.1,4,'']},v=>{
      const c=union.coef(v.m)
      return grafica({x:[-5,5],y:[-1.2,2],ejeX:'posición (m)',ejeY:'altura del pulso (relativa)',titulo:'Pulso en dos cuerdas unidas',series:[{puntos:puntos(-5,0,x=>union.y(x-1e-9,v.t,v.m)),color:'var(--c1)',nombre:'primera cuerda'},{puntos:puntos(0,5,x=>union.y(x+1e-9,v.t,v.m)),color:'var(--c2)',nombre:'segunda cuerda'}],marcas:[{x:0,y:union.y(1e-9,v.t,v.m)}]})+
        datos([['Altura del reflejado',cifra(c.r)],['Altura del que pasa',cifra(c.t)],['Energía reflejada',cifra(100*c.R)+' %'],['Energía que pasa',cifra(100*(1-c.R))+' %'],['Velocidad en la segunda',cifra(c.v2)+' m/s']])
    })
  }
})

// ---------- Pulsaciones ----------
const pulsaciones={
  y:(t,f1,f2,A)=>Math.cos(2*Math.PI*f1*t)+A*Math.cos(2*Math.PI*f2*t),
  // Amplitud lenta de la suma: el módulo de la suma de los dos fasores.
  envolvente:(t,f1,f2,A)=>Math.sqrt(Math.max(0,1+A*A+2*A*Math.cos(2*Math.PI*(f1-f2)*t)))
}
laboratorio('pulsaciones',{
  titulo:'Dos notas casi iguales',
  texto:'Suma de dos oscilaciones de frecuencias próximas. La línea de trazos es el volumen que se percibe.',
  fichas:['F09.06'],
  probar:['Acerca las dos frecuencias. ¿Qué le ocurre al ritmo de los latidos?','Iguálalas. ¿Cómo sabría un músico que ya están afinadas?','Baja la segunda amplitud a la mitad. ¿Llega a haber silencio?'],
  modelo:pulsaciones,
  montar(host){
    simple(host,{a:['Primera frecuencia',10,40,.5,20,'Hz'],b:['Segunda frecuencia',10,40,.5,22,'Hz'],A:['Amplitud de la segunda',0,1,.05,1,'']},v=>{
      const e=t=>pulsaciones.envolvente(t,v.a,v.b,v.A),d=Math.abs(v.a-v.b)
      return grafica({x:[0,2],y:[-2.1,2.1],ejeX:'tiempo (s)',ejeY:'suma (relativa)',titulo:'Suma de dos oscilaciones',series:[{puntos:puntos(0,2,t=>pulsaciones.y(t,v.a,v.b,v.A),2400),nombre:'suma'},{puntos:puntos(0,2,e,800),color:'var(--c2)',raya:true,nombre:'volumen'},{puntos:puntos(0,2,t=>-e(t),800),color:'var(--c2)',raya:true}]})+
        datos([['Latidos por segundo',cifra(d)],['Entre dos latidos',d?cifra(1/d)+' s':'no hay latidos'],['Amplitud máxima',cifra(1+v.A)],['Amplitud mínima',d?cifra(1-v.A):cifra(1+v.A)]])
    })
  }
})

// ---------- Una cuerda pulsada, modo a modo ----------
const pulsada={
  // Amplitud del armónico n de una cuerda de longitud 1 levantada una altura 1 en el punto a.
  A:(n,a)=>2*Math.sin(n*Math.PI*a)/(Math.PI**2*n*n*a*(1-a)),
  // Forma tras una fracción t del periodo fundamental, con los N primeros armónicos.
  y(x,t,a,N){let s=0;for(let n=1;n<=N;n++)s+=this.A(n,a)*Math.sin(n*Math.PI*x)*Math.cos(2*Math.PI*n*t);return s},
  // Parte de la energía de cada armónico: proporcional a n²·A².
  energia(n,a){return n*n*this.A(n,a)**2*(Math.PI**2*a*(1-a)/2)}
}
laboratorio('pulsada',{
  titulo:'Una cuerda pulsada, armónico a armónico',
  texto:'La cuerda se levanta en un punto y se suelta. La primera gráfica es su forma en cada momento, reconstruida con los armónicos que elijas. Las barras son la amplitud de cada uno.',
  fichas:['F09.07','F09.08'],
  probar:['Púlsala en el centro. ¿Qué armónicos desaparecen?','Púlsala cerca de un extremo, como junto al puente. ¿Qué les ocurre a los agudos?','¿Cuántos armónicos hacen falta para que se vea bien el pico?'],
  modelo:pulsada,
  montar(host){
    simple(host,{a:['Dónde se pulsa, en % de la longitud',5,50,1,20,'%'],N:['Armónicos que se suman',1,60,1,60,''],t:['Tiempo, en % del periodo',0,100,1,0,'%']},v=>{
      const a=v.a/100,barras=Array.from({length:12},(_,i)=>Math.abs(pulsada.A(i+1,a))),tope=1.1*Math.max(...barras)
      return grafica({x:[0,100],y:[-1.1,1.1],ejeX:'posición (% de la longitud)',ejeY:'altura (relativa)',titulo:'Forma de la cuerda',series:[{puntos:puntos(0,100,x=>pulsada.y(x/100,v.t/100,a,v.N))}]})+
        grafica({x:[0,13],y:[0,tope],alto:220,ejeX:'número de armónico',ejeY:'amplitud',titulo:'Amplitud de cada armónico',series:barras.map((b,i)=>({puntos:[[i+.7,0],[i+.7,b],[i+1.3,b],[i+1.3,0]],color:'var(--c2)',relleno:true}))})+
        datos([['Energía en el primero',cifra(100*pulsada.energia(1,a))+' %'],['Energía en el segundo',cifra(100*pulsada.energia(2,a))+' %'],['Energía en el tercero',cifra(100*pulsada.energia(3,a))+' %']])
    })
  }
})

// ---------- Efecto Doppler y cono de Mach ----------
const doppler={
  c:343,
  // Frecuencia que oye alguien en reposo. ang es el ángulo entre la velocidad y la dirección al oyente.
  oye(f,v,ang){return f/(1-v/this.c*Math.cos(ang*Math.PI/180))},
  mach(v){const M=v/this.c;return {M,cono:M>1?Math.asin(1/M)*180/Math.PI:null}},
  choque:M=>1+2.8/2.4*(M*M-1)
}
laboratorio('doppler',{
  titulo:'De la sirena al estampido',
  texto:'La fuente se mueve hacia la derecha y emite crestas a intervalos iguales. Cada círculo crece a la velocidad del sonido desde el punto en que nació.',
  fichas:['F09.10'],
  probar:['¿Qué separación tienen las crestas por delante a Mach 0,5? ¿Y por detrás?','Llega justo a la velocidad del sonido. ¿Dónde se juntan las crestas?','Pasa a Mach 2. ¿Qué ángulo tiene el cono?'],
  modelo:doppler,
  montar(host){
    simple(host,{v:['Velocidad de la fuente',0,1000,1,100,'m/s'],f:['Frecuencia que emite',100,1000,10,440,'Hz']},v=>{
      // La fuente está ahora en x = X y emitió la número i hace i intervalos.
      const s=doppler.mach(v.v),M=s.M,paso=M>1?30/Math.sqrt(M):17,X=M>1?500:280+100*Math.min(1,M),y=150,piezas=[]
      for(let i=1;i<=(M>1?9:7);i++)piezas.push(['circulo',+(X-i*paso*M).toFixed(1),y,+(i*paso).toFixed(1),{color:'var(--c1)'}])
      if(M>1){const L=420,q=s.cono*Math.PI/180;for(const k of [1,-1])piezas.push(['linea',X,y,+(X-L*Math.cos(q)).toFixed(1),+(y+k*L*Math.sin(q)).toFixed(1),{color:'var(--c2)',raya:true}])}
      piezas.push(['circulo',X,y,5,{color:'var(--c2)',relleno:'var(--c2)'}])
      if(v.v>0)piezas.push(['flecha',X+6,y,X+44,y,'',{color:'var(--c2)'}])
      const delante=M<.9995?doppler.oye(v.f,v.v,0):null
      return esquema({alto:300,titulo:'Crestas de una fuente a Mach '+cifra(M),piezas})+
        datos([['Número de Mach',cifra(M)],['Se oye delante',delante?cifra(delante)+' Hz':M>1.0005?'nada hasta que pasa':'todas a la vez'],['Se oye detrás',cifra(doppler.oye(v.f,v.v,180))+' Hz'],['Longitud de onda delante',delante?cifra(100*doppler.c/delante)+' cm':'—'],['Longitud de onda detrás',cifra(100*doppler.c/doppler.oye(v.f,v.v,180))+' cm'],['Semiángulo del cono',s.cono?cifra(s.cono)+'°':'no hay cono']])
    })
  }
})
