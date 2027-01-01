// Laboratorios de física nuclear y de partículas. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F15.mjs).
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
// Un tiempo en segundos, escrito en la unidad que mejor se lee.
const duracion=s=>{for(const [u,n] of [[3.15576e16,'miles de millones de años'],[3.15576e7,'años'],[86400,'días'],[3600,'h'],[60,'min'],[1,'s'],[1e-3,'ms'],[1e-6,'μs']])if(s>=u){const v=s/u;return (v>=1e6?Number(v.toPrecision(2)).toLocaleString('es-ES'):cifra(v))+' '+n}return cifra(s*1e9)+' ns'}

// ---------- Gota y parábola de masas ----------
const gota={
  // Energía de enlace en MeV con la fórmula de Weizsäcker (los coeficientes de la ficha).
  B(Z,A){const par=A%2?0:Z%2?-1:1;return 15.75*A-17.8*A**(2/3)-.711*Z*(Z-1)/A**(1/3)-23.7*(A-2*Z)**2/A+11.2*par/Math.sqrt(A)},
  // Masa atómica en MeV, medida desde A veces la del neutrón.
  masa:(Z,A)=>-.782347*Z-gota.B(Z,A),
  estable(A){let m=1;for(let Z=1;Z<A;Z++)if(gota.masa(Z,A)<gota.masa(m,A))m=Z;return m},
  // Qué desintegraciones beta permite la energía: hacia Z+1 (beta menos) o hacia Z-1 (captura o beta más).
  camino(Z,A){const m=gota.masa(Z,A),q=[];if(gota.masa(Z+1,A)<m)q.push('beta menos');if(Z>1&&gota.masa(Z-1,A)<m)q.push('beta más o captura');return q}
}
laboratorio('valle-nuclear',{
  titulo:'¿Cuántos protones quiere un núcleo?',
  texto:'Masa de los núcleos con el mismo número de nucleones, según cuántos sean protones. Se calcula con el modelo de la gota. Los núcleos bajan hacia el fondo con desintegraciones beta.',
  fichas:['F15.04','F15.03'],
  probar:['Con A = 40, ¿está el fondo en la mitad? ¿Y con A = 238?','Pasa de A = 101 a A = 100. ¿Por qué aparecen dos curvas?','Aléjate del fondo. ¿Cuántas desintegraciones beta harían falta para volver?'],
  modelo:gota,
  montar(host){
    simple(host,{A:['Nucleones, A',20,250,1,101,''],d:['Protones de más o de menos',-6,6,1,3,'']},v=>{
      const Z0=gota.estable(v.A),Z=Z0+v.d,m0=gota.masa(Z0,v.A),y=z=>gota.masa(z,v.A)-m0,zs=Array.from({length:15},(_,i)=>Z0-7+i).filter(z=>z>0&&z<v.A),top=Math.max(...zs.map(y))*1.05,c=gota.camino(Z,v.A)
      const s=par=>zs.filter(z=>z%2===par).map(z=>[z,y(z)])
      return grafica({x:[Z0-7.5,Z0+7.5],y:[0,top],ejeX:'número de protones, Z',ejeY:'masa sobrante (MeV)',titulo:'Masas de los núcleos con el mismo A',series:v.A%2?[{puntos:zs.map(z=>[z,y(z)])}]:[{puntos:s(0),nombre:'Z par'},{puntos:s(1),nombre:'Z impar'}],marcas:[{x:Z,y:y(Z)}]})+
        datos([['Protones y neutrones',`${Z} y ${v.A-Z}`],['Enlace por nucleón',cifra(gota.B(Z,v.A)/v.A)+' MeV'],['Le sobran',cifra(y(Z))+' MeV'],['Puede hacer',c.join(' o ')||'nada: es estable']])
    })
  }
})

