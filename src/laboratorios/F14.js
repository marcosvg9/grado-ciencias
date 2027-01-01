// Laboratorios de estado sólido. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F14.mjs).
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
const K_EV=8.617333e-5   // constante de Boltzmann, en eV/K
// Integral por Simpson con n intervalos (par).
const integral=(f,a,b,n=2000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3}

// ---------- Difracción de polvo ----------
const polvo={
  redes:['cúbica simple','centrada en el cuerpo','centrada en las caras','diamante'],
  // Factor de estructura al cuadrado, en unidades del de un átomo.
  F2(red,h,k,l){
    const q=(h+k+l)%2===0,i=[h,k,l].filter(x=>x%2).length
    if(red===0)return 1
    if(red===1)return q?4:0
    if(i!==0&&i!==3)return 0
    if(red===2)return 16
    return i===3?32:(h+k+l)%4===0?64:0
  },
  // Picos con 2θ en grados: se suman todos los planos con el mismo h²+k²+l² y se aplica el factor de polarización y Lorentz.
  picos(red,a,lambda){
    const g=new Map();for(let h=-7;h<=7;h++)for(let k=-7;k<=7;k++)for(let l=-7;l<=7;l++){const N=h*h+k*k+l*l,F=N&&N<=49?polvo.F2(red,Math.abs(h),Math.abs(k),Math.abs(l)):0;if(F){const e=g.get(N)||{N,hkl:[h,k,l].map(Math.abs).sort((x,y)=>y-x).join(''),s:0};e.s+=F;g.set(N,e)}}
    return [...g.values()].map(e=>({...e,sen:lambda*Math.sqrt(e.N)/(2*a)})).filter(e=>e.sen<.995).map(e=>{const t=Math.asin(e.sen);return {...e,dos:2*t*180/Math.PI,I:e.s*(1+Math.cos(2*t)**2)/(Math.sin(t)**2*Math.cos(t))}}).sort((x,y)=>x.N-y.N)
  },
  // Anchura a media altura en grados de 2θ, según Scherrer.
  anchura:(t,lambda,dos)=>.9*lambda/(t*Math.cos(dos*Math.PI/360))*180/Math.PI
}
laboratorio('difraccion-polvo',{
  titulo:'¿Qué cristal hay en este polvo?',
  texto:'Diagrama de difracción de rayos X de un polvo. Redes: 1, cúbica simple; 2, centrada en el cuerpo; 3, centrada en las caras; 4, diamante. Se supone que todos los átomos son iguales.',
  fichas:['F14.01','F14.02'],
  probar:['Cambia de red sin tocar lo demás. ¿Qué picos desaparecen?','Agranda la celda. ¿Hacia dónde van los picos?','Baja el tamaño de los granos a 3 nm. ¿Podrías distinguir las redes?'],
  modelo:polvo,
  montar(host){
    simple(host,{red:['Red',1,4,1,3,''],a:['Lado de la celda',.25,.7,.005,.405,'nm'],l:['Longitud de onda',.07,.2,.001,.154,'nm'],t:['Tamaño de los granos',2,60,1,25,'nm']},v=>{
      const q=polvo.picos(v.red-1,v.a,v.l).filter(p=>p.dos>=10&&p.dos<=130),w=q.map(p=>polvo.anchura(v.t,v.l,p.dos)),f=x=>q.reduce((s,p,i)=>s+p.I/w[i]*Math.exp(-4*Math.LN2*((x-p.dos)/w[i])**2),0)
      const P=puntos(10,130,f,1200),m=Math.max(...P.map(p=>p[1]),1e-9)
      return grafica({x:[10,130],y:[0,115],ejeX:'ángulo de desviación, 2θ (grados)',ejeY:'intensidad (%)',titulo:'Difracción de un polvo cristalino',series:[{puntos:P.map(([x,y])=>[x,100*y/m])}]})+
        datos([['Red',polvo.redes[v.red-1]],['Primeros planos',q.slice(0,4).map(p=>p.hkl).join(' · ')||'ninguno'],['Ángulos',q.slice(0,3).map(p=>cifra(p.dos)+'°').join(' · ')||'—'],['h² + k² + l²',q.slice(0,5).map(p=>p.N).join(', ')||'—']])
    })
  }
})

