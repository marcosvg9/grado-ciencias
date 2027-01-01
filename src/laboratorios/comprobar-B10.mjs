// Contrasta los modelos de los laboratorios de biología del desarrollo con soluciones conocidas. Lo ejecuta check.mjs.
export default (labs,assert)=>{
  const cerca=(a,b,tol,que)=>assert(Math.abs(a-b)<=tol,`${que}: ${a} en lugar de ${b}`)
  // Gradiente: el ejemplo resuelto de B10.03, con D = 1 μm²/s y k = 10⁻⁴ /s.
  const m=labs.morfogeno.modelo
  cerca(m.lambda(1,1e-4),100,1e-9,'alcance')
  cerca(m.umbral(100,20,1,1e-4),160.94,.01,'frontera')
  cerca(m.desplazamiento(2,1,1e-4),69.31,.01,'desplazamiento al doblar la fuente')
  // A una distancia λ queda C0/e, y un umbral por encima de la fuente deja la frontera en el origen.
  cerca(m.conc(100,100,1,1e-4),100/Math.E,1e-9,'caída en λ')
  cerca(m.umbral(10,50,1,1e-4),0,1e-12,'umbral inalcanzable')
  // Somitas: 20 somitas en 30 h con el reloj del pollo, y el periodo humano a partir de 33 pares.
  const s=labs.somitas.modelo
  cerca(s.numero(30,1.5),20,1e-12,'somitas del pollo')
  cerca(s.tamano(60,1.5),90,1e-12,'tamaño del somita')
  cerca(s.periodo(165,33),5,1e-12,'periodo humano')
  cerca(s.total(30,1.5,60),1800,1e-9,'longitud ocupada')
  // Filotaxis: el ángulo de oro vale 137,5° y con 90° la quinta hoja cae sobre la primera.
  const f=labs.filotaxis.modelo
  cerca(f.oro(),137.5078,1e-3,'ángulo de oro')
  cerca(f.angulo(4,90),0,1e-9,'cuatro giros de 90°')
  cerca(f.separacion(4,90),0,1e-9,'solapamiento con 90°')
  assert(f.peor(13,f.oro())>20,'el ángulo de oro separa bien las 13 primeras hojas')
  assert(f.peor(13,f.oro())>f.peor(13,90),'el ángulo de oro separa mejor que 90°')
  // Regeneración: 1-e^-1 = 63 %, y tres constantes de tiempo dan el 95 %.
  const b=labs.blastema.modelo
  cerca(b.fraccion(1/.05,.05),.6321,1e-4,'una constante de tiempo')
  cerca(b.tiempo(.95,.05),59.9,.1,'95 % del tamaño')
  cerca(b.fraccion(b.tiempo(.95,.05),.05),.95,1e-9,'coherencia entre tiempo y fracción')
  cerca(b.largo(1e6,20,.05),20,1e-6,'tamaño final')
}
