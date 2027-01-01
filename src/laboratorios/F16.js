// Laboratorios del bloque F16 · Astrofísica y cosmología
// Cada modelo es una función pura que comprueba comprobar-F16.mjs. El dibujo solo la usa.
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

// Constantes: radio solar en km, temperatura solar en K y radio de Schwarzschild de una masa solar en km.
const SOL={R:695700,T:5772,rs:2.953}
// Número grande en palabras: años que pueden ser millones o miles de millones.
const annos=a=>a>=1e9?cifra(a/1e9)+' mil millones de años':a>=1e6?cifra(a/1e6)+' millones de años':cifra(a)+' años'

// ---------- Paralaje y magnitudes ----------
const escalera={pc:mas=>1000/mas,absoluta:(m,d,A)=>m-A-5*Math.log10(d/10),soles:M=>10**(.4*(4.83-M))}
laboratorio('distancia-a-estrella',{
  titulo:'¿Está cerca o es potente?',
  texto:'Mide la paralaje y el brillo de una estrella y averigua cuánta luz emite. La paralaje va en milésimas de segundo de arco.',
  fichas:['F16.01'],
  probar:['Sirio: paralaje 379 y magnitud −1,5. ¿Cuántos soles emite?','Rigel: paralaje 3,8 y magnitud 0,1. Se ve menos que Sirio. ¿Cuál emite más?','Añade polvo. ¿Qué error cometerías si no lo supieras?'],
  modelo:escalera,
  montar(host){
    simple(host,{p:['Paralaje',1,400,.1,379,'mas'],m:['Magnitud aparente',-2,12,.1,-1.5,''],A:['Polvo',0,3,.1,0,'mag']},v=>{
      const d=escalera.pc(v.p),M=escalera.absoluta(v.m,d,v.A),L=escalera.soles(M)
      // Eje horizontal logarítmico: la magnitud aparente que tendría la misma estrella a otras distancias.
      return grafica({x:[0,3],y:[-16,4],ejeX:'logaritmo de la distancia en pársecs',ejeY:'magnitud, con signo menos',titulo:'Cómo se vería más cerca o más lejos',series:[{puntos:puntos(0,3,x=>-(M+v.A+5*x-5),60).filter(q=>q[1]>=-16&&q[1]<=4)}],marcas:-v.m>=-16&&-v.m<=4?[{x:Math.log10(d),y:-v.m}]:[]})+
        datos([['Distancia',cifra(d)+' pc, '+cifra(d*3.2616)+' años luz'],['Magnitud absoluta',cifra(M)],['Emite como',cifra(L)+' soles']])
    })
  }
})

// ---------- Radio de una estrella ----------
const estrella={radio:(L,T)=>Math.sqrt(L)*(SOL.T/T)**2,pico:T=>2.898e6/T}
// Secuencia principal aproximada: pares (temperatura en miles de K, logaritmo de la luminosidad).
const SECUENCIA=[[28,4.4],[20,3.7],[15,2.95],[11,2.1],[9,1.45],[7.5,.95],[6.4,.35],[5.8,0],[5,-.45],[4.2,-1],[3.6,-1.7],[3.1,-2.6]]
laboratorio('mapa-de-estrellas',{
  titulo:'¿Gigante o enana?',
  texto:'Mueve la estrella por el diagrama de Hertzsprung y Russell y mira qué tamaño le toca. Aquí lo frío queda a la izquierda, al revés que en los libros.',
  fichas:['F16.02'],
  probar:['Pon 3600 K y logaritmo 5: Betelgeuse. ¿Hasta qué planeta llegaría?','Pon 25 000 K y logaritmo −1,3: Sirio B. ¿Con qué cuerpo se compara?','Busca cómo moverte por el diagrama sin cambiar el radio.'],
  modelo:estrella,
  montar(host){
    simple(host,{T:['Temperatura',2600,30000,100,5800,'K'],l:['Luz emitida, log L',-4,6,.1,0,'']},v=>{
      const R=estrella.radio(10**v.l,v.T),ua=R*SOL.R/149597871
      return grafica({x:[0,30],y:[-4,6],ejeX:'temperatura (miles de K)',ejeY:'log L (Sol = 0)',titulo:'Diagrama de Hertzsprung y Russell',series:[{puntos:SECUENCIA,nombre:'secuencia principal'},{puntos:puntos(2.6,30,t=>2*Math.log10(R)+4*Math.log10(t*1000/SOL.T),120).filter(q=>q[1]>=-4&&q[1]<=6),nombre:'mismo radio',raya:true}],marcas:[{x:v.T/1000,y:v.l}]})+
        datos([['Radio',R>=.1?cifra(R)+' soles':cifra(R*SOL.R/6371)+' Tierras'],['En el lugar del Sol',ua>=1.524?'más allá de Marte':ua>=1?'se traga la Tierra':ua>=.387?'se traga Mercurio':'no alcanza a Mercurio'],['Máximo de luz',cifra(estrella.pico(v.T))+' nm']])
    })
  }
})

