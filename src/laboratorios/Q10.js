// Laboratorios de química orgánica y polímeros. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q10.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Giro del butano ----------
const butano={
  // Energía en kJ/mol según el ángulo entre los dos metilos. Serie de cosenos ajustada a 0, 3,8, 15 y 20 kJ/mol.
  E(g){const t=g*Math.PI/180;return 2.93*(1+Math.cos(t))-.4*(1-Math.cos(2*t))+7.07*(1+Math.cos(3*t))},
  // Parte de las moléculas en el valle anti (de 120° a 240°) a la temperatura T. Suma de Boltzmann grado a grado.
  anti(T){let a=0,z=0;for(let g=0;g<360;g++){const w=Math.exp(-this.E(g)/(.008314*T));z+=w;if(g>=120&&g<240)a+=w}return a/z}
}
laboratorio('giro-butano',{
  titulo:'Gira el butano',
  texto:'Se mira la molécula a lo largo del enlace central. El carbono de delante está quieto y el de detrás gira. Los dos metilos aparecen en naranja. A la derecha, la energía de cada postura.',
  fichas:['Q10.02'],
  probar:['Busca los tres valles. ¿Cuál es el más bajo?','¿Por qué a 0° la energía es mayor que a 120°, si las dos posturas están eclipsadas?','Sube la temperatura. ¿Hacia dónde se mueve la proporción?'],
  modelo:butano,
  montar(host){
    simple(host,{g:['Ángulo entre metilos',0,360,1,180,'°'],T:['Temperatura',-150,500,5,25,'°C']},v=>{
      const E=butano.E(v.g),T=v.T+273.15,a=butano.anti(T)
      const brazo=(ang,R0,nombre,color)=>{const t=(ang-90)*Math.PI/180,c=Math.cos(t),s=Math.sin(t);return [['linea',130+R0*c,130+R0*s,130+78*c,130+78*s,{color,grosor:3}],['texto',130+98*c,135+98*s,nombre,{color}]]}
      // La curva se dibuja en el mismo esquema: eje x de 290 a 540 y eje y de 220 (0 kJ) a 40 (20 kJ).
      const X=g=>290+g*250/360,Y=e=>215-e*8.5,curva='M'+Array.from({length:121},(_,i)=>X(i*3).toFixed(1)+' '+Y(butano.E(i*3)).toFixed(1)).join('L')
      return esquema({alto:265,titulo:'Proyección de Newman y energía',piezas:[
        ...[120,240].flatMap(d=>brazo(v.g+d+(v.g%120===0?7:0),42,'H','var(--c3)')),...brazo(v.g+(v.g%120===0?7:0),42,'CH₃','var(--c2)'),['circulo',130,130,42,{color:'var(--tinta)',relleno:'var(--papel)'}],
        ...[120,240].flatMap(d=>brazo(d,0,'H','var(--c1)')),...brazo(0,0,'CH₃','var(--c2)'),
        ['trazo',`M290 30V215H545`,{}],['trazo',curva,{color:'var(--c1)',grosor:3}],['circulo',X(v.g),Y(E),7,{color:'var(--c2)',relleno:'var(--c2)'}],
        ...[0,120,240,360].map(g=>['texto',X(g),235,g+'°']),['texto',418,256,'ángulo'],['texto',290,20,'energía'],...[0,10,20].map(e=>['texto',282,Y(e)+4,String(e),{ancla:'end'}])]})+
        datos([['Energía',cifra(Math.abs(E)<.005?0:E)+' kJ/mol'],['Moléculas en anti',cifra(100*a)+' %'],['Moléculas en gauche',cifra(100*(1-a))+' %']])
    })
  }
})

