// Laboratorios de física cuántica. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F13.mjs).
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
const C2=.0380998212   // ħ²/2m del electrón, en eV·nm²

// ---------- Efecto fotoeléctrico ----------
const fotoelectrico={
  metales:[['cesio',2.14],['sodio',2.28],['calcio',2.87],['cinc',4.3],['oro',5.1]],
  foton:l=>1239.841984/l,
  energia:(l,phi)=>fotoelectrico.foton(l)-phi,
  // Corriente relativa a la de saturación con un voltaje V: los electrones salen con energías repartidas entre 0 y la máxima.
  corriente(V,l,phi,I){const E=fotoelectrico.energia(l,phi);return E<=0?0:V>=0?I:V<=-E?0:I*(1+V/E)**2}
}
laboratorio('fotoelectrico',{
  titulo:'¿Qué luz arranca electrones?',
  texto:'Corriente entre dos placas al iluminar un metal, según el voltaje. Metales: 1, cesio; 2, sodio; 3, calcio; 4, cinc; 5, oro. Curva simplificada: los electrones salen con energías repartidas por igual en velocidad.',
  fichas:['F13.01'],
  probar:['Con sodio, aumenta la longitud de onda. ¿Cuándo se corta la corriente?','Sube la intensidad. ¿Cambia el voltaje que frena a todos los electrones?','¿Algún color visible (400 a 700 nm) arranca electrones del cinc?'],
  modelo:fotoelectrico,
  montar(host){
    simple(host,{m:['Metal',1,5,1,2,''],l:['Longitud de onda',150,700,5,400,'nm'],I:['Intensidad',.1,2,.1,1,'']},v=>{
      const [nombre,phi]=fotoelectrico.metales[v.m-1],E=fotoelectrico.energia(v.l,phi),f=x=>fotoelectrico.corriente(x,v.l,phi,v.I)
      return grafica({x:[-7,3],y:[0,2.2],ejeX:'voltaje entre las placas (V)',ejeY:'corriente (relativa)',titulo:'Corriente fotoeléctrica según el voltaje',series:[{puntos:puntos(-7,3,f,500)}],marcas:E>0?[{x:-E,y:0,texto:'se frenan todos'}]:[]})+
        datos([['Metal',nombre+', '+cifra(phi)+' eV'],['Cada fotón',cifra(fotoelectrico.foton(v.l))+' eV'],['Electrones más rápidos',E>0?cifra(E)+' eV':'no sale ninguno'],['Umbral',cifra(1239.841984/phi)+' nm']])
    })
  }
})

