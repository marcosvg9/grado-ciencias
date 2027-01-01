// Contrasta los modelos de los laboratorios de zoología con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Kleiber: los valores del ejemplo de B09.09 y el exponente recuperado de dos puntos.
  const e=labs.escala.modelo
  cerca(e.gasto(4,3.4,.75),9.62,.01,'gato');cerca(e.gasto(70,3.4,.75),82.3,.1,'humano');cerca(e.gasto(4000,3.4,.75),1710,2,'elefante')
  cerca(e.exponente(1,3.4,1000,e.gasto(1000,3.4,.75)),.75,1e-12,'exponente')
  // Vuelo: los mínimos están donde dicen las derivadas (ejercicio 5 de B09.08).
  const v=labs.vuelo.modelo,vm=v.vMinima(120,.006),va=v.vAlcance(120,.006)
  cerca(vm,9.036,1e-3,'potencia mínima');assert(v.potencia(vm,120,.006)<v.potencia(vm*1.05,120,.006)&&v.potencia(vm,120,.006)<v.potencia(vm*.95,120,.006))
  assert(va>vm);cerca(v.potencia(va,120,.006)/va,Math.min(...[...Array(400)].map((_,i)=>2+i*.05).map(x=>v.potencia(x,120,.006)/x)),1e-3,'alcance máximo')
  // Branquias: en paralelo la sangre no pasa de la mitad; a contracorriente, sí.
  const b=labs.branquias.modelo
  assert(b.paralelo(30,.5).sangre<.5+1e-9);assert(b.contracorriente(20,.5).sangre>.8)
  cerca(b.paralelo(1,.5).sangre,.5,1e-12,'un tramo')
  // Hamilton: el ejemplo de B09.10 y la coherencia entre las tres funciones.
  const h=labs.parentesco.modelo
  cerca(h.balance(.5,.06,3,.03),.06,1e-12,'hermanos');assert(h.balance(.125,.06,3,.03)<0)
  cerca(h.minimo(.125,3,.03),.08,1e-12,'beneficio mínimo');cerca(h.cuantos(.125,.06,.03),4,1e-12,'primos necesarios')
}
