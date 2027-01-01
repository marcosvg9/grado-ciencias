// Laboratorios de mecánica analítica. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F05.mjs).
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
const G0=9.80665,GR=Math.PI/180
// Un paso de Runge-Kutta de orden 4 para s' = f(s), con s una lista de números.
function rk4(f,s,h){
  const mas=(a,b,c)=>a.map((v,i)=>v+c*b[i]),a=f(s),b=f(mas(s,a,h/2)),c=f(mas(s,b,h/2)),d=f(mas(s,c,h))
  return s.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))
}
// Estados sucesivos [t, ...s] desde t = 0 hasta T en n pasos.
function historia(f,s,T,n){const h=T/n,l=[[0,...s]];for(let i=1;i<=n;i++){s=rk4(f,s,h);l.push([i*h,...s])}return l}

// ---------- Cuenta en un aro que gira ----------
const aro={
  // Estado [ángulo, velocidad angular]; w, giro del aro; R, radio. Sin rozamiento si b = 0.
  f:(w,R,b=0)=>([q,v])=>[v,(w*w*Math.cos(q)-G0/R)*Math.sin(q)-b*v],
  critica:R=>Math.sqrt(G0/R),
  equilibrio(w,R){const c=G0/(R*w*w);return c<1?Math.acos(c):0},
  // Potencial efectivo por unidad de masa, en J/kg, y función h que se conserva.
  V:(q,w,R)=>-G0*R*Math.cos(q)-R*R*w*w*Math.sin(q)**2/2,
  h(s,w,R){return R*R*s[1]**2/2+this.V(s[0],w,R)}
}
laboratorio('aro',{
  titulo:'La cuenta que sube sola',
  texto:'Una cuenta desliza por un aro vertical que gira alrededor de su diámetro. Se suelta cerca del fondo. El rozamiento es pequeño, para que acabe quieta donde prefiera.',
  fichas:['F05.01','F05.03','F05.05'],
  probar:['Sube poco a poco la velocidad de giro. ¿A partir de cuál deja de quedarse abajo?','Mira el potencial efectivo antes y después de ese punto. ¿Qué le pasa al fondo?','Quita el rozamiento. ¿Se para alguna vez?'],
  modelo:aro,
  montar(host){
    simple(host,{rpm:['Giro del aro',0,200,1,120,'rpm'],R:['Radio del aro',5,40,1,10,'cm'],q:['Ángulo inicial',1,90,1,5,'°'],b:['Rozamiento',0,3,.1,1,'1/s']},v=>{
      const w=v.rpm*Math.PI/30,R=v.R/100,wc=aro.critica(R),eq=aro.equilibrio(w,R),l=historia(aro.f(w,R,v.b),[v.q*GR,0],10,4000)
      const pot=puntos(-180,180,q=>aro.V(q*GR,w,R)),y=pot.map(p=>p[1]),a=Math.min(...y),b=Math.max(...y),m=.08*(b-a)
      const marcas=eq?[1,-1].map(s=>({x:s*eq/GR,y:aro.V(eq,w,R),color:'var(--c2)'})):[{x:0,y:aro.V(0,w,R),color:'var(--c2)'}]
      return grafica({x:[0,10],y:[-180,180],ejeX:'tiempo (s)',ejeY:'ángulo (°)',titulo:'Ángulo de la cuenta',series:[{puntos:l.filter((_,i)=>i%4===0).map(p=>[p[0],p[1]/GR])}],alto:210})+
        grafica({x:[-180,180],y:[a-m,b+m],ejeX:'ángulo (°)',ejeY:'potencial efectivo (J/kg)',titulo:'Potencial efectivo de la cuenta',series:[{puntos:pot,color:'var(--tinta)'}],marcas,alto:210})+
        datos([['Giro crítico',cifra(wc*30/Math.PI)+' rpm'],['Equilibrio estable',eq?cifra(eq/GR)+'° a cada lado':'abajo'],['Está ahora',w>wc?'por encima del crítico':'por debajo del crítico']])
    })
  }
})

