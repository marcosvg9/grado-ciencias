// Laboratorios de relatividad. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F12.mjs).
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
const gammaDe=b=>1/Math.sqrt(1-b*b)

// ---------- Gemelos ----------
const gemelos={
  // Viaje de ida y vuelta a d años luz con velocidad b: años en la Tierra y en la nave.
  tierra:(d,b)=>2*d/b,
  nave:(d,b)=>2*d/(b*gammaDe(b)),
  // Hora de la Tierra que el viajero llama «ahora» cuando su reloj marca tau (años), según vaya o vuelva.
  ahora(d,b,tau){const T=gemelos.nave(d,b),g=gammaDe(b);return tau<=T/2?tau/g:gemelos.tierra(d,b)-(T-tau)/g}
}
laboratorio('gemelos',{
  titulo:'¿Cuánto más joven vuelve el gemelo viajero?',
  texto:'Viaje de ida y vuelta a una estrella a velocidad constante. En el diagrama, el tiempo va hacia arriba y el espacio, a la derecha. Cada punto es un año del viajero.',
  fichas:['F12.02','F12.04'],
  probar:['Con 4 años luz y 0,8 c, ¿cuántos años de diferencia hay?','¿A qué velocidad el viajero envejece la mitad?','Cuenta los puntos de la línea de la nave. ¿Por qué están más separados que los años de la Tierra?'],
  modelo:gemelos,
  montar(host){
    simple(host,{d:['Distancia',1,30,.5,4,'años luz'],b:['Velocidad',.1,.99,.01,.8,'c']},v=>{
      const T=gemelos.tierra(v.d,v.b),N=gemelos.nave(v.d,v.b),E=250/T,S=(x,t)=>[200+E*x,275-E*t],piezas=[['linea',...S(0,0),...S(0,T),{color:'var(--c1)',grosor:3}],['linea',...S(0,0),...S(v.d,T/2),{color:'var(--c2)',grosor:3}],['linea',...S(v.d,T/2),...S(0,T),{color:'var(--c2)',grosor:3}],['linea',...S(0,0),...S(T/2,T/2),{color:'var(--c3)',raya:true}]]
      // Con viajes largos se marca un punto cada varios años para que se distingan.
      const paso=[1,2,5,10,20,50,100,200].find(p=>T/p<=26)||500,x=t=>t<=T/2?v.b*t:v.b*(T-t),g=gammaDe(v.b)
      for(let t=0;t<=T+1e-9;t+=paso)piezas.push(['circulo',...S(0,t),3,{color:'var(--c1)',relleno:'var(--c1)'}])
      for(let u=0;u<=N+1e-9;u+=paso){const t=u*g;piezas.push(['circulo',...S(x(t),t),3.5,{color:'var(--c2)',relleno:'var(--c2)'}])}
      piezas.push(['texto',150,150,'Tierra'],['texto',S(v.d,T/2)[0]+35,154,'nave'],['texto',S(T*.3,T*.3)[0]+28,S(T*.3,T*.3)[1]+14,'luz'],['texto',200,295,paso===1?'un punto, un año':`un punto, ${paso} años`])
      return esquema({alto:305,titulo:'Diagrama de espacio-tiempo de un viaje de ida y vuelta',piezas})+
        datos([['Pasan en la Tierra',cifra(T)+' años'],['Pasan en la nave',cifra(N)+' años'],['Diferencia',cifra(T-N)+' años'],['Gamma',cifra(g)]])
    })
  }
})