// ---------- R o S ----------
const mano={
  // Grupos por prioridad creciente según Cahn, Ingold y Prelog.
  grupos:['H','CH₃','COOH','NH₂','OH','Br'],
  // Direcciones del tetraedro dibujado: arriba, izquierda, derecha hacia ti y derecha hacia atrás.
  sitios:[[0,1,0],[-.943,-.333,0],[.471,-.333,.816],[.471,-.333,-.816]],
  // Con g[i] el grupo del sitio i. El producto mixto de los tres primeros por prioridad da el sentido de giro.
  asigna(g,sitios=this.sitios){
    if(new Set(g).size<4)return null
    const [a,b,c]=[0,1,2,3].sort((i,j)=>g[j]-g[i]).map(i=>sitios[i])
    const mixto=(a[1]*b[2]-a[2]*b[1])*c[0]+(a[2]*b[0]-a[0]*b[2])*c[1]+(a[0]*b[1]-a[1]*b[0])*c[2]
    return mixto<0?'R':'S'
  }
}
laboratorio('mano-molecular',{
  titulo:'¿Derecha o izquierda?',
  texto:'Coloca un grupo en cada posición: 1 H, 2 CH₃, 3 COOH, 4 NH₂, 5 OH y 6 Br. La cuña gruesa viene hacia ti y la de rayas se aleja. Intenta asignar R o S antes de mirar el resultado.',
  fichas:['Q10.03'],
  probar:['Intercambia dos grupos cualesquiera. ¿Qué pasa con la letra? ¿Y si haces dos intercambios?','Repite un grupo. ¿Sigue siendo quiral?','Monta la alanina S, la de tus proteínas: H, CH₃, COOH y NH₂.'],
  modelo:mano,
  montar(host){
    const n=(r,i)=>[r,1,6,1,i,'']
    simple(host,{a:n('Arriba',3),b:n('Izquierda',2),c:n('Hacia ti',4),d:n('Hacia atrás',1)},v=>{
      const g=[v.a-1,v.b-1,v.c-1,v.d-1],r=mano.asigna(g),orden=[0,1,2,3].sort((i,j)=>g[j]-g[i]),num=i=>r?' ('+(orden.indexOf(i)+1)+')':''
      const P=[[280,28],[150,150],[378,195],[420,118]]
      return esquema({alto:225,titulo:'Carbono con cuatro grupos',piezas:[['linea',280,115,280,48,{grosor:3,color:'var(--tinta)'}],['linea',280,115,195,143,{grosor:3,color:'var(--tinta)'}],['trazo','M280 115L352 172L338 184z',{color:'var(--tinta)',relleno:'var(--tinta)'}],...Array.from({length:7},(_,i)=>{const t=(i+1)/7,x=280+92*t,y=115+4*t,h=8*t;return ['linea',x,y-h,x,y+h,{color:'var(--tinta)'}]}),
        ...P.map(([x,y],i)=>['texto',x,y+5,mano.grupos[g[i]]+num(i),{color:['var(--c1)','var(--c2)','var(--c3)','var(--c4)'][i]}])]})+
        datos([['Centro quiral',r?'sí':'no: hay grupos repetidos'],['Configuración',r||'no tiene'],['Orden de prioridad',r?orden.map(i=>mano.grupos[g[i]]).join(' > '):'—']])
    })
  }
})

// ---------- Polimerización por pasos ----------
const flory={
  // Grado medio en número con conversión p y desequilibrio r = reactivo escaso entre abundante.
  Xn:(p,r=1)=>(1+r)/(1+r-2*r*p),
  // Con proporción exacta: fracción en número y en masa de las cadenas de x piezas.
  numero:(x,p)=>(1-p)*p**(x-1),
  masa:(x,p)=>x*(1-p)**2*p**(x-1),
  Xw:p=>(1+p)/(1-p)
}
laboratorio('cadenas-flory',{
  titulo:'Casi terminar no basta',
  texto:'Polimerización por pasos con dos piezas complementarias, como en el nailon. La curva muestra qué parte de la masa está en cadenas de cada longitud, con proporción exacta de los dos reactivos.',
  fichas:['Q10.12'],
  probar:['¿Qué longitud media sale con un 90 % de conversión? ¿Y con un 99 %?','Con un 99,5 %, pon un 2 % de exceso de un reactivo. ¿Cuánto se acorta la cadena?','¿En qué longitud está el máximo de la curva, comparado con la media?'],
  modelo:flory,
  montar(host){
    simple(host,{p:['Conversión',80,99.8,.1,98,'%'],e:['Exceso de un reactivo',0,10,.1,0,'%']},v=>{
      const p=v.p/100,r=1/(1+v.e/100),Xn=flory.Xn(p,r),Xw=flory.Xw(p),tope=Math.max(50,Math.ceil(5/(1-p)/50)*50),alto=100*flory.masa(Math.max(1,-1/Math.log(p)),p)*1.15
      return grafica({x:[0,tope],y:[0,alto],ejeX:'piezas por cadena',ejeY:'parte de la masa (%)',titulo:'Distribución de longitudes',series:[{f:x=>x<1?NaN:100*flory.masa(x,p),nombre:'parte de la masa',relleno:true}],marcas:[{x:1/(1-p),y:100*flory.masa(1/(1-p),p),texto:'media en número',color:'var(--c2)'},{x:Math.min(tope,Xw),y:100*flory.masa(Xw,p),texto:'media en masa',color:'var(--c3)'}]})+
        datos([['Media en número',cifra(1/(1-p))+' piezas'],['Media en masa',cifra(Xw)+' piezas'],['Dispersidad',cifra(Xw*(1-p))],['Media con ese exceso',cifra(Xn)+' piezas']])
    })
  }
})
