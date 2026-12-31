// Laboratorios de enlace químico. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q03.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Curva de energía de una molécula ----------
const curva={
  // Nombre, profundidad del pozo (eV), constante armónica (cm⁻¹), distancia (pm) y masa reducida (u). Datos del NIST.
  moleculas:[['H₂',4.747,4401,74.1,.504],['HCl',4.618,2991,127.5,.980],['N₂',9.905,2359,109.8,7.0015],['O₂',5.214,1580,120.8,7.9975],['CO',11.226,2170,112.8,6.856],['I₂',1.556,214.5,266.6,63.452]],
  HC:1.239842e-4, // eV por cm⁻¹
  constantes(i){
    const [nombre,D,w,r0,mu]=this.moleculas[i]
    const k=(2*Math.PI*2.99792458e10*w)**2*mu*1.66053907e-27 // N/m
    return {nombre,D,r0,k,hw:w*this.HC,a:Math.sqrt(k/(2*D*1.602176634e-19))*1e-12} // a en 1/pm
  },
  energia(c,x){return c.D*((1-Math.exp(-c.a*(x-c.r0)))**2-1)},
  // Niveles exactos del potencial de Morse, medidos desde los átomos separados.
  nivel(c,v){const n=v+.5;return -c.D+c.hw*n-(c.hw*n)**2/(4*c.D)},
  ultimo(c){return Math.floor(2*c.D/c.hw-.5)}
}
laboratorio('curva-enlace',{
  titulo:'El valle de energía de una molécula',
  texto:'Curva de Morse de seis moléculas. La línea horizontal es el nivel de vibración elegido. La molécula se estira y se encoge entre los dos cortes con la curva.',
  fichas:['Q03.01'],
  probar:['Compara N₂ con I₂. ¿En qué se nota que uno aguanta el triple enlace y el otro se rompe con luz visible?','Sube el nivel de vibración del H₂. ¿Se quedan los cortes centrados en la longitud de equilibrio?','¿Qué molécula pierde más energía de disociación por el punto cero?'],
  modelo:curva,
  montar(host){
    simple(host,{m:['Molécula: 1 H₂, 2 HCl, 3 N₂, 4 O₂, 5 CO, 6 I₂',1,6,1,1,''],v:['Nivel de vibración',0,12,1,0,'']},x=>{
      const c=curva.constantes(x.m-1),E=curva.nivel(c,x.v),q=Math.sqrt(1+E/c.D),corte=s=>c.r0-Math.log(1-s*q)/c.a
      const X=[Math.max(0,c.r0-120),c.r0+260]
      return grafica({x:X,y:[-c.D*1.08,c.D*.4],ejeX:'distancia entre núcleos (pm)',ejeY:'energía (eV)',titulo:'Curva de energía de '+c.nombre,series:[{f:r=>curva.energia(c,r),nombre:c.nombre},{puntos:[[corte(-1),E],[Math.min(corte(1),X[1]),E]],nombre:'nivel '+x.v}],marcas:[{x:c.r0,y:-c.D}]})+
        datos([['Longitud de equilibrio',cifra(c.r0,4)+' pm'],['Constante del muelle',cifra(c.k)+' N/m'],['Energía de punto cero',cifra(curva.nivel(c,0)+c.D)+' eV'],['Para romperla desde este nivel',cifra(-E)+' eV · '+cifra(-E*96.485)+' kJ/mol'],['Vibra entre',cifra(corte(-1))+' y '+cifra(corte(1))+' pm']])
    })
  }
})

