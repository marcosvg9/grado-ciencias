// Laboratorios de cinemática. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F02.mjs).
const g=9.81,rad=Math.PI/180
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Escala que no cambia con cada movimiento de un control: el siguiente número «redondo».
const redondear=x=>{const p=10**Math.floor(Math.log10(x));return [1,1.5,2,3,4,5,7.5,10].find(k=>k*p>=x)*p}
// Un paso del método de Runge-Kutta de cuarto orden. f devuelve las derivadas del estado.
function paso(f,y,h){
  const mas=(a,b,k)=>a.map((x,i)=>x+b[i]*k),k1=f(y),k2=f(mas(y,k1,h/2)),k3=f(mas(y,k2,h/2)),k4=f(mas(y,k3,h))
  return y.map((x,i)=>x+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i]))
}
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Posición, velocidad y aceleración ----------
const recta={
  x:(v,t)=>v.x0+v.v0*t+v.a*t*t/2,
  v:(v,t)=>v.v0+v.a*t,
  // Distancia recorrida: si la velocidad cambia de signo antes de t, se parte el intervalo ahí.
  distancia(v,t){
    const giro=v.a?-v.v0/v.a:-1
    if(giro<=0||giro>=t)return Math.abs(this.x(v,t)-v.x0)
    return Math.abs(this.x(v,giro)-v.x0)+Math.abs(this.x(v,t)-this.x(v,giro))
  }
}
laboratorio('graficas',{
  titulo:'Posición y velocidad a la vez',
  texto:'Un cuerpo se mueve en línea recta con aceleración constante. Cambia los datos y mira a la vez su posición y su velocidad.',
  fichas:['F02.02','F02.03','F02.04'],
  probar:['Pon velocidad positiva y aceleración negativa. ¿Qué hace la posición cuando la velocidad cruza el cero?','Busca un caso en el que la aceleración sea negativa y la rapidez aumente.','Mueve el tiempo y compara la distancia recorrida con el desplazamiento. ¿Cuándo dejan de coincidir?'],
  modelo:recta,
  montar(host){
    simple(host,{x0:['Posición inicial',-20,20,1,0,'m'],v0:['Velocidad inicial',-15,15,.5,8,'m/s'],a:['Aceleración',-5,5,.1,-2,'m/s²'],t:['Instante',0,10,.1,6,'s']},v=>{
      const T=10,xs=Array.from({length:101},(_,i)=>recta.x(v,T*i/100)),M=redondear(Math.max(10,...xs.map(Math.abs))),V=redondear(Math.max(5,Math.abs(v.v0),Math.abs(recta.v(v,T))))
      const x=recta.x(v,v.t),w=recta.v(v,v.t)
      return grafica({x:[0,T],y:[-M,M],ejeX:'t (s)',ejeY:'x (m)',alto:230,titulo:'Posición frente al tiempo',series:[{f:t=>recta.x(v,t)}],marcas:[{x:v.t,y:x}]})+
        grafica({x:[0,T],y:[-V,V],ejeX:'t (s)',ejeY:'v (m/s)',alto:230,titulo:'Velocidad frente al tiempo. El área coloreada es el desplazamiento',series:[{f:t=>recta.v(v,t),color:'var(--c2)'},{puntos:[[0,v.v0],[v.t,w]],relleno:true,color:'var(--c2)'}],marcas:[{x:v.t,y:w}]})+
        datos([['Posición',cifra(x)+' m'],['Velocidad',cifra(w)+' m/s'],['Desplazamiento (área)',cifra(x-v.x0)+' m'],['Distancia recorrida',cifra(recta.distancia(v,v.t))+' m']])
    })
  }
})

