// Contrasta los modelos de los laboratorios de inmunología con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Neutrófilos: ejemplo de B07.01. En el umbral el balance es cero.
  const n=labs.neutrofilos.modelo
  cerca(n.umbral(35,5e-8),396,.5,'umbral');cerca(n.neto(35,n.umbral(35,5e-8),5e-8),0,1e-12,'empate');cerca(Math.LN2/n.neto(35,200,5e-8),70.7,.1,'con 200')
  // Memoria: ejemplo de B07.08, y las dos funciones son inversas.
  const r=labs.respuesta.modelo
  cerca(r.dias(100,1e7,3,10),9.92,.01,'primera');cerca(r.dias(1e4,1e7,1,10),5.15,.01,'segunda');cerca(r.celulas(100,r.dias(100,1e7,3,10),3,10)/1e7,1,1e-9,'ida y vuelta')
  // Brotes: tamaño final conocido con R0 = 2 (79,68 %) y nada por debajo del umbral.
  const b=labs.rebano.modelo
  cerca(b.final(2,1),.7968,1e-4,'tamaño final');assert(b.final(15,.06)===0);cerca(b.umbral(15),14/15,1e-12,'umbral de grupo')
  // Dosis repetidas: la serie llega al mínimo de la fórmula (ejercicio 6 de B07.11).
  const m=labs.monoclonal.modelo
  cerca(m.minimo(35,42,21),35/3,1e-9,'mínimo');cerca(m.nivel(42*30-1e-6,35,42,21),35/3,1e-4,'serie');cerca(m.ocupacion(27,3),.9,1e-12,'ocupación')
}
