// Contrasta los modelos de los laboratorios de mecánica analítica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),g=9.80665
  const paso=(f,s,h)=>{const m=(a,b,c)=>a.map((v,i)=>v+c*b[i]),a=f(s),b=f(m(s,a,h/2)),c=f(m(s,b,h/2)),d=f(m(s,c,h));return s.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))}
  const mueve=(f,s,T,n)=>{for(let i=0;i<n;i++)s=paso(f,s,T/n);return s}
  // Aro: el ejemplo de F05.03, equilibrio donde la aceleración es cero y conservación de h.
  const a=labs.aro.modelo,w=4*Math.PI;cerca(a.critica(.1)*30/Math.PI,94.6,.1,'giro crítico');const e=a.equilibrio(w,.1);cerca(e*180/Math.PI,51.6,.1,'equilibrio');cerca(a.f(w,.1)([e,0])[1],0,1e-9,'aceleración');assert.equal(a.equilibrio(5,.1),0)
  cerca(a.h(mueve(s=>a.f(w,.1)(s),[.3,1],3,6000),w,.1),a.h([.3,1],w,.1),1e-8,'h')
  // Acción: la fórmula coincide con la integral numérica, y la caída libre es el mínimo.
  const s=labs.accion.modelo
  for(const [x,b,T] of [[3,.5,2],[6,-1,1.3]]){let S=0;const n=20000;for(let i=0;i<n;i++){const t=(i+.5)*T/n;S+=(2*(s.v(t,x,b,T)**2/2-g*s.y(t,x,b,T)))*T/n}cerca(S,s.S(x,b,T,2),1e-5,'acción')}
  cerca(s.S(g/2,0,2,1),-g*g/3,1e-9,'acción mínima');for(const [x,b] of [[g/2+.1,0],[g/2-.1,0],[g/2,.1]])assert(s.S(x,b,2,1)>s.S(g/2,0,2,1),'hay una acción menor')
  // Fuerzas centrales: Bertrand, casi circulares y energía.
  const c=labs.centrales.modelo;for(const v of [.5,.8,1.2]){cerca(c.avance(-1,v),360,.05,'Kepler');cerca(c.avance(2,v),180,.05,'muelle')}
  cerca(c.avance(1,.96),360/Math.sqrt(3),.2,'casi circular');cerca(c.energia(mueve(c.f(-.5),[1,0,0,.8],20,8000),-.5),c.energia([1,0,0,.8],-.5),1e-7,'energía')
  assert(!Number.isFinite(c.avance(-1,1.5)),'con velocidad de escape no vuelve')
  // Péndulos acoplados: el ejemplo de F05.07, y la suma de modos cumple las ecuaciones aunque sean distintos.
  const p=labs.acoplados.modelo,m=p.modos(1,1,.25,.5);cerca(m[0].w,Math.sqrt(g),1e-9,'conjunto');cerca(m[1].w,Math.sqrt(g+1),1e-9,'enfrentado');cerca(p.x(Math.PI/(m[1].w-m[0].w),m,1)[0],0,1e-9,'se para')
  const q=p.modos(.8,1.1,2,.5),h=1e-3,t=1.7,X=u=>p.x(u,q,1),[x1,x2]=X(t);cerca((X(t+h)[0]-2*x1+X(t-h)[0])/h**2,-g/.8*x1-4*(x1-x2),1e-3,'ecuación 1');cerca((X(t+h)[1]-2*x2+X(t-h)[1])/h**2,-g/1.1*x2-4*(x2-x1),1e-3,'ecuación 2');cerca(X(0)[0],1,1e-12,'inicio');cerca(X(0)[1],0,1e-12,'inicio')
  const suelto=p.modos(1,1.5,0,.5);cerca(p.x(2,suelto,1)[0],Math.cos(2*Math.sqrt(g)),1e-9,'sin muelle');cerca(p.x(2,suelto,1)[1],0,1e-9,'sin muelle');cerca(p.x(2,p.modos(1,1,0,.5),1)[0],Math.cos(2*Math.sqrt(g)),1e-9,'iguales y sin muelle')
  // Espacio de fases: energía constante sin rozamiento y decreciente con él.
  const f=labs.fases.modelo;cerca(f.H(mueve(f.f(0),[0,1.5],30,1200)),f.H([0,1.5]),1e-6,'energía');assert(f.H(mueve(f.f(.1),[0,1.5],30,1200))<f.H([0,1.5]))
  // Péndulo doble: energía, y los dos modos de F05.07 en pequeñas oscilaciones, ω² = (2 ± √2)·g/ℓ.
  const d=labs.doble.modelo,i=[2,2,0,0];cerca(d.energia(mueve(d.f,i,10,4000)),d.energia(i),1e-3,'energía del péndulo doble')
  for(const k of [1,-1]){const A=1e-5,W=Math.sqrt((2-k*Math.SQRT2)*g),z=mueve(d.f,[A,k*Math.SQRT2*A,0,0],1,1000);cerca(z[0]/A,Math.cos(W),1e-5,'modo del péndulo doble')}
}
