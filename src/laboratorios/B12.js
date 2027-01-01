// Laboratorios de neurociencia. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B12.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- El axón como cable ----------
const axon={
  // Potencial de equilibrio de Nernst en mV a 37 °C, con z la carga del ion.
  nernst:(fuera,dentro,z)=>61.5/z*Math.log10(fuera/dentro),
  // Ecuación de Goldman: potencial de membrana con tres iones y sus permeabilidades relativas.
  goldman:(ko,ki,nao,nai,cli,clo,pk,pna,pcl)=>61.5*Math.log10((pk*ko+pna*nao+pcl*cli)/(pk*ki+pna*nai+pcl*clo)),
  // Constante de longitud en cm: cuánto se propaga pasivamente un voltaje por el cable.
  lambda:(dcm,rm,ri)=>Math.sqrt(dcm*rm/(4*ri)),
  // Caída pasiva del voltaje con la distancia.
  cae:(v0,x,lam)=>v0*Math.exp(-x/lam),
  // Velocidad de conducción en m/s: con mielina crece con el diámetro, sin ella con su raíz.
  velocidad:(dum,mielina)=>mielina?6*dum:1.7*Math.sqrt(dum),
  // Retraso en ms de recorrer una distancia en metros.
  retraso:(metros,v)=>1000*metros/v
}
laboratorio('axon',{
  titulo:'El axón como cable con fugas',
  texto:'Un axón es un cable malo: el interior conduce poco y la membrana pierde corriente. Mueve las concentraciones de potasio y sodio y mira dónde cae el potencial de reposo, y cambia el diámetro y la mielina para ver cuánto tarda una señal en llegar de la médula al pie.',
  fichas:['B12.02','B12.03'],
  probar:['¿Qué potencial de equilibrio tiene el potasio con 5 mM fuera y 140 dentro?','Sube el potasio de fuera a 10 mM. ¿Cuánto se despolariza el reposo?','¿Cuánto tarda la señal en recorrer un metro por una fibra de 20 μm con mielina y sin ella?'],
  modelo:axon,
  montar(host){
    simple(host,{ko:['Potasio fuera',2,20,0.5,5,'mM'],ki:['Potasio dentro',100,160,5,140,'mM'],nao:['Sodio fuera',100,160,5,145,'mM'],nai:['Sodio dentro',5,30,1,15,'mM'],dum:['Diámetro del axón',0.5,25,0.5,10,'μm'],mielina:['Mielina (1 sí, 0 no)',0,1,1,1,''],dist:['Distancia que recorrer',0.1,2,0.1,1,'m']},v=>{
      const ek=axon.nernst(v.ko,v.ki,1), ena=axon.nernst(v.nao,v.nai,1)
      const vm=axon.goldman(v.ko,v.ki,v.nao,v.nai,10,110,1,0.04,0.45)
      const vel=axon.velocidad(v.dum,v.mielina)
      const lam=axon.lambda(v.dum*1e-4,2000,100)
      return grafica({x:[0,0.6],y:[0,1],ejeX:'distancia por el cable (cm)',ejeY:'fracción del voltaje',titulo:'Cuánto se propaga pasivamente',
        series:[{f:x=>axon.cae(1,x,lam),nombre:'este axón'},
                {f:x=>axon.cae(1,x,axon.lambda(1e-4,2000,100)),nombre:'axón de 1 μm',raya:true}],
        marcas:[{x:lam,y:0.368,texto:'una constante'}]})
      +datos([['Equilibrio del potasio',cifra(ek)+' mV'],['Equilibrio del sodio',cifra(ena)+' mV'],
              ['Potencial de reposo',cifra(vm)+' mV'],
              ['Constante de longitud',cifra(lam*10)+' mm'],
              ['Velocidad de conducción',cifra(vel)+' m/s'],
              ['Retraso en esa distancia',cifra(axon.retraso(v.dist,vel))+' ms']])
    })
  }
})

