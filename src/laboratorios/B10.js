// Laboratorios de biología del desarrollo. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B10.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Gradientes de morfógeno ----------
const morfogeno={
  // Perfil estacionario de producción en un borde con difusión y degradación: C = C0·e^(-x/λ).
  lambda:(D,k)=>Math.sqrt(D/k),
  conc:(x,C0,D,k)=>C0*Math.exp(-x/morfogeno.lambda(D,k)),
  // Posición del umbral: x = λ·ln(C0/Cu). Devuelve 0 si el umbral está por encima de la fuente.
  umbral:(C0,Cu,D,k)=>C0<=Cu?0:morfogeno.lambda(D,k)*Math.log(C0/Cu),
  // Cuánto se desplaza la frontera al multiplicar la fuente por un factor f.
  desplazamiento:(f,D,k)=>morfogeno.lambda(D,k)*Math.log(f)
}
laboratorio('morfogeno',{
  titulo:'La bandera francesa',
  texto:'Una fuente en el borde izquierdo produce un morfógeno que difunde y se degrada. Mueve los dos umbrales y mira dónde caen las fronteras entre las tres regiones. Después reduce la fuente a la mitad y comprueba cuánto se mueve el patrón: ese es el problema que los embriones reales resuelven comparando dos gradientes opuestos.',
  fichas:['B10.03','B10.05'],
  probar:['¿Cuánto se desplaza la frontera si la fuente baja a la mitad?','Sube la degradación. ¿Qué le pasa al alcance del gradiente?','Con λ de 100 μm, ¿qué umbral deja la frontera justo en 200 μm?'],
  modelo:morfogeno,
  montar(host){
    simple(host,{C0:['Concentración en la fuente',10,200,5,100,''],D:['Difusión',0.5,10,.5,1,'μm²/s'],k:['Degradación',.2,5,.1,1,'·10⁻⁴ /s'],ua:['Umbral alto',5,80,1,40,''],ub:['Umbral bajo',1,40,1,10,'']},v=>{
      const k=v.k*1e-4, lam=morfogeno.lambda(v.D,k)
      const xa=morfogeno.umbral(v.C0,v.ua,v.D,k), xb=morfogeno.umbral(v.C0,v.ub,v.D,k)
      const xaM=morfogeno.umbral(v.C0/2,v.ua,v.D,k)
      return grafica({x:[0,600],y:[0,200],ejeX:'posición (μm)',ejeY:'concentración',titulo:'Gradiente y umbrales',
        series:[{f:x=>morfogeno.conc(x,v.C0,v.D,k),nombre:'fuente entera'},
                {f:x=>morfogeno.conc(x,v.C0/2,v.D,k),nombre:'media fuente',raya:true},
                {f:()=>v.ua,nombre:'umbral alto',raya:true},
                {f:()=>v.ub,nombre:'umbral bajo',raya:true}],
        marcas:[{x:xa,y:v.ua,texto:'A'},{x:xb,y:v.ub,texto:'B'}]})
      +datos([['Alcance λ',cifra(lam)+' μm'],['Frontera alta',cifra(xa)+' μm'],['Frontera baja',cifra(xb)+' μm'],
              ['Anchura de la banda central',cifra(xb-xa)+' μm'],['Frontera alta con media fuente',cifra(xaM)+' μm'],
              ['Desplazamiento',cifra(xa-xaM)+' μm']])
    })
  }
})

// ---------- Reloj y frente de los somitas ----------
const somitas={
  // Un somita por cada ciclo del reloj mientras el embrión se alarga.
  numero:(t,T)=>Math.floor(t/T),
  // Longitud de cada somita: lo que avanza el frente en un periodo.
  tamano:(vel,T)=>vel*T,
  // Longitud total ocupada por los somitas formados.
  total:(t,T,vel)=>somitas.numero(t,T)*somitas.tamano(vel,T),
  // Periodo necesario para formar n somitas en un tiempo dado.
  periodo:(t,n)=>t/n
}
laboratorio('somitas',{
  titulo:'El reloj de las vértebras',
  texto:'Cada vez que el reloj genético completa un ciclo, el frente que recorre el embrión fija un somita, el bloque que dará una vértebra y sus músculos. Cambia el periodo del reloj y la velocidad del frente y mira cuántas vértebras salen y de qué tamaño. Una serpiente no tiene un reloj distinto: lo tiene más rápido respecto a lo que tarda en alargarse.',
  fichas:['B10.03','B10.04'],
  probar:['¿Cuántos somitas salen con un periodo de 90 minutos y 30 horas de alargamiento?','Baja el periodo a la mitad sin tocar nada más. ¿Qué le pasa al tamaño de cada somita?','¿Qué periodo hace falta para formar 300 somitas en 15 días?'],
  modelo:somitas,
  montar(host){
    simple(host,{T:['Periodo del reloj',0.2,8,.1,1.5,'h'],t:['Duración del alargamiento',10,400,10,50,'h'],vel:['Velocidad del frente',5,150,5,60,'μm/h']},v=>{
      const n=somitas.numero(v.t,v.T), s=somitas.tamano(v.vel,v.T)
      return grafica({x:[0,400],y:[0,400],ejeX:'tiempo (h)',ejeY:'somitas formados',titulo:'Un somita por ciclo',
        series:[{f:t=>Math.min(somitas.numero(t,v.T),400),nombre:'periodo actual'},
                {f:t=>Math.min(somitas.numero(t,v.T*2),400),nombre:'reloj el doble de lento',raya:true}],
        marcas:[{x:v.t,y:Math.min(n,400),texto:'final'}]})
      +datos([['Somitas formados',cifra(n)],['Tamaño de cada somita',cifra(s)+' μm'],
              ['Longitud total',cifra(somitas.total(v.t,v.T,v.vel)/1000)+' mm'],
              ['Periodo para 33 somitas',cifra(somitas.periodo(v.t,33))+' h']])
    })
  }
})