// ---------- Vida y final según la masa ----------
const vida={L:M=>M**3.5,anos:M=>1e10*M**-2.5,
  final:M=>M<.08?'nunca prende: enana marrón':M<8?'enana blanca':M<25?'supernova y estrella de neutrones':'agujero negro, casi siempre'}
laboratorio('vida-de-estrella',{
  titulo:'¿Vivir mucho o brillar mucho?',
  texto:'La masa con que nace una estrella decide casi todo. Cuentas aproximadas, y los límites entre finales no son nítidos.',
  fichas:['F16.03','F16.04'],
  probar:['¿Cuántas veces menos vive una estrella de 10 soles que el Sol?','Busca la masa que vive lo mismo que el universo, 13 800 millones de años.','Busca la estrella que se está acabando ahora en un cúmulo de 600 millones de años.'],
  modelo:vida,
  montar(host){
    simple(host,{M:['Masa',.1,40,.1,1,'soles']},v=>{
      const a=vida.anos(v.M)
      return grafica({x:[-1,1.61],y:[6,13],ejeX:'logaritmo de la masa (Sol = 0)',ejeY:'log de los años de vida',titulo:'Duración según la masa',series:[{puntos:puntos(-1,1.61,x=>Math.log10(vida.anos(10**x)),60)},{puntos:[[-1,Math.log10(13.8e9)],[1.61,Math.log10(13.8e9)]],nombre:'edad del universo',raya:true}],marcas:[{x:Math.log10(v.M),y:Math.log10(a)}]})+
        datos([['Brilla como',cifra(vida.L(v.M))+' soles'],['Vive',annos(a)],['Acaba en',vida.final(v.M)]])
    })
  }
})

// ---------- Enana blanca, estrella de neutrones, agujero negro ----------
const restos={
  // Enana blanca: ajuste de Nauenberg, radio en soles con μe=2 y límite en 1,44 masas solares.
  enana:M=>M>=1.44?0:.01125*Math.sqrt((M/1.44)**(-2/3)-(M/1.44)**(2/3)),
  horizonte:M=>SOL.rs*M,
  tipo:M=>M<1.44?'enana blanca':M<2.3?'estrella de neutrones':'agujero negro',
  // Radio en km. Para neutrones se toma 12 km, casi igual a cualquier masa.
  radio:M=>M<1.44?restos.enana(M)*SOL.R:M<2.3?12:restos.horizonte(M),
  // Densidad media en kg/m³ y velocidad de escape en fracción de c.
  densidad:M=>M*1.989e30/(4/3*Math.PI*(restos.radio(M)*1000)**3),
  escape:M=>Math.sqrt(restos.horizonte(M)/restos.radio(M))
}
laboratorio('resto-de-estrella',{
  titulo:'¿Qué aguanta este peso?',
  texto:'Masa de lo que queda al morir la estrella, no de la estrella entera. El paso de neutrones a agujero negro se ha puesto en 2,3 soles, pero no se conoce bien.',
  fichas:['F16.05'],
  probar:['Sube la masa de una enana blanca. ¿Crece o encoge?','Cruza 1,44 soles. ¿Por cuánto se divide el radio?','¿Cuál es la velocidad de escape de una estrella de neutrones?'],
  modelo:restos,
  montar(host){
    simple(host,{M:['Masa del resto',.2,5,.01,.6,'soles']},v=>{
      const R=restos.radio(v.M),rho=restos.densidad(v.M)
      return grafica({x:[0,5],y:[0,5],ejeX:'masa (soles)',ejeY:'log del radio en km',titulo:'Tamaño de los restos estelares',series:[
        {puntos:puntos(.2,1.4395,m=>Math.log10(restos.radio(m)),200),nombre:'enana blanca'},{puntos:[[1.44,Math.log10(12)],[2.3,Math.log10(12)]],nombre:'neutrones'},{puntos:puntos(2.3,5,m=>Math.log10(restos.horizonte(m)),40),nombre:'agujero negro'}],marcas:[{x:v.M,y:Math.log10(R)}]})+
        datos([['Es',restos.tipo(v.M)],['Radio',cifra(R)+' km'],v.M<2.3?['Un centímetro cúbico pesa',rho*1e-9>=1000?cifra(rho*1e-9/1e6)+' millones de toneladas':cifra(rho*1e-9)+' toneladas']:['Un centímetro cúbico pesa','no tiene sentido'],['Velocidad de escape',v.M<2.3?cifra(100*restos.escape(v.M))+' % de la luz':'la de la luz']])
    })
  }
})

