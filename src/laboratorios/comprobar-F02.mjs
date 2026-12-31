// Contrasta los modelos de los laboratorios de cinemática con soluciones exactas. Lo ejecuta check.mjs.
const g=9.81,rad=Math.PI/180
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Movimiento rectilíneo que da la vuelta: 8 m/s y −2 m/s² durante 6 s. Va 16 m, vuelve 4.
  const recta=labs.graficas.modelo,v={x0:0,v0:8,a:-2}
  cerca(recta.x(v,6),12,1e-9,'posición');cerca(recta.distancia(v,6),20,1e-9,'distancia')
  // La caída con aire: la derivada numérica de la posición es la velocidad, y con vL enorme es caída libre.
  const {v:vel,y}=labs.caida.modelo
  cerca((y(55,5.001)-y(55,4.999))/.002,vel(55,5),1e-5,'velocidad de caída');cerca(y(1e4,3),g*4.5,1e-3,'límite sin aire')
  // Tiro sin aire frente a las fórmulas, y ángulo óptimo desde una altura.
  const tiro=labs.proyectil.modelo
  for(const [v0,ang] of [[20,30],[35,60],[12,45]]){
    const r=tiro.volar({v0,ang,h:0,vL:Infinity})
    cerca(r.alcance,v0*v0*Math.sin(2*ang*rad)/g,.01,'alcance');cerca(r.altura,(v0*Math.sin(ang*rad))**2/(2*g),.01,'altura');cerca(r.tiempo,2*v0*Math.sin(ang*rad)/g,.001,'tiempo')
  }
  const m=tiro.mejor({v0:15,h:10,vL:Infinity})
  cerca(m.ang,Math.atan(15/Math.sqrt(225+2*g*10))/rad,.5,'ángulo óptimo');cerca(m.alcance,15/g*Math.sqrt(225+2*g*10),.01,'alcance óptimo')
  // Con aire: menos alcance, mejor ángulo por debajo de 45° y, soltado sin velocidad, la caída exacta.
  const aire=tiro.mejor({v0:25,h:0,vL:30})
  assert(aire.ang<45&&aire.alcance<25*25/g)
  const libre=tiro.volar({v0:0,ang:0,h:y(30,3),vL:30});cerca(libre.tiempo,3,.002,'caída con aire por Runge-Kutta')
  const c=labs.circular.modelo.en({R:.25,w0:0,al:4*Math.PI},10)
  cerca(c.fi/(2*Math.PI),100,1e-9,'vueltas');cerca(c.an,(40*Math.PI)**2*.25,1e-6,'aceleración normal')
  const rio=labs.rio.modelo,enfrente=rio.cruzar({L:120,u:1.5,v:4,ang:Math.asin(1.5/4)/rad})
  cerca(enfrente.x,0,1e-9,'llegar enfrente');cerca(enfrente.t,120/Math.sqrt(16-2.25),1e-9,'tiempo de cruce');cerca(rio.cruzar({L:120,u:1.5,v:4,ang:0}).x,45,1e-9,'arrastre')
  // En la plataforma, la aceleración aparente al salir vale 2Ωv y apunta a la derecha si gira en sentido antihorario.
  const p=labs.coriolis.modelo,h=1e-3,a=[0,1].map(i=>(p.dentro(2,.6,2*h)[i]-2*p.dentro(2,.6,h)[i]+p.dentro(2,.6,0)[i])/h**2)
  cerca(a[1],-2*.6*2,.01,'Coriolis')
}
