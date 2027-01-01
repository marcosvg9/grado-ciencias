// Contrasta los modelos de los laboratorios de orgánica con soluciones exactas y casos conocidos. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const b=labs['giro-butano'].modelo
  cerca(b.E(180),0,1e-9,'anti');cerca(b.E(60),3.8,.01,'gauche');cerca(b.E(120),15,.02,'eclipsada');cerca(b.E(0),20,.01,'metilos eclipsados');cerca(b.E(100),b.E(260),1e-9,'simetría')
  // A 25 °C, cerca del 70 % de la cuenta con tres estados; a temperatura infinita, un tercio.
  cerca(b.anti(298.15),.70,.03,'población anti');cerca(b.anti(1e9),1/3,1e-3,'límite')
  const m=labs['mano-molecular'].modelo
  // L-alanina en proyección de Fischer: COOH arriba, NH₂ a la izquierda, H a la derecha y CH₃ abajo. Es S.
  const fischer=[[0,1,-.5],[-1,0,.5],[1,0,.5],[0,-1,-.5]]
  assert(m.asigna([2,3,0,1],fischer)==='S','L-alanina');assert(m.asigna([2,0,3,1],fischer)==='R','D-alanina')
  assert(m.asigna([0,0,1,2])===null,'grupos repetidos')
  // Cada intercambio de dos grupos cambia la letra.
  const g=[5,3,2,0],uno=m.asigna(g);for(const [i,j] of [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]){const h=[...g];[h[i],h[j]]=[h[j],h[i]];assert(m.asigna(h)!==uno,'intercambio')}
  const f=labs['cadenas-flory'].modelo
  cerca(f.Xn(.99),100,1e-9,'Carothers');cerca(f.Xn(1,.98),99,1e-9,'exceso')
  let n=0,w=0,xn=0,xw=0;for(let x=1;x<20000;x++){const a=f.numero(x,.99),c=f.masa(x,.99);n+=a;w+=c;xn+=a*x;xw+=c*x}
  cerca(n,1,1e-6,'suma en número');cerca(w,1,1e-6,'suma en masa');cerca(xn,100,1e-3,'media');cerca(xw,f.Xw(.99),1e-2,'media en masa')
}