// ---------- Tránsito de un planeta ----------
const transito={
  // Área común de un disco de radio 1 y otro de radio k con centros a distancia z, entre π: fracción de luz tapada.
  tapado(k,z){
    if(z>=1+k)return 0
    if(z<=1-k)return k*k
    if(z<=k-1)return 1
    const a=Math.acos((k*k+z*z-1)/(2*k*z)),b=Math.acos((1-k*k+z*z)/(2*z))
    return (k*k*a+b-.5*Math.sqrt(Math.max(0,4*z*z-(1+z*z-k*k)**2)))/Math.PI
  },
  // Planeta en radios terrestres y estrella en soles.
  k:(Rp,Rs)=>Rp*6371/(Rs*SOL.R),
  // Periodo en días, semieje en UA con masa igual al radio (secuencia principal) y duración en horas.
  eje:(P,Rs)=>Math.cbrt(Rs*(P/365.25)**2),
  velocidad:(P,Rs)=>2*Math.PI*transito.eje(P,Rs)*149597871/(P*24),
  duracion:(P,Rs,k,b)=>b>=1+k?0:2*Math.sqrt((1+k)**2-b*b)*Rs*SOL.R/transito.velocidad(P,Rs)
}
laboratorio('transito-de-planeta',{
  titulo:'¿Qué planeta ha pasado?',
  texto:'Curva de luz de una estrella cuando un planeta cruza por delante. La estrella se toma uniforme y su masa, en soles, igual a su radio.',
  fichas:['F16.06'],
  probar:['Compara la Tierra (1) con Júpiter (11). ¿Cuántas veces más tapa?','Mantén la Tierra y cambia el Sol por una enana roja de 0,2 soles. ¿Por qué se buscan planetas ahí?','Sube la altura de paso. ¿Cuándo deja de haber tránsito?'],
  modelo:transito,
  montar(host){
    simple(host,{R:['Planeta',.5,20,.1,11,'Tierras'],s:['Estrella',.1,2,.05,1,'soles'],P:['Periodo',1,400,1,10,'días'],b:['Altura de paso',0,1.3,.05,0,'radios']},v=>{
      const k=transito.k(v.R,v.s),D=transito.duracion(v.P,v.s,k,v.b),vel=transito.velocidad(v.P,v.s),H=Math.max(2,1.1*Math.sqrt((1+k)**2)*v.s*SOL.R/vel*1.3)
      const luz=t=>100*(1-transito.tapado(k,Math.hypot(v.b,t*vel/(v.s*SOL.R)))),min=100*(1-Math.min(1,k*k))
      return grafica({x:[-H,H],y:[100-(100-min)*1.3,100+(100-min)*.15],ejeX:'tiempo (horas)',ejeY:'brillo (%)',titulo:'Curva de luz',series:[{puntos:puntos(-H,H,luz,400)}]})+
        datos([['Luz que tapa',cifra(100*transito.tapado(k,v.b))+' %'],['Dura',D?cifra(D)+' horas':'no hay tránsito'],['Distancia a la estrella',cifra(transito.eje(v.P,v.s))+' UA'],['Órbitas bien orientadas',cifra(Math.min(100,100*v.s*SOL.R/(transito.eje(v.P,v.s)*149597871)))+' %']])
    })
  }
})

