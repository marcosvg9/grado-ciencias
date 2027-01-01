// Contrasta los modelos de los laboratorios de biología molecular con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Traductor: el ejemplo de B02.06, su mutación sin sentido y el recuento de codones del código estándar.
  const t=labs.traductor.modelo
  assert.equal(t.leer('GCATGGCTTACTGGAAATGAGC').proteina,'MAYWK');assert.equal(t.leer('GCAUGGCUUACUAGAAAUGAGC').proteina,'MAY')
  assert.equal(t.leer('CCC').inicio,-1);assert.equal(t.leer('atg aaa').fin,false)
  const cuenta={};for(const a of 'UCAG')for(const b of 'UCAG')for(const c of 'UCAG'){const x=t.codon(a+b+c);cuenta[x]=(cuenta[x]||0)+1}
  assert.equal(Object.keys(cuenta).length,21);assert.deepEqual([cuenta['*'],cuenta.L,cuenta.S,cuenta.R,cuenta.M,cuenta.W,cuenta.I],[3,6,6,6,1,1,3])
  for(const [c,a] of [['UAA','*'],['UAG','*'],['UGA','*'],['UGG','W'],['AAG','K'],['GAC','D'],['CAC','H'],['GGG','G']])assert.equal(t.codon(c),a,c)
  // Replicación: E. coli y el cromosoma 1 del ejercicio 3 de B02.02.
  const r=labs.replicacion.modelo
  cerca(r.tiempo(4.6e6,1,1000),2300,1e-9,'E. coli');cerca(r.tiempo(249e6,1,50)/86400,28.8,.05,'cromosoma 1');cerca(r.copiado(100,1,1,25),.5,1e-12,'a medias')
  // Expresión: el equilibrio del ejemplo de B02.01 y la solución exacta frente a una integración aparte.
  const e=labs.expresion.modelo,d={b:3,tm:4,k:20,tp:40}
  cerca(e.niveles(d,5000)[0],17.31,.01,'ARN');cerca(e.niveles(d,5000)[1],19980,10,'proteína')
  let m=0,p=0;const h=1e-3;for(let i=0;i<3e5;i++){const on=i*h<200;m+=h*((on?d.b:0)-Math.LN2/d.tm*m);p+=h*(d.k*m-Math.LN2/d.tp*p)}
  cerca(e.niveles(d,300,200)[1]/p,1,2e-3,'tras apagar');cerca(e.niveles({b:1,tm:10,k:1,tp:10},1e4)[1],100/Math.LN2**2,.5,'semividas iguales')
  // Operón: los cuatro casos de la tabla de B02.08 salen en su orden.
  const f=(l,g)=>labs.lac.modelo.actividad({lactosa:l,glucosa:g})
  assert(f(2,0)>5*f(2,5)&&f(2,5)>5*f(0,5)&&f(2,0)>20*f(0,0),'orden de los cuatro medios')
}