// ---------- Sumar sinapsis ----------
const sinapsis={
  // Suma temporal de n potenciales iguales separados un intervalo, con decaimiento exponencial.
  suma:(n,amp,intervalo,tau)=>{const q=Math.exp(-intervalo/tau); return q===1?n*amp:amp*(1-q**n)/(1-q)},
  // Suma espacial: varias fibras que llegan a la vez multiplican la despolarización.
  espacial:(fibras,porfibra)=>fibras*porfibra,
  // Potencial del cono axónico: reposo más lo excitador menos lo inhibidor.
  potencial:(reposo,exc,inh)=>reposo+exc-inh,
  // ¿Llega al umbral?
  dispara:(v,umbral)=>v>=umbral,
  // Frecuencia de disparo aproximada: cuánto pasa del umbral, saturada.
  frecuencia:(v,umbral,maxima,k)=>v<=umbral?0:maxima*(v-umbral)/((v-umbral)+k)
}
laboratorio('sinapsis',{
  titulo:'Sumar hasta el umbral',
  texto:'Una sinapsis sola casi nunca dispara nada: hace falta sumar muchas, juntas en el espacio o seguidas en el tiempo. Cambia cuántas fibras llegan a la vez, a qué ritmo disparan y cuánta inhibición hay, y busca el punto exacto en el que la neurona pasa de callada a disparar.',
  fichas:['B12.04','B12.03'],
  probar:['Con 1,2 mV por sinapsis, ¿cuántas fibras hacen falta para llegar al umbral de -55 mV?','Sube el intervalo a 30 ms sin tocar nada más. ¿Cuántas fibras hacen falta ahora?','¿Cuánta inhibición calla una neurona que estaba disparando?'],
  modelo:sinapsis,
  montar(host){
    simple(host,{fibras:['Fibras que llegan a la vez',1,40,1,5,''],n:['Impulsos seguidos por fibra',1,10,1,3,''],amp:['Amplitud de cada sinapsis',0.2,3,0.1,1.2,'mV'],intervalo:['Intervalo entre impulsos',1,60,1,3,'ms'],tau:['Constante de la membrana',2,40,1,10,'ms'],inh:['Inhibición total',0,20,0.5,0,'mV'],umbral:['Umbral',-60,-40,1,-55,'mV']},v=>{
      const porfibra=sinapsis.suma(v.n,v.amp,v.intervalo,v.tau)
      const exc=sinapsis.espacial(v.fibras,porfibra)
      const vm=sinapsis.potencial(-70,exc,v.inh)
      return grafica({x:[1,40],y:[-75,-40],ejeX:'fibras que llegan a la vez',ejeY:'potencial del cono axónico (mV)',titulo:'De callada a disparar',
        series:[{f:x=>sinapsis.potencial(-70,sinapsis.espacial(x,porfibra),v.inh),nombre:'con este ritmo'},
                {f:()=>v.umbral,nombre:'umbral',raya:true}],
        marcas:[{x:v.fibras,y:vm,texto:'aquí'}]})
      +datos([['Despolarización por fibra',cifra(porfibra)+' mV'],['Despolarización sumada',cifra(exc)+' mV'],
              ['Potencial alcanzado',cifra(vm)+' mV'],
              ['¿Dispara?',sinapsis.dispara(vm,v.umbral)?'sí':'no'],
              ['Frecuencia estimada',cifra(sinapsis.frecuencia(vm,v.umbral,100,8))+' Hz']])
    })
  }
})

// ---------- Receptores sensoriales ----------
const receptor={
  // Ley de Weber: el cambio mínimo detectable es una fracción constante del estímulo.
  weber:(i,k)=>i*k,
  // Ley de Fechner: la sensación crece con el logaritmo del estímulo.
  fechner:(i,i0,k)=>k*Math.log(i/i0),
  // Ley de potencias de Stevens, que ajusta mejor los datos reales.
  stevens:(i,c,a)=>c*i**a,
  // Nivel en decibelios respecto a una referencia.
  decibelio:(i,i0)=>10*Math.log10(i/i0),
  // Adaptación: la respuesta cae exponencialmente con un estímulo constante.
  adapta:(r0,t,tau)=>r0*Math.exp(-t/tau)
}
laboratorio('receptor',{
  titulo:'Del estímulo a la sensación',
  texto:'Los sentidos no miden: comprimen. Duplicar la potencia de un sonido no duplica lo que oyes, y un estímulo constante deja de notarse en segundos. Compara la ley logarítmica de Fechner con la ley de potencias de Stevens y mira cuánto se parecen y dónde se separan.',
  fichas:['B12.06','B12.07'],
  probar:['¿Cuántos decibelios son un millón de veces la intensidad de referencia?','Con exponente 0,33, ¿cuánta intensidad hace falta para doblar la sensación de brillo?','¿Cuánto queda de la respuesta de un receptor tras tres constantes de adaptación?'],
  modelo:receptor,
  montar(host){
    simple(host,{i:['Intensidad del estímulo',1,1000,1,100,''],k:['Fracción de Weber',0.01,0.3,0.01,0.1,''],c:['Constante de Stevens',0.05,2,0.05,0.15,''],a:['Exponente de Stevens',0.2,3.5,0.05,0.67,''],tau:['Constante de adaptación',0.2,10,0.2,2,'s'],t:['Tiempo con el estímulo puesto',0,15,0.5,3,'s']},v=>{
      return grafica({x:[1,1000],y:[0,20],ejeX:'intensidad del estímulo',ejeY:'sensación (unidades arbitrarias)',titulo:'Fechner frente a Stevens',
        series:[{f:x=>receptor.fechner(x,1,2),nombre:'logaritmo de Fechner'},
                {f:x=>receptor.stevens(x,v.c,v.a),nombre:'potencia de Stevens',raya:true}],
        marcas:[{x:v.i,y:receptor.stevens(v.i,v.c,v.a),texto:'aquí'}]})
      +datos([['Cambio mínimo detectable',cifra(receptor.weber(v.i,v.k))+' unidades'],
              ['Sensación de Fechner',cifra(receptor.fechner(v.i,1,2))+' unidades'],
              ['Sensación de Stevens',cifra(receptor.stevens(v.i,v.c,v.a))+' unidades'],
              ['Nivel en decibelios',cifra(receptor.decibelio(v.i,0.01))+' dB'],
              ['Respuesta tras adaptarse',cifra(100*receptor.adapta(1,v.t,v.tau))+' % de la inicial']])
    })
  }
})

