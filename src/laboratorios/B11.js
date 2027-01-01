// Laboratorios de fisiología. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B11.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Bomba cardiaca ----------
const gasto={
  // Gasto cardiaco en L/min a partir del volumen de latido en mL y la frecuencia.
  caudal:(vs,fc)=>vs*fc/1000,
  fraccion:(vs,vfin)=>vs/vfin,
  // Curva de Frank-Starling: el volumen expulsado satura con el llenado.
  starling:(vfin,vmax,k)=>vmax*vfin/(vfin+k),
  // Presión arterial media a partir de sistólica y diastólica.
  media:(ps,pd)=>pd+(ps-pd)/3,
  // Resistencia periférica en mmHg por litro y minuto.
  resistencia:(pam,pvc,q)=>(pam-pvc)/q
}
laboratorio('gasto',{
  titulo:'La bomba y su curva',
  texto:'Cambia el llenado del ventrículo y mira cuánto expulsa, cuánto bombea por minuto y qué fracción de eyección sale. La curva de Frank-Starling hace que el corazón se ajuste solo: cuanta más sangre le llega, con más fuerza se contrae. Compara un corazón sano con uno insuficiente, que trabaja en una curva más baja.',
  fichas:['B11.04','B11.01'],
  probar:['¿Qué fracción de eyección sale con 120 mL de llenado en el corazón sano?','Sube la frecuencia a 180 sin tocar el llenado. ¿Cuánto gasto se consigue?','¿Cuánto llenado necesita el corazón insuficiente para igualar al sano con 110 mL?'],
  modelo:gasto,
  montar(host){
    simple(host,{vfin:['Volumen al final del llenado',60,200,5,120,'mL'],fc:['Frecuencia cardiaca',40,190,5,70,'/min'],vmax:['Capacidad máxima de expulsión',50,140,5,100,'mL'],k:['Llenado que da la mitad',30,120,5,60,'mL'],ps:['Presión sistólica',90,180,5,120,'mmHg'],pd:['Presión diastólica',50,110,5,80,'mmHg']},v=>{
      const vs=gasto.starling(v.vfin,v.vmax,v.k), q=gasto.caudal(vs,v.fc), pam=gasto.media(v.ps,v.pd)
      return grafica({x:[0,200],y:[0,140],ejeX:'volumen al final del llenado (mL)',ejeY:'volumen expulsado (mL)',titulo:'Curva de Frank-Starling',
        series:[{f:x=>gasto.starling(x,v.vmax,v.k),nombre:'ajuste actual'},
                {f:x=>gasto.starling(x,v.vmax*0.55,v.k*1.2),nombre:'corazón insuficiente',raya:true}],
        marcas:[{x:v.vfin,y:vs,texto:'aquí'}]})
      +datos([['Volumen de latido',cifra(vs)+' mL'],['Gasto cardiaco',cifra(q)+' L/min'],
              ['Fracción de eyección',cifra(100*gasto.fraccion(vs,v.vfin))+' %'],
              ['Presión arterial media',cifra(pam)+' mmHg'],
              ['Resistencia periférica',cifra(gasto.resistencia(pam,3,q))+' mmHg por L y min']])
    })
  }
})

// ---------- Hemoglobina ----------
const hemoglobina={
  // Curva sigmoidea de Hill: saturación en tanto por uno.
  satura:(p,p50,n)=>p**n/(p**n+p50**n),
  // Contenido de oxígeno en mL por decilitro, con la parte disuelta.
  contenido:(p,hb,p50,n)=>1.34*hb*hemoglobina.satura(p,p50,n)+0.003*p,
  // Oxígeno entregado entre el pulmón y el tejido.
  entrega:(ppulmon,ptejido,hb,p50,n)=>hemoglobina.contenido(ppulmon,hb,p50,n)-hemoglobina.contenido(ptejido,hb,p50,n),
  // Ecuación de Fick: consumo en mL/min con el gasto en L/min.
  fick:(q,ca,cv)=>q*(ca-cv)*10
}
laboratorio('hemoglobina',{
  titulo:'Cargar y descargar oxígeno',
  texto:'La curva de la hemoglobina tiene forma de ese, y ahí está el truco: en el pulmón satura casi del todo y en el tejido suelta mucho con un cambio pequeño de presión. Desplaza la curva a la derecha, como hace un músculo que trabaja con calor y acidez, y mira cuánto oxígeno extra entrega.',
  fichas:['B11.05','B11.04'],
  probar:['¿Cuánto oxígeno entrega por decilitro entre 100 y 40 mmHg?','Sube P50 a 36 mmHg, como en un músculo caliente y ácido. ¿Cuánto más entrega?','Baja la hemoglobina a 8 g/dL. ¿Cuánto gasto cardiaco haría falta para el mismo consumo?'],
  modelo:hemoglobina,
  montar(host){
    simple(host,{hb:['Hemoglobina',6,18,.5,15,'g/dL'],p50:['P50 de la curva',18,40,1,26,'mmHg'],n:['Cooperatividad',1,3.5,.1,2.8,''],ppul:['Presión en el pulmón',50,110,5,100,'mmHg'],ptej:['Presión en el tejido',10,60,2,40,'mmHg'],q:['Gasto cardiaco',3,30,1,5,'L/min']},v=>{
      const ca=hemoglobina.contenido(v.ppul,v.hb,v.p50,v.n), cv=hemoglobina.contenido(v.ptej,v.hb,v.p50,v.n)
      return grafica({x:[0,110],y:[0,100],ejeX:'presión parcial de oxígeno (mmHg)',ejeY:'saturación (%)',titulo:'Curva de disociación',
        series:[{f:p=>100*hemoglobina.satura(p,v.p50,v.n),nombre:'curva actual'},
                {f:p=>100*hemoglobina.satura(p,26,2.8),nombre:'curva normal',raya:true}],
        marcas:[{x:v.ppul,y:100*hemoglobina.satura(v.ppul,v.p50,v.n),texto:'pulmón'},{x:v.ptej,y:100*hemoglobina.satura(v.ptej,v.p50,v.n),texto:'tejido'}]})
      +datos([['Saturación en el pulmón',cifra(100*hemoglobina.satura(v.ppul,v.p50,v.n))+' %'],
              ['Saturación en el tejido',cifra(100*hemoglobina.satura(v.ptej,v.p50,v.n))+' %'],
              ['Contenido arterial',cifra(ca)+' mL/dL'],['Contenido venoso',cifra(cv)+' mL/dL'],
              ['Entregado',cifra(ca-cv)+' mL/dL'],
              ['Consumo de oxígeno',cifra(hemoglobina.fick(v.q,ca,cv))+' mL/min']])
    })
  }
})

