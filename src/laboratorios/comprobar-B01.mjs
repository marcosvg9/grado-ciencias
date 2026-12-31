// Contrasta los modelos de los laboratorios de biomoléculas con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Tampón: el ejemplo de B01.01 (50 mM, 10 mmol de ácido por litro) y el agua pura.
  const t=labs.tampon.modelo,b0=t.inicial(.05,7.2,7.2)
  cerca(t.ph(.05,7.2,b0),7.2,1e-6,'pH inicial');cerca(t.ph(.05,7.2,b0-.01),7.2+Math.log10(.015/.035),1e-3,'tras el ácido')
  cerca(t.ph(0,7,0),7,1e-6,'agua');cerca(t.ph(0,7,-.01),2,1e-3,'ácido en agua')
  // Carga: péptido sin cadenas con carga, y el glutamato y la lisina libres.
  const c=labs.carga.modelo
  cerca(c.pi({}),(9+3.1)/2,1e-3,'pI de los extremos');cerca(c.neta({K:2},0),3,.01,'todo protonado');cerca(c.neta({D:1,E:1},14),-3,.01,'nada protonado')
  assert(c.pi({K:3})>10&&c.pi({E:3})<4)
  // Fusión: el ejercicio 4 de B01.08, y la mitad separada en Tm.
  const f=labs['fusion-adn'].modelo
  cerca(f.tm(50,.1,500),84.05,.01,'Tm');cerca(f.separado(80,80,500),.5,1e-9,'mitad');assert(f.separado(90,80,500)>.99)
  // Unión: el ejemplo de B01.09, la ley de acción de masas y el límite con poco receptor.
  const u=labs.ligando.modelo,x=u.complejo(5,10,2)
  cerca(x,3.783,.001,'complejo');cerca((5-x)*(10-x)/x,2,1e-9,'Kd');cerca(u.complejo(1e-6,3,2)/1e-6,u.simple(3,2),1e-4,'poco receptor')
}