// ---------- Acción de una pelota ----------
const accion={
  // Trayectoria y = a·t(T−t) + b·sen(2πt/T): sale y vuelve a la mano, con T segundos de vuelo.
  y:(t,a,b,T)=>a*t*(T-t)+b*Math.sin(2*Math.PI*t/T),
  v:(t,a,b,T)=>a*(T-2*t)+b*2*Math.PI/T*Math.cos(2*Math.PI*t/T),
  // Acción de una masa m, con la integral hecha a mano.
  S:(a,b,T,m)=>m*T**3/6*(a*a-G0*a)+m*b*b*Math.PI**2/T
}
laboratorio('accion',{
  titulo:'Busca el camino de la pelota',
  texto:'Una pelota de un kilo sale de tu mano y vuelve a ella en el tiempo que elijas. Prueba trayectorias. La real es la que tiene menos acción.',
  fichas:['F05.04'],
  probar:['Ajusta la altura hasta que la acción sea mínima. ¿Cuánto vale entonces?','Alrededor de ese mínimo, mueve un poco la altura. ¿Cambia mucho la acción? ¿Y lejos de él?','Añade un rodeo. ¿Hay alguno que baje la acción?'],
  modelo:accion,
  montar(host){
    simple(host,{H:['Altura máxima sin rodeo',0,12,.1,8,'m'],b:['Rodeo',-2,2,.1,.8,'m'],T:['Tiempo de vuelo',1,3,.1,2,'s']},v=>{
      const a=4*v.H/v.T**2,S=accion.S(a,v.b,v.T,1),Smin=accion.S(G0/2,0,v.T,1),H0=G0*v.T**2/8,c=puntos(0,12,H=>accion.S(4*H/v.T**2,v.b,v.T,1))
      const arriba=Math.max(...c.map(p=>p[1]),S),m=.1*(arriba-Smin)
      return grafica({x:[0,3],y:[-3,14],ejeX:'tiempo (s)',ejeY:'altura (m)',titulo:'Trayectoria elegida y trayectoria real',series:[{puntos:puntos(0,v.T,t=>accion.y(t,a,v.b,v.T)),nombre:'la tuya'},{puntos:puntos(0,v.T,t=>accion.y(t,G0/2,0,v.T)),nombre:'la real',color:'var(--c2)',raya:true}],alto:230})+
        grafica({x:[0,12],y:[Smin-m,arriba+m],ejeX:'altura máxima sin rodeo (m)',ejeY:'acción (J·s)',titulo:'Acción según la altura, con el rodeo elegido',series:[{puntos:c,color:'var(--tinta)'}],marcas:[{x:v.H,y:S},{x:H0,y:Smin,color:'var(--c2)',texto:'real'}],alto:210})+
        datos([['Acción de la tuya',cifra(S)+' J·s'],['Acción de la real',cifra(Smin)+' J·s'],['Te sobran',cifra(S-Smin)+' J·s'],['La real sube',cifra(H0)+' m']])
    })
  }
})

