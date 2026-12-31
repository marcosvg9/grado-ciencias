// Contrasta los modelos de los laboratorios de genética con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Mendel: 9:3:3:1, cruce de prueba, y los datos del propio Mendel (ejemplo de B04.02).
  const m=labs.mendel.modelo
  m.esperadas(1,1,1,1,160).forEach((x,i)=>cerca(x,[90,30,30,10][i],1e-9,'9:3:3:1'))
  m.esperadas(1,0,1,0,4).forEach(x=>cerca(x,1,1e-12,'prueba'))
  cerca(m.ji([315,108,101,32],m.esperadas(1,1,1,1,556)).s,.470,.001,'ji de Mendel');assert(m.ji([315,108,101,32],m.esperadas(1,1,1,1,556)).gl===3)
  const s=m.sortea(1,1,1,1,16000,3);assert(s.reduce((a,b)=>a+b)===16000&&Math.abs(s[0]/16000-9/16)<.02)
  // Mapa: la simulación reproduce la función de Haldane, y la inversa la deshace.
  const h=labs['mapa-genetico'].modelo
  cerca(h.inversa(h.haldane(.7)),.7,1e-12,'inversa');cerca(h.inversa(.2),.2554,1e-4,'ejercicio 5 de B04.05');cerca(h.simula(.5,40000,5).rec/40000,h.haldane(.5),.01,'simulación')
  // Cría: intensidades de las tablas de mejora.
  const c=labs['seleccion-artificial'].modelo
  cerca(c.intensidad(.2),1.400,.001,'20 %');cerca(c.intensidad(.1),1.755,.001,'10 %');cerca(c.intensidad(.05),2.063,.001,'5 %');cerca(c.respuesta(.2,.3,200),84,.05,'ejercicio 5 de B04.07')
  // Cobertura: media de muchas simulaciones frente a la curva de Lander y Waterman.
  const k=labs.cobertura.modelo;let t=0;for(let i=1;i<=60;i++)t+=k.simula(2000,50,80,i*997).cubierto/60
  cerca(t,1-k.sinLeer(2),.01,'cubierto');assert(k.simula(100,100,1,1).cubierto===1)
}