// ---------- Un suceso visto por dos observadores ----------
const suceso={
  transforma:(x,t,b)=>[gammaDe(b)*(x-b*t),gammaDe(b)*(t-b*x)],
  intervalo:(x,t)=>t*t-x*x
}
laboratorio('suceso',{
  titulo:'¿Dónde y cuándo, para quién?',
  texto:'Un suceso y los ejes de dos observadores que se cruzan en el origen. Los ejes azules son del que se mueve. El espacio y el tiempo se miden en metros.',
  fichas:['F12.03','F12.04'],
  probar:['Pon el suceso en x = 4 y ct = 2. ¿Con qué velocidad ocurre a la vez que el origen?','Ahora en x = 2 y ct = 4. ¿Consigues que ocurra antes que el origen?','Cambia la velocidad y mira el intervalo. ¿Se mueve?'],
  modelo:suceso,
  montar(host){
    simple(host,{x:['Posición, x',-4,4,.1,3,'m'],t:['Tiempo, ct',-4,4,.1,1.5,'m'],b:['Velocidad del observador azul',-.9,.9,.01,.4,'c']},v=>{
      const E=33,S=(x,t)=>[280+E*x,160-E*t],[x1,t1]=suceso.transforma(v.x,v.t,v.b),s=suceso.intervalo(v.x,v.t),k=4.4,g=gammaDe(v.b)
      // Proyecciones del suceso sobre los ejes inclinados, paralelas a ellos.
      const aT=[g*v.b*t1,g*t1],aX=[g*x1,g*v.b*x1],corta=p=>p.map(z=>Math.max(-7.5,Math.min(7.5,z))),ver=p=>Math.abs(p[0])<8&&Math.abs(p[1])<4.7
      const piezas=[['linea',...S(-k,-k),...S(k,k),{color:'var(--c3)',raya:true}],['linea',...S(-k,k),...S(k,-k),{color:'var(--c3)',raya:true}],['flecha',...S(-6.5,0),...S(6.5,0),'',{color:'var(--gris)'}],['flecha',...S(0,-k),...S(0,k),'',{color:'var(--gris)'}],['flecha',...S(-k*v.b,-k),...S(k*v.b,k),'',{color:'var(--c1)'}],['flecha',...S(-6.2*Math.min(1,.7/Math.max(.001,Math.abs(v.b))),-6.2*Math.min(1,.7/Math.max(.001,Math.abs(v.b)))*v.b),...S(6.2*Math.min(1,.7/Math.max(.001,Math.abs(v.b))),6.2*Math.min(1,.7/Math.max(.001,Math.abs(v.b)))*v.b),'',{color:'var(--c1)'}]]
      for(const p of [aT,aX])if(ver(p))piezas.push(['linea',...S(v.x,v.t),...S(...corta(p)),{color:'var(--c1)',raya:true,grosor:1}],['circulo',...S(...p),4,{color:'var(--c1)',relleno:'var(--c1)'}])
      piezas.push(['circulo',...S(v.x,v.t),7,{color:'var(--c2)',relleno:'var(--c2)'}],['texto',S(6.5,0)[0]-6,178,'x'],['texto',262,16,'ct'])
      const orden=Math.abs(t1)<5e-3?'a la vez que el origen':t1>0?'después del origen':'antes del origen'
      return esquema({alto:320,titulo:'Un suceso y los ejes de dos observadores',piezas})+
        datos([['Para el observador azul',`x′ = ${cifra(x1)} m, ct′ = ${cifra(t1)} m`],['Ocurre para él',orden],['Intervalo al cuadrado',cifra(s)+' m²'],['Tipo',Math.abs(s)<1e-9?'luminoso':s>0?'temporal':'espacial']])
    })
  }
})