// ---------- Doble rendija, electrón a electrón ----------
const rendijas2={
  // Densidad relativa en la pantalla, con x en unidades de la separación entre franjas. cociente = separación / anchura de las rendijas.
  P(x,cociente,visibilidad){const a=Math.PI*x/cociente,s=Math.abs(a)<1e-9?1:Math.sin(a)/a;return s*s*(1+visibilidad*Math.cos(2*Math.PI*x))/2},
  // n impactos entre -L y L por rechazo.
  impactos(n,cociente,vis,semilla,L=5){const r=azar(semilla),q=[];while(q.length<n){const x=L*(2*r()-1);if(r()<rendijas2.P(x,cociente,vis))q.push([x,r()])}return q}
}
laboratorio('electron-a-electron',{
  titulo:'¿Cómo salen franjas de partículas sueltas?',
  texto:'Impactos de electrones lanzados de uno en uno contra dos rendijas. El control del camino dice cuánto sabemos del camino que sigue cada uno: 0, nada; 1, todo.',
  fichas:['F13.02'],
  probar:['Empieza con 20 electrones y sube. ¿Cuándo se ven franjas?','Con 3000, sube la información del camino. ¿Qué les pasa a las franjas?','Cambia de intento. ¿Qué se repite y qué no?'],
  modelo:rendijas2,
  montar(host){
    simple(host,{n:['Electrones',10,4000,10,500,''],d:['Información del camino',0,1,.05,0,''],s:['Intento',1,30,1,1,'']},v=>{
      const V=Math.sqrt(1-v.d*v.d),q=rendijas2.impactos(v.n,4,V,v.s),N=50,h=Array(N).fill(0);for(const [x] of q)h[Math.min(N-1,Math.floor((x+5)/10*N))]++
      let punto='';for(const [x,y] of q)punto+=`M${(280+50*x).toFixed(1)} ${(12+130*y).toFixed(1)}h1.6v1.6h-1.6z`
      const m=Math.max(...h);let barras='';h.forEach((k,i)=>{if(k){const a=95*k/m;barras+=`M${30+10*i} ${260}v${-a.toFixed(1)}h9v${a.toFixed(1)}z`}})
      return esquema({alto:285,titulo:'Impactos en la pantalla e histograma',piezas:[['trazo','M30 10h500v135h-500z',{color:'var(--gris)'}],['trazo',punto,{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],['trazo',barras,{color:'var(--c2)',relleno:'var(--c2)',grosor:1}],['linea',30,260,530,260,{color:'var(--gris)'}],['texto',280,280,'cuántos llegan a cada franja']]})+
        datos([['Electrones',String(v.n)],['Visibilidad de las franjas',cifra(V)]])
    })
  }
})

// ---------- Pozo finito ----------
const pozo1={
  // Niveles de un electrón en un pozo de anchura L (nm) y profundidad V (eV), con z = kL/2 y z·tan z = raíz(z0² - z²) o -z·cot z.
  niveles(L,V){
    const z0=L/2*Math.sqrt(V/C2),n=Math.floor(2*z0/Math.PI)+1,E=[]
    for(let i=0;i<n;i++){
      // La fase z + acos(z/z0) crece de π/2 a z0: el nivel i está donde vale (i+1)·π/2.
      let a=0,b=z0;for(let k=0;k<100;k++){const z=(a+b)/2;if(z-Math.acos(z/z0)<i*Math.PI/2)a=z;else b=z}
      const z=(a+b)/2;E.push(C2*(2*z/L)**2)
    }
    return E
  },
  infinito:(L,n)=>C2*(n*Math.PI/L)**2,
  // Función de onda sin normalizar, de altura máxima 1.
  onda(x,E,i,L,V){const k=Math.sqrt(E/C2),q=Math.sqrt(Math.max(0,(V-E)/C2)),z=Math.abs(x),s=i%2&&x<0?-1:1,f=i%2?Math.sin:Math.cos;return z<=L/2?s*f(k*z):s*f(k*L/2)*Math.exp(-q*(z-L/2))}
}
laboratorio('pozo-cuantico',{
  titulo:'¿Cuántos niveles caben en un pozo?',
  texto:'Estados de un electrón atrapado en un pozo. Cada onda está dibujada a la altura de su energía.',
  fichas:['F13.04','F13.05'],
  probar:['Estrecha el pozo. ¿Cuándo queda un solo nivel? ¿Puede quedarse sin ninguno?','Compara el primer nivel con el de paredes infinitas. ¿Cuál está más abajo?','¿Qué ondas se salen más del pozo, las de arriba o las de abajo?'],
  modelo:pozo1,
  montar(host){
    simple(host,{L:['Anchura',.2,3,.05,1,'nm'],V:['Profundidad',.5,10,.1,5,'eV']},v=>{
      const E=pozo1.niveles(v.L,v.V),X=Math.max(1,v.L*.9),sep=E.length>1?Math.min(...E.slice(1).map((e,i)=>e-E[i])):v.V,a=Math.min(.42*sep,v.V*.12),c=['var(--c1)','var(--c2)','var(--c3)']
      return grafica({x:[-X,X],y:[0,v.V*1.18],ejeX:'posición (nm)',ejeY:'energía (eV)',titulo:'Estados de un electrón en un pozo',series:[{puntos:[[-X,v.V],[-v.L/2,v.V],[-v.L/2,0],[v.L/2,0],[v.L/2,v.V],[X,v.V]],color:'var(--gris)'},...E.map((e,i)=>({puntos:puntos(-X,X,x=>e+a*pozo1.onda(x,e,i,v.L,v.V),300),color:c[i%3]}))]})+
        datos([['Niveles',String(E.length)],['El más bajo',cifra(E[0])+' eV'],['Con paredes infinitas',cifra(pozo1.infinito(v.L,1))+' eV'],['Salto al segundo',E.length>1?cifra(E[1]-E[0])+' eV':'no hay segundo']])
    })
  }
})

// ---------- Túnel ----------
const tunel={
  // Probabilidad exacta de atravesar una barrera cuadrada, con la masa en masas del electrón.
  T(E,V,a,m=1){
    const c=C2/m,d=E-V;if(Math.abs(d)<1e-9)return 1/(1+V*a*a/(4*c))
    if(d<0){const s=Math.sinh(Math.min(300,Math.sqrt(-d/c)*a));return 1/(1+V*V*s*s/(4*E*(V-E)))}
    const s=Math.sin(Math.sqrt(d/c)*a);return 1/(1+V*V*s*s/(4*E*d))
  }
}
laboratorio('tunel',{
  titulo:'¿Cuántos atraviesan la pared?',
  texto:'Probabilidad de que una partícula pase una barrera, según su energía. La escala vertical es logarítmica: subir una unidad es multiplicar por diez. Para un protón, la masa es 1836.',
  fichas:['F13.05'],
  probar:['Duplica el grosor de la barrera. ¿Se reduce a la mitad la probabilidad?','Con una masa de 1, ¿qué pasa cuando la energía supera la barrera?','Compara masas de 1 y de 10.'],
  modelo:tunel,
  montar(host){
    simple(host,{E:['Energía',.1,10,.1,2,'eV'],V:['Altura de la barrera',.5,8,.1,4,'eV'],a:['Grosor',.05,1,.05,.4,'nm'],m:['Masa',1,20,1,1,'electrones']},v=>{
      const t=tunel.T(v.E,v.V,v.a,v.m),f=E=>Math.max(-12,Math.log10(tunel.T(E,v.V,v.a,v.m)))
      return grafica({x:[0,10],y:[-12,.5],ejeX:'energía (eV)',ejeY:'logaritmo decimal de la probabilidad',titulo:'Probabilidad de atravesar una barrera',series:[{puntos:puntos(.02,10,f,600),nombre:'cuántica'},{puntos:[[v.V,-12],[v.V,.5]],raya:true,color:'var(--gris)',nombre:'altura de la barrera'}],marcas:[{x:v.E,y:f(v.E)}]})+
        datos([['Probabilidad',t>=1e-3?cifra(100*t)+' %':t>1e-15?'1 de cada '+Number((1/t).toPrecision(2)).toLocaleString('es-ES'):'casi nula'],['Según Newton',v.E>v.V?'pasan todas':'no pasa ninguna'],['La onda se divide entre e cada',v.E<v.V?cifra(1/Math.sqrt((v.V-v.E)*v.m/C2))+' nm':'no se apaga']])
    })
  }
})

// ---------- Filtros y medidas ----------
const filtros={
  // Parte de los fotones polarizados a 0 grados que atraviesa n filtros intermedios igualmente repartidos y uno final a un ángulo dado.
  pasan:(n,final)=>Math.cos(final/(n+1)*Math.PI/180)**(2*(n+1))
}
laboratorio('filtros',{
  titulo:'¿Cómo pasa más luz poniendo más filtros?',
  texto:'Fotones polarizados en vertical llegan a una fila de filtros, cada uno un poco más girado que el anterior, hasta el último. La raya azul es el eje de cada filtro.',
  fichas:['F13.07'],
  probar:['Con el último a 90 grados y ninguno intermedio, ¿cuántos pasan?','Ve añadiendo filtros. ¿A qué número se acerca lo que pasa?','Con el último a 45 grados, ¿también ayuda poner intermedios?'],
  modelo:filtros,
  montar(host){
    simple(host,{n:['Filtros intermedios',0,12,1,1,''],g:['Ángulo del último',0,90,5,90,'°']},v=>{
      const k=v.n+1,pz=[['flecha',18,150,18,70,'',{color:'var(--c2)'}]],paso=480/k
      for(let i=1;i<=k;i++){const x=40+paso*i-paso/2+10,a=(v.g*i/k)*Math.PI/180,R=Math.min(34,paso*.42),I=Math.cos(v.g/k*Math.PI/180)**(2*i);pz.push(['circulo',x,110,R,{color:'var(--gris)'}],['linea',x-R*Math.sin(a),110+R*Math.cos(a),x+R*Math.sin(a),110-R*Math.cos(a),{color:'var(--c1)',grosor:3}],['trazo',`M${(x-R*.6).toFixed(1)} 215h${(R*1.2).toFixed(1)}v${(-55*I).toFixed(1)}h${(-R*1.2).toFixed(1)}z`,{color:'var(--c2)',relleno:'var(--c2)'}])}
      pz.push(['texto',280,240,'luz que queda tras cada filtro'],['texto',280,30,'eje de cada filtro'])
      const p=filtros.pasan(v.n,v.g)
      return esquema({alto:250,titulo:'Fotones a través de varios polarizadores',piezas:pz})+datos([['Atraviesan todo',p<1e-9?'ninguno':cifra(100*p)+' %'],['Sin los intermedios',filtros.pasan(0,v.g)<1e-9?'ninguno':cifra(100*filtros.pasan(0,v.g))+' %'],['Giro en cada filtro',cifra(v.g/k)+'°']])
    })
  }
})

// ---------- Orbitales del hidrógeno ----------
const orbital={
  lista:[['1s',1,0],['2s',2,0],['2p',2,1],['3s',3,0],['3p',3,1],['3d',3,2],['4s',4,0],['4p',4,1],['4d',4,2],['4f',4,3]],
  // Polinomio de Laguerre generalizado por recurrencia.
  laguerre(k,a,x){let p=1,q=1+a-x;if(k===0)return 1;for(let i=1;i<k;i++)[p,q]=[q,((2*i+1+a-x)*q-(i+a)*p)/(i+1)];return q},
  // Parte radial normalizada, con r en radios de Bohr.
  R(n,l,r){const f=m=>{let s=1;for(let i=2;i<=m;i++)s*=i;return s},x=2*r/n;return Math.sqrt((2/n)**3*f(n-l-1)/(2*n*f(n+l)))*Math.exp(-x/2)*x**l*orbital.laguerre(n-l-1,2*l+1,x)},
  // Parte angular con m = 0: polinomios de Legendre normalizados.
  Y(l,c){return Math.sqrt((2*l+1)/(4*Math.PI))*[1,c,(3*c*c-1)/2,(5*c**3-3*c)/2][l]},
  media:(n,l)=>(3*n*n-l*(l+1))/2
}
laboratorio('orbitales',{
  titulo:'¿Qué forma tiene un átomo de hidrógeno?',
  texto:'Corte de la nube de probabilidad del electrón, con el núcleo en el centro. El color indica el signo de la onda. Orbitales: 1, 1s; 2, 2s; 3, 2p; 4, 3s; 5, 3p; 6, 3d; 7, 4s; 8, 4p; 9, 4d; 10, 4f.',
  fichas:['F13.09'],
  probar:['Pasa del 1s al 2s y al 3s. ¿Cuántas esferas vacías hay en cada uno?','Compara 2s y 2p. ¿En cuál puede estar el electrón en el núcleo?','¿Cuántos lóbulos tiene el 4f?'],
  modelo:orbital,
  montar(host){
    simple(host,{k:['Orbital',1,10,1,3,'']},v=>{
      const [nombre,n,l]=orbital.lista[v.k-1],W=2.1*n*n+2.5,N=75,q=4,niveles=[[],[],[],[],[],[]];let max=0
      const val=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5-N/2)/(N/2)*W,z=(N/2-j-.5)/(N/2)*W,r=Math.hypot(x,z)||1e-9,f=orbital.R(n,l,r)*orbital.Y(l,z/r);val.push(f);max=Math.max(max,Math.abs(f)*Math.sqrt(r))}
      // Tres intensidades por signo; se dibuja la amplitud por la raíz del radio para que se vean también las zonas externas.
      const d=['','','','','',''];val.forEach((f,p)=>{const i=p%N,j=(p-i)/N,r=Math.hypot((i+.5-N/2)/(N/2)*W,(N/2-j-.5)/(N/2)*W),a=Math.abs(f)*Math.sqrt(r)/max,b=a>.62?2:a>.3?1:a>.1?0:-1;for(let c=0;c<=b;c++)d[(f<0?3:0)+c]+=`M${130+i*q} ${5+j*q}h${q}v${q}h-${q}z`})
      const D=puntos(0,W*1.15,r=>(r*orbital.R(n,l,r))**2,300)
      return esquema({alto:310,titulo:'Corte del orbital '+nombre,piezas:[...d.map((t,i)=>['trazo',t||'M0 0',{color:'none',relleno:i<3?'var(--c1)':'var(--c2)'}]),['circulo',280,155,2.5,{color:'var(--tinta)',relleno:'var(--tinta)'}]]})+
        grafica({x:[0,W*1.15],y:[0,Math.max(...D.map(p=>p[1]))*1.1],ejeX:'distancia al núcleo (radios de Bohr)',ejeY:'probabilidad',titulo:'Distancia al núcleo',series:[{puntos:D}],alto:190})+
        datos([['Orbital',nombre],['Energía',cifra(-13.6057/n**2)+' eV'],['Distancia media',cifra(orbital.media(n,l))+' radios de Bohr'],['Capas vacías',`${n-l-1} esféricas y ${l} angulares`]])
    })
  }
})

