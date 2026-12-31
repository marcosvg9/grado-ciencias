// Contrasta los modelos de los laboratorios de medida con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // El ejercicio 4 de F01.05, y la fórmula de propagación frente a derivadas numéricas.
  const {medir}=labs.propagacion.modelo,p={L:1,uL:.002,T:2.006,uT:.005},g=(L,T)=>medir({...p,L,T}).g,h=1e-6
  cerca(medir(p).u,.0527,1e-4,'incertidumbre de g')
  cerca(medir(p).u,Math.hypot((g(1+h,2.006)-g(1-h,2.006))/(2*h)*.002,(g(1,2.006+h)-g(1,2.006-h))/(2*h)*.005),1e-7,'derivadas parciales')
  assert.equal(medir({...p,uL:0}).parteL,0)
  // Estadística: los ocho datos del ejercicio 3 de F01.06 y un experimento grande.
  const m=labs.medidas.modelo
  cerca(m.resumir([2,4,4,4,5,5,7,9]).s,Math.sqrt(32/7),1e-12,'desviación típica')
  const x=m.generar({n:200000,media:2,sigma:.1,semilla:3}),r=m.resumir(x)
  cerca(r.media,2,.001,'media');cerca(r.s,.1,.001,'dispersión');cerca(x.filter(v=>Math.abs(v-2)<.1).length/2e5,.6827,.004,'68 %')
  assert.deepEqual(m.generar({n:5,media:2,sigma:.1,semilla:7}),m.generar({n:5,media:2,sigma:.1,semilla:7}))
  // El medio de muchas repeticiones: la dispersión de la media de 25 datos es σ/5.
  const medias=Array.from({length:4000},(_,i)=>m.resumir(m.generar({n:25,media:0,sigma:1,semilla:i+1})).media)
  cerca(m.resumir(medias).s,.2,.01,'raíz de n')
  // Mínimos cuadrados: los valores del ejemplo, y ninguna recta vecina mejora la suma.
  const a=labs.ajuste.modelo,f=a.ajustar(a.datos),S=a.suma(a.datos,f.m,f.n)
  cerca(f.m,1.97,1e-9,'pendiente');cerca(f.n,.09,1e-9,'ordenada');cerca(S,.091,1e-9,'suma de cuadrados');cerca(f.um,.0551,1e-4,'u(m)')
  for(const [dm,dn] of [[.01,0],[-.01,0],[0,.01],[0,-.01],[.01,-.03]])assert(a.suma(a.datos,f.m+dm,f.n+dn)>S)
  // Vectores: dos de 5 a 120° suman 5, y los productos dan el ángulo que forman.
  const v=labs.vectores.modelo.sumar({a:5,A:0,b:5,B:120})
  cerca(v.modulo,5,1e-9,'suma a 120°');cerca(v.angulo,60,1e-9,'ángulo');cerca(v.escalar,-12.5,1e-9,'escalar');cerca(v.vectorial,25*Math.sqrt(3)/2,1e-9,'vectorial')
}