// ---------- Doppler de la luz ----------
const doppler={
  // Longitud de onda recibida de una fuente a velocidad b (positiva, se acerca) cuyo movimiento forma un ángulo con la línea de visión.
  recibida:(l,b,grados=0)=>l*gammaDe(b)*(1-b*Math.cos(grados*Math.PI/180)),
  nombre:l=>l<1e-2?'rayos gamma':l<10?'rayos X':l<380?'ultravioleta':l<450?'violeta':l<495?'azul':l<570?'verde':l<590?'amarillo':l<620?'naranja':l<=750?'rojo':l<1e6?'infrarrojo':l<1e9?'microondas':'radio',
  // Color aproximado en pantalla de una longitud de onda en nm. Fuera de lo visible, gris.
  color(l){if(l<380||l>750)return 'var(--gris)';const t=[[380,130,0,190],[440,40,40,255],[490,0,200,255],[530,0,210,60],[580,240,220,0],[620,255,120,0],[660,230,0,0],[750,110,0,0]];let i=0;while(l>t[i+1][0])i++;const f=(l-t[i][0])/(t[i+1][0]-t[i][0]);return `rgb(${[1,2,3].map(k=>Math.round(t[i][k]+f*(t[i+1][k]-t[i][k]))).join(',')})`}
}
laboratorio('doppler-luz',{
  titulo:'¿Se puede ver verde un semáforo en rojo?',
  texto:'Una fuente de luz se acerca o se aleja. Arriba, las ondas que emite; abajo, las que recibes. Con 90 grados pasa de lado.',
  fichas:['F12.05'],
  probar:['Con 650 nm, busca la velocidad para recibir 530 nm.','Con 90 grados, ¿cambia el color aunque no se acerque ni se aleje?','Aléjate a 0,6 c. ¿Por cuánto se multiplica la longitud de onda?'],
  modelo:doppler,
  montar(host){
    simple(host,{l:['Luz emitida',380,750,5,650,'nm'],b:['Velocidad (negativa, se aleja)',-.95,.95,.01,.2,'c'],a:['Ángulo',0,180,5,0,'°']},v=>{
      const R=doppler.recibida(v.l,v.b,v.a),onda=(l,y)=>{const k=2*Math.PI/(l/650*40);let d='';for(let x=0;x<=420;x+=1)d+=(x?'L':'M')+(110+x)+' '+(y-24*Math.sin(k*x)).toFixed(1);return d}
      // Una onda muy corta se vería como una mancha: por debajo de 4 puntos por ciclo se dibuja una banda.
      const fila=(l,y)=>l/650*40<4?['trazo',`M110 ${y-24}h420v48h-420z`,{color:doppler.color(l),relleno:doppler.color(l)}]:['trazo',onda(l,y),{color:doppler.color(l),grosor:3}]
      return esquema({alto:190,titulo:'Onda emitida y onda recibida',piezas:[fila(v.l,55),fila(R,135),['texto',55,60,'emitida'],['texto',55,140,'recibida']]})+
        datos([['Recibes',(R<1000?cifra(R)+' nm':cifra(R/1000)+' μm')],['Se ve',doppler.nombre(R)],['Corrimiento z',cifra(R/v.l-1)],['Gamma',cifra(gammaDe(v.b))]])
    })
  }
})

// ---------- Energía y velocidad ----------
const tope={
  // Masas en MeV.
  masas:[.51099895,105.6583755,938.27208816,197*931.494],
  beta:(Ec,m)=>{const g=1+Ec/m;return Math.sqrt(1-1/(g*g))},
  newton:(Ec,m)=>Math.sqrt(2*Ec/m),
  // Lo que falta para llegar a c, sin restar números casi iguales: 1 - β = 1/(γ²(1+β)).
  falta(Ec,m){const g=1+Ec/m;return 1/(g*g*(1+tope.beta(Ec,m)))}
}
laboratorio('tope',{
  titulo:'¿Qué pasa si sigues empujando?',
  texto:'Velocidad de una partícula según la energía que se le da. Partículas: 1, electrón; 2, muón; 3, protón; 4, núcleo de oro. La energía va en potencias de 10.',
  fichas:['F12.06'],
  probar:['Da 1 MeV a un electrón y a un protón. ¿Cuál va más deprisa?','¿Cuánto cambia la velocidad del electrón entre 1 y 10 GeV?','¿Hasta qué energía sirve la fórmula de Newton para el protón?'],
  modelo:tope,
  montar(host){
    simple(host,{k:['Partícula',1,4,1,1,''],e:['Energía: 10 elevado a',-3,7,.1,0,'MeV']},v=>{
      const m=tope.masas[v.k-1],Ec=10**v.e,b=tope.beta(Ec,m),f=tope.falta(Ec,m)*299792458,n=tope.newton(Ec,m)
      return grafica({x:[-3,7],y:[0,1.3],ejeX:'logaritmo decimal de la energía cinética en MeV',ejeY:'velocidad / c',titulo:'Velocidad según la energía cinética',series:[{puntos:puntos(-3,7,x=>tope.beta(10**x,m)),nombre:'Einstein'},{puntos:puntos(-3,7,x=>tope.newton(10**x,m),800).filter(p=>p[1]<=1.3),nombre:'Newton',raya:true},{puntos:[[-3,1],[7,1]],color:'var(--gris)',raya:true}],marcas:[{x:v.e,y:b}]})+
        datos([['Velocidad',b<.9999?cifra(b)+' c':'casi c'],['Le faltan para c',f>=1000?cifra(f/1000)+' km/s':f>=1?cifra(f)+' m/s':f>=1e-3?cifra(f*1000)+' mm/s':'menos de 1 mm/s'],['Según Newton',cifra(n)+' c'],['Gamma',cifra(1+Ec/m)]])
    })
  }
})