// ---------- Aprender y olvidar ----------
const memoria={
  // Curva de olvido: retención en tanto por uno, con S la fuerza del recuerdo en días.
  retencion:(t,s)=>Math.exp(-t/s),
  // Intervalo del repaso número n, con factor f.
  intervalo:(n,t1,f)=>t1*f**(n-1),
  // Cuántos repasos caben hasta una fecha.
  repasos:(tfinal,t1,f)=>Math.log(tfinal/t1)/Math.log(f),
  // Regla de Hebb: el peso crece si las dos neuronas coinciden y decae si no.
  hebb:(w,pre,post,tasa)=>Math.min(1,Math.max(0,w+tasa*(pre*post-0.1*w))),
  // Fuerza tras n repasos, si cada uno la multiplica.
  fuerza:(s0,n,g)=>s0*g**n
}
laboratorio('memoria',{
  titulo:'Olvidar y repasar',
  texto:'La retención cae deprisa y luego se aplana, y cada repaso estira la cola. Ajusta la fuerza del recuerdo y el factor de cada repaso, y compara estudiar todo seguido con repartirlo: la diferencia al cabo de unos meses es enorme.',
  fichas:['B12.09','B12.10'],
  probar:['Con S de 5 días, ¿qué queda a los 10 días sin repasar?','Con factor 2,2 y primer intervalo de un día, ¿cuántos repasos caben hasta el día 90?','Si cada repaso multiplica S por 3, ¿cuánto vale S tras cuatro repasos?'],
  modelo:memoria,
  montar(host){
    simple(host,{s:['Fuerza del recuerdo',1,40,1,5,'días'],g:['Lo que gana con cada repaso',1.2,4,0.1,2.5,''],n:['Repasos hechos',0,8,1,3,''],f:['Factor entre intervalos',1.2,3,0.1,2.2,''],t1:['Primer intervalo',0.5,7,0.5,1,'días'],tfinal:['Fecha del examen',10,365,5,90,'días']},v=>{
      const sf=memoria.fuerza(v.s,v.n,v.g)
      return grafica({x:[0,120],y:[0,1],ejeX:'días desde que lo estudiaste',ejeY:'retención',titulo:'La curva del olvido y lo que la estira',
        series:[{f:t=>memoria.retencion(t,sf),nombre:'con los repasos hechos'},
                {f:t=>memoria.retencion(t,v.s),nombre:'sin repasar',raya:true}],
        marcas:[{x:v.tfinal,y:memoria.retencion(v.tfinal,sf),texto:'el examen'}]})
      +datos([['Fuerza tras los repasos',cifra(sf)+' días'],
              ['Retención el día del examen',cifra(100*memoria.retencion(v.tfinal,sf))+' %'],
              ['Retención sin haber repasado',cifra(100*memoria.retencion(v.tfinal,v.s))+' %'],
              ['Siguiente intervalo',cifra(memoria.intervalo(v.n+1,v.t1,v.f))+' días'],
              ['Repasos que caben',cifra(memoria.repasos(v.tfinal,v.t1,v.f))+'']])
    })
  }
})
