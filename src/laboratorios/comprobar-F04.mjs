// Contrasta los modelos de los laboratorios de energía con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Dos valles: los puntos del ejemplo de F04.07 y el periodo, comparado con una simulación aparte.
  const p=labs.pozo.modelo,r=p.retorno(-3,4)
  cerca(r[0],1,1e-12,'retorno');cerca(r[1],Math.sqrt(3),1e-12,'retorno');assert.equal(p.retorno(-4.1,4),null)
  cerca(p.periodo(-3.9999,4,1),Math.PI/2,1e-4,'oscilación pequeña');cerca(p.periodo(-3,4,4),2*p.periodo(-3,4,1),1e-9,'masa')
  assert(p.periodo(-.001,4,1)>p.periodo(-1,4,1))
  for(const [E,x0] of [[-3,1],[2,p.retorno(2,4)[0]]]){
    // Verlet desde un punto de retorno: medio periodo es lo que tarda en volver a pararse.
    let x=x0,v=0,t=0;const h=1e-5,a=x=>-(4*x**3-8*x)
    do{v+=a(x)*h/2;x+=v*h;v+=a(x)*h/2;t+=h}while(v>0)
    cerca(2*t,p.periodo(E,4,1),1e-3,'periodo con E='+E)
  }
  // Pelota: el ejercicio 5 de F04.05, y las series sumadas término a término.
  const b=labs.bote.modelo,s=b.resumen(2,.8)
  cerca(s.altura(3),.524,.001,'tercer bote')
  let T=Math.sqrt(4/9.81),D=2
  for(let n=1;n<200;n++){T+=2*Math.sqrt(2*s.altura(n)/9.81);D+=2*s.altura(n)}
  cerca(s.total,T,1e-9,'tiempo total');cerca(s.camino,D,1e-9,'camino total')
  cerca(b.posicion(2,.8,s.t0),0,1e-9,'llega al suelo');cerca(b.posicion(2,.8,s.t0+.8*s.t0),1.28,1e-9,'primer máximo')
  // Coche: el ejemplo de F04.06 y la velocidad máxima frente a la solución directa sin rodadura.
  const c=labs.potencia.modelo,dato={m:1400,cda:.65,cr:.012,pend:.06}
  cerca(c.potencia({...dato,v:25})/1000,30.8,.1,'potencia en la cuesta')
  cerca(c.maxima(50000,{...dato,cr:0,pend:0}),Math.cbrt(50000/.39),1e-6,'velocidad máxima')
  cerca(c.potencia({...dato,v:c.maxima(60000,dato)}),60000,1e-3,'potencia en la máxima')
  // Escape: el ejercicio 3 de F04.10, la velocidad de escape y la aproximación con g constante.
  const e=labs.escape.modelo,[,GM,R]=e.astros[2]
  cerca(e.lanzar(GM,R,5000).h/1000,1590,1,'altura');cerca(e.lanzar(GM,R,1).ve,11186,2,'escape')
  const l=e.lanzar(GM,R,100);cerca(l.h/l.plana,1,1e-3,'alturas pequeñas')
  assert(!Number.isFinite(e.lanzar(GM,R,11200).h)&&Number.isFinite(e.lanzar(GM,R,11180).h))
  cerca(e.lanzar(GM,R,Math.hypot(e.lanzar(GM,R,1).ve,3000)).fin,3000,1e-3,'velocidad sobrante')
  // Los radios y masas de los astros se contrastan con las velocidades de escape de la tabla de la ficha.
  e.astros.forEach(([n,gm,rr],i)=>cerca(e.lanzar(gm,rr,1).ve/1000,[2.4,5,11.2,59.5][i],.1,n))
}
