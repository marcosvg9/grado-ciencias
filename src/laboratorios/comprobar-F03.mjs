// Contrasta los modelos de los laboratorios de dinámica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),rad=Math.PI/180
  // Cuesta: resbala justo al pasar de tan θ = μ, y tirando hay un intervalo en el que sigue quieto.
  const p=labs.plano.modelo,limite=Math.atan(.5)/rad,b={m:10,F:0,mue:.5,muc:.4}
  assert(p.calcular({...b,ang:limite-.01}).quieto&&!p.calcular({...b,ang:limite+.01}).quieto)
  cerca(p.calcular({...b,ang:40}).a,-9.81*(Math.sin(40*rad)-.4*Math.cos(40*rad)),1e-12,'aceleración de bajada')
  const arriba=98.1*(Math.sin(30*rad)+.5*Math.cos(30*rad))
  assert(p.calcular({...b,ang:30,F:arriba-.01}).quieto&&p.calcular({...b,ang:30,F:arriba+.01}).a>0)
  for(const F of [0,40,90,150]){const s=p.calcular({...b,ang:30,F});cerca(F-98.1*Math.sin(30*rad)+s.roz,10*s.a,1e-9,'segunda ley')}
  // Choques: el ejercicio 6 de F03.06, el de los vagones, y las leyes de conservación en casos variados.
  const c=labs.choques.modelo,s=c.chocar({m1:1,m2:2,v1:6,v2:0,e:1})
  cerca(s.u1,-2,1e-12,'rebote');cerca(s.u2,4,1e-12,'segundo');cerca(s.antes,s.despues,1e-12,'energía')
  cerca(c.chocar({m1:10,m2:15,v1:4,v2:0,e:0}).u1,1.6,1e-12,'vagones')
  for(const [m1,m2,v1,v2,e] of [[2,5,4,-3,.5],[7,1,4,2,.9],[3,3,4,-4,0]]){
    const r=c.chocar({m1,m2,v1,v2,e})
    cerca(m1*r.u1+m2*r.u2,m1*v1+m2*v2,1e-12,'momento');cerca(r.u2-r.u1,e*(v1-v2),1e-12,'restitución');assert(r.despues<=r.antes)
  }
  // Rodadura: la esfera del ejercicio 5 de F03.08 y el ángulo límite del cilindro del 6.
  const o=labs.rodadura.modelo,lim=Math.atan(.9)/rad
  cerca(o.acelerar(.4,30,1).a,3.504,.001,'esfera')
  assert(o.acelerar(.5,lim-.01,.3).rueda&&!o.acelerar(.5,lim+.01,.3).rueda)
  cerca(o.acelerar(.5,lim-1e-6,.3).a,o.acelerar(.5,lim+1e-6,.3).a,1e-5,'continuidad al empezar a deslizar')
  // Órbitas: tras un periodo vuelve al principio, en medio está en el afelio, y se conservan E y L.
  const k=labs.orbitas.modelo
  for(const f of [.6,1,1.2]){
    const e=k.elementos(f),t=k.seguir({f,tiempo:e.T}),m=k.seguir({f,tiempo:e.T/2})
    cerca(t.x,1,.002,'cierra en x');cerca(t.y,0,.02,'cierra en y');cerca(m.x,-(2*e.a-1),.002,'punto opuesto')
    cerca(t.x*t.vy-t.y*t.vx,f,1e-6,'momento angular');cerca((t.vx**2+t.vy**2)/2-1/Math.hypot(t.x,t.y),e.E,1e-4,'energía')
  }
  assert(k.elementos(1.41).E<0&&k.elementos(1.42).E>0)
  // Con extra/r³ la órbita gira: el ángulo entre dos pasos por el punto más alejado es 2π/√(1-extra/f²).
  const extra=.05,f=.8,u=k.seguir({f,extra,tiempo:7,paso:.0005}).puntos
  let ang=0,previo=0,max=null
  for(let i=1;i<u.length-1;i++){
    const a=Math.atan2(u[i][1],u[i][0]);let d=a-previo;if(d<-Math.PI)d+=2*Math.PI;ang+=d;previo=a
    const R=j=>Math.hypot(...u[j]);if(max===null&&ang>5&&R(i)>R(i-1)&&R(i)>=R(i+1))max=ang
  }
  cerca(max,2*Math.PI/Math.sqrt(1-extra/f**2),.03,'giro del eje')
  // Giro libre: se conservan la energía y el momento angular, y solo es inestable el eje intermedio.
  const g=labs.ejes.modelo,I=[1,2,3],de=(i,x=.001)=>[0,1,2].map(j=>j===i?5:x)
  for(const i of [0,1,2]){
    const l=g.girar({I,w0:de(i),T:15}),w=l.at(-1).slice(1)
    cerca(g.energia(I,w),g.energia(I,de(i)),1e-5,'energía de giro');cerca(g.momento(I,w),g.momento(I,de(i)),1e-5,'módulo de L')
    assert.equal(l.some(q=>q[i+1]<0),i===1,`eje ${i+1}`)
  }
  // Crecimiento exponencial al principio, con la tasa que da la ecuación linealizada: 5·√(1/3).
  // Se mide entre 3 y 4 s, cuando la parte de la desviación que decae ya no cuenta.
  const l=g.girar({I,w0:de(1,1e-7),T:4}),en=t=>l.reduce((m,q)=>Math.abs(q[0]-t)<Math.abs(m[0]-t)?q:m)
  cerca(Math.log(en(4)[1]/en(3)[1])/(en(4)[0]-en(3)[0]),5*Math.sqrt(1/3),.01,'tasa de crecimiento')
}
