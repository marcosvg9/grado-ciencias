// Contrasta los modelos de los laboratorios de fisiología con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Bomba: el ejemplo resuelto de B11.04, reposo y ejercicio.
  const g=labs.gasto.modelo
  cerca(g.caudal(70,65),4.55,1e-9,'gasto en reposo')
  cerca(g.caudal(110,170),18.7,1e-9,'gasto en ejercicio')
  cerca(g.fraccion(70,120),0.5833,1e-4,'fracción de eyección')
  cerca(g.media(120,80),93.33,.01,'presión media')
  cerca(g.resistencia(93.33,3,5),18.07,.01,'resistencia periférica')
  // La curva de Starling satura y crece siempre.
  assert(g.starling(200,100,60)<100,'la curva satura por debajo del máximo')
  assert(g.starling(140,100,60)>g.starling(70,100,60),'más llenado, más expulsión')
  // Hemoglobina: saturación venosa y contenido arterial conocidos.
  const h=labs.hemoglobina.modelo
  cerca(100*h.satura(26,26,2.8),50,1e-9,'por definición, P50 satura la mitad')
  cerca(100*h.satura(40,26,2.8),76.96,.05,'saturación venosa')
  cerca(h.contenido(100,15,26,2.8),19.8,.2,'contenido arterial')
  // Desplazar la curva a la derecha entrega más oxígeno entre pulmón y tejido.
  assert(h.entrega(100,40,15,36,2.8)>h.entrega(100,40,15,26,2.8),'el efecto Bohr entrega más')
  cerca(h.fick(5,20,15),250,1e-9,'consumo en reposo')
  // Riñón: el ejemplo resuelto de B11.06.
  const n=labs.nefrona.modelo
  cerca(n.aclaramiento(60,1.5,1.2),75,1e-9,'aclaramiento')
  cerca(n.filtrada(125,1.2),150,1e-9,'carga filtrada')
  cerca(n.balance(125,1.2,60,1.5),60,1e-9,'reabsorbido')
  // Una sustancia con aclaramiento igual al filtrado no se reabsorbe ni se secreta.
  cerca(n.balance(125,1,125,1),0,1e-9,'ni reabsorbe ni secreta')
  // Savia: 0,1 MPa cada 10 m y el ejemplo de la secuoya de 110 m.
  const s=labs.savia.modelo
  cerca(s.columna(10),0.0981,1e-4,'diez metros de columna')
  cerca(s.tension(110,1.2),2.375,1e-3,'tensión en la copa de 110 m')
  cerca(s.altura(s.tension(110,1.2),1.2),110,1e-6,'altura y tensión son inversas')
  cerca(s.potencial(-1,-2),-3,1e-12,'potencial hídrico')
  // Calor: el ejemplo resuelto de B11.12.
  const c=labs.sudor.modelo
  cerca(c.energia(3.2),67.2,1e-9,'energía liberada')
  cerca(c.calor(3.2,0.23),51.74,.01,'calor producido')
  cerca(c.necesario(3.2,0.23),1.277,1e-3,'sudor por hora')
  cerca(c.deficit(3.2,0.23,1.1,3),0.532,1e-3,'déficit en tres horas')
  cerca(c.deficit(0.5,0.23,1.6,3),0,1e-12,'sin déficit en reposo')
}