// ---------- Caída con aire y sin aire ----------
const caida={
  // vL es la velocidad límite. Son las soluciones exactas con arrastre cuadrático desde el reposo.
  v:(vL,t)=>vL*Math.tanh(g*t/vL),
  y:(vL,t)=>vL*vL/g*Math.log(Math.cosh(g*t/vL))
}
laboratorio('caida',{
  titulo:'Caer con aire',
  texto:'Compara una caída sin aire con otra en la que el arrastre crece con el cuadrado de la velocidad. Se supone que la densidad del aire no cambia.',
  fichas:['F02.05'],
  probar:['Pon una velocidad límite de 9 m/s, como la de una pelota de ping-pong. ¿Cuánto tarda en dejar de acelerar?','Con 55 m/s, un paracaidista, ¿durante cuántos segundos es buena la aproximación sin aire?','¿Qué velocidad límite hace falta para que en 3 s las dos caídas difieran menos de un metro?'],
  modelo:caida,
  montar(host){
    simple(host,{vL:['Velocidad límite',2,100,1,55,'m/s'],t:['Instante',.5,15,.1,5,'s']},v=>{
      const V=redondear(g*15)
      return grafica({x:[0,15],y:[0,V],ejeX:'t (s)',ejeY:'v (m/s)',titulo:'Velocidad de caída con aire y sin aire',series:[{f:t=>caida.v(v.vL,t),nombre:'con aire'},{f:t=>g*t,nombre:'sin aire',raya:true},{f:()=>v.vL,nombre:'velocidad límite',raya:true,color:'var(--gris)'}],marcas:[{x:v.t,y:caida.v(v.vL,v.t)}]})+
        datos([['Velocidad con aire',cifra(caida.v(v.vL,v.t))+' m/s'],['Velocidad sin aire',cifra(g*v.t)+' m/s'],['Bajada con aire',cifra(caida.y(v.vL,v.t))+' m'],['Bajada sin aire',cifra(g*v.t*v.t/2)+' m']])
    })
  }
})

// ---------- Tiro parabólico ----------
const tiro={
  /* Integra el vuelo hasta el suelo. vL es la velocidad límite del proyectil; Infinity es sin aire.
     Devuelve los puntos, el alcance, la altura máxima y el tiempo de vuelo. */
  volar({v0,ang,h,vL}){
    const k=Number.isFinite(vL)?g/(vL*vL):0,dt=.01,puntos=[[0,h]]
    const f=([,,vx,vy])=>{const v=Math.hypot(vx,vy);return [vx,vy,-k*v*vx,-g-k*v*vy]}
    let e=[0,h,v0*Math.cos(ang*rad),v0*Math.sin(ang*rad)],t=0,alto=h
    for(let i=0;i<20000;i++){
      const s=paso(f,e,dt)
      if(s[1]<0){
        // El suelo queda entre los dos últimos puntos: se interpola en línea recta.
        const p=e[1]/(e[1]-s[1]),x=e[0]+p*(s[0]-e[0])
        puntos.push([x,0])
        return {puntos,alcance:x,altura:alto,tiempo:t+p*dt}
      }
      e=s;t+=dt;alto=Math.max(alto,e[1])
      if(i%4===0)puntos.push([e[0],e[1]])
    }
    return {puntos,alcance:e[0],altura:alto,tiempo:t}
  },
  // Prueba ángulos de medio en medio grado y se queda con el que llega más lejos.
  mejor(v){
    let m={alcance:-1}
    for(let ang=0;ang<=80;ang+=.5){const r=this.volar({...v,ang});if(r.alcance>m.alcance)m={...r,ang}}
    return m
  }
}
laboratorio('proyectil',{
  titulo:'Tiro parabólico, con aire y sin aire',
  texto:'Lanza un cuerpo y compara la parábola ideal con el vuelo real. El arrastre es cuadrático y se resuelve paso a paso. No se incluye el giro de la pelota.',
  fichas:['F02.06'],
  probar:['Sin altura inicial, busca dos ángulos que den el mismo alcance en la curva sin aire. ¿Siguen dando el mismo con aire?','Sube la altura inicial a 20 m y pulsa «Buscar el mejor ángulo». ¿Es mayor o menor que 45°?','Baja la velocidad límite a 10 m/s, parecida a la de una pelota de ping-pong, y describe cómo cae al final.'],
  modelo:tiro,
  montar(host){
    host.innerHTML='<div></div><div class="actions"><button class="btn" type="button">Buscar el mejor ángulo con aire</button><button class="suave" type="button">Lanzar</button></div><div class="lab-vista"></div><p class="pie" role="status"></p>'
    const [mandos,,vista,estado]=host.children,[buscar,lanzar]=host.querySelectorAll('button')
    let parar=()=>{}
    const pintar=(v,parte=1)=>{
      const real=tiro.volar(v),ideal=tiro.volar({...v,vL:Infinity}),n=Math.max(2,Math.ceil(real.puntos.length*parte)),ult=real.puntos[n-1]
      const X=redondear(Math.max(5,ideal.alcance*1.03)),Y=redondear(Math.max(2,ideal.altura*1.05))
      vista.innerHTML=grafica({x:[0,X],y:[0,Y],igual:true,ejeX:'x (m)',ejeY:'y (m)',titulo:'Trayectoria con aire y sin aire',series:[{puntos:real.puntos.slice(0,n),nombre:'con aire'},{puntos:ideal.puntos,nombre:'sin aire',raya:true}],marcas:[{x:ult[0],y:ult[1]}]})+
        datos([['Alcance con aire',cifra(real.alcance)+' m'],['Alcance sin aire',cifra(ideal.alcance)+' m'],['Altura máxima con aire',cifra(real.altura)+' m'],['Tiempo de vuelo con aire',cifra(real.tiempo)+' s']])
      return real
    }
    const v=controles(mandos,{v0:['Velocidad inicial',5,50,.5,25,'m/s'],ang:['Ángulo',0,85,.5,45,'°'],h:['Altura inicial',0,50,.5,0,'m'],vL:['Velocidad límite',5,100,1,30,'m/s']},x=>{parar();estado.textContent='';pintar(x)})
    buscar.onclick=()=>{
      parar()
      const m=tiro.mejor(v),i=mandos.querySelector('[data-k=ang]')
      i.value=m.ang;i.oninput()
      estado.textContent=`Con aire, el mejor ángulo es ${cifra(m.ang)}°. Sin aire sería ${cifra(Math.atan(v.v0/Math.sqrt(v.v0**2+2*g*v.h))/rad)}°.`
    }
    // La animación va a tiempo real, con un máximo de cuatro segundos.
    lanzar.onclick=()=>{parar();const T=Math.min(4,tiro.volar(v).tiempo);parar=animar(t=>{pintar(v,Math.min(1,t/T));return t<T})}
    pintar(v)
    return ()=>parar()
  }
})

