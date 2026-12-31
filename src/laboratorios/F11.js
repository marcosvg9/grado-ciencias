// Laboratorios de electromagnetismo. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F11.mjs).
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
// Permeabilidad del vacío (T·m/A) y constante de Coulomb en V·m por nanoculombio.
const MU0=4e-7*Math.PI,KE=8.98755

// ---------- Campo y potencial de dos cargas ----------
const cargas={
  // Cargas en nC, en (−d/2, 0) y (d/2, 0), con distancias en metros. Campo en V/m y potencial en V.
  campo(q1,q2,d,x,y){
    let Ex=0,Ey=0,V=0
    for(const [q,a] of [[q1,-d/2],[q2,d/2]]){if(!q)continue;const r=Math.hypot(x-a,y);V+=KE*q/r;Ex+=KE*q*(x-a)/r**3;Ey+=KE*q*y/r**3}
    return {Ex,Ey,V,E:Math.hypot(Ex,Ey)}
  },
  // Línea de campo desde un punto, a pasos de h metros (Runge-Kutta de orden 2). sentido: 1 a favor del campo.
  linea(q1,q2,d,x,y,sentido,h=.02,lejos=9){
    const p=[[x,y]],u=(a,b)=>{const c=this.campo(q1,q2,d,a,b);return c.E?[sentido*c.Ex/c.E,sentido*c.Ey/c.E]:null}
    for(let i=0;i<4000;i++){
      const a=u(x,y);if(!a)break
      const b=u(x+a[0]*h/2,y+a[1]*h/2);if(!b)break
      x+=b[0]*h;y+=b[1]*h;p.push([x,y])
      if(Math.hypot(x,y)>lejos||Math.min(Math.hypot(x+d/2,y),Math.hypot(x-d/2,y))<.05)break
    }
    return p
  },
  // Segmentos de la equipotencial de valor V en un rectángulo, casilla a casilla, con interpolación en los lados.
  equipotencial(q1,q2,d,V,ancho,alto,paso=.08){
    const nx=Math.ceil(ancho/paso),ny=Math.ceil(alto/paso),X=i=>-ancho/2+i*ancho/nx,Y=j=>-alto/2+j*alto/ny
    const v=Array.from({length:nx+1},(_,i)=>Array.from({length:ny+1},(_,j)=>this.campo(q1,q2,d,X(i),Y(j)).V-V)),s=[]
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
      const e=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],c=[]
      for(let k=0;k<4;k++){const [a,b]=e[k],[m,n]=e[(k+1)%4],p=v[a][b],q=v[m][n];if(p<0!==q<0){const t=p/(p-q);c.push([X(a)+t*(X(m)-X(a)),Y(b)+t*(Y(n)-Y(b))])}}
      for(let k=0;k+1<c.length;k+=2)s.push([c[k],c[k+1]])
    }
    return s
  }
}
laboratorio('cargas',{
  titulo:'El campo de dos cargas',
  texto:'Las líneas de campo salen de las cargas positivas y entran en las negativas. Las curvas a trazos unen puntos con el mismo potencial, a 5, 10, 20, 40 y 80 voltios de cada signo. El punto P es tu carga de prueba.',
  fichas:['F11.01','F11.02','F11.03'],
  probar:['¿Qué ángulo forman siempre las líneas de campo y las equipotenciales?','Con dos cargas iguales, lleva P al centro. ¿Es cero el campo? ¿Y el potencial?','Con cargas opuestas, repite la pregunta.','Pon 4 y −1. ¿Hay algún sitio, sobre el eje, donde el campo sea cero?'],
  modelo:cargas,
  montar(host){
    simple(host,{q1:['Carga de la izquierda',-5,5,.5,2,'nC'],q2:['Carga de la derecha',-5,5,.5,-2,'nC'],d:['Separación',.5,3,.1,2,'m'],x:['Posición horizontal de P',-2.6,2.6,.05,0,'m'],y:['Posición vertical de P',-1.4,1.4,.05,.8,'m']},v=>{
      const E=100,sx=x=>280+E*x,sy=y=>155-E*y,den=(x,y)=>Math.abs(x)<=2.75&&Math.abs(y)<=1.5,piezas=[]
      const camino=ps=>{let s='',dentro=false;for(const [x,y] of ps){if(den(x,y)){s+=(dentro?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);dentro=true}else dentro=false}return s}
      for(const V of [5,10,20,40,80])for(const s of [1,-1]){
        const t=cargas.equipotencial(v.q1,v.q2,v.d,s*V,5.5,3).map(([a,b])=>`M${sx(a[0]).toFixed(1)} ${sy(a[1]).toFixed(1)}L${sx(b[0]).toFixed(1)} ${sy(b[1]).toFixed(1)}`).join('')
        if(t)piezas.push(['trazo',t,{color:'var(--gris)',raya:true,grosor:1.2}])
      }
      // Las líneas nacen en la carga mayor. Si la otra tiene el mismo signo, también nacen en ella.
      const q=[v.q1,v.q2],mayor=Math.abs(v.q1)>=Math.abs(v.q2)?0:1,max=Math.abs(q[mayor])
      for(const i of [mayor,1-mayor]){
        if(!q[i]||(i!==mayor&&q[0]*q[1]<0))continue
        const n=Math.max(2,Math.round(16*Math.abs(q[i])/max)),a=(i?1:-1)*v.d/2
        for(let k=0;k<n;k++){
          const g=(k+.5)*2*Math.PI/n,l=cargas.linea(v.q1,v.q2,v.d,a+.09*Math.cos(g),.09*Math.sin(g),Math.sign(q[i])),c=camino(l)
          if(!c)continue
          piezas.push(['trazo',c,{color:'var(--c1)',grosor:1.5}])
          const j=Math.min(28,l.length-6);if(j>2&&den(...l[j])){const [A,B]=q[i]>0?[l[j],l[j+4]]:[l[j+4],l[j]];piezas.push(['flecha',sx(A[0]),sy(A[1]),sx(B[0]),sy(B[1]),'',{color:'var(--c1)'}])}
        }
      }
      q.forEach((c,i)=>{if(!c)return;const x=sx((i?1:-1)*v.d/2),k=c>0?'var(--c2)':'var(--c3)';piezas.push(['circulo',x,155,9,{color:k,relleno:k}],['linea',x-5,155,x+5,155,{color:'var(--papel)',grosor:2}]);if(c>0)piezas.push(['linea',x,150,x,160,{color:'var(--papel)',grosor:2}])})
      const c=cargas.campo(v.q1,v.q2,v.d,v.x,v.y),X=sx(v.x),Y=sy(v.y),encima=!isFinite(c.E)
      piezas.push(['circulo',X,Y,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',X-12,Y-10,'P'])
      if(!encima&&c.E>.01){const l=Math.min(60,15+c.E);piezas.push(['flecha',X,Y,X+l*c.Ex/c.E,Y-l*c.Ey/c.E,'',{color:'var(--tinta)'}])}
      return esquema({alto:310,titulo:'Líneas de campo y equipotenciales de dos cargas',piezas})+
        datos(encima?[['Punto P','está encima de una carga']]:[['Campo en P',cifra(c.E)+' V/m'],['Dirección',c.E>1e-6?cifra(Math.atan2(c.Ey,c.Ex)*180/Math.PI)+'°':'sin dirección'],['Potencial en P',cifra(c.V)+' V'],['Energía de 1 nC en P',cifra(c.V)+' nJ']])
    })
  }
})

// ---------- Carga y descarga de un condensador ----------
const rc={
  // Fuente V (voltios), resistencia R (ohmios), capacidad C (faradios). A los t1 segundos se quita la fuente.
  v(t,V,R,C,t1){const T=R*C;return t<=t1?V*(1-Math.exp(-t/T)):V*(1-Math.exp(-t1/T))*Math.exp(-(t-t1)/T)},
  // Corriente en amperios, positiva al cargar.
  i(t,V,R,C,t1){return ((t<=t1?V:0)-this.v(t,V,R,C,t1))/R},
  // Al terminar la carga: energía guardada, calor en la resistencia y trabajo de la fuente, en julios.
  energia(V,R,C,t1){const f=this.v(t1,V,R,C,t1);return {guarda:C*f*f/2,calor:C*V*V/2*(1-Math.exp(-2*t1/(R*C))),fuente:C*f*V}}
}
laboratorio('rc',{
  titulo:'Llenar y vaciar un condensador',
  texto:'Una pila carga un condensador a través de una resistencia. Al cabo de un tiempo la pila se cambia por un cable, y el condensador se vacía por la misma resistencia.',
  fichas:['F11.04','F11.05'],
  probar:['¿Qué parte del voltaje tiene tras un tiempo igual a RC?','Dobla la resistencia y reduce la capacidad a la mitad. ¿Cambia el tiempo?','Deja que se cargue del todo. ¿Cuánta energía se pierde en la resistencia, comparada con la guardada? ¿Depende de R?'],
  modelo:rc,
  montar(host){
    simple(host,{V:['Pila',1,24,.5,9,'V'],R:['Resistencia',10,100,1,47,'kΩ'],C:['Capacidad',10,500,10,100,'μF'],t1:['Tiempo conectado',1,50,.5,25,'s']},v=>{
      const a=[v.V,v.R*1e3,v.C*1e-6,v.t1],T=a[1]*a[2],e=rc.energia(...a),marca=T<v.t1
      return grafica({x:[0,60],y:[0,v.V*1.1],ejeX:'tiempo (s)',ejeY:'voltaje del condensador (V)',titulo:'Voltaje del condensador',series:[{puntos:puntos(0,60,t=>rc.v(t,...a),1200)},{puntos:[[v.t1,0],[v.t1,v.V*1.1]],color:'var(--gris)',raya:true}],marcas:marca?[{x:T,y:rc.v(T,...a),texto:'RC',color:'var(--c2)'}]:[]})+
        grafica({x:[0,60],y:[-v.V/v.R*1100,v.V/v.R*1100],ejeX:'tiempo (s)',ejeY:'corriente (μA)',titulo:'Corriente por la resistencia',series:[{puntos:puntos(0,60,t=>1e6*rc.i(t,...a),1200),color:'var(--c2)'}],alto:180})+
        datos([['Tiempo RC',cifra(T)+' s'],['Voltaje al desconectar',cifra(rc.v(v.t1,...a))+' V'],['Energía guardada',cifra(e.guarda*1e3)+' mJ'],['Calor al cargarlo',cifra(e.calor*1e3)+' mJ']])
    })
  }
})

// ---------- Un protón en campos eléctrico y magnético ----------
const lorentz={
  QM:9.5788e7, // carga entre masa del protón, C/kg
  // B sale del papel y E va hacia arriba. El protón parte del origen hacia la derecha con velocidad v (SI).
  en(t,v,E,B){
    const w=this.QM*B,u=E/B
    return {x:u*t+(v-u)/w*Math.sin(w*t),y:(v-u)/w*(Math.cos(w*t)-1),vx:u+(v-u)*Math.cos(w*t),vy:-(v-u)*Math.sin(w*t)}
  }
}
laboratorio('lorentz',{
  titulo:'Un protón entre dos campos',
  texto:'El campo magnético sale del papel hacia ti y el eléctrico va hacia arriba. El protón entra hacia la derecha. El dibujo cubre cuatro vueltas y cambia de escala para que quepa.',
  fichas:['F11.06'],
  probar:['Quita el campo eléctrico. ¿Depende el tiempo de una vuelta de la velocidad?','Busca una combinación en la que el protón vaya recto. ¿Qué relación hay entre v, E y B?','Con los dos campos, ¿hacia dónde se desplaza en promedio? ¿Es la dirección del campo eléctrico?'],
  modelo:lorentz,
  montar(host){
    simple(host,{v:['Velocidad de entrada',0,300,5,100,'km/s'],E:['Campo eléctrico',0,20,.5,2,'kV/m'],B:['Campo magnético',50,500,10,100,'mT']},v=>{
      const a=[v.v*1e3,v.E*1e3,v.B/1e3],T=2*Math.PI/(lorentz.QM*a[2]),u=a[1]/a[2],n=800
      const p=Array.from({length:n+1},(_,i)=>{const q=lorentz.en(4*T*i/n,...a);return [q.x*100,q.y*100]}) // en cm
      const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
      const E=Math.min(480/Math.max(x1-x0,.5),190/Math.max(y1-y0,.5)),sx=x=>280+E*(x-(x0+x1)/2),sy=y=>130-E*(y-(y0+y1)/2)
      const barra=[50,20,10,5,2,1,.5,.2,.1].find(b=>b*E<=130),piezas=[]
      for(let x=40;x<560;x+=60)for(let y=40;y<250;y+=60)piezas.push(['circulo',x,y,1.6,{color:'var(--gris)',relleno:'var(--gris)'}])
      if(v.E)piezas.push(['flecha',22,150,22,100,'',{color:'var(--c2)'}],['texto',24,172,'E',{color:'var(--c2)'}])
      piezas.push(['trazo',p.map((q,i)=>(i?'L':'M')+sx(q[0]).toFixed(1)+' '+sy(q[1]).toFixed(1)).join(''),{color:'var(--c1)',grosor:2.5}],['circulo',sx(0),sy(0),5,{color:'var(--c2)',relleno:'var(--c2)'}],
        ['linea',40,268,40+barra*E,268,{color:'var(--tinta)',grosor:2}],['texto',40+barra*E+34,273,cifra(barra)+' cm'])
      return esquema({alto:285,titulo:'Trayectoria de un protón en campos eléctrico y magnético',piezas})+
        datos([['Tiempo de una vuelta',cifra(T*1e9)+' ns'],['Radio de giro',cifra(Math.abs(a[0]-u)/(lorentz.QM*a[2])*100)+' cm'],['Velocidad media',cifra(u/1e3)+' km/s'],['Va recto si entra a',cifra(u/1e3)+' km/s']])
    })
  }
})

// ---------- Campo en el eje de una bobina ----------
const bobina={
  // N vueltas repartidas en una longitud L, de radio R (metros), con I amperios. Campo en teslas a z del centro.
  B(z,N,L,R,I){const f=s=>s/Math.hypot(s,R);return MU0*N*I/(2*L)*(f(z+L/2)-f(z-L/2))},
  larga:(N,L,I)=>MU0*N*I/L
}
laboratorio('bobina',{
  titulo:'¿Cuándo es larga una bobina?',
  texto:'La fórmula del solenoide supone una bobina infinita. Aquí se compara con el campo exacto en el eje de una bobina de verdad.',
  fichas:['F11.07','F11.10'],
  probar:['¿Cuánto vale el campo en la boca de una bobina larga, comparado con el centro?','Haz la bobina muy corta y ancha. ¿Cuánto se equivoca la fórmula?','Dobla la longitud sin cambiar las vueltas. ¿Qué le pasa al campo?'],
  modelo:bobina,
  montar(host){
    simple(host,{N:['Vueltas',50,1000,10,400,''],L:['Longitud',2,60,1,30,'cm'],R:['Radio',1,20,.5,3,'cm'],I:['Corriente',.5,10,.5,2,'A']},v=>{
      const a=[v.N,v.L/100,v.R/100,v.I],B=z=>1e3*bobina.B(z/100,...a),inf=1e3*bobina.larga(a[0],a[1],a[3]),top=1.12*inf
      const banda={puntos:[[-v.L/2,0],[-v.L/2,top],[v.L/2,top],[v.L/2,0]],color:'var(--gris)',raya:true,nombre:'extremos de la bobina'}
      return grafica({x:[-50,50],y:[0,top],ejeX:'distancia al centro (cm)',ejeY:'campo en el eje (mT)',titulo:'Campo en el eje de una bobina',series:[{puntos:puntos(-50,50,B,600),nombre:'campo exacto'},{puntos:[[-50,inf],[50,inf]],nombre:'bobina infinita',color:'var(--c2)',raya:true},banda]})+
        datos([['Campo en el centro',cifra(B(0))+' mT'],['Bobina infinita',cifra(inf)+' mT'],['La fórmula se pasa un',cifra(100*(inf/B(0)-1))+' %'],['En la boca',cifra(100*B(v.L/2)/B(0))+' % del centro']])
    })
  }
})

// ---------- Un imán que atraviesa una espira ----------
const iman={
  // Imán pequeño de momento m (A·m²) en el eje, a z metros del centro de una bobina plana de radio a.
  flujo:(z,m,a)=>MU0*m*a*a/(2*Math.hypot(a,z)**3),
  // Voltaje de N vueltas en el instante t si el imán pasa por el centro en t = 0 a velocidad v.
  fem(t,m,a,N,v){const z=v*t;return N*1.5*MU0*m*a*a*z*v/Math.hypot(a,z)**5}
}
laboratorio('iman',{
  titulo:'Un imán atraviesa una bobina',
  texto:'Un imán pequeño pasa por el centro de una bobina plana a velocidad constante. Arriba, el flujo que la atraviesa. Abajo, el voltaje inducido.',
  fichas:['F11.08'],
  probar:['¿Cuánto vale el voltaje justo cuando el flujo es máximo? ¿Por qué?','Dobla la velocidad. ¿Qué le pasa al pico, y qué a la duración?','¿Cambia el área de cada pulso con la velocidad?'],
  modelo:iman,
  montar(host){
    simple(host,{v:['Velocidad del imán',.5,4,.1,1,'m/s'],a:['Radio de la bobina',1,5,.1,2,'cm'],N:['Vueltas',10,1000,10,200,''],m:['Fuerza del imán',.1,3,.1,1,'A·m²']},v=>{
      const a=v.a/100,F=t=>1e6*iman.flujo(v.v*t/1e3,v.m,a),V=t=>1e3*iman.fem(t/1e3,v.m,a,v.N,v.v),tp=a/2/v.v*1e3,P=V(tp)
      return grafica({x:[-60,60],y:[0,F(0)*1.1],ejeX:'tiempo (ms)',ejeY:'flujo por vuelta (μWb)',titulo:'Flujo magnético en la bobina',series:[{puntos:puntos(-60,60,F,800)}],alto:190})+
        grafica({x:[-60,60],y:[-P*1.15,P*1.15],ejeX:'tiempo (ms)',ejeY:'voltaje (mV)',titulo:'Voltaje inducido',series:[{puntos:puntos(-60,60,V,800),color:'var(--c2)'}],alto:220})+
        datos([['Voltaje máximo',cifra(P)+' mV'],['Entre los dos picos',cifra(2*tp)+' ms'],['Flujo máximo por vuelta',cifra(F(0))+' μWb'],['Área de cada pulso',cifra(v.N*F(0)/1e3)+' mV·s']])
    })
  }
})

// ---------- Circuito RLC en serie con corriente alterna ----------
const rlc={
  // R en Ω, L en H, C en F, f en Hz, V eficaz. phi es el adelanto del voltaje sobre la corriente.
  en(f,R,L,C,V){const w=2*Math.PI*f,XL=w*L,XC=1/(w*C),Z=Math.hypot(R,XL-XC),I=V/Z;return {XL,XC,Z,I,phi:Math.atan2(XL-XC,R),P:I*I*R}},
  f0:(L,C)=>1/(2*Math.PI*Math.sqrt(L*C)),
  Q:(R,L,C)=>Math.sqrt(L/C)/R
}
laboratorio('rlc',{
  titulo:'Sintonizar un circuito',
  texto:'Una fuente alterna de 10 V eficaces alimenta una resistencia, una bobina y un condensador en serie.',
  fichas:['F11.09'],
  probar:['Busca la frecuencia con más corriente. ¿Qué desfase hay entonces?','En la resonancia, compara el voltaje de la bobina con el de la fuente.','Por debajo de la resonancia, ¿quién va por delante, el voltaje o la corriente?'],
  modelo:rlc,
  montar(host){
    simple(host,{f:['Frecuencia',50,2000,5,300,'Hz'],R:['Resistencia',2,100,1,20,'Ω'],L:['Bobina',5,100,1,25,'mH'],C:['Condensador',1,20,.5,10,'μF']},v=>{
      const p=[v.R,v.L/1e3,v.C/1e6,10],c=rlc.en(v.f,...p),f0=rlc.f0(p[1],p[2]),r=Math.SQRT2,T=1e3/v.f,g=c.phi*180/Math.PI
      return grafica({x:[0,2000],y:[0,1e4/v.R*1.1],ejeX:'frecuencia (Hz)',ejeY:'corriente eficaz (mA)',titulo:'Corriente según la frecuencia',series:[{puntos:puntos(5,2000,f=>1e3*rlc.en(f,...p).I,1600)}],marcas:[{x:v.f,y:1e3*c.I,color:'var(--c2)'}],alto:220})+
        grafica({x:[0,2*T],y:[-1.15,1.15],ejeX:'tiempo (ms)',ejeY:'parte de su máximo',titulo:'Voltaje de la fuente y corriente',series:[{puntos:puntos(0,2*T,t=>Math.sin(2*Math.PI*t/T)),nombre:'voltaje',color:'var(--c1)'},{puntos:puntos(0,2*T,t=>Math.sin(2*Math.PI*t/T-c.phi)),nombre:'corriente',color:'var(--c2)'}],alto:200})+
        datos([['Resonancia',cifra(f0)+' Hz'],['Impedancia',cifra(c.Z)+' Ω'],['Desfase',Math.abs(g)<.5?'casi nulo':cifra(Math.abs(g))+'°, '+(g>0?'voltaje delante':'corriente delante')],['Potencia media',cifra(c.P)+' W'],['En la bobina',cifra(c.I*c.XL)+' V'],['En el condensador',cifra(c.I*c.XC)+' V']])
    })
  }
})

// ---------- Hacia dónde emite una antena ----------
const antena={
  // Antena recta de longitud L (en longitudes de onda), alimentada en el centro. th, ángulo con el hilo.
  F(th,L){const k=Math.PI*L,s=Math.sin(th);return s<1e-9?0:((Math.cos(k*Math.cos(th))-Math.cos(k))/s)**2},
  // Integral de F sobre el ángulo con Simpson, máximo y directividad.
  datos(L){
    const n=2000,h=Math.PI/n;let S=0,max=0,en=0
    for(let i=0;i<=n;i++){const t=i*h,f=this.F(t,L);S+=(i===0||i===n?1:i%2?4:2)*f*Math.sin(t);if(f>max*(1+1e-12)&&t<=Math.PI/2+1e-9){max=f;en=t}}
    S*=h/3
    return {integral:S,max,en,D:2*max/S,R:60*S} // R: ohmios, referidos a la corriente máxima del hilo
  }
}
laboratorio('antena',{
  titulo:'¿Hacia dónde emite una antena?',
  texto:'La antena es un hilo vertical alimentado en el centro. La curva se aleja más del centro donde la emisión es más intensa. En el espacio, la figura completa sale de girarla alrededor del hilo.',
  fichas:['F11.12'],
  probar:['¿Cuánto emite una antena hacia su propia punta?','Compara una antena muy corta con una de media onda. ¿Cambia mucho la forma?','Pasa de una longitud de onda. ¿Qué aparece?'],
  modelo:antena,
  montar(host){
    simple(host,{L:['Longitud de la antena',.05,2,.05,.5,'longitudes de onda'],P:['Potencia emitida',1,100,1,10,'kW'],r:['Distancia, en la mejor dirección',1,100,1,10,'km']},v=>{
      const d=antena.datos(v.L),R=125,cx=280,cy=140,p=[]
      for(let i=0;i<=720;i++){const t=i*Math.PI/360,q=R*antena.F(t<=Math.PI?t:2*Math.PI-t,v.L)/d.max;p.push((i?'L':'M')+(cx+q*Math.sin(t)).toFixed(1)+' '+(cy-q*Math.cos(t)).toFixed(1))}
      const l=10+22*v.L,I=d.D*v.P*1e3/(4*Math.PI*(v.r*1e3)**2),E0=Math.sqrt(2*MU0*299792458*I),g=d.en*180/Math.PI
      return esquema({alto:280,titulo:'Intensidad que emite una antena vertical según la dirección',piezas:[['circulo',cx,cy,R,{color:'var(--gris)',raya:true}],['circulo',cx,cy,R/2,{color:'var(--gris)',raya:true}],['trazo',p.join('')+'Z',{color:'var(--c1)',relleno:'var(--c1)',opacidad:.2,grosor:2.5}],['linea',cx,cy-l,cx,cy+l,{color:'var(--tinta)',grosor:4}],['texto',cx+R+42,cy+5,'máximo',{color:'var(--gris)'}]]})+
        datos([['Dirección de más emisión',cifra(g)+'° con el hilo'],['Ganancia sobre emitir por igual',cifra(d.D)+' veces'],['Intensidad a esa distancia',cifra(I*1e6)+' μW/m²'],['Campo eléctrico máximo',cifra(E0*1e3)+' mV/m']])
    })
  }
})
