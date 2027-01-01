// Laboratorios de redox y electroquímica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q08.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// Exponentes para los rótulos y las cajas de datos: 10 elevado a e.
const diez=e=>'10'+String(e).replace('-','⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])
const F=96485,R=8.314

// ---------- Pila con la ecuación de Nernst ----------
const pila={
  // Potenciales estándar (V) y electrones por ion, a 25 °C.
  metales:[['Magnesio',-2.37,2,'Mg²⁺'],['Cinc',-.76,2,'Zn²⁺'],['Hierro',-.44,2,'Fe²⁺'],['Cobre',.34,2,'Cu²⁺'],['Plata',.8,1,'Ag⁺']],
  potencial:(E0,n,logc,T=298.15)=>E0+R*T/(n*F)*Math.LN10*logc,
  // Los dos electrodos: el de mayor potencial es el cátodo.
  celda(a,ca,b,cb,T){
    const A={m:this.metales[a],E:this.potencial(this.metales[a][1],this.metales[a][2],ca,T)},B={m:this.metales[b],E:this.potencial(this.metales[b][1],this.metales[b][2],cb,T)}
    const [catodo,anodo]=A.E>=B.E?[A,B]:[B,A]
    return {catodo,anodo,E:catodo.E-anodo.E}
  }
}
laboratorio('pila-nernst',{
  titulo:'Monta una pila',
  texto:'Dos metales, cada uno en una disolución de sus iones, unidos por un puente salino a la temperatura que elijas. Metales: 1 magnesio, 2 cinc, 3 hierro, 4 cobre y 5 plata. Se supone que las actividades son iguales a las concentraciones.',
  fichas:['Q08.03','Q08.04','Q08.05'],
  probar:['Pon cobre en los dos lados con concentraciones distintas. ¿Hay voltaje? ¿Quién es el ánodo?','Monta la pila Daniell, cinc y cobre, y baja la concentración de cobre mil veces. ¿Cuánto pierde?','¿Con qué pareja se consigue el voltaje más alto?'],
  modelo:pila,
  montar(host){
    simple(host,{a:['Metal de la izquierda',1,5,1,2,''],ca:['log₁₀ de su concentración',-6,0,.5,0,''],b:['Metal de la derecha',1,5,1,4,''],cb:['log₁₀ de su concentración',-6,0,.5,0,''],t:['Temperatura',0,80,5,25,'°C']},v=>{
      const c=pila.celda(v.a-1,v.ca,v.b-1,v.cb,v.t+273.15),I=pila.metales[v.a-1],D=pila.metales[v.b-1]
      const EI=pila.potencial(I[1],I[2],v.ca,v.t+273.15),ED=pila.potencial(D[1],D[2],v.cb,v.t+273.15),muerta=c.E<5e-4,haciaDerecha=ED>EI
      const vaso=(x,m,papel)=>[['trazo',`M${x} 90v110h150v-110`,{color:'var(--tinta)'}],['trazo',`M${x} 120h150`,{color:'var(--c1)'}],['linea',x+75,55,x+75,180,{color:'var(--c2)',grosor:12}],['texto',x+75,222,m[0]+' en '+m[3]],['texto',x+75,242,papel,{color:'var(--c4)'}]]
      return esquema({alto:255,titulo:'Pila formada por dos metales',piezas:[...vaso(50,I,muerta?'sin corriente':haciaDerecha?'ánodo (−): se oxida':'cátodo (+): se reduce'),...vaso(360,D,muerta?'sin corriente':haciaDerecha?'cátodo (+): se reduce':'ánodo (−): se oxida'),
        ['trazo','M125 55V22H435V55',{color:'var(--tinta)'}],['trazo','M175 150V95H385V150',{color:'var(--borde)',grosor:10}],['texto',280,85,'puente salino'],
        ...(muerta?[]:[['flecha',haciaDerecha?230:330,22,haciaDerecha?330:230,22,'',{color:'var(--c1)'}],['texto',280,42,'electrones',{color:'var(--c1)'}]])]})+
        datos([['Voltaje de la pila',c.E.toFixed(3).replace('.',',')+' V'],['Potencial izquierdo',EI.toFixed(3).replace('.',',').replace('-','−')+' V'],['Potencial derecho',ED.toFixed(3).replace('.',',').replace('-','−')+' V'],['Energía por mol de electrones',cifra(c.E*F/1000)+' kJ']])
    })
  }
})

// ---------- Electrólisis y leyes de Faraday ----------
const faraday={
  // Producto: nombre, masa molar (g/mol), electrones por unidad y voltaje de trabajo habitual (V).
  productos:[['Plata',107.87,1,1.5],['Cobre',63.55,2,.3],['Aluminio',26.98,3,4.2],['Cinc',65.38,2,3.3],['Hidrógeno',2.016,2,1.9]],
  masa:(i,I,t,rend=1)=>I*t*rend/F*faraday.productos[i][1]/faraday.productos[i][2],
  kWhPorKilo:(i,V,rend=1)=>faraday.productos[i][2]*F*V/(faraday.productos[i][1]/1000)/rend/3.6e6
}
laboratorio('electrolisis-faraday',{
  titulo:'Cuenta electrones y pesa el producto',
  texto:'Productos: 1 plata, 2 cobre, 3 aluminio, 4 cinc y 5 hidrógeno. La masa depende de la corriente, del tiempo y de los electrones que necesita cada unidad. El voltaje solo cambia la energía que se paga.',
  fichas:['Q08.06'],
  probar:['Con la misma corriente y el mismo tiempo, ordena los productos por masa. ¿Por qué el hidrógeno sale último?','Dobla el voltaje. ¿Cambia la masa? ¿Qué cambia?','Con 300 000 A, como en una fábrica, ¿cuánto aluminio sale en un día? Calcúlalo a partir de lo que da 100 A.'],
  modelo:faraday,
  montar(host){
    simple(host,{i:['Producto',1,5,1,3,''],I:['Corriente',1,100,1,50,'A'],h:['Tiempo',.5,24,.5,10,'h'],V:['Voltaje',.3,6,.1,4.2,'V'],r:['Rendimiento de corriente',10,100,5,95,'%']},v=>{
      const k=v.i-1,m=h=>faraday.masa(k,v.I,h*3600,v.r/100),alto=Math.max(...faraday.productos.map((_,j)=>faraday.masa(j,v.I,24*3600,v.r/100)))
      return grafica({x:[0,24],y:[0,alto],ejeX:'tiempo (h)',ejeY:'masa (g)',titulo:'Masa obtenida por electrólisis',series:faraday.productos.map((p,j)=>({f:h=>faraday.masa(j,v.I,h*3600,v.r/100),nombre:p[0],raya:j!==k,...(j===4?{color:'var(--tinta)'}:{})})),marcas:[{x:v.h,y:m(v.h),color:'var(--tinta)'}]})+
        datos([['Carga',cifra(v.I*v.h*3600/1000)+' kC'],['Moles de electrones útiles',cifra(v.I*v.h*3600/F*v.r/100)],['Masa de '+faraday.productos[k][0].toLowerCase(),cifra(m(v.h))+' g'],['Energía por kilo',cifra(faraday.kWhPorKilo(k,v.V,v.r/100))+' kWh']])
    })
  }
})

// ---------- Mapa de Pourbaix del hierro ----------
const pourbaix={
  // Zona de estabilidad a 25 °C con [Fe] disuelto = 10^logc. Sólidos: Fe, Fe(OH)₂ (pKs 16,3) y Fe(OH)₃ (pKs 38,6).
  // Cada especie tiene una energía relativa por átomo de hierro, en voltios; gana la menor.
  especie(pH,E,logc=-6){
    const k=.05916,Fe2=-.44*2+k*logc,Fe3=Fe2+.77
    const g={
      'Fe':0,
      'Fe²⁺':Fe2-2*E,
      'Fe³⁺':Fe3-3*E,
      // Fe²⁺ + 2 H₂O → Fe(OH)₂ + 2 H⁺: log K = pKs − 28
      'Fe(OH)₂':-.88-k*(16.31-28)-2*k*pH-2*E,
      // Fe³⁺ + 3 H₂O → Fe(OH)₃ + 3 H⁺: log K = pKs − 42
      'Fe(OH)₃':-.11-k*(38.55-42)-3*k*pH-3*E
    }
    return Object.keys(g).reduce((a,b)=>g[b]<g[a]?b:a)
  },
  oxigeno:pH=>1.229-.05916*pH,
  hidrogeno:pH=>-.05916*pH
}
laboratorio('mapa-pourbaix',{
  titulo:'Explora el mapa del hierro',
  texto:'Cada color es la forma del hierro más estable con ese pH y ese potencial. Entre las dos líneas de rayas, el agua es estable. El mapa dice adónde tiende el hierro, no lo deprisa que va.',
  fichas:['Q08.09','Q08.08'],
  probar:['Coloca el punto en pH 8 y 0,4 V, una tubería con aire. ¿Qué forma manda?','Baja el potencial hasta que el hierro sea inmune. Eso hace la protección catódica.','El hormigón tiene pH 12,5. ¿Por qué protege al acero? ¿Qué pasa si baja a 7 y falta oxígeno?'],
  modelo:pourbaix,
  montar(host){
    const color={'Fe':'var(--borde)','Fe²⁺':'var(--c3)','Fe³⁺':'var(--c4)','Fe(OH)₂':'var(--c1)','Fe(OH)₃':'var(--c2)'}
    simple(host,{pH:['pH',0,14,.1,8,''],E:['Potencial',-1.2,1.4,.02,.4,'V'],c:['log₁₀ del hierro disuelto',-6,-1,1,-6,'']},v=>{
      // Se pinta por columnas: en cada una se unen las celdas seguidas de la misma especie.
      const X=p=>60+p*33,Y=e=>20+(1.4-e)*100,piezas=[],paso=.25,alto=.02
      for(let p=0;p<14;p+=paso){
        let ini=-1.2,sp=pourbaix.especie(p+paso/2,ini+alto/2,v.c)
        for(let j=1;j<=130;j++){
          const e=-1.2+j*alto,s=j<130?pourbaix.especie(p+paso/2,e+alto/2,v.c):null
          if(s!==sp){piezas.push(['trazo',`M${X(p)} ${Y(e).toFixed(1)}h${paso*33+.4}V${Y(ini).toFixed(1)}h${-paso*33-.4}z`,{color:'none',relleno:color[sp]}]);ini=e;sp=s}
        }
      }
      const s=pourbaix.especie(v.pH,v.E,v.c),agua=v.E>pourbaix.oxigeno(v.pH)?'se oxida a O₂':v.E<pourbaix.hidrogeno(v.pH)?'se reduce a H₂':'estable'
      const estado=s==='Fe'?'inmune':s.includes('OH')?'posible capa protectora':'se corroe'
      return esquema({alto:340,titulo:'Mapa de Pourbaix del hierro',piezas:[...piezas,
        ['trazo',`M${X(0)} ${Y(pourbaix.oxigeno(0))}L${X(14)} ${Y(pourbaix.oxigeno(14))}`,{raya:true}],['trazo',`M${X(0)} ${Y(0)}L${X(14)} ${Y(pourbaix.hidrogeno(14))}`,{raya:true}],
        ['circulo',X(v.pH),Y(v.E),7,{color:'var(--tinta)',relleno:'var(--papel)'}],
        ...[0,2,4,6,8,10,12,14].map(p=>['texto',X(p),298,String(p)]),...[-1,-.5,0,.5,1].map(e=>['texto',50,Y(e)+4,String(e).replace('.',',').replace('-','−'),{ancla:'end'}]),['texto',290,322,'pH'],['texto',60,13,'potencial (V)',{ancla:'start'}]]})+
        `<p class="leyenda-mapa">${Object.entries(color).map(([n,c])=>`<span style="white-space:nowrap;margin-right:1em"><i style="display:inline-block;width:.8em;height:.8em;background:${c};border:1px solid var(--tinta)"></i> ${n}</span>`).join('')}</p>`+
        datos([['Forma estable',s],['El hierro',estado],['El agua',agua]])
    })
  }
})

// ---------- Butler-Volmer con límite de difusión ----------
const butler={
  // Corriente en mA/cm². i0 y el límite iL en las mismas unidades; eta en voltios, a 25 °C y con un electrón.
  // El reactivo que queda en la superficie es 1−i/iL en la oxidación y 1+i/iL en la reducción.
  corriente(i0,alfa,eta,iL=Infinity){
    const f=F/(R*298.15),a=i0*Math.exp(alfa*f*eta),c=i0*Math.exp(-(1-alfa)*f*eta)
    return (a-c)/(1+(a+c)/iL)
  },
  // Sobretensión de Tafel, solo para corrientes muy por encima de i0.
  tafel:(i,i0,alfa)=>Math.LN10*R*298.15/(alfa*F)*Math.log10(i/i0)
}
laboratorio('sobretension',{
  titulo:'¿Manda el catalizador o la difusión?',
  texto:'Corriente de un electrodo según la sobretensión. La línea continua incluye las dos trabas: el salto del electrón y la llegada de moléculas. La de rayas solo tiene en cuenta la primera.',
  fichas:['Q08.10'],
  probar:['Con una corriente de intercambio de 10⁻³, ¿cuánta sobretensión hace falta para llegar a 1 mA/cm²? ¿Y con 1?','Sube la sobretensión hasta que la curva se aplane. ¿Qué control cambia ahora la corriente?','Mueve α y mira qué rama se empina.'],
  modelo:butler,
  montar(host){
    simple(host,{i:['log₁₀ de la corriente de intercambio',-5,1,.5,-1,''],a:['α',.2,.8,.05,.5,''],L:['Corriente límite',2,50,1,10,'mA/cm²'],e:['Sobretensión',-.5,.5,.01,.1,'V']},v=>{
      const i0=10**v.i,tope=v.L*1.3,cur=butler.corriente(i0,v.a,v.e,v.L),sin=butler.corriente(i0,v.a,v.e)
      return grafica({x:[-.5,.5],y:[-tope,tope],ejeX:'sobretensión (V)',ejeY:'corriente (mA/cm²)',titulo:'Corriente y sobretensión',series:[{f:e=>butler.corriente(i0,v.a,e,v.L),nombre:'real'},{f:e=>{const y=butler.corriente(i0,v.a,e);return Math.abs(y)>tope?NaN:y},nombre:'sin límite de llegada',raya:true}],marcas:[{x:v.e,y:cur,color:'var(--c1)'}]})+
        datos([['Corriente',cifra(cur)+' mA/cm²'],['Corriente de intercambio',diez(v.i===Math.floor(v.i)?v.i:Math.floor(v.i)).replace(/^/,v.i===Math.floor(v.i)?'':'3,2 · ')+' mA/cm²'],['Parte del límite',cifra(Math.abs(cur)/v.L*100)+' %'],['Manda',Math.abs(v.e)<1e-9?'nadie: equilibrio':Math.abs(cur)>.5*Math.abs(sin)?'el salto del electrón':'la llegada de moléculas']])
    })
  }
})
