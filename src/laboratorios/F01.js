// Laboratorios de magnitudes y medida. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F01.mjs).
const rad=Math.PI/180
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Propagación de la incertidumbre ----------
const pendulo={
  // g a partir de la longitud (m) y el periodo (s), con la parte de la varianza que aporta cada dato.
  medir({L,uL,T,uT}){
    const g=4*Math.PI**2*L/T**2,rL=uL/L,rT=2*uT/T,r=Math.hypot(rL,rT)
    return {g,u:g*r,rL,rT,r,parteL:r?(rL/r)**2:0,peor:g*(rL+rT)}
  }
}
laboratorio('propagacion',{
  titulo:'¿Qué medida merece la pena mejorar?',
  texto:'Se mide $g$ con un péndulo de un metro. Cambia la incertidumbre de la longitud y la del periodo y mira cuánto aporta cada una al resultado.',
  fichas:['F01.05'],
  probar:['Busca dos incertidumbres con las que la longitud y el periodo aporten la mitad cada uno. ¿Qué relación guardan sus incertidumbres relativas?','Cuando el periodo aporta más del 95 %, ¿cuánto mejora el resultado al medir mejor la longitud?','Compara la combinación en cuadratura con el peor caso. ¿Cuándo se parecen más?'],
  modelo:pendulo,
  montar(host){
    simple(host,{uL:['Incertidumbre de la longitud',0,20,.5,2,'mm'],uT:['Incertidumbre del periodo',1,40,1,5,'ms']},v=>{
      const s=pendulo.medir({L:1,uL:v.uL/1000,T:2.006,uT:v.uT/1000}),x=40,ancho=480,corte=ancho*s.parteL
      const barra=(a,w,color)=>['linea',a,75,a+w,75,{color,grosor:36}]
      const piezas=[['texto',x,40,'Parte de la varianza que aporta cada dato',{ancla:'start'}]]
      if(corte>0)piezas.push(barra(x,corte,'var(--c1)'))
      if(corte<ancho)piezas.push(barra(x+corte,ancho-corte,'var(--c2)'))
      return esquema({alto:115,titulo:'Barra dividida según lo que aportan la longitud y el periodo a la varianza de g',piezas})+
        `<p class="leyenda"><span><i style="background:var(--c1)"></i>longitud, ${cifra(100*s.parteL)} %</span><span><i style="background:var(--c2)"></i>periodo, ${cifra(100*(1-s.parteL))} %</span></p>`+
        datos([['Valor de g',cifra(s.g)+' m/s²'],['Incertidumbre',cifra(s.u,2)+' m/s²'],['Relativa',cifra(100*s.r,2)+' %'],['En el peor caso',cifra(s.peor,2)+' m/s²']])
    })
  }
})

