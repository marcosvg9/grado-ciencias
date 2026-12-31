export default ({secciones,ampliadas,assert})=>{
  const {leerTipo,componer,calificar}=secciones.examenes
  const t=leerTipo('bF02'),orden=['base','intermedio','carrera']
  for(const hasta of [0,1,2]){
    const x=componer(t.bloques,t.preguntas,t.problemas,hasta)
    assert.equal(x.lista.length,t.preguntas);assert.equal(x.problemas.length,t.problemas)
    assert.equal(new Set(x.lista.map(([id,n])=>id+':'+n)).size,t.preguntas,'Preguntas repetidas')
    assert.equal(new Set(x.problemas.map(([id,n])=>id+':'+n)).size,t.problemas,'Problemas repetidos')
    // Nada por encima del nivel elegido, y las diez fichas representadas.
    assert(x.lista.every(([id,n])=>orden.indexOf(ampliadas[id].test[n][4])<=hasta)&&x.problemas.every(([id,n])=>orden.indexOf(ampliadas[id].ejercicios[n].nivel)<=hasta))
    assert.equal(new Set(x.lista.map(([id])=>id)).size,10)
  }
  assert.equal(leerTipo('bF99'),undefined);assert.equal(leerTipo('r99'),undefined);assert.equal(leerTipo('x'),undefined)
  assert.deepEqual([calificar(20,20,3,3),calificar(10,20,0,3),calificar(0,20,3,3)],[10,3,4])
}
