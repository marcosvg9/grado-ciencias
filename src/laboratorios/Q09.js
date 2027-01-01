// Laboratorios de inorgánica y coordinación. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q09.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Campo cristalino ----------
const campo={
  // Reparte n electrones d. geo: 'o' octaedro o 't' tetraedro. Prueba todos los repartos entre el nivel de abajo
  // y el de arriba, con el máximo de espín en cada uno, y se queda con el de menor energía: separación más parejas.
  reparto(n,D,P,geo='o'){
    const [abajo,arriba,ea,eb]=geo==='o'?[3,2,-.4,.6]:[2,3,-.6,.4]
    let mejor=null
    for(let a=Math.max(0,n-2*arriba);a<=Math.min(n,2*abajo);a++){
      const b=n-a,parejas=Math.max(0,a-abajo)+Math.max(0,b-arriba),E=(ea*a+eb*b)*D+parejas*P
      if(!mejor||E<mejor.E-1e-9) mejor={a,b,parejas,E,abajo,arriba,ea,eb,sueltos:n-2*parejas}
    }
    // Energía de estabilización: se restan las parejas que ya tenía el ion suelto.
    mejor.eecc=mejor.E-Math.max(0,n-5)*P
    return mejor
  },
  momento:k=>Math.sqrt(k*(k+2)),
  // Color absorbido según la longitud de onda, y el complementario que se ve.
  color(nm){
    const t=[[400,'ultravioleta','ninguno','none'],[440,'violeta','amarillo verdoso','#c8d400'],[490,'azul','naranja','#f08a24'],[570,'verde','púrpura','#b0307a'],[590,'amarillo','violeta azulado','#5a4fcf'],[700,'naranja o rojo','azul verdoso','#1c9aa8'],[Infinity,'infrarrojo','ninguno','none']]
    return t.find(f=>nm<f[0])
  }
}
laboratorio('campo-cristalino',{
  titulo:'Llena los orbitales d',
  texto:'Elige cuántos electrones d tiene el metal y cuánto separan los ligandos. El laboratorio reparte los electrones de la forma que menos energía cuesta. Geometría: 1 es octaedro y 2, tetraedro. En el tetraedro la separación se reduce a cuatro novenos.',
  fichas:['Q09.09','Q09.10'],
  probar:['Con 6 electrones, sube la separación hasta que cambie el espín. ¿Qué relación hay con P?','¿Con cuántos electrones no importa la separación?','Pasa a tetraedro con 7 electrones. ¿Llega a cambiar de espín?'],
  modelo:campo,
  montar(host){
    simple(host,{n:['Electrones d',0,10,1,6,''],D:['Separación en octaedro',6000,36000,100,10400,'cm⁻¹'],P:['Energía de apareamiento',12000,26000,200,17600,'cm⁻¹'],g:['Geometría',1,2,1,1,'']},v=>{
      const geo=v.g===1?'o':'t',D=geo==='o'?v.D:v.D*4/9,r=campo.reparto(v.n,D,v.P,geo),nm=1e7/D,c=campo.color(nm),conColor=v.n>0&&v.n<10&&c[3]!=='none'
      const sep=60+D/36000*140,yA=130+sep*Math.abs(r.ea)*.8,yB=130-sep*r.eb*.8
      // Dibuja una fila de orbitales con sus flechas: primero una en cada uno y luego las parejas.
      const fila=(k,e,y,color)=>Array.from({length:k},(_,i)=>{const x=250-k*27+i*54,q=(e>i?1:0)+(e>k+i?1:0);return [['linea',x+6,y,x+48,y,{grosor:3,color}],...(q>0?[['flecha',x+(q>1?20:27),y-3,x+(q>1?20:27),y-29,'']]:[]),...(q>1?[['flecha',x+34,y-29,x+34,y-3,'']]:[])]}).flat()
      const [nA,nB]=geo==='o'?['t_{2g}','e_{g}']:['e','t_{2}']
      return esquema({alto:255,titulo:'Ocupación de los orbitales d',piezas:[...fila(r.arriba,r.b,yB,'var(--c2)'),...fila(r.abajo,r.a,yA,'var(--c1)'),['texto',345,yB+4,nB,{ancla:'start',color:'var(--c2)'}],['texto',345,yA+4,nA,{ancla:'start',color:'var(--c1)'}],['linea',140,130,360,130,{raya:true,color:'var(--borde)'}],['texto',90,134,'media'],
        ...(conColor?[['circulo',475,110,34,{color:'var(--tinta)',relleno:c[3]}],['texto',475,168,'color aproximado'],['texto',475,186,'que se ve']]:[['texto',475,120,'sin color'],['texto',475,138,'por esta vía']])]})+
        datos([['Electrones desapareados',String(r.sueltos)],['Momento magnético',cifra(campo.momento(r.sueltos))+' μB'],['Energía de estabilización',cifra(r.eecc)+' cm⁻¹'],['Absorbe a',cifra(nm)+' nm, '+c[1]]])
    })
  }
})

