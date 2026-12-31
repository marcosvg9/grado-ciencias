// Contrasta los modelos de los laboratorios de estados y disoluciones con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Van der Waals: punto crítico, valores publicados del equilibrio reducido y áreas iguales por suma numérica.
  const w=labs.isotermas.modelo
  cerca(w.p(1,1),1,1e-12,'crítico');assert(w.equilibrio(1.01)===null,'sin líquido')
  for(const [t,p,l,g] of [[.9,.6470,.6034,2.3488],[.8,.3834,.5174,4.1725]]){
    const e=w.equilibrio(t);cerca(e.p,p,.0005,'presión '+t);cerca(e.l,l,.001,'líquido '+t);cerca(e.g,g,.01,'vapor '+t)
    let s=0;const n=20000,h=(e.g-e.l)/n;for(let k=0;k<n;k++)s+=(w.p(e.l+(k+.5)*h,t)-e.p)*h
    cerca(s,0,1e-5,'áreas iguales')
  }
  // Bragg: ángulos del cobre y del hierro, y reglas de ausencia.
  const d=labs.difraccion.modelo,cu=d.picos(2,361.49),fe=d.picos(1,286.65)
  ;[43.3,50.4,74.1].forEach((x,i)=>cerca(cu[i].dos,x,.1,'cobre'));[44.7,65.0,82.3].forEach((x,i)=>cerca(fe[i].dos,x,.1,'hierro'))
  assert.deepEqual(d.picos(0,600).slice(0,7).map(x=>x.s),[1,2,3,4,5,6,8],'simple');assert.deepEqual(d.picos(1,600).slice(0,4).map(x=>x.s),[2,4,6,8],'cuerpo');assert.deepEqual(d.picos(2,600).slice(0,5).map(x=>x.s),[3,4,8,11,12],'caras')
  // Destilación: curva inversa, número de escalones frente a Fenske.
  const q=labs.destilacion.modelo
  cerca(q.liquido(q.vapor(.3,2.5),2.5),.3,1e-12,'inversa');cerca(q.fenske(.01,.99,2.5),10.03,.01,'Fenske')
  for(const a of [1.1,2.5,6])assert(q.escalones(.1,.95,a).n===Math.ceil(q.fenske(.1,.95,a)),'escalones '+a)
  // Coligativas: ejercicio de Q04.09 (10 g de NaCl) y sacarosa 1 mol/kg.
  const c=labs.coligativas.modelo
  cerca(c.calcular(1,10).hierve-100,.175,.001,'pasta');cerca(c.calcular(0,342.3).congela,-1.86,1e-9,'azúcar')
}