// ---------- Movimiento circular ----------
const giro={
  // Estado en el instante t de un giro con aceleración angular constante.
  en({R,w0,al},t){
    const fi=w0*t+al*t*t/2,w=w0+al*t
    return {fi,w,v:Math.abs(w*R),an:w*w*R,at:al*R}
  }
}
laboratorio('circular',{
  titulo:'Velocidad y aceleración en un giro',
  texto:'La flecha azul es la velocidad y la naranja, la aceleración total. La verde y la morada son sus componentes normal y tangencial. Las longitudes de velocidad y aceleración usan escalas distintas, que se ajustan solas.',
  fichas:['F02.07','F02.08'],
  probar:['Deja la aceleración angular en cero. ¿Qué ángulo forman siempre la velocidad y la aceleración?','Pon una aceleración angular negativa. ¿Qué pasa con la componente tangencial cuando el giro cambia de sentido?','Con la misma velocidad angular, dobla el radio. ¿Por cuánto se multiplica la aceleración normal?'],
  modelo:giro,
  montar(host){
    host.innerHTML='<div></div><div class="lab-vista"></div><div class="lab-numeros"></div><div class="actions"><button class="btn" type="button">Mover</button></div>'
    const [mandos,vista,numeros]=host.children,boton=host.querySelector('button')
    let parar=null
    const pintar=v=>{
      const s=giro.en(v,v.t),cx=280,cy=150,r=40+v.R*16,c=Math.cos(s.fi),n=Math.sin(s.fi),x=cx+r*c,y=cy-r*n
      const maxA=Math.max(.01,Math.hypot(s.an,s.at)),kA=75/maxA,sentido=Math.sign(s.w)
      const piezas=[['circulo',cx,cy,r,{}],['linea',cx,cy,x,y,{raya:true}],['circulo',cx,cy,3,{relleno:'var(--tinta)'}]]
      // Tangente en sentido antihorario: (−sen φ, cos φ). En pantalla, y va hacia abajo.
      const flecha=(largo,ux,uy,color,texto)=>{if(Math.abs(largo)>12)piezas.push(['flecha',x,y,x+ux*largo,y-uy*largo,texto,{color}])}
      if(s.v>.01)flecha(70*sentido,-n,c,'var(--c1)','**v**')
      flecha(s.an*kA,-c,-n,'var(--c3)','')
      flecha(s.at*kA,-n,c,'var(--c4)','')
      piezas.push(['flecha',x,y,x+(-c*s.an-n*s.at)*kA,y-(-n*s.an+c*s.at)*kA,'**a**',{color:'var(--c2)'}],['circulo',x,y,6,{relleno:'var(--tinta)',color:'var(--tinta)'}])
      vista.innerHTML=esquema({alto:300,titulo:'Punto que gira con sus vectores velocidad y aceleración',piezas})
      numeros.innerHTML=datos([['Velocidad angular',cifra(s.w)+' rad/s'],['Rapidez',cifra(s.v)+' m/s'],['Aceleración normal',cifra(s.an)+' m/s²'],['Aceleración tangencial',cifra(s.at)+' m/s²'],['Vueltas dadas',cifra(s.fi/(2*Math.PI))]])
    }
    const v=controles(mandos,{R:['Radio',.5,5,.1,4,'m'],w0:['Velocidad angular inicial',-3,3,.1,1,'rad/s'],al:['Aceleración angular',-1,1,.05,0,'rad/s²'],t:['Instante',0,12,.05,.8,'s']},pintar)
    const detener=()=>{parar?.();parar=null;boton.textContent='Mover'}
    boton.onclick=()=>{
      if(parar)return detener()
      boton.textContent='Parar'
      const i=mandos.querySelector('[data-k=t]'),desde=v.t>=12?0:v.t
      parar=animar(t=>{i.value=Math.min(12,desde+t);i.oninput();if(desde+t>=12){detener();return false}})
    }
    pintar(v)
    return ()=>parar?.()
  }
})

