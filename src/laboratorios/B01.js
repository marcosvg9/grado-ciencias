// Laboratorios de biomoléculas. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones exactas (ver src/laboratorios/comprobar-B01.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Un tampón que recibe ácido o base ----------
const tampon={
  // Resuelve el balance de cargas: Na + H = OH + A-. Vale también cuando el tampón se agota.
  // ct: concentración total (M). base: cationes fuertes menos aniones fuertes (M).
  ph(ct,pka,base){
    const Ka=10**-pka,carga=p=>{const h=10**-p;return base+h-1e-14/h-ct*Ka/(Ka+h)}
    // carga() baja siempre al subir el pH, así que basta partir el intervalo por la mitad.
    let a=-1,b=15;for(let i=0;i<70;i++){const m=(a+b)/2;carga(m)>0?a=m:b=m}
    return (a+b)/2
  },
  // Base fuerte necesaria para que el tampón empiece en el pH pedido.
  inicial(ct,pka,ph){const h=10**-ph,Ka=10**-pka;return ct*Ka/(Ka+h)+1e-14/h-h}
}
laboratorio('tampon',{
  titulo:'Un tampón frente al ácido',
  texto:'Un litro de disolución empieza en el pH que elijas. La curva muestra qué pasa al añadir ácido fuerte (a la izquierda del cero, base fuerte), con tampón y con agua sola.',
  fichas:['B01.01'],
  probar:['Empieza a un pH igual al $\\mathrm pK_a$. ¿Cuánto ácido hace falta para bajar un punto?','Aleja el pH inicial dos puntos del $\\mathrm pK_a$. ¿Resiste igual hacia los dos lados?','Duplica la concentración del tampón. ¿Qué le pasa a la pendiente?'],
  modelo:tampon,
  montar(host){
    simple(host,{ct:['Concentración del tampón',5,200,5,50,'mM'],pka:['pKa',4,10,.1,7.2,''],ph0:['pH inicial',4,10,.1,7.2,''],ac:['Ácido añadido',-50,50,1,10,'mmol']},v=>{
      const c=v.ct/1000,b0=tampon.inicial(c,v.pka,v.ph0),w0=tampon.inicial(0,7,v.ph0),con=x=>tampon.ph(c,v.pka,b0-x/1000),sin=x=>tampon.ph(0,7,w0-x/1000)
      return grafica({x:[-50,50],y:[0,14],ejeX:'ácido añadido (mmol)',ejeY:'pH',titulo:'pH según el ácido añadido, con tampón y sin él',series:[{f:con,nombre:'con tampón'},{f:sin,nombre:'agua sola',raya:true}],marcas:[{x:v.ac,y:con(v.ac),color:'var(--c1)'}]})+
        datos([['pH con tampón',cifra(con(v.ac))],['pH sin tampón',cifra(sin(v.ac))],['Cambio con tampón',cifra(con(v.ac)-v.ph0)],['Forma básica al empezar',cifra(100/(1+10**(v.pka-v.ph0)))+' %']])
    })
  }
})

// ---------- Carga de un péptido ----------
const carga={
  // pKa de cadenas laterales libres. El signo es la carga de la forma que manda a pH alto (-1) o bajo (+1).
  pka:{D:[3.65,-1],E:[4.25,-1],H:[6,1],C:[8.18,-1],Y:[10.07,-1],K:[10.53,1],R:[12.48,1]},
  neta(n,ph,nt=9,ct=3.1){
    const mas=p=>1/(1+10**(ph-p)),menos=p=>-1/(1+10**(p-ph))
    let q=mas(nt)+menos(ct)
    for(const [a,k] of Object.entries(n)){const [p,s]=this.pka[a];q+=k*(s>0?mas(p):menos(p))}
    return q
  },
  // La carga baja siempre con el pH: el punto isoeléctrico se halla por bisección.
  pi(n){let a=0,b=14;for(let i=0;i<60;i++){const m=(a+b)/2;this.neta(n,m)>0?a=m:b=m}return (a+b)/2}
}
laboratorio('carga',{
  titulo:'La carga de una proteína según el pH',
  texto:'Elige cuántos residuos con carga tiene un péptido. Se suman las cargas de todos ellos y de los dos extremos. Los $\\mathrm pK_a$ son los de los aminoácidos libres, así que en una proteína plegada el resultado es aproximado.',
  fichas:['B01.04'],
  probar:['Pon tres lisinas y ningún residuo ácido. ¿Dónde queda el punto isoeléctrico?','Añade histidinas. ¿En qué zona de pH cambia la curva?','¿Qué composición da un punto isoeléctrico cercano a 7?'],
  modelo:carga,
  montar(host){
    simple(host,{D:['Aspartato',0,8,1,1,''],E:['Glutamato',0,8,1,2,''],H:['Histidina',0,8,1,1,''],C:['Cisteína libre',0,8,1,0,''],Y:['Tirosina',0,8,1,1,''],K:['Lisina',0,8,1,3,''],R:['Arginina',0,8,1,1,''],ph:['pH',0,14,.1,7.4,'']},v=>{
      const {ph,...n}=v,pi=carga.pi(n),q=carga.neta(n,ph),alto=n.H+n.K+n.R+1.5,bajo=-(n.D+n.E+n.C+n.Y+1.5)
      return grafica({x:[0,14],y:[bajo,alto],ejeX:'pH',ejeY:'carga neta',titulo:'Carga neta de un péptido según el pH',series:[{f:x=>carga.neta(n,x)}],marcas:[{x:pi,y:0,texto:'pI',color:'var(--c2)'},{x:ph,y:q,color:'var(--c1)'}]})+
        datos([['Punto isoeléctrico',cifra(pi)],['Carga al pH elegido',cifra(q)],['En un campo eléctrico va',Math.abs(q)<.05?'a ningún lado':q>0?'al polo negativo':'al polo positivo']])
    })
  }
})