// ---------- Isómeros de un octaedro ----------
const isomeros={
  // Posiciones: 0 arriba, 1 abajo, 2 delante-izquierda, 3 detrás-derecha, 4 delante-derecha, 5 detrás-izquierda.
  // Las enfrentadas son 0-1, 2-3 y 4-5. Los 24 giros se generan componiendo dos cuartos de vuelta.
  giros(){
    const z=[0,1,4,5,3,2],x=[2,3,1,0,4,5],visto=new Map([['012345',[0,1,2,3,4,5]]]),cola=[...visto.values()]
    while(cola.length){const p=cola.pop();for(const g of [z,x]){const q=g.map(i=>p[i]),k=q.join('');if(!visto.has(k)){visto.set(k,q);cola.push(q)}}}
    return [...visto.values()]
  },
  // Forma canónica: la menor de todas las cadenas que salen al girar.
  canon(s){this.G||=this.giros();return this.G.map(g=>g.map(i=>s[i]).join('')).sort()[0]},
  espejo:s=>[s[1],s[0],s[2],s[3],s[4],s[5]],
  quiral(s){return this.canon(s)!==this.canon(this.espejo(s))},
  // Todos los isómeros distintos con los mismos ligandos: se recorren las permutaciones sin repetir.
  todos(s){
    const r=new Set(),cuenta={};for(const c of s)cuenta[c]=(cuenta[c]||0)+1
    const pon=a=>{if(a.length===6){r.add(this.canon(a));return}for(const c in cuenta)if(cuenta[c]){cuenta[c]--;pon([...a,c]);cuenta[c]++}}
    pon([]);return [...r]
  },
  nombre(s){
    const n={};for(const c of s)n[c]=(n[c]||0)+1
    const enfrente=c=>[[0,1],[2,3],[4,5]].filter(([a,b])=>s[a]===c&&s[b]===c).length,reparto=Object.values(n).sort().join('')
    if(reparto==='24')return enfrente(Object.keys(n).find(c=>n[c]===2))?'trans':'cis'
    if(reparto==='33')return enfrente(s[0])?'mer':'fac'
    return 'sin nombre especial'
  }
}
laboratorio('isomeros-octaedro',{
  titulo:'Construye isómeros de un octaedro',
  texto:'Coloca los seis ligandos, de cuatro tipos posibles: 1 es A, 2 es B, 3 es C y 4 es D. El laboratorio compara tu molécula con todas sus formas giradas y con su imagen en el espejo.',
  fichas:['Q09.08'],
  probar:['Con cuatro A y dos B, haz el cis y el trans. ¿Hay más?','Con tres A y tres B, monta el fac y el mer.','Con dos de cada A, B y C hay seis. Encuentra uno que sea quiral.'],
  modelo:isomeros,
  montar(host){
    const n=(r,i)=>[r,1,4,1,i,'']
    simple(host,{a:n('Arriba',1),b:n('Abajo',1),c:n('Delante, izquierda',1),d:n('Detrás, derecha',1),e:n('Delante, derecha',2),f:n('Detrás, izquierda',2)},v=>{
      const s=[v.a,v.b,v.c,v.d,v.e,v.f].map(i=>'ABCD'[i-1]),lista=isomeros.todos(s),q=isomeros.quiral(s),par=lista.filter(t=>isomeros.quiral([...t])).length/2
      const P=[[280,35],[280,245],[175,185],[385,95],[385,185],[175,95]],col={A:'var(--c1)',B:'var(--c2)',C:'var(--c3)',D:'var(--c4)'}
      const cuantos=[...'ABCD'].map(c=>[c,s.filter(x=>x===c).length]).filter(x=>x[1]).map(([c,k])=>c+(k>1?`_{${k}}`:'')).join('')
      return esquema({alto:280,titulo:'Complejo octaédrico',piezas:[['trazo','M175 185L385 185L385 95L175 95z',{raya:true,color:'var(--borde)'}],...P.map(([x,y],i)=>['linea',280,140,x,y,{grosor:i===2||i===4?4:2,raya:i===3||i===5}]),['circulo',280,140,20,{color:'var(--tinta)',relleno:'var(--papel)'}],['texto',280,145,'M'],...P.flatMap(([x,y],i)=>[['circulo',x,y,17,{color:col[s[i]],relleno:'var(--papel)'}],['texto',x,y+5,s[i],{color:col[s[i]]}]])]})+
        datos([['Fórmula','M'+cuantos.replace(/_\{(\d)\}/g,'<sub>$1</sub>')],['Este isómero',isomeros.nombre(s)],['¿Es quiral?',q?'sí':'no'],['Isómeros geométricos',String(lista.length-par)],['Contando espejos',String(lista.length)]])
    })
  }
})

