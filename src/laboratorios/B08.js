// Laboratorios de botánica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B08.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// Azar repetible (mulberry32): la misma semilla da siempre la misma muestra.
const azar=semilla=>()=>{semilla=semilla+0x6D2B79F5|0;let t=Math.imul(semilla^semilla>>>15,1|semilla);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}

// ---------- La columna de agua ----------
const columna={
  // Potencial en la hoja, en MPa. h en m, suelo en MPa (negativo), Q en L/día, A en cm2 de xilema abierto, k en MPa por (m/s) de velocidad.
  tension(h,suelo,Q,A,k){return suelo-1000*9.81*h/1e6-k*this.velocidad(Q,A)},
  velocidad:(Q,A)=>Q/1000/86400/(A/1e4),           // m/s
  altura:(suelo,limite,Q,A,k)=>(suelo-limite-k*columna.velocidad(Q,A))*1e6/(1000*9.81)
}
laboratorio('transpiracion',{
  titulo:'Hasta dónde sube el agua',
  texto:'El agua sube tirada desde las hojas. Mira qué tensión hace falta según la altura, el caudal y lo seco que esté el suelo, y cuándo se pasa del límite en que el árbol empieza a cavitar.',
  fichas:['B08.07','B08.01'],
  probar:['Con el suelo a −0,3 MPa, ¿qué altura aguanta el árbol antes de pasar del límite?','Seca el suelo hasta −1,5 MPa. ¿Cuánta altura pierde?','Cierra estomas bajando el caudal a la mitad. ¿Cuánto alivia la tensión?'],
  modelo:columna,
  montar(host){
    simple(host,{h:['Altura del árbol',5,120,5,30,'m'],s:['Potencial del suelo',-2,-.05,.05,-.3,'MPa'],Q:['Transpiración',20,600,20,200,'L/día'],A:['Xilema abierto',2,40,1,10,'cm²'],L:['Límite antes de cavitar',-4,-1,.1,-2.5,'MPa']},v=>{
      const k=8,t=columna.tension(v.h,v.s,v.Q,v.A,k),hmax=columna.altura(v.s,v.L,v.Q,v.A,k)
      return grafica({x:[0,120],y:[-4,0],ejeX:'altura (m)',ejeY:'potencial en la hoja (MPa)',titulo:'Tensión necesaria en la hoja según la altura del árbol',series:[{f:x=>columna.tension(x,v.s,v.Q,v.A,k)},{f:()=>v.L,nombre:'límite',raya:true}],marcas:[{x:v.h,y:t,texto:'tu árbol'}]})+
        datos([['Velocidad de la savia',cifra(columna.velocidad(v.Q,v.A)*3600)+' m/h'],['Potencial en la hoja',cifra(t)+' MPa'],['Margen hasta el límite',cifra(t-v.L)+' MPa'],['Altura máxima',hmax<0?'ninguna: ya está al límite':cifra(hmax)+' m']])
    })
  }
})

// ---------- El dilema del estoma ----------
const estoma={
  // Fotosíntesis y transpiración con resistencias en serie. g en mol/m2/s, ca en ppm, d en kPa de déficit de vapor.
  // La demanda bioquímica es A = Vmax*ci/(Km+ci); la oferta, A = g*(ca-ci)/1e6*1e6. Se busca ci por bisección.
  ci(g,ca,Vmax,Km){let a=0,b=ca;for(let i=0;i<60;i++){const c=(a+b)/2;if(Vmax*c/(Km+c)>g*(ca-c))b=c;else a=c}return (a+b)/2},
  asimila(g,ca,Vmax,Km){return g*(ca-estoma.ci(g,ca,Vmax,Km))},   // μmol/m2/s
  transpira:(g,d)=>1.6*g*d/101.3*1000,                            // mmol/m2/s
  eficacia(g,ca,Vmax,Km,d){return estoma.asimila(g,ca,Vmax,Km)/estoma.transpira(g,d)}
}
laboratorio('estomas',{
  titulo:'Abrir o no abrir',
  texto:'Por el mismo poro entra el CO₂ y sale el vapor de agua. Abre el estoma y mira qué gana y qué pierde la hoja. La eficacia es el carbono fijado por agua perdida.',
  fichas:['B08.08'],
  probar:['Sube la apertura desde muy poco. ¿Por qué la fotosíntesis deja de crecer y el agua no?','Sube el déficit de vapor a 3 kPa, como en un mediodía de verano. ¿Qué le pasa a la eficacia?','Sube la capacidad de la hoja, como en una planta C4. ¿Cambia la apertura que más conviene?'],
  modelo:estoma,
  montar(host){
    simple(host,{g:['Apertura del estoma',.02,.6,.02,.2,'mol/m²/s'],ca:['CO₂ del aire',300,900,20,420,'ppm'],V:['Capacidad de la hoja',10,60,5,30,'μmol/m²/s'],d:['Déficit de vapor',.5,4,.25,1.5,'kPa']},v=>{
      const Km=300,A=estoma.asimila(v.g,v.ca,v.V,Km),E=estoma.transpira(v.g,v.d)
      return grafica({x:[0,.6],y:[0,Math.ceil(v.V/10)*10],ejeX:'apertura (mol/m²/s)',ejeY:'CO₂ fijado (μmol/m²/s)',titulo:'Fotosíntesis y agua perdida según la apertura del estoma',series:[{f:g=>g>0?estoma.asimila(g,v.ca,v.V,Km):0,nombre:'CO₂ fijado'},{f:g=>estoma.transpira(g,v.d)*2,nombre:'agua perdida (×2 mmol)'}],marcas:[{x:v.g,y:A,texto:'tu hoja'}]})+
        datos([['CO₂ fijado',cifra(A)+' μmol/m²/s'],['Agua perdida',cifra(E)+' mmol/m²/s'],['CO₂ dentro de la hoja',cifra(estoma.ci(v.g,v.ca,v.V,Km))+' ppm'],['Moléculas de agua por CO₂',cifra(E*1000/A)]])
    })
  }
})