// ---------- Geometría molecular ----------
const E3=Math.sqrt(3)/2,T3=1/Math.sqrt(3)
const geometria={
  // Direcciones de los dominios. En cada lista, los pares libres ocupan las primeras posiciones.
  direcciones:{
    2:[[0,1,0],[0,-1,0]],
    3:[[0,1,0],[E3,-.5,0],[-E3,-.5,0]],
    4:[[T3,T3,T3],[-T3,T3,-T3],[T3,-T3,-T3],[-T3,-T3,T3]],
    5:[[1,0,0],[-.5,0,E3],[-.5,0,-E3],[0,1,0],[0,-1,0]],
    6:[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]
  },
  formas:{'2,0':['lineal','CO₂'],'3,0':['triangular plana','BF₃'],'3,1':['angular','SO₂'],'4,0':['tetraédrica','CH₄'],'4,1':['pirámide triangular','NH₃'],'4,2':['angular','H₂O'],
    '5,0':['bipirámide triangular','PCl₅'],'5,1':['balancín','SF₄'],'5,2':['en T','ClF₃'],'5,3':['lineal','XeF₂'],'6,0':['octaédrica','SF₆'],'6,1':['pirámide cuadrada','BrF₅'],'6,2':['plana cuadrada','XeF₄']},
  maximo:{2:0,3:1,4:2,5:3,6:2}, // Pares libres que dejan al menos dos vecinos y tienen ejemplo conocido.
  // Ángulos distintos entre los átomos unidos, en grados, sin corregir por los pares libres.
  angulos(D,L){
    const a=this.direcciones[D].slice(L),s=new Set()
    a.forEach((u,i)=>a.slice(i+1).forEach(v=>s.add(Math.round(10*Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1]+u[2]*v[2])))*180/Math.PI)/10)))
    return [...s].sort((x,y)=>x-y)
  },
  // Vista en perspectiva paralela: giro alrededor del eje vertical y luego inclinación.
  girar([x,y,z],g,i){const c=Math.cos(g),s=Math.sin(g),X=x*c+z*s,Z=z*c-x*s;return [X,y*Math.cos(i)-Z*Math.sin(i),y*Math.sin(i)+Z*Math.cos(i)]}
}
laboratorio('geometria',{
  titulo:'Gira la molécula',
  texto:'Elige cuántos dominios rodean al átomo central y cuántos son pares libres. Los globos grandes son pares libres. Los átomos más claros están detrás.',
  fichas:['Q03.04','Q03.05'],
  probar:['Con cuatro dominios, pasa de 0 a 2 pares libres. ¿Cambian de sitio los átomos que quedan o solo el nombre de la forma?','Con cinco dominios, añade tres pares libres. ¿Por qué queda una molécula recta?','Gira la plana cuadrada hasta verla de canto.'],
  modelo:geometria,
  montar(host){
    simple(host,{D:['Dominios',2,6,1,4,''],L:['Pares libres',0,3,1,1,''],g:['Giro',0,360,5,65,'°'],i:['Inclinación',-90,90,5,25,'°']},v=>{
      const L=Math.min(v.L,geometria.maximo[v.D]),[forma,ej]=geometria.formas[v.D+','+L]
      const p=geometria.direcciones[v.D].map((d,k)=>({libre:k<L,q:geometria.girar(d,v.g*Math.PI/180,v.i*Math.PI/180)})).map(o=>({...o,fondo:o.q[2]<-.05}))
      // Se pinta de atrás hacia delante, con el átomo central en medio.
      const pieza=o=>{
        const x=280+o.q[0]*95,y=130-o.q[1]*95,color=o.libre?'var(--c2)':'var(--c1)'
        return o.libre?[['circulo',280+o.q[0]*48,130-o.q[1]*48,24,{color,relleno:'var(--papel)'}],['texto',280+o.q[0]*48,136-o.q[1]*48,'··',{color}]]
          :[['linea',+(280+o.q[0]*18).toFixed(1),+(130-o.q[1]*18).toFixed(1),+x.toFixed(1),+y.toFixed(1),{color:o.fondo?'var(--borde)':color,grosor:o.fondo?2:4,raya:o.fondo}],['circulo',+x.toFixed(1),+y.toFixed(1),o.fondo?11:15,{color:o.fondo?'var(--borde)':color,relleno:'var(--papel)'}]]
      }
      const orden=[...p].sort((a,b)=>a.q[2]-b.q[2])
      const piezas=[...orden.filter(o=>o.fondo).flatMap(pieza),['circulo',280,130,18,{color:'var(--tinta)',relleno:'var(--papel)'}],...orden.filter(o=>!o.fondo).flatMap(pieza)]
      return esquema({alto:260,titulo:`Molécula ${forma} vista en perspectiva`,piezas})+
        datos([['Forma',forma],['Ejemplo',ej],['Pares libres',v.L>L?`${L} (máximo aquí)`:L],['Ángulos ideales',geometria.angulos(v.D,L).map(a=>cifra(a,4)+'°').join(' · ')]])
    })
  }
})