// ---------- Giro de las órbitas ----------
const perihelio={
  // Órbita exacta en la métrica de Schwarzschild: r = pM/(1+e·cos χ), con M = r_s/2 y dφ/dχ = [1-(6+2e·cos χ)/p]^(-1/2).
  ritmo:(c,p,e)=>1/Math.sqrt(1-(6+2*e*Math.cos(c))/p),
  // Ángulo que gira la elipse en cada vuelta, por Simpson. Con curvas periódicas converge muy deprisa.
  giro(p,e){const n=2000,h=2*Math.PI/n;let s=0;for(let i=0;i<n;i++)s+=perihelio.ritmo(i*h,p,e);return s*h-2*Math.PI},
  aproximado:p=>6*Math.PI/p,
  // Puntos de la órbita, en radios de Schwarzschild.
  camino(p,e,vueltas,pasos=240){const P=[],h=2*Math.PI/pasos;let f=0;for(let i=0;i<=vueltas*pasos;i++){const c=i*h,r=p/2/(1+e*Math.cos(c));P.push([r*Math.cos(f),r*Math.sin(f)]);f+=h*perihelio.ritmo(c+h/2,p,e)}return P}
}
laboratorio('perihelio',{
  titulo:'¿Por qué la órbita de Mercurio no se cierra?',
  texto:'Órbita de un cuerpo alrededor de un agujero negro sin rotación, calculada con la relatividad general. El tamaño se mide en radios de Schwarzschild. Para Newton sería siempre la misma elipse.',
  fichas:['F12.09','F12.10'],
  probar:['Aumenta el tamaño. ¿Gira más o menos en cada vuelta?','Con tamaño 5 y excentricidad 0,8, ¿qué dibujo sale?','Compara el giro exacto con la fórmula aproximada. ¿Cuándo coinciden?'],
  modelo:perihelio,
  montar(host){
    simple(host,{p:['Tamaño de la órbita',5,100,.5,12,'rₛ'],e:['Excentricidad',0,.8,.05,.6,''],n:['Vueltas',1,12,1,4,'']},v=>{
      const p=2*v.p,C=perihelio.camino(p,v.e,v.n),R=v.p/(1-v.e),E=145/R,S=q=>[280+E*q[0],155-E*q[1]],g=perihelio.giro(p,v.e),f=S(C.at(-1)),G=x=>cifra(x*180/Math.PI)+'°'
      return esquema({alto:310,titulo:'Órbita que gira alrededor de un agujero negro',piezas:[['circulo',280,155,Math.max(2,E),{color:'var(--tinta)',relleno:'var(--tinta)'}],['trazo',C.map((q,i)=>(i?'L':'M')+S(q).map(z=>z.toFixed(1)).join(' ')).join(''),{color:'var(--c1)',grosor:1.5}],['circulo',...f,5,{color:'var(--c2)',relleno:'var(--c2)'}]]})+
        datos([['Giro por vuelta',G(g)],['Con la fórmula aproximada',G(perihelio.aproximado(p))],['Distancia mínima',cifra(v.p/(1+v.e))+' rₛ'],['Distancia máxima',cifra(R)+' rₛ']])
    })
  }
})

