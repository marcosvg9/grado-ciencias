// Laboratorios de óptica. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F10.mjs).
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
const G=Math.PI/180,fijo=x=>+x.toFixed(1)

// ---------- Refracción y reflexión ----------
const refraccion={
  // Ángulos en grados. Si hay reflexión total, no existe el rayo refractado y se refleja todo.
  calcular(n1,n2,g){
    const s=n1/n2*Math.sin(g*G),critico=n1>n2?Math.asin(n2/n1)/G:null,brewster=Math.atan(n2/n1)/G
    if(s>1)return {refractado:null,Rs:1,Rp:1,critico,brewster}
    const c1=Math.cos(g*G),c2=Math.sqrt(1-s*s)
    return {refractado:Math.asin(s)/G,Rs:((n1*c1-n2*c2)/(n1*c1+n2*c2))**2,Rp:((n2*c1-n1*c2)/(n2*c1+n1*c2))**2,critico,brewster}
  }
}
laboratorio('refraccion',{
  titulo:'¿Entra o rebota?',
  texto:'Un rayo de luz natural llega desde arriba a la superficie que separa dos medios. El grosor de cada línea indica cuánta luz lleva.',
  fichas:['F10.02','F10.08'],
  probar:['Pon agua arriba y aire abajo, y aumenta el ángulo. ¿Cuándo desaparece el rayo que sale?','¿A qué ángulo deja de reflejarse una de las polarizaciones?','Compara el vidrio y el diamante. ¿Cuál refleja más de frente?'],
  modelo:refraccion,
  montar(host){
    simple(host,{n1:['Índice de arriba',1,2.42,.01,1,''],n2:['Índice de abajo',1,2.42,.01,1.33,''],g:['Ángulo de incidencia',0,89,1,50,'°']},v=>{
      const s=refraccion.calcular(v.n1,v.n2,v.g),R=(s.Rs+s.Rp)/2,X=280,Y=150,l=135
      // Una flecha con grosor proporcional a la luz que lleva; las muy débiles quedan como un hilo.
      const rayo=(x1,y1,x2,y2,luz,color)=>[['linea',fijo(x1),fijo(y1),fijo(x2),fijo(y2),{color,grosor:fijo(1+6*luz)}]]
      const a=v.g*G,p=[['trazo','M20 150H540V290H20Z',{color:'none',relleno:v.n2>=v.n1?'var(--c1)':'var(--gris)'}],['linea',20,Y,540,Y,{color:'var(--tinta)'}],['linea',X,12,X,288,{raya:true}],
        ...rayo(X-l*Math.sin(a),Y-l*Math.cos(a),X,Y,1,'var(--c2)'),...rayo(X,Y,X+l*Math.sin(a),Y-l*Math.cos(a),R,'var(--c3)')]
      if(s.refractado!==null){const b=s.refractado*G;p.push(...rayo(X,Y,X+l*Math.sin(b),Y+l*Math.cos(b),1-R,'var(--c2)'))}
      p.push(['texto',60,30,'n = '+cifra(v.n1)],['texto',60,280,'n = '+cifra(v.n2)])
      return esquema({alto:300,titulo:'Rayo que llega a una superficie con '+v.g+' grados',piezas:p})+
        datos([['Ángulo de refracción',s.refractado===null?'reflexión total':cifra(s.refractado)+'°'],['Luz reflejada',cifra(100*R)+' %'],['Reflejo, polarización s',cifra(100*s.Rs)+' %'],['Reflejo, polarización p',cifra(100*s.Rp)+' %'],['Ángulo límite',s.critico?cifra(s.critico)+'°':'no hay'],['Ángulo de Brewster',cifra(s.brewster)+'°']])
    })
  }
})

