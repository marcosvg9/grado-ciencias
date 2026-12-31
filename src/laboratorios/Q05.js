// Laboratorios de estequiometría. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q05.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Ajustar ecuaciones ----------
const ajuste={
  // Cada sustancia: rótulo, átomos por fórmula y carga. Los n primeros son reactivos.
  ecuaciones:[
    {n:2,s:[['CH₄',{C:1,H:4}],['O₂',{O:2}],['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]],sol:[1,2,1,2]},
    {n:2,s:[['N₂',{N:2}],['H₂',{H:2}],['NH₃',{N:1,H:3}]],sol:[1,3,2]},
    {n:2,s:[['Al',{Al:1}],['O₂',{O:2}],['Al₂O₃',{Al:2,O:3}]],sol:[4,3,2]},
    {n:2,s:[['Fe₂O₃',{Fe:2,O:3}],['CO',{C:1,O:1}],['Fe',{Fe:1}],['CO₂',{C:1,O:2}]],sol:[1,3,2,3]},
    {n:2,s:[['Al',{Al:1}],['H⁺',{H:1},1],['Al³⁺',{Al:1},3],['H₂',{H:2}]],sol:[2,6,2,3]},
    {n:2,s:[['C₃H₈',{C:3,H:8}],['O₂',{O:2}],['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]],sol:[1,5,3,4]}
  ],
  // Átomos de cada elemento (y carga) a cada lado con los coeficientes dados.
  balance(e,c){
    const t={}
    e.s.forEach(([,at,z=0],i)=>{const lado=i<e.n?0:1;for(const [k,a] of Object.entries({...at,...(e.s.some(x=>x[2])?{carga:z}:{})}))(t[k]??=[0,0])[lado]+=a*c[i]})
    return t
  },
  ajustada(e,c){return c.every(x=>x>0)&&Object.values(this.balance(e,c)).every(([a,b])=>a===b)},
  minima(c){const mcd=(a,b)=>b?mcd(b,a%b):a;return c.reduce(mcd)===1}
}
laboratorio('ajustar',{
  titulo:'Ajusta la ecuación',
  texto:'Mueve los coeficientes hasta que haya los mismos átomos a los dos lados. Las fórmulas no se pueden cambiar. Si la ecuación tiene solo tres sustancias, el cuarto control no hace nada.',
  fichas:['Q05.03'],
  probar:['En la primera, duplica todos los coeficientes correctos. ¿Sigue ajustada?','En la quinta, iguala los átomos sin mirar la carga. ¿Basta?','En la segunda, ¿se conserva el número de moléculas?'],
  modelo:ajuste,
  montar(host){
    simple(host,{q:['Ecuación',1,6,1,1,''],a:['Coeficiente 1',1,8,1,1,''],b:['Coeficiente 2',1,8,1,1,''],c:['Coeficiente 3',1,8,1,1,''],d:['Coeficiente 4',1,8,1,1,'']},v=>{
      const e=ajuste.ecuaciones[v.q-1],c=[v.a,v.b,v.c,v.d].slice(0,e.s.length),b=ajuste.balance(e,c),ok=ajuste.ajustada(e,c)
      const lado=(i,j)=>e.s.slice(i,j).map(([f],k)=>(c[i+k]>1?c[i+k]+' ':'')+f).join(' + ')
      return `<p style="font-size:1.35em;text-align:center">${lado(0,e.n)} → ${lado(e.n)}</p>`+
        datos([...Object.entries(b).map(([k,[x,y]])=>[k==='carga'?'Carga':'Átomos de '+k,`${x} y ${y} ${x===y?'✓':'✗'}`]),['Resultado',ok?(ajuste.minima(c)?'ajustada':'ajustada, pero se puede simplificar'):'sin ajustar']])
    })
  }
})

// ---------- Reactivo limitante ----------
const limitante={
  // N₂ + 3 H₂ → 2 NH₃. Avance máximo y cantidades finales, en moles. con: tanto por uno del limitante que reacciona.
  calcular({n,h,con}){const max=Math.min(n,h/3),x=max*con;return {quien:Math.abs(n-h/3)<1e-9?'ninguno, van justos':n<h/3?'N₂':'H₂',x,n2:n-x,h2:h-3*x,nh3:2*x}}
}
laboratorio('limitante',{
  titulo:'¿Quién se acaba antes?',
  texto:'Mezcla de nitrógeno e hidrógeno para fabricar amoniaco: N₂ + 3 H₂ → 2 NH₃. La gráfica muestra las cantidades mientras avanza la reacción.',
  fichas:['Q05.05','Q05.06'],
  probar:['Con 2 mol de N₂, ¿cuánto H₂ hace falta para que no sobre nada?','Pon más moles de H₂ que de N₂ y consigue que limite el H₂.','Baja la conversión al 20 %, como en una planta real. ¿Qué fracción de lo que sale es amoniaco?'],
  modelo:limitante,
  montar(host){
    simple(host,{n:['N₂ inicial',.5,5,.1,2,'mol'],h:['H₂ inicial',.5,12,.1,4.5,'mol'],c:['Conversión del limitante',5,100,5,100,'%']},v=>{
      const s=limitante.calcular({n:v.n,h:v.h,con:v.c/100}),max=Math.min(v.n,v.h/3),Y=Math.max(v.n,v.h,2*max)*1.08
      return grafica({x:[0,max*1.05],y:[0,Y],ejeX:'avance de la reacción (mol)',ejeY:'cantidad (mol)',titulo:'Cantidades según el avance',series:[{puntos:[[0,v.n],[max,v.n-max]],nombre:'N₂'},{puntos:[[0,v.h],[max,v.h-3*max]],nombre:'H₂'},{puntos:[[0,0],[max,2*max]],nombre:'NH₃'}],marcas:[{x:s.x,y:s.n2,color:'var(--c1)'},{x:s.x,y:s.h2,color:'var(--c2)'},{x:s.x,y:s.nh3,color:'var(--c3)'}]})+
        datos([['Limita',s.quien],['NH₃ formado',cifra(s.nh3)+' mol · '+cifra(s.nh3*17.031)+' g'],['Queda N₂',cifra(s.n2)+' mol'],['Queda H₂',cifra(s.h2)+' mol'],['NH₃ en la mezcla final',cifra(100*s.nh3/(s.n2+s.h2+s.nh3))+' %']])
    })
  }
})

// ---------- Rendimiento de una ruta ----------
const ruta={
  lineal:(r,n)=>r**n,
  // Dos ramas de longitud casi igual y un paso de unión. El peor camino manda.
  convergente:(r,n)=>r**(Math.ceil((n-1)/2)+1),
  // Kilos de residuo por kilo de producto: cada paso pierde lo que no rinde y tira disolvente. s: kilos de disolvente sin reciclar por kilo de lo que entra.
  residuo(r,n,s){let entra=1,E=0;for(let k=0;k<n;k++){entra/=r;E+=entra*(1-r)+entra*s}return E}
}
laboratorio('ruta',{
  titulo:'Lo que cuesta un paso más',
  texto:'Modelo de una síntesis en la que todos los pasos rinden lo mismo. Compara hacerlos en fila con preparar dos mitades y unirlas. El residuo supone que la masa no cambia de un paso a otro salvo por el rendimiento.',
  fichas:['Q05.06','Q05.10'],
  probar:['¿Qué rendimiento por paso hace falta para que 10 pasos en fila den la mitad?','Compara subir el rendimiento del 80 al 90 % con quitar dos pasos.','Con todo lo demás igual, reduce el disolvente sin reciclar. ¿Cuánto baja el factor E?'],
  modelo:ruta,
  montar(host){
    simple(host,{r:['Rendimiento de cada paso',40,99,1,85,'%'],n:['Número de pasos',1,20,1,8,''],s:['Disolvente sin reciclar',0,20,1,5,'kg por kg']},v=>{
      const r=v.r/100,k=Array.from({length:21},(_,i)=>i)
      return grafica({x:[0,20],y:[0,100],ejeX:'pasos',ejeY:'rendimiento global (%)',titulo:'Rendimiento global según el número de pasos',series:[{puntos:k.map(i=>[i,100*ruta.lineal(r,i)]),nombre:'en fila'},{puntos:k.slice(1).map(i=>[i,100*ruta.convergente(r,i)]),nombre:'convergente',raya:true}],marcas:[{x:v.n,y:100*ruta.lineal(r,v.n),color:'var(--c1)'},{x:v.n,y:100*ruta.convergente(r,v.n),color:'var(--c2)'}]})+
        datos([['En fila',cifra(100*ruta.lineal(r,v.n))+' %'],['Convergente',cifra(100*ruta.convergente(r,v.n))+' %'],['Para 1 kg hay que empezar con',cifra(1/ruta.lineal(r,v.n))+' kg'],['Factor E, en fila',cifra(ruta.residuo(r,v.n,v.s))]])
    })
  }
})