// ---------- Luz junto a un agujero negro ----------
const luzAgujero={
  critico:Math.sqrt(27)/2,
  // Rayo que llega en paralelo con parámetro de impacto b (en r_s). Se integra u'' = -u + 1,5u², con u = r_s/r, por Runge-Kutta.
  rayo(b,paso=.002){
    const P=[],ac=u=>-u+1.5*u*u;let u=1e-4,w=Math.sqrt(1/(b*b)-u*u*(1-u)),f=b*u
    for(let i=0;i<60000;i++){
      P.push([u,f])
      if(u>=1)return {cae:true,puntos:P}
      const a1=ac(u),w2=w+paso/2*a1,u2=u+paso/2*w,a2=ac(u2),w3=w+paso/2*a2,u3=u+paso/2*w2,a3=ac(u3),w4=w+paso*a3,a4=ac(u+paso*w3)
      const un=u+paso/6*(w+2*w2+2*w3+w4),wn=w+paso/6*(a1+2*a2+2*a3+a4)
      if(un<=0)return {cae:false,puntos:P,desvio:f+paso*u/(u-un)-Math.PI}
      u=un;w=wn;f+=paso
    }
    return {cae:true,puntos:P}
  }
}
laboratorio('luz-agujero',{
  titulo:'¿Cuánto se dobla la luz junto a un agujero negro?',
  texto:'Un rayo llega desde la izquierda a cierta altura sobre el centro. El disco es el agujero negro, y la línea a trazos, el camino sin gravedad. Distancias en radios de Schwarzschild.',
  fichas:['F12.09','F12.10'],
  probar:['Busca la altura a la que el rayo deja de escapar.','Con 2,6, ¿cuántos grados se desvía? ¿Da más de media vuelta?','Con 20, compara con la fórmula 2·rₛ/b.'],
  modelo:luzAgujero,
  montar(host){
    simple(host,{b:['Altura del rayo',1,20,.01,3,'rₛ']},v=>{
      const q=luzAgujero.rayo(v.b),R=Math.max(7,1.7*v.b),E=150/R,S=p=>[280+E*p[0],165-E*p[1]]
      // El rayo viene de la izquierda: el ángulo se cuenta desde el eje negativo.
      const xy=q.puntos.filter(([u])=>u>1/(2*R)).map(([u,f])=>[-Math.cos(f)/u,Math.sin(f)/u]).filter((_,i)=>i%6===0)
      const d=q.cae?null:q.desvio*180/Math.PI
      return esquema({alto:330,titulo:'Camino de un rayo de luz junto a un agujero negro',piezas:[['circulo',280,165,E*1.5,{color:'var(--gris)'}],['circulo',280,165,E,{color:'var(--tinta)',relleno:'var(--tinta)'}],['linea',20,165-E*v.b,540,165-E*v.b,{color:'var(--gris)',raya:true}],['trazo',xy.map((p,i)=>(i?'L':'M')+S(p).map(z=>z.toFixed(1)).join(' ')).join(''),{color:'var(--c2)',grosor:3}]]})+
        datos([['Destino',q.cae?'cae dentro':'escapa'],['Desvío',q.cae?'no sale':cifra(d)+'°'],['Con la fórmula de lejos',cifra(2/v.b*180/Math.PI)+'°'],['Altura crítica',cifra(luzAgujero.critico)+' rₛ']])
    })
  }
})

// ---------- Relojes en órbita ----------
const relojOrbita={
  GM:3.986004418e14,R:6.371e6,c:299792458,
  // Microsegundos al día, respecto a un reloj en el suelo, a una altura h en km.
  velocidad:h=>-relojOrbita.GM/(2*(relojOrbita.R+h*1e3)*relojOrbita.c**2)*86400e6,
  gravedad:h=>relojOrbita.GM/relojOrbita.c**2*(1/relojOrbita.R-1/(relojOrbita.R+h*1e3))*86400e6,
  total:h=>relojOrbita.velocidad(h)+relojOrbita.gravedad(h)
}
laboratorio('reloj-orbita',{
  titulo:'¿Adelanta o atrasa el reloj de un satélite?',
  texto:'Dos efectos opuestos en un satélite de órbita circular: la velocidad frena su reloj y la altura lo acelera. Alturas útiles: estación espacial, 400 km; GPS, 20 200; geoestacionarios, 35 800.',
  fichas:['F12.02','F12.08','F12.10'],
  probar:['Busca la altura en que los dos efectos se compensan.','Mira los 20 200 km del GPS. ¿Cuántos kilómetros de error saldrían en un día?','¿Vuelve más joven o más viejo quien pasa un año en la estación espacial?'],
  modelo:relojOrbita,
  montar(host){
    simple(host,{h:['Altura',200,40000,100,20200,'km']},v=>{
      const t=relojOrbita.total(v.h)
      return grafica({x:[0,40],y:[-35,60],ejeX:'altura (miles de km)',ejeY:'adelanto (μs al día)',titulo:'Adelanto diario del reloj de un satélite',series:[{puntos:puntos(.2,40,h=>relojOrbita.total(1000*h),600),nombre:'total'},{puntos:puntos(.2,40,h=>relojOrbita.gravedad(1000*h)),nombre:'gravedad',raya:true},{puntos:puntos(.2,40,h=>relojOrbita.velocidad(1000*h)),nombre:'velocidad',raya:true}],marcas:[{x:v.h/1000,y:t}]})+
        datos([['Por la velocidad',cifra(relojOrbita.velocidad(v.h))+' μs'],['Por la gravedad',cifra(relojOrbita.gravedad(v.h))+' μs'],['En total',cifra(t)+' μs al día'],['Error de distancia en un día',cifra(Math.abs(t)*.299792458)+' km']])
    })
  }
})
