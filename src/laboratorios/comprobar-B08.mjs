// Contrasta los modelos de los laboratorios de botánica con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Columna de agua: el peso de la columna son 0,0981 MPa cada 10 m (ficha B08.01) y la altura máxima es coherente.
  const c=labs.transpiracion.modelo
  cerca(c.tension(110,-.1,0,10,0),-1.179,1e-3,'secuoya');cerca(c.velocidad(250,8)*3600,13.02,.01,'velocidad del roble')
  const h=c.altura(-.3,-2.5,200,10,8);cerca(c.tension(h,-.3,200,10,8),-2.5,1e-9,'altura máxima')
  // Estoma: con el estoma muy abierto la fotosíntesis se acerca a la capacidad de la hoja, y la oferta iguala a la demanda.
  const e=labs.estomas.modelo,ci=e.ci(.2,420,30,300)
  cerca(.2*(420-ci),30*ci/(300+ci),1e-3,'oferta igual a demanda');cerca(e.asimila(50,420,30,300),30*420/720,.05,'estoma muy abierto')
  cerca(e.transpira(.2,1.5),4.738,1e-3,'transpiración')
  // Anillos: la suma de las superficies de los anillos es la madera añadida, y la edad se recupera del radio.
  const a=labs.anillos.modelo,s=a.serie(1,50,20,7,0)
  cerca(Math.PI*((s.at(-1).r+s.at(-1).e)**2-1),50*20,1,'madera total');assert(a.edad(1,s.at(-1).r+s.at(-1).e,20)===50)
  assert(s[10].e>s[40].e)
  // Dispersión: el máximo del producto está donde dice la fórmula (ejercicio 5 de B08.09).
  const d=labs.dispersion.modelo,o=d.optimo(3,6);cerca(o,2.433,1e-3,'mejor distancia')
  assert(d.plantulas(o,3,6)>d.plantulas(o+.1,3,6)&&d.plantulas(o,3,6)>d.plantulas(o-.1,3,6))
}