// ---------- Cadena con dos clases de átomos ----------
const cadena={
  // Frecuencias acústica y óptica, con K = 1, primera masa 1 y segunda M; x = k·a/π entre -1 y 1, con a el tamaño de la celda.
  w(x,M){const s=1+1/M,d=Math.sqrt(Math.max(0,s*s-4*Math.sin(Math.PI*x/2)**2/M));return [Math.sqrt(Math.max(0,s-d)),Math.sqrt(s+d)]},
  // Amplitud del segundo átomo respecto al primero, con fase medida en la posición de cada uno.
  cociente(x,M,w){const c=2*Math.cos(Math.PI*x/2);return Math.abs(c)>1e-9?(2-w*w)/c:Math.abs(2-w*w)<1e-9?0:Infinity}
}
laboratorio('cadena-atomos',{
  titulo:'¿Cómo vibra una fila de átomos?',
  texto:'Una cadena con dos clases de átomos alternados, unidos por muelles iguales. Arriba, los átomos en un instante: la línea indica cuánto se aparta cada uno. Abajo, las dos ramas.',
  fichas:['F14.04'],
  probar:['En la rama 1, con ondas largas, ¿cómo se mueven los vecinos? ¿Y en la rama 2?','Iguala las masas. ¿Qué pasa con el hueco entre las ramas?','En el borde, x = 1, ¿qué átomos se mueven en cada rama?'],
  modelo:cadena,
  montar(host){
    simple(host,{x:['x = ka/π',.05,1,.05,.2,''],M:['Segunda masa',1,6,.1,2,'veces'],r:['Rama',1,2,1,1,'']},v=>{
      const w=cadena.w(v.x,v.M)[v.r-1],q=cadena.cociente(v.x,v.M,w),m=Math.max(1,Math.abs(q)),A=q===Infinity?0:1/m,B=q===Infinity?1:q/m,pz=[['linea',20,70,540,70,{color:'var(--gris)',raya:true}]]
      for(let i=0;i<20;i++){const par=i%2===0,u=34*(par?A:B)*Math.cos(Math.PI*v.x*i/2),x=30+26.3*i,c=par?'var(--c1)':'var(--c2)';pz.push(['linea',x,70,x,70-u,{color:c}],['circulo',x,70-u,par?6:6*Math.min(1.7,Math.cbrt(v.M)),{color:c,relleno:c}])}
      const s=k=>puntos(-1,1,x=>cadena.w(x,v.M)[k],200)
      return esquema({alto:140,titulo:'La cadena en un instante',piezas:pz})+grafica({x:[-1,1],y:[0,2.1],ejeX:'x = ka/π',ejeY:'frecuencia (relativa)',titulo:'Ramas acústica y óptica',series:[{puntos:s(0),nombre:'1, acústica'},{puntos:s(1),nombre:'2, óptica'}],marcas:[{x:v.x,y:w}],alto:230})+
        datos([['Frecuencia',cifra(w)],['Hueco entre ramas',cifra(cadena.w(1,v.M)[1]-cadena.w(1,v.M)[0])],['Los vecinos van',q===Infinity||Math.abs(q)<1e-9?'uno quieto y otro no':q>0?'a la vez':'al revés']])
    })
  }
})

