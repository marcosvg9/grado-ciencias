// Contrasta los modelos de los laboratorios de relatividad con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Gemelos: 10 y 6 años a 4 años luz y 0,8 c; el «ahora» terrestre del viajero empieza y acaba bien y salta al dar la vuelta.
  const g=labs.gemelos.modelo;cerca(g.tierra(4,.8),10,1e-12,'Tierra');cerca(g.nave(4,.8),6,1e-12,'nave');cerca(g.ahora(4,.8,0),0,1e-12,'salida');cerca(g.ahora(4,.8,6),10,1e-12,'llegada');cerca(g.ahora(4,.8,3+1e-9)-g.ahora(4,.8,3-1e-9),6.4,1e-6,'salto')
  // Suceso: el intervalo no cambia, la inversa deshace el cambio y la simultaneidad llega con b = ct/x.
  const s=labs.suceso.modelo;for(const b of [-.9,-.3,.5,.88])for(const [x,t] of [[3,1],[1,-4],[2,2]]){const [X,T]=s.transforma(x,t,b);cerca(s.intervalo(X,T),s.intervalo(x,t),1e-9,'intervalo');const [u,v]=s.transforma(X,T,-b);cerca(u,x,1e-9,'inversa');cerca(v,t,1e-9,'inversa')}
  cerca(s.transforma(4,2,.5)[1],0,1e-12,'simultaneidad')
  // Doppler: el doble al alejarse a 0,6 c, el semáforo de la ficha y el caso transversal.
  const d=labs['doppler-luz'].modelo;cerca(d.recibida(500,-.6),1000,1e-9,'alejamiento');cerca(d.recibida(650,.2013),530,.1,'semáforo');cerca(d.recibida(500,.6,90),625,1e-9,'transversal');cerca(d.recibida(500,.6,180),d.recibida(500,-.6),1e-9,'ángulo')
  for(let l=300;l<900;l+=7)assert(!/NaN/.test(d.color(l)),'color')
  // Tope: el protón de 6,8 TeV queda a 2,85 m/s de c y a baja energía se recupera Newton.
  const t=labs.tope.modelo,m=t.masas[2];cerca(t.falta(6.8e6-m,m)*299792458,2.854,.002,'protón');cerca(t.beta(1e-3,m)/t.newton(1e-3,m),1,1e-5,'Newton');cerca(1-t.beta(50,105),t.falta(50,105),1e-12,'resta')
  // Perihelio: valor exacto en la órbita circular, límite de campo débil y Mercurio, 43" por siglo.
  const p=labs.perihelio.modelo;cerca(p.giro(12,0),2*Math.PI*(Math.SQRT2-1),1e-9,'circular');cerca(p.giro(2000,.3)/p.aproximado(2000),1,3e-3,'campo débil')
  const M=1.3271e20/299792458**2,P=5.791e10*(1-.2056**2)/M;cerca(p.aproximado(P)*36525/87.97*206265,42.98,.03,'Mercurio')
  const c=p.camino(40,.5,1),f=c.at(-1);cerca(Math.hypot(...f),20/1.5,1e-9,'vuelve a la distancia mínima');cerca(Math.atan2(f[1],f[0]),p.giro(40,.5),1e-3,'giro del camino')
  // Luz: el rayo cae por debajo del valor crítico, escapa por encima, y de lejos se desvía 2r_s/b más su corrección de segundo orden.
  const l=labs['luz-agujero'].modelo;cerca(l.critico,2.59808,1e-5,'crítico');assert(l.rayo(2.59).cae&&!l.rayo(2.61).cae,'captura');const b=200;cerca(l.rayo(b,.001).desvio,2/b+15*Math.PI/(16*b*b),3e-6,'desvío lejano')
  // Relojes: GPS y altura en la que los dos efectos se anulan, medio radio terrestre.
  const o=labs['reloj-orbita'].modelo;cerca(o.total(20189),38.5,.1,'GPS');cerca(o.total(o.R/2000),0,1e-9,'compensación');cerca(o.total(400),-24.7,.1,'estación espacial')
}
