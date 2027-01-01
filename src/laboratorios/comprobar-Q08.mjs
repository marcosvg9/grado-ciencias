// Contrasta los modelos de los laboratorios de electroquímica con soluciones exactas y valores de tabla. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const p=labs['pila-nernst'].modelo
  cerca(p.celda(1,0,3,0,298.15).E,1.10,1e-9,'Daniell');cerca(p.celda(3,-3,3,0,298.15).E,.0887,1e-4,'pila de concentración')
  assert(p.celda(3,-3,3,0,298.15).anodo.E<p.celda(3,-3,3,0,298.15).catodo.E);cerca(p.celda(4,-1,4,0,298.15).E,.05916,1e-4,'plata')
  const f=labs['electrolisis-faraday'].modelo
  cerca(f.masa(1,2,3600),2.371,.002,'cobre');cerca(f.kWhPorKilo(2,4.2,.94),13.3,.05,'aluminio');cerca(f.kWhPorKilo(4,1.48),39.35,.05,'hidrógeno termoneutro')
  const m=labs['mapa-pourbaix'].modelo
  for(const [pH,E,s] of [[2,0,'Fe²⁺'],[1,1,'Fe³⁺'],[8,.4,'Fe(OH)₃'],[7,-.9,'Fe'],[12,-.7,'Fe(OH)₂'],[7,-.5,'Fe²⁺']]) assert(m.especie(pH,E)===s,`pH ${pH}, ${E} V: ${m.especie(pH,E)}`)
  // Fronteras del mapa de la ficha Q08.09, con hierro disuelto 10⁻⁶ M.
  assert(m.especie(4,-.62)==='Fe'&&m.especie(4,-.61)==='Fe²⁺','frontera del metal')
  assert(m.especie(3.1,.9)==='Fe³⁺'&&m.especie(3.2,.9)==='Fe(OH)₃','frontera vertical')
  assert(m.especie(8.8,-.5)==='Fe²⁺'&&m.especie(8.9,-.5)==='Fe(OH)₂','frontera del Fe(OH)₂')
  const b=labs.sobretension.modelo
  cerca(b.corriente(1,.5,.2),49.06,.1,'Butler-Volmer');cerca(b.corriente(1,.5,0),0,1e-12,'equilibrio');cerca(b.corriente(1,.5,.5,10),10,.01,'límite')
  cerca(b.tafel(10,1,.5),.1183,1e-4,'pendiente de Tafel');cerca(b.corriente(.001,.5,b.tafel(1,.001,.5)),1,1e-4,'Tafel frente a Butler-Volmer')
}
