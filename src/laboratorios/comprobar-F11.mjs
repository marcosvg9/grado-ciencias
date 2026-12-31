// Contrasta los modelos de los laboratorios de electromagnetismo con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),h=1e-4
  // Dos cargas: una sola da Coulomb, el campo es el gradiente del potencial, y se anula donde debe.
  const q=labs.cargas.modelo
  cerca(q.campo(2,0,2,1,0).E,8.98755*2/4,1e-9,'Coulomb');cerca(q.campo(2,2,2,0,0).E,0,1e-9,'centro');cerca(q.campo(2,-2,2,0,.7).V,0,1e-9,'plano medio')
  cerca(q.campo(4,-1,1,1.5,0).E,0,1e-9,'punto de campo cero')
  for(const [x,y] of [[.3,.7],[-1.8,.2]]){const c=q.campo(3,-1.5,2,x,y),V=(a,b)=>q.campo(3,-1.5,2,a,b).V;cerca(c.Ex,-(V(x+h,y)-V(x-h,y))/(2*h),1e-4,'gradiente');cerca(c.Ey,-(V(x,y+h)-V(x,y-h))/(2*h),1e-4,'gradiente')}
  // Las líneas del dipolo acaban en la carga contraria. En el plano se conserva q1·cos a1 + q2·cos a2 a lo largo de cada una.
  const l=q.linea(2,-2,2,-1+.09*Math.cos(1),.09*Math.sin(1),1),inv=([x,y])=>2*(x+1)/Math.hypot(x+1,y)-2*(x-1)/Math.hypot(x-1,y)
  const fin=l[l.length-1];assert(Math.hypot(fin[0]-1,fin[1])<.06,'la línea no llega a la otra carga');for(const p of l.slice(0,-3))cerca(inv(p),inv(l[0]),.01,'línea de campo')
  for(const s of q.equipotencial(3,-1.5,2,10,5.5,3))for(const p of s){const c=q.campo(3,-1.5,2,...p);cerca(c.V,10,Math.max(.3,.03*c.E),'equipotencial')}
  // Condensador: continuidad, 63 % tras RC, y la fuente paga lo guardado más el calor.
  const c=labs.rc.modelo,a=[9,47e3,1e-4,25];cerca(c.v(4.7,...a),9*(1-1/Math.E),1e-9,'RC');cerca(c.v(25,...a),c.v(25+1e-9,...a),1e-6,'continuidad')
  for(const t of [3,40])cerca(c.i(t,...a),1e-4*(c.v(t+h,...a)-c.v(t-h,...a))/(2*h),1e-10,'corriente')
  for(const t1 of [1,7,50]){const e=c.energia(9,47e3,1e-4,t1);cerca(e.guarda+e.calor,e.fuente,1e-12,'energía')}
  // Protón: la fórmula cumple F = q(E + v×B), y va recto si v = E/B.
  const z=labs.lorentz.modelo,dt=1e-12
  for(const [v,E,B] of [[1e5,0,.1],[2e5,8e3,.2]])for(const t of [1e-7,5e-7]){const p=z.en(t,v,E,B),s=z.en(t+dt,v,E,B),r=z.en(t-dt,v,E,B),w=z.QM;cerca((s.vx-r.vx)/(2*dt)/(w*B*v),p.vy/v,1e-4,'eje x');cerca((s.vy-r.vy)/(2*dt)/(w*B*v),(E/B-p.vx)/v,1e-4,'eje y');cerca((s.x-r.x)/(2*dt)/v,p.vx/v,1e-4,'velocidad')}
  cerca(z.en(1e-6,2e4,2e3,.1).y,0,1e-12,'selector')
  // Bobina: espira en el límite corto, solenoide en el largo, y ley de Ampère a lo largo de todo el eje.
  const b=labs.bobina.modelo,m0=4e-7*Math.PI
  cerca(b.B(.1,1,1e-5,.1,2)*1e6,4.4429,1e-3,'espira');cerca(b.B(0,1e4,10,.01,1)/b.larga(1e4,10,1),1,1e-5,'solenoide')
  let S=0;for(let x=-200;x<200;x+=.01)S+=b.B(x+.005,400,.3,.03,2)*.01;cerca(S/(m0*800),1,1e-4,'Ampère')
  // Imán: el voltaje es menos la derivada del flujo, con el pico a medio radio, y cada pulso suma N veces el flujo.
  const g=labs.iman.modelo
  for(const t of [-.02,.004,.03])cerca(g.fem(t,1,.02,200,1),-200*(g.flujo(t+1e-6,1,.02)-g.flujo(t-1e-6,1,.02))/2e-6,1e-7,'Faraday')
  assert(g.fem(.01,1,.02,1,1)>g.fem(.0101,1,.02,1,1)&&g.fem(.01,1,.02,1,1)>g.fem(.0099,1,.02,1,1),'pico')
  // RLC: el motor del ejemplo de F11.09 (con un condensador enorme) y la resonancia.
  const r=labs.rlc.modelo,k=r.en(50,30,.127,1e6,230);cerca(k.I,4.607,2e-3,'motor');cerca(k.P,636.8,.5,'potencia')
  const f0=r.f0(.025,1e-5),e=r.en(f0,20,.025,1e-5,10);cerca(e.phi,0,1e-9,'resonancia');cerca(e.I*e.XL/10,r.Q(20,.025,1e-5),1e-9,'sobretensión')
  // Antena: media onda con 73,1 Ω y directividad 1,64; muy corta, 1,5; una onda entera, 199 Ω.
  const n=labs.antena.modelo;cerca(n.datos(.5).R,73.13,.02,'media onda');cerca(n.datos(.5).D,1.641,1e-3,'directividad');cerca(n.datos(.01).D,1.5,1e-3,'dipolo corto');cerca(n.datos(1).R,199.1,.2,'onda entera')
}
