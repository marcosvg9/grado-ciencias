// Contrasta los modelos de los laboratorios de inorgánica con soluciones exactas y valores de tabla. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  const c=labs['campo-cristalino'].modelo
  assert(c.reparto(6,10400,17600).sueltos===4&&c.reparto(6,32800,17600).sueltos===0,'hierro(II)')
  cerca(c.reparto(6,10400,17600).eecc,-4160,1e-6,'EECC con agua');cerca(c.reparto(6,32800,17600).eecc,-43520,1e-6,'EECC con cianuro')
  for(let n=0;n<=10;n++) for(const D of [8000,30000]){const r=c.reparto(n,D,20000);assert(r.a+r.b===n&&r.a<=6&&r.b<=4);if(n<4||n>7)assert(r.sueltos===(n<=5?n:10-n),'sin elección')}
  cerca(c.reparto(7,4000,20000,'t').eecc,-1.2*4000,1e-6,'cobalto tetraédrico')
  const i=labs['isomeros-octaedro'].modelo
  assert(i.giros().length===24,'24 giros')
  // Los recuentos de la tabla de la ficha Q09.08, con espejos.
  for(const [f,n,q] of [['AAAABB',2,0],['AAABBB',2,0],['AABBCC',6,2],['ABCDEF',30,30],['AAAAAB',1,0]]){const t=i.todos([...f]);assert(t.length===n&&t.filter(s=>i.quiral([...s])).length===q,`${f}: ${t.length}`)}
  assert(i.nombre([...'AABBBB'])==='trans'&&i.nombre([...'ABABBB'])==='cis'&&i.nombre([...'ABABAB'])==='fac'&&i.nombre([...'AAABBB'])==='mer')
  const e=labs.ellingham.modelo
  cerca(e.cruce(e.oxidos[1],e.reductores[0]),1007,2,'hierro con carbono');cerca(e.cruce(e.oxidos[2],e.reductores[0]),1264,2,'cinc con carbono')
  // ΔG de formación a 25 °C de tabla, por mol de O₂: Al₂O₃ −1582,3·2/3; MgO −569,3·2; agua en vapor −228,6·2.
  cerca(e.G(e.oxidos[4],298.15),-1054.9,2,'alúmina');cerca(e.G(e.oxidos[5],298.15),-1138.6,2,'magnesia');cerca(e.G(e.reductores[1],298.15),-457.2,2,'agua')
}