// ---------- Bandas de Kronig y Penney ----------
const bandas={
  // cos ka en función de z = αa; fuera de [-1, 1] no hay estados.
  lado:(z,P)=>Math.cos(z)+P*(z<1e-9?1:Math.sin(z)/z),
  energia:(z,a)=>.0380998212*(z/a)**2,
  // Bordes de las n primeras bandas en z. Cada banda acaba en nπ; su principio está entre (n-1)π y nπ.
  bordes(P,n){const B=[];for(let i=1;i<=n;i++){const s=i%2?1:-1,f=z=>s*bandas.lado(z,P)-1;let a=(i-1)*Math.PI+1e-9,b=i*Math.PI;if(P>0)for(let k=0;k<80;k++){const m=(a+b)/2;if(f(m)>0)a=m;else b=m}else b=a;B.push([b,i*Math.PI])}return B}
}
laboratorio('bandas-cristal',{
  titulo:'¿De dónde salen los huecos de energía?',
  texto:'Energías de un electrón en una fila de barreras muy finas (modelo de Kronig y Penney). Con fuerza cero es un electrón libre; con mucha, queda encerrado entre cada dos barreras.',
  fichas:['F14.06'],
  probar:['Empieza con fuerza 0 y súbela poco a poco. ¿Dónde se abren los huecos?','Con fuerza 20, ¿a qué se parecen las bandas de abajo?','Acerca los átomos. ¿Qué les pasa a las energías?'],
  modelo:bandas,
  montar(host){
    simple(host,{P:['Fuerza de las barreras',0,20,.5,3,''],a:['Distancia entre átomos',.2,.6,.01,.3,'nm']},v=>{
      const B=bandas.bordes(v.P,4),col=['var(--c1)','var(--c2)','var(--c3)','var(--c1)'],E=z=>bandas.energia(z,v.a),top=E(4*Math.PI)
      const S=B.flatMap(([p,q],i)=>{const t=Array.from({length:121},(_,j)=>p+(q-p)*(1-Math.cos(Math.PI*j/120))/2).map(z=>[Math.acos(Math.max(-1,Math.min(1,bandas.lado(z,v.P))))/Math.PI,E(z)]);return [{puntos:t,color:col[i]},{puntos:t.map(([x,y])=>[-x,y]),color:col[i]}]})
      const hueco=i=>E(B[i][0])-E(B[i-1][1])
      return grafica({x:[-1,1],y:[0,top*1.03],ejeX:'número de onda (en unidades de π/a)',ejeY:'energía (eV)',titulo:'Cuatro primeras bandas',series:S,alto:320})+
        datos([['Primer hueco',cifra(Math.max(0,hueco(1)))+' eV'],['Segundo hueco',cifra(Math.max(0,hueco(2)))+' eV'],['Anchura de la primera banda',cifra(E(B[0][1])-E(B[0][0]))+' eV'],['Empieza en',cifra(E(B[0][0]))+' eV']])
    })
  }
})