// ---------- Filotaxis ----------
const filotaxis={
  // Ángulo acumulado de la hoja n, reducido a una vuelta.
  angulo:(n,a)=>((n*a)%360+360)%360,
  // Separación angular mínima entre la hoja n y cualquiera de las anteriores.
  separacion(n,a){let m=360;for(let i=0;i<n;i++){const d=Math.abs(filotaxis.angulo(n,a)-filotaxis.angulo(i,a));m=Math.min(m,d,360-d)}return m},
  // Ángulo de oro: 360/φ², con φ el número áureo.
  oro:()=>360/((1+Math.sqrt(5))/2)**2,
  // Peor solapamiento de las n primeras hojas: la separación más pequeña que aparece.
  peor(n,a){let m=360;for(let i=1;i<n;i++)m=Math.min(m,filotaxis.separacion(i,a));return m}
}
laboratorio('filotaxis',{
  titulo:'¿Por qué 137,5 grados?',
  texto:'Cada hoja nueva sale girada un ángulo fijo respecto a la anterior. Prueba con 90, con 180 y con 137,5 grados y mira cuándo una hoja cae justo encima de otra. El ángulo de oro es el que más retrasa esa coincidencia, y no está escrito en ningún gen: emerge de cómo se reparte la auxina.',
  fichas:['B10.08'],
  probar:['Con 90 grados, ¿qué hoja cae encima de la primera?','¿Cuál es la menor separación entre 20 hojas con el ángulo de oro?','Prueba 137 y 138 grados. ¿Cambia mucho el resultado?'],
  modelo:filotaxis,
  montar(host){
    simple(host,{a:['Ángulo entre hojas',60,200,.5,137.5,'°'],n:['Número de hojas',3,34,1,13,'']},v=>{
      const piezas=[['circulo',250,120,5,{relleno:'#333'}]]
      for(let i=0;i<v.n;i++){
        const th=filotaxis.angulo(i,v.a)*Math.PI/180, r=28+80*i/v.n
        const x=250+r*Math.sin(th), y=120-r*Math.cos(th)
        piezas.push(['linea',250,120,x,y],['circulo',x,y,4,{relleno:'#39a'}],['texto',x,y-9,String(i+1)])
      }
      return esquema({alto:250,titulo:'Posición de cada hoja vista desde arriba',piezas})
      +datos([['Ángulo de oro',filotaxis.oro().toFixed(1)+' °'],['Ángulo usado',v.a.toFixed(1)+' °'],
              ['Separación de la última hoja',filotaxis.separacion(v.n-1,v.a).toFixed(1)+' °'],
              ['Peor separación de todas',filotaxis.peor(v.n,v.a).toFixed(1)+' °']])
    })
  }
})

// ---------- Regeneración ----------
const blastema={
  // Crecimiento hacia un tamaño final: L = Lf(1-e^(-kt)).
  largo:(t,Lf,k)=>Lf*(1-Math.exp(-k*t)),
  // Tiempo para alcanzar una fracción f del tamaño final.
  tiempo:(f,k)=>-Math.log(1-f)/k,
  // Fracción alcanzada en un tiempo dado.
  fraccion:(t,k)=>1-Math.exp(-k*t),
  // Células del blastema necesarias para un volumen, con una célula por picolitro de tejido.
  celulas:(Lf,grosor)=>Lf*grosor*grosor*1e3
}
laboratorio('blastema',{
  titulo:'Rehacer una pata',
  texto:'Tras la amputación, el ajolote forma un blastema y la pata vuelve a crecer deprisa al principio y cada vez más despacio. Ajusta el tamaño final y la constante de crecimiento y mira cuánto tarda en llegar al 63, al 95 y al 99 por ciento. Una amputación más distal deja menos que rehacer y termina antes.',
  fichas:['B10.09','B10.07'],
  probar:['¿Cuántos días tarda en llegar al 95 % del tamaño final?','Duplica la constante k. ¿Se reduce el tiempo a la mitad?','Con un tamaño final de 20 mm, ¿cuánto mide a los 10 días?'],
  modelo:blastema,
  montar(host){
    simple(host,{Lf:['Tamaño final',5,40,1,20,'mm'],k:['Constante de crecimiento',.01,.2,.005,.05,'1/día'],grosor:['Grosor de la pata',1,6,.5,3,'mm']},v=>{
      return grafica({x:[0,120],y:[0,40],ejeX:'días desde la amputación',ejeY:'longitud (mm)',titulo:'La pata vuelve a crecer',
        series:[{f:t=>blastema.largo(t,v.Lf,v.k),nombre:'k actual'},
                {f:t=>blastema.largo(t,v.Lf,v.k*2),nombre:'k doble',raya:true}],
        marcas:[{x:blastema.tiempo(.95,v.k),y:v.Lf*.95,texto:'95 %'}]})
      +datos([['63 % del tamaño',cifra(blastema.tiempo(.63,v.k))+' días'],
              ['95 % del tamaño',cifra(blastema.tiempo(.95,v.k))+' días'],
              ['99 % del tamaño',cifra(blastema.tiempo(.99,v.k))+' días'],
              ['Longitud a los 30 días',cifra(blastema.largo(30,v.Lf,v.k))+' mm'],
              ['Células estimadas del blastema',cifra(blastema.celulas(v.Lf,v.grosor))]])
    })
  }
})
