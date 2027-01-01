// Contrasta los modelos de los laboratorios de equilibrio con soluciones exactas y valores medidos. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const n=labs['sintesis-amoniaco'].modelo
  cerca(Math.log(n.K(298.15)),Math.log(5.6e5),.1,'K a 25 °C');cerca(Math.log10(n.K(723.15)),-4.35,.15,'K a 450 °C')
  // El avance encontrado cumple la constante.
  const x=n.avance(700,150),t=4-2*x;cerca((2*x/t)**2/((1-x)/t*(3*(1-x)/t)**3)/150**2/n.K(700),1,1e-6,'equilibrio')
  assert(n.porcentaje(700,200)>n.porcentaje(700,100)&&n.porcentaje(650,100)>n.porcentaje(700,100))
  const v=labs.valoracion.modelo
  cerca(v.pH([4.745],.1,0),2.88,.01,'inicio');cerca(v.pH([4.745],.1,12.5),4.745,.01,'mitad');cerca(v.pH([4.745],.1,25),8.72,.01,'equivalencia')
  cerca(v.pH([-7],.1,25),7,.01,'fuerte');cerca(v.pH([-7],.1,24.9),3.7,.01,'casi');cerca(v.pH([4.745],.1,30),12-Math.log10(55/50),.02,'exceso')
  const b=labs['tampon-quimico'].modelo
  cerca(b.pH(4.76,.1,.1,0),4.76,.001,'partes iguales');cerca(b.pH(4.76,.1,.1,.02),4.58,.01,'golpe');cerca(b.agua(.02),1.7,.01,'agua');cerca(b.agua(0),7,1e-6,'neutra')
}