// ---------- Órbitas en una fuerza central ----------
const centrales={
  // Fuerza atractiva r^(n−1) por unidad de masa (potencial rⁿ/n). Estado [x, y, vx, vy].
  f:n=>([x,y,u,v])=>{const k=-Math.pow(x*x+y*y,(n-2)/2);return [u,v,k*x,k*y]},
  V:(r,n)=>Math.abs(n)<1e-9?Math.log(r):r**n/n,
  energia:([x,y,u,v],n)=>(u*u+v*v)/2+centrales.V(Math.hypot(x,y),n),
  // Ángulo, en grados, entre dos pasos seguidos por la distancia mínima (o el que marca la teoría si es casi circular).
  casiCircular:n=>360/Math.sqrt(n+2),
  avance(n,v){
    if(Math.abs(v-1)<.02)return this.casiCircular(n)
    const f=this.f(n),h=.002;let s=[1,0,0,v],ang=0,antes=0
    // Sale de un extremo de la distancia, con velocidad radial cero. Medio ciclo acaba cuando vuelve a anularse.
    for(let i=0;i<2e5;i++){
      const q=rk4(f,s,h);ang+=Math.atan2(s[0]*q[1]-s[1]*q[0],s[0]*q[0]+s[1]*q[1])
      const r=q[0]*q[2]+q[1]*q[3];if(i>2&&r*antes<0){const t=r/(r-antes);return 2*(ang-t*h*(q[0]*q[3]-q[1]*q[2])/(q[0]**2+q[1]**2))*180/Math.PI}
      antes=r;s=q;if(Math.hypot(q[0],q[1])>60)return NaN
    }
    return NaN
  }
}
laboratorio('centrales',{
  titulo:'¿Se cierra la órbita?',
  texto:'Un cuerpo gira alrededor de un centro que lo atrae con una energía potencial proporcional a la distancia elevada a un exponente: −1 es la gravedad y 2 es un muelle. Sale de lado desde el punto marcado.',
  fichas:['F05.05','F05.06'],
  probar:['Pon el exponente en −1 y cambia la velocidad. ¿Se cierra siempre?','Prueba con 2. ¿Dónde queda el centro de atracción dentro de la figura?','Ahora −0,9. ¿Qué le pasa a la elipse? ¿A qué planeta te recuerda?'],
  modelo:centrales,
  montar(host){
    simple(host,{n:['Exponente',-1.5,3,.1,-1,''],v:['Velocidad, partida por la circular',.4,1.3,.05,.75,''],T:['Duración',5,80,1,40,'']},v=>{
      const f=centrales.f(v.n);let s=[1,0,0,v.v],t=0;const p=[[1,0]]
      // Paso que se acorta cerca del centro, donde todo va más deprisa.
      for(let i=0;i<4e4&&t<v.T;i++){const r=Math.hypot(s[0],s[1]),h=Math.min(.02,.02*r/Math.hypot(s[2],s[3]));s=rk4(f,s,h);t+=h;p.push([s[0],s[1]]);if(r>8)break}
      const R=Math.max(1,...p.map(q=>Math.hypot(...q))),E=135/R,a=centrales.avance(v.n,v.v),vuelta=a/360,fr=[1,2,3,4,5,6].find(k=>Math.abs(k*vuelta-Math.round(k*vuelta))<.004),c=centrales.energia([1,0,0,v.v],v.n)
      return esquema({alto:300,titulo:'Órbita en una fuerza central',piezas:[['trazo',p.map((q,i)=>(i?'L':'M')+(280+E*q[0]).toFixed(1)+' '+(150-E*q[1]).toFixed(1)).join(''),{color:'var(--c1)',grosor:1.6}],['circulo',280,150,7,{color:'var(--c3)',relleno:'var(--c3)'}],['circulo',280+E,150,5,{color:'var(--c2)',relleno:'var(--c2)'}]]})+
        datos([['Energía',cifra(c)],['Ángulo entre dos pasos por el extremo',isFinite(a)?cifra(a)+'°':'se escapa'],['¿Se cierra?',!isFinite(a)?'no, se va':fr?(fr===1?'sí, en cada ciclo':'sí, tras '+fr+' ciclos'):'no en pocas vueltas']])
    })
  }
})

// ---------- Dos péndulos acoplados ----------
const acoplados={
  // Longitudes en metros, k en N/m y masas iguales m en kg, con pequeñas oscilaciones. Modos por diagonalización.
  modos(l1,l2,k,m){
    const a=G0/l1+k/m,d=G0/l2+k/m,b=-k/m,s=(a+d)/2,r=Math.hypot((a-d)/2,b)
    // Sin muelle cada péndulo es un modo; el lento es el más largo.
    const modo=(w2,lento)=>{const u=b?[b,w2-a]:(a<=d)===lento?[1,0]:[0,1];const n=Math.hypot(...u);return {w:Math.sqrt(w2),u:u.map(x=>x/n)}}
    return [modo(s-r,true),modo(s+r,false)]
  },
  // Desplazamientos si se suelta el primero desde A y el segundo desde 0.
  x(t,modos,A){return modos.reduce((z,{w,u})=>{const c=A*u[0]*Math.cos(w*t);return [z[0]+c*u[0],z[1]+c*u[1]]},[0,0])}
}
laboratorio('acoplados',{
  titulo:'Dos péndulos que se turnan',
  texto:'Dos péndulos con bolas de medio kilo están unidos por un muelle. Se aparta el primero cinco centímetros y se suelta. El segundo empieza quieto.',
  fichas:['F05.07'],
  probar:['Con las dos longitudes iguales, ¿llega a pararse el primero?','Ablanda el muelle. ¿Cambia cuánta energía pasa o solo el tiempo que tarda?','Alarga un poco el segundo. ¿Sigue pasando toda la energía?'],
  modelo:acoplados,
  montar(host){
    simple(host,{l1:['Longitud del primero',.3,2,.01,1,'m'],l2:['Longitud del segundo',.3,2,.01,1,'m'],k:['Muelle',0,5,.05,.5,'N/m']},v=>{
      const m=acoplados.modos(v.l1,v.l2,v.k,.5),x=puntos(0,60,t=>acoplados.x(t,m,5),2400),dw=m[1].w-m[0].w,parte=4*(m[0].u[0]*m[0].u[1])**2
      const g=(i,c,t)=>grafica({x:[0,60],y:[-5.5,5.5],ejeX:'tiempo (s)',ejeY:'posición (cm)',titulo:t,series:[{puntos:x.map(p=>[p[0],p[1][i]]),color:c}],alto:175})
      return g(0,'var(--c1)','Primer péndulo')+g(1,'var(--c2)','Segundo péndulo')+
        datos([['Modo lento',cifra(2*Math.PI/m[0].w)+' s'],['Modo rápido',cifra(2*Math.PI/m[1].w)+' s'],['Ida y vuelta de la energía',parte>1e-6?cifra(2*Math.PI/dw)+' s':'no pasa'],['Amplitud máxima del segundo',cifra(100*Math.sqrt(parte))+' % de la del primero']])
    })
  }
})