// ---------- Curva de rotación ----------
const giro={
  G:4.30e-6, // kpc (km/s)² por masa solar
  // Materia visible: esfera con masa M(1−e^{−r/a}(1+r/a)), que imita a un disco exponencial de escala a=3 kpc.
  visible:(r,M)=>M*1e9*(1-Math.exp(-r/3)*(1+r/3)),
  // Halo seudoisotermo de núcleo 5 kpc, con velocidad v0 lejos del centro.
  halo:(r,v0)=>v0*v0/giro.G*(r-5*Math.atan(r/5)),
  v:(r,M,v0)=>Math.sqrt(giro.G*(giro.visible(r,M)+giro.halo(r,v0))/r)
}
laboratorio('giro-de-galaxia',{
  titulo:'¿Basta con lo que se ve?',
  texto:'Velocidad de las estrellas según su distancia al centro. Los puntos son una galaxia inventada con giro plano. Intenta pasar por ellos.',
  fichas:['F16.07','F16.10'],
  probar:['Deja el halo a cero e intenta ajustar los puntos solo con materia visible. ¿Dónde falla?','Pon 65 de materia visible y busca el halo que pasa por los puntos.','Lleva el radio a 30. ¿Qué parte de la masa es oscura?'],
  modelo:giro,
  montar(host){
    simple(host,{M:['Masa visible',10,200,5,65,'mil mill.'],h:['Halo oscuro',0,300,5,0,'km/s'],r:['Radio',1,30,.5,8,'kpc']},v=>{
      const a=giro.visible(v.r,v.M),b=giro.halo(v.r,v.h)
      return grafica({x:[0,30],y:[0,360],ejeX:'distancia al centro (kpc)',ejeY:'velocidad (km/s)',titulo:'Curva de rotación',series:[{puntos:puntos(.3,30,r=>giro.v(r,v.M,v.h),200),nombre:'total'},{puntos:puntos(.3,30,r=>giro.v(r,v.M,0),200),nombre:'solo lo visible',raya:true}],marcas:[...[4,7,10,13,16,19,22,25,28].map((r,i)=>({x:r,y:giro.v(r,65,195)+[3,-4,2,5,-3,-2,4,-5,1][i],color:'var(--c2)'})),{x:v.r,y:giro.v(v.r,v.M,v.h)}]})+
        datos([['Velocidad a '+cifra(v.r)+' kpc',cifra(giro.v(v.r,v.M,v.h))+' km/s'],['Masa dentro',cifra((a+b)/1e9)+' mil millones de soles'],['Parte oscura',cifra(100*b/(a+b))+' %']])
    })
  }
})