// ---------- Medidas repetidas ----------
const medidas={
  // Generador de números al azar con semilla (mulberry32): la misma semilla repite el mismo experimento.
  azar(semilla){
    let a=semilla>>>0
    return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
  },
  // n valores de una distribución normal, por el método de Box y Muller.
  generar({n,media,sigma,semilla}){
    const u=this.azar(semilla*7919)
    return Array.from({length:n},()=>media+sigma*Math.sqrt(-2*Math.log(1-u()))*Math.cos(2*Math.PI*u()))
  },
  resumir(x){
    const n=x.length,media=x.reduce((a,b)=>a+b,0)/n,s=Math.sqrt(x.reduce((a,b)=>a+(b-media)**2,0)/(n-1))
    return {media,s,u:s/Math.sqrt(n)}
  }
}
laboratorio('medidas',{
  titulo:'Repetir una medida',
  texto:'Un cronómetro mide una caída que dura exactamente 2 s. Cada medida se desvía al azar y, además, el aparato puede tener un sesgo fijo. La raya vertical marca el valor verdadero.',
  fichas:['F01.04','F01.06'],
  probar:['Sin sesgo, pasa de 10 a 1000 medidas. ¿Qué cambia más, la desviación típica o la incertidumbre de la media?','Pon un sesgo de 0,05 s. ¿Se arregla con más medidas?','Con 5 medidas, cambia varias veces de experimento. ¿Cuánto baila la desviación típica?'],
  modelo:medidas,
  montar(host){
    simple(host,{e:['Medidas, 10^{n}, con n',.5,3.5,.1,1.5,''],sigma:['Dispersión',.02,.2,.01,.1,'s'],sesgo:['Sesgo del aparato',-.1,.1,.01,0,'s'],semilla:['Experimento número',1,50,1,1,'']},v=>{
      const n=Math.round(10**v.e),x=medidas.generar({n,media:2+v.sesgo,sigma:v.sigma,semilla:v.semilla}),r=medidas.resumir(x)
      // Histograma en tramos iguales. La altura es la fracción de medidas de cada tramo.
      const a=1.4,b=2.6,k=30,w=(b-a)/k,cuenta=Array(k).fill(0)
      for(const m of x){const i=Math.floor((m-a)/w);if(i>=0&&i<k)cuenta[i]++}
      const puntos=cuenta.flatMap((c,i)=>[[a+i*w,100*c/n],[a+(i+1)*w,100*c/n]]),alto=Math.max(10,Math.ceil(Math.max(...cuenta)*100/n/10)*10)
      const campana=t=>100*w*Math.exp(-((t-r.media)**2)/(2*r.s**2))/(r.s*Math.sqrt(2*Math.PI))
      return grafica({x:[a,b],y:[0,alto],ejeX:'t (s)',ejeY:'medidas (%)',titulo:'Histograma de las medidas con la campana normal ajustada',series:[{puntos,relleno:true,nombre:'medidas'},{f:campana,nombre:'normal con esa media y esa desviación típica'},{puntos:[[2,0],[2,alto]],color:'var(--gris)',raya:true,nombre:'valor verdadero'}]})+
        datos([['Número de medidas',cifra(n,4)],['Media',cifra(r.media,4)+' s'],['Desviación típica',cifra(r.s)+' s'],['Incertidumbre de la media',cifra(r.u,2)+' s'],['Error real de la media',cifra(r.media-2,2)+' s']])
    })
  }
})

// ---------- Ajuste de una recta ----------
const recta={
  // Los datos del ejemplo resuelto de F01.07: fuerza en newtons y alargamiento en centímetros.
  datos:[[1,2.1],[2,3.9],[3,6.2],[4,7.8],[5,10]],
  suma:(d,m,n)=>d.reduce((s,[x,y])=>s+(y-m*x-n)**2,0),
  ajustar(d){
    const k=d.length,mx=d.reduce((s,p)=>s+p[0],0)/k,my=d.reduce((s,p)=>s+p[1],0)/k
    const sxx=d.reduce((s,p)=>s+(p[0]-mx)**2,0),m=d.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/sxx,n=my-m*mx
    return {m,n,um:Math.sqrt(this.suma(d,m,n)/(k-2)/sxx)}
  }
}
laboratorio('ajuste',{
  titulo:'Busca la mejor recta',
  texto:'Son los datos del muelle del ejemplo resuelto. Mueve la recta hasta que la suma de los cuadrados de los residuos sea la menor posible.',
  fichas:['F01.07'],
  probar:['Intenta bajar de 0,1 cm² antes de pulsar el botón.','Desde la mejor recta, sube un poco la pendiente. ¿Hacia dónde tienes que mover la ordenada para compensar?','¿Se nota más un error en la pendiente o en la ordenada en el origen?'],
  modelo:recta,
  montar(host){
    host.innerHTML='<div></div><div class="actions"><button class="btn" type="button">Mostrar la recta de mínimos cuadrados</button></div><div class="lab-vista"></div>'
    const [mandos,,vista]=host.children,d=recta.datos,mejor=recta.ajustar(d)
    const pintar=v=>{
      // Cada residuo es un segmento vertical entre el dato y la recta.
      const residuos=d.map(([x,y])=>({puntos:[[x,y],[x,v.m*x+v.n]],color:'var(--c3)'}))
      vista.innerHTML=grafica({x:[0,6],y:[-2,14],ejeX:'F (N)',ejeY:'x (cm)',titulo:'Datos del muelle, recta elegida y residuos',series:[{f:x=>v.m*x+v.n,nombre:'tu recta',color:'var(--c1)'},...residuos.map((r,i)=>i?r:{...r,nombre:'residuos'})],marcas:d.map(([x,y])=>({x,y,color:'var(--c2)'}))})+
        datos([['Pendiente',cifra(v.m)+' cm/N'],['Ordenada en el origen',cifra(v.n)+' cm'],['Suma de cuadrados',cifra(recta.suma(d,v.m,v.n))+' cm²'],['La menor posible',cifra(recta.suma(d,mejor.m,mejor.n))+' cm²']])
    }
    const v=controles(mandos,{m:['Pendiente',.5,3.5,.01,1.2,'cm/N'],n:['Ordenada en el origen',-2,4,.01,2,'cm']},pintar)
    host.querySelector('button').onclick=()=>{for(const k of ['m','n']){const i=mandos.querySelector(`[data-k=${k}]`);i.value=mejor[k];i.oninput()}}
    pintar(v)
  }
})

