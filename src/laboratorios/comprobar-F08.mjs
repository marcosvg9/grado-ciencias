// Contrasta los modelos de los laboratorios de física estadística con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Maxwell: la probabilidad total es 1, y las tres velocidades del nitrógeno a 300 K son las conocidas.
  const m=labs.maxwell.modelo;for(const [M,T] of [[4,300],[28,1000],[131,50]])cerca(m.encima(0,M,T),1,1e-6,'suma de probabilidades')
  cerca(m.probable(28,300),422,1,'más probable');cerca(m.eficaz(28,300)/m.probable(28,300),Math.sqrt(1.5),1e-12,'cociente');cerca(m.media(28,300),476.3,.5,'media')
  // Parte por encima de la más probable: erfc(1)+2e⁻¹/√π.
  cerca(m.encima(m.probable(28,300),28,300),.157299+2*Math.exp(-1)/Math.sqrt(Math.PI),1e-5,'cola')
  // Cuantos: recuento a mano, suma 1 y media proporcional al número de osciladores.
  const c=labs.cuantos.modelo;cerca(Math.exp(c.lnMultiplicidad(3,4)),15,1e-9,'maneras');cerca(Math.exp(c.lnMultiplicidad(1,9)),1,1e-12,'un oscilador')
  const p=c.reparto(50,100,60);cerca(p.reduce((a,b)=>a+b,0),1,1e-12,'suma');cerca(p.reduce((s,x,i)=>s+i*x,0),20,1e-9,'media proporcional')
  // Sólido: límite clásico, ley T³ de Debye y valor del ejemplo del diamante.
  const s=labs['calor-solido'].modelo;cerca(s.einstein(100),1,1e-4,'límite clásico');cerca(s.debye(50),1,1e-4,'límite clásico');cerca(s.debye(.02)/(4*Math.PI**4/5*.02**3),1,1e-4,'ley T³');cerca(s.einstein(300/1320),.243,1e-3,'diamante');cerca(s.debye(1),.9517,1e-3,'Debye en Θ')
  // Ocupación: el número de partículas es el pedido, y con dos bosones muy fríos están los dos abajo.
  const o=labs.ocupacion.modelo;for(const t of [.1,1,10])for(const tipo of ['fermi','bose'])for(const N of [2,10]){const mu=o.mu(tipo,N,t);let n=0;for(let i=0;i<400;i++)n+=o[tipo](i,mu,t);cerca(n,N,1e-6,`partículas ${tipo} ${t}`)}
  cerca(o.fermi(5,o.mu('fermi',6,.1),.1),1,.01,'último nivel lleno');cerca(o.fermi(6,o.mu('fermi',6,.1),.1),0,.01,'primero vacío');cerca(o.bose(0,o.mu('bose',6,.1),.1),6,.01,'bosones abajo')
  // Cuerpo negro: la integral del espectro da σT⁴, la serie coincide con ella y el máximo cumple la ley de Wien.
  const b=labs['cuerpo-negro'].modelo,T=5772;let I=0,V=0;for(let l=.05;l<200;l*=1.001)I+=Math.PI*b.B(l*1.0005,T)*l*.001
  cerca(I/b.total(T),1,2e-3,'Stefan-Boltzmann');for(let i=0;i<300;i++)V+=Math.PI*b.B(.4005+.001*i,T)*.001
  cerca(b.parte(.4,.7,T),V/b.total(T),1e-4,'parte visible');const l=b.maximo(T);assert(b.B(l,T)>b.B(l*1.002,T)&&b.B(l,T)>b.B(l*.998,T),'máximo de Wien');cerca(b.parte(1e-3,1e5,300),1,1e-5,'todo el espectro')
  // Browniano: coeficiente del ejemplo de Perrin y distancia cuadrática media de muchos caminos.
  const w=labs.browniano.modelo;cerca(w.D(.5,293.15,1),.4294,1e-3,'difusión');let q=0;for(let i=1;i<=4000;i++){const f=w.camino(.5,30,20,i)[20];q+=f[0]**2+f[1]**2}cerca(q/4000,60,4,'cuadrado medio 4Dt')
  // Ising: temperatura de Onsager, energía del estado ordenado y simulaciones a ambos lados de la transición.
  const g=labs.ising.modelo;cerca(g.Tc,2.26919,1e-5,'temperatura crítica');cerca(g.exacta(2),.9113,1e-4,'imanación exacta');cerca(g.energia(new Int8Array(3600).fill(1),60),-2,1e-12,'energía ordenada')
  const frio=g.simula(60,1.8,300,true,1),caliente=g.simula(60,4,300,true,1);cerca(g.iman(frio),g.exacta(1.8),.02,'imanación en frío');assert(Math.abs(g.iman(caliente))<.12,'imanación en caliente')
  // Energía exacta a T = 4 (Onsager): -coth(2K)[1+(2/π)(2tanh²2K-1)K₁(κ)], con la integral elíptica por la media aritmético-geométrica.
  const K=1/4,k=2*Math.sinh(2*K)/Math.cosh(2*K)**2;let u=1,z=Math.sqrt(1-k*k);for(let i=0;i<40;i++)[u,z]=[(u+z)/2,Math.sqrt(u*z)]
  const E=-1/Math.tanh(2*K)*(1+2/Math.PI*(2*Math.tanh(2*K)**2-1)*Math.PI/(2*u));let e=0;for(let i=1;i<=20;i++)e+=g.energia(g.simula(60,4,150,false,i),60)/20;cerca(e,E,.01,'energía en caliente')
}
