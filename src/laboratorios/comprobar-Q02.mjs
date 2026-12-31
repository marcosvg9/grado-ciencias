// Contrasta los modelos de los laboratorios de la tabla periódica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Tendencias: 36 valores en cada lista, casillas conocidas y las dos bajadas de cada periodo.
  const t=labs.tendencias.modelo
  for(const [n,,max,l] of t.propiedades)assert(l.length===36&&l.every(x=>x===null||x>0&&x<max),n)
  for(const [Z,p,g] of [[1,1,1],[2,1,18],[5,2,13],[10,2,18],[12,3,2],[17,3,17],[26,4,8],[35,4,17]])assert.deepEqual(t.casilla(Z),{periodo:p,grupo:g},'casilla '+Z)
  const EI=t.propiedades[1][3]
  for(const [a,b] of [[4,5],[7,8],[12,13],[15,16]])assert(EI[b-1]<EI[a-1],'bajada '+a)
  // Relatividad: ejemplo y ejercicios de Q02.09, y el límite de Z pequeña, donde Dirac y Bohr coinciden.
  const r=labs.relativo.modelo
  cerca(r.calcular(79).contraccion,.183,.001,'oro');cerca(r.calcular(92).dirac,132.3,.1,'uranio');cerca(r.calcular(82).g,1.248,.001,'plomo')
  cerca(r.calcular(1).bohr*1000,13.606,.002,'hidrógeno');cerca(r.calcular(1).dirac/r.calcular(1).bohr,1,2e-5,'Z pequeña')
  // Reservas: ejemplo de Q02.10, continuidad en crecimiento cero y suma año a año en pasos pequeños.
  const m=labs.reservas.modelo
  cerca(m.plazo({R:127.6,r:.05,rec:0}),40,.05,'litio');cerca(m.plazo({R:60,r:.03,rec:0}),34.3,.05,'ejercicio')
  cerca(m.plazo({R:100,r:1e-7,rec:.5}),m.plazo({R:100,r:0,rec:.5}),.01,'sin crecimiento')
  const c={R:80,r:.04,rec:.3};let q=c.R,x=0;const h=1e-3
  while(q>0){q-=.7*Math.exp(c.r*(x+h/2))*h;x+=h}
  cerca(x,m.plazo(c),.01,'plazo numérico');cerca(m.queda(c,m.plazo(c)),0,1e-9,'queda cero')
}
