// Laboratorios de trabajo y energía. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F04.mjs).
const G0=9.81
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Un cuerpo en un potencial de dos valles ----------
const pozo={
  U:(x,b)=>x**4-b*x*x,
  // Puntos de retorno del valle de la derecha, o de los dos si la energía supera la colina.
  // Con u = x², la condición U = E es una ecuación de segundo grado.
  retorno(E,b){
    const d=b*b+4*E
    if(d<0)return null
    const alto=Math.sqrt((b+Math.sqrt(d))/2)
    return E<0?[Math.sqrt((b-Math.sqrt(d))/2),alto]:[-alto,alto]
  },
  // T = 2∫dx/v. El cambio x = c + h·sen(s) quita la división por cero de los extremos.
  periodo(E,b,m,n=2000){
    const r=this.retorno(E,b)
    if(!r||r[1]-r[0]<1e-9||E===0)return E===0?Infinity:2*Math.PI*Math.sqrt(m/(4*b))
    const c=(r[0]+r[1])/2,h=(r[1]-r[0])/2;let s=0
    for(let i=0;i<n;i++){const a=-Math.PI/2+(i+.5)*Math.PI/n,x=c+h*Math.sin(a);s+=h*Math.cos(a)/Math.sqrt(2/m*(E-this.U(x,b)))}
    return 2*s*Math.PI/n
  }
}
laboratorio('pozo',{
  titulo:'Atrapado entre dos valles',
  texto:'La energía potencial es $U=x^4-bx^2$. Cambia la energía total y mira dónde puede estar el cuerpo. La zona permitida es la franja en la que la recta queda por encima de la curva.',
  fichas:['F04.07'],
  probar:['Con $b=4$, sube la energía desde el fondo. ¿Qué le pasa al periodo al acercarte a cero?','¿Con qué energía deja de estar atrapado en un solo valle?','Cambia la masa. ¿Se mueven los puntos de retorno?'],
  modelo:pozo,
  montar(host){
    simple(host,{E:['Energía total',-9,6,.05,-3,'J'],b:['Profundidad, b',1,6,.5,4,'J/m²'],m:['Masa',.5,5,.5,1,'kg']},v=>{
      const fondo=-v.b*v.b/4,ok=v.E>=fondo,r=ok?pozo.retorno(v.E,v.b):null
      const series=[{f:x=>pozo.U(x,v.b),nombre:'energía potencial'}]
      if(r)series.push({puntos:[[r[0],v.E],[r[1],v.E]],nombre:'zona permitida, a la altura de la energía total',color:'var(--c2)'})
      return grafica({x:[-2.8,2.8],y:[-10,8],ejeX:'x (m)',ejeY:'energía (J)',titulo:'Energía potencial con dos valles y energía total elegida',series,marcas:r?r.map(x=>({x,y:v.E,color:'var(--c2)'})):[]})+
        datos([['Situación',!ok?'imposible: menos que el fondo':v.E<0?'atrapado en un valle':v.E>0?'pasa por los dos valles':'justo en la cima'],['Puntos de retorno',r?r.map(x=>cifra(x)).join(' y ')+' m':'no hay'],['Rapidez máxima',ok?cifra(Math.sqrt(2*(v.E-fondo)/v.m))+' m/s':'—'],['Periodo',!ok?'—':v.E===0?'infinito':cifra(pozo.periodo(v.E,v.b,v.m))+' s'],['Fondo del valle',cifra(fondo)+' J']])
    })
  }
})

