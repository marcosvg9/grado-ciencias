// Contrasta los modelos de los laboratorios de física cuántica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Fotoeléctrico: el ejemplo de la ficha, el umbral y la independencia entre frenado e intensidad.
  const f=labs.fotoelectrico.modelo;cerca(f.energia(400,2.28),.8196,1e-4,'sodio');assert.equal(f.corriente(1,700,2.28,2),0);for(const I of [.5,2]){assert.equal(f.corriente(-.82,400,2.28,I),0);assert(f.corriente(-.81,400,2.28,I)>0)}
  // Doble rendija: ceros con visibilidad uno, ninguna franja con visibilidad cero e impactos repartidos según la densidad.
  const d=labs['electron-a-electron'].modelo;cerca(d.P(.5,4,1),0,1e-12,'franja oscura');cerca(d.P(0,4,1),1,1e-12,'centro');cerca(d.P(.5,4,0)/d.P(0,4,0),(Math.sin(Math.PI/8)/(Math.PI/8))**2,1e-12,'sin franjas')
  const q=d.impactos(20000,4,1,3);let num=0,tot=0;for(let x=-5;x<5;x+=.001){const p=d.P(x,4,1);tot+=p;if(Math.abs(x)<.25)num+=p}cerca(q.filter(([x])=>Math.abs(x)<.25).length/20000,num/tot,.012,'impactos centrales')
  // Pozo: los niveles cumplen la ecuación de empalme, el número es el correcto y con paredes altas se llega a n²h²/8mL².
  const w=labs['pozo-cuantico'].modelo,c=.0380998212;for(const [L,V] of [[1,5],[.2,.5],[3,10]]){const E=w.niveles(L,V);assert.equal(E.length,Math.ceil(L*Math.sqrt(V/c)/Math.PI));E.forEach((e,i)=>{const k=Math.sqrt(e/c),g=Math.sqrt((V-e)/c),z=k*L/2;cerca(i%2?k*Math.cos(z)+g*Math.sin(z):k*Math.sin(z)-g*Math.cos(z),0,1e-6,'empalme')})}
  cerca(w.niveles(1,1e6)[0],w.infinito(1,1),2e-3,'paredes altas');cerca(w.infinito(1,1),.37603,1e-5,'caja de 1 nm')
  // Túnel: ejemplo de la ficha, caso E = V/2 con κa = 1, continuidad en E = V y resonancia con transmisión total.
  const t=labs.tunel.modelo;cerca(t.T(1,3,.5)/(32/9*Math.exp(-2*Math.sqrt(2/c)*.5)),1,2e-3,'barrera gruesa');cerca(t.T(.5,1,Math.sqrt(c/.5)),1/(1+Math.sinh(1)**2),1e-12,'κa = 1');cerca(t.T(1-1e-7,1,.3),t.T(1,1,.3),1e-5,'continuidad');cerca(t.T(1+c*(Math.PI/.5)**2,1,.5),1,1e-12,'resonancia')
  // Filtros: ninguno, un cuarto y el límite de muchos.
  const p=labs.filtros.modelo;cerca(p.pasan(0,90),0,1e-12,'cruzados');cerca(p.pasan(1,90),.25,1e-12,'uno a 45');cerca(p.pasan(9999,90),1,3e-4,'muchos')
  // Orbitales: normalización radial y angular, distancia media exacta y ortogonalidad.
  const o=labs.orbitales.modelo,I=(g,b=90,n=9000)=>{const h=b/n;let s=g(0)+g(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*g(i*h);return s*h/3}
  for(const [nombre,n,l] of o.lista){cerca(I(r=>(r*o.R(n,l,r))**2),1,1e-6,'norma '+nombre);cerca(I(r=>r*(r*o.R(n,l,r))**2),o.media(n,l),1e-5,'media '+nombre);cerca(I(x=>2*Math.PI*o.Y(l,x-1)**2,2,2000),1,1e-9,'parte angular '+nombre)}
  cerca(I(r=>r*r*o.R(1,0,r)*o.R(3,0,r)),0,1e-7,'ortogonalidad');cerca(I(r=>(r*o.R(1,0,r))**2,1),1-5*Math.exp(-2),1e-9,'dentro del radio de Bohr')
  // Bell: máximo de Tsirelson, cota clásica exacta para la pareja con plan y simulación de las dos.
  const b=labs.bell.modelo,A=[0,45,22.5,67.5];cerca(b.S(...A),2*Math.SQRT2,1e-12,'máximo');let m=0;for(let x=0;x<180;x+=7.5)for(let y=0;y<180;y+=7.5)for(let z=0;z<180;z+=7.5)m=Math.max(m,Math.abs(b.S(0,x,y,z)));cerca(m,2*Math.SQRT2,1e-9,'cota de Tsirelson')
  cerca(b.simula(A,40000,false,1).S,2*Math.SQRT2,.03,'simulación cuántica');cerca(b.simula(A,40000,true,2).S,2,.03,'simulación con plan')
}