// ---------- Cadena de dos desintegraciones ----------
const cadena2={
  // Actividades relativas a la inicial del padre, con periodos T1 y T2 y sin hijo al empezar.
  A1:(t,T1)=>2**(-t/T1),
  A2(t,T1,T2){const a=Math.LN2/T1,b=Math.LN2/T2;return Math.abs(a-b)<1e-9*a?a*t*Math.exp(-a*t):b/(b-a)*(Math.exp(-a*t)-Math.exp(-b*t))},
  maximo(T1,T2){const a=Math.LN2/T1,b=Math.LN2/T2;return Math.abs(a-b)<1e-9*a?1/a:Math.log(b/a)/(b-a)}
}
laboratorio('padre-hijo',{
  titulo:'¿Qué pasa cuando el hijo también es radiactivo?',
  texto:'Actividad de un padre y de su hijo, que a su vez se desintegra en algo estable.',
  fichas:['F15.02'],
  probar:['Pon un padre de 66 horas y un hijo de 6. ¿Cuándo conviene extraer el hijo?','Con un padre mucho más duradero que el hijo, ¿a qué se iguala la actividad del hijo?','Ahora al revés: padre breve e hijo duradero. ¿Quién queda al final?'],
  modelo:cadena2,
  montar(host){
    simple(host,{T1:['Periodo del padre',1,200,1,66,'h'],T2:['Periodo del hijo',1,100,1,6,'h'],t:['Tiempo',0,200,1,24,'h']},v=>{
      const a=cadena2.A1(v.t,v.T1),b=cadena2.A2(v.t,v.T1,v.T2)
      return grafica({x:[0,200],y:[0,1.05],ejeX:'tiempo (h)',ejeY:'actividad (relativa)',titulo:'Actividad de un padre y de su hijo',series:[{puntos:puntos(0,200,t=>cadena2.A1(t,v.T1),300),nombre:'padre'},{puntos:puntos(0,200,t=>cadena2.A2(t,v.T1,v.T2),300),nombre:'hijo'}],marcas:[{x:v.t,y:a},{x:v.t,y:b}]})+
        datos([['Padre',cifra(100*a)+' %'],['Hijo',cifra(100*b)+' %'],['Hijo máximo a las',cifra(cadena2.maximo(v.T1,v.T2))+' h'],['Hijo / padre',a>1e-12?cifra(b/a):'muy grande']])
    })
  }
})

// ---------- Vida de un emisor alfa ----------
const gamow={
  // Periodo en segundos. Z y A son los del hijo; Q en MeV. Exponente WKB exacto de la barrera de Coulomb desde el radio R.
  radio:A=>1.2*(Math.cbrt(A)+Math.cbrt(4)),
  exponente(Z,A,Q){const mu=3727.379*A/(A+4),R=gamow.radio(A),b=2*Z*1.44/Q,x=R/b;return 2*Math.sqrt(2*mu*Q)/197.327*b*(Math.acos(Math.sqrt(x))-Math.sqrt(x*(1-x)))},
  // La alfa golpea la pared v/2R veces por segundo.
  periodo(Z,A,Q){const mu=3727.379*A/(A+4),golpes=2.99792e23*Math.sqrt(2*Q/mu)/(2*gamow.radio(A));return Math.LN2/golpes*Math.exp(gamow.exponente(Z,A,Q))},
  reales:[['torio 232',88,228,4.082,4.43e17],['uranio 238',90,234,4.27,1.41e17],['radio 226',86,222,4.871,5.05e10],['radón 222',84,218,5.59,3.3e5],['polonio 218',82,214,6.115,186],['polonio 214',82,210,7.834,1.64e-4],['polonio 212',82,208,8.954,2.94e-7]]
}
laboratorio('vida-alfa',{
  titulo:'¿Por qué uno vive un suspiro y otro más que la Tierra?',
  texto:'Periodo de un emisor alfa calculado con el efecto túnel, sin ajustar nada más que el tamaño del núcleo. Los puntos son núcleos reales. Subir una unidad en el eje vertical es multiplicar por diez.',
  fichas:['F15.03'],
  probar:['Sube la energía de 4 a 5 MeV. ¿Cuántas veces se acorta la vida?','Cambia la carga del hijo. ¿Qué barrera es más alta?','¿Se equivoca mucho el cálculo respecto a los puntos? Fíjate en la escala.'],
  modelo:gamow,
  montar(host){
    simple(host,{Q:['Energía disponible',4,9.5,.05,4.25,'MeV'],Z:['Protones del hijo',78,96,1,90,'']},v=>{
      const A=Math.round(2.6*v.Z),T=gamow.periodo(v.Z,A,v.Q)
      return grafica({x:[3.8,9.6],y:[-8,24],ejeX:'energía disponible, Q (MeV)',ejeY:'log₁₀ del periodo en segundos',titulo:'Periodo de los emisores alfa',series:[{puntos:puntos(3.9,9.6,Q=>Math.min(24,Math.log10(gamow.periodo(v.Z,A,Q))),200),nombre:'túnel'}],marcas:[...gamow.reales.map(([,,,Q,t])=>({x:Q,y:Math.log10(t),color:'var(--c2)'})),{x:v.Q,y:Math.min(24,Math.log10(T))}],alto:320})+
        datos([['Periodo',duracion(T)],['Probabilidad por golpe','10 elevado a −'+cifra(gamow.exponente(v.Z,A,v.Q)/Math.LN10)],['Sale de la barrera a',cifra(2*v.Z*1.44/v.Q)+' fm'],['Radio donde empieza',cifra(gamow.radio(A))+' fm']])
    })
  }
})