// ---------- Fusión del ADN ----------
const fusion={
  // Fórmula de Marmur-Doty con corrección de sal y longitud, para fragmentos largos.
  tm:(gc,sal,n)=>81.5+16.6*Math.log10(sal)+.41*gc-675/n,
  // Transición de dos estados: la anchura baja con la longitud. Solo da la forma de la curva.
  separado(T,tm,n){const H=33e3*Math.min(n,60);return 1/(1+Math.exp(-H/8.314*(1/(tm+273.15)-1/(T+273.15))))}
}
laboratorio('fusion-adn',{
  titulo:'Fundir el ADN',
  texto:'Se calienta un ADN de doble cadena y se mide qué parte está separada. La temperatura de fusión sale de la fórmula para fragmentos largos. La anchura de la curva es un modelo sencillo de dos estados.',
  fichas:['B01.08'],
  probar:['¿Cuántos grados sube la fusión al pasar del 40 al 60 % de G+C?','Baja la sal diez veces. ¿Cuánto cambia?','¿A partir de qué longitud deja de importar el tamaño?'],
  modelo:fusion,
  montar(host){
    simple(host,{gc:['Contenido en G+C',20,80,1,41,'%'],sal:['Sodio',10,1000,10,100,'mM'],n:['Longitud',50,3000,10,500,'pares']},v=>{
      const tm=fusion.tm(v.gc,v.sal/1000,v.n)
      return grafica({x:[40,110],y:[0,100],ejeX:'temperatura (°C)',ejeY:'cadenas separadas (%)',titulo:'Porcentaje de ADN separado según la temperatura',series:[{f:T=>100*fusion.separado(T,tm,v.n)},{puntos:[[tm,0],[tm,50]],raya:true}],marcas:[{x:tm,y:50,texto:'Tm',color:'var(--c2)'}]})+
        datos([['Temperatura de fusión',cifra(tm)+' °C'],['Longitud del fragmento',cifra(v.n*.34)+' nm'],['Enlaces de hidrógeno',cifra(v.n*(2+v.gc/100),4)]])
    })
  }
})

// ---------- Unión de un ligando ----------
const union={
  // Complejo en equilibrio, con el ligando que se gasta al unirse (ecuación de segundo grado).
  complejo(P,L,K){const b=P+L+K;return (b-Math.sqrt(b*b-4*P*L))/2},
  simple:(L,K)=>L/(K+L)
}
laboratorio('ligando',{
  titulo:'Cuánto ligando hay unido',
  texto:'Compara la ocupación real de un receptor con la fórmula sencilla, que supone que el ligando apenas se gasta.',
  fichas:['B01.09'],
  probar:['Con poco receptor, ¿con qué concentración de ligando se ocupa la mitad?','Sube el receptor muy por encima de $K_d$. ¿Qué forma toma la curva?','¿Cuándo dejan de coincidir las dos curvas?'],
  modelo:union,
  montar(host){
    simple(host,{P:['Receptor total',.1,50,.1,5,'nM'],K:['Kd',.1,20,.1,2,'nM'],L:['Ligando total',0,100,.5,10,'nM']},v=>{
      const real=L=>100*union.complejo(v.P,L,v.K)/v.P,c=union.complejo(v.P,v.L,v.K)
      return grafica({x:[0,100],y:[0,100],ejeX:'ligando total (nM)',ejeY:'ocupación (%)',titulo:'Ocupación del receptor según el ligando total',series:[{f:real,nombre:'real'},{f:L=>100*union.simple(L,v.K),nombre:'fórmula sencilla',raya:true}],marcas:[{x:v.L,y:real(v.L),color:'var(--c1)'}]})+
        datos([['Ocupación real',cifra(real(v.L))+' %'],['Con la fórmula sencilla',cifra(100*union.simple(v.L,v.K))+' %'],['Ligando libre',cifra(v.L-c)+' nM'],['Energía libre de unión a 25 °C',cifra(8.314e-3*298.15*Math.log(v.K*1e-9))+' kJ/mol']])
    })
  }
})