// ---------- Historia de la expansión ----------
const cosmos={
  hubble:H0=>977.8/H0, // 1/H0 en miles de millones de años
  E2:(a,Om,OL)=>Om/a**3+(1-Om-OL)/(a*a)+OL,
  // Edad en miles de millones de años: integral de da/(aH) con a=u² para quitar la singularidad del principio.
  edad(H0,Om,OL,hasta=1){
    const n=2000,U=Math.sqrt(hasta);let s=0
    for(let i=0;i<n;i++){const u=(i+.5)*U/n,a=u*u,e=cosmos.E2(a,Om,OL);if(e<=0)return NaN;s+=2*u/(a*Math.sqrt(e))*U/n}
    return s*cosmos.hubble(H0)
  },
  // Curva (tiempo desde hoy, a): hacia atrás y hacia delante con la ecuación de la aceleración (velocity Verlet).
  curva(H0,Om,OL,T){
    const tH=cosmos.hubble(H0),ac=a=>-.5*Om/(a*a)+OL*a,tramo=s=>{const h=s*.004,r=[];let a=1,v=1,t=0;while(Math.abs(t*tH)<T&&a>.003&&a<4){r.push([t*tH,a]);const A=ac(a);a+=v*h+.5*A*h*h;if(a<=.003)break;v+=.5*(A+ac(a))*h;t+=h}return r}
    return [...tramo(-1).reverse(),...tramo(1).slice(1)]
  }
}
laboratorio('historia-del-universo',{
  titulo:'Fabrica tu universo',
  texto:'Cambia lo que contiene el universo y mira su pasado y su futuro. Todos tienen hoy el mismo tamaño y la misma velocidad de expansión.',
  fichas:['F16.08','F16.10'],
  probar:['Empieza con 0,315 y 0,685: el nuestro. ¿Cuánto tiene?','Pon solo materia, 1 y 0. ¿Cabe en él una estrella de 12 000 millones de años?','Pon mucha materia, 3, y nada de energía oscura. ¿Cómo acaba?','Cambia H₀ de 67,4 a 73. ¿Cuántos años quita?'],
  modelo:cosmos,
  montar(host){
    simple(host,{m:['Materia Ωm',.05,3,.005,.315,''],l:['Energía oscura ΩΛ',0,1,.005,.685,''],H:['H₀',50,90,.1,67.4,'km/s/Mpc']},v=>{
      const c=cosmos.curva(v.H,v.m,v.l,40),t0=cosmos.edad(v.H,v.m,v.l),k=1-v.m-v.l,q=.5*v.m-v.l,fin=c.at(-1)
      return grafica({x:[-20,40],y:[0,4],ejeX:'miles de millones de años desde hoy',ejeY:'tamaño (hoy = 1)',titulo:'Tamaño del universo',series:[{puntos:c}],marcas:[{x:0,y:1,texto:'hoy'}]})+
        datos([['Edad',Number.isFinite(t0)?cifra(t0)+' mil millones de años':'sin Big Bang'],['Hoy',q<0?'acelera':'frena'],['Espacio',Math.abs(k)<.001?'plano':k>0?'abierto':'cerrado'],['Dentro de 40 mil millones',fin[1]<.5&&fin[0]<39?'ya se habrá hundido':fin[1]>=3.9?'más de 4 veces mayor':cifra(fin[1])+' veces el de hoy']])
    })
  }
})

// ---------- Helio de los primeros minutos ----------
const cocina={razon:T=>Math.exp(-1.293/T),
  neutrones(T,t,tau){const q=cocina.razon(T);return q/(1+q)*Math.exp(-t/tau)},
  helio:(T,t,tau)=>2*cocina.neutrones(T,t,tau)}
laboratorio('helio-primordial',{
  titulo:'Cocina el helio del universo',
  texto:'Cambia las condiciones de los primeros minutos. La banda es lo que se mide en galaxias poco contaminadas: de un 24 a un 25 %.',
  fichas:['F16.09'],
  probar:['Con los valores reales, ¿cuánto helio sale?','Si el neutrón viviera solo 100 segundos, ¿de qué estaría hecho el universo?','Sube la temperatura a la que se congelan. ¿Por qué hay más helio?'],
  modelo:cocina,
  montar(host){
    simple(host,{T:['Congelación',.4,2,.01,.8,'MeV'],t:['Espera',0,1000,10,250,'s'],u:['Vida media del neutrón',50,3000,1,878,'s']},v=>{
      const Y=100*cocina.helio(v.T,v.t,v.u),n=cocina.neutrones(v.T,v.t,v.u)
      return grafica({x:[0,1000],y:[0,80],ejeX:'espera hasta la cocción (s)',ejeY:'helio (% de la masa)',titulo:'Helio primordial',series:[{puntos:puntos(0,1000,t=>100*cocina.helio(v.T,t,v.u),100),nombre:'cálculo'},{puntos:[[0,24.5],[1000,24.5]],nombre:'medido, 24 a 25 %',raya:true}],marcas:[{x:v.t,y:Y}]})+
        datos([['Protones por neutrón al empezar',cifra(1/cocina.razon(v.T))],['Al cocinar',cifra((1-n)/n)],['Helio',cifra(Y)+' %'],['Hidrógeno',cifra(100-Y)+' %']])
    })
  }
})