// ---------- Riñón ----------
const nefrona={
  // Aclaramiento en mL/min: volumen de plasma depurado.
  aclaramiento:(u,vol,p)=>u*vol/p,
  // Carga filtrada y excretada por minuto, en mg.
  filtrada:(fg,p)=>fg*p,
  excretada:(u,vol)=>u*vol,
  // Positivo si el túbulo reabsorbe, negativo si secreta.
  balance:(fg,p,u,vol)=>nefrona.filtrada(fg,p)-nefrona.excretada(u,vol)
}
laboratorio('nefrona',{
  titulo:'¿Se reabsorbe o se secreta?',
  texto:'El riñón filtra sin elegir y después recupera lo que interesa. Compara el aclaramiento de una sustancia con el filtrado glomerular: si es menor, el túbulo la reabsorbe; si es mayor, la añade desde la sangre. Prueba con los valores de la inulina, de la glucosa y de un fármaco que se secreta.',
  fichas:['B11.06','B11.01'],
  probar:['Con 1,2 mg/mL en plasma y 60 en orina a 1,5 mL/min, ¿qué hace el túbulo?','Sube la concentración en orina hasta que el aclaramiento pase de 125. ¿Qué significa?','¿Cuántos mg por minuto se reabsorben con los valores de partida?'],
  modelo:nefrona,
  montar(host){
    simple(host,{fg:['Filtrado glomerular',20,160,5,125,'mL/min'],p:['Concentración en plasma',0.1,5,.1,1.2,'mg/mL'],u:['Concentración en orina',1,300,1,60,'mg/mL'],vol:['Caudal de orina',0.3,6,.1,1.5,'mL/min']},v=>{
      const C=nefrona.aclaramiento(v.u,v.vol,v.p), F=nefrona.filtrada(v.fg,v.p), E=nefrona.excretada(v.u,v.vol)
      return grafica({x:[0,300],y:[0,300],ejeX:'concentración en orina (mg/mL)',ejeY:'aclaramiento (mL/min)',titulo:'Aclaramiento frente al filtrado',
        series:[{f:u=>Math.min(nefrona.aclaramiento(u,v.vol,v.p),300),nombre:'aclaramiento'},
                {f:()=>v.fg,nombre:'filtrado glomerular',raya:true}],
        marcas:[{x:v.u,y:Math.min(C,300),texto:'aquí'}]})
      +datos([['Aclaramiento',cifra(C)+' mL/min'],['Carga filtrada',cifra(F)+' mg/min'],
              ['Excretado',cifra(E)+' mg/min'],
              ['Reabsorbido',cifra(nefrona.balance(v.fg,v.p,v.u,v.vol))+' mg/min'],
              ['Qué hace el túbulo',C<v.fg?'reabsorbe':C>v.fg?'secreta':'ni una cosa ni otra']])
    })
  }
})