// ---------- Cruzar un río ----------
const rio={
  // ang es el ángulo río arriba respecto a la perpendicular a la orilla.
  cruzar({L,u,v,ang}){
    const cruce=v*Math.cos(ang*rad),deriva=u-v*Math.sin(ang*rad),t=L/cruce
    return {cruce,deriva,t,x:deriva*t}
  }
}
laboratorio('rio',{
  titulo:'Cruzar un río con corriente',
  texto:'Elige hacia dónde apunta la barca. La corriente es la misma en todo el río y va hacia la derecha.',
  fichas:['F02.09'],
  probar:['¿Con qué ángulo se tarda menos? ¿Depende de la corriente?','Busca el ángulo que lleva justo enfrente y compáralo con $\\arcsen(u/v)$.','Pon una corriente más rápida que la barca. ¿Qué ángulo la arrastra menos?'],
  modelo:rio,
  montar(host){
    simple(host,{L:['Ancho del río',20,200,5,120,'m'],u:['Corriente',0,5,.1,1.5,'m/s'],v:['Barca respecto al agua',1,8,.1,4,'m/s'],ang:['Ángulo río arriba',-60,75,.5,0,'°']},x=>{
      const s=rio.cruzar(x),k=Math.min(150/x.L,s.x?230/Math.abs(s.x):9),x0=280,y0=190,xf=x0+s.x*k,yf=y0-x.L*k
      // Los vectores se dibujan con una escala propia, 14 px por cada m/s.
      const e=14,bx=-x.v*Math.sin(x.ang*rad)*e,by=-x.v*Math.cos(x.ang*rad)*e
      const piezas=[['trazo',`M20 ${y0}H540M20 ${yf}H540`,{grosor:3}],['linea',x0,y0,x0,yf,{raya:true}],['linea',x0,y0,xf,yf,{color:'var(--c2)',raya:true}],
        ['flecha',x0,y0,x0+bx,y0+by,'',{color:'var(--c1)'}]]
      if(x.u*e>12)piezas.push(['flecha',x0+bx,y0+by,x0+bx+x.u*e,y0+by,'',{color:'var(--c3)'}])
      if(Math.hypot(bx+x.u*e,by)>12)piezas.push(['flecha',x0,y0,x0+bx+x.u*e,y0+by,'',{color:'var(--c2)'}])
      piezas.push(['circulo',xf,yf,5,{relleno:'var(--tinta)',color:'var(--tinta)'}],['texto',x0,y0+24,'salida'])
      return esquema({alto:225,titulo:'Río visto desde arriba con la trayectoria de la barca y sus velocidades',piezas})+
        `<p class="leyenda">${[['barca respecto al agua','var(--c1)'],['agua','var(--c3)'],['barca respecto a la orilla','var(--c2)']].map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</p>`+
        datos([['Tiempo de cruce',cifra(s.t)+' s'],['Desvío río abajo',cifra(s.x)+' m'],['Rapidez respecto a la orilla',cifra(Math.hypot(s.cruce,s.deriva))+' m/s'],['Ángulo para llegar enfrente',x.u<x.v?cifra(Math.asin(x.u/x.v)/rad)+'°':'no existe']])
    })
  }
})