// ---------- Prueba de Bell ----------
const bell={
  E:(a,b)=>Math.cos(2*(a-b)*Math.PI/180),
  S:(a,a2,b,b2)=>bell.E(a,b)-bell.E(a,b2)+bell.E(a2,b)+bell.E(a2,b2),
  // Simulación: n parejas para cada combinación de filtros. Con plan = true, cada pareja lleva una polarización fijada de antemano.
  simula(ang,n,plan,semilla){
    const r=azar(semilla),media=(a,b)=>{let s=0;for(let i=0;i<n;i++){if(plan){const l=180*r(),f=x=>Math.cos(2*(x-l)*Math.PI/180)>=0?1:-1;s+=f(a)*f(b)}else s+=r()<(1+bell.E(a,b))/2?1:-1}return s/n},[a,a2,b,b2]=ang
    const e=[media(a,b),media(a,b2),media(a2,b),media(a2,b2)];return {e,S:e[0]-e[1]+e[2]+e[3]}
  }
}
laboratorio('bell',{
  titulo:'¿Llevaban la respuesta escrita?',
  texto:'Parejas de fotones entrelazados medidas con dos filtros a cada lado. Se compara con parejas que llevan un plan acordado. Ningún plan puede dar más de 2, salvo por azar con pocas parejas.',
  fichas:['F13.12'],
  probar:['Con los ángulos del principio, ¿cuánto vale S en cada caso?','Cambia los ángulos. ¿Encuentras alguno que pase de 2,83?','Con 20 parejas, cambia de intento. ¿Te fiarías del resultado?'],
  modelo:bell,
  montar(host){
    simple(host,{a2:['Segundo filtro de Ana',0,90,2.5,45,'°'],b:['Primer filtro de Blas',0,90,2.5,22.5,'°'],b2:['Segundo filtro de Blas',0,90,2.5,67.5,'°'],n:['Parejas por combinación',20,5000,20,1000,''],s:['Intento',1,30,1,1,'']},v=>{
      const A=[0,v.a2,v.b,v.b2],q=bell.simula(A,v.n,false,v.s),p=bell.simula(A,v.n,true,v.s+100),X=s=>280+75*s,fila=(y,s,t,c)=>[['linea',X(0),y,X(s),y,{color:c,grosor:22}],['texto',60,y+5,t]]
      return esquema({alto:190,titulo:'Valor de S medido y límite de Bell',piezas:[['linea',X(-3),150,X(3),150,{color:'var(--gris)'}],['linea',X(2),20,X(2),150,{color:'var(--tinta)',raya:true}],['linea',X(-2),20,X(-2),150,{color:'var(--tinta)',raya:true}],['linea',X(0),20,X(0),150,{color:'var(--gris)',grosor:1}],...fila(55,q.S,'','var(--c1)'),...fila(110,p.S,'','var(--c2)'),['texto',X(-2),170,'−2'],['texto',X(0),170,'0'],['texto',X(2),170,'2'],['texto',X(3),170,'S'],['texto',X(0)+4,38,'entrelazados',{ancla:'start'}],['texto',X(0)+4,93,'con plan acordado',{ancla:'start'}]]})+
        datos([['S, entrelazados',cifra(q.S)],['S, con plan',cifra(p.S)],['Predicción cuántica',cifra(bell.S(...A))],['Error por azar','± '+cifra(Math.sqrt(q.e.reduce((s,e)=>s+1-e*e,0)/v.n))]])
    })
  }
})
