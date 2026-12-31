// Contrasta los modelos de los laboratorios de fluidos con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Bloque: el iceberg de F06.03, el equilibrio de fuerzas y el periodo del ejercicio 5.
  const f=labs.flotar.modelo
  cerca(f.bloque(917,1025,1).frac,.895,.001,'iceberg');cerca(f.bloque(600,1000,.2).neta,0,1e-9,'equilibrio')
  cerca(f.bloque(400,1000,1).T,1.27,.005,'periodo');cerca(f.bloque(2700,1000,.1).neta,-1700*.001*9.81,1e-9,'se hunde')
  // Capilar: el ejemplo de F06.04 y el mercurio del ejercicio 5.
  const c=labs.capilar.modelo
  cerca(c.altura(.0728,0,1000,5e-4),.0297,1e-4,'agua');cerca(c.altura(.485,140,13600,.001),-.00557,1e-5,'mercurio')
  cerca(c.altura(.0728,90,1000,1e-4),0,1e-12,'ángulo recto');cerca(c.longitud(.0728,1000),.00272,1e-5,'longitud capilar')
  // Venturi: el ejemplo de F06.06, con 15 kPa de diferencia, y los extremos del perfil del tubo.
  const v=labs.venturi.modelo,s=v.calcular(.1,.05,.011107,150e3)
  cerca(s.v2/s.v1,4,1e-9,'continuidad');cerca(150e3-s.p2,15e3,10,'diferencia de presión')
  cerca(v.diametro(0,.1,.05),.1,1e-12,'entrada');cerca(v.diametro(.5,.1,.05),.05,1e-12,'centro');cerca(v.diametro(1,.1,.05),.1,1e-12,'salida')
  assert(v.calcular(.1,.02,.01,100e3).cavita)
  // Tubería: los ejemplos de F06.07 y F06.08, y Poiseuille frente al factor 64/Re.
  const t=labs.tuberia.modelo,a=t.calcular({Q:9.8175e-7,D:.002,L:2,eta:.001,rho:1000}),b=t.calcular({Q:2e-4,D:.016,L:20,eta:.001,rho:1000})
  cerca(a.dp,5000,1,'Poiseuille');cerca(a.Re,625,.1,'Reynolds');cerca(b.Re,15915,2,'Reynolds');cerca(b.dp,17400,50,'Blasius')
  cerca(t.prandtl(1e5),.316/1e5**.25,3e-4,'las dos fórmulas empalman en 100 000')
  // La media de los dos perfiles sobre la sección tiene que ser 1.
  for(const lam of [true,false]){let q=0;const n=20000;for(let i=0;i<n;i++){const y=(i+.5)/n;q+=2*y*t.perfil(y,lam)/n}cerca(q,1,1e-3,'media del perfil')}
  // Ala: el ejemplo de F06.10 y el mínimo de resistencia buscado punto a punto.
  const w=labs.ala.modelo,d={m:1100,A:16,b:11,cd0:.03,rho:1.2},x=w.vuelo(d,55)
  cerca(x.cl,.3716,1e-4,'sustentación');cerca(x.P/1000,59.5,.1,'potencia');cerca(w.minima(d),26.5,.05,'velocidad mínima')
  const m=w.mejor(d);let mejor=0,vm=0
  for(let u=20;u<90;u+=.01){const z=w.vuelo(d,u).finesa;if(z>mejor){mejor=z;vm=u}}
  cerca(m.v,vm,.02,'mejor velocidad');cerca(m.finesa,mejor,1e-6,'mejor finesa')
}