// ---------- Plataforma que gira ----------
const plataforma={
  // Una bola libre sale del centro. Desde fuera va recta; desde la plataforma se deshace el giro Ω·t.
  fuera:(v,t)=>[v*t,0],
  dentro(v,W,t){const [x,y]=this.fuera(v,t),a=-W*t;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]}
}
laboratorio('coriolis',{
  titulo:'La misma bola desde fuera y desde dentro',
  texto:'Una bola sin rozamiento sale del centro de una plataforma de 5 m de radio. A la izquierda, lo que ve alguien quieto en el suelo. A la derecha, lo que ve alguien que gira con la plataforma.',
  fichas:['F02.10'],
  probar:['Con giro positivo, antihorario como el de la Tierra vista desde el Polo Norte, ¿hacia qué lado se desvía la bola en la vista de la derecha?','Cambia el signo del giro. ¿A qué hemisferio se parece ahora?','Aumenta la velocidad de la bola sin tocar el giro. ¿Por qué se curva menos su camino?'],
  modelo:plataforma,
  montar(host){
    simple(host,{v:['Velocidad de la bola',.5,6,.1,2,'m/s'],W:['Giro de la plataforma',-2,2,.05,.6,'rad/s'],p:['Recorrido',5,100,1,100,'%']},x=>{
      const T=5/x.v*x.p/100,R=110,k=R/5
      const camino=(f,cx)=>Array.from({length:81},(_,i)=>{const [a,b]=f(T*i/80);return `${i?'L':'M'}${(cx+a*k).toFixed(1)} ${(130-b*k).toFixed(1)}`}).join('')
      const fin=(f,cx)=>{const [a,b]=f(T);return ['circulo',cx+a*k,130-b*k,6,{relleno:'var(--c2)',color:'var(--c2)'}]}
      // Una marca pintada en la plataforma: gira en la vista de fuera y está quieta en la de dentro.
      const marca=(cx,ang)=>['linea',cx,130,cx+R*Math.cos(ang),130-R*Math.sin(ang),{color:'var(--c1)',grosor:3}]
      const fuera=t=>plataforma.fuera(x.v,t),dentro=t=>plataforma.dentro(x.v,x.W,t),r=x.v*T
      return esquema({alto:275,titulo:'Trayectoria de la bola vista desde el suelo y desde la plataforma',piezas:[
        ['circulo',140,130,R,{}],['circulo',420,130,R,{}],marca(140,x.W*T),marca(420,0),
        ['trazo',camino(fuera,140),{color:'var(--c2)',grosor:3}],['trazo',camino(dentro,420),{color:'var(--c2)',grosor:3}],fin(fuera,140),fin(dentro,420),
        ['texto',140,265,'desde el suelo'],['texto',420,265,'desde la plataforma']]})+
        `<p class="leyenda"><span><i style="background:var(--c2)"></i>bola</span><span><i style="background:var(--c1)"></i>raya pintada en la plataforma</span></p>`+
        datos([['Tiempo',cifra(T)+' s'],['La plataforma ha girado',cifra(x.W*T/rad)+'°'],['Coriolis al salir, $2\\Omega v$',cifra(2*Math.abs(x.W)*x.v)+' m/s²'],['Centrífuga al final',cifra(x.W*x.W*r)+' m/s²']].map(([n,y])=>[faTexto(n),y]))
    })
  }
})
