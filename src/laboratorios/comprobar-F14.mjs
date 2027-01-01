// Contrasta los modelos de los laboratorios de estado sólido con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),k=8.617333e-5
  // Polvo: secuencias de cada red, multiplicidades y los ángulos del aluminio que usa la ficha.
  const p=labs['difraccion-polvo'].modelo,N=r=>p.picos(r,.6,.1).slice(0,5).map(x=>x.N);assert.deepEqual([0,1,2,3].map(N),[[1,2,3,4,5],[2,4,6,8,10],[3,4,8,11,12],[3,8,11,16,19]])
  const al=p.picos(2,.40495,.15406);[38.47,44.72,65.1].forEach((x,i)=>cerca(al[i].dos,x,.05,'aluminio'));assert.deepEqual(p.picos(0,1,.1).slice(0,5).map(x=>x.s),[6,12,8,6,24])
  cerca(p.anchura(14.8,.1542,40),.01*180/Math.PI,.002,'Scherrer')
  // Cadena: con masas iguales es la cadena simple plegada; bordes de zona; velocidad del sonido; la amplitud cumple las ecuaciones.
  const c=labs['cadena-atomos'].modelo;for(const x of [.1,.5,.9])cerca(c.w(x,1)[0],2*Math.sin(Math.PI*x/4),1e-9,'masas iguales');cerca(c.w(1,3)[0],Math.sqrt(2/3),1e-9,'borde acústico');cerca(c.w(1,3)[1],Math.SQRT2,1e-9,'borde óptico');cerca(c.w(1e-3,3)[0]/(Math.PI*1e-3),1/Math.sqrt(2*4),1e-6,'sonido')
  for(const r of [0,1]){const w=c.w(.4,2.5)[r],q=c.cociente(.4,2.5,w);cerca(2.5*w*w*q,2*q-2*Math.cos(.2*Math.PI),1e-9,'segunda ecuación');assert(r?q<0:q>0)}
  // Bandas: sin barreras no hay huecos; con ellas los bordes dan cos ka = ±1; con barreras enormes quedan los niveles de una caja.
  const b=labs['bandas-cristal'].modelo;b.bordes(0,4).forEach(([z],i)=>cerca(z,i*Math.PI,1e-6,'electrón libre'));for(const P of [.5,3,20])b.bordes(P,4).forEach(([a,z],i)=>{cerca(b.lado(a,P),i%2?-1:1,1e-9,'principio de banda');cerca(b.lado(z,P),i%2?1:-1,1e-9,'final de banda');for(let j=1;j<20;j++)assert(Math.abs(b.lado(a+(z-a)*j/20,P))<1)})
  cerca(b.bordes(1e6,1)[0][0],Math.PI,1e-4,'caja');cerca(b.energia(Math.PI,1),.37603,1e-5,'caja de 1 nm');{const P=.01,[x,y]=b.bordes(P,2);cerca(b.energia(y[0],1)-b.energia(x[1],1),4*P*.0380998,1e-5,'hueco débil, 2|V|')}
  // Dopado: neutralidad, meseta y límite intrínseco.
  const d=labs['silicio-dopado'].modelo;cerca(d.n(300,1e16)/1e16,1,.01,'meseta');cerca(d.n(700,1e13)/d.ni(700),1,.02,'intrínseco');cerca(d.ni(300),1e10,1,'ni a 300 K');assert(d.n(40,1e16)<1e15)
  // Con ionización total, n = Nd/2 + raíz(Nd²/4 + ni²).
  {const T=500,Nd=1e14,ni=d.ni(T);cerca(d.n(T,Nd)/(Nd/2+Math.hypot(Nd/2,ni)),1,1e-3,'dopaje e intrínseco a la vez')}
  // Célula solar: la corriente total da todos los fotones, el máximo está donde dP/dV = 0 y el óptimo es el de Shockley y Queisser.
  const s=labs['celula-solar'].modelo,rend=(E,T=300,q=1)=>s.maximo(s.JL(E,q),s.J0(E,T),T).P/q;cerca(s.JL(1e-6,1),.1*1000/(k*5778*2.701178),.2,'todos los fotones')
  {const JL=s.JL(1.12,1),J0=s.J0(1.12,300),m=s.maximo(JL,J0,300),v=m.V/(k*300);cerca(J0*Math.exp(v)*(1+v)/(JL+J0),1,1e-5,'máxima potencia')}
  let mejor=0,E0=0;for(let E=.8;E<2;E+=.02)if(rend(E)>mejor){mejor=rend(E);E0=E}assert(mejor>30&&mejor<32&&E0>1.2&&E0<1.4,`óptimo ${mejor} en ${E0}`);assert(rend(1.3,300,100)>rend(1.3)&&rend(1.3,350)<rend(1.3))
  // Histéresis: la rama simulada pasa por la imanación espontánea y salta en el campo coercitivo exacto.
  const h=labs['ciclo-histeresis'].modelo;for(const t of [.3,.6,.9]){const q=h.rama(t,1,2000);cerca(q[1000][1],h.espontanea(t),1e-5,'sin campo');const i=q.findIndex(x=>x[1]<0);cerca(-q[i][0],h.coercitivo(t),.0025,'coercitivo')}assert.equal(h.espontanea(1.2),0);cerca(h.espontanea(.99),Math.sqrt(3*.01),.004,'cerca de Curie')
  // Meissner: bordes, media numérica y los dos límites.
  const m=labs['penetracion-campo'].modelo,l=m.lambda(40,.5);cerca(l,40/Math.sqrt(1-1/16),1e-12,'London');cerca(m.B(100,200,l),1,1e-12,'borde');let S=0;for(let i=0;i<2000;i++)S+=m.B(-100+(i+.5)*.1,200,l)/2000;cerca(S,m.media(200,l),1e-6,'media');assert(m.B(0,1000,40)<1e-4&&m.B(0,20,200)>.99&&m.B(0,500,m.lambda(40,1.05))===1)
}
