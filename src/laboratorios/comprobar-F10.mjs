// Contrasta los modelos de los laboratorios de óptica con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`),G=Math.PI/180
  // Refracción: los ejemplos de F10.02, y la energía repartida entre reflejo y transmisión.
  const r=labs.refraccion.modelo
  cerca(r.calcular(1.333,1,30).refractado,41.8,.05,'Snell');cerca(r.calcular(1.333,1,0).critico,48.6,.05,'ángulo límite');assert.equal(r.calcular(1.333,1,50).refractado,null)
  cerca(r.calcular(1,1.5,0).Rs,.04,1e-12,'reflexión de frente');cerca(r.calcular(1,1.5,r.calcular(1,1.5,0).brewster).Rp,0,1e-12,'Brewster')
  for(const [a,b,g] of [[1,1.5,40],[1.5,1,30],[1,2.42,80]]){
    const s=r.calcular(a,b,g),c1=Math.cos(g*G),c2=Math.cos(s.refractado*G),ts=2*a*c1/(a*c1+b*c2),tp=2*a*c1/(b*c1+a*c2),k=b*c2/(a*c1)
    cerca(s.Rs+k*ts*ts,1,1e-12,'energía s');cerca(s.Rp+k*tp*tp,1,1e-12,'energía p')
  }
  // Lente: el ejemplo del proyector y los casos especiales.
  const l=labs.lente.modelo;cerca(l.imagen(15,10).s,-30,1e-9,'imagen virtual');cerca(l.imagen(15,10).m,3,1e-9,'aumento');cerca(l.imagen(20,40).m,-1,1e-12,'2f');assert.equal(l.imagen(12,12).s,Infinity)
  for(const s of [5,20,50])assert(l.imagen(-10,s).s<0,'una lente divergente no da imagen real')
  // Espejo: se sigue un rayo con la ley de la reflexión, sin usar la fórmula.
  const e=labs.espejo.modelo
  for(const h of [5,60,110]){const R=200,z=R-Math.sqrt(R*R-h*h),nz=(R-z)/R,ny=-h/R,d=-1*nz,uz=-1-2*d*nz,uy=-2*d*ny;cerca(z+uz*(-h/uy),e.esfera(h,R),1e-9,'rayo reflejado')
    // Altura del rayo en el plano focal paraxial.
    cerca(Math.abs(h+uy*(100-z)/uz),e.mancha(h,R),1e-9,'mancha')}
  cerca(e.esfera(1,200),100,.01,'foco paraxial')
  // Lámina: ceros y máximos en su sitio, y el blanco de referencia sale blanco.
  const j=labs.lamina.modelo;cerca(j.R(310,2*1.33*310/2,1.33),0,1e-12,'anulación')
  const rr=((.33)/(2.33))**2;cerca(j.R(310,2*1.33*310/1.5,1.33),4*rr/(1+rr)**2,1e-12,'refuerzo');assert(j.R(1,550,1.33)<1e-4)
  j.color(()=>1).forEach(c=>assert(c>=253,'blanco: '+c));const [R,V,A]=j.color(x=>x>600?1:0,2);assert(R>V&&V>=A,'rojo')
  const v=j.color(x=>j.R(310,x,1.33),12);assert(v[1]>v[0]&&v[1]>v[2],'la pompa de 310 nm es verde: '+v)
  // Rendijas: Young, el primer mínimo de una rendija y una suma directa de ondas.
  const s=labs.rendijas.modelo;cerca(s.I(2*.63/Math.sqrt(100**2-.63**2),.63,20,100,2,2),(Math.sin(.2*Math.PI)/(.2*Math.PI))**2,1e-6,'primer máximo');cerca(s.I(2*.63/Math.sqrt(400-.63**2),.63,20,100,2,1),0,1e-9,'mínimo de una rendija')
  for(const y of [.004,.013]){let re=0,im=0;const q=2*Math.PI/.5*y/Math.hypot(y,2),n=400;for(let k=0;k<3;k++)for(let i=0;i<n;i++){const x=k*50+(i+.5)*10/n;re+=Math.cos(q*x);im+=Math.sin(q*x)}cerca((re*re+im*im)/(3*n)**2,s.I(y,.5,10,50,2,3),1e-4,'suma de ondas')}
  // Polarizadores: el ejemplo de F10.08.
  const p=labs.polarizadores.modelo;cerca(800*p.uno(30,90),75,1e-9,'intermedio a 30');cerca(800*p.reparto(90,8),303.7,.1,'ocho intermedios');cerca(p.reparto(90,1),1/8,1e-12,'un octavo')
}
