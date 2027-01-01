// Contrasta los modelos de los laboratorios de materiales e ingeniería química con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const b=labs['color-punto-cuantico'].modelo
  cerca(b.E(2.5),2.227,.001,'ejemplo de la ficha');cerca(b.E(1e6),1.74,1e-5,'cristal grande');assert(b.E(2)>b.E(3),'más pequeño, más energía')
  const c=labs['purga-inerte'].modelo
  for(const [y,X,p] of [[.01,.25,.05],[.05,.6,.3],[.02,.1,1]]){
    const r=c.resuelve(100,y,X,p)
    // Moles: entra lo que sale por producto y purga, porque A → B no cambia el total. El inerte sale entero por la purga.
    cerca(r.B+r.purga,100,1e-9,'balance total');cerca(p*r.I,100*y,1e-9,'inerte')
    cerca(100*(1-y)+(1-p)*r.A*(1-X),r.A,1e-9,'nodo de mezcla')
  }
  cerca(c.resuelve(100,.01,.25,1).global,.25,1e-12,'sin recirculación')
  const r=labs['tubo-o-tanque'].modelo
  cerca(r.tanques(9,1),.1,1e-12,'un tanque');cerca(r.tanques(3*(Math.cbrt(10)-1),3),.1,1e-12,'tres tanques');cerca(r.tanques(2,1e7),r.tubo(2),1e-6,'límite del tubo')
  // Con k1 = 10 k2, los máximos conocidos: 0,774 en el tubo y 0,577 en el tanque.
  const tm=Math.log(10)/.9;cerca(r.intermedioTubo(tm,.1),10**(-.1/.9),1e-9,'máximo en el tubo');cerca(r.intermedioTanque(Math.sqrt(10),.1),1/(1+Math.sqrt(.1))**2,1e-9,'máximo en el tanque')
  cerca(r.intermedioTubo(2,1),r.intermedioTubo(2,1+1e-6),1e-5,'caso k1 = k2')
  const m=labs['escalones-mccabe'].modelo
  cerca(m.liquido(m.vapor(.3,2.5),2.5),.3,1e-12,'curva e inversa');cerca(m.fenske(2.4,.98,.02),8.891,.002,'Fenske')
  // Con reflujo enorme, las etapas contadas son las de Fenske redondeadas hacia arriba.
  cerca(m.escalera(2.5,1e7,.5,.95,.05).n,Math.ceil(m.fenske(2.5,.95,.05)),0,'reflujo total')
  assert(m.escalera(2.5,m.Rmin(2.5,.5,.95)*.99,.5,.95,.05)===null,'por debajo del mínimo');assert(m.escalera(2.5,2,.5,.95,.05).n>=7,'reflujo finito')
}