// ---------- Cinética de un reactor ----------
const reactor={
  beta:.0065,lambda:.08,L:1e-4,
  // Potencia relativa t segundos después de un salto de reactividad r, con un solo grupo de neutrones retardados.
  raices(r){const b=(r-reactor.beta)/reactor.L-reactor.lambda,d=Math.sqrt(b*b+4*reactor.lambda*r/reactor.L),s1=b>0?(b+d)/2:-2*reactor.lambda*r/reactor.L/(b-d),s2=b-s1;return [s1,s2]},
  logn(t,r){const [s1,s2]=reactor.raices(r);if(Math.abs(s1-s2)<1e-12)return 0;const A=(r/reactor.L-s2)/(s1-s2),B=1-A;return s1*t/Math.LN10+Math.log10(Math.max(1e-300,A+B*Math.exp((s2-s1)*t)))}
}
laboratorio('control-reactor',{
  titulo:'¿Quién controla una reacción en cadena?',
  texto:'Potencia de un reactor tras mover las barras de control, con escala logarítmica. La reactividad se mide en tanto por ciento de la parte de neutrones que salen con retraso. El modelo es simplificado: un solo grupo de retardados y sin efecto del calor.',
  fichas:['F15.06'],
  probar:['Con 10 %, ¿cuánto tarda en duplicarse la potencia? ¿Da tiempo a reaccionar?','Pasa de 90 a 110 %. ¿Qué cambia?','Pon −100 %, una parada. ¿Por qué no cae a cero de golpe?'],
  modelo:reactor,
  montar(host){
    simple(host,{d:['Reactividad',-100,120,5,10,'%'],t:['Tiempo',0,60,.5,30,'s']},v=>{
      const r=v.d/100*reactor.beta,y=reactor.logn(v.t,r),s=reactor.raices(r)[0],cap=x=>Math.max(-3,Math.min(6,x))
      return grafica({x:[0,60],y:[-3,6],ejeX:'tiempo (s)',ejeY:'log₁₀ de la potencia relativa',titulo:'Potencia de un reactor tras un cambio',series:[{puntos:puntos(0,60,t=>cap(reactor.logn(t,r)),600)}],marcas:[{x:v.t,y:cap(y)}]})+
        datos([['Factor k',Number(1/(1-r)).toFixed(5).replace('.',',')],['Potencia',y>6?'más de un millón de veces':cifra(10**y)+' veces'],[s>=0?'Se duplica cada':'Se reduce a la mitad cada',Math.abs(s)<1e-9?'nunca':duracion(Math.LN2/Math.abs(s))],['Estado',v.d>=100?'sin control':v.d>0?'supercrítico':v.d<0?'subcrítico':'crítico']])
    })
  }
})

// ---------- Protegerse de una fuente ----------
const proteccion={
  // Cesio 137. Dosis en μSv: actividad en MBq, distancia en m, plomo en cm, tiempo en h. Sin contar la radiación dispersada.
  tasa:(A,d,x)=>.08*A/(d*d)*Math.exp(-1.25*x),
  dosis:(A,d,x,t)=>proteccion.tasa(A,d,x)*t
}
laboratorio('tiempo-distancia-plomo',{
  titulo:'¿Tiempo, distancia o plomo?',
  texto:'Dosis junto a una fuente de cesio 137. Cada control es una de las tres maneras de protegerse. No cuenta los rayos que rebotan en las paredes ni en el plomo.',
  fichas:['F15.07'],
  probar:['Reduce la dosis a la cuarta parte solo con la distancia. ¿Cuánto te has alejado?','¿Cuántos centímetros de plomo equivalen a pasar de 1 a 3 metros?','¿Cuánto rato puedes estar sin pasar de un día de radiación natural?'],
  modelo:proteccion,
  montar(host){
    simple(host,{A:['Actividad',10,2000,10,370,'MBq'],d:['Distancia',.2,5,.1,1,'m'],x:['Plomo',0,8,.1,0,'cm'],t:['Tiempo',.1,8,.1,1,'h']},v=>{
      const r=proteccion.tasa(v.A,v.d,v.x),D=r*v.t,top=Math.max(20,Math.min(3000,2.2*r)),dia=2400/365.25
      return grafica({x:[0,5],y:[0,top],ejeX:'distancia (m)',ejeY:'μSv en una hora',titulo:'Dosis por hora según la distancia',series:[{puntos:puntos(.1,5,d=>Math.min(top,proteccion.tasa(v.A,d,v.x)),400)}],marcas:[{x:v.d,y:Math.min(top,r)}]})+
        datos([['Cada hora',cifra(r)+' μSv'],['En total',D>=1000?cifra(D/1000)+' mSv':cifra(D)+' μSv'],['Equivale a',cifra(D/dia)+' días de fondo natural'],['Límite anual del público en',duracion(1000/r*3600)]])
    })
  }
})

