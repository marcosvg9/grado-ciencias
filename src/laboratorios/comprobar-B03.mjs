// Contrasta los modelos de los laboratorios de la célula con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Tamaño: en el radio máximo el centro queda a cero, y el borde conserva su concentración.
  const t=labs['tamano-celula'].modelo,m=t.maximo(.02,2000,.2)
  cerca(m,Math.sqrt(6*2000*.2/.02),1e-9,'radio');cerca(t.perfil(0,m,.02,2000,.2),0,1e-9,'centro');cerca(t.perfil(m,m,.02,2000,.2),.2,1e-12,'borde');cerca(t.sv(10),4*Math.PI*100/(4/3*Math.PI*1000),1e-12,'S/V')
  // Transporte: sodio que entra, y energía nula en el voltaje de Nernst.
  const p=labs.transporte.modelo
  cerca(p.entrar(12,145,1,-.07),-13.18,.02,'sodio');cerca(p.entrar(140,4,1,p.nernst(140,4,1)),0,1e-9,'equilibrio');cerca(1000*p.nernst(140,4,1),-95,.1,'Nernst del potasio');cerca(p.entrar(5,5,0,-.07),0,1e-12,'sin gradiente')
  // Hoja: a oscuras solo respira; en el punto de compensación del CO2 no fija nada; J no pasa de su máximo.
  const l=labs.luz.modelo
  cerca(l.neta(0,280,60,110,.9),-.9,1e-12,'oscuridad');cerca(l.neta(1000,42.75,60,110,0),0,1e-12,'compensación');assert(l.J(1e6,110)<=110.001&&l.J(1e6,110)>109.9)
  cerca(l.J(1,110)/1,.3,.002,'pendiente inicial')
  // Ciclo: el ejemplo de B03.10 al revés, y suma de fracciones.
  const c=labs['ciclo-celular'].modelo,q=c.reparto(9.96,7.73,6.31)
  cerca(q[0],50,.05,'G1');cerca(q[1],30,.05,'S');cerca(q[2],20,.05,'G2 y M');cerca(Math.LN2/c.crecimiento(24,.01),36.7,.05,'con muerte')
}
