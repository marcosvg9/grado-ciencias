// Laboratorios de la tabla periódica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q02.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Propiedades periódicas ----------
const SIMBOLOS='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ')
const nada=null // Sin valor: los gases nobles ligeros no tienen electronegatividad de Pauling.
const tendencias={
  // Valores de Z = 1 a 36: nombre, unidad, máximo del eje y lista. Radios de Cordero (2008), ionización del NIST y escala de Pauling.
  propiedades:[
    ['Radio covalente','pm',220,[31,28,128,96,84,76,71,66,57,58,166,141,121,111,107,105,102,106,203,176,170,160,153,139,139,132,126,124,132,122,122,120,119,120,120,116]],
    ['Primera ionización','kJ/mol',2600,[1312,2372,520,900,801,1087,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590,633,659,651,653,717,762,760,737,745,906,579,762,945,941,1140,1351]],
    ['Electronegatividad de Pauling','',4.4,[2.20,nada,.98,1.57,2.04,2.55,3.04,3.44,3.98,nada,.93,1.31,1.61,1.90,2.19,2.58,3.16,nada,.82,1,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,1.81,2.01,2.18,2.55,2.96,3]]
  ],
  // Periodo y grupo de los 36 primeros. El grupo se cuenta desde el gas noble anterior.
  casilla(Z){
    const ini=[0,2,10,18].findLast(n=>Z>n),p=[0,2,10,18].indexOf(ini)+1,x=Z-ini
    return {periodo:p,grupo:p===1?(x===1?1:18):p<4?(x<3?x:x+10):x}
  }
}
laboratorio('tendencias',{
  titulo:'Dos propiedades frente a frente',
  texto:'Elige una propiedad y recorre los 36 primeros elementos. Los puntos marcan los que están en el mismo grupo que el elegido.',
  fichas:['Q02.03','Q02.04','Q02.05'],
  probar:['Compara el radio con la ionización. ¿Coinciden las cimas de una con los valles del otro?','Busca en la ionización las dos bajadas de cada periodo. ¿Entre qué grupos están?','¿Qué tienen de especial los elementos del 21 al 30 en las tres propiedades?'],
  modelo:tendencias,
  montar(host){
    simple(host,{p:['Propiedad: 1 radio, 2 ionización, 3 electronegatividad',1,3,1,1,''],Z:['Número atómico, Z',1,36,1,11,'']},v=>{
      const [nombre,u,max,lista]=tendencias.propiedades[v.p-1],c=tendencias.casilla(v.Z)
      const valor=z=>lista[z-1]===null?NaN:lista[z-1]
      const suyos=SIMBOLOS.map((_,i)=>i+1).filter(z=>tendencias.casilla(z).grupo===c.grupo&&Number.isFinite(valor(z)))
      return grafica({x:[0,37],y:[0,max],ejeX:'Z',ejeY:nombre+(u?` (${u})`:''),titulo:nombre+' de los 36 primeros elementos',series:[{puntos:lista.map((y,i)=>[i+1,y===null?NaN:y])}],marcas:suyos.map(z=>({x:z,y:valor(z),texto:SIMBOLOS[z-1],color:z===v.Z?'var(--c2)':'var(--tinta)'}))})+
        datos([['Elemento',SIMBOLOS[v.Z-1]],['Periodo y grupo',c.periodo+' y '+c.grupo],...tendencias.propiedades.map(([n,uu,,l])=>[n,l[v.Z-1]===null?'sin dato':cifra(l[v.Z-1],4)+(uu?' '+uu:'')])])
    })
  }
})