// ---------- Ellingham ----------
const ellingham={
  // ΔG = a + b·T en kJ por mol de O₂, con T en kelvin. Rectas calculadas con ΔH y ΔS de formación a 25 °C.
  oxidos:[['Cu₂O',-337.2,.1516],['FeO',-544,.142],['ZnO',-701,.201],['TiO₂',-944.7,.1853],['Al₂O₃',-1117.1,.2089],['MgO',-1203.2,.2166]],
  // 2 C + O₂ → 2 CO y 2 H₂ + O₂ → 2 H₂O.
  reductores:[['Carbono',-221,-.1788],['Hidrógeno',-483.6,.0888]],
  G:(r,T)=>r[1]+r[2]*T,
  cruce:(o,r)=>{const T=(r[1]-o[1])/(o[2]-r[2]);return T>0?T:null}
}
laboratorio('ellingham',{
  titulo:'¿Qué metal puedo sacar con este reductor?',
  texto:'Óxidos: 1 cobre, 2 hierro, 3 cinc, 4 titanio, 5 aluminio y 6 magnesio. Reductores: 1 carbono y 2 hidrógeno. El reductor funciona cuando su línea queda por debajo de la del óxido. Las rectas no tienen en cuenta fusiones ni ebulliciones, así que son aproximadas por encima de unos 900 °C.',
  fichas:['Q09.06'],
  probar:['¿Desde qué temperatura saca el carbono al hierro de su óxido?','¿Por qué el cobre se conoce desde hace miles de años y el aluminio desde hace dos siglos?','Cambia a hidrógeno. ¿Qué metales dejan de estar al alcance?'],
  modelo:ellingham,
  montar(host){
    simple(host,{o:['Óxido',1,6,1,2,''],r:['Reductor',1,2,1,1,''],t:['Temperatura',0,2400,10,1000,'°C']},v=>{
      const o=ellingham.oxidos[v.o-1],red=ellingham.reductores[v.r-1],T=v.t+273.15,d=ellingham.G(red,T)-ellingham.G(o,T),c=ellingham.cruce(o,red)
      const cuando=ellingham.G(red,273.15)<ellingham.G(o,273.15)&&(!c||c<273.15||c>2673)?'siempre':c&&c>273.15&&c<2673?(red[2]<o[2]?'por encima de ':'por debajo de ')+cifra(Math.round(c-273.15))+' °C':'no en este intervalo'
      return grafica({x:[0,2400],y:[-1200,0],ejeX:'temperatura (°C)',ejeY:'ΔG (kJ por mol de O₂)',titulo:'Diagrama de Ellingham',series:[...ellingham.oxidos.filter((_,i)=>i!==v.o-1).map(x=>({puntos:[[0,ellingham.G(x,273.15)],[2400,ellingham.G(x,2673.15)]],color:'var(--borde)'})),{puntos:[[0,ellingham.G(o,273.15)],[2400,ellingham.G(o,2673.15)]],nombre:o[0],color:'var(--c2)'},{puntos:[[0,ellingham.G(red,273.15)],[2400,Math.max(-1200,ellingham.G(red,2673.15))]],nombre:red[0],color:'var(--c1)'}],marcas:[{x:v.t,y:ellingham.G(o,T),color:'var(--c2)'},{x:v.t,y:ellingham.G(red,T),color:'var(--c1)'}]})+
        datos([['ΔG de la reducción',cifra(d)+' kJ'],['A esta temperatura',d<0?'el metal se obtiene':'no ocurre'],['Va sola',cuando]])
    })
  }
})
