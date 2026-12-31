// Laboratorios de fluidos. Los cálculos van separados del dibujo, en modelo, para que check.mjs los
// contraste con las soluciones exactas (ver src/laboratorios/comprobar-F06.mjs).
const G0=9.81
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Un bloque en un líquido ----------
const flotar={
  // Bloque de lado a en metros: fracción sumergida, fuerzas en newtons y periodo del balanceo vertical.
  bloque(rc,rf,a){
    const frac=Math.min(1,rc/rf),peso=rc*a**3*G0,empuje=rf*frac*a**3*G0
    return {frac,peso,empuje,neta:empuje-peso,T:rc<rf?2*Math.PI*Math.sqrt(frac*a/G0):null}
  }
}
laboratorio('flotar',{
  titulo:'¿Flota o se hunde?',
  texto:'Un bloque cúbico se deja en un líquido. Cambia las dos densidades y mira qué parte queda bajo la superficie.',
  fichas:['F06.03'],
  probar:['Pon hielo, 917, en agua de mar, 1025. ¿Qué parte asoma?','¿Influye el tamaño del bloque en la fracción sumergida?','Pon hierro, 7870, en mercurio, 13 600. ¿Se hunde?'],
  modelo:flotar,
  montar(host){
    simple(host,{rc:['Densidad del bloque',50,12000,1,600,'kg/m³'],rf:['Densidad del líquido',600,13600,1,1000,'kg/m³'],a:['Lado del bloque',5,50,1,20,'cm']},v=>{
      const s=flotar.bloque(v.rc,v.rf,v.a/100),L=110,nivel=120,hunde=v.rc>v.rf,igual=v.rc===v.rf
      const y=hunde?238-L:nivel-L*(1-s.frac)
      // El bloque se dibuja siempre del mismo tamaño: lo que importa es la fracción sumergida.
      return esquema({alto:260,titulo:'Bloque en un líquido',piezas:[
        ['trazo',`M110 ${nivel}H450V238H110Z`,{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],['trazo','M110 60V238H450V60',{color:'var(--gris)',grosor:3}],
        ['trazo',`M225 ${y}h${L}v${L}h-${L}Z`,{color:'var(--c2)',relleno:'var(--c2)',grosor:2}],
        ['texto',280,y+L/2+5,hunde?'se hunde':igual?'se queda donde esté':'flota',{ancla:'middle'}]]})+
        datos([['Parte sumergida',cifra(100*s.frac)+' %'],['Peso',cifra(s.peso)+' N'],['Empuje',cifra(s.empuje)+' N'],['Fuerza neta',hunde?cifra(-s.neta)+' N hacia abajo':'cero'],['Periodo al empujarlo',s.T?cifra(s.T)+' s':'no oscila']])
    })
  }
})

// ---------- Ascenso capilar ----------
const capilar={
  // Altura en metros, con signo, que alcanza un líquido en un tubo de radio r (ley de Jurin).
  altura:(g,ang,rho,r)=>2*g*Math.cos(ang*Math.PI/180)/(rho*G0*r),
  longitud:(g,rho)=>Math.sqrt(g/(rho*G0))
}
laboratorio('capilar',{
  titulo:'Líquido en un tubo fino',
  texto:'La curva da la altura a la que llega el líquido según el radio del tubo. Si el ángulo de contacto pasa de $90^\\circ$, el líquido no moja y baja.',
  fichas:['F06.04'],
  probar:['Busca el ángulo en el que el líquido ni sube ni baja.','Pon los valores del mercurio: 485 mN/m, 140° y 13 600 kg/m³.','Con agua, ¿qué radio hace falta para subir un metro?'],
  modelo:capilar,
  montar(host){
    simple(host,{r:['Radio del tubo',.01,2,.01,.5,'mm'],g:['Tensión superficial',20,500,.1,72.8,'mN/m'],ang:['Ángulo de contacto',0,180,1,0,'°'],rho:['Densidad',700,13600,1,1000,'kg/m³']},v=>{
      const h=r=>100*capilar.altura(v.g/1000,v.ang,v.rho,r/1000),y=h(v.r),lim=Math.max(Math.abs(y)*1.6,.5),sube=y>=0
      return grafica({x:[0,2],y:sube?[0,lim]:[-lim,0],ejeX:'radio (mm)',ejeY:'altura (cm)',titulo:'Altura del líquido según el radio del tubo',series:[{f:r=>r>0&&Math.abs(h(r))<=lim?h(r):NaN}],marcas:[{x:v.r,y,color:'var(--c2)'}]})+
        datos([[sube?'Sube':'Baja',cifra(Math.abs(y))+' cm'],['Salto de presión en la superficie',cifra(Math.abs(2*v.g*Math.cos(v.ang*Math.PI/180)/v.r))+' Pa'],['Longitud capilar',cifra(1000*capilar.longitud(v.g/1000,v.rho))+' mm']])
    })
  }
})

// ---------- Tubo de Venturi ----------
const venturi={
  // Diámetros en metros, caudal en m³/s y presión de entrada absoluta en pascales. Agua a 20 °C.
  pv:2339,
  calcular(D,d,Q,p1){
    const v1=4*Q/(Math.PI*D*D),v2=4*Q/(Math.PI*d*d),p2=p1-500*(v2*v2-v1*v1)
    return {v1,v2,p2,cavita:p2<this.pv}
  },
  // Diámetro a lo largo del tubo, con x entre 0 y 1: entrada, estrechamiento suave y salida.
  diametro(x,D,d){
    const s=t=>t*t*(3-2*t)
    return x<.25?D:x<.42?D+(d-D)*s((x-.25)/.17):x<.58?d:x<.8?d+(D-d)*s((x-.58)/.22):D
  }
}
laboratorio('venturi',{
  titulo:'Un estrechamiento en la tubería',
  texto:'Pasa agua por un tubo horizontal que se estrecha en el centro, sin rozamiento. Arriba, el tubo. Debajo, la presión en cada punto.',
  fichas:['F06.05','F06.06'],
  probar:['¿Por cuánto se multiplica la velocidad si el diámetro se reduce a la mitad?','Estrecha hasta que la presión baje a la de vapor y el agua hierva en frío.','Duplica el caudal. ¿Qué le ocurre a la diferencia de presión?'],
  modelo:venturi,
  montar(host){
    simple(host,{Q:['Caudal',1,30,.5,11,'L/s'],d:['Diámetro del centro',2,10,.1,5,'cm'],p:['Presión de entrada, absoluta',100,400,5,150,'kPa']},v=>{
      const D=.1,s=x=>venturi.calcular(D,venturi.diametro(x,D,v.d/100),v.Q/1000,v.p*1000),c=s(.5)
      const X=x=>60+440*x,mitad=x=>45*venturi.diametro(x,D,v.d/100)/D,xs=Array.from({length:101},(_,i)=>i/100)
      const borde=(lado,l)=>l.map(x=>`${X(x).toFixed(1)} ${(60+lado*mitad(x)).toFixed(1)}`).join('L')
      const abajo=Math.min(0,c.p2/1000)
      return esquema({alto:120,titulo:'Tubo que se estrecha en el centro',piezas:[
        ['trazo',`M${borde(-1,xs)}L${borde(1,[...xs].reverse())}Z`,{color:'var(--c1)',relleno:'var(--c1)',grosor:2}],['flecha',75,60,125,60,'',{color:'var(--c2)'}]]})+
        grafica({x:[0,1],y:[c.cavita?0:Math.max(0,abajo),v.p*1.1],ejeX:'posición a lo largo del tubo',ejeY:'presión (kPa)',titulo:'Presión a lo largo del tubo',series:[{puntos:Array.from({length:301},(_,i)=>i/300).map(x=>{const p=s(x).p2/1000;return [x,p>=0?p:NaN]})}]})+
        datos([['Velocidad en la entrada',cifra(c.v1)+' m/s'],['Velocidad en el centro',cifra(c.v2)+' m/s'],['Presión en el centro',c.cavita?'el agua hierve: cavitación':cifra(c.p2/1000)+' kPa'],['Diferencia de presión',c.cavita?'el modelo deja de valer':cifra(v.p-c.p2/1000)+' kPa']])
    })
  }
})

// ---------- Flujo en una tubería ----------
const tuberia={
  // Unidades del SI. Entre Re = 2300 y 4000 el flujo es inestable: se da el valor turbulento, con aviso.
  calcular({Q,D,L,eta,rho}){
    const v=4*Q/(Math.PI*D*D),Re=rho*v*D/eta,lam=Re<2300
    const f=lam?64/Re:Re<1e5?.316/Re**.25:this.prandtl(Re)
    return {v,Re,f,dp:f*L/D*rho*v*v/2,regimen:lam?'laminar':Re<4000?'de transición':'turbulento'}
  },
  // Ecuación de Prandtl para tubos lisos, 1/√f = 2·lg(Re·√f) − 0,8, resuelta por repetición.
  prandtl(Re){let x=8;for(let i=0;i<60;i++)x=2*Math.log10(Re/x)-.8;return 1/(x*x)},
  // Velocidad a la distancia y del eje (0 a 1), comparada con la media: parábola, o ley de la séptima parte.
  perfil:(y,lam)=>lam?2*(1-y*y):(1-Math.abs(y))**(1/7)*60/49
}
laboratorio('tuberia',{
  titulo:'¿Laminar o turbulento?',
  texto:'Un líquido de $1000\\,\\mathrm{kg/m^3}$ circula por un tubo liso de 10 metros. La gráfica muestra la velocidad en cada punto de su sección, comparada con la media.',
  fichas:['F06.07','F06.08'],
  probar:['Sube el caudal despacio hasta que cambie el régimen. ¿Qué le ocurre a la presión?','En régimen laminar, reduce el diámetro a la mitad. ¿Por cuánto se multiplica la pérdida?','¿Cuánta viscosidad hace falta para que 0,2 L/s por 16 mm sea laminar?'],
  modelo:tuberia,
  montar(host){
    simple(host,{Q:['Caudal',.005,1,.005,.02,'L/s'],D:['Diámetro interior',4,50,1,16,'mm'],eta:['Viscosidad',.3,50,.1,1,'mPa·s']},v=>{
      const s=tuberia.calcular({Q:v.Q/1000,D:v.D/1000,L:10,eta:v.eta/1000,rho:1000}),lam=s.Re<2300
      return grafica({x:[0,2.1],y:[-1,1],ejeX:'velocidad / velocidad media',ejeY:'distancia al eje / radio',titulo:'Perfil de velocidades en la tubería',alto:240,series:[{puntos:Array.from({length:201},(_,i)=>-1+i/100).map(y=>[tuberia.perfil(y,lam),y]),nombre:lam?'laminar: una parábola':'turbulento: casi plano (aproximado)',color:lam?'var(--c1)':'var(--c2)'}]})+
        datos([['Número de Reynolds',cifra(s.Re)],['Régimen',s.regimen],['Velocidad media',cifra(s.v)+' m/s'],['Factor de fricción',cifra(s.f)],['Presión que se pierde en 10 m',s.dp<1000?cifra(s.dp)+' Pa':cifra(s.dp/1000)+' kPa'],['Potencia para mantenerlo',cifra(s.dp*v.Q/1000)+' W']])
    })
  }
})

// ---------- Vuelo horizontal de un avión ----------
const ala={
  e:.8,clmax:1.6,
  // Coeficientes y fuerzas a la velocidad v (m/s), con la sustentación igual al peso.
  vuelo({m,A,b,cd0,rho},v){
    const q=.5*rho*v*v,cl=m*G0/(q*A),k=1/(Math.PI*this.e*b*b/A),par=q*A*cd0,ind=q*A*k*cl*cl
    return {cl,par,ind,D:par+ind,P:(par+ind)*v,finesa:m*G0/(par+ind),perdida:cl>this.clmax}
  },
  minima({m,A,rho}){return Math.sqrt(2*m*G0/(rho*A*this.clmax))},
  // La finesa máxima llega cuando la resistencia inducida iguala a la del resto.
  mejor({m,A,b,cd0,rho}){
    const k=1/(Math.PI*this.e*b*b/A)
    return {v:Math.sqrt(2*m*G0/(rho*A)*Math.sqrt(k/cd0)),finesa:.5/Math.sqrt(k*cd0)}
  }
}
laboratorio('ala',{
  titulo:'La resistencia de un avión',
  texto:'Un avión vuela en horizontal a nivel del mar. La resistencia tiene dos partes: la de las formas, que crece con la velocidad, y la inducida por la sustentación, que baja.',
  fichas:['F06.10'],
  probar:['Busca la velocidad con menos resistencia. ¿Cómo son allí las dos partes?','Aumenta la envergadura. ¿Qué parte cambia?','Carga el avión. ¿Qué le ocurre a la velocidad mínima? ¿Y a la mejor finesa?'],
  modelo:ala,
  montar(host){
    simple(host,{v:['Velocidad',15,90,1,55,'m/s'],m:['Masa',300,2000,50,1100,'kg'],b:['Envergadura',8,25,.5,11,'m'],cd0:['Coeficiente de formas',.01,.05,.001,.03,'']},v=>{
      const c={m:v.m,A:16,b:v.b,cd0:v.cd0,rho:1.2},s=ala.vuelo(c,v.v),vm=ala.minima(c),mej=ala.mejor(c),xs=Array.from({length:151},(_,i)=>vm+(90-vm)*i/150)
      const techo=Math.max(ala.vuelo(c,90).D,ala.vuelo(c,vm).D)*1.05,curva=k=>xs.map(x=>[x,ala.vuelo(c,x)[k]])
      return grafica({x:[10,90],y:[0,techo],ejeX:'velocidad (m/s)',ejeY:'resistencia (N)',titulo:'Resistencia de un avión según su velocidad',series:[{puntos:curva('D'),nombre:'total'},{puntos:curva('par'),nombre:'de las formas',raya:true},{puntos:curva('ind'),nombre:'inducida',raya:true}],marcas:s.perdida?[]:[{x:v.v,y:s.D,color:'var(--c2)'}]})+
        datos([['Situación',s.perdida?'en pérdida: no se sostiene':'se sostiene'],['Coeficiente de sustentación',cifra(s.cl)],['Resistencia',s.perdida?'—':cifra(s.D)+' N'],['Potencia necesaria',s.perdida?'—':cifra(s.P/1000)+' kW'],['Finesa',s.perdida?'—':cifra(s.finesa)],['Velocidad mínima',cifra(vm)+' m/s'],['Mejor finesa',mej.v<vm?'por debajo de la velocidad mínima':cifra(mej.finesa)+' a '+cifra(mej.v)+' m/s']])
    })
  }
})
