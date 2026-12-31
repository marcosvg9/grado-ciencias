// Contrasta los modelos de los laboratorios de química física con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const g=labs['gibbs-reaccion'].modelo
  cerca(g.cambio(179.2,160.2),1119,1,'caliza');cerca(g.g(6.01,22,273.18),0,.001,'hielo');assert(g.cambio(-50,80)===null)
  cerca(g.K(-5.708,298.15),10,.01,'K de diez')
  // En serie sin vuelta: solución analítica de Bateman. Con vuelta: se conserva la suma.
  const s=labs['en-serie'].modelo,c=s.curvas({k1:.3,km:0,k2:.1},30),m=s.maximo(c)
  cerca(m[0],Math.log(3)/.2,.05,'tiempo del máximo')
  for(const p of [c[100],c[400]])cerca(p[2],.3/(.1-.3)*(Math.exp(-.3*p[0])-Math.exp(-.1*p[0])),1e-6,'Bateman')
  const d=s.curvas({k1:.3,km:5,k2:5},100).at(-1);cerca(d[1]+d[2]+d[3],1,1e-9,'suma');cerca(d[1]+d[2],0,1e-4,'final')
  cerca(s.efectiva({k1:.3,km:5,k2:5}),.15,1e-12,'estacionario')
  const a=labs.arrhenius.modelo
  cerca(a.cociente(52.95,298.15,308.15),2,.001,'doble en diez grados');cerca(a.cociente(75.2,278.15,301.15),12,.05,'leche');cerca(a.fraccion(50,298)/a.fraccion(75,298),24100,100,'catalizador')
  // Superficie: el óptimo analítico es de verdad el máximo.
  const u=labs.superficie.modelo,o=u.optima(10,2,1);cerca(o,.3,1e-12,'óptimo')
  for(const p of [.9*o,1.1*o])assert(u.velocidad(10,p,2,1)<u.velocidad(10,o,2,1))
}
