// Comprobaciones de los laboratorios de F16: valores conocidos, casos límite y caminos independientes.
export default (labs,assert)=>{
  const m=id=>labs[id].modelo
  const cerca=(a,b,e,t)=>assert(Math.abs(a-b)<=e*Math.abs(b),`${t}: ${a} en vez de ${b}`)
  // Sirio: 2,64 pc y unas 23 veces la luz del Sol.
  const e=m('distancia-a-estrella');cerca(e.pc(379),2.639,.001,'Sirio');cerca(e.soles(e.absoluta(-1.46,e.pc(379),0)),22.9,.01,'luz de Sirio')
  // El Sol consigo mismo, y Betelgeuse.
  const s=m('mapa-de-estrellas');cerca(s.radio(1,5772),1,1e-9,'radio solar');cerca(s.radio(90000,3600),771,.002,'Betelgeuse')
  const v=m('vida-de-estrella');cerca(v.anos(1),1e10,1e-9,'vida del Sol');cerca(v.anos(5),1.789e8,.002,'cinco soles')
  // Enanas blancas: R ∝ M^(-1/3) para masas pequeñas y cero en el límite. Sirio B, 1 masa solar y 0,0081 a 0,0084 soles.
  const r=m('resto-de-estrella');cerca(r.enana(.002)/r.enana(.016),2,.05,'ley de la raíz cúbica');assert(r.enana(1.4399)<.0005,'límite de Chandrasekhar');cerca(r.enana(1.018),.0081,.06,'Sirio B')
  cerca(r.horizonte(10),29.5,.002,'horizonte');assert(r.escape(1.5)>.5&&r.escape(1.5)<.7,'escape de neutrones');assert(r.escape(3)===1,'escape del agujero')
  // Tránsito: Júpiter tapa un 1 %; el área común sale también contando puntos en una rejilla.
  const t=m('transito-de-planeta');cerca(t.tapado(t.k(10.97,1),0),.0101,.01,'Júpiter')
  let n=0;const N=1500,k=.4,z=.9;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=z+k*(2*(i+.5)/N-1),y=k*(2*(j+.5)/N-1);if((x-z)**2+y*y<k*k&&x*x+y*y<1)n++}
  cerca(t.tapado(k,z),n*(2*k/N)**2/Math.PI,.002,'área común')
  cerca(t.eje(365.25,1),1,1e-9,'órbita terrestre');cerca(t.duracion(365.25,1,t.k(1,1),0),13.1,.01,'tránsito de la Tierra')
  // Rotación: lejos y sin halo es kepleriana; con halo, plana.
  const g=m('giro-de-galaxia');cerca(g.v(100,65,0)/g.v(400,65,0),2,.001,'caída kepleriana');cerca(g.v(5000,65,195),195,.01,'curva plana')
  // Universo: fórmulas cerradas de la edad.
  const c=m('historia-del-universo'),tH=c.hubble(67.4)
  cerca(c.edad(67.4,.315,.685),tH*2/(3*Math.sqrt(.685))*Math.asinh(Math.sqrt(.685/.315)),1e-4,'edad del universo')
  cerca(c.edad(67.4,1,0),tH*2/3,1e-4,'solo materia')
  const q=c.curva(67.4,.315,.685,40);cerca(-q[0][0],13.8,.01,'principio de la curva')
  const i=q.reduce((a,b)=>Math.abs(b[0]-10)<Math.abs(a[0]-10)?b:a);cerca(i[1],Math.cbrt(.315/.685)*Math.cbrt(Math.sinh(1.5*Math.sqrt(.685)*(13.796+i[0])/tH)**2),.002,'futuro')
  assert(c.curva(70,3,0,40).at(-1)[1]<.05,'un universo denso se hunde')
  const h=m('helio-primordial');cerca(h.helio(.8,250,878),.249,.003,'helio');cerca(h.neutrones(1e6,0,878),.5,1e-4,'a mucha temperatura, mitad y mitad')
}
