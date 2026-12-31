// Laboratorios de dinámica y gravitación. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F03.mjs).
const rad=Math.PI/180,G0=9.81
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Bloque en una cuesta ----------
const plano={
  // F tira del bloque cuesta arriba. Los signos positivos van hacia arriba de la cuesta.
  // Primero se calcula el rozamiento que haría falta para que no se moviera y se compara con el máximo.
  calcular({m,ang,F,mue,muc}){
    const N=m*G0*Math.cos(ang*rad),empuje=F-m*G0*Math.sin(ang*rad),maximo=mue*N
    if(Math.abs(empuje)<=maximo)return {N,empuje,maximo,roz:-empuje||0,a:0,quieto:true}
    const roz=-Math.sign(empuje)*muc*N
    return {N,empuje,maximo,roz,a:(empuje+roz)/m,quieto:false}
  }
}
laboratorio('plano',{
  titulo:'¿Se mueve o no se mueve?',
  texto:'Un bloque de 10 kg está parado en una cuesta y tiras de él hacia arriba. El rozamiento cinético vale el 80 % del estático. Las flechas están a escala.',
  fichas:['F03.02','F03.03'],
  probar:['Sin tirar, sube la cuesta hasta que el bloque resbale. ¿Cuánto vale la tangente de ese ángulo?','Con la cuesta a 30°, busca las fuerzas entre las que el bloque sigue quieto. ¿Hacia dónde va el rozamiento en cada extremo?','Justo cuando empieza a moverse, la aceleración no empieza en cero. ¿Por qué?'],
  modelo:plano,
  montar(host){
    simple(host,{ang:['Ángulo de la cuesta',0,50,1,20,'°'],F:['Fuerza con la que tiras',0,200,2,0,'N'],mue:['Coeficiente estático',0,1,.05,.5,'']},v=>{
      const s=plano.calcular({...v,m:10,muc:.8*v.mue}),c=Math.cos(v.ang*rad),e=Math.sin(v.ang*rad)
      // El bloque se dibuja a 210 px de la base de la cuesta. Con (u,w) se mide a lo largo y en perpendicular a ella.
      const ox=110,oy=265,p=(u,w)=>[ox+u*c-w*e,oy-u*e-w*c],centro=p(210,22),k=.5
      const flecha=(x,y,color)=>Math.hypot(x,y)*k>9?[['flecha',...centro,centro[0]+x*k,centro[1]-y*k,'',{color}]]:[]
      const piezas=[['linea',ox-40,oy,520,oy],['linea',ox,oy,...p(400,0),{grosor:3}],
        ['trazo','M'+[p(180,1),p(240,1),p(240,43),p(180,43)].map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z',{color:'var(--tinta)'}],
        ...flecha(0,-10*G0,'var(--c2)'),...flecha(-s.N*e,s.N*c,'var(--c1)'),...flecha(s.roz*c,s.roz*e,'var(--c3)'),...flecha(v.F*c,v.F*e,'var(--c4)')]
      return esquema({alto:310,titulo:'Bloque en una cuesta con las fuerzas que recibe',piezas})+
        `<p class="leyenda">${[['peso','var(--c2)'],['normal','var(--c1)'],['rozamiento','var(--c3)'],['tu fuerza','var(--c4)']].map(([n,x])=>`<span><i style="background:${x}"></i>${n}</span>`).join('')}</p>`+
        datos([['Estado',s.quieto?'quieto':s.a>0?'sube':'baja'],['Aceleración',cifra(Math.abs(s.a))+' m/s²'],['Normal',cifra(s.N)+' N'],['Rozamiento',cifra(Math.abs(s.roz))+' N'],['Rozamiento estático máximo',cifra(s.maximo)+' N']])
    })
  }
})

// ---------- Choques en una recta ----------
const choque={
  // El momento lineal se conserva y e es el cociente entre la velocidad de separación y la de acercamiento.
  chocar({m1,m2,v1,v2,e}){
    const M=m1+m2,vcm=(m1*v1+m2*v2)/M,u1=vcm-e*m2*(v1-v2)/M,u2=vcm+e*m1*(v1-v2)/M
    const Ec=(a,b)=>.5*m1*a*a+.5*m2*b*b
    return {u1,u2,vcm,antes:Ec(v1,v2),despues:Ec(u1,u2),p:M*vcm}
  }
}
laboratorio('choques',{
  titulo:'Choques en una recta',
  texto:'El primer carro va a 4 m/s y alcanza al segundo en el instante cero. La gráfica muestra las dos posiciones. El coeficiente de restitución vale 1 en un choque elástico y 0 si quedan unidos.',
  fichas:['F03.06'],
  probar:['Con masas iguales, choque elástico y el segundo carro parado, ¿qué velocidad tiene cada uno después?','Cambia el coeficiente de restitución. ¿Qué le pasa a la línea del centro de masas?','Busca un choque en el que se pierda toda la energía cinética.'],
  modelo:choque,
  montar(host){
    simple(host,{m1:['Masa del primero',.5,10,.5,2,'kg'],m2:['Masa del segundo',.5,10,.5,2,'kg'],v2:['Velocidad del segundo',-4,3,.5,0,'m/s'],e:['Restitución',0,1,.05,1,'']},v=>{
      const s=choque.chocar({...v,v1:4}),T=2,recta=(a,b)=>[[-T,-a*T],[0,0],[T,b*T]],tope=Math.max(8,Math.ceil(Math.max(Math.abs(s.u1),Math.abs(s.u2))*T))
      return grafica({x:[-T,T],y:[-tope,tope],ejeX:'t (s)',ejeY:'x (m)',titulo:'Posición de los dos carros antes y después del choque',series:[{puntos:recta(4,s.u1),nombre:'primer carro'},{puntos:recta(v.v2,s.u2),nombre:'segundo carro'},{puntos:recta(s.vcm,s.vcm),nombre:'centro de masas',color:'var(--gris)',raya:true}]})+
        datos([['Primero, después',cifra(s.u1)+' m/s'],['Segundo, después',cifra(s.u2)+' m/s'],['Momento lineal total',cifra(s.p)+' kg·m/s'],['Energía cinética antes',cifra(s.antes)+' J'],['Energía cinética después',cifra(s.despues)+' J'],['Energía perdida',cifra(100*(1-s.despues/s.antes))+' %']])
    })
  }
})

// ---------- Carrera de cuerpos que ruedan ----------
const rodadura={
  formas:[['esfera maciza',.4],['cilindro macizo',.5],['esfera hueca',2/3],['aro',1]],
  // k = I/(mR²). Si el rozamiento necesario supera el máximo, el cuerpo desliza a la vez que gira.
  acelerar(k,ang,mu){
    const s=Math.sin(ang*rad),c=Math.cos(ang*rad),rueda=s*k/(1+k)<=mu*c+1e-12
    return {rueda,a:rueda?G0*s/(1+k):G0*(s-mu*c)}
  }
}
laboratorio('rodadura',{
  titulo:'¿Quién gana la cuesta abajo?',
  texto:'Cuatro cuerpos salen a la vez desde arriba de una cuesta de 4 m. Se supone el mismo coeficiente de rozamiento, estático y cinético, para todos.',
  fichas:['F03.08'],
  probar:['¿En qué orden llegan? ¿Cambia al empinar la cuesta sin que ninguno deslice?','Baja el rozamiento hasta que el aro deslice. ¿Llega antes o después que rodando?','Pon el rozamiento a cero. ¿Por qué empatan todos?'],
  modelo:rodadura,
  montar(host){
    simple(host,{ang:['Ángulo de la cuesta',2,45,1,15,'°'],mu:['Coeficiente de rozamiento',0,1,.02,.5,'']},v=>{
      const r=rodadura.formas.map(([n,k])=>{const s=rodadura.acelerar(k,v.ang,v.mu);return {n,...s,t:Math.sqrt(8/s.a)}}),T=Math.max(...r.map(x=>x.t))
      return grafica({x:[0,T],y:[0,4],ejeX:'t (s)',ejeY:'camino recorrido (m)',titulo:'Camino recorrido por cada cuerpo en función del tiempo',series:r.map((x,i)=>({f:t=>t>x.t?NaN:x.a*t*t/2,nombre:x.n+(x.rueda?'':', desliza'),raya:i===3}))})+
        datos(r.map(x=>['Llega: '+x.n,cifra(x.t)+' s']))
    })
  }
})

// ---------- Órbitas ----------
const orbita={
  // Unidades en las que GM = 1 y el cuerpo sale de r = 1 con velocidad perpendicular f veces la circular.
  // extra añade a la atracción un término extra/r³. El integrador es el de Verlet, que conserva muy bien
  // la energía, y el paso se acorta cerca del centro.
  seguir({f,extra=0,tiempo,paso=.002}){
    let x=1,y=0,vx=0,vy=f,t=0
    const ac=(x,y)=>{const r=Math.hypot(x,y),k=-(1/r**3+extra/r**4);return [k*x,k*y]},puntos=[[x,y]]
    let [ax,ay]=ac(x,y),n=0
    while(t<tiempo&&n<400000){
      const h=Math.min(paso,tiempo-t)
      vx+=ax*h/2;vy+=ay*h/2;x+=vx*h;y+=vy*h;[ax,ay]=ac(x,y);vx+=ax*h/2;vy+=ay*h/2;t+=h
      if(++n%10===0)puntos.push([x,y])
      if(Math.hypot(x,y)>12)break
    }
    puntos.push([x,y])
    return {puntos,x,y,vx,vy,t}
  },
  // Elementos de la órbita sin el término añadido.
  elementos(f){
    const E=f*f/2-1,a=E?-1/(2*E):Infinity
    return {E,a,e:Math.abs(f*f-1),T:E<0?2*Math.PI*a**1.5:Infinity}
  }
}
laboratorio('orbitas',{
  titulo:'Lanzar un satélite',
  texto:'El satélite sale del punto de la derecha, en perpendicular a la línea que lo une con el astro. La distancia inicial es la unidad. La velocidad se da comparada con la de la órbita circular en ese punto.',
  fichas:['F03.10','F03.11'],
  probar:['Busca la velocidad con la que la órbita es un círculo. ¿Qué pasa con algo menos y con algo más?','¿A partir de qué velocidad no vuelve el satélite? Compárala con la raíz de 2.','Con una órbita elíptica, añade un poco de fuerza en 1/r³. ¿Qué hace la elipse? Es lo que le ocurre a Mercurio, muy exagerado.'],
  modelo:orbita,
  montar(host){
    simple(host,{f:['Velocidad, respecto a la circular',.5,1.6,.01,1.2,''],extra:['Fuerza añadida en 1/r³',0,.1,.01,0,''],vueltas:['Tiempo, en periodos',.1,5,.1,1,'']},v=>{
      const s=orbita.elementos(v.f),abierta=s.e>=1&&v.f>1,ligada=!abierta&&s.T<300
      const r=orbita.seguir({f:v.f,extra:v.extra,tiempo:v.vueltas*(ligada?s.T:12)})
      // El encuadre abarca lo recorrido, con el astro siempre dentro.
      const xs=r.puntos.map(p=>p[0]).concat(-.6,1.1),ys=r.puntos.map(p=>p[1]).concat(-.8,.8),m=.15
      return grafica({x:[Math.min(...xs)-m,Math.max(...xs)+m],y:[Math.min(...ys)-m,Math.max(...ys)+m],igual:true,alto:360,ejeX:'x',ejeY:'y',titulo:'Trayectoria del satélite alrededor del astro',series:[{puntos:r.puntos,nombre:'trayectoria'}],marcas:[{x:0,y:0,color:'var(--c4)',texto:'astro'},{x:r.x,y:r.y,color:'var(--c2)'}]})+
        datos([['Sin fuerza añadida sería',v.f===1?'un círculo':abierta?'una hipérbola':'una elipse'],['Excentricidad',cifra(s.e)],['Semieje mayor',abierta?'no tiene':cifra(s.a)],['Periodo, si el circular dura 1',abierta?'no vuelve':cifra(s.T/(2*Math.PI))]])
    })
  }
})

// ---------- Giro libre de un sólido ----------
const giro={
  // Ecuaciones de Euler sin momentos externos, integradas con Runge-Kutta de cuarto orden.
  girar({I,w0,T,h=.005,cada=8}){
    const d=([a,b,c])=>[(I[1]-I[2])*b*c/I[0],(I[2]-I[0])*c*a/I[1],(I[0]-I[1])*a*b/I[2]]
    const mas=(u,k,s)=>u.map((x,i)=>x+k[i]*s)
    let w=[...w0];const pasos=Math.round(T/h),lista=[[0,...w]]
    for(let n=1;n<=pasos;n++){
      const a=d(w),b=d(mas(w,a,h/2)),c=d(mas(w,b,h/2)),e=d(mas(w,c,h))
      w=w.map((x,i)=>x+h/6*(a[i]+2*b[i]+2*c[i]+e[i]))
      if(n%cada===0||n===pasos)lista.push([n*h,...w])
    }
    return lista
  },
  energia:(I,w)=>I.reduce((s,x,i)=>s+x*w[i]**2/2,0),
  momento:(I,w)=>Math.hypot(...I.map((x,i)=>x*w[i]))
}
laboratorio('ejes',{
  titulo:'La raqueta que se da la vuelta',
  texto:'Un cuerpo gira libre a 5 rad/s alrededor de uno de sus ejes principales, con una pequeña desviación. Los momentos de inercia son 1, el que elijas y 3, en kg·m². La gráfica da las tres componentes de la velocidad angular vistas desde el cuerpo.',
  fichas:['F03.12'],
  probar:['Prueba los tres ejes con la misma desviación. ¿En cuál se invierte el giro?','Con el eje 2, reduce la desviación. ¿Desaparecen las volteretas o solo tardan más?','Pon $I_2=3$, igual que $I_3$. ¿Sigue siendo inestable el eje 2?'],
  modelo:giro,
  montar(host){
    simple(host,{eje:['Eje de giro: 1, 2 o 3',1,3,1,2,''],I2:['Segundo momento de inercia',1,3,.1,2,'kg·m²'],des:['Desviación inicial',.1,10,.1,1,'%']},v=>{
      const I=[1,v.I2,3],w0=[0,1,2].map(i=>i===v.eje-1?5:5*v.des/100),l=giro.girar({I,w0,T:15}),fin=l.at(-1).slice(1)
      const vueltas=l.slice(1).filter((p,i)=>p[v.eje]*l[i][v.eje]<0).length
      return grafica({x:[0,15],y:[-10,10],ejeX:'t (s)',ejeY:'ω (rad/s)',titulo:'Componentes de la velocidad angular en los ejes del cuerpo',series:[1,2,3].map(i=>({puntos:l.map(p=>[p[0],p[i]]),nombre:`eje ${i}`}))})+
        datos([['Veces que se invierte el giro',String(vueltas)],['Energía al empezar',cifra(giro.energia(I,w0),4)+' J'],['Energía al acabar',cifra(giro.energia(I,fin),4)+' J'],['Momento angular al empezar',cifra(giro.momento(I,w0),4)+' kg·m²/s'],['Momento angular al acabar',cifra(giro.momento(I,fin),4)+' kg·m²/s']])
    })
  }
})