// ---------- Una pelota que bota ----------
const bote={
  // Alturas de cada bote, tiempo hasta pararse y camino recorrido, con las sumas de las series geométricas.
  resumen(h,e){
    const t0=Math.sqrt(2*h/G0)
    return {altura:n=>h*e**(2*n),t0,total:e<1?t0*(1+e)/(1-e):Infinity,camino:e<1?h*(1+e*e)/(1-e*e):Infinity,botes:e>0&&e<1?Math.log(.5)/(2*Math.log(e)):e?Infinity:0}
  },
  // Altura en el instante t: se localiza el vuelo en que está y se usa su parábola.
  posicion(h,e,t){
    const t0=Math.sqrt(2*h/G0)
    if(t<=t0)return h-G0*t*t/2
    let v=e*Math.sqrt(2*G0*h),s=t-t0
    for(let n=0;n<500&&v>1e-3;n++){const d=2*v/G0;if(s<=d)return v*s-G0*s*s/2;s-=d;v*=e}
    return 0
  }
}
laboratorio('bote',{
  titulo:'Cuánto dura una pelota que bota',
  texto:'La pelota se suelta desde la altura elegida. En cada bote conserva una fracción $e$ de su velocidad, el coeficiente de restitución.',
  fichas:['F04.05','F04.08'],
  probar:['Con $e=0,8$, ¿qué fracción de la altura queda tras cada bote?','Da infinitos botes, pero se para en un tiempo finito. Compruébalo con distintos valores de $e$.','¿Qué alarga más el tiempo, duplicar la altura o pasar de 0,8 a 0,9?'],
  modelo:bote,
  montar(host){
    simple(host,{h:['Altura inicial',.2,5,.1,2,'m'],e:['Restitución',0,.95,.01,.8,'']},v=>{
      const s=bote.resumen(v.h,v.e),T=Math.min(s.total*1.02,14)
      return grafica({x:[0,T],y:[0,v.h],ejeX:'t (s)',ejeY:'altura (m)',titulo:'Altura de la pelota en función del tiempo',series:[{puntos:Array.from({length:1201},(_,i)=>[i*T/1200,bote.posicion(v.h,v.e,i*T/1200)])}]})+
        datos([['Tras el primer bote sube',cifra(s.altura(1))+' m'],['Energía perdida en cada bote',cifra(100*(1-v.e**2))+' %'],['Botes para perder la mitad',cifra(s.botes)],['Tiempo hasta pararse',cifra(s.total)+' s'],['Camino total',cifra(s.camino)+' m']])
    })
  }
})

// ---------- Potencia de un coche ----------
const coche={
  // Fuerzas en newtons a la velocidad v (m/s). La pendiente se da en tanto por uno.
  fuerzas({v,m,cda,cr,pend}){
    const a=Math.atan(pend)
    return {aire:.5*1.2*cda*v*v,rueda:cr*m*G0*Math.cos(a),cuesta:m*G0*Math.sin(a)}
  },
  potencia(c){const f=this.fuerzas(c);return (f.aire+f.rueda+f.cuesta)*c.v},
  // Velocidad máxima con la potencia P: la potencia necesaria crece con v desde que es positiva, así que
  // basta partir el intervalo por la mitad una y otra vez.
  maxima(P,c){let a=0,b=300;for(let i=0;i<60;i++){const v=(a+b)/2;this.potencia({...c,v})<P?a=v:b=v}return a}
}
laboratorio('potencia',{
  titulo:'En qué se va la potencia de un coche',
  texto:'Coche de 1400 kg a velocidad constante. $C_dA$ mide lo que le cuesta atravesar el aire: unos 0,6 m² en un turismo y más de 1 en una furgoneta.',
  fichas:['F04.06'],
  probar:['En llano, ¿a partir de qué velocidad gasta más el aire que la rodadura?','Compara la energía por cada 100 km a 90 y a 120 km/h.','Con 100 CV, ¿cuánto baja la velocidad máxima en una cuesta del 6 %?'],
  modelo:coche,
  montar(host){
    simple(host,{v:['Velocidad',20,180,5,120,'km/h'],pend:['Pendiente',0,12,.5,0,'%'],cda:['CdA',.4,1.6,.05,.65,'m²'],cv:['Potencia del motor',40,300,10,100,'CV']},v=>{
      const c={m:1400,cda:v.cda,cr:.012,pend:v.pend/100},en=k=>coche.potencia({...c,v:k/3.6})/1000,f=coche.fuerzas({...c,v:v.v/3.6}),P=en(v.v),tope=v.cv*.7355,max=coche.maxima(tope*1000,c)*3.6
      const x=200,y=Math.max(60,Math.ceil(Math.max(P,tope)*1.15/20)*20)
      return grafica({x:[0,x],y:[0,y],ejeX:'velocidad (km/h)',ejeY:'potencia (kW)',titulo:'Potencia necesaria según la velocidad y potencia disponible',series:[{f:en,nombre:'necesaria'},{f:()=>tope,nombre:'disponible',raya:true}],marcas:[{x:v.v,y:P,color:'var(--c1)'}]})+
        datos([['Aire',cifra(f.aire)+' N'],['Rodadura',cifra(f.rueda)+' N'],['Cuesta',cifra(f.cuesta)+' N'],['Potencia necesaria',cifra(P)+' kW'],['Energía cada 100 km',cifra((f.aire+f.rueda+f.cuesta)*1e5/3.6e6)+' kW·h'],['Velocidad máxima',cifra(max)+' km/h']])
    })
  }
})

