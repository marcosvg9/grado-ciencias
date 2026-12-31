// Contrasta los modelos de los laboratorios de estructura atómica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Espectro: la línea roja con la masa real del protón, y la equivalencia entre He+ y H.
  const s=labs['espectro-hidrogeno'].modelo
  cerca(s.linea({Z:1,n1:2,n2:3,M:1836.15}),656.47,.01,'H alfa en el vacío')
  cerca(s.linea({Z:2,n1:4,n2:6}),s.linea({Z:1,n1:2,n2:3}),1e-9,'He+ 6→4 y H 3→2')
  cerca(s.limite({Z:1,n1:1}),91.127,.001,'límite de Lyman')
  assert.deepEqual([3,4,5,6].map(n2=>s.zona(s.linea({Z:1,n1:2,n2}))),Array(4).fill('visible'))
  // Isótopos: suman uno, siguen la binomial y dan las masas atómicas de la tabla.
  const p=labs.isotopos.modelo
  cerca(p.calcular(3,2).reduce((a,b)=>a+b),1,1e-12,'suma')
  ;[.574,.367,.0588].forEach((x,i)=>cerca(p.calcular(2,0)[i],x,.0006,'cloro molecular'))
  cerca(p.media(p.CL),35.453,.002,'masa del cloro');cerca(p.media(p.BR),79.904,.002,'masa del bromo')
  // Slater: los valores de la ficha Q01.06, y el recuento de electrones en todos los elementos.
  const q=labs.slater.modelo,z=(Z,n,l)=>Z-q.sigma(Z,n,l)
  for(const [Z,n,l,v] of [[30,4,0,4.35],[30,3,2,8.85],[8,2,1,4.55],[26,3,2,6.25],[26,4,0,3.75],[17,3,1,6.1],[11,3,0,2.2],[2,1,0,1.7]])cerca(z(Z,n,l),v,1e-9,'Slater '+Z)
  for(let Z=1;Z<=54;Z++)assert.equal(q.configuracion(Z).reduce((a,o)=>a+o.e,0),Z)
  for(const [Z,n] of [[7,3],[8,2],[24,6],[26,4],[29,1],[46,0],[54,0]])assert.equal(q.desapareados(Z),n,'desapareados '+Z)
  // Radial: normalización, fórmulas cerradas de la ficha Q01.04 y distancia media por integración.
  const f=labs.radial.modelo
  for(const [n,l] of [[1,0],[2,0],[2,1],[3,0],[3,2],[4,1],[4,3]]){
    cerca(f.dentro(n,l,1,100),1,1e-5,`norma ${n},${l}`)
    let m=0;const h=.02;for(let r=h/2;r<100;r+=h)m+=r*f.P(n,l,1,r)*h
    cerca(m,f.media(n,l,1),1e-3,`media ${n},${l}`)
  }
  cerca(f.dentro(1,0,1,1.5),1-Math.exp(-3)*8.5,1e-9,'1s hasta 1,5');cerca(f.P(2,0,1,3),9*1*Math.exp(-3)/8,1e-9,'2s')
}