// ---------- Un pico en la masa ----------
const pico={
  // Fondo exponencial y señal gaussiana centrada en 125 GeV, por cada fb⁻¹, en la ventana de 100 a 160 GeV.
  fondo:m=>60*Math.exp(-(m-100)/28),senal:(m,res)=>18/(res*Math.sqrt(2*Math.PI))*Math.exp(-((m-125)**2)/(2*res*res)),
  // Número de Poisson: exacto si es pequeño y normal redondeada si es grande.
  poisson(mu,r){if(mu<50){let L=Math.exp(-mu),k=0,p=r();while(p>L){k++;p*=r()}return k}const z=Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r());return Math.max(0,Math.round(mu+Math.sqrt(mu)*z))},
  datos(L,res,semilla){const r=azar(semilla);return Array.from({length:30},(_,i)=>{const m=101+2*i;return [m,pico.poisson(2*L*(pico.fondo(m)+pico.senal(m,res)),r)]})},
  // Significación esperada contando entre -1,4 y 1,4 resoluciones alrededor del pico, donde cae el 84 % de la señal.
  significacion(L,res){const a=1.4*res,S=18*.8385,B=60*28*(Math.exp(-(25-a)/28)-Math.exp(-(25+a)/28));return S*L/Math.sqrt(B*L)}
}
laboratorio('pico-de-masa',{
  titulo:'¿Cuándo se puede decir «lo hemos encontrado»?',
  texto:'Parejas de fotones según la masa de lo que las produjo. La línea es el fondo, sin partícula nueva. Números inventados para que se parezcan a la búsqueda del Higgs.',
  fichas:['F15.08','F15.10'],
  probar:['Empieza con pocos datos y cambia de intento. ¿Ves picos donde no los hay?','Multiplica los datos por cuatro. ¿Por cuánto se multiplica la significación?','Empeora la resolución del detector. ¿Qué le pasa al pico?'],
  modelo:pico,
  montar(host){
    simple(host,{L:['Datos',1,140,1,20,'fb⁻¹'],r:['Resolución del detector',1,6,.1,1.6,'GeV'],s:['Intento',1,40,1,1,'']},v=>{
      const q=pico.datos(v.L,v.r,v.s),top=Math.max(...q.map(x=>x[1]),2*v.L*62)*1.05,k=top>=9000?1000:1,z=pico.significacion(v.L,v.r)
      return grafica({x:[100,160],y:[0,top/k],ejeX:'masa (GeV)',ejeY:k>1?'miles de sucesos cada 2 GeV':'sucesos cada 2 GeV',titulo:'Sucesos según la masa',series:[{puntos:puntos(100,160,m=>2*v.L*pico.fondo(m)/k,200),nombre:'solo fondo',color:'var(--c2)'}],marcas:q.map(([m,n])=>({x:m,y:n/k,color:'var(--c1)'}))})+
        datos([['Partículas nuevas',cifra(18*v.L)],['Significación esperada',cifra(z)+' desviaciones'],['Se puede anunciar',z>=5?'un descubrimiento':z>=3?'un indicio':'nada todavía']])
    })
  }
})

// ---------- Oscilación de neutrinos ----------
const neutrinos={cambia:(L,E,dm,s2)=>s2*Math.sin(1.267*dm*L/E)**2,maximo:(E,dm)=>Math.PI/2*E/(1.267*dm)}
laboratorio('neutrinos-que-cambian',{
  titulo:'¿Dónde se pone el detector?',
  texto:'Probabilidad de que un neutrino siga siendo del mismo tipo tras recorrer una distancia, con dos familias. La diferencia de masas es la que se mide con neutrinos de la atmósfera y de aceleradores.',
  fichas:['F15.10'],
  probar:['Con 0,6 GeV, ¿a qué distancia desaparecen más? Es la que eligieron en Japón.','Duplica la energía. ¿Dónde queda el mínimo?','Si las masas fueran iguales, ¿cómo sería la curva? Baja la diferencia.'],
  modelo:neutrinos,
  montar(host){
    simple(host,{L:['Distancia',0,2000,5,295,'km'],E:['Energía',.3,5,.1,.6,'GeV'],m:['Masas: Δm² en milésimas',.2,5,.1,2.5,'eV²'],s:['Mezcla, sen² 2θ',0,1,.05,1,'']},v=>{
      const d=v.m/1000,p=1-neutrinos.cambia(v.L,v.E,d,v.s)
      return grafica({x:[0,2000],y:[0,1.05],ejeX:'distancia (km)',ejeY:'siguen igual',titulo:'Neutrinos que no cambian de tipo',series:[{puntos:puntos(0,2000,L=>1-neutrinos.cambia(L,v.E,d,v.s),800)}],marcas:[{x:v.L,y:p}]})+
        datos([['Siguen igual',cifra(100*p)+' %'],['Han cambiado',cifra(100*(1-p))+' %'],['Primer mínimo a',cifra(neutrinos.maximo(v.E,d))+' km']])
    })
  }
})
