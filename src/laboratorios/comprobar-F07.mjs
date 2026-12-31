// Contrasta los modelos de los laboratorios de termodinámica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),R=8.314
  // Procesos: el ejemplo de F07.06, y el trabajo frente a la integral de la presión.
  const p=labs.procesos.modelo,iso=p.calcular(1,20,300,60,1.4),adi=p.calcular(2,20,300,60,1.4)
  cerca(iso.W,2740,1,'isotérmico');cerca(adi.T2,193.3,.1,'adiabático');cerca(adi.W,2217,1,'adiabático');cerca(adi.dS,0,1e-9,'entropía')
  for(const t of [0,1,2]){const s=p.calcular(t,20,300,45,1.67);let W=0;const n=20000;for(let i=0;i<n;i++)W+=s.p(20+(i+.5)*25/n)*25/n;cerca(s.W,W,1e-3,'área del proceso '+t);cerca(s.Q-s.W,s.dU,1e-9,'primer principio')}
  // Calorímetro: el ejemplo de F07.03 y la conservación de la energía en los cuatro casos.
  const c=labs.calorimetro.modelo
  cerca(c.mezclar(.3,25,.06,-10).t,6.7,.01,'refresco')
  for(const [ma,ta,mh,th] of [[.3,25,.06,-10],[.3,25,.3,-10],[.3,1,.3,-40],[.01,1,.5,-40]]){
    // Entalpía respecto a agua líquida a 0 °C.
    const s=c.mezclar(ma,ta,mh,th),antes=ma*c.ca*ta+mh*(c.ch*th-c.L),despues=s.t>0?(ma+mh)*c.ca*s.t:-s.hielo*c.L+(ma+mh)*c.ch*s.t
    cerca(antes,despues,1e-6,'energía de la mezcla')
  }
  assert(c.mezclar(.3,1,.3,-40).hielo>.3)
  // Pared: el salto total y el flujo continuo en todas las capas.
  const w=labs.pared.modelo.capas(6,20,20,0);cerca(w.T.at(-1),0,1e-9,'exterior');w.R.forEach((r,i)=>cerca((w.T[i]-w.T[i+1])/r,w.q,1e-9,'flujo'))
  // Carnot: el rendimiento y el área encerrada en el diagrama p-V.
  const m=labs.carnot.modelo,k=m.carnot(500,300,2),[a,b,d,e]=k.V;cerca(k.W/k.Qc,.4,1e-12,'rendimiento')
  const area=(x,y,f,n=20000)=>{let s=0;for(let i=0;i<n;i++)s+=f(x+(i+.5)*(y-x)/n)*(y-x)/n;return s}
  cerca(area(a,b,q=>R*500/q)+area(b,d,q=>R*500/b*(b/q)**1.4)+area(d,e,q=>R*300/q)+area(e,a,q=>R*500/a*(a/q)**1.4),k.W,.01,'área del ciclo')
  cerca(m.otto(12),.63,.001,'Otto')
  // Van der Waals: el punto crítico del CO₂ y la presión de vapor reducida conocida a T = 0,9.
  const g=labs.real.modelo,q=g.critico(.364,42.7e-6);cerca(q.T,303.8,.1,'T crítica');cerca(q.p/1e6,7.39,.01,'p crítica')
  cerca(g.p(1,1),1,1e-12,'punto crítico');const z=g.maxwell(.9);cerca(z.P,.647,.001,'presión de equilibrio')
  // Igualdad de potenciales químicos: el área entre la isoterma y la recta es nula.
  cerca(area(z.liquido,z.vapor,v=>g.p(v,.9)-z.P),0,1e-5,'áreas iguales');assert.equal(g.maxwell(1.1),null)
}