// ---------- Semiconductor dopado ----------
const dopado={
  ni:T=>1e10*(T/300)**1.5*Math.exp(-1.12/(2*K_EV)*(1/T-1/300)),
  // Electrones por cm³ con Nd donadores a 45 meV de la banda: neutralidad n = Nd⁺ + ni²/n, resuelta por bisección en el logaritmo.
  n(T,Nd){
    const ni=dopado.ni(T),Nc=2.8e19*(T/300)**1.5,g=2/Nc*Math.exp(.045/(K_EV*T)),f=x=>{const n=Math.exp(x);return n-Nd/(1+g*n)-ni*ni/n}
    let a=Math.log(ni)-1,b=Math.log(Nd+ni)+2;for(let i=0;i<200;i++){const m=(a+b)/2;if(f(m)<0)a=m;else b=m}return Math.exp((a+b)/2)
  }
}
const cientifico=x=>{let e=Math.floor(Math.log10(x)),m=Math.round(x/10**e*10)/10;if(m===10){m=1;e++}return cifra(m)+'·10'+String(e).replace(/./g,c=>({'-':'⁻'}[c]||'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]))}
laboratorio('silicio-dopado',{
  titulo:'¿Cuánto cambia el silicio con una pizca de fósforo?',
  texto:'Electrones libres en silicio según la temperatura, con escala logarítmica. La línea discontinua es el silicio puro.',
  fichas:['F14.07'],
  probar:['¿Entre qué temperaturas es casi horizontal la curva? ¿Por qué interesa esa zona?','Con poco dopaje, ¿a qué temperatura se junta con el silicio puro?','Sube el dopaje un punto. ¿Cuánto bajan los huecos?'],
  modelo:dopado,
  montar(host){
    simple(host,{d:['Fósforo, 10 elevado a',13,18,.5,16,'por cm³'],T:['Temperatura',40,700,5,300,'K']},v=>{
      const Nd=10**v.d,n=dopado.n(v.T,Nd),p=dopado.ni(v.T)**2/n,L=x=>Math.max(8,Math.log10(x))
      return grafica({x:[40,700],y:[8,20],ejeX:'temperatura (K)',ejeY:'log₁₀ de electrones por cm³',titulo:'Electrones libres en silicio',series:[{puntos:puntos(40,700,T=>L(dopado.n(T,Nd)),220),nombre:'con fósforo'},{puntos:puntos(40,700,T=>L(dopado.ni(T)),220),nombre:'puro',raya:true}],marcas:[{x:v.T,y:L(n)}]})+
        datos([['Electrones por cm³',cientifico(n)],['Huecos por cm³',p<1?'menos de uno':cientifico(p)],['Un fósforo por cada',cientifico(5e22/Nd)+' átomos'],['Fósforo que ha soltado su electrón',cifra(Math.min(100,100*(n-p)/Nd))+' %']])
    })
  }
})

// ---------- Célula solar ----------
// Límite de Shockley y Queisser con el Sol como cuerpo negro a 5778 K y 1000 W/m². Energías en eV.
const C_FLUJO=2*Math.PI/(4.135667696e-15**3*299792458**2),E_CARGA=1.602176634e-19
const celula={
  // Corriente que crea la luz, en mA/cm²: un electrón por cada fotón con más energía que el hueco.
  JL(Eg,soles){const T=K_EV*5778,f=1000/(5.670374e-8*5778**4);return soles*f*.1*E_CARGA*C_FLUJO*integral(E=>E*E/Math.expm1(E/T),Eg,Eg+30*T)},
  // Corriente de recombinación mínima: la radiación térmica de la propia célula.
  J0(Eg,T){const k=K_EV*T;return .1*E_CARGA*C_FLUJO*k*(Eg*Eg+2*Eg*k+2*k*k)*Math.exp(-Eg/k)},
  J:(V,JL,J0,T)=>JL-J0*Math.expm1(V/(K_EV*T)),
  // Punto de máxima potencia por sección áurea; potencia en mW/cm².
  maximo(JL,J0,T){const Voc=K_EV*T*Math.log1p(JL/J0),P=V=>V*celula.J(V,JL,J0,T),g=(Math.sqrt(5)-1)/2;let a=0,b=Voc;for(let i=0;i<80;i++){const c=b-g*(b-a),d=a+g*(b-a);if(P(c)>P(d))b=d;else a=c}const V=(a+b)/2;return {Voc,V,J:celula.J(V,JL,J0,T),P:P(V)}}
}
laboratorio('celula-solar',{
  titulo:'¿Cuál es el mejor material para una placa solar?',
  texto:'Curva de una célula solar perfecta de una sola unión. El área del rectángulo es la potencia. El Sol se trata como un cuerpo negro a 5778 K; con su espectro real, el máximo sube del 31 al 33 %.',
  fichas:['F14.08'],
  probar:['Busca el hueco de energía con más rendimiento. ¿Está cerca el silicio, con 1,12 eV?','Sube la temperatura. ¿Qué baja, la corriente o el voltaje?','Concentra la luz 100 veces. ¿Mejora el rendimiento?'],
  modelo:celula,
  montar(host){
    simple(host,{E:['Hueco de energía',.5,2.5,.01,1.12,'eV'],T:['Temperatura',250,360,5,300,'K'],c:['Soles',.1,100,.1,1,'']},v=>{
      const JL=celula.JL(v.E,v.c),J0=celula.J0(v.E,v.T),m=celula.maximo(JL,J0,v.T),X=2.5
      return grafica({x:[0,X],y:[0,1.15*JL],ejeX:'voltaje (V)',ejeY:'corriente (mA/cm²)',titulo:'Curva de una célula solar',series:[{puntos:puntos(0,m.Voc,V=>celula.J(V,JL,J0,v.T),400)},{puntos:[[0,m.J],[m.V,m.J],[m.V,0]],color:'var(--c2)',raya:true}],marcas:[{x:m.V,y:m.J}]})+
        datos([['Rendimiento',cifra(m.P/v.c)+' %'],['Voltaje abierta',cifra(m.Voc)+' V'],['Corriente',cifra(JL)+' mA/cm²'],['Luz que deja pasar',cifra(100*(1-integral(E=>E**3/Math.expm1(E/(K_EV*5778)),v.E,v.E+15)/((Math.PI*K_EV*5778)**4/15)))+' %']])
    })
  }
})

// ---------- Histéresis en campo medio ----------
const histeresis={
  // Una rama del ciclo: se baja h desde +H y en cada paso se itera m = tgh((h + m)/t) partiendo del valor anterior.
  rama(t,H,n=400){const q=[];let m=1;for(let i=0;i<=n;i++){const h=H-2*H*i/n;for(let k=0;k<4000;k++){const s=Math.tanh((h+m)/t);if(Math.abs(s-m)<1e-10){m=s;break}m=s}q.push([h,m])}return q},
  // Imanación sin campo, solución positiva de m = tgh(m/t).
  espontanea(t){if(t>=1)return 0;let a=1e-9,b=1;for(let i=0;i<100;i++){const m=(a+b)/2;if(Math.tanh(m/t)>m)a=m;else b=m}return (a+b)/2},
  // Campo que da la vuelta a la imanación: dh/dm = 0 en h = t·artgh(m) - m.
  coercitivo(t){if(t>=1)return 0;const m=Math.sqrt(1-t);return m-t*Math.atanh(m)}
}
laboratorio('ciclo-histeresis',{
  titulo:'¿Por qué recuerda un imán?',
  texto:'Imanación de un ferromagneto al subir y bajar el campo, en la aproximación de campo medio. El campo se mide respecto al que crean los vecinos. Un material real se invierte antes, por sus dominios.',
  fichas:['F14.09'],
  probar:['¿Cuánta imanación queda con campo cero? ¿Y cerca de la temperatura de Curie?','Calienta hasta pasar de 1. ¿Qué le pasa al ciclo?','¿Qué temperatura elegirías para un imán permanente?'],
  modelo:histeresis,
  montar(host){
    simple(host,{t:['Temperatura / temperatura de Curie',.1,1.6,.02,.6,'']},v=>{
      const q=histeresis.rama(v.t,1),hc=histeresis.coercitivo(v.t),m=histeresis.espontanea(v.t);let area=0;for(let i=1;i<q.length;i++)area+=(q[i-1][0]-q[i][0])*(q[i][1]+q[i-1][1])/2
      return grafica({x:[-1,1],y:[-1.1,1.1],ejeX:'campo (relativo)',ejeY:'imanación (relativa)',titulo:'Ciclo de histéresis',series:[{puntos:q,nombre:'bajando el campo'},{puntos:q.map(([h,y])=>[-h,-y]),nombre:'subiendo el campo'}]})+
        datos([['Queda sin campo',cifra(100*m)+' %'],['Campo para invertirlo',cifra(hc)],['Energía perdida por ciclo',cifra(Math.max(0,2*area))],['Es',v.t<1?'un imán':'un paramagneto']])
    })
  }
})

// ---------- Penetración del campo en un superconductor ----------
const meissner={
  // Profundidad de London según la temperatura (ley de Gorter y Casimir), con t = T/Tc.
  lambda:(l0,t)=>t>=1?Infinity:l0/Math.sqrt(1-t**4),
  // Campo en una lámina de grosor d con campo exterior 1 a los dos lados; x desde el centro.
  B:(x,d,l)=>l===Infinity?1:Math.cosh(x/l)/Math.cosh(d/(2*l)),
  media:(d,l)=>l===Infinity?1:2*l/d*Math.tanh(d/(2*l))
}
laboratorio('penetracion-campo',{
  titulo:'¿Hasta dónde entra el campo?',
  texto:'Campo magnético dentro de una lámina superconductora, con el mismo campo a los dos lados.',
  fichas:['F14.10'],
  probar:['Con una lámina gruesa, ¿qué campo hay en el centro?','Haz la lámina más fina que la profundidad. ¿Sigue expulsando el campo?','Acércate a la temperatura crítica. ¿Entra poco a poco o de golpe?'],
  modelo:meissner,
  montar(host){
    simple(host,{d:['Grosor',20,1000,10,400,'nm'],l:['Profundidad en frío',20,200,5,40,'nm'],t:['Temperatura / crítica',0,1.1,.01,.3,'']},v=>{
      const l=meissner.lambda(v.l,v.t),X=.8*v.d
      return grafica({x:[-X,X],y:[0,1.15],ejeX:'posición (nm)',ejeY:'campo / campo exterior',titulo:'Campo dentro de una lámina superconductora',series:[{puntos:[[-X,1],...puntos(-v.d/2,v.d/2,x=>meissner.B(x,v.d,l),400),[X,1]],nombre:'campo'},{puntos:[[-v.d/2,0],[-v.d/2,1.15]],raya:true,color:'var(--gris)',nombre:'bordes de la lámina'},{puntos:[[v.d/2,0],[v.d/2,1.15]],raya:true,color:'var(--gris)'}]})+
        datos([['Profundidad',l===Infinity?'entra del todo':cifra(l)+' nm'],['En el centro',cifra(100*meissner.B(0,v.d,l))+' %'],['Campo expulsado',cifra(100*(1-meissner.media(v.d,l)))+' %']])
    })
  }
})