// ---------- Espacio de fases de un péndulo ----------
const fases={
  // Péndulo con g = ℓ = 1: estado [ángulo, momento]; b, rozamiento.
  f:b=>([q,p])=>[p,-Math.sin(q)-b*p],
  H:([q,p])=>p*p/2-Math.cos(q)
}
laboratorio('fases',{
  titulo:'El mapa de un péndulo',
  texto:'El punto naranja es el comienzo: un ángulo y un momento. La curva cuenta todo lo que ocurre después. La línea a trazos separa los vaivenes de las vueltas completas.',
  fichas:['F05.08','F05.09'],
  probar:['Sin rozamiento, ¿qué valor del momento, desde abajo, hace que dé vueltas?','Empieza justo por debajo de ese valor. ¿Dónde pasa más tiempo?','Añade rozamiento a un péndulo que da vueltas. ¿Dónde acaba?'],
  modelo:fases,
  montar(host){
    simple(host,{q:['Ángulo inicial',-180,180,1,0,'°'],p:['Momento inicial',-3,3,.05,1.5,''],b:['Rozamiento',0,.5,.01,0,''],T:['Duración',5,60,1,30,'']},v=>{
      const s=[v.q*GR,v.p],E=fases.H(s),l=historia(fases.f(v.b),s,v.T,v.T*40)
      // Cada vuelta completa sale por un lado del mapa y vuelve a entrar por el otro.
      const tramos=[[]];let corte=Math.floor((s[0]+Math.PI)/(2*Math.PI))
      for(const [,q,p] of l){const c=Math.floor((q+Math.PI)/(2*Math.PI));if(c!==corte){tramos.push([]);corte=c}tramos[tramos.length-1].push([(q-2*Math.PI*c)/GR,p])}
      const sep=[1,-1].map(k=>({puntos:puntos(-180,180,q=>k*2*Math.cos(q*GR/2)),color:'var(--gris)',raya:true}))
      const fin=l[l.length-1],vueltas=Math.abs(Math.round((fin[1]-s[0])/(2*Math.PI)))
      return grafica({x:[-180,180],y:[-3.3,3.3],ejeX:'ángulo (°)',ejeY:'momento',titulo:'Espacio de fases de un péndulo',series:[...sep,...tramos.filter(t=>t.length>1).slice(0,60).map(t=>({puntos:t,color:'var(--c1)'}))],marcas:[{x:v.q,y:v.p,color:'var(--c2)'}],alto:330})+
        grafica({x:[0,v.T],y:[-3.3,3.3],ejeX:'tiempo',ejeY:'momento',titulo:'Momento del péndulo',series:[{puntos:l.map(p=>[p[0],p[2]]),color:'var(--c2)'}],alto:170})+
        datos([['Energía inicial',cifra(E)],['Para dar vueltas hace falta','más de 1'],['Movimiento inicial',E>1+1e-9?'vueltas completas':Math.abs(E-1)<1e-9?'justo en la frontera':'vaivén'],['Vueltas completas',cifra(vueltas)]])
    })
  }
})

