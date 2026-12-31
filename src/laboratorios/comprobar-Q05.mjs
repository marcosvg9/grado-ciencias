// Contrasta los modelos de los laboratorios de estequiometría con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Ajuste: la solución de cada ecuación cuadra y es la única mínima con coeficientes de 1 a 8.
  const a=labs.ajustar.modelo
  for(const e of a.ecuaciones){
    assert(a.ajustada(e,e.sol)&&a.minima(e.sol),'solución '+e.s.map(x=>x[0]));let n=0
    const prueba=c=>{if(c.length===e.s.length){if(a.ajustada(e,c)&&a.minima(c)){n++;assert.deepEqual(c,e.sol)}return}for(let k=1;k<9;k++)prueba([...c,k])}
    prueba([]);assert(n===1,'única')
  }
  // Sin la carga, Al + 2 H⁺ → Al³⁺ + H₂ parece correcta y no lo es.
  assert(!a.ajustada(a.ecuaciones[4],[1,2,1,1]),'carga')
  // Limitante: casos conocidos y conservación de átomos.
  const l=labs.limitante.modelo
  for(const v of [{n:2,h:4.5,con:1},{n:1,h:4,con:.2},{n:3,h:9,con:.5}]){const s=l.calcular(v);cerca(2*s.n2+s.nh3,2*v.n,1e-9,'N');cerca(2*s.h2+3*s.nh3,2*v.h,1e-9,'H');assert(s.n2>-1e-9&&s.h2>-1e-9)}
  const s=l.calcular({n:1,h:4,con:.2});cerca(s.nh3/(s.n2+s.h2+s.nh3),.087,.0005,'ejercicio')
  // Ruta: tabla de Q05.06 y balance de masa sin disolvente (lo que entra menos un kilo).
  const r=labs.ruta.modelo
  cerca(r.lineal(.9,10),.349,.001,'diez pasos');cerca(r.convergente(.9,11),.531,.001,'convergente');cerca(r.residuo(.8,6,0),1/.8**6-1,1e-9,'residuo')
}