// ---------- Orbitales moleculares ----------
const diatomica={
  // Reparte n electrones de valencia. Cada nivel: nombre, orbitales iguales, +1 enlazante o −1 antienlazante, y altura en el dibujo.
  niveles(mezcla){
    const s=['σ 2p',1,1,mezcla?3:2.4],p=['π 2p',2,1,mezcla?2.4:3]
    return [['σ 2s',1,1,0],['σ* 2s',1,-1,1],...(mezcla?[p,s]:[s,p]),['π* 2p',2,-1,4.2],['σ* 2p',1,-1,5.2]]
  },
  llenar(n,mezcla){
    let resto=n,orden=0,sueltos=0
    const niveles=this.niveles(mezcla).map(([nombre,g,signo,y])=>{
      const e=Math.min(resto,2*g);resto-=e;orden+=signo*e/2
      const solos=e<=g?e:2*g-e;sueltos+=solos
      // Regla de Hund: primero uno en cada orbital y después el segundo.
      return {nombre,signo,y,cajas:Array.from({length:g},(_,k)=>(e>k?1:0)+(e>g+k?1:0))}
    })
    return {niveles,orden,sueltos,momento:Math.sqrt(sueltos*(sueltos+2))}
  },
  nombres:{2:'Li₂',3:'Be₂⁺',4:'Be₂',5:'B₂⁺',6:'B₂',7:'C₂⁺',8:'C₂',9:'N₂⁺',10:'N₂',11:'O₂⁺',12:'O₂',13:'O₂⁻',14:'F₂',15:'Ne₂⁺',16:'Ne₂'}
}
laboratorio('diatomica',{
  titulo:'Llena los orbitales de una molécula',
  texto:'Añade electrones de valencia y mira en qué orbital entran. Los que llevan asterisco son antienlazantes. Hasta 10 electrones se usa el orden de los elementos ligeros, y a partir de 11, el del oxígeno.',
  fichas:['Q03.07'],
  probar:['¿Con cuántos electrones es máximo el orden de enlace?','Busca las moléculas neutras paramagnéticas.','Pasa de 12 a 11 y de 10 a 9 electrones. ¿Se refuerza el enlace en los dos casos?'],
  modelo:diatomica,
  montar(host){
    simple(host,{n:['Electrones de valencia',2,16,1,12,'']},({n})=>{
      const s=diatomica.llenar(n,n<=10)
      const piezas=s.niveles.flatMap(o=>{
        const y=258-o.y*41,color=o.signo>0?'var(--c1)':'var(--c2)',x0=280-(o.cajas.length-1)*45
        return [['texto',90,y+5,o.nombre,{color}],...o.cajas.flatMap((e,k)=>{const x=x0+k*90;return [['linea',x-30,y,x+30,y,{color,grosor:3}],...(e>0?[['flecha',x-8,y+14,x-8,y-16,'',{color:'var(--tinta)'}]]:[]),...(e>1?[['flecha',x+8,y-14,x+8,y+16,'',{color:'var(--tinta)'}]]:[])]})]
      })
      return esquema({alto:285,titulo:'Diagrama de orbitales moleculares con '+n+' electrones',piezas:[['flecha',35,265,35,25,''],['texto',22,16,'energía',{ancla:'start'}],...piezas]})+
        datos([['Por ejemplo',diatomica.nombres[n]],['Orden de enlace',cifra(s.orden)],['Electrones sin pareja',s.sueltos],['Comportamiento',s.sueltos?'paramagnética':'diamagnética'],['Momento de espín',cifra(s.momento)+' μB']])
    })
  }
})

// ---------- De la molécula a la banda ----------
const huckel={
  // Energías en unidades de |β| respecto a α, de menor a mayor. Negativo es enlazante.
  energias(N,anillo){return Array.from({length:N},(_,j)=>-2*Math.cos(anillo?2*Math.PI*j/N:Math.PI*(j+1)/(N+1))).sort((a,b)=>a-b)},
  // Un electrón por átomo: energía total, y separación entre el último ocupado y el primero libre.
  resumen(N,anillo){
    const e=this.energias(N,anillo),oc=Math.ceil(N/2)
    let total=0;for(let k=0;k<N;k++)total+=e[k>>1]
    return {e,total,ocupados:oc,salto:N>1?e[N>>1]-e[(N-1)>>1]:0,ancho:e.at(-1)-e[0]}
  }
}
laboratorio('de-molecula-a-banda',{
  titulo:'De dos átomos a un sólido',
  texto:'Cadena o anillo de átomos iguales con un electrón cada uno, según el método de Hückel. Cada raya es un orbital. En azul, los ocupados.',
  fichas:['Q03.08','Q03.09'],
  probar:['En el anillo, compara N = 4 con N = 6. ¿Cuál deja electrones en orbitales de energía cero?','Alarga la cadena. ¿Hacia qué valor tiende la anchura de la banda?','¿Qué le pasa al salto entre el último ocupado y el primero libre?'],
  modelo:huckel,
  montar(host){
    simple(host,{t:['Forma: 1 cadena, 2 anillo',1,2,1,1,''],N:['Átomos, N',3,60,1,6,'']},v=>{
      const s=huckel.resumen(v.N,v.t===2),y=E=>130-E*48
      // Los orbitales de igual energía se dibujan uno al lado del otro.
      const piezas=s.e.map((E,k)=>{const pareja=s.e.findIndex(x=>Math.abs(x-E)<1e-9),j=k-pareja,doble=s.e.filter(x=>Math.abs(x-E)<1e-9).length>1;const x=doble?195+j*95:195;return ['linea',x,+y(E).toFixed(1),x+(doble?80:175),+y(E).toFixed(1),{color:k<s.ocupados?'var(--c1)':'var(--borde)',grosor:v.N>25?1.5:3}]})
      return esquema({alto:260,titulo:'Niveles de energía de Hückel',piezas:[['linea',150,130,420,130,{raya:true}],['texto',140,135,'α',{ancla:'end'}],['texto',140,40,'α + 2|β|',{ancla:'end'}],['texto',140,231,'α − 2|β|',{ancla:'end'}],...piezas]})+
        datos([['Energía por átomo',cifra(s.total/v.N)+' |β|'],['Deslocalización',cifra(-s.total-2*Math.floor(v.N/2))+' |β|'],['Último ocupado a primero libre',cifra(s.salto)+' |β|'],['Anchura de la banda',cifra(s.ancho)+' |β|']])
    })
  }
})