// ---------- Péndulo doble ----------
const doble={
  // Masas y varillas iguales (1 kg, 1 m). Estado [θ1, θ2, ω1, ω2], con ángulos desde la vertical.
  f([a,b,u,v]){
    const d=a-b,c=Math.cos(d),s=Math.sin(d),D=2-c*c
    return [u,v,(-s*(v*v+u*u*c)-G0*(2*Math.sin(a)-Math.sin(b)*c))/D,(s*(2*u*u+v*v*c)+2*G0*(Math.sin(a)*c-Math.sin(b)))/D]
  },
  energia:([a,b,u,v])=>u*u+v*v/2+u*v*Math.cos(a-b)-G0*(2*Math.cos(a)+Math.cos(b)),
  punta:([a,b])=>[Math.sin(a)+Math.sin(b),-Math.cos(a)-Math.cos(b)]
}
laboratorio('doble',{
  titulo:'Dos péndulos dobles casi iguales',
  texto:'Dos péndulos dobles se sueltan en reposo. La única diferencia es un pequeño error en el ángulo de arriba. Se dibuja el camino de la punta de cada uno y, debajo, cuánto se separan, en escala logarítmica: cada unidad que sube es diez veces más.',
  fichas:['F05.01','F05.10'],
  probar:['Con ángulos de 20°, ¿crece mucho la separación? ¿Y con 120°?','Con ángulos grandes, divide el error entre mil. ¿Cuánto tiempo de predicción ganas?','Suelta los dos tramos alineados en vertical hacia abajo. ¿Hay caos?'],
  modelo:doble,
  montar(host){
    simple(host,{a:['Ángulo de arriba',0,175,1,120,'°'],b:['Ángulo de abajo',0,175,1,120,'°'],e:['Error en grados: 10 elevado a',-8,-1,1,-4,''],T:['Duración',5,30,1,15,'s']},v=>{
      const n=v.T*400,l=historia(doble.f,[v.a*GR,v.b*GR,0,0],v.T,n),m=historia(doble.f,[(v.a+10**v.e)*GR,v.b*GR,0,0],v.T,n)
      const P=h=>h.map(s=>doble.punta(s.slice(1))),p=P(l),q=P(m),sep=p.map((a,i)=>Math.hypot(a[0]-q[i][0],a[1]-q[i][1]))
      const camino=ps=>ps.filter((_,i)=>i%4===0).map((a,i)=>(i?'L':'M')+(280+62*a[0]).toFixed(1)+' '+(135-62*a[1]).toFixed(1)).join('')
      const d1=sep.findIndex(s=>s>.5),f=l[n]
      const brazo=(s,c)=>{const x=280+62*Math.sin(s[1]),y=135+62*Math.cos(s[1]),z=x+62*Math.sin(s[2]),w=y+62*Math.cos(s[2]);return [['linea',280,135,x,y,{color:c,grosor:3}],['linea',x,y,z,w,{color:c,grosor:3}],['circulo',x,y,5,{color:c,relleno:c}],['circulo',z,w,7,{color:c,relleno:c}]]}
      return esquema({alto:270,titulo:'Camino de la punta de dos péndulos dobles',piezas:[['trazo',camino(p),{color:'var(--c1)',grosor:1}],['trazo',camino(q),{color:'var(--c2)',grosor:1}],...brazo(m[n],'var(--c2)'),...brazo(f,'var(--c1)')]})+
        grafica({x:[0,v.T],y:[-11,1],ejeX:'tiempo (s)',ejeY:'log₁₀ de la separación (m)',titulo:'Separación entre las dos puntas',series:[{puntos:sep.map((s,i)=>[l[i][0],Math.log10(Math.max(s,1e-11))]).filter((_,i)=>i%5===0),color:'var(--tinta)'}],alto:200})+
        datos([['Se separan medio metro',d1>0?'a los '+cifra(l[d1][0])+' s':'no en este tiempo'],['Separación final',cifra(sep[n]*100)+' cm'],['Error del cálculo en la energía',cifra(Math.abs(doble.energia(f.slice(1))-doble.energia(l[0].slice(1)))*1e3)+' mJ']])
    })
  }
})