// ---------- Anillos de crecimiento ----------
const anillos={
  // Anchura del anillo: la madera añadida cada año se reparte en la circunferencia, y depende de la lluvia del año.
  serie(r0,n,area,semilla,variacion){
    const az=azar(semilla),s=[];let r=r0
    for(let i=0;i<n;i++){const f=1+variacion*(az()*2-1),e=Math.sqrt(r*r+area*f/Math.PI)-r;s.push({e,r,f});r+=e}
    return s
  },
  edad:(r0,r,area)=>Math.round((Math.PI*(r*r-r0*r0))/area)
}
laboratorio('anillos',{
  titulo:'Leer un tronco',
  texto:'El cámbium añade más o menos la misma superficie de madera cada año, repartida por toda la circunferencia. Por eso los anillos se estrechan con la edad aunque el árbol crezca igual de bien. La lluvia de cada año los ensancha o los aprieta.',
  fichas:['B08.07'],
  probar:['Con un crecimiento constante, ¿cómo cambia la anchura del anillo entre el año 10 y el 80?','Sube la variación del clima. ¿Se sigue viendo la tendencia?','¿Qué radio alcanza el árbol en cien años?'],
  modelo:anillos,
  montar(host){
    simple(host,{a:['Madera añadida al año',5,60,5,20,'cm²'],n:['Años',20,150,10,80,''],v:['Variación del clima',0,.6,.05,.25,''],m:['Muestra número',1,30,1,1,'']},v=>{
      const s=anillos.serie(1,v.n,v.a,v.m*100,v.v),r=s.at(-1).r+s.at(-1).e
      return grafica({x:[0,v.n],y:[0,Math.max(...s.map(x=>x.e))*1.2],ejeX:'año',ejeY:'anchura del anillo (cm)',titulo:'Anchura de cada anillo a lo largo de la vida del árbol',series:[{f:t=>{const i=Math.min(s.length-1,Math.max(0,Math.round(t)-1));return s[i].e}}]})+
        datos([['Radio final',cifra(r)+' cm'],['Diámetro',cifra(2*r)+' cm'],['Anillo del año 10',cifra(s[Math.min(9,s.length-1)].e)+' cm'],['Último anillo',cifra(s.at(-1).e)+' cm']])
    })
  }
})

// ---------- Dónde sobrevive la semilla ----------
const semillas={
  // Densidad que cae a distancia x y supervivencia que crece al alejarse del árbol madre.
  densidad:(x,lambda)=>Math.exp(-x/lambda),
  supervivencia:(x,s)=>1-Math.exp(-x/s),
  plantulas(x,lambda,s){return semillas.densidad(x,lambda)*semillas.supervivencia(x,s)},
  optimo:(lambda,s)=>s*Math.log(1+lambda/s)
}
laboratorio('dispersion',{
  titulo:'Lejos del árbol madre',
  texto:'Bajo el árbol caen muchas semillas y casi ninguna sobrevive, porque allí se concentran los hongos y los animales que las comen. Al alejarse hay menos semillas y más posibilidades. En medio está el mejor sitio.',
  fichas:['B08.09'],
  probar:['¿Dónde hay más plántulas con los valores iniciales?','Haz que las semillas vuelen mucho más lejos. ¿Se aleja también el máximo?','Quita el efecto de los patógenos poniendo una distancia de supervivencia muy pequeña. ¿Qué ocurre con el máximo?'],
  modelo:semillas,
  montar(host){
    simple(host,{l:['Alcance de las semillas',1,30,1,3,'m'],s:['Distancia a la que se escapa de los patógenos',.5,20,.5,6,'m'],x:['Distancia que miras',0,40,.5,5,'m']},v=>{
      const opt=semillas.optimo(v.l,v.s),max=semillas.plantulas(opt,v.l,v.s)
      return grafica({x:[0,40],y:[0,1],ejeX:'distancia al tronco (m)',ejeY:'valor relativo',titulo:'Semillas, supervivencia y plántulas según la distancia al árbol madre',series:[{f:x=>semillas.densidad(x,v.l),nombre:'semillas'},{f:x=>semillas.supervivencia(x,v.s),nombre:'supervivencia'},{f:x=>semillas.plantulas(x,v.l,v.s)/max,nombre:'plántulas'}],marcas:[{x:opt,y:1,texto:'mejor sitio'}]})+
        datos([['Mejor distancia',cifra(opt)+' m'],['Semillas que llegan ahí',cifra(100*semillas.densidad(opt,v.l))+' % de las del tronco'],['A la distancia que miras',cifra(100*semillas.plantulas(v.x,v.l,v.s)/max)+' % del máximo'],['Plántulas justo en el tronco',cifra(100*semillas.plantulas(.01,v.l,v.s)/max)+' % del máximo']])
    })
  }
})
