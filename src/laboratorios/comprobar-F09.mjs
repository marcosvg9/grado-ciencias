// Contrasta los modelos de los laboratorios de ondas con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Oscilador amortiguado: la fórmula cumple su ecuación en los tres regímenes, y empieza en reposo en 1.
  const o=labs.amortiguado.modelo,h=1e-4
  for(const g of [0,.5,3,9])for(const t of [.3,1.1]){const x=s=>o.x(3,g,s),v=(x(t+h)-x(t-h))/(2*h),a=(x(t+h)-2*x(t)+x(t-h))/h**2;cerca(a+2*g*v+9*x(t),0,1e-4,'ecuación con g='+g);cerca(x(0),1,1e-12,'posición inicial');cerca((x(h)-x(0))/h,0,1e-3,'velocidad inicial')}
  // Resonancia: Q en la frecuencia propia, 90° de retraso y pico donde la derivada se anula.
  const q=labs.resonancia.modelo;cerca(q.amplitud(1,20),20,1e-9,'amplificación');cerca(q.retraso(1,7),90,1e-9,'retraso')
  const p=q.pico(2);assert(q.amplitud(p,2)>q.amplitud(p+.01,2)&&q.amplitud(p,2)>q.amplitud(p-.01,2));assert.equal(q.pico(.5),0)
  // Unión: continuidad de la altura y de la fuerza, y conservación de la energía.
  const u=labs.union.modelo
  for(const m of [.2,1,4,15]){
    const c=u.coef(m);cerca(1+c.r,c.t,1e-12,'continuidad');cerca(c.r**2+Math.sqrt(m)*c.t**2,1,1e-12,'energía')
    for(const t of [3.8,4,4.3]){cerca(u.y(-1e-7,t,m),u.y(1e-7,t,m),1e-5,'altura en la unión');cerca((u.y(-1e-6,t,m)-u.y(-1e-4,t,m))/99e-6,(u.y(1e-4,t,m)-u.y(1e-6,t,m))/99e-6,1e-2,'pendiente en la unión')}
  }
  cerca(u.y(-2,2,4),1,1e-9,'pulso incidente')
  // Pulsaciones: la envolvente acota la suma y se repite con la diferencia de frecuencias.
  const b=labs.pulsaciones.modelo;for(let t=0;t<2;t+=.013)assert(Math.abs(b.y(t,20,23,.6))<=b.envolvente(t,20,23,.6)+1e-9)
  cerca(b.envolvente(.1,20,23,.6),b.envolvente(.1+1/3,20,23,.6),1e-9,'periodo');cerca(b.envolvente(1/6,20,23,1),0,1e-7,'silencio')
  // Cuerda pulsada: con muchos armónicos se recupera el triángulo, y la energía suma uno.
  const k=labs.pulsada.modelo;cerca(k.y(.2,0,.2,4000),1,1e-3,'pico');cerca(k.y(.6,0,.2,4000),.5,1e-3,'recta');cerca(k.A(2,.5),0,1e-12,'par')
  let E=0;for(let n=1;n<=20000;n++)E+=k.energia(n,.2);cerca(E,1,1e-3,'energía')
  // Doppler: el ejemplo de F09.10, el cono a Mach 2 y el salto de presión.
  const d=labs.doppler.modelo;cerca(d.oye(700,25,0),755,.1,'se acerca');cerca(d.oye(700,25,180),652.4,.1,'se aleja');cerca(d.mach(686).cono,30,1e-9,'cono');cerca(d.choque(2),4.5,1e-9,'choque')
}
