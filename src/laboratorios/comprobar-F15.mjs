// Contrasta los modelos de los laboratorios de física nuclear y de partículas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Gota: energías de enlace medidas, núcleos estables y ausencia de desintegración beta en el fondo.
  const g=labs['valle-nuclear'].modelo;cerca(g.B(82,208),1636.4,4,'plomo 208');cerca(g.B(26,56),492.3,6,'hierro 56');cerca(g.B(92,238),1801.7,15,'uranio 238');for(const A of [45,101,125,181,209])assert.equal(g.camino(g.estable(A),A).length,0);assert(Math.abs(g.estable(125)-52)<=1&&Math.abs(g.estable(209)-83)<=1);assert.deepEqual(g.camino(38,101),['beta menos'])
  // Cadena: integra dN/dt paso a paso y compara; el máximo cumple A1 = A2.
  const c=labs['padre-hijo'].modelo;for(const [a,b] of [[66,6],[10,50],[20,20]]){let N1=1,N2=0;const l1=Math.LN2/a,l2=Math.LN2/b,h=.001;for(let i=0;i<30000;i++){const m1=N1-h/2*l1*N1,m2=N2+h/2*(l1*N1-l2*N2);N1-=h*l1*m1;N2+=h*(l1*m1-l2*m2)}cerca(c.A2(30,a,b),l2*N2/l1,1e-5,'hijo');const t=c.maximo(a,b);cerca(c.A1(t,a),c.A2(t,a,b),1e-9,'máximo del hijo')}cerca(c.maximo(65.9,6.01),22.8,.1,'tecnecio')
  // Alfa: la integral WKB numérica coincide con la fórmula y los periodos reales salen con menos de dos órdenes de error en veinticuatro.
  const a=labs['vida-alfa'].modelo;{const Z=90,A=234,Q=4.27,mu=3727.379*A/(A+4),R=a.radio(A),b=2*Z*1.44/Q;let s=0;const n=200000,h=(b-R)/n;for(let i=0;i<n;i++)s+=Math.sqrt(2*mu*(2*Z*1.44/(R+(i+.5)*h)-Q))*h;cerca(a.exponente(Z,A,Q),2*s/197.327,1e-3,'WKB')}
  for(const [n,Z,A,Q,T] of a.reales)cerca(Math.log10(a.periodo(Z,A,Q)),Math.log10(T),2,n)
  // Reactor: integra las dos ecuaciones y compara; con reactividad cero la potencia es constante.
  const r=labs['control-reactor'].modelo;for(const t of [1,50])cerca(r.logn(t,0),0,1e-9,'crítico');for(const x of [.1,.5,-1,1.1]){const ro=x*r.beta,h=1e-5;let n=1,C=r.beta/(r.L*r.lambda);for(let i=0;i<100000;i++){const f=(n,C)=>[(ro-r.beta)/r.L*n+r.lambda*C,r.beta/r.L*n-r.lambda*C],[p,q]=f(n,C),[P,K]=f(n+h/2*p,C+h/2*q);n+=h*P;C+=h*K}cerca(r.logn(1,ro),Math.log10(n),1e-3,'cinética '+x)}
  cerca(1/r.raices(.001)[0],(r.beta-.001)/(r.lambda*.001),3,'periodo aproximado')
  // Protección: el ejemplo de la ficha, el inverso del cuadrado y el grosor que divide entre cien.
  const p=labs['tiempo-distancia-plomo'].modelo;cerca(p.tasa(370,2,0),7.4,1e-9,'ejemplo');cerca(p.tasa(1,3,0)/p.tasa(1,1,0),1/9,1e-12,'distancia');cerca(p.tasa(1,1,Math.log(100)/1.25)/p.tasa(1,1,0),.01,1e-12,'plomo')
  // Pico: la señal integra 18 por fb⁻¹, la media simulada es la esperada y la significación crece con la raíz de los datos.
  const q=labs['pico-de-masa'].modelo;let S=0;for(let m=100;m<160;m+=.01)S+=q.senal(m,2)*.01;cerca(S,18,.01,'señal');cerca(q.significacion(80,2)/q.significacion(20,2),2,1e-12,'raíz');let suma=0,esp=0;for(let s=1;s<=200;s++)suma+=q.datos(1,2,s).reduce((t,x)=>t+x[1],0)/200;for(let i=0;i<30;i++)esp+=2*(q.fondo(101+2*i)+q.senal(101+2*i,2));cerca(suma/esp,1,.01,'Poisson')
  // Neutrinos: el caso de la ficha y el mínimo.
  const n=labs['neutrinos-que-cambian'].modelo;assert(n.cambia(295,.6,2.5e-3,1)>.999);cerca(n.cambia(n.maximo(2,2.4e-3),2,2.4e-3,.9),.9,1e-12,'máximo de cambio');assert.equal(n.cambia(500,1,0,1),0)
}
