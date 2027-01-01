// Contrasta los modelos de los laboratorios de química analítica con soluciones exactas y casos conocidos. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const c=labs['recta-calibrado'].modelo
  // Sin ruido ni curvatura se recupera la recta exacta. Con datos a mano: (0,1),(1,3),(2,4),(3,8) da 2,2x + 0,7.
  const e=c.ajuste(c.puntos(10,0,0));cerca(e.b,.05,1e-12,'pendiente');cerca(e.a,0,1e-12,'ordenada');cerca(e.r2,1,1e-12,'r²')
  const f=c.ajuste([[0,1],[1,3],[2,4],[3,8]]);cerca(f.b,2.2,1e-12,'pendiente a mano');cerca(f.a,.7,1e-12,'ordenada a mano');cerca(f.s,Math.sqrt(1.8/2),1e-12,'residuos')
  // En el centro de la recta la incertidumbre es la menor: s/b·√(1/m + 1/n).
  cerca(c.leer(f,f.my)[1],f.s/f.b*Math.sqrt(1.25),1e-12,'centro');assert(c.leer(f,f.my+1)[1]>c.leer(f,f.my)[1],'extremo')
  const p=labs['dos-picos'].modelo,t=p.tiempos(1e4,1.1,5)
  // La definición con anchuras y la ecuación de Purnell coinciden si los dos picos tienen casi la misma anchura.
  cerca((t.t2-t.t1)/t.w2,p.Rs(1e4,1.1,5),1e-9,'resolución');cerca(p.Rs(6806,1.1,4),1.5,1e-3,'platos del ejercicio')
  let s=0;for(let x=0;x<12;x+=.001)s+=p.campana(x,t.t2,t.w2,2)*.001;cerca(s,2,1e-6,'área')
  const i=labs['huella-isotopos'].modelo
  for(const q of [{C:30,Cl:2,Br:1,S:1}])cerca(i.patron(q).reduce((a,b)=>a+b,0),1,1e-9,'suma')
  const cl=i.patron({Cl:1}),br=i.patron({Br:2}),c10=i.patron({C:10});cerca(cl[2]/cl[0],.32,.001,'cloro');cerca(br[2]/br[0],1.946,.002,'dos bromos');cerca(c10[1]/c10[0],.1082,1e-4,'diez carbonos')
  const v=labs['vecinos-rmn'].modelo,cuatro=v.lineas(3,7,0,0)
  assert(cuatro.length===4,'cuarteto');cerca(cuatro[1][1]/cuatro[0][1],3,1e-12,'1:3');cerca(cuatro[1][0]-cuatro[0][0],7,1e-6,'J')
  assert(v.lineas(1,16,1,6).length===4&&v.lineas(1,7,1,7).length===3&&v.lineas(0,7,0,7).length===1,'dobletes')
  cerca(v.lineas(6,7,3,5).reduce((a,b)=>a+b[1],0),1,1e-12,'área')
}