// ---------- Lanzamiento en vertical ----------
const escape={
  astros:[['Luna',4.9028e12,1737.4e3],['Marte',4.2828e13,3389.5e3],['Tierra',3.986e14,6371e3],['Júpiter',1.26687e17,71492e3]],
  // Altura máxima al lanzar a v desde la superficie, por conservación de la energía.
  lanzar(GM,R,v){
    const E=v*v/2-GM/R
    return {ve:Math.sqrt(2*GM/R),E,h:E<0?-GM/E-R:Infinity,fin:E>=0?Math.sqrt(2*E):0,plana:v*v/(2*GM/R**2)}
  }
}
laboratorio('escape',{
  titulo:'Lanzar hasta que no vuelva',
  texto:'Un proyectil sale en vertical de la superficie de un astro sin aire y sin rotación. La gráfica da las energías por kilogramo. Donde la potencial alcanza a la total, el proyectil se para.',
  fichas:['F04.10'],
  probar:['En la Tierra, ¿cuánto sube con el 90 % de la velocidad de escape? ¿Y con el 99 %?','¿Desde qué velocidad falla claramente la fórmula con $g$ constante?','Lanza a 3 km/s desde cada astro. ¿De cuáles escapa?'],
  modelo:escape,
  montar(host){
    simple(host,{astro:['Astro: 1 Luna, 2 Marte, 3 Tierra, 4 Júpiter',1,4,1,3,''],v:['Velocidad de salida',.5,65,.1,8,'km/s']},v=>{
      const [n,GM,R]=escape.astros[v.astro-1],s=escape.lanzar(GM,R,v.v*1000),k=GM/R/1e6,E=s.E/1e6,arriba=Math.min(Math.max(.2*k,E*1.15),3*k)
      return grafica({x:[0,8],y:[-1.05*k,arriba],ejeX:'r/R',ejeY:'energía por kilo (MJ/kg)',titulo:'Energía potencial y total de un proyectil lanzado desde '+n,series:[{f:x=>x>=1?-k/x:NaN,nombre:'potencial'},{puntos:[[1,E],[E<0?-k/E:8,E]],nombre:'total',raya:true}],marcas:E<0&&-k/E<8?[{x:-k/E,y:E,color:'var(--c2)'}]:[]})+
        datos([['Astro',n],['Velocidad de escape',cifra(s.ve/1000)+' km/s'],['Altura máxima',Number.isFinite(s.h)?cifra(s.h/1000)+' km':'no vuelve'],['Con g constante saldría',cifra(s.plana/1000)+' km'],['Velocidad que le queda muy lejos',Number.isFinite(s.h)?'no llega':cifra(s.fin/1000)+' km/s']])
    })
  }
})