// ---------- Ascenso del agua ----------
const savia={
  // Presión que hay que vencer para sostener una columna de agua, en MPa.
  columna:h=>1000*9.81*h/1e6,
  // Tensión total en la copa, sumando el rozamiento como fracción del peso.
  tension:(h,roz)=>savia.columna(h)*(1+roz),
  // Potencial hídrico: solutos más presión.
  potencial:(s,p)=>s+p,
  // Altura máxima antes de llegar al límite de tensión segura.
  altura:(limite,roz)=>limite*1e6/(1000*9.81*(1+roz))
}
laboratorio('savia',{
  titulo:'Cien metros hacia arriba sin bomba',
  texto:'El agua sube tirada desde las hojas, no empujada desde la raíz, y va estirada: su presión es negativa. Cambia la altura del árbol y el rozamiento del recorrido y mira qué tensión hace falta en la copa. Pasado un límite aparecen burbujas que cortan la columna, y eso es lo que parece fijar la altura máxima de un árbol.',
  fichas:['B11.10','B11.01'],
  probar:['¿Qué tensión hace falta en la copa de una secuoya de 110 m?','¿Qué altura máxima sale con un límite de 2,5 MPa?','Sube el rozamiento al doble. ¿Cuánto baja la altura máxima?'],
  modelo:savia,
  montar(host){
    simple(host,{h:['Altura del árbol',5,130,5,60,'m'],roz:['Rozamiento, como fracción del peso',0.2,2.5,.1,1.2,''],limite:['Tensión máxima segura',1,4,.1,2.5,'MPa'],sol:['Potencial por solutos en la hoja',-2.5,-0.2,.1,-1,'MPa']},v=>{
      const t=savia.tension(v.h,v.roz), hmax=savia.altura(v.limite,v.roz)
      return grafica({x:[0,130],y:[-4,0],ejeX:'altura (m)',ejeY:'presión en el xilema (MPa)',titulo:'La tensión crece con la altura',
        series:[{f:h=>-savia.tension(h,v.roz),nombre:'con rozamiento'},
                {f:h=>-savia.columna(h),nombre:'solo el peso',raya:true},
                {f:()=>-v.limite,nombre:'límite seguro',raya:true}],
        marcas:[{x:v.h,y:-t,texto:'copa'}]})
      +datos([['Peso de la columna',cifra(savia.columna(v.h))+' MPa'],['Tensión en la copa',cifra(t)+' MPa'],
              ['Altura máxima',cifra(hmax)+' m'],
              ['Potencial en la hoja',cifra(savia.potencial(v.sol,-t))+' MPa'],
              ['Margen hasta el límite',cifra(v.limite-t)+' MPa']])
    })
  }
})

// ---------- Calor y sudor ----------
const sudor={
  // Energía liberada: 21 kJ por litro de oxígeno consumido.
  energia:vo2=>vo2*21,
  // Calor producido, descontando el trabajo mecánico.
  calor:(vo2,rend)=>sudor.energia(vo2)*(1-rend),
  // Sudor necesario por hora, si todo se evapora: 2430 kJ por litro.
  necesario:(vo2,rend)=>sudor.calor(vo2,rend)*60/2430,
  // Déficit acumulado en horas, con un máximo de absorción intestinal.
  deficit:(vo2,rend,absorbe,horas)=>Math.max(0,(sudor.necesario(vo2,rend)-absorbe)*horas)
}
laboratorio('sudor',{
  titulo:'Correr es fabricar calor',
  texto:'Tres cuartas partes de la energía del músculo acaban en calor, y en ambiente cálido la única salida es evaporar sudor. Ajusta el consumo de oxígeno y el rendimiento y mira cuántos vatios produces, cuánto tienes que sudar y cuánto déficit de líquido acumulas, porque el intestino no absorbe más de un litro por hora.',
  fichas:['B11.12','B11.03'],
  probar:['¿Cuántos vatios produce alguien con 3,5 L/min de consumo?','¿Cuánto sudor por hora hace falta para disiparlos?','Con 3 horas de carrera, ¿cuánto déficit se acumula?'],
  modelo:sudor,
  montar(host){
    simple(host,{vo2:['Consumo de oxígeno',0.5,5.5,.1,3.2,'L/min'],rend:['Rendimiento mecánico',.1,.3,.01,.23,''],absorbe:['Absorción intestinal',0.4,1.6,.1,1.1,'L/h'],horas:['Duración',0.5,5,.5,2,'h'],masa:['Masa corporal',45,110,1,70,'kg']},v=>{
      const q=sudor.calor(v.vo2,v.rend)*1000/60, s=sudor.necesario(v.vo2,v.rend), d=sudor.deficit(v.vo2,v.rend,v.absorbe,v.horas)
      return grafica({x:[0,5],y:[0,5],ejeX:'horas de esfuerzo',ejeY:'litros de déficit',titulo:'El déficit de líquido se acumula',
        series:[{f:h=>sudor.deficit(v.vo2,v.rend,v.absorbe,h),nombre:'ajuste actual'},
                {f:h=>sudor.deficit(v.vo2,v.rend,1.6,h),nombre:'con absorción máxima',raya:true}],
        marcas:[{x:v.horas,y:d,texto:'final'}]})
      +datos([['Energía liberada',cifra(sudor.energia(v.vo2))+' kJ/min'],['Calor producido',cifra(q)+' W'],
              ['Sudor necesario',cifra(s)+' L/h'],['Déficit acumulado',cifra(d)+' L'],
              ['Pérdida de peso',cifra(100*d/v.masa)+' %']])
    })
  }
})
