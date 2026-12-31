// ---------- Constantes comunes ----------
// Prefijo de todo lo que la web guarda en el navegador. Las otras webs del mismo dominio usan otros.
const key='grado-ciencias-v1'
// Cada página deja aquí cómo parar lo que tenga en marcha (animaciones, relojes). Se llama al salir.
let cleanup=()=>{}
// Las tres secciones. La letra es la primera de los códigos y ruta, la dirección de su página.
const disciplinas=[
  {letra:'F',nombre:'Física',ruta:'fisica',texto:'De la medida al cosmos'},
  {letra:'Q',nombre:'Química',ruta:'quimica',texto:'Del átomo a los materiales'},
  {letra:'B',nombre:'Biología',ruta:'biologia',texto:'De la molécula al ecosistema'}
]
const disciplinaDe=id=>disciplinas.find(d=>d.letra===id[0])
// Niveles de cada ficha. El número sirve para comparar: elegir «intermedio» incluye «base».
const niveles=['base','intermedio','carrera']
const nombreNivel=['Base','Intermedio','Carrera']
const nivelElegido=()=>{const n=leerSeccion('nivel').hasta;return n>=0&&n<=2?n:2}
