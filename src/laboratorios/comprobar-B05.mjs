// Contrasta los modelos de los laboratorios de evolución con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Selección: ejercicio 4 de B05.02, letal recesivo (q0/(1+t q0)) y equilibrio con ventaja del heterocigoto.
  const s=labs.seleccion.modelo
  cerca(1-s.paso(.5,[1,1,.8]),.45/.95,1e-12,'una generación');cerca(1-s.serie(.98,[1,1,0],50).at(-1),.01,1e-9,'letal recesivo')
  cerca(1-s.serie(.5,[.85,1,0],400).at(-1),.15/1.15,1e-6,'anemia falciforme')
  // Deriva: la media no cambia y la heterocigosidad cae como dice la fórmula.
  const d=labs.deriva.modelo;let m=0,h=0;const n=1500;for(let i=0;i<n;i++){const p=d.linea(10,.5,10,i+1).at(-1);m+=p/n;h+=2*p*(1-p)/n}
  cerca(m,.5,.02,'media');cerca(h,.5*d.variedad(10,10),.015,'heterocigosidad')
  // Reloj: ida y vuelta, y simulación con una secuencia larga.
  const k=labs.saturacion.modelo
  cerca(k.corregida(k.observada(.6)),.6,1e-12,'ida y vuelta');cerca(k.corregida(.3),.383,.001,'ejercicio 4 de B05.07');cerca(k.simula(1,200000,3),k.observada(1),.005,'simulación')
  // Halcones: en el equilibrio las dos estrategias ganan lo mismo y la serie llega a él.
  const j=labs.halcones.modelo,{h:x,g:y}=j.pago(.25,2,8)
  cerca(x,y,1e-12,'pagos iguales');cerca(j.serie(.05,2,8,500).at(-1),.25,1e-4,'llega al equilibrio');assert(j.equilibrio(5,3)===1)
}
