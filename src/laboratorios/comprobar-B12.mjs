// Contrasta los modelos de los laboratorios de neurociencia con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Axón: los potenciales de equilibrio clásicos de la neurona de mamífero.
  const a=labs.axon.modelo
  cerca(a.nernst(5,140,1),-89,.2,'equilibrio del potasio')
  cerca(a.nernst(145,15,1),60.6,.2,'equilibrio del sodio')
  cerca(a.nernst(2,0.0001,2),132.3,.2,'equilibrio del calcio, muy positivo')
  // El reposo queda cerca del potasio porque la membrana es sobre todo permeable a él.
  const vm=a.goldman(5,140,145,15,10,110,1,0.04,0.45)
  cerca(vm,-67.3,.5,'potencial de reposo')
  assert(vm>a.nernst(5,140,1),'el reposo está por encima del equilibrio del potasio')
  assert(vm<a.nernst(145,15,1),'y muy por debajo del del sodio')
  // Subir el potasio de fuera despolariza: es la razón de la toxicidad de la hiperpotasemia.
  assert(a.goldman(10,140,145,15,10,110,1,0.04,0.45)>vm,'más potasio fuera despolariza')
  // Cable: constante de longitud de un axón de 10 μm con valores de membrana típicos.
  cerca(a.lambda(1e-3,2000,100),0.0707,1e-4,'constante de longitud en cm')
  cerca(a.cae(1,0.0707,0.0707),Math.exp(-1),1e-9,'a una constante queda 1/e')
  // Mielina: una fibra gruesa mielinizada conduce a 120 m/s y una fina amielínica a 1,7.
  cerca(a.velocidad(20,1),120,1e-9,'velocidad con mielina')
  cerca(a.velocidad(1,0),1.7,1e-9,'velocidad sin mielina')
  cerca(a.retraso(1,120),8.33,.01,'retraso de un metro con mielina')
  // Sinapsis: la suma temporal del laboratorio, diez entradas de 1,2 mV cada 3 ms.
  const s=labs.sinapsis.modelo
  cerca(s.suma(1,1.2,3,10),1.2,1e-9,'una sola entrada es su amplitud')
  cerca(s.suma(10,1.2,3,10),4.4,.02,'suma temporal de diez entradas')
  // Con el mismo número de entradas pero más separadas, se suma mucho menos.
  assert(s.suma(10,1.2,30,10)<s.suma(10,1.2,3,10),'separarlas en el tiempo suma menos')
  cerca(s.espacial(4,4.4),17.6,1e-9,'cuatro fibras suman cuatro veces')
  cerca(s.potencial(-70,15,0),-55,1e-9,'quince milivoltios llevan al umbral')
  assert(s.potencial(-70,s.espacial(4,s.suma(10,1.2,3,10)),0)>-55,'cuatro fibras con diez impulsos disparan')
  assert(s.dispara(-55,-55),'en el umbral dispara')
  assert(!s.dispara(-56,-55),'un milivoltio por debajo no dispara')
  cerca(s.frecuencia(-55,-55,100,8),0,1e-12,'en el umbral la frecuencia es nula')
  assert(s.frecuencia(-40,-55,100,8)>s.frecuencia(-50,-55,100,8),'más despolarización, más frecuencia')
  // Receptores: 60 dB es un millón de veces la referencia, y Weber es proporcional.
  const r=labs.receptor.modelo
  cerca(r.decibelio(1e-6,1e-12),60,1e-9,'sesenta decibelios')
  cerca(r.decibelio(1,1),0,1e-12,'la referencia son cero decibelios')
  cerca(r.weber(100,0.02),2,1e-9,'fracción de Weber')
  cerca(r.fechner(1,1,2),0,1e-12,'en la referencia la sensación es nula')
  cerca(r.stevens(8,1,1/3),2,1e-9,'con exponente un tercio, ocho veces dobla la sensación')
  cerca(r.adapta(1,3,1),Math.exp(-3),1e-12,'tras tres constantes queda el 5 %')
  // Memoria: la curva de olvido y el espaciado del ejemplo resuelto de B12.09.
  const m=labs.memoria.modelo
  cerca(m.retencion(0,5),1,1e-12,'al principio se retiene todo')
  cerca(m.retencion(5,5),Math.exp(-1),1e-12,'a una constante queda el 36,8 %')
  cerca(m.retencion(10,5),0.1353,1e-4,'diez días con S de cinco')
  cerca(m.repasos(90,1,2.2),5.71,.01,'repasos hasta el día 90')
  cerca(m.intervalo(6,1,2.2),51.54,.01,'sexto intervalo')
  cerca(m.fuerza(2,3,3),54,1e-9,'fuerza tras tres repasos')
  // Hebb: coincidir refuerza y no coincidir deja caer el peso.
  assert(m.hebb(0.5,1,1,0.1)>0.5,'coincidir refuerza la sinapsis')
  assert(m.hebb(0.5,1,0,0.1)<0.5,'sin coincidencia el peso decae')
  cerca(m.hebb(1,1,1,0.5),1,1e-12,'el peso no pasa de uno')
}
