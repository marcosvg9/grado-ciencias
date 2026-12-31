// Contrasta los modelos de los laboratorios de enlace químico con soluciones exactas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Curva: energías de disociación medidas (Huber y Herzberg) y constante del muelle.
  const c=labs['curva-enlace'].modelo
  for(const [i,D0,k] of [[0,4.478,575],[1,4.434,516],[2,9.759,2295],[3,5.116,1177],[4,11.09,1902],[5,1.542,172]]){
    const m=c.constantes(i);cerca(-c.nivel(m,0),D0,.012,m.nombre+' D0');cerca(m.k,k,k*.01,m.nombre+' k')
    cerca(c.energia(m,m.r0),-m.D,1e-12,'mínimo');assert(c.ultimo(m)>=12,'niveles suficientes')
    // La segunda derivada numérica debe dar la constante del muelle.
    const h=.01,d2=(c.energia(m,m.r0+h)-2*c.energia(m,m.r0)+c.energia(m,m.r0-h))/h**2*1.602176634e-19*1e24
    cerca(d2/m.k,1,1e-3,'curvatura')
  }
  // Geometría: direcciones unitarias y ángulos conocidos.
  const g=labs.geometria.modelo
  for(const D of [2,3,4,5,6]){
    assert(g.direcciones[D].length===D&&g.direcciones[D].every(v=>Math.abs(Math.hypot(...v)-1)<1e-12),'vectores '+D)
    for(let L=0;L<=g.maximo[D];L++)assert(g.formas[D+','+L],'forma '+D+','+L)
    // Los dominios se equilibran: la suma de las direcciones es cero.
    for(const k of [0,1,2])cerca(g.direcciones[D].reduce((s,v)=>s+v[k],0),0,1e-12,'suma '+D)
  }
  for(const [D,L,a] of [[4,0,[109.5]],[5,0,[90,120,180]],[5,2,[90,180]],[5,3,[180]],[6,2,[90,180]],[3,1,[120]]])assert.deepEqual(g.angulos(D,L),a,`ángulos ${D},${L}`)
  cerca(Math.hypot(...g.girar([T,T,T],1,.5)),1,1e-12,'giro')
  // Orbitales: orden de enlace y electrones sueltos de moléculas conocidas.
  const d=labs.diatomica.modelo
  for(const [n,o,s] of [[2,1,0],[4,0,0],[6,1,2],[8,2,0],[10,3,0],[11,2.5,1],[12,2,2],[13,1.5,1],[14,1,0],[16,0,0]]){const x=d.llenar(n,n<=10);cerca(x.orden,o,1e-12,'orden '+n);assert(x.sueltos===s,'sueltos '+n)}
  // Hückel: butadieno, benceno, ciclobutadieno y límite de cadena larga (energía por átomo 4/π).
  const h=labs['de-molecula-a-banda'].modelo
  cerca(h.resumen(4,false).total,-4.472,.001,'butadieno');cerca(h.resumen(6,true).total,-8,1e-9,'benceno');cerca(h.resumen(4,true).salto,0,1e-9,'ciclobutadieno')
  cerca(h.resumen(6,true).salto,2,1e-9,'salto del benceno');cerca(h.resumen(4000,false).total/4000,-4/Math.PI,.001,'cadena larga');cerca(h.resumen(60,false).ancho,4,.02,'anchura')
}
const T=1/Math.sqrt(3)