// ---------- Relatividad en el átomo ----------
const relativo={
  ALFA:1/137.036,MC2:511, // m_e c² en keV
  calcular(Z){
    const b=Z*this.ALFA,g=1/Math.sqrt(1-b*b)
    return {b,g,contraccion:1-1/g,bohr:this.MC2*b*b/2,dirac:this.MC2*(1-Math.sqrt(1-b*b))}
  }
}
laboratorio('relativo',{
  titulo:'Cuándo deja de bastar la física de Bohr',
  texto:'Electrón más interno de un átomo con un solo electrón y núcleo puntual. La gráfica compara su energía de enlace con la fórmula de Bohr y con la de Dirac.',
  fichas:['Q02.09'],
  probar:['¿Desde qué elemento supera la velocidad el 30 % de la de la luz?','Compara la plata (47) con el oro (79). ¿Cuánto encoge el orbital 1s en cada uno?','¿Qué error comete Bohr en el uranio (92)?'],
  modelo:relativo,
  montar(host){
    simple(host,{Z:['Número atómico, Z',1,118,1,79,'']},({Z})=>{
      const s=relativo.calcular(Z)
      return grafica({x:[0,120],y:[0,280],ejeX:'Z',ejeY:'energía de enlace (keV)',titulo:'Energía de enlace del electrón 1s según Bohr y según Dirac',series:[{f:z=>relativo.calcular(z).dirac,nombre:'Dirac'},{f:z=>relativo.calcular(z).bohr,nombre:'Bohr',raya:true}],marcas:[{x:Z,y:s.dirac,color:'var(--c1)'}]})+
        datos([['Velocidad',cifra(100*s.b)+' % de c'],['Factor γ',cifra(s.g,4)],['El 1s encoge',cifra(100*s.contraccion)+' %'],['Energía, Dirac',cifra(s.dirac,4)+' keV'],['Error de Bohr',cifra(100*(s.dirac-s.bohr)/s.dirac,2)+' %']])
    })
  }
})

// ---------- Reservas ----------
const reservas={
  // Años que alcanzan R (en años de consumo actual) si la demanda crece un tanto r y una fracción rec se cubre con reciclado.
  plazo({R,r,rec}){const extrae=1-rec,T=R/extrae;return r?Math.log(1+r*T)/r:T},
  queda({R,r,rec},t){return R-(1-rec)*(r?(Math.exp(r*t)-1)/r:t)}
}
laboratorio('reservas',{
  titulo:'¿Para cuántos años alcanza?',
  texto:'Modelo sencillo: unas reservas fijas, una demanda que crece al mismo ritmo cada año y una parte cubierta con metal reciclado. No tiene en cuenta que las reservas cambian con el precio.',
  fichas:['Q02.10'],
  probar:['Con un crecimiento del 5 %, duplica las reservas. ¿Cuántos años ganas?','Sin tocar las reservas, ¿qué alarga más el plazo: reciclar la mitad o bajar el crecimiento del 5 al 2 %?','¿Con qué crecimiento 100 años de reservas se quedan en 50?'],
  modelo:reservas,
  montar(host){
    simple(host,{R:['Reservas, en años de consumo actual',10,400,5,130,'años'],r:['Crecimiento anual',0,10,.5,5,'%'],rec:['Cubierto con reciclado',0,90,5,0,'%']},v=>{
      const m={R:v.R,r:v.r/100,rec:v.rec/100},T=reservas.plazo(m),X=Math.min(500,Math.max(20,T*1.2))
      return grafica({x:[0,X],y:[0,100],ejeX:'años desde hoy',ejeY:'reservas que quedan (%)',titulo:'Reservas restantes a lo largo del tiempo',series:[{f:t=>Math.max(0,100*reservas.queda(m,t)/m.R),nombre:'con estos valores'},{f:t=>Math.max(0,100*(1-t/m.R)),nombre:'consumo constante y sin reciclar',raya:true}],marcas:T<X?[{x:T,y:0,color:'var(--c1)'}]:[]})+
        datos([['Plazo',cifra(T)+' años'],['Con consumo constante y sin reciclar',cifra(m.R)+' años'],['Demanda ese último año',cifra(Math.exp(m.r*T))+' veces la de hoy']])
    })
  }
})