// ---------- Una lente fina ----------
const lente={
  // Distancias en cm. Objeto real a la izquierda. imagen < 0 significa virtual.
  imagen(f,s){const inv=1/f-1/s;return Math.abs(inv)<1e-9?{s:Infinity,m:Infinity}:{s:1/inv,m:-1/inv/s}}
}
laboratorio('lente',{
  titulo:'Mueve el objeto y busca la imagen',
  texto:'La flecha oscura es el objeto. Los tres rayos salen de su punta. Donde se cruzan, o donde parecen cruzarse, está la imagen.',
  fichas:['F10.03','F10.04'],
  probar:['Acerca el objeto hasta que pase del foco. ¿Qué le ocurre a la imagen?','¿Dónde tiene que estar para que la imagen sea del mismo tamaño?','Pon una focal negativa. ¿Consigues alguna imagen real?'],
  modelo:lente,
  montar(host){
    simple(host,{s:['Distancia del objeto',4,60,.5,30,'cm'],f:['Distancia focal: positiva converge, negativa diverge',-25,25,1,12,'cm']},v=>{
      if(v.f===0)return '<p class="ayuda">Una distancia focal de cero no existe. Mueve el control.</p>'
      const s=lente.imagen(v.f,v.s),esc=4.4,X=280,Y=140,h=9,x=u=>fijo(X+u*esc),y=u=>fijo(Y-u*esc),dentro=Math.abs(s.s)<=62&&Math.abs(s.m*h)<=31,real=s.s>0
      // Cada rayo sale de la punta, llega a la lente a una altura y sale hacia la imagen. Se corta en el borde del dibujo.
      const rayos=[[h,'var(--c2)'],[0,'var(--c3)'],[Math.abs(v.s-v.f)<.01?NaN:-h*v.f/(v.s-v.f),'var(--gris)']].filter(([a])=>Math.abs(a)<31)
      const p=[['linea',5,Y,555,Y,{raya:true}],['linea',X,12,X,268,{color:'var(--c1)',grosor:4}],['flecha',x(-v.s),Y,x(-v.s),y(h),'',{color:'var(--tinta)'}]]
      for(const [a,color] of rayos){
        const m=-h/v.s*(a===0?1:0)+(a===0?0:(a-h)/v.s-a/v.f),pend=a===0?-h/v.s:m
        let fin=62;for(const tope of [31,-31]){const u=(tope-a)/pend;if(u>0&&u<fin)fin=u}
        p.push(['linea',x(-v.s),y(h),X,y(a),{color}],['linea',X,y(a),x(fin),y(a+pend*fin),{color}])
        if(!real&&dentro)p.push(['linea',X,y(a),x(s.s),y(s.m*h),{color,raya:true}])
      }
      for(const u of [-v.f,v.f])p.push(['circulo',x(u),Y,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',x(u),Y+22,'F'])
      if(dentro)p.push(['flecha',x(s.s),Y,x(s.s),y(s.m*h),'',{color:'var(--c1)'}])
      return esquema({alto:280,titulo:'Formación de la imagen en una lente',piezas:p})+
        datos([['Imagen',!isFinite(s.s)?'en el infinito':real?'real, invertida':'virtual, derecha'],['Distancia a la lente',isFinite(s.s)?cifra(Math.abs(s.s))+' cm':'—'],['Aumento',isFinite(s.m)?cifra(s.m):'—'],['Potencia',cifra(100/v.f)+' dioptrías'],['En el dibujo',dentro?'se ve':'queda fuera']])
    })
  }
})

// ---------- Espejo esférico frente a parabólico ----------
const espejo={
  // Punto del eje, medido desde el centro del espejo, por donde pasa un rayo paralelo que llega a altura h.
  // Esfera de radio R: R − R/(2·cos θ). La parábola de igual curvatura lo lleva siempre a R/2.
  esfera(h,R){return R-R/(2*Math.sqrt(1-(h/R)**2))},
  parabola:(h,R)=>R/2,
  // Radio de la mancha en el plano focal R/2 que deja el rayo del borde.
  mancha(h,R){const t=Math.asin(h/R),z=R-R*Math.cos(t),x=this.esfera(h,R);return Math.abs(h*(1-(R/2-z)/(x-z)))}
}
laboratorio('espejo',{
  titulo:'¿Por qué los telescopios no son esféricos?',
  texto:'Rayos paralelos llegan a un espejo de 2 metros de radio. En la esfera, los del borde cruzan el eje antes. La gráfica muestra dónde lo cruza cada uno.',
  fichas:['F10.03','F10.05'],
  probar:['Con el espejo casi plano, de 10 cm de radio, ¿se nota la diferencia?','Duplica la abertura. ¿Cuántas veces crece la mancha?','¿Cuál es la mayor abertura que deja la mancha por debajo de 0,1 mm?'],
  modelo:espejo,
  montar(host){
    simple(host,{h:['Radio del espejo, desde el eje al borde',5,120,1,60,'cm'],tipo:['Forma: 1 esfera, 2 parábola',1,2,1,1,'']},v=>{
      const R=200,H=v.h,esf=v.tipo===1,z=h=>esf?R-Math.sqrt(R*R-h*h):h*h/(2*R),foco=h=>esf?espejo.esfera(h,R):R/2
      // Escala de 2 puntos por centímetro, con el espejo a la derecha.
      const x=u=>fijo(520-2*u),y=u=>fijo(140-u),p=[['linea',20,140,540,140,{raya:true}],['trazo','M'+puntos(-H,H,z,60).map(([a,b])=>x(b)+' '+y(a)).join('L'),{color:'var(--tinta)',grosor:4}]]
      for(const k of [-1,-.8,-.6,-.4,-.2,.2,.4,.6,.8,1]){const h=k*H,a=z(h),b=foco(h),fin=b+(b-a)*.6;p.push(['linea',20,y(h),x(a),y(h),{color:'var(--c1)',grosor:1.5}],['linea',x(a),y(h),x(fin),y(h*(1-(fin-a)/(b-a))),{color:'var(--c2)',grosor:1.5}])}
      return esquema({alto:280,titulo:'Rayos paralelos en un espejo '+(esf?'esférico':'parabólico'),piezas:p})+
        grafica({x:[0,120],y:[60,105],alto:220,ejeX:'altura del rayo (cm)',ejeY:'cruza el eje a (cm)',titulo:'Distancia al espejo del punto donde cada rayo cruza el eje',series:[{f:h=>espejo.esfera(h,R),nombre:'esfera'},{f:()=>100,nombre:'parábola',raya:true}],marcas:[{x:H,y:foco(H)}]})+
        datos([['El rayo del borde cruza a',cifra(foco(H))+' cm'],['Radio de la mancha a 100 cm',esf?cifra(10*espejo.mancha(H,R))+' mm':'0 mm'],['Número f',cifra(100/(2*H))]])
    })
  }
})

// ---------- El color de una lámina de jabón ----------
const lamina={
  // Parte reflejada de frente por una lámina en el aire, con todos los rebotes. Grosor y longitud de onda en nm.
  R(e,l,n){const r=((n-1)/(n+1))**2,F=4*r/(1-r)**2,s=Math.sin(2*Math.PI*n*e/l)**2;return F*s/(1+F*s)},
  // Sensibilidad de los tres receptores del observador CIE 1931, con el ajuste de Wyman, Sloan y Shirley (2013).
  cie(l){
    const g=(m,a,b)=>Math.exp(-.5*((l-m)/(l<m?a:b))**2)
    return [1.056*g(599.8,37.9,31)+.362*g(442,16,26.7)-.065*g(501.1,20.4,26.2),.821*g(568.8,46.9,40.5)+.286*g(530.9,16.3,31.1),1.217*g(437,11.8,36)+.681*g(459,26,13.8)]
  },
  // Color de pantalla de un espectro f(λ), respecto a un blanco de energía constante. Devuelve tres valores de 0 a 255.
  color(f,brillo=1){
    const s=[0,0,0],b=[0,0,0]
    for(let l=380;l<=740;l+=5)this.cie(l).forEach((c,i)=>{s[i]+=c*f(l);b[i]+=c})
    const [X,Y,Z]=s.map((v,i)=>v/b[i]*[.9505,1,1.089][i]*brillo)
    return [3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z].map(c=>{c=Math.min(1,Math.max(0,c));return Math.round(255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055))})
  }
}
laboratorio('lamina',{
  titulo:'El color de una pompa',
  texto:'Una lámina de jabón refleja unos colores y anula otros según su grosor. La banda enseña el color que se ve para cada grosor, con luz blanca y de frente.',
  fichas:['F10.06','F10.09'],
  probar:['Baja el grosor hasta casi cero. ¿De qué color se ve? ¿Por qué no es blanca?','¿Con qué grosor aparece el primer azul? ¿Y el primer rojo?','Con más de 1000 nm los colores palidecen. Mira la gráfica: ¿cuántos picos hay en el visible?'],
  modelo:lamina,
  montar(host){
    simple(host,{e:['Grosor',5,1500,5,310,'nm'],n:['Índice',1.2,1.6,.01,1.33,'']},v=>{
      const r=((v.n-1)/(v.n+1))**2,tope=100*4*r/(1+r)**2,brillo=100/tope,rgb=e=>'rgb('+lamina.color(l=>lamina.R(e,l,v.n),brillo).join(',')+')'
      // La banda es una fila de rectángulos de color, y la marca señala el grosor elegido.
      const N=150,w=520/N,banda=`<svg viewBox="0 0 560 70" role="img" aria-label="Color de la lámina según el grosor">${Array.from({length:N},(_,i)=>`<rect x="${(20+i*w).toFixed(2)}" y="8" width="${(w+.4).toFixed(2)}" height="36" fill="${rgb((i+.5)*10)}"/>`).join('')}<path d="M${(20+520*v.e/1500).toFixed(1)} 4V50" stroke="var(--tinta)" stroke-width="2.5"/><text x="20" y="66">0 nm</text><text x="540" y="66" text-anchor="end">1500 nm</text></svg>`
      const picos=[];for(let m=0;m<12;m++){const l=2*v.n*v.e/(m+.5);if(l>=380&&l<=740)picos.push(cifra(l))}
      return banda+`<div style="height:56px;border-radius:10px;border:1px solid var(--borde);background:${rgb(v.e)}" role="img" aria-label="Color para el grosor elegido"></div>`+
        grafica({x:[380,740],y:[0,tope*1.1],ejeX:'longitud de onda (nm)',ejeY:'luz reflejada (%)',titulo:'Reflexión de la lámina según el color',series:[{f:l=>100*lamina.R(v.e,l,v.n)}]})+
        datos([['Camino óptico',cifra(2*v.n*v.e)+' nm'],['Colores más reflejados',picos.length?picos.join(' y ')+' nm':'ninguno en el visible'],['Reflexión máxima',cifra(tope)+' %']])
    })
  }
})

// ---------- Una y dos rendijas ----------
const rendijas={
  // Intensidad relativa al centro. Longitudes en micras, distancia a la pantalla L y posición y en metros.
  I(y,l,a,d,L,N){
    const s=y/Math.hypot(y,L),b=Math.PI*a*s/l,g=Math.PI*d*s/l,una=Math.abs(b)<1e-9?1:(Math.sin(b)/b)**2
    const varias=Math.abs(Math.sin(g))<1e-7?1:(Math.sin(N*g)/(N*Math.sin(g)))**2
    return una*varias
  }
}
laboratorio('rendijas',{
  titulo:'De una rendija a una red',
  texto:'Luz de un solo color cruza unas rendijas iguales y llega a una pantalla a 2 metros. La banda es lo que se vería, y la línea de trazos, lo que daría una sola rendija.',
  fichas:['F10.06','F10.07'],
  probar:['Con una rendija, hazla más estrecha. ¿Se estrecha la mancha?','Pon dos, tres y diez rendijas. ¿Cambian de sitio los máximos?','Busca una separación que sea el triple de la anchura. ¿Qué máximo desaparece?'],
  modelo:rendijas,
  montar(host){
    simple(host,{N:['Número de rendijas',1,10,1,2,''],l:['Longitud de onda',400,700,5,630,'nm'],a:['Anchura de cada una',5,100,5,20,'μm'],d:['Separación entre ellas',20,300,5,100,'μm']},v=>{
      const d=Math.max(v.d,v.a),f=mm=>rendijas.I(mm/1000,v.l/1000,v.a,d,2,v.N),una=mm=>rendijas.I(mm/1000,v.l/1000,v.a,d,2,1)
      const c=lamina.color(l=>Math.exp(-(((l-v.l)/6)**2)),25),n=400,w=520/n
      const banda=`<svg viewBox="0 0 560 50" role="img" aria-label="Franjas en la pantalla"><rect x="20" y="4" width="520" height="42" fill="#000"/>${Array.from({length:n},(_,i)=>{const k=f(-80+(i+.5)*160/n);return k<.004?'':`<rect x="${(20+i*w).toFixed(2)}" y="4" width="${(w+.3).toFixed(2)}" height="42" fill="rgb(${c})" opacity="${Math.sqrt(k).toFixed(3)}"/>`}).join('')}</svg>`
      return banda+grafica({x:[-80,80],y:[0,1.05],ejeX:'posición en la pantalla (mm)',ejeY:'intensidad (relativa)',titulo:'Intensidad en la pantalla',series:[{puntos:puntos(-80,80,f,1600),nombre:v.N===1?'una rendija':v.N+' rendijas'},...(v.N>1?[{puntos:puntos(-80,80,una,400),nombre:'envolvente de una',raya:true,color:'var(--gris)'}]:[])]})+
        datos([['Entre dos máximos',v.N>1?cifra(2*v.l/d)+' mm':'solo hay uno grande'],['Mancha central de una rendija',cifra(4*v.l/v.a)+' mm'],['Separación usada',v.N>1?d+' μm'+(d>v.d?', la mínima posible':''):'—']])
    })
  }
})

// ---------- Polarizadores ----------
const polarizadores={
  // Parte de una luz natural que cruza un polarizador a 0°, n intermedios repartidos por igual y otro a un ángulo final.
  reparto:(fin,n)=>.5*Math.cos(fin*G/(n+1))**(2*(n+1)),
  // Un solo intermedio a un ángulo t.
  uno:(t,fin)=>.5*Math.cos(t*G)**2*Math.cos((fin-t)*G)**2
}
laboratorio('polarizadores',{
  titulo:'Más filtros, más luz',
  texto:'Luz natural cruza un polarizador a 0°, otro intermedio y un tercero. La curva da la luz que sale según el ángulo del intermedio.',
  fichas:['F10.08'],
  probar:['Con el último a 90°, ¿qué ángulo del intermedio deja pasar más luz?','Pon el intermedio a 0°. ¿Por qué sale lo mismo que si no estuviera?','¿Cuántos intermedios bien repartidos hacen falta para que pase más del 40 %?'],
  modelo:polarizadores,
  montar(host){
    simple(host,{t:['Ángulo del intermedio',0,180,1,30,'°'],fin:['Ángulo del último',0,90,1,90,'°'],n:['Intermedios bien repartidos',0,30,1,1,'']},v=>{
      const I=100*polarizadores.uno(v.t,v.fin)
      return grafica({x:[0,180],y:[0,55],ejeX:'ángulo del intermedio (°)',ejeY:'luz que sale (%)',titulo:'Luz que cruza tres polarizadores',series:[{f:t=>100*polarizadores.uno(t,v.fin)}],marcas:[{x:v.t,y:I,color:'var(--c2)'}]})+
        datos([['Sale con ese intermedio',cifra(I<1e-9?0:I)+' %'],['Sin ningún intermedio',cifra(50*Math.cos(v.fin*G)**2<1e-9?0:50*Math.cos(v.fin*G)**2)+' %'],['Con '+v.n+' bien repartidos',cifra(100*polarizadores.reparto(v.fin,v.n)<1e-9?0:100*polarizadores.reparto(v.fin,v.n))+' %'],['Polarización a la salida',v.fin+'°']])
    })
  }
})