// ---------- Suma de vectores ----------
const vectores={
  sumar({a,A,b,B}){
    const ax=a*Math.cos(A*rad),ay=a*Math.sin(A*rad),bx=b*Math.cos(B*rad),by=b*Math.sin(B*rad),x=ax+bx,y=ay+by
    return {ax,ay,bx,by,x,y,modulo:Math.hypot(x,y),angulo:(Math.atan2(y,x)/rad+360)%360,escalar:ax*bx+ay*by,vectorial:ax*by-ay*bx}
  }
}
laboratorio('vectores',{
  titulo:'Sumar y multiplicar vectores',
  texto:'Dos fuerzas salen del mismo punto. Cambia su tamaño y su ángulo, medido desde el eje horizontal, y mira la suma y los dos productos. La escala del dibujo se ajusta sola.',
  fichas:['F01.08'],
  probar:['Con dos fuerzas de 5 N, consigue que la suma valga 5 N. ¿Qué ángulo forman?','¿Para qué ángulo se anula el producto escalar? ¿Y el vectorial?','Intercambia los dos ángulos. ¿Qué producto cambia de signo?'],
  modelo:vectores,
  montar(host){
    simple(host,{a:['Primera fuerza',0,10,.5,8,'N'],A:['Su ángulo',0,360,5,20,'°'],b:['Segunda fuerza',0,10,.5,6,'N'],B:['Su ángulo',0,360,5,100,'°']},v=>{
      const s=vectores.sumar(v),cx=280,cy=165,k=Math.min(18,148/Math.max(v.a,v.b,s.modulo,1)),p=(x,y)=>[cx+x*k,cy-y*k]
      const piezas=[['linea',90,cy,470,cy],['linea',cx,5,cx,325]]
      const flecha=(x,y,color)=>{if(Math.hypot(x,y)*k>12)piezas.push(['flecha',cx,cy,...p(x,y),'',{color}])}
      piezas.push(['linea',...p(s.ax,s.ay),...p(s.x,s.y),{raya:true}],['linea',...p(s.bx,s.by),...p(s.x,s.y),{raya:true}])
      flecha(s.ax,s.ay,'var(--c1)');flecha(s.bx,s.by,'var(--c3)');flecha(s.x,s.y,'var(--c2)')
      return esquema({alto:330,titulo:'Dos fuerzas, el paralelogramo que forman y su suma',piezas})+
        `<p class="leyenda">${[['primera','var(--c1)'],['segunda','var(--c3)'],['suma','var(--c2)']].map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</p>`+
        datos([['Suma',cifra(s.modulo)+' N'],['Ángulo de la suma',s.modulo<1e-9?'no tiene':cifra(s.angulo)+'°'],['Componentes',cifra(s.x)+' y '+cifra(s.y)+' N'],['Producto escalar',cifra(s.escalar)+' N²'],['Producto vectorial, en z',cifra(s.vectorial)+' N²']])
    })
  }
})
