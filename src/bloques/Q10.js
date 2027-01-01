// Bloque Q10 · Orgánica y polímeros
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))
// Dibuja una molécula: enlaces [x1,y1,x2,y2,orden] y rótulos [x,y,texto,color]. El segundo trazo de un doble
// enlace va desplazado hacia el lado que indique el signo del orden.
const molecula=(titulo,alto,enlaces,rotulos,extra=[])=>esquema({alto,titulo,piezas:[
  ...enlaces.flatMap(([a,b,c,d,o=1])=>{
    const L=Math.hypot(c-a,d-b),s=Math.sign(o)*6,ux=(c-a)/L,uy=(d-b)/L,l=[['linea',a,b,c,d,{color:'var(--tinta)'}]]
    for(let k=1;k<Math.abs(o);k++){const q=k===1?s:-s;l.push(['linea',a-uy*q+ux*6,b+ux*q+uy*6,c-uy*q-ux*6,d+ux*q-uy*6,{color:'var(--tinta)'}])}
    return l}),
  ...rotulos.map(([x,y,t,color='var(--tinta)'])=>['texto',x,y+5,t,{color}]),...extra]})
// Vértices de un hexágono con una punta hacia arriba.
const anillo=(x,y,R=34)=>Array.from({length:6},(_,i)=>[x+R*Math.sin(i*Math.PI/3),y-R*Math.cos(i*Math.PI/3)])
// Lados de ese hexágono; dobles: lados que llevan doble enlace, dibujado hacia dentro.
const lados=(p,dobles=[])=>p.map(([x,y],i)=>{const [u,v]=p[(i+1)%6];return [x,y,u,v,dobles.includes(i)?2:1]})

ampliar('Q10.01',{
minutos:45,
pregunta:'¿Por qué un solo elemento, el carbono, tiene más compuestos que todos los demás juntos?',
clave:r`Porque hace cuatro enlaces fuertes, también consigo mismo, y puede formar cadenas, ramas y anillos sin límite. La mayor parte de la molécula es un esqueleto tranquilo de C y H. Lo interesante ocurre en los **grupos funcionales**, unos pocos átomos que reaccionan igual vayan donde vayan. Aprender química orgánica es aprender unas veinte piezas.`,
objetivos:['Leer fórmulas de líneas.','Reconocer los grupos funcionales.','Nombrar compuestos sencillos.','Calcular el grado de insaturación.'],
requiere:['Q03.06','Q03.10','Q05.02'],
abre:['Q10.02','Q10.03','Q10.04','Q11.11'],
matematicas:[
{t:'Contar hidrógenos que faltan',p:[
r`Una cadena abierta sin dobles enlaces tiene $2C+2$ hidrógenos. Cada anillo o doble enlace quita dos. Un halógeno cuenta como un H; un N añade uno; el O no cuenta. Para la cafeína, C_{8}H_{10}N_{4}O_{2}: $\frac{2\cdot8+2+4-10}{2}=6$ anillos o dobles enlaces.`]}],
niveles:{
base:[
{t:'Dibujar sin escribir las C',p:[
r`Los químicos dibujan líneas en zigzag. Cada punta y cada esquina es un carbono, y los hidrógenos unidos a él no se ponen: se sobreentienden hasta llegar a cuatro enlaces.`,
{figura:molecula('Tres moléculas en fórmula de líneas',150,[
[40,90,70,70],[70,70,100,90],[100,90,122,76],
[215,90,245,70],[245,70,245,42,2],[245,70,275,90],
[385,90,415,70],[415,70,415,42,2],[415,70,437,84]],
[[140,70,'OH','var(--c2)'],[245,26,'O','var(--c2)'],[415,26,'O','var(--c2)'],[456,90,'OH','var(--c2)'],[85,130,'propan-1-ol'],[245,130,'acetona'],[420,130,'ácido acético']]),pie:'El propanol tiene tres carbonos: el extremo, la esquina de arriba y la de abajo.'},
r`Lo que no es C ni H sí se escribe, y suele ser la parte que reacciona. Para practicar, cuenta: el propan-1-ol tiene tres carbonos y ocho hidrógenos, aunque en el dibujo solo veas uno, el del OH.`]},
{t:'Los grupos',p:[
{tabla:{cab:['Grupo','Fórmula','Terminación','Lo conoces por'],filas:[['Alqueno','C=C','-eno','Etileno que madura la fruta'],['Alcohol','–OH','-ol','Etanol'],['Éter','C–O–C','éter','Antiguo anestésico'],['Aldehído','–CHO','-al','Vainilla, canela'],['Cetona','C–CO–C','-ona','Acetona'],['Ácido','–COOH','ácido -oico','Vinagre'],['Éster','–COO–C','-ato de -ilo','Olor a fruta, grasas'],['Amina','–NH_{2}','-amina','Olor a pescado'],['Amida','–CONH_{2}','-amida','Proteínas, nailon']]}},
r`El acetato de isoamilo huele a plátano y el butanoato de etilo, a piña. Cambia la cadena y cambia el olor, pero los dos se hacen y se rompen igual, porque los dos son ésteres.`]}],
intermedio:[
{t:'Poner nombre en cuatro pasos',p:[
{pasos:[
['Grupo principal','El de mayor prioridad da la terminación: ácido > éster > amida > aldehído > cetona > alcohol > amina > doble enlace.'],
['Cadena principal','La más larga que lo contenga: met, et, prop, but, pent, hex, hept, oct, non, dec.'],
['Numerar','Por el extremo que dé el número más bajo al grupo principal.'],
['Lo demás','Como prefijos con su número y por orden alfabético: cloro, hidroxi, metil.']]},
r`CH_{3}–CH(OH)–CH_{2}–CH_{2}–CHO: el aldehído manda, cinco carbonos, y el OH queda en el 4. Es 4-hidroxipentanal. En los nombres modernos el número va junto a lo que señala: butan-2-ol y no 2-butanol.`]},
{t:'Isómeros: la explosión',p:[
r`Con la misma fórmula se pueden unir los átomos de otras formas. El número crece muy deprisa: C_{4}H_{10} tiene $2$ isómeros; C_{10}H_{22}, $75$; C_{20}H_{42}, más de $366\,000$. Y eso sin salir de los alcanos. Con oxígeno hay otro tipo: el etanol y el éter dimetílico son los dos C_{2}H_{6}O. Uno es un líquido que se bebe y el otro, un gas de aerosol.`]},
{t:'Estructura y propiedades',p:[
r`Las fuerzas entre moléculas ([[Q03.10]]) deciden si es gas o líquido. Con masas parecidas:`,
{tabla:{cab:['Sustancia','Masa molar','Ebullición (°C)','Por qué'],filas:[['Butano','58','−1','Solo dispersión'],['Propanal','58','48','Dipolo del C=O'],['Propan-1-ol','60','97','Enlace de hidrógeno'],['Ácido acético','60','118','Dos enlaces de hidrógeno por pareja']]}},
r`En el agua se disuelven bien los que tienen hasta cuatro o cinco carbonos por cada grupo polar. Más allá manda la cola grasa. El etanol se mezcla con agua en cualquier proporción; el octan-1-ol apenas se disuelve. Un jabón tiene las dos cosas a la vez, y de ahí su utilidad.`]}],
carrera:[
{t:'El nivel de oxidación de un carbono',p:[
r`Asignar números de oxidación ordena los grupos en una escalera. Cada enlace con un átomo más electronegativo suma uno; cada H resta uno:`,
{tabla:{cab:['Nivel','Enlaces con O, N o X','Grupos'],filas:[['0','Ninguno','Alcano'],['1','Uno','Alcohol, éter, amina, haluro, alqueno'],['2','Dos','Aldehído, cetona, imina, acetal, alquino'],['3','Tres','Ácido, éster, amida, nitrilo'],['4','Cuatro','CO_{2}, urea']]}},
r`Dentro de un nivel basta con agua, ácidos o bases para pasar de un grupo a otro. Para subir hace falta un oxidante; para bajar, un reductor. Saberlo evita muchos errores al planear una síntesis. De etanol a etanal hay que oxidar; de etanal a ácido acético, otra vez; de ácido acético a acetato de etilo, no, porque los dos están en el nivel tres.`]},
{t:'Medir lo grasiento',p:[
r`El coeficiente $P$ compara cuánto de una sustancia va al octanol y cuánto al agua. Se da como $\log P$: la cafeína, $-0,1$; la aspirina, $1,2$; el DDT, $6,9$. Un medicamento que se tome por la boca suele estar entre $0$ y $5$. Si es muy bajo no cruza las membranas; si es muy alto se queda en la grasa.`,
r`Christopher Lipinski lo resumió en 1997: masa menor de $500$, $\log P$ menor de $5$, no más de $5$ donadores de enlace de hidrógeno ni de $10$ aceptores. Es una orientación. Muchos antibióticos la incumplen y funcionan.`]},
{t:'Leer un grado de insaturación',p:[
r`Es lo primero que se calcula con una fórmula desconocida ([[Q11.11]]). Cuatro o más con pocos hidrógenos hacen pensar en un anillo de benceno, que cuenta cuatro: tres dobles enlaces y un anillo. Si sale un número con decimales, la fórmula está mal. Una consecuencia curiosa es la **regla del nitrógeno**: una molécula con un número impar de nitrógenos tiene masa impar.`]},
{t:'Un espacio enorme',p:[
r`Las bases de datos reúnen más de doscientos millones de sustancias. Las moléculas posibles con aspecto de medicamento se estiman en $10^{60}$, más que átomos hay en el sistema solar. No se pueden hacer todas. Por eso se buscan con cálculo, con bibliotecas de fragmentos y copiando a la naturaleza: cerca de la mitad de los fármacos vienen de un producto natural o se inspiran en él.`]}]},
formulas:[
{n:'Grado de insaturación',f:r`I=\frac{2C+2+N-H-X}{2}`,d:r`$X$: halógenos. El oxígeno y el azufre no cuentan.`},
{n:'Alcano lineal o ramificado',f:r`C_nH_{2n+2}`,d:'Con un anillo o un doble enlace, dos H menos.'},
{n:'Reparto octanol-agua',f:r`\log P=\log_{10}\frac{[A]_{oct}}{[A]_{agua}}`,d:'Para la forma sin carga.'}],
ejemplo:{t:'¿Qué puede ser C₈H₈O₃?',p:[
r`Una sustancia aromática de una planta tiene $63,15\ud{\%}$ de C, $5,30$ de H y $31,55$ de O, y masa molar $152,1$. Halla su fórmula, su grado de insaturación y propón grupos.`,
{pasos:[
['Carbono',r`$\frac{0,6315\cdot152,1}{12,01}=8,0$.`],
['Hidrógeno',r`$\frac{0,0530\cdot152,1}{1,008}=8,0$.`],
['Oxígeno',r`$\frac{0,3155\cdot152,1}{16,00}=3,0$.`],
['Insaturación',r`$\frac{16+2-8}{2}=5$: un benceno ($4$) y un C=O ($1$).`]]}],
fin:[r`Encaja con la **vainillina**: un anillo con un aldehído, un OH y un OCH_{3}. También con el salicilato de metilo, de olor a linimento. La fórmula no basta: hacen falta espectros.`],
comprueba:[['0.6315*152.1/12.01',8,''],['(2*8+2-8)/2',5,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos hidrógenos tiene el octano, C_{8}H_{n}?`,calc:'2*8+2',r:18,u:'',pista:r`$2n+2$.`,sol:r`$2\cdot8+2=18$.`},
{nivel:'base',p:r`¿Cuántos carbonos tiene la cadena principal del 3-metilhexan-2-ona?`,calc:'6',r:6,u:'',pista:'Mira el prefijo hex.',sol:r`Hex- son $6$. El metilo es una rama.`},
{nivel:'intermedio',p:r`¿Qué grado de insaturación tiene el paracetamol, C_{8}H_{9}NO_{2}?`,calc:'(2*8+2+1-9)/2',r:5,u:'',pista:'El nitrógeno suma uno.',sol:r`$\frac{16+2+1-9}{2}=5$: un benceno y un C=O.`},
{nivel:'intermedio',p:r`¿Y el cloranfenicol, C_{11}H_{12}Cl_{2}N_{2}O_{5}?`,calc:'(2*11+2+2-12-2)/2',r:6,u:'',pista:'Los cloros cuentan como H.',sol:r`$\frac{22+2+2-12-2}{2}=6$.`},
{nivel:'carrera',p:r`Una sustancia tiene $\log P=3$. Si se agita $1\ud{L}$ de agua con $0,1\ud{L}$ de octanol, ¿qué porcentaje queda en el agua?`,calc:'100/(1+1000*0.1)',r:.99,u:'',pista:r`Razón de moles: $P\cdot\frac{V_o}{V_a}$.`,sol:r`$1000\cdot0,1=100$ partes en octanol por una en agua: $\frac{100}{101}=0,99\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué número de oxidación medio tiene el carbono en el etanol, C_{2}H_{6}O?`,calc:'(2-6)/2',r:-2,u:'',pista:'H +1 y O −2.',sol:r`$2x+6-2=0$: $-2$ de media, $-3$ en el CH_{3} y $-1$ en el CH_{2}OH.`}],
errores:[
['Dibujar un carbono con cinco enlaces','Nunca. Cuenta los hidrógenos ocultos antes de añadir nada.'],
['Elegir siempre la cadena más larga','Tiene que contener el grupo principal.'],
['Confundir aldehído y cetona','En el aldehído, el C=O está en el extremo y lleva un H.']],
test:[
['base','En una fórmula de líneas, cada esquina es…',['un hidrógeno','un carbono con sus hidrógenos','un enlace doble'],1,'Hasta completar cuatro enlaces.'],
['base','El grupo –COOH es un…',['ácido carboxílico','éster de cadena corta','alcohol'],0,'Como en el vinagre.'],
['base','El etanol y el éter dimetílico son…',['la misma sustancia con dos nombres','isótopos','isómeros'],2,'Los dos C_{2}H_{6}O.'],
['intermedio','En CH_{2}=CH–CH_{2}–OH, la terminación del nombre será…',['-ol','-eno','-ano'],0,'El alcohol tiene prioridad: prop-2-en-1-ol.'],
['intermedio','Hierve a mayor temperatura…',['el butano','el propanal','el propan-1-ol'],2,'Hace enlaces de hidrógeno.'],
['intermedio','Un grado de insaturación de 4 con seis carbonos sugiere…',['cuatro alcoholes','un anillo de benceno','una cadena saturada'],1,'Tres dobles y un anillo.'],
['carrera','Pasar de éster a amida…',['exige un oxidante fuerte','no cambia el nivel de oxidación','exige un reductor'],1,'Los dos están en el nivel 3.'],
['carrera','Una molécula con un solo nitrógeno tiene masa…',['impar','par','imposible de saber'],0,'Regla del nitrógeno.'],
['carrera',r`Un $\log P$ de $7$ indica que la sustancia…`,['se disuelve muy bien en agua','es un ácido fuerte','se acumula en la grasa'],2,'Diez millones de veces más en octanol.']],
resumen:['Los grupos funcionales deciden la reactividad.','Nombre: grupo principal, cadena, números y prefijos.','El grado de insaturación cuenta anillos y dobles enlaces.','El nivel de oxidación dice si hace falta un oxidante o un reductor.'],
fuentes:[['OpenStax · Química 2ed, 20.1 Hidrocarburos',OS+'20-1-hidrocarburos'],['Wikipedia · Grupo funcional',wiki('Grupo funcional')],['Wikipedia · Nomenclatura química de los compuestos orgánicos',wiki('Nomenclatura química de los compuestos orgánicos')]]
})

ampliar('Q10.02',{
minutos:45,
pregunta:'Si las moléculas giran sin parar, ¿por qué hablamos de su forma?',
clave:r`Porque no pasan el mismo tiempo en todas las posturas. Los enlaces sencillos giran millones de veces por segundo, pero unas posturas cuestan menos que otras. Cada una es una **conformación**. La que menos estorba gana, y esa preferencia decide cómo encaja un medicamento y a qué velocidad reacciona una molécula.`,
objetivos:['Dibujar proyecciones de Newman.','Comparar conformaciones del butano.','Dibujar la silla del ciclohexano.','Calcular proporciones a partir de energías.'],
requiere:['Q10.01','Q06.02'],
abre:['Q10.03','Q10.05'],
matematicas:[
{t:'De energía a porcentaje',p:[
r`Si una postura cuesta $\Delta G$ más, la razón es $K=e^{-\Delta G/RT}$. A $298\ud{K}$, $RT=2,48\ud{kJ/mol}$. Con $7,3\ud{kJ/mol}$: $K=e^{-2,95}=0,053$, es decir, un $5\ud{\%}$ de la mala y un $95\ud{\%}$ de la buena. Cada $5,7\ud{kJ/mol}$ multiplican por diez.`]}],
niveles:{
base:[
{t:'Mirar por el eje',p:[
r`Ponte de frente a un enlace C–C del **etano**, CH_{3}–CH_{3}. En la **proyección de Newman**, el carbono de delante es un punto y el de detrás, un círculo. Cada uno tiene tres hidrógenos.`,
{figura:esquema({alto:200,titulo:'Etano alternado y eclipsado',piezas:[
...[[150,60],[410,8]].flatMap(([x,g])=>[...[0,120,240].map(a=>{const t=(a+g-90)*Math.PI/180;return ['linea',x+38*Math.cos(t),90+38*Math.sin(t),x+62*Math.cos(t),90+62*Math.sin(t),{color:'var(--c2)',grosor:3}]}),['circulo',x,90,38,{color:'var(--tinta)',relleno:'var(--papel)'}],...[0,120,240].map(a=>{const t=(a-90)*Math.PI/180;return ['linea',x,90,x+62*Math.cos(t),90+62*Math.sin(t),{color:'var(--c1)',grosor:3}]})]),
['texto',150,185,'alternado: estable'],['texto',410,185,'eclipsado: 12 kJ/mol más']]}),pie:'En azul, los hidrógenos de delante. En naranja, los de detrás.'},
{lista:['**Alternada**: los de detrás caen en los huecos. Es la cómoda.','**Eclipsada**: unos tapan a otros. Cuesta 12 kJ/mol.']},
r`La barrera es tan baja que a temperatura ambiente gira unos cien mil millones de veces por segundo. No se pueden guardar en frascos distintos. Es una diferencia importante con los isómeros, que sí son sustancias separadas.`]},
{t:'El ciclohexano se sienta',p:[
r`Un hexágono plano tendría ángulos de $120$° y todos los hidrógenos eclipsados. La molécula se pliega en forma de **silla**: ángulos de $111$° y todo alternado. No hay ninguna tensión. Por eso los anillos de seis están por todas partes, del azúcar al colesterol. Hay otra postura, el **bote**, con dos puntas levantadas hacia el mismo lado. Cuesta unos $25\ud{kJ/mol}$ más, porque esas dos puntas se estorban y los lados quedan eclipsados. Solo una de cada diez mil moléculas está así.`,
r`Cada carbono tiene un hidrógeno **axial**, que apunta arriba o abajo, y uno **ecuatorial**, que apunta hacia fuera.`]}],
intermedio:[
{t:'Butano: cuatro posturas',p:[
r`Al girar el enlace central, los dos CH_{3} se acercan o se alejan:`,
{figura:grafica({x:[0,360],y:[0,22],ejeX:'ángulo entre los metilos (°)',ejeY:'energía (kJ/mol)',titulo:'Energía del butano al girar',series:[{f:g=>{const t=g*Math.PI/180;return 2.93*(1+Math.cos(t))-.4*(1-Math.cos(2*t))+7.07*(1+Math.cos(3*t))}}],marcas:[{x:180,y:0,texto:'anti'},{x:65,y:3.75,texto:'gauche'},{x:120,y:15,texto:''}]}),pie:'El mínimo está con los metilos enfrentados (anti). Curva ajustada a los valores medidos.'},
{tabla:{cab:['Postura','Ángulo','Energía (kJ/mol)'],filas:[['Anti','180°','0'],['Gauche','60°','3,8'],['Eclipsada CH_{3}/H','120°','15'],['Eclipsada CH_{3}/CH_{3}','0°','19 a 21']]}},
r`Hay dos posturas gauche y una anti. La proporción es $2e^{-3,8/2,48}=0,43$: un $70\ud{\%}$ de anti y un $30\ud{\%}$ de gauche.`]},
{t:'Anillos con tensión',p:[
{tabla:{cab:['Anillo','Ángulo','Tensión (kJ/mol)'],filas:[['Ciclopropano','60°','115'],['Ciclobutano','88°','110'],['Ciclopentano','104°','26'],['Ciclohexano','111°','0'],['Cicloheptano','—','26']]}},
r`En el triángulo los enlaces están doblados hacia fuera, como plátanos, y los hidrógenos eclipsados. Se abre con facilidad. La **penicilina** aprovecha un anillo de cuatro: está deseando abrirse, y lo hace sobre la enzima que construye la pared de las bacterias.`]},
{t:'Dar la vuelta a la silla',p:[
r`La silla puede invertirse con una barrera de $45\ud{kJ/mol}$, unas cien mil veces por segundo. Todo lo que era axial pasa a ecuatorial. Un grupo grande en axial choca con los dos hidrógenos axiales de su lado (**interacción 1,3-diaxial**), así que prefiere el ecuador:`,
{tabla:{cab:['Grupo','Coste axial (kJ/mol)','% ecuatorial'],filas:[['F','1,0','60'],['OH','3,6','81'],['CH_{3}','7,3','95'],['Isopropilo','9,2','98'],['terc-butilo','20','99,97']]}}]}],
carrera:[
{t:'Por qué el etano prefiere alternar',p:[
r`Lo intuitivo es que los hidrógenos se estorban. Están demasiado lejos para eso. Se discuten dos causas: la repulsión entre los electrones de los enlaces C–H enfrentados, y la **hiperconjugación**, en la que un C–H llena un poco el antienlazante del C–H opuesto, algo que solo encaja bien en la postura alternada. Los cálculos actuales dan más peso a la primera, con una ayuda de la segunda.`]},
{t:'Cuando gana lo inesperado',p:[
r`En un azúcar, un OCH_{3} junto al oxígeno del anillo prefiere la posición **axial**: es el **efecto anomérico**. El par libre del oxígeno del anillo se alinea con el antienlazante C–O y se reparte. Por eso el almidón tiene enlaces $\alpha$ estables. El orden de preferencia puede invertirse también con el disolvente, porque una postura más polar se encuentra mejor en agua. En el 1,2-difluoroetano, la postura gauche gana a la anti en unos $3\ud{kJ/mol}$ por un motivo parecido.`]},
{t:'Dos grupos en el anillo',p:[
r`En el 1,2-dimetilciclohexano, el *trans* puede tener los dos ecuatoriales; el *cis* siempre tiene uno axial. En el 1,3 es al revés: el *cis* es el cómodo. Se decide dibujando, no memorizando. Un juego de bolas y palos, o un visor en la pantalla, ahorra muchas equivocaciones al principio.`,
{pasos:[
['Dibuja la silla','Y numera los carbonos.'],
['Marca arriba y abajo','En cada carbono, el axial alterna: arriba, abajo, arriba…'],
['Coloca los grupos','Cis: los dos hacia el mismo lado.'],
['Invierte y compara','Suma los costes axiales de cada silla.']]},
r`El *trans*-1-terc-butil-4-clorociclohexano tiene el cloro clavado en ecuatorial, porque el terc-butilo no cede. El *cis* lo tiene axial. Los esteroides son un caso extremo: cuatro anillos fundidos en *trans* que ya no pueden invertirse. Esa rigidez permite a una hormona encajar en un receptor y no en otro. Así se fabrican modelos para medir cuánto más deprisa reacciona una postura que otra.`]},
{t:'Forma y velocidad',p:[
r`Muchas reacciones exigen una postura. La eliminación E2 necesita que el H y el grupo que se va estén enfrentados, a $180$° ([[Q10.05]]). En un ciclohexano eso solo ocurre si los dos son axiales. El isómero *cis* del modelo anterior reacciona unas quinientas veces más deprisa que el *trans*.`,
r`No manda siempre la postura más abundante. Si giran mucho más deprisa de lo que reaccionan, lo que cuenta es la altura de las dos cimas, no cuánta gente hay en cada valle: es el principio de **Curtin y Hammett**.`]},
{t:'Medirlo con frío',p:[
r`La RMN a temperatura ambiente ve una media de las dos sillas. Por debajo de $-60$ °C la inversión se hace lenta y cada señal se parte en dos ([[Q11.06]]). De la temperatura a la que se juntan se calcula la barrera.`]}]},
formulas:[
{n:'Proporción entre conformaciones',f:r`\frac{n_2}{n_1}=\frac{g_2}{g_1}\,e^{-\Delta E/RT}`,d:r`$g$: cuántas posturas equivalentes hay.`},
{n:'Fracción ecuatorial',f:r`x_{ec}=\frac{1}{1+e^{-A/RT}}`,d:r`$A$: coste de la posición axial.`},
{n:'Tensión de un anillo',f:r`T=n(q-658,6)`,d:r`$q$: calor de combustión por CH_{2}, en kJ/mol.`}],
ejemplo:{t:'¿Qué silla prefiere el cis-1-terc-butil-4-metilciclohexano?',p:[
r`Calcula la energía de cada silla y la proporción a $298\ud{K}$. Costes axiales: terc-butilo $20\ud{kJ/mol}$ y metilo $7,3$.`,
{pasos:[
['Cis en 1,4','Uno axial y el otro ecuatorial, siempre.'],
['Silla A',r`terc-butilo ecuatorial, metilo axial: $7,3\ud{kJ/mol}$.`],
['Silla B',r`terc-butilo axial, metilo ecuatorial: $20\ud{kJ/mol}$.`],
['Proporción',r`$e^{(20-7,3)/2,48}=167$ a uno.`]]}],
fin:[r`Un $99,4\ud{\%}$ está en la silla A. El terc-butilo hace de ancla: se usa para fijar un anillo en una postura y estudiar lo que les pasa a los demás grupos.`],
comprueba:[['exp((20-7.3)*1000/(8.314*298))',168.3,''],['100*168.3/169.3',99.4,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos hidrógenos axiales tiene el ciclohexano?`,calc:'12/2',r:6,u:'',pista:'Uno por carbono.',sol:r`$\frac{12}{2}=6$.`},
{nivel:'base',p:r`La barrera del etano, $12\ud{kJ/mol}$, son tres parejas H/H eclipsadas. ¿Cuánto cuesta cada una?`,calc:'12/3',r:4,u:'',pista:'Divide.',sol:r`$\frac{12}{3}=4\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`¿Qué porcentaje de metilciclohexano tiene el metilo axial a $298\ud{K}$ ($7,3\ud{kJ/mol}$)?`,calc:'100/(1+exp(7300/(8.314*298)))',r:4.99,u:'',pista:r`$\frac{1}{1+e^{A/RT}}$.`,sol:r`$e^{2,946}=19,0$; $\frac{1}{20,0}=4,99\ud{\%}$.`},
{nivel:'intermedio',p:r`El ciclopropano da $697,1\ud{kJ}$ por CH_{2} al arder. ¿Qué tensión tiene?`,calc:'3*(697.1-658.6)',r:115.5,u:'',pista:'Compara con 658,6.',sol:r`$3\cdot38,5=115,5\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`¿Qué porcentaje de butano está en gauche a $500\ud{K}$ ($3,8\ud{kJ/mol}$, dos posturas)?`,calc:'100*2*exp(-3800/(8.314*500))/(1+2*exp(-3800/(8.314*500)))',r:44.5,u:'',pista:'No olvides el dos.',sol:r`$2e^{-0,914}=0,802$; $\frac{0,802}{1,802}=44,5\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántas veces por segundo se invierte la silla a $298\ud{K}$ si $\Delta G^\ddagger=45\ud{kJ/mol}$? Da miles.`,calc:'1.381e-23*298/6.626e-34*exp(-45000/(8.314*298))/1000',r:80.1,u:'',pista:'Ecuación de Eyring.',sol:r`$6,21\cdot10^{12}\cdot e^{-18,16}=8,01\cdot10^{4}$: $80,1$ miles.`}],
errores:[
['Confundir conformación con isómero','Para cambiar de conformación basta girar. Para cambiar de isómero hay que romper enlaces.'],
['Pensar que trans significa siempre ecuatorial','Depende de las posiciones: en 1,3 es al revés.'],
['Olvidar que hay dos posturas gauche','Duplican su proporción.']],
test:[
['base','La conformación más estable del etano es la…',['eclipsada','alternada','plana'],1,'Los hidrógenos de detrás caen en los huecos.'],
['base','El ciclohexano es estable porque…',['su silla no tiene tensión','es completamente plano','tiene dobles enlaces'],0,'Ángulos de 111° y todo alternado.'],
['base','Un grupo ecuatorial apunta…',['hacia arriba, como una antena','al centro del anillo','hacia fuera'],2,'Así estorba menos.'],
['intermedio','En el butano anti, los dos metilos están…',['juntos','enfrentados, a 180°','a 60°'],1,'Lo más lejos posible.'],
['intermedio','El terc-butilo en un ciclohexano está casi siempre…',['ecuatorial','axial','girando sobre sí mismo'],0,'Su coste axial es enorme.'],
['intermedio','La penicilina es reactiva por…',['su gran masa','su color','su anillo de cuatro'],2,'Abrirlo libera tensión.'],
['carrera','En el 1,2-dimetilciclohexano, el isómero más estable es…',['el cis','ninguno: son iguales','el trans'],2,'Puede tener los dos ecuatoriales.'],
['carrera','Según Curtin y Hammett, la proporción de productos depende de…',['la altura de las cimas','la conformación más abundante','el color del reactivo'],0,'Si el giro es mucho más rápido.'],
['carrera','En RMN, al enfriar mucho el ciclohexano…',['desaparece la señal','la señal se divide en dos','no cambia nada'],1,'Se distinguen axiales y ecuatoriales.']],
resumen:['Las conformaciones se convierten unas en otras girando enlaces.','Alternada mejor que eclipsada; anti mejor que gauche.','En la silla, los grupos grandes prefieren el ecuador.','Diferencias de pocos kJ/mol fijan la proporción y a veces la velocidad.'],
fuentes:[['Wikipedia · Isomería conformacional',wiki('Isomería conformacional')],['Wikipedia · Conformación del ciclohexano',wiki('Conformación del ciclohexano')],['Wikipedia · Tensión anular',wiki('Tensión anular')]]
})

ampliar('Q10.03',{
minutos:50,
pregunta:'¿Por qué la misma molécula huele a menta o a comino según sea derecha o izquierda?',
clave:r`Porque tu nariz también tiene mano. Un carbono con cuatro grupos distintos se puede montar de dos maneras, que son imagen una de otra en un espejo. Ninguna propiedad corriente las distingue, salvo encontrarse con otra cosa que tenga mano, como una proteína. Igual que un guante: para la mesa da lo mismo; para tu mano, no.`,
objetivos:['Reconocer centros quirales.','Asignar R, S, E y Z.','Contar estereoisómeros y detectar formas meso.','Calcular el exceso enantiomérico.'],
requiere:['Q10.01','Q09.08'],
abre:['Q10.05','Q10.06','Q12.02'],
matematicas:[
{t:'Contar y pesar mezclas',p:[
r`Con $n$ centros hay como mucho $2^n$ combinaciones. El **exceso** de un enantiómero es $\%R-\%S$. Con $90\ud{\%}$ y $10\ud{\%}$, $80\ud{\%}$. Al revés: con un exceso de $80$, el mayoritario es $\frac{100+80}{2}=90\ud{\%}$.`]}],
niveles:{
base:[
{t:'Cuatro grupos distintos',p:[
r`Tus manos tienen los mismos dedos en el mismo orden y no encajan una sobre otra. A las moléculas que hacen lo mismo se las llama **quirales**, y a la pareja, **enantiómeros**. La causa más común es un carbono unido a cuatro cosas diferentes.`,
{tabla:{cab:['Sustancia','Una forma','La otra'],filas:[['Carvona','Menta','Comino'],['Limoneno','Naranja','Trementina, limón'],['Ibuprofeno','Quita el dolor','Casi inactiva; el cuerpo la convierte'],['Aspartamo','Dulce','Amarga (otra combinación de centros)']]}},
r`Tus proteínas usan solo aminoácidos zurdos y tu ADN, solo azúcares diestros. Nadie sabe con seguridad por qué la vida eligió así.`]},
{t:'La talidomida',p:[
r`Se vendió a finales de los cincuenta contra las náuseas del embarazo, como mezcla de las dos manos. Nacieron más de diez mil niños con los brazos y las piernas sin desarrollar. Una de las formas era la dañina. Vender solo la otra no lo habría evitado: en la sangre se convierten una en otra en unas horas.`,
r`De aquel desastre salieron las normas actuales de ensayo de medicamentos. Hoy se usa, con controles muy estrictos, en la lepra y el mieloma.`]}],
intermedio:[
{t:'R o S',p:[
{pasos:[
['Ordena los cuatro grupos','Por número atómico del primer átomo: I > Br > Cl > S > O > N > C > H.'],
['Si hay empate','Mira los átomos siguientes, hasta la primera diferencia. Un doble enlace cuenta como dos átomos.'],
['Coloca el menor detrás','Mira la molécula con el grupo 4 lejos de ti.'],
['Recorre 1, 2, 3',r`Como las agujas del reloj: **R**. Al contrario: **S**.`]]},
{figura:molecula('Un centro con sus prioridades',190,[[280,95,280,45],[280,95,222,125],[280,95,335,128]],[[280,30,'OH (1)','var(--c2)'],[185,135,'COOH (2)','var(--c1)'],[375,138,'CH₃ (3)','var(--c3)'],[330,85,'H, detrás']],[['texto',280,180,'1 → 2 → 3 contra el reloj: S']]),pie:'Ácido láctico S, el que se acumula en los músculos.'},
r`Con un modelo de bolas se entiende antes que con palabras. R y S son etiquetas de dibujo. No dicen hacia dónde gira la luz: eso se mide y se escribe (+) o (−).`]},
{t:'E o Z',p:[
r`Un doble enlace no gira. Si en cada extremo hay dos grupos distintos, existen dos isómeros. Con las mismas prioridades: si los importantes están del mismo lado, **Z**; si están en lados opuestos, **E**. En las grasas, casi todos los dobles enlaces naturales son *cis* (Z), que doblan la cadena y mantienen el aceite líquido. Las grasas *trans* son rectas y se empaquetan.`]},
{t:'Más de un centro',p:[
r`Con dos centros hay hasta cuatro isómeros: dos parejas de espejos. Los que no son espejo entre sí son **diastereoisómeros**, y esos sí tienen distinto punto de fusión y solubilidad. Si los dos centros llevan los mismos grupos, uno de los isómeros puede tener un plano de simetría: es la forma **meso**, con centros quirales y sin quiralidad. El ácido tartárico tiene tres isómeros, no cuatro.`]}],
carrera:[
{t:'Pasteur y las pinzas',p:[
r`En 1848, Louis Pasteur cristalizó una sal del ácido tartárico que no giraba la luz. Con una lupa vio cristales de dos formas, unos espejo de otros, y los separó a mano. Disueltos por separado, unos giraban la luz a la derecha y otros, a la izquierda. Tuvo suerte: pocas sales lo hacen, y solo por debajo de $26$ °C.`,
r`Una mezcla a partes iguales es un **racemato**. Hoy se separa con una columna de cromatografía quiral, con una sal quiral o con una enzima que solo transforma una mano. El rendimiento máximo de separar es del $50\ud{\%}$, salvo que la otra mitad se pueda volver a mezclar y repetir.`]},
{t:'Dos caras de un plano',p:[
r`Un carbonilo plano con dos grupos distintos tiene dos **caras**, *re* y *si*. Si el nucleófilo entra por igual por las dos, sale un racemato. Para obtener una sola mano hace falta una influencia quiral: el sustrato, el disolvente o, mejor, el **catalizador**, que se reutiliza ([[Q09.11]]).`,
r`La diferencia entre las dos barreras necesaria no es grande:`,
{f:r`\frac{k_R}{k_S}=e^{\Delta\Delta G^\ddagger/RT}`},
{tabla:{cab:['ΔΔG‡ (kJ/mol), 25 °C','Razón','ee (%)'],filas:[['2,0','2,2','38'],['5,7','10','82'],['11,4','100','98'],['13,1','199','99']]}},
r`Son energías parecidas a la de girar un enlace. Por eso diseñar estos catalizadores es tan delicado, y por eso ayuda enfriar.`]},
{t:'Quiral sin carbono quiral',p:[
{lista:['**Atropisómeros**: dos anillos unidos por un enlace que no puede girar porque los grupos chocan. El BINAP, ligando de muchos catalizadores, es así. Se consideran separables si la barrera pasa de unos 100 kJ/mol.','**Alenos**, C=C=C, con los extremos en planos perpendiculares.','**Hélices**, como el ADN o ciertos anillos fusionados.']},
r`Al revés también pasa: el nitrógeno de una amina con tres grupos distintos se da la vuelta como un paraguas miles de millones de veces por segundo, y no se puede separar.`]},
{t:'D y L',p:[
r`Antes de los rayos X se comparaba todo con el gliceraldehído, en la **proyección de Fischer**: la cadena en vertical, lo horizontal hacia el lector. Los azúcares naturales son D y los aminoácidos, L. Sigue en uso, y no equivale a R y S: la cisteína natural es L y a la vez R, porque el azufre cambia el orden de prioridades. Emil Fischer eligió la mano al azar en 1891. En 1951 los rayos X mostraron que había acertado.`]}]},
formulas:[
{n:'Número máximo de estereoisómeros',f:r`N=2^n`,d:r`$n$: centros y dobles enlaces E/Z. Menos si hay formas meso.`},
{n:'Exceso enantiomérico',f:r`ee=\frac{R-S}{R+S}=\frac{[\alpha]_{medida}}{[\alpha]_{pura}}`,d:'En tanto por uno.'},
{n:'De barrera a selectividad',f:r`\Delta\Delta G^\ddagger=RT\ln\frac{1+ee}{1-ee}`,d:r`Con $ee=0,98$ y $298\ud{K}$, $11,4\ud{kJ/mol}$.`}],
ejemplo:{t:'¿Qué pureza tiene este naproxeno?',p:[
r`El naproxeno puro S tiene $[\alpha]=+66$. Una muestra con $0,040\ud{g/mL}$ en un tubo de $1,0\ud{dm}$ gira la luz $+2,38$°. ¿Qué $ee$ tiene y cuánto hay de la forma R, que daña el hígado?`,
{pasos:[
['Rotación específica',r`$\frac{2,38}{1,0\cdot0,040}=59,5$.`],
['Exceso',r`$\frac{59,5}{66}=0,902$: $90,2\ud{\%}$.`],
['Forma S',r`$\frac{100+90,2}{2}=95,1\ud{\%}$.`],
['Forma R',r`$4,9\ud{\%}$.`]]}],
fin:[r`Hay que seguir purificando: se exige menos del $1\ud{\%}$. En la práctica se mide con cromatografía quiral, porque una impureza que gire mucho la luz engaña al polarímetro.`],
comprueba:[['2.38/0.040/66*100',90.15,''],['(100-90.15)/2',4.92,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos centros quirales tiene el butan-2-ol?`,calc:'1',r:1,u:'',pista:'Busca un C con cuatro grupos distintos.',sol:r`Solo el carbono 2, con H, OH, CH_{3} y C_{2}H_{5}: $1$.`},
{nivel:'base',p:r`Una mezcla tiene un $75\ud{\%}$ de R. ¿Qué exceso tiene, en %?`,calc:'75-25',r:50,u:'',pista:'Resta el otro.',sol:r`$75-25=50\ud{\%}$.`},
{nivel:'intermedio',p:r`La glucosa abierta tiene cuatro centros quirales. ¿Cuántos estereoisómeros hay?`,calc:'2^4',r:16,u:'',pista:r`$2^n$. Sus extremos son distintos.`,sol:r`$2^4=16$: ocho parejas. La glucosa es uno.`},
{nivel:'intermedio',p:r`¿Cuántos estereoisómeros tiene el 2,3-dibromobutano?`,calc:'2^2-1',r:3,u:'',pista:'Los dos centros llevan lo mismo.',sol:r`Dos enantiómeros y una forma meso: $3$.`},
{nivel:'carrera',p:r`¿Qué $\Delta\Delta G^\ddagger$, en kJ/mol, da un $ee$ del $90\ud{\%}$ a $298\ud{K}$?`,calc:'8.314*298*ln(1.9/0.1)/1000',r:7.29,u:'',pista:r`Razón $\frac{95}{5}=19$.`,sol:r`$2,478\cdot\ln19=7,29\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`Con la misma diferencia, $7,29\ud{kJ/mol}$, ¿qué razón se consigue a $195\ud{K}$ (hielo seco)?`,calc:'exp(7290/(8.314*195))',r:89.7,u:'',pista:r`$e^{\Delta\Delta G/RT}$.`,sol:r`$e^{4,497}=89,7$: un $ee$ del $97,8\ud{\%}$. Enfriar sale a cuenta.`}],
errores:[
['Creer que R gira la luz a la derecha','No hay relación. Hay que medirlo.'],
['Comparar grupos por su tamaño total','Se compara el primer átomo distinto: –CH_{2}OH gana a –C(CH_{3})_{3}.'],
['Contar siempre 2ⁿ','Las formas meso reducen el número.']],
test:[
['base','Un carbono quiral tiene…',['dos grupos iguales enfrentados','un doble enlace','cuatro grupos distintos'],2,'Así no hay plano de simetría.'],
['base','Dos enantiómeros tienen distinto…',['punto de fusión','efecto en un receptor','número de átomos'],1,'El receptor también es quiral.'],
['base','Un racemato es…',['una mezcla de las dos manos','una sustancia que siempre es tóxica','un isómero plano'],0,'No gira la luz.'],
['intermedio','Entre –OH, –CH_{3}, –Br y –H, la mayor prioridad es de…',['–OH','–Br','–CH_{3}'],1,'Mayor número atómico.'],
['intermedio','Una grasa *trans* se empaqueta mejor porque su cadena es…',['recta','más corta','ramificada y flexible'],0,'La cis está doblada.'],
['intermedio','Una forma meso…',['gira mucho la luz','no tiene centros quirales','tiene un plano de simetría'],2,'Un centro anula al otro.'],
['carrera','Para multiplicar por cien la razón entre enantiómeros hacen falta…',['11,4 kJ/mol a 25 °C','114 kJ/mol a 25 °C','1,1 kJ/mol a 25 °C'],0,'Dos veces 5,7.'],
['carrera','Las aminas con tres grupos distintos no se separan porque…',['no tienen ningún par libre','son planas siempre','se invierten solas'],2,'Como un paraguas.'],
['carrera','La L-cisteína es R porque…',['gira la luz a la derecha','el azufre cambia las prioridades','es un azúcar'],1,'CH_{2}SH pasa delante de COOH.']],
resumen:['Quiral: no se puede superponer con su imagen en el espejo.','R/S y E/Z se asignan con las prioridades de Cahn, Ingold y Prelog.','Los diastereoisómeros sí tienen propiedades distintas.','Pocos kJ/mol entre dos barreras bastan para obtener casi una sola mano.'],
fuentes:[['Wikipedia · Quiralidad (química)',wiki('Quiralidad (química)')],['Wikipedia · Reglas de Cahn-Ingold-Prelog',wiki('Reglas de Cahn-Ingold-Prelog')],['Wikipedia · Talidomida',wiki('Talidomida')]]
})

ampliar('Q10.04',{
minutos:50,
pregunta:'¿Hay que memorizar miles de reacciones, o se pueden deducir?',
clave:r`Se deducen casi todas con una idea: los electrones van de donde **sobran** a donde **faltan**. Lo rico en electrones se llama **nucleófilo**; lo pobre, **electrófilo**. Una flecha curva dibuja el viaje de cada par. Después se pregunta qué carga queda y si la molécula puede soportarla: repartida entre varios átomos, sí; concentrada en uno, mal.`,
objetivos:['Identificar nucleófilos y electrófilos.','Dibujar flechas curvas.','Estimar acidez con efectos inductivo y de resonancia.','Usar el postulado de Hammond y la ecuación de Hammett.'],
requiere:['Q10.01','Q07.06','Q06.08'],
abre:['Q10.05','Q10.06','Q10.07','Q10.09'],
matematicas:[
{t:'Restar pKa para saber hacia dónde va',p:[
r`En $HA+B^-\rightleftharpoons A^-+HB$, $K=10^{pK_a(HB)-pK_a(HA)}$. Un ácido de pKa $5$ con la base de un ácido de pKa $10$: $K=10^{5}$, va entero. La reacción va hacia el ácido **más débil**, el de pKa mayor.`]}],
niveles:{
base:[
{t:'Sobran o faltan',p:[
{tabla:{cab:['Ricos: nucleófilos','Pobres: electrófilos'],filas:[['Cargas negativas: OH^{−}, CN^{−}, I^{−}','Cargas positivas: H^{+}, NO_{2}^{+}'],['Pares libres: NH_{3}, H_{2}O','Carbono unido a O, N o halógeno'],['Dobles enlaces C=C','Átomos con octeto incompleto: BF_{3}, AlCl_{3}']]}},
r`El carbono de un C=O es pobre porque el oxígeno se queda con los electrones. Por eso lo atacan. El carbono de un C–H corriente ni da ni pide: los alcanos casi no reaccionan.`]},
{t:'Flechas curvas',p:[
r`La flecha sale de un **par de electrones** (un enlace o un par libre) y llega adonde van. Nunca sale de un H^{+}, que no tiene ninguno. Los enlaces que se forman nacen en la punta de una flecha y los que se rompen, en el origen.`,
{figura:molecula('Ataque de un hidróxido al clorometano',150,[[215,80,262,80],[238,80,238,80]],[[60,80,'HO⁻','var(--c1)'],[190,80,'H₃C','var(--tinta)'],[278,80,'Cl','var(--c2)'],[430,80,'HO–CH₃  +  Cl⁻']],[['trazo','M78 66Q125 25 180 64',{color:'var(--c1)'}],['trazo','M172 50L181 65L164 64',{color:'var(--c1)'}],['trazo','M240 70Q262 40 282 64',{color:'var(--c2)'}],['trazo','M283 50L283 66L268 58',{color:'var(--c2)'}],['flecha',310,80,350,80,'']]),pie:'El oxígeno da un par al carbono y, a la vez, el cloro se lleva el del enlace.'},
r`Dos comprobaciones salvan casi todos los errores: ningún carbono acaba con cinco enlaces, y la carga total es la misma antes y después.`]}],
intermedio:[
{t:'Dos maneras de empujar electrones',p:[
{lista:['**Inductivo**: un átomo electronegativo tira a través de los enlaces sencillos. Se nota mucho al lado y casi nada a tres enlaces.','**De resonancia**: un par libre o un doble enlace se reparte por orbitales paralelos. Llega más lejos y suele pesar más.']},
r`Se ven en la acidez. Cuanto mejor soporta la molécula la carga que queda, más fuerte es el ácido:`,
{tabla:{cab:['Ácido','pKa','Qué estabiliza el anión'],filas:[['CH_{3}CH_{2}OH','16','Nada: carga en un O'],['Fenol','10','Resonancia con el anillo'],['CH_{3}COOH','4,8','Resonancia entre dos O'],['ClCH_{2}COOH','2,9','Lo anterior y un cloro que tira'],['Cl_{3}CCOOH','0,7','Tres cloros']]}}]},
{t:'Una tabla que conviene saberse',p:[
{tabla:{cab:['Compuesto','pKa aproximado'],filas:[['HCl','−7'],['R–COOH','5'],['Fenol, NH_{4}^{+}','9 a 10'],['H_{2}O, alcoholes','14 a 16'],['CH junto a C=O','19 a 20'],['Acetileno','25'],['H_{2}','35'],['NH_{3}','38'],['CH_{4}','50']]}},
r`Con ella se sabe qué base hace falta para arrancar cada protón. Y también qué grupo se marchará bien: los **buenos grupos salientes** son bases débiles. El I^{−} se va; el OH^{−}, no, salvo que antes se le ponga un protón y se vaya como agua.`]},
{t:'Carbonos con carga',p:[
r`Un **carbocatión**, C^{+}, tiene seis electrones. Sus vecinos lo ayudan: cuantos más carbonos lleve, mejor. Terciario > secundario > primario. Y si está junto a un doble enlace o un anillo (**alílico**, **bencílico**), la carga se reparte. Un **carbanión**, C^{−}, al revés: cuantos más carbonos, peor. Le ayudan los grupos que tiran de electrones. Un **radical**, C•, con un electrón suelto, sigue el mismo orden que el carbocatión, pero con diferencias más pequeñas. Estas tres especies viven muy poco, y casi todos los mecanismos pasan por una de ellas.`]}],
carrera:[
{t:'Hammond: adivinar la cima',p:[
r`El estado de transición no se puede ver, pero se parece a lo que tenga más cerca en energía. En un paso muy **endotérmico** se parece al producto. Formar un carbocatión lo es, así que todo lo que estabiliza al carbocatión baja también la barrera. Gracias a ese puente, hablar de estabilidades sirve para hablar de velocidades.`,
r`Y explica la selectividad. Es como elegir camino: con prisa se coge el primero que aparece; con calma se comparan. Un radical cloro, muy reactivo, tiene una cima temprana y apenas distingue entre hidrógenos: $1:4:5$ entre primario, secundario y terciario. El bromo, más perezoso, tiene una cima tardía: $1:80:1600$.`]},
{t:'Control cinético y termodinámico',p:[
r`Si hay dos productos, uno se forma antes (barrera menor) y otro es más estable. En frío y con poco tiempo gana el primero. En caliente, si la reacción es reversible, el segundo. Al sumar HBr al buta-1,3-dieno, a $-80$ °C sale un $80\ud{\%}$ del producto 1,2; a $40$ °C, un $80\ud{\%}$ del 1,4 ([[Q10.06]]).`]},
{t:'Ponerle número: Hammett',p:[
r`Louis Hammett comparó en 1937 ácidos benzoicos con distintos grupos. A cada grupo le asignó $\sigma$, lo que tira (+) o empuja (−). Cada reacción tiene su sensibilidad $\rho$:`,
{f:r`\log_{10}\frac{k}{k_0}=\rho\,\sigma`},
{tabla:{cab:['Grupo en para','σ'],filas:[['NH_{2}','−0,66'],['OCH_{3}','−0,27'],['CH_{3}','−0,17'],['H','0'],['Cl','+0,23'],['NO_{2}','+0,78']]}},
r`Si $\rho$ es positivo, en la cima se acumula carga **negativa**: los grupos que tiran ayudan. Si es negativo, positiva. La hidrólisis de ésteres en base tiene $+2,5$; la formación de un carbocatión bencílico, $-4,5$. Con media docena de medidas de velocidad se sabe cómo es un estado que dura menos de una billonésima de segundo.`]},
{t:'Orbitales que se buscan',p:[
r`Detrás de las flechas están los orbitales. El lleno de más energía del nucleófilo (**HOMO**) se solapa con el vacío de menos energía del electrófilo (**LUMO**). Cuanto más cerca, mejor. En C–Cl, el LUMO es el antienlazante, que apunta por **detrás** del carbono: el ataque llega por ahí y rompe el enlace. En C=O es $\pi^*$, y el nucleófilo entra inclinado, a unos $107$° ([[Q10.09]]). También se entiende por qué unos nucleófilos prefieren un sitio y otros, otro. Los pequeños y cargados buscan la carga positiva; los grandes y deformables, como el azufre o el yoduro, el mejor solape. Es la misma idea de duros y blandos de los complejos ([[Q09.07]]).`]}]},
formulas:[
{n:'Equilibrio ácido-base',f:r`K=10^{\,pK_a(HB)-pK_a(HA)}`,d:r`$HA$ es el ácido de la izquierda.`},
{n:'Hammett',f:r`\log_{10}\frac{k}{k_0}=\rho\sigma`,d:r`$k_0$: con H en lugar del grupo.`},
{n:'Control cinético',f:r`\frac{[P_1]}{[P_2]}=\frac{k_1}{k_2}=e^{-(\Delta G_1^\ddagger-\Delta G_2^\ddagger)/RT}`,d:'Si no hay vuelta atrás.'}],
ejemplo:{t:'¿Qué base hace falta para el acetileno?',p:[
r`Se quiere quitar un protón al acetileno (pKa $25$). Compara NaOH (agua, $15,7$) y NaNH_{2} (amoniaco, $38$).`,
{pasos:[
['Con NaOH',r`$K=10^{15,7-25}=5\cdot10^{-10}$. Nada.`],
['Con NaNH_{2}',r`$K=10^{38-25}=10^{13}$. Todo.`],
['Disolvente',r`No puede ser agua: se protonaría al instante.`],
['Después','El acetiluro es un nucleófilo que forma enlaces C–C.']]}],
fin:[r`Con una resta se elige el reactivo sin ir al laboratorio. La regla práctica: la base debe tener un ácido conjugado al menos tres unidades de pKa por encima.`],
comprueba:[['10^(15.7-25)*1e10',5.01,''],['ln(10^(38-25))/ln(10)',13,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos pares de electrones mueve cada flecha curva de dos puntas?`,calc:'1',r:1,u:'',pista:'Un enlace es un par.',sol:r`Siempre $1$ par. Las flechas de media punta, de los radicales, mueven un solo electrón.`},
{nivel:'base',p:r`Un ácido tiene pKa $5$ y otro, $9$. ¿Cuántas veces mayor es la $K_a$ del primero?`,calc:'10^(9-5)',r:10000,u:'',pista:'Diez por unidad.',sol:r`$10^{4}=10\,000$.`},
{nivel:'intermedio',p:r`¿Cuánto vale $\log K$ de fenol (pKa $10$) + HCO_{3}^{−} (H_{2}CO_{3}, $6,4$)?`,calc:'6.4-10',r:-3.6,u:'',pista:'Resta los pKa.',sol:r`$6,4-10=-3,6$: el fenol no se disuelve en bicarbonato, y un ácido carboxílico sí. Sirve para separarlos.`},
{nivel:'intermedio',p:r`Una reacción tiene dos caminos con barreras que difieren en $5,0\ud{kJ/mol}$. ¿Qué razón de productos da a $200\ud{K}$ por control cinético?`,calc:'exp(5000/(8.314*200))',r:20.2,u:'',pista:r`$e^{\Delta\Delta G/RT}$.`,sol:r`$e^{3,007}=20,2$ a uno.`},
{nivel:'carrera',p:r`La hidrólisis de un éster benzoico tiene $\rho=2,5$. ¿Cuántas veces más rápido va con NO_{2} en *para* ($\sigma=0,78$)?`,calc:'10^(2.5*0.78)',r:89,u:'',pista:r`$10^{\rho\sigma}$.`,sol:r`$10^{1,95}=89$ veces.`},
{nivel:'carrera',p:r`En la cloración del propano hay $6$ H primarios y $2$ secundarios, con reactividad $1:4$. ¿Qué porcentaje de 2-cloropropano sale?`,calc:'100*2*4/(6*1+2*4)',r:57.1,u:'',pista:'Número por reactividad.',sol:r`$\frac{8}{14}=57,1\ud{\%}$.`}],
errores:[
['Sacar flechas de un H⁺','No tiene electrones. La flecha va hacia él.'],
['Creer que un pKa alto es un ácido fuerte','Es al contrario.'],
['Olvidar el disolvente','Una base más fuerte que la del disolvente se gasta con él.']],
test:[
['base','Un nucleófilo es una especie…',['rica en electrones','pobre en electrones','siempre metálica'],0,'Da un par.'],
['base','Una flecha curva empieza en…',['el núcleo del carbono','un H^{+}','un par de electrones'],2,'Y acaba donde van.'],
['base','En un C=O, el carbono es…',['rico en electrones, como el O','pobre en electrones','neutro del todo'],1,'El oxígeno tira de ellos.'],
['intermedio','El fenol es más ácido que el etanol porque…',['tiene más masa','hace más enlaces de hidrógeno','su anión reparte la carga'],2,'Por el anillo.'],
['intermedio','El carbocatión más estable de estos es…',['primario','terciario','metilo'],1,'Tres carbonos vecinos lo ayudan.'],
['intermedio','Un buen grupo saliente es…',['una base débil','una base muy fuerte','un metal'],0,'Soporta bien la carga.'],
['carrera','Según Hammond, en un paso muy endotérmico la cima se parece…',['al reactivo','al producto','al disolvente'],1,'Está más cerca de él en energía.'],
['carrera',r`Si $\rho$ es negativo, en el estado de transición aparece…`,['carga negativa','un radical','carga positiva'],2,'Los grupos que empujan electrones aceleran.'],
['carrera','En caliente y con reacción reversible domina el producto…',['más estable','que se forma antes','de menor masa'],0,'Control termodinámico.']],
resumen:['Los electrones van del nucleófilo al electrófilo.','La resonancia y el efecto inductivo estabilizan cargas.','Comparar pKa predice equilibrios y grupos salientes.','Hammond une estabilidad y velocidad; Hammett la mide.'],
fuentes:[['Wikipedia · Mecanismo de reacción',wiki('Mecanismo de reacción')],['Wikipedia · Nucleófilo',wiki('Nucleófilo')],['Wikipedia · Carbocatión',wiki('Carbocatión')],['Wikipedia · Efecto inductivo',wiki('Efecto inductivo')]]
})

ampliar('Q10.05',{
minutos:55,
pregunta:'¿Por qué el mismo reactivo unas veces sustituye y otras deja un doble enlace?',
clave:r`Un grupo que se va, como un bromuro, deja un carbono pobre en electrones. El reactivo puede atacar ese carbono (**sustitución**) o llevarse un hidrógeno del vecino (**eliminación**). Decide el espacio. Si el carbono está despejado, sustituye; si está rodeado, no llega y arranca un H. La fuerza de la base, el disolvente y la temperatura terminan de inclinar la balanza.`,
objetivos:['Distinguir SN1, SN2, E1 y E2.','Predecir el producto según sustrato y reactivo.','Explicar la estereoquímica de cada mecanismo.','Usar datos cinéticos para identificarlos.'],
requiere:['Q10.03','Q10.04','Q06.06'],
abre:['Q10.06','Q10.08','Q13.11'],
matematicas:[
{t:'La velocidad delata',p:[
r`Si al doblar la concentración de nucleófilo la velocidad se dobla, este participa en el paso lento. Si no cambia nada, llega después. Con $v=k[RX][Nu]$ y datos $1,0$ y $2,0$ al doblar Nu, el orden es $\frac{\ln2}{\ln2}=1$.`]}],
niveles:{
base:[
{t:'Dos caminos para cambiar un grupo',p:[
{tabla:{cab:['','SN2: de un golpe','SN1: en dos tiempos'],filas:[['Cómo','El que llega empuja al que sale','Primero se va uno; luego entra otro'],['Velocidad','k[RX][Nu]','k[RX]'],['Carbono','Mejor CH_{3} y primario','Mejor terciario'],['Forma','Se invierte','Se mezcla']]}},
r`**SN2** es como sentarse en un asiento de autobús empujando al que está. Hay que llegar por detrás y que haya sitio. **SN1** es esperar a que se levante. Solo se levanta si está cómodo de pie, es decir, si el carbocatión es estable.`]},
{t:'O llevarse un hidrógeno',p:[
r`Una base fuerte puede arrancar un H del carbono **de al lado**. Los dos electrones forman un doble enlace y el grupo saliente se va: es la **eliminación**.`,
{f:r`CH_3CH_2CH_2Br+\text{base}\to CH_3CH=CH_2+H\text{–base}^++Br^-`},
r`Si se pueden formar dos alquenos, casi siempre gana el que tiene más carbonos sobre el doble enlace, porque es más estable. Es la regla de **Záitsev**. Calentar favorece la eliminación: de dos partículas salen tres y aumenta la entropía.`]}],
intermedio:[
{t:'SN2 por dentro',p:[
r`El nucleófilo entra por la cara **opuesta** al grupo que sale. En el punto más alto, el carbono tiene cinco vecinos, tres de ellos en un plano. Después se dobla como un paraguas al viento: R pasa a tener la disposición contraria (**inversión de Walden**).`,
r`El espacio manda. Velocidades relativas:`,
{tabla:{cab:['CH_{3}Br','CH_{3}CH_{2}Br','(CH_{3})_{2}CHBr','(CH_{3})_{3}CBr'],filas:[['30','1','0,03','Casi cero, no va por aquí']]}},
{lista:['**Buenos nucleófilos**: I^{−}, HS^{−}, CN^{−}, N_{3}^{−}, RO^{−}. Regulares: Cl^{−}, NH_{3}. Malos: agua, alcoholes.','**Buenos grupos salientes**: tosilato, I^{−}, Br^{−}, Cl^{−}, agua. Malos: F^{−}, OH^{−}.','**Disolvente**: acetona, DMSO o DMF. No sujetan al nucleófilo, y este va hasta un millón de veces más deprisa que en alcohol.']}]},
{t:'SN1 por dentro',p:[
r`El paso lento es la salida. Un disolvente como agua o etanol ayuda envolviendo los dos iones. El carbocatión es plano y el nucleófilo entra por las dos caras: se pierde la mano. En la práctica hay algo más de inversión, porque el grupo saliente tarda en alejarse y tapa un lado.`,
r`Ojo con las **transposiciones**. Un carbocatión secundario junto a uno que sería terciario coge un H o un CH_{3} del vecino y se convierte en él. Entonces el producto aparece con el esqueleto cambiado.`]},
{t:'Quién gana',p:[
{tabla:{cab:['Sustrato','Nucleófilo bueno, base débil','Base fuerte pequeña','Base fuerte y voluminosa'],filas:[['CH_{3}','SN2','SN2','SN2'],['Primario','SN2','SN2','E2'],['Secundario','SN2','E2','E2'],['Terciario','SN1 y E1','E2','E2']]}},
r`Ejemplos: I^{−} es lo primero, CH_{3}CH_{2}O^{−} lo segundo y (CH_{3})_{3}CO^{−} lo tercero. Con terciarios, nunca SN2. Si dudas, hazte tres preguntas en este orden: ¿cómo es el carbono?, ¿el reactivo es una base fuerte?, ¿qué disolvente hay? Casi siempre basta con las dos primeras.`]}],
carrera:[
{t:'La eliminación E2 exige postura',p:[
r`El H y el grupo saliente tienen que estar en el mismo plano y en lados opuestos: **antiperiplanares**. Solo así el orbital del C–H se solapa con el antienlazante del C–X mientras nace el doble enlace. En una cadena basta con girar. En un ciclohexano, los dos deben ser axiales ([[Q10.02]]), y eso puede obligar a formar el alqueno menos estable.`,
r`Con bases voluminosas también se incumple Záitsev: cogen el H más accesible y dan el alqueno del extremo (**Hofmann**).`]},
{t:'Pruebas de un mecanismo',p:[
{lista:['**Orden de reacción**: uno para SN1 y E1; dos para SN2 y E2.','**Estereoquímica**: inversión limpia en SN2. Edward Hughes y Christopher Ingold lo demostraron en 1935 con yodo radiactivo: la pérdida de rotación iba al doble de velocidad que la entrada de yodo.','**Efecto isotópico**: con D en lugar de H, E2 va de 3 a 8 veces más lenta; SN1, casi igual.','**Sal común**: añadir Br^{−} frena una SN1 de un bromuro, porque el carbocatión puede volver atrás.','**Hammett**: ρ muy negativo si hay carbocatión.']}]},
{t:'El vecino ayuda',p:[
r`El **gas mostaza**, S(CH_{2}CH_{2}Cl)_{2}, es un cloruro primario y reacciona con agua en minutos. El azufre ataca desde dentro, expulsa el cloruro y forma un anillo de tres miembros con carga, muy tenso. Ese anillo se une a las guaninas del ADN. Fue un arma en 1917. Cambiando el azufre por nitrógeno salió, en los años cuarenta, la primera quimioterapia, y la ciclofosfamida se sigue usando.`,
r`Cuando un grupo vecino participa, la configuración se **conserva**: dos inversiones seguidas.`]},
{t:'Sustituciones en la célula',p:[
r`Tu cuerpo usa SN2 sin halógenos. La S-adenosilmetionina lleva un CH_{3} unido a un S^{+}, un grupo saliente magnífico. Con ella se ponen los metilos del ADN que apagan genes. Una enzima coloca los dos reactivos en línea y a la distancia justa: acelera unos $10^{15}$ de veces. Por el mismo motivo, los agentes que metilan, como el CH_{3}I o el sulfato de dimetilo, son cancerígenos: hacen SN2 con el ADN sin que nadie se lo pida.`]}]},
formulas:[
{n:'SN2',f:r`v=k[RX][Nu]`,d:'Un solo paso. Inversión.'},
{n:'SN1',f:r`v=k[RX]`,d:'El nucleófilo llega después del paso lento.'},
{n:'Fracción de sustitución',f:r`x_S=\frac{k_S}{k_S+k_E}`,d:'Si los dos caminos tienen el mismo orden.'}],
ejemplo:{t:'¿Es SN1 o SN2?',p:[
r`Un bromuro reacciona con NaCN. Con $0,10\ud{M}$ de los dos, $v=2,4\cdot10^{-5}\ud{M/s}$. Con $0,10$ de bromuro y $0,30$ de cianuro, $7,2\cdot10^{-5}$. El producto de una sola mano gira la luz. ¿Qué mecanismo es, cuánto vale $k$ y cuánto tarda la mitad con cianuro $1,0\ud{M}$?`,
{pasos:[
['Orden en cianuro',r`Triplica, y la velocidad también: uno.`],
['Mecanismo','Participa el nucleófilo y se conserva una sola mano: SN2.'],
['Constante',r`$\frac{2,4\cdot10^{-5}}{0,10\cdot0,10}=2,4\cdot10^{-3}\ud{L/(mol\,s)}$.`],
['Semivida',r`Con cianuro en exceso: $\frac{\ln2}{2,4\cdot10^{-3}\cdot1,0}=289\ud{s}$.`]]}],
fin:[r`Falta un detalle para cerrarlo: comprobar que la mano del producto es la **contraria**. Si fuera la misma, habría un grupo vecino ayudando.`],
comprueba:[['2.4e-5/(0.10*0.10)*1000',2.4,''],['ln(2)/2.4e-3',288.8,'']]},
ejercicios:[
{nivel:'base',p:r`En una SN2 se dobla el bromuro y se triplica el nucleófilo. ¿Por cuánto se multiplica la velocidad?`,calc:'2*3',r:6,u:'',pista:'Orden uno en cada uno.',sol:r`$2\cdot3=6$.`},
{nivel:'base',p:r`¿Y si la reacción fuera SN1?`,calc:'2*1',r:2,u:'',pista:'El nucleófilo no cuenta.',sol:r`Solo $2$.`},
{nivel:'intermedio',p:r`¿Cuántos alquenos distintos, contando E y Z, puede dar el 2-bromobutano por E2?`,calc:'3',r:3,u:'',pista:'But-1-eno y but-2-eno.',sol:r`But-1-eno, (E)-but-2-eno y (Z)-but-2-eno: $3$. El E es el mayoritario.`},
{nivel:'intermedio',p:r`Un sustrato da SN2 con $k_S=4,0\cdot10^{-4}$ y E2 con $k_E=1,0\cdot10^{-4}$. ¿Qué porcentaje sustituye?`,calc:'100*4/(4+1)',r:80,u:'',pista:r`$\frac{k_S}{k_S+k_E}$.`,sol:r`$\frac{4}{5}=80\ud{\%}$.`},
{nivel:'carrera',p:r`La eliminación tiene una barrera $8,0\ud{kJ/mol}$ mayor que la sustitución, e iguales entropías. ¿Qué razón S/E hay a $353\ud{K}$?`,calc:'exp(8000/(8.314*353))',r:15.3,u:'',pista:r`$e^{\Delta E/RT}$.`,sol:r`$e^{2,726}=15,3$. A $298\ud{K}$ era $25$: calentar favorece la eliminación.`},
{nivel:'carrera',p:r`Una SN1 con $k=1,2\cdot10^{-3}\ud{s^{-1}}$ da un $58\ud{\%}$ del producto invertido y un $42\ud{\%}$ del retenido. ¿Qué $ee$ tiene, en %?`,calc:'58-42',r:16,u:'',pista:'Resta. La constante no hace falta.',sol:r`$58-42=16\ud{\%}$ a favor de la inversión: el grupo saliente tapa un lado.`}],
errores:[
['Proponer SN2 en un carbono terciario','No cabe nadie por detrás.'],
['Confundir nucleófilo con base','Uno busca carbono; la otra, hidrógeno. El I^{−} es buen nucleófilo y mala base.'],
['Querer sustituir un OH directamente','Es mal grupo saliente. Hay que protonarlo o convertirlo en tosilato.']],
test:[
['base','En una SN2, el nucleófilo entra por…',['el mismo lado que el grupo saliente','el lado opuesto','cualquier lado'],1,'Por eso hay inversión.'],
['base','Un carbono terciario sustituye por…',['SN1','SN2, si se calienta mucho','ninguna vía posible'],0,'Su carbocatión es estable.'],
['base','En una eliminación se forma…',['un alcohol','un anillo','un doble enlace'],2,'Se pierden H y el grupo saliente.'],
['intermedio','El mejor grupo saliente de estos es…',['OH^{−}','F^{−}','I^{−}'],2,'La base más débil.'],
['intermedio','Una SN2 va mucho más deprisa en DMSO que en etanol porque…',['el nucleófilo queda libre de enlaces de hidrógeno','el DMSO es un ácido','el etanol hierve'],0,'No lo tiene sujeto.'],
['intermedio','Según Záitsev, domina el alqueno…',['menos sustituido','más sustituido','del extremo'],1,'Es el más estable.'],
['carrera','La E2 pide que H y grupo saliente estén…',['eclipsados','a 90°','antiperiplanares'],2,'En un plano y enfrentados.'],
['carrera','Un efecto isotópico de 7 al cambiar H por D indica que…',['ese C–H se rompe en el paso lento','hay un carbocatión','no participa ninguna base'],0,'Propio de una E2.'],
['carrera','El gas mostaza reacciona tan deprisa porque…',['es un cloruro terciario','su azufre expulsa al cloruro','es muy volátil'],1,'Participación de grupo vecino.']],
resumen:['SN2: un paso, inversión, carbonos despejados.','SN1: carbocatión, mezcla de manos, carbonos terciarios.','E2 necesita base fuerte y geometría antiperiplanar.','Cinética, estereoquímica e isótopos descubren el mecanismo.'],
fuentes:[['Wikipedia · Reacción SN2',wiki('Reacción SN2')],['Wikipedia · Reacción SN1',wiki('Reacción SN1')],['Wikipedia · Reacción de eliminación',wiki('Reacción de eliminación')],['Wikipedia · Regla de Záitsev',wiki('Regla de Záitsev')]]
})

ampliar('Q10.06',{
minutos:50,
pregunta:'¿Cómo se convierte un aceite líquido en margarina?',
clave:r`Añadiendo hidrógeno a sus dobles enlaces. Un **doble enlace** tiene un par de electrones poco sujeto, el $\pi$, que se ofrece a cualquiera que los necesite. Se rompe ese enlace débil y se forman dos sencillos fuertes: es la **adición**. Según el reactivo se añaden H_{2}, agua, halógenos u oxígeno, y con las reglas adecuadas se elige en qué carbono entra cada cosa.`,
objetivos:['Predecir el producto con la regla de Markóvnikov.','Explicar adiciones sin y anti.','Comparar hidroboración, epoxidación y ozonólisis.','Describir la química de los alquinos y los dienos.'],
requiere:['Q10.03','Q10.04','Q10.05','Q09.11'],
abre:['Q10.07','Q10.08','Q10.11','Q10.12'],
matematicas:[
{t:'Índice de yodo',p:[
r`Mide cuántos dobles enlaces tiene una grasa: gramos de I_{2} ($253,8\ud{g/mol}$) que consumen $100\ud{g}$. Si un aceite de $880\ud{g/mol}$ tiene cinco dobles enlaces: $\frac{100}{880}\cdot5\cdot253,8=144$. La manteca ronda $60$; el aceite de oliva, $85$; el de girasol, $130$.`]}],
niveles:{
base:[
{t:'Dos enlaces distintos',p:[
r`En C=C hay un enlace $\sigma$ fuerte y uno $\pi$, por encima y por debajo del plano, más débil y a la vista. Las adiciones gastan el $\pi$:`,
{tabla:{cab:['Se añade','Sale','Ejemplo'],filas:[['H_{2} con níquel','Alcano','Margarina'],['Br_{2}','Dibromuro','Prueba: el agua de bromo se decolora'],['H_{2}O con ácido','Alcohol','Etanol industrial'],['HCl','Cloruro','Cloroetano'],['Él mismo, muchas veces','Plástico','Polietileno']]}},
r`La prueba del bromo sirve para saber en un segundo si un aceite tiene dobles enlaces.`,
r`El más sencillo, el **etileno**, es la sustancia orgánica que más se fabrica: unos doscientos millones de toneladas al año, casi todas para plásticos. También es una hormona de las plantas. Una manzana madura lo desprende y hace madurar a las de al lado. Por eso una bolsa cerrada con un plátano ablanda un aguacate duro en un par de días. Las fruterías hacen lo mismo a lo grande.`]},
{t:'Markóvnikov: a quien tiene, se le da',p:[
r`Al añadir HX a un alqueno que no es simétrico, el H va al carbono que **ya tiene más H**, y el X al otro:`,
{f:r`CH_3CH=CH_2+HBr\to CH_3CHBrCH_3`},
r`La razón: el H^{+} entra primero y deja un carbocatión. De los dos posibles se forma el más sustituido, que es más estable. No hay que memorizar la regla si se entiende eso.`]}],
intermedio:[
{t:'Por el mismo lado o por lados opuestos',p:[
{tabla:{cab:['Reactivo','Resultado','Forma','Orientación'],filas:[['H_{2} con Pd o Ni','Alcano','Sin: los dos por la misma cara','—'],['Br_{2}','Dibromuro','Anti: por caras opuestas','—'],['BH_{3} y luego H_{2}O_{2}, OH^{−}','Alcohol','Sin','Contraria a Markóvnikov'],['H_{2}O, H^{+}','Alcohol','Mezcla','Markóvnikov'],['Perácido, RCO_{3}H','Epóxido','Sin','—'],['OsO_{4}','Diol','Sin','—'],['O_{3} y luego un reductor','Dos C=O','Rompe la molécula','—']]}},
r`El bromo entra *anti* porque primero forma un anillo de tres con carga, el ion **bromonio**, que tapa una cara. El Br^{−} solo puede llegar por la otra. En la hidroboración, el boro, pobre en electrones, va al carbono más libre a la vez que pasa el H. Herbert Brown recibió el Nobel de 1979 por ella.`]},
{t:'Romper para averiguar',p:[
r`La **ozonólisis** corta la molécula por cada doble enlace y deja un C=O en cada extremo. Si de un alqueno salen acetona y propanal, el alqueno era 2-metilpent-2-eno: basta pegar los trozos. Antes de los espectros era la forma de localizar dobles enlaces. Ahora se usa para fabricar. El ozono del aire hace lo mismo con las gomas: se agrietan con los años porque el caucho natural tiene un doble enlace en cada eslabón. Los neumáticos llevan antiozonantes para retrasarlo.`]},
{t:'Margarinas y grasas trans',p:[
r`Con H_{2} y níquel se eliminan dobles enlaces y el aceite se endurece. Pero la hidrogenación es reversible: algunos se vuelven a formar girados, en *trans*. Estas grasas suben el colesterol malo, bajan el bueno y aumentan los infartos. La Unión Europea las limita a $2\ud{g}$ por cada $100$ de grasa desde 2021.`]}],
carrera:[
{t:'Medir la estabilidad con hidrógeno',p:[
r`Tres butenos dan el mismo butano y sueltan distinto calor, así que parten de distinta altura:`,
{tabla:{cab:['Alqueno','ΔH de hidrogenación (kJ/mol)'],filas:[['But-1-eno','−127'],['(Z)-but-2-eno','−120'],['(E)-but-2-eno','−116']]}},
r`Más sustituido, más estable; *trans* mejor que *cis*. El buta-1,3-dieno da $-237$ y no $-254$, el doble de $-127$: esos $17\ud{kJ}$ son la ventaja de estar **conjugado**.`]},
{t:'Dienos: dos sitios donde entrar',p:[
r`Al añadir HBr al buta-1,3-dieno sale un carbocatión alílico, con la carga repartida entre dos carbonos. El bromuro entra por uno u otro: productos 1,2 y 1,4. A $-80$ °C gana el 1,2, que está más cerca. A $40$ °C las adiciones se deshacen y rehacen, y gana el 1,4, más sustituido. Es el ejemplo clásico de control cinético y termodinámico.`]},
{t:'Radicales: la regla al revés',p:[
r`Con peróxidos, el HBr entra al contrario de Markóvnikov. Ahora lo primero que se añade es un **átomo** de bromo, que deja el radical en el carbono más sustituido. Después ese radical coge el H. Durante años, los resultados variaban de un laboratorio a otro sin explicación. En 1933, Morris Kharasch descubrió que dependía de cuánto aire había visto el alqueno guardado.`,
r`Solo funciona con HBr: con HCl o HI, uno de los dos pasos cuesta demasiado y la cadena no avanza.`]},
{t:'Alquinos',p:[
{lista:['El H de un extremo es ácido (pKa 25): con NaNH_{2} da un **acetiluro**, que ataca a un CH_{3}Br y alarga la cadena.','H_{2} con un catalizador envenenado (**Lindlar**) se para en el alqueno *cis*. Con sodio en amoniaco sale el *trans*.','Con agua, ácido y mercurio o oro da un enol, que se convierte en cetona.','Con una azida y Cu(I) se cierra un anillo de cinco: la química **clic**, Nobel de 2022. Funciona en agua, sin subproductos, y permite marcar moléculas dentro de células vivas.']},
r`Con estas piezas se elige el doble enlace que se quiera. Importa: la feromona sexual de la mariposa de la seda tiene uno *trans* y otro *cis*, y con los otros isómeros el macho apenas se inmuta.`]}]},
formulas:[
{n:'Índice de yodo',f:r`I_I=\frac{100\cdot n\cdot253,8}{M}`,d:r`$n$: dobles enlaces por molécula.`},
{n:'Adición de HX',f:r`R\text{–}CH=CH_2+HX\to R\text{–}CHX\text{–}CH_3`,d:'Markóvnikov, por carbocatión.'},
{n:'Energía de conjugación',f:r`E_c=2\Delta H(C=C)-\Delta H(\text{dieno})`,d:'En valores absolutos.'}],
ejemplo:{t:'Hidrogenar a medias un aceite',p:[
r`Un aceite tiene índice de yodo $130$ y se quiere bajar a $70$. ¿Cuánto H_{2} gastan $10\,000\ud{kg}$? ¿Cuánto calor se desprende ($120\ud{kJ}$ por doble enlace) y cuánto se calentaría ($2,0\ud{kJ/(kg\,K)}$) sin refrigerar?`,
{pasos:[
['Dobles enlaces eliminados',r`$\frac{60}{253,8}=0,236\ud{mol}$ por cada $100\ud{g}$.`],
['En diez toneladas',r`$0,2364\cdot10^{5}=23\,640\ud{mol}$.`],
['Hidrógeno',r`$23\,640\cdot2,016=47,7\ud{kg}$.`],
['Calor',r`$23\,640\cdot120=2,84\cdot10^{6}\ud{kJ}$.`],
['Calentamiento',r`$\frac{2,84\cdot10^{6}}{10\,000\cdot2,0}=142\ud{K}$.`]]}],
fin:[r`Por eso el reactor lleva serpentines y se regula echando el hidrógeno poco a poco. Con menos H_{2} disponible se forman más grasas *trans*: otra razón para vigilarlo.`],
comprueba:[['60/253.8/100*1e7*2.016/1000',47.66,''],['60/253.8/100*1e7*120/(10000*2.0)',141.8,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos moles de H_{2} gasta un mol de un aceite con cuatro dobles enlaces?`,calc:'4',r:4,u:'',pista:'Uno por doble enlace.',sol:r`$4$.`},
{nivel:'base',p:r`¿En qué carbono queda el Cl al añadir HCl al but-1-eno?`,calc:'2',r:2,u:'',pista:'El H va al que tiene más H.',sol:r`En el $2$: 2-clorobutano.`},
{nivel:'intermedio',p:r`¿Qué índice de yodo tiene el ácido oleico ($282,5\ud{g/mol}$, un doble enlace)?`,calc:'100*253.8/282.5',r:89.8,u:'',pista:r`$\frac{100\cdot253,8}{M}$.`,sol:r`$\frac{25\,380}{282,5}=89,8$.`},
{nivel:'intermedio',p:r`Un hidrocarburo C_{6}H_{10} gasta solo un mol de H_{2}. ¿Cuántos anillos tiene?`,calc:'(2*6+2-10)/2-1',r:1,u:'',pista:'Insaturación menos dobles enlaces.',sol:r`$2-1=1$: ciclohexeno, por ejemplo.`},
{nivel:'carrera',p:r`¿Cuál es la energía de conjugación si un dieno da $237\ud{kJ}$ y cada doble enlace aislado, $127$?`,calc:'2*127-237',r:17,u:'',pista:'Lo esperado menos lo medido.',sol:r`$254-237=17\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`¿Qué proporción trans/cis habría en el equilibrio del but-2-eno a $298\ud{K}$ si la diferencia de $G$ es $2,8\ud{kJ/mol}$?`,calc:'exp(2800/(8.314*298))',r:3.1,u:'',pista:r`$e^{\Delta G/RT}$.`,sol:r`$e^{1,130}=3,1$ a uno.`}],
errores:[
['Aplicar Markóvnikov a la hidroboración','Sale el alcohol contrario.'],
['Olvidar las transposiciones','Si hay un carbocatión intermedio, el esqueleto puede cambiar.'],
['Pensar que el bromo entra por una sola cara','Primero por una y luego por la opuesta: anti.']],
test:[
['base','El agua de bromo se decolora con…',['un alqueno','un alcano, en la oscuridad','agua salada'],0,'Se añade al doble enlace.'],
['base','Al añadir HBr al propeno sale sobre todo…',['1-bromopropano','propano','2-bromopropano'],2,'Markóvnikov.'],
['base','La margarina se endurece al…',['quitarle agua','añadir H_{2} a los dobles enlaces','enfriarla mucho'],1,'Las cadenas quedan rectas.'],
['intermedio','La adición de Br_{2} es anti porque pasa por…',['un ion bromonio','un radical libre','un carbanión'],0,'Tapa una de las caras.'],
['intermedio','Para obtener propan-1-ol a partir de propeno se usa…',['agua y ácido','BH_{3} y luego H_{2}O_{2}','ozono'],1,'Orientación contraria.'],
['intermedio','La ozonólisis de un alqueno da…',['dos alcanos','un polímero','dos compuestos con C=O'],2,'Corta el doble enlace.'],
['carrera','A 40 °C, el HBr y el butadieno dan sobre todo el producto…',['1,2','1,4','ninguno de los dos'],1,'Control termodinámico.'],
['carrera','Con peróxidos, el HBr se añade al revés porque…',['cambia el pH','los peróxidos son bases','primero entra un radical bromo'],2,'Y deja el radical más estable.'],
['carrera','Para pasar de un alquino a un alqueno cis se usa…',['H_{2} con catalizador de Lindlar','sodio en amoniaco','KMnO_{4} caliente'],0,'Entrega los dos H por la misma cara.']],
resumen:['Los alquenos ofrecen su par π: adiciones.','Con carbocatión, Markóvnikov; con boro o radicales, al revés.','Unas adiciones son sin y otras, anti.','La conjugación estabiliza y abre la entrada 1,4.'],
fuentes:[['OpenStax · Química 2ed, 20.1 Hidrocarburos',OS+'20-1-hidrocarburos'],['Wikipedia · Alqueno',wiki('Alqueno')],['Wikipedia · Alquino',wiki('Alquino')],['Wikipedia · Hidroboración',wiki('Hidroboración')]]
})

ampliar('Q10.07',{
minutos:50,
pregunta:'Si el benceno tiene tres dobles enlaces, ¿por qué no se comporta como un alqueno?',
clave:r`Porque no los tiene en sitios fijos. Sus seis electrones $\pi$ corren por todo el anillo y eso lo estabiliza unos $150\ud{kJ/mol}$. Añadir algo a un doble enlace rompería el circuito. El benceno prefiere **cambiar** un hidrógeno por otra cosa y conservar su anillo. Esa es la sustitución aromática, la base de tintes, medicamentos y explosivos.`,
objetivos:['Aplicar la regla de Hückel.','Describir la sustitución electrófila aromática.','Predecir la orientación de un segundo grupo.','Planear el orden de los pasos.'],
requiere:['Q10.04','Q10.06','Q03.08'],
abre:['Q10.08','Q10.11','Q12.02'],
matematicas:[
{t:'Reparto entre posiciones',p:[
r`En un anillo con un grupo quedan cinco sitios: dos *orto*, dos *meta* y uno *para*. Para comparar **posiciones** hay que dividir cada porcentaje entre cuántas hay. Con $58\ud{\%}$ orto y $38\ud{\%}$ para: $29$ por sitio orto y $38$ por el para. Gana el para, aunque salga menos.`]}],
niveles:{
base:[
{t:'El anillo',p:[
r`Michael Faraday lo encontró en 1825 en el gas de alumbrado. Su fórmula, C_{6}H_{6}, pedía muchos dobles enlaces, y sin embargo no decoloraba el bromo. Las seis uniones C–C miden lo mismo, $139\ud{pm}$, entre un enlace sencillo ($154$) y uno doble ($134$).`,
{figura:(()=>{const a=anillo(120,80),b=anillo(260,80),c=anillo(430,80);return molecula('Tres formas de dibujar el benceno',150,[...lados(a,[0,2,4]),...lados(b,[1,3,5]),...lados(c)],[[190,80,'⟷'],[345,80,'=']],[['circulo',430,80,20,{color:'var(--tinta)'}]])})(),pie:'Las dos primeras son dibujos de la misma molécula. El círculo representa los seis electrones compartidos.'},
r`El benceno causa leucemia, porque el hígado lo convierte en un epóxido que ataca al ADN. Por eso se ha sustituido por el **tolueno**, que tiene un CH_{3} por el que el cuerpo lo elimina como ácido benzoico.`]},
{t:'Dónde está',p:[
r`En la aspirina, el paracetamol, la vainilla, el TNT, el poliestireno y en tres de tus aminoácidos. También en muchos colorantes y en el caucho de los neumáticos. El nombre «aromático» viene del olor de los primeros que se conocieron. Hoy significa otra cosa: estabilidad especial. El naftaleno de las bolas antipolillas son dos anillos pegados, y el grafeno, infinitos.`]}],
intermedio:[
{t:'La regla de Hückel',p:[
r`Un anillo es aromático si es **plano**, tiene orbitales $p$ en todos sus átomos y lleva $4n+2$ electrones $\pi$: $2$, $6$, $10$… Con $4n$ ($4$, $8$) es **antiaromático**, más inestable que si no hubiera circuito, y la molécula se dobla para evitarlo.`,
{tabla:{cab:['Molécula','Electrones π','¿Aromática?'],filas:[['Benceno','6','Sí'],['C_{5}H_{5}^{−}','6','Sí: pKa 16'],['Piridina','6','Sí; su par libre queda fuera: es básica'],['Pirrol','6, con el par del N','Sí; por eso no es básico'],['Ciclobutadieno','4','Antiaromático'],['Ciclooctatetraeno','8','No: tiene forma de bañera']]}}]},
{t:'Sustituir un hidrógeno',p:[
{pasos:[
['Crear un electrófilo fuerte','El benceno es un nucleófilo perezoso.'],
['Ataque',r`El anillo da un par y queda un catión repartido por tres carbonos. Es el paso lento.`],
['Recuperar el anillo',r`Se va un H^{+} y vuelven los seis electrones.`]]},
{tabla:{cab:['Reacción','Reactivos','Electrófilo'],filas:[['Nitración','HNO_{3} + H_{2}SO_{4}','NO_{2}^{+}'],['Halogenación','Br_{2} + FeBr_{3}','Br^{+} (ligado al hierro)'],['Sulfonación','SO_{3} + H_{2}SO_{4}','SO_{3}'],['Alquilación de Friedel-Crafts','RCl + AlCl_{3}','R^{+}'],['Acilación de Friedel-Crafts','RCOCl + AlCl_{3}','RCO^{+}']]}}]},
{t:'El que llega segundo obedece al primero',p:[
{tabla:{cab:['Grupo que ya está','Velocidad','Dirige a'],filas:[['–OH, –NH_{2}, –OCH_{3}','Mucho mayor','Orto y para'],['–CH_{3}','Algo mayor','Orto y para'],['–Cl, –Br','Algo menor','Orto y para'],['–NO_{2}, –COOH, –CHO, –CF_{3}','Mucho menor','Meta']]}},
r`Los que dan electrones estabilizan el catión cuando el ataque es en *orto* o *para*, porque entonces la carga cae justo a su lado. Los que tiran de electrones lo empeoran ahí, y queda *meta* como mal menor. Los halógenos tiran por inducción (frenan) y dan por resonancia (orientan).`]}],
carrera:[
{t:'Por qué importa el orden',p:[
r`Para hacer 3-nitroacetofenona hay que acilar primero y nitrar después: el C=O dirige a *meta*. Al revés no funciona, porque Friedel-Crafts no va en anillos pobres en electrones. Para el isómero *para*, se parte de otra cosa.`,
r`La alquilación tiene dos defectos. El producto es más reactivo que el benceno y se alquila otra vez, y el carbocatión se transpone. La **acilación** evita los dos: el C=O desactiva el anillo, y después se reduce a CH_{2}. Necesita más de un mol de AlCl_{3}, porque el producto se lo queda. Eso genera mucho residuo, y la industria intenta cambiarlo por zeolitas ácidas que se reutilizan.`]},
{t:'Factores por posición',p:[
r`El tolueno se nitra unas $25$ veces más deprisa que el benceno y da $59\ud{\%}$ orto, $4\ud{\%}$ meta y $37\ud{\%}$ para. Comparado con **una** posición del benceno:`,
{f:r`f_{para}=\frac{25\cdot0,37/1}{1/6}=56\qquad f_{orto}=\frac{25\cdot0,59/2}{1/6}=44\qquad f_{meta}=3`},
r`Las tres son mayores que uno: el metilo activa todo el anillo, aunque mucho más en *orto* y *para*. Con estos factores se predicen mezclas con dos grupos multiplicándolos.`]},
{t:'Cuando el anillo es pobre',p:[
r`Con grupos NO_{2} en *orto* o *para*, el que ataca es un **nucleófilo**: se añade, deja la carga en los NO_{2} y expulsa un halógeno. El F^{−}, pésimo grupo saliente en SN2, aquí es el mejor, porque el paso lento es la entrada y el flúor la facilita. Frederick Sanger marcó así el extremo de la insulina, leyó su secuencia y ganó el Nobel de 1958.`,
r`Otra vía son las sales de **diazonio**, Ar–N_{2}^{+}: el N_{2} se va y entra casi cualquier cosa. Unidas a otro anillo dan los colorantes azoicos, naranjas y rojos, la mitad de los tintes textiles.`]},
{t:'Heterociclos y corriente de anillo',p:[
r`El pirrol y el furano tienen más densidad que el benceno y reaccionan con suavidad, sobre todo en la posición 2. La piridina, con un N que tira, apenas lo hace. Estos anillos forman las bases del ADN y más de la mitad de los fármacos.`,
r`En un campo magnético, los electrones $\pi$ circulan y crean otro campo. Los H de fuera lo notan en RMN a $7$ u $8\ud{ppm}$; los de dentro de un anillo grande, a $-3$ ([[Q11.06]]). Es la mejor prueba experimental de aromaticidad.`]}]},
formulas:[
{n:'Hückel',f:r`N_\pi=4n+2`,d:r`Anillo plano y conjugado, $n=0,1,2\dots$`},
{n:'Factor de velocidad parcial',f:r`f=\frac{k_{rel}\,x/m}{1/6}`,d:r`$x$: fracción del isómero. $m$: posiciones equivalentes.`},
{n:'Estabilización del benceno',f:r`E=3\cdot120-208=152\ud{kJ/mol}`,d:'Calor esperado menos medido al hidrogenarlo.'}],
ejemplo:{t:'De benceno a ácido 4-nitrobenzoico',p:[
r`Propón el orden de pasos a partir de benceno y calcula el rendimiento global si son $75$, $60$ (del isómero *para* ya separado) y $85\ud{\%}$.`,
{pasos:[
['Objetivo','Un COOH y un NO_{2} enfrentados. Los dos dirigen a meta: no sirve poner uno tras otro.'],
['Truco','El COOH viene de oxidar un CH_{3}, que dirige a para.'],
['Ruta','Metilar, nitrar en para y oxidar con KMnO_{4}.'],
['Rendimiento',r`$0,75\cdot0,60\cdot0,85=0,38$: un $38\ud{\%}$.`]]}],
fin:[r`Pensar hacia atrás resuelve el problema: se busca qué grupo orientaba bien **antes** de transformarse. El ácido 4-nitrobenzoico es el primer paso para anestésicos como la procaína.`],
comprueba:[['100*0.75*0.60*0.85',38.25,''],['25*0.37*6',55.5,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos electrones $\pi$ tiene el naftaleno, con cinco dobles enlaces?`,calc:'5*2',r:10,u:'',pista:'Dos por doble enlace.',sol:r`$5\cdot2=10$: cumple $4n+2$ con $n=2$.`},
{nivel:'base',p:r`¿Cuántos isómeros tiene el diclorobenceno?`,calc:'3',r:3,u:'',pista:'Orto, meta y para.',sol:r`$3$.`},
{nivel:'intermedio',p:r`Hidrogenar el ciclohexeno da $120\ud{kJ}$ y el benceno, $208$. ¿Cuánto vale la estabilización, en kJ/mol?`,calc:'3*120-208',r:152,u:'',pista:'Tres dobles enlaces aislados.',sol:r`$360-208=152\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`¿Qué masa de nitrobenceno ($123,1$) sale de $50\ud{g}$ de benceno ($78,11$) con un $90\ud{\%}$ de rendimiento?`,calc:'50/78.11*123.1*0.90',r:70.9,u:'',pista:'Uno a uno.',sol:r`$0,640\cdot123,1\cdot0,90=70,9\ud{g}$.`},
{nivel:'carrera',p:r`Un anillo reacciona $4,0$ veces más deprisa que el benceno y da un $30\ud{\%}$ de *para*. ¿Cuánto vale $f_{para}$?`,calc:'4.0*0.30*6',r:7.2,u:'',pista:r`$k_{rel}\cdot x\cdot6$.`,sol:r`$4,0\cdot0,30\cdot6=7,2$.`},
{nivel:'carrera',p:r`En el *p*-xileno solo hay cuatro posiciones, cada una *orto* de un CH_{3} ($44$) y *meta* del otro ($3$). ¿Cuántas veces más rápido que el benceno se nitra?`,calc:'4*44*3/6',r:88,u:'',pista:'Suma los factores y divide entre seis.',sol:r`$\frac{4\cdot132}{6}=88$ veces.`}],
errores:[
['Añadir bromo al benceno como a un alqueno','Necesita un catalizador, y sustituye.'],
['Alquilar un anillo con NO_{2}','Friedel-Crafts no funciona en anillos desactivados.'],
['Creer que «orto y para» significa más rápido','Los halógenos orientan ahí y frenan.']],
test:[
['base','En el benceno, los seis enlaces C–C son…',['iguales','tres largos y tres cortos','todos sencillos'],0,r`$139\ud{pm}$ cada uno.`],
['base','La reacción típica del benceno es…',['la adición, como en un alqueno','la sustitución','la eliminación'],1,'Conserva el anillo.'],
['base','El benceno se ha retirado de muchos usos porque…',['es muy caro','huele mal','causa leucemia'],2,'Su epóxido daña el ADN.'],
['intermedio','Es aromático un anillo plano con…',['4 electrones π','8 electrones π','6 electrones π'],2,'Cumple 4n + 2.'],
['intermedio','El electrófilo de la nitración es…',['NO_{2}^{+}','NO_{3}^{−}','HNO_{2}'],0,'Lo genera el ácido sulfúrico.'],
['intermedio','Un grupo –NO_{2} dirige al siguiente a…',['orto','meta','para'],1,'Es el sitio menos malo.'],
['carrera','El pirrol no es básico porque…',['no tiene nitrógeno','es demasiado grande','su par forma parte de los 6 π'],2,'Protonarlo rompería la aromaticidad.'],
['carrera','La acilación se prefiere a la alquilación porque…',['el producto no reacciona más','no usa AlCl_{3}','da siempre el isómero meta'],0,'El C=O desactiva el anillo.'],
['carrera','En la sustitución nucleófila aromática, el mejor grupo saliente es…',['el yoduro','el fluoruro','el hidruro'],1,'El paso lento es la entrada.']],
resumen:['Aromático: anillo plano con 4n + 2 electrones π.','El benceno sustituye H por electrófilos fuertes.','Los grupos que dan electrones activan y orientan a orto y para; los que tiran, a meta.','El orden de los pasos decide el isómero.'],
fuentes:[['Wikipedia · Sustitución electrófila aromática',wiki('Sustitución electrófila aromática')],['Wikipedia · Regla de Hückel',wiki('Regla de Hückel')],['Wikipedia · Benceno',wiki('Benceno')],['Wikipedia · Reacción de Friedel-Crafts',wiki('Reacción de Friedel-Crafts')]]
})

ampliar('Q10.08',{
minutos:45,
pregunta:'¿Por qué el etanol emborracha y el metanol deja ciego?',
clave:r`El hígado los trata igual: les quita hidrógenos. El etanol pasa a etanal, que da resaca, y después a acetato, que es alimento. El metanol pasa a metanal y a ácido fórmico, que ahoga las células del nervio óptico. Un **alcohol** es un carbono en el primer peldaño de la oxidación, y lo que importa es en qué se convierte al subir.`,
objetivos:['Explicar las propiedades de los alcoholes.','Predecir su oxidación.','Abrir epóxidos en ácido y en base.','Comparar alcoholes, fenoles y tioles.'],
requiere:['Q10.05','Q10.06','Q08.02'],
abre:['Q10.09','Q10.10','Q12.07'],
matematicas:[
{t:'Alcohol en sangre',p:[
r`Widmark: $c=\frac{A}{r\,m}$, con $A$ en gramos de alcohol, $m$ en kg y $r$ de $0,68$ (hombres) y $0,55$ (mujeres) de media, la parte del cuerpo donde se reparte. Sale en g/kg, casi igual a g/L. Dos cañas de $200\ud{mL}$ al $5\ud{\%}$: $400\cdot0,05\cdot0,789=15,8\ud{g}$. En $70\ud{kg}$: $0,33$. Es una estimación: cada cuerpo es distinto.`]}],
niveles:{
base:[
{t:'Un agua con cola',p:[
r`Cambia un H del agua por una cadena de carbonos y tienes un alcohol. Mantiene los enlaces de hidrógeno: por eso el etanol hierve a $78$ °C y el propano, de masa parecida, a $-42$. Y por eso se mezcla con agua.`,
{tabla:{cab:['Alcohol','Uso','Ojo'],filas:[['Metanol','Disolvente, materia prima','10 mL pueden cegar'],['Etanol','Bebidas, desinfección, combustible','Causa cáncer'],['Propan-2-ol','Limpiar electrónica','No se bebe'],['Etilenglicol','Anticongelante','Dulce y mortal para niños y perros'],['Glicerol','Cremas, alimentos','Inofensivo']]}},
r`Desinfecta mejor al $70\ud{\%}$ que puro. El agua ayuda a entrar y a deshacer las proteínas; el alcohol puro las cuaja por fuera y protege al microbio. Además se evapora antes y actúa menos tiempo.`]},
{t:'Oxidar por peldaños',p:[
{lista:['**Primario**, R–CH_{2}OH: aldehído y luego ácido. El vino se avinagra así.','**Secundario**, R_{2}CHOH: cetona, y se para.','**Terciario**, R_{3}COH: no se oxida, porque no tiene un H que quitar.']},
r`Los antiguos alcoholímetros tenían dicromato naranja. Con el alcohol del aliento se volvía verde, Cr^{3+}. El color contaba los electrones. Los de ahora usan una pequeña pila de combustible: la corriente que da al oxidar el alcohol es proporcional a la cantidad ([[Q08.07]]).`]}],
intermedio:[
{t:'Transformar un OH',p:[
r`El OH^{−} es mal grupo saliente. Hay dos trucos: protonarlo, para que salga agua, o convertirlo en un éster de ácido sulfónico (**tosilato**).`,
{tabla:{cab:['Se quiere','Reactivo','Mecanismo'],filas:[['R–Br','HBr, o PBr_{3}','SN1 en terciarios, SN2 en primarios'],['R–Cl','SOCl_{2}','Los subproductos son gases'],['Alqueno','H_{2}SO_{4} y calor','E1; terciario a 50 °C, primario a 170 °C'],['Éter','Na, y después R′–Br','SN2 (Williamson)'],['Aldehído','Peryodinano o clorocromato, sin agua','Se para ahí'],['Ácido','KMnO_{4}, o CrO_{3} en agua','Hasta el final']]}},
r`En la síntesis de Williamson hay que elegir bien quién ataca: el alcóxido puede ser voluminoso, pero el haluro debe ser primario. Al revés sale una eliminación.`]},
{t:'Éteres: tranquilos y traidores',p:[
r`No tienen H ácido ni grupos que se vayan. Son disolventes ideales para reactivos fuertes. Su problema es el aire: en meses forman **peróxidos** que se concentran al destilar y explotan. Una botella de éter vieja, con cristales, se deja quieta y se llama a los especialistas. El éter etílico permitió en 1846 la primera operación sin dolor con público.`]},
{t:'Epóxidos: un éter con prisa',p:[
r`En un anillo de tres, la tensión empuja: son $115\ud{kJ/mol}$ esperando a salir. Un éter normal no se abre ni con sosa hirviendo, y un epóxido sí. Se abre con casi cualquier nucleófilo:`,
{lista:['**En base**: ataca por el carbono más despejado (SN2).','**En ácido**: primero se protona el O, y el ataque va al carbono más sustituido, que soporta mejor la carga positiva.']},
r`En los dos casos, por la cara opuesta. El óxido de etileno esteriliza material médico, y las resinas **epoxi** de dos tubos son epóxidos que se abren con aminas y forman una red.`]}],
carrera:[
{t:'Fenoles',p:[
r`Con el OH unido a un benceno, la carga del anión se reparte y el pKa baja de $16$ a $10$. Con tres NO_{2}, a $0,4$: es el ácido pícrico, un explosivo.`,
r`Su H sale también como radical, y el radical que queda es muy tranquilo. Por eso los fenoles son **antioxidantes**: dan un H a los radicales que enrancian una grasa y cortan la cadena. Ahí están la vitamina E, el BHT (E 321) y los polifenoles del aceite de oliva. Que en un tubo funcionen no significa que un suplemento alargue la vida: los grandes ensayos clínicos con vitamina E no lo han mostrado.`]},
{t:'Azufre en lugar de oxígeno',p:[
r`Los **tioles**, R–SH, son más ácidos (pKa $10$) y mejores nucleófilos. Huelen a mofeta: la nariz los detecta en partes por billón, y por eso se añaden al gas natural. Se oxidan con suavidad a **disulfuros**, R–S–S–R, que grapan las proteínas. En una permanente, un tiol rompe los disulfuros del pelo, se le da forma y un peróxido los vuelve a cerrar.`]},
{t:'El alcohol en el hígado',p:[
{f:r`C_2H_5OH\xrightarrow{ADH}CH_3CHO\xrightarrow{ALDH}CH_3COO^-`},
r`La primera enzima se satura enseguida: elimina unos $0,15\ud{g/L}$ por hora, hayas bebido poco o mucho. Es una cinética de orden **cero**. Ni el café ni la ducha la aceleran. Cuatro de cada diez personas del este de Asia tienen una ALDH lenta: se les acumula etanal y se ponen rojas.`,
r`Al intoxicado con metanol se le da **fomepizol**, que bloquea la ADH. Si no hay, etanol: la enzima lo prefiere unas veinte veces y mientras tanto el metanol se va por el riñón.`]},
{t:'Proteger',p:[
r`Un OH estorba en muchas reacciones, porque su H destruye las bases fuertes. Se tapa con un grupo que aguante y se pueda quitar después, como un éter de **sililo**, R–O–SiR_{3}. Sale con F^{−}, gracias a que el enlace Si–F es fortísimo ($565\ud{kJ/mol}$). Cada protección suma dos pasos, así que una buena síntesis usa las menos posibles. Para dos OH vecinos, como los de un azúcar, sirve la acetona: forma un anillo con los dos a la vez y se quita con ácido diluido. Así se puede trabajar en un solo OH de los cinco que tiene la glucosa.`]}]},
formulas:[
{n:'Widmark',f:r`c=\frac{V\,x\cdot0,789}{r\,m}-0,15\,t`,d:r`$V$ en mL, $x$ en tanto por uno, $t$ en horas.`},
{n:'Oxidación con dicromato',f:r`3C_2H_5OH+2Cr_2O_7^{2-}+16H^+\to3CH_3COOH+4Cr^{3+}+11H_2O`,d:'Cuatro electrones por etanol.'},
{n:'Williamson',f:r`RO^-+R'X\to ROR'+X^-`,d:r`$R'$ debe ser metilo o primario.`}],
ejemplo:{t:'¿Cuánto tarda en irse?',p:[
r`Una persona de $60\ud{kg}$ ($r=0,55$) bebe tres copas de vino de $125\ud{mL}$ al $13\ud{\%}$. Estima su máximo y cuántas horas tarda en llegar a cero.`,
{pasos:[
['Alcohol',r`$375\cdot0,13\cdot0,789=38,5\ud{g}$.`],
['Máximo',r`$\frac{38,5}{0,55\cdot60}=1,17\ud{g/L}$.`],
['Eliminación',r`$\frac{1,17}{0,15}=7,8\ud{h}$.`]]}],
fin:[r`Si termina a la una de la madrugada, a las ocho todavía tiene alcohol en sangre. Es solo una estimación y nunca debe usarse para decidir si se puede conducir: la única cantidad segura es cero.`],
comprueba:[['375*0.13*0.789/(0.55*60)',1.1656,''],['1.1656/0.15',7.77,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos gramos de alcohol ($0,789\ud{g/mL}$) lleva una lata de $330\ud{mL}$ de cerveza al $5,0\ud{\%}$?`,calc:'330*0.05*0.789',r:13,u:'',pista:'Volumen, fracción y densidad.',sol:r`$16,5\cdot0,789=13\ud{g}$.`},
{nivel:'base',p:r`Con $0,90\ud{g/L}$ y eliminando $0,15$ por hora, ¿cuántas horas hasta cero?`,calc:'0.90/0.15',r:6,u:'',pista:'Divide.',sol:r`$\frac{0,90}{0,15}=6\ud{h}$.`},
{nivel:'intermedio',p:r`¿Cuántos moles de dicromato oxidan $0,30\ud{mol}$ de etanol a ácido acético?`,calc:'0.30*2/3',r:.2,u:'',pista:'Dos por cada tres.',sol:r`$0,30\cdot\frac23=0,2\ud{mol}$.`},
{nivel:'intermedio',p:r`¿Cuántas veces más ácido es el fenol (pKa $10,0$) que el etanol ($15,9$)? Da el logaritmo.`,calc:'15.9-10.0',r:5.9,u:'',pista:'Resta los pKa.',sol:r`$15,9-10,0=5,9$: casi un millón de veces.`},
{nivel:'carrera',p:r`¿Qué fracción de fenol, en %, está como fenolato a pH $11,0$?`,calc:'100/(1+10^(10.0-11.0))',r:90.9,u:'',pista:'Henderson-Hasselbalch.',sol:r`$\frac{1}{1+0,1}=90,9\ud{\%}$.`},
{nivel:'carrera',p:r`La ADH prefiere el etanol $20$ veces al metanol. Si en sangre hay $20\ud{mM}$ de etanol y $10\ud{mM}$ de metanol, ¿qué porcentaje de su trabajo dedica al metanol?`,calc:'100*10/(10+20*20)',r:2.44,u:'',pista:'Compara concentración por preferencia.',sol:r`$\frac{10}{10+400}=2,44\ud{\%}$.`}],
errores:[
['Oxidar un alcohol terciario','No tiene H en el carbono del OH.'],
['Parar en el aldehído usando agua','El aldehído se hidrata y sigue hasta el ácido.'],
['Destilar un éter viejo hasta sequedad','Los peróxidos se concentran y explotan.']],
test:[
['base','El etanol hierve mucho más alto que el propano por…',['su mayor masa','sus enlaces de hidrógeno','su color'],1,'Entre los OH.'],
['base','Un alcohol secundario se oxida a…',['cetona','aldehído y después a ácido','alcano'],0,'Y ahí se para.'],
['base','El metanol es tóxico porque el hígado lo convierte en…',['etanol','glucosa','ácido fórmico'],2,'Ataca al nervio óptico.'],
['intermedio','Para que un OH se marche conviene…',['enfriarlo','protonarlo','añadirle sodio'],1,'Sale como agua.'],
['intermedio','En medio ácido, un epóxido se abre por el carbono…',['menos sustituido','que tenga más hidrógenos','más sustituido'],2,'Soporta mejor la carga positiva.'],
['intermedio','Una botella de éter vieja es peligrosa porque contiene…',['peróxidos','metanol','ácido sulfúrico'],0,'Se forman con el aire.'],
['carrera','El alcohol en sangre baja en línea recta porque la enzima…',['está saturada','se destruye al trabajar','solo actúa de noche'],0,'Orden cero.'],
['carrera','Los fenoles son antioxidantes porque…',['son ácidos muy fuertes','atrapan el O_{2} del aire','dan un H y su radical es estable'],2,'Cortan la cadena.'],
['carrera','Un grupo de sililo se retira con fluoruro gracias a…',['el pequeño tamaño del silicio','la fuerza del enlace Si–F','la acidez del flúor'],1,r`$565\ud{kJ/mol}$.`]],
resumen:['El OH da enlaces de hidrógeno y es mal grupo saliente.','Primarios a ácidos, secundarios a cetonas, terciarios nada.','Los epóxidos se abren por tensión; el medio decide por dónde.','Los fenoles son más ácidos y cortan cadenas de radicales.'],
fuentes:[['OpenStax · Química 2ed, 20.2 Alcoholes y éteres',OS+'20-2-alcoholes-y-eteres'],['Wikipedia · Alcohol',wiki('Alcohol')],['Wikipedia · Epóxido',wiki('Epóxido')],['Wikipedia · Fenol',wiki('Fenol')]]
})

ampliar('Q10.09',{
minutos:50,
pregunta:'¿Qué tienen en común el olor a canela, la glucosa y el revelado de una foto?',
clave:r`El grupo **carbonilo**, C=O. El oxígeno tira de los electrones y deja el carbono pobre, así que cualquier cosa rica en electrones se le une. El carbono pasa de plano a tetraedro y el oxígeno se queda con la carga. Casi toda la química de **aldehídos** y **cetonas** es esta adición, con distintos reactivos y con más o menos pasos detrás.`,
objetivos:['Explicar la adición nucleófila.','Comparar la reactividad de aldehídos y cetonas.','Describir acetales, iminas y Grignard.','Usar Wittig y las reducciones.'],
requiere:['Q10.04','Q10.08','Q09.11'],
abre:['Q10.10','Q10.11','Q12.05'],
matematicas:[
{t:'Constante de hidratación',p:[
r`Si $K=\frac{[\text{hidrato}]}{[\text{carbonilo}]}$, la fracción hidratada es $\frac{K}{1+K}$. Metanal, $K=2000$: $99,95\ud{\%}$. Etanal, $1,1$: $52\ud{\%}$. Acetona, $0,0014$: $0,14\ud{\%}$. Seis ceros de diferencia por cambiar hidrógenos por metilos.`]}],
niveles:{
base:[
{t:'Dónde están',p:[
{tabla:{cab:['Sustancia','Tipo','La conoces por'],filas:[['Metanal (formol)','Aldehído','Conservar tejidos; colas de la madera'],['Cinamaldehído','Aldehído','Canela'],['Vainillina','Aldehído','Vainilla'],['Propanona (acetona)','Cetona','Quitaesmalte'],['Glucosa','Aldehído, casi siempre cerrado en anillo','Azúcar de la sangre'],['Testosterona','Cetona','Hormona']]}},
r`En el **aldehído**, el C=O está en una punta y lleva al menos un H. En la **cetona**, entre dos carbonos. Esa diferencia decide mucho: el H del aldehído se puede quitar, y se oxida con facilidad a ácido. La cetona, no.`,
r`La prueba de **Tollens** lo aprovecha: un aldehído reduce Ag^{+} a plata y deja un espejo en el tubo. Así se plateaban los espejos y los adornos de Navidad.`,
r`El formol merece un aviso. Lo desprenden algunos muebles de aglomerado nuevos, irrita los ojos y es cancerígeno. Ventilar las primeras semanas ayuda mucho. El olor a almendra amarga es benzaldehído; el de la mantequilla, una molécula con dos C=O juntos, el diacetilo.`]},
{t:'Una misma jugada',p:[
{figura:molecula('Adición a un carbonilo',150,[[170,90,170,48,2],[170,90,130,112],[170,90,210,112],[400,88,400,48],[400,88,360,110],[400,88,440,110],[400,88,400,126]],[[170,32,'O','var(--c2)'],[120,122,'R'],[222,122,'R'],[60,72,'Nu⁻','var(--c1)'],[400,32,'O⁻','var(--c2)'],[348,120,'R'],[452,120,'R'],[400,138,'Nu','var(--c1)']],[['trazo','M80 66Q120 50 160 82',{color:'var(--c1)'}],['trazo','M148 82L161 83L156 70',{color:'var(--c1)'}],['flecha',265,85,320,85,'']]),pie:'El nucleófilo entra y los dos electrones del segundo enlace suben al oxígeno.'},
r`Luego el O^{−} coge un H^{+} y queda un alcohol. Según quién sea Nu, sale una cosa u otra: con H^{−}, un alcohol corriente; con un carbono, un alcohol con la cadena más larga; con agua, un hidrato.`]}],
intermedio:[
{t:'Quién reacciona más',p:[
{f:r`\text{metanal}>\text{aldehídos}>\text{cetonas}`},
r`Por espacio, porque dos cadenas estorban más que un H. Y por electrones, porque las cadenas ceden un poco al carbono y lo calman. El **ácido** acelera: protona el O y vuelve al carbono más pobre.`]},
{t:'Con alcoholes y con aminas',p:[
{lista:['**Alcoholes**: uno da un hemiacetal; dos, un **acetal**, perdiendo agua. Es reversible en ácido y estable en base, así que sirve para proteger el C=O.','**Aminas primarias**: se pierde agua y queda C=N, una **imina**. Va mejor hacia pH 5.']},
r`¿Por qué $5$? En medio muy ácido, la amina está como RNH_{3}^{+} y no ataca. En medio básico falta H^{+} para que salga el agua.`,
r`La glucosa hace un hemiacetal consigo misma: el OH del carbono 5 ataca al aldehído y se cierra un anillo de seis. Menos del $0,01\ud{\%}$ está abierto. Y el retinal de tu ojo se une a la opsina por una imina: ver empieza ahí.`]},
{t:'Hacer enlaces C–C',p:[
{tabla:{cab:['Con R–MgBr sobre','Después de añadir agua'],filas:[['Metanal','Alcohol primario'],['Otro aldehído','Secundario'],['Cetona','Terciario'],['CO_{2}','Ácido, con un carbono más'],['Éster (dos equivalentes)','Terciario, con dos R iguales']]}},
r`El Grignard es una base feroz: una gota de agua o un OH libre lo destruyen. El vidrio se seca a la llama. Aun con esas pegas, es la forma más directa de alargar una cadena: se compra un bromuro, se añade magnesio en éter y en media hora está listo.`]}],
carrera:[
{t:'Reducir con puntería',p:[
{tabla:{cab:['Reactivo','Aldehído y cetona','Éster','Ácido'],filas:[['NaBH_{4}','Sí','No','No'],['LiAlH_{4}','Sí','Sí, a alcohol','Sí'],['DIBAL, −78 °C','Sí','Sí, hasta aldehído','No'],['H_{2}, Pd','Lento; antes los C=C','No','No']]}},
r`El NaBH_{4} se usa en agua o metanol. El LiAlH_{4} arde con el agua. Ninguno de los dos toca un C=C aislado, porque el hidruro busca carbonos pobres. Para quitar el oxígeno del todo, C=O a CH_{2}, están Clemmensen (ácido) y Wolff-Kishner (base e hidracina).`]},
{t:'Wittig',p:[
r`Un **iluro** de fósforo, Ph_{3}P=CHR, cambia C=O por C=C en el sitio exacto, sin mezclas. El motor es la formación de Ph_{3}P=O, con un enlace P=O de más de $500\ud{kJ/mol}$. Con iluros corrientes sale el alqueno *cis*; si llevan un grupo que los estabilice, el *trans*. Así se fabrica la vitamina A. Georg Wittig recibió el Nobel de 1979. Su pega es la economía atómica: por cada $28\ud{g}$ de CH_{2}=CH_{2} quedan $278\ud{g}$ de óxido de fosfina ([[Q05.10]]).`]},
{t:'Por dónde llega el ataque',p:[
r`Hans-Beat Bürgi y Jack Dunitz reunieron estructuras de cristales en las que un N estaba cada vez más cerca de un C=O. Puestas en orden eran una película de la reacción. El nucleófilo no cae en vertical, sino a unos $107$°, para solaparse con $\pi^*$ y evitar los electrones del oxígeno.`,
r`Si al lado hay un centro quiral, ese ángulo hace que una cara esté más libre. El modelo de **Felkin y Anh** coloca el grupo mayor perpendicular al C=O y hace entrar al nucleófilo junto al menor. Acierta el producto principal en la mayoría de los casos. Si cerca hay un oxígeno que pueda agarrar el metal, el conjunto queda sujeto en un anillo y el resultado puede ser el contrario. Un cambio de reactivo basta para elegir una mano u otra.`]},
{t:'Umpolung: dar la vuelta',p:[
r`El carbono del C=O siempre recibe. ¿Y si hiciera falta que diera? Con dos azufres, el H del aldehído se vuelve ácido (pKa $31$), se arranca con una base y el carbono queda **negativo**. Después se quitan los azufres y vuelve el C=O. Tu cuerpo lo hace con la vitamina **B1**: su anillo estabiliza un carbono del piruvato cargado en negativo. Sin ella aparece el beriberi, que daña los nervios y el corazón.`]}]},
formulas:[
{n:'Fracción hidratada',f:r`x=\frac{K}{1+K}`,d:'Con el agua como disolvente, incluida en K.'},
{n:'Acetal',f:r`R_2C=O+2R'OH\rightleftharpoons R_2C(OR')_2+H_2O`,d:'Catálisis ácida. Se retira el agua para completarla.'},
{n:'Imina',f:r`R_2C=O+R'NH_2\rightleftharpoons R_2C=NR'+H_2O`,d:r`Óptimo cerca de pH $5$.`},
{n:'Grignard',f:r`R_2C=O+R'MgBr\to R_2R'C\text{–}OMgBr`,d:'Con agua ácida, el alcohol.'}],
ejemplo:{t:'Planear un alcohol',p:[
r`Se quiere 2-fenilpropan-2-ol ($136,2\ud{g/mol}$): un C con OH, dos CH_{3} y un fenilo. Propón dos rutas con Grignard. Si se parte de $12,0\ud{g}$ de acetofenona ($120,2$) y se obtienen $10,2\ud{g}$, ¿qué rendimiento hay?`,
{pasos:[
['Cortar por el carbono del OH','Uno de los tres grupos llega como Grignard.'],
['Ruta 1','PhMgBr + acetona.'],
['Ruta 2','CH_{3}MgBr + acetofenona.'],
['Moles',r`$\frac{12,0}{120,2}=0,0998$; como máximo, $13,6\ud{g}$.`],
['Rendimiento',r`$\frac{10,2}{13,6}=75\ud{\%}$.`]]}],
fin:[r`Hay una tercera: benzoato de metilo con dos CH_{3}MgBr. Se elige según precio y según qué otros grupos haya en la molécula.`],
comprueba:[['12.0/120.2*136.2',13.6,''],['10.2/(12.0/120.2*136.2)*100',75,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos carbonos tiene el alcohol que sale de CH_{3}MgBr y butanona?`,calc:'1+4',r:5,u:'',pista:'Suma.',sol:r`$1+4=5$: 2-metilbutan-2-ol.`},
{nivel:'base',p:r`¿Cuántos moles de H^{−} gasta un mol de cetona al reducirse, y cuántos moles de cetona reduce un mol de NaBH_{4}? Da lo segundo.`,calc:'4/1',r:4,u:'',pista:'Tiene cuatro hidruros.',sol:r`Uno por cetona: un NaBH_{4} reduce $4$.`},
{nivel:'intermedio',p:r`¿Qué porcentaje de un aldehído con $K_{hid}=0,71$ está hidratado?`,calc:'100*0.71/1.71',r:41.5,u:'',pista:r`$\frac{K}{1+K}$.`,sol:r`$\frac{0,71}{1,71}=41,5\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Cuántos gramos de plata ($107,9$) deposita $0,010\ud{mol}$ de un aldehído en la prueba de Tollens?`,calc:'0.010*2*107.9',r:2.16,u:'',pista:'El aldehído da dos electrones.',sol:r`$0,020\cdot107,9=2,16\ud{g}$.`},
{nivel:'carrera',p:r`¿Qué economía atómica, en %, tiene fabricar eteno ($28,05$) con Ph_{3}P=CH_{2} ($276,3$) y metanal ($30,03$)?`,calc:'100*28.05/(276.3+30.03)',r:9.16,u:'',pista:'Producto entre reactivos.',sol:r`$\frac{28,05}{306,3}=9,16\ud{\%}$.`},
{nivel:'carrera',p:r`Una adición quiral da dos alcoholes en proporción $96:4$ a $195\ud{K}$. ¿Qué diferencia de barreras hay, en kJ/mol?`,calc:'8.314*195*ln(24)/1000',r:5.15,u:'',pista:r`$RT\ln\frac{96}{4}$.`,sol:r`$1,621\cdot3,178=5,15\ud{kJ/mol}$.`}],
errores:[
['Mezclar un Grignard con un grupo OH libre','Se destruye: coge el protón antes de atacar al C=O.'],
['Hacer un acetal en medio básico','Necesita ácido, para hacerse y para deshacerse.'],
['Creer que NaBH_{4} reduce ésteres','Es demasiado suave. Hace falta LiAlH_{4}.']],
test:[
['base','En un carbonilo, el nucleófilo ataca al…',['oxígeno','hidrógeno del extremo','carbono'],2,'Es el pobre en electrones.'],
['base','El espejo de plata aparece con…',['un aldehído','una cetona corriente','un alcano'],0,'Se oxida a ácido.'],
['base','La cetona más conocida del cuarto de baño es…',['el formol','la acetona','el alcanfor de las bolas'],1,'Propanona.'],
['intermedio','El más reactivo es…',['el metanal','la acetona','la benzofenona'],0,'Dos hidrógenos: ni estorban ni dan electrones.'],
['intermedio','Un acetal sirve para…',['oxidar un alcohol','proteger un C=O en medio básico','unir dos metales'],1,'Se quita con ácido.'],
['intermedio','Una imina se forma entre…',['un alcohol y un ácido','dos cetonas','una amina primaria y un C=O'],2,'Con pérdida de agua.'],
['carrera','En la reacción de Wittig, lo que empuja es…',['la entropía de los gases','el enlace P=O','el calor del baño'],1,'Muy fuerte.'],
['carrera','El ángulo de Bürgi y Dunitz ronda los…',['90°','180°','107°'],2,'Para solaparse bien con π*.'],
['carrera','La vitamina B1 permite que un carbono de un C=O…',['actúe como nucleófilo','pierda dos protones','se una a un metal'],0,'Invierte su polaridad.']],
resumen:['El carbono del C=O recibe nucleófilos y pasa a tetraedro.','Aldehídos más reactivos que cetonas.','Acetales e iminas se forman con ácido y pérdida de agua.','Grignard, Wittig e hidruros construyen y reducen.'],
fuentes:[['OpenStax · Química 2ed, 20.3 Aldehídos, cetonas, ácidos carboxílicos y ésteres',OS+'20-3-aldehidos-cetonas-acidos-carboxilicos-y-esteres'],['Wikipedia · Grupo carbonilo',wiki('Grupo carbonilo')],['Wikipedia · Reactivo de Grignard',wiki('Reactivo de Grignard')],['Wikipedia · Reacción de Wittig',wiki('Reacción de Wittig')]]
})

ampliar('Q10.10',{
minutos:50,
pregunta:'¿Por qué una camiseta de nailon aguanta la lavadora y una aspirina se estropea con la humedad?',
clave:r`Las dos tienen un C=O unido a otro átomo. En el nailon es un nitrógeno, que cede electrones con ganas y calma al carbono: es una **amida**. En la aspirina es un oxígeno, que cede menos: es un **éster**. Toda la familia del ácido carboxílico se ordena así, de los que reaccionan con el aire a los que duran siglos. Siempre se puede bajar por esa escalera; para subir hay que pagar.`,
objetivos:['Ordenar los derivados por reactividad.','Explicar la adición y eliminación.','Calcular el rendimiento de una esterificación.','Entender jabones, amidas y antibióticos.'],
requiere:['Q10.09','Q07.01'],
abre:['Q10.11','Q10.12','Q12.02','Q12.05'],
matematicas:[
{t:'Equilibrio con moles',p:[
r`Ácido + alcohol ⇌ éster + agua, con $K=4$ y un mol de cada: $\frac{x^2}{(1-x)^2}=4$. Se toma la raíz: $\frac{x}{1-x}=2$ y $x=\frac23$. Con cantidades distintas no hay atajo y sale una ecuación de segundo grado.`]}],
niveles:{
base:[
{t:'La familia',p:[
{tabla:{cab:['Derivado','Fórmula','Ejemplo'],filas:[['Cloruro de ácido','R–CO–Cl','Solo en el laboratorio'],['Anhídrido','R–CO–O–CO–R','Para hacer aspirina'],['Éster','R–CO–O–R′','Grasas, aromas, poliéster'],['Ácido','R–COOH','Vinagre, limón'],['Amida','R–CO–NH–R′','Proteínas, nailon, paracetamol']]}},
r`Los ácidos de cadena corta huelen fuerte: el butanoico, a mantequilla rancia y a vómito. Un alcohol los convierte en ésteres que huelen a fruta. Misma cadena, otra punta. El acetato de etilo huele a pegamento y a quitaesmalte sin acetona; el salicilato de metilo, a pomada para los músculos. Las feromonas de alarma de las abejas son también un éster, el mismo que huele a plátano: no es buena idea comerse uno junto a una colmena.`]},
{t:'Hacer y deshacer ésteres',p:[
{f:r`RCOOH+R'OH\rightleftharpoons RCOOR'+H_2O`},
r`Con un ácido de catalizador se llega a un equilibrio (**Fischer**). Con sosa va en un solo sentido, porque el producto es una sal que no vuelve: es la **saponificación**.`,
r`Una grasa es un triple éster de glicerol. Con NaOH da glicerol y tres **jabones**. Cada jabón tiene una cabeza con carga, a la que le gusta el agua, y una cola grasa que se mete en la suciedad. Se hace desde hace más de cuatro mil años con grasa y cenizas. En agua dura falla, porque el calcio forma con él un jabón insoluble, el cerco de la bañera. Los detergentes modernos llevan un sulfonato y no tienen ese problema.`]}],
intermedio:[
{t:'Entrar y salir',p:[
r`A diferencia de un aldehído, aquí hay un grupo que puede irse. El nucleófilo entra, se forma un intermedio **tetraédrico**, y al volver a cerrarse el C=O expulsa el peor sujeto. Resultado: sustitución. Orden de reactividad:`,
{f:r`RCOCl>(RCO)_2O>RCOSR'>RCOOR'>RCONR'_2>RCOO^-`},
r`Cuentan dos cosas que van juntas: lo bien que se marcha el grupo (Cl^{−} magnífico, NR_{2}^{−} pésimo) y cuánto par libre cede al carbono.`,
r`El ácido carboxílico con una amina no da una amida sin más: primero se pasan el protón y queda una sal. Hay que calentar mucho o **activar** el ácido, con SOCl_{2} o con una carbodiimida.`]},
{t:'La amida es plana',p:[
r`El par del nitrógeno se comparte con el C=O. El enlace C–N tiene un $40\ud{\%}$ de doble, no gira y todo queda en un plano. Ese N no es básico. Partir una amida en agua a pH $7$ tardaría unos cuatrocientos años. Tus enzimas lo hacen en milisegundos ([[Q12.05]]).`]},
{t:'Dos medicamentos',p:[
{lista:['**Aspirina**: ácido salicílico con un acetilo. Pasa ese acetilo a una enzima de la inflamación y la bloquea para siempre. Húmeda, se hidroliza y huele a vinagre.','**Penicilina**: una amida en un anillo de cuatro. La tensión y la falta de resonancia la vuelven reactiva. Se une a la enzima que cierra la pared de las bacterias. Las resistentes tienen una enzima que la abre antes.']}]}],
carrera:[
{t:'¿Qué enlace se rompe?',p:[
r`Al hidrolizar un éster podría partirse el C–O del lado del C=O o el del alcohol. En 1934, Michael Polanyi usó agua con ^{18}O: el isótopo apareció en el **ácido**, no en el alcohol. Se rompe el del lado del C=O. En 1951, Myron Bender fue más allá. Recuperó éster sin reaccionar y vio que había cambiado parte de su ^{18}O con el agua. Es una prueba elegante: se demuestra que algo existe sin llegar a verlo. Eso solo es posible si existe un intermedio con dos oxígenos equivalentes: el tetraédrico.`]},
{t:'Empujar un equilibrio',p:[
r`Con $K=4$ y partes iguales, un $67\ud{\%}$. Con diez veces más etanol, un $97\ud{\%}$. También se puede ir sacando el agua, con un tamiz molecular o con un aparato de Dean-Stark, donde el tolueno la arrastra al destilar y se ve cuánta ha salido.`,
{figura:grafica({x:[0,10],y:[0,100],ejeX:'moles de alcohol por mol de ácido',ejeY:'ácido convertido (%)',titulo:'Esterificación con K = 4',series:[{f:n=>{const a=3,b=-4*(1+n),c=4*n;return 100*(-b-Math.sqrt(b*b-4*a*c))/(2*a)}}],marcas:[{x:1,y:66.7,texto:'1 a 1: 67 %'},{x:10,y:97.4,texto:''}]}),pie:'Añadir más alcohol ayuda, pero cada vez menos.'}]},
{t:'Sin calor: activar',p:[
r`Las proteínas sintéticas se hacen con amidas que se forman a $25$ °C. Una **carbodiimida** (DCC, EDC) se une al ácido y convierte su OH en un grupo que se irá como urea. Bruce Merrifield ancló la primera pieza a una bolita de plástico: cada reactivo sobrante se quita lavando. Recibió el Nobel de 1984. Con $99,5\ud{\%}$ por paso, una cadena de $50$ uniones sale al $78\ud{\%}$; con $95\ud{\%}$, al $8$. Por eso cada centésima cuenta, y por eso se añaden los reactivos en gran exceso.`]},
{t:'En la célula',p:[
r`La célula no puede usar cloruros de ácido, así que usa **tioésteres**, como el acetil-CoA. El azufre, grande, cede mal su par al carbono ($3p$ con $2p$), y el C=O queda activo sin ser explosivo: su hidrólisis da $-31\ud{kJ/mol}$, como el ATP. Para activar un ácido graso o un aminoácido se gasta ATP y se forma un anhídrido mixto con fosfato. Es la misma idea que una carbodiimida.`,
r`También el **biodiésel** es un cambio de alcohol: aceite con metanol y sosa da tres ésteres de metilo y glicerol. Si el aceite tiene ácidos libres o agua, sale jabón y el proceso se atasca. Por eso el aceite de freír usado se limpia y se seca antes.`]}]},
formulas:[
{n:'Esterificación',f:r`K=\frac{[\text{éster}][H_2O]}{[\text{ácido}][\text{alcohol}]}\approx4`,d:'Para alcoholes primarios y ácidos sencillos.'},
{n:'Índice de saponificación',f:r`I_S=\frac{3\cdot56\,110}{M}`,d:r`mg de KOH por gramo de grasa de masa molar $M$.`},
{n:'Rendimiento de una cadena',f:r`R=r^N`,d:r`$r$: rendimiento por paso; $N$: pasos.`}],
ejemplo:{t:'Hacer jabón en casa: ¿cuánta sosa?',p:[
r`Se parte de $1000\ud{g}$ de aceite de oliva, de índice de saponificación $190\ud{mg}$ de KOH por gramo. ¿Cuánta NaOH ($40,00$) hace falta? Se deja un $6\ud{\%}$ de aceite sin reaccionar para que no irrite.`,
{pasos:[
['KOH',r`$1000\cdot0,190=190\ud{g}$.`],
['Moles',r`$\frac{190}{56,11}=3,386$.`],
['NaOH',r`$3,386\cdot40,00=135,5\ud{g}$.`],
['Con margen',r`$135,5\cdot0,94=127\ud{g}$.`]]}],
fin:[r`La sosa quema la piel y los ojos: guantes, gafas, y siempre la sosa sobre el agua. El jabón se deja varias semanas, hasta que termina la reacción y se seca.`],
comprueba:[['1000*0.190/56.11*40.00*0.94',127.3,''],['190/56.11',3.386,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos moles de NaOH saponifican $0,50\ud{mol}$ de una grasa?`,calc:'0.50*3',r:1.5,u:'',pista:'Tres ésteres por molécula.',sol:r`$0,50\cdot3=1,5\ud{mol}$.`},
{nivel:'base',p:r`¿Qué masa de aspirina ($180,2$) sale como máximo de $6,91\ud{g}$ de ácido salicílico ($138,1$)?`,calc:'6.91/138.1*180.2',r:9.02,u:'',pista:'Uno a uno.',sol:r`$0,0500\cdot180,2=9,02\ud{g}$.`},
{nivel:'intermedio',p:r`Con $K=4,0$ y un mol de ácido y otro de alcohol, ¿cuántos moles de éster hay en el equilibrio?`,calc:'2/3',r:.667,u:'',pista:r`$\frac{x}{1-x}=2$.`,sol:r`$x=\frac23=0,667\ud{mol}$.`},
{nivel:'intermedio',p:r`¿Qué índice de saponificación, en mg/g, tiene una grasa de $885\ud{g/mol}$?`,calc:'3*56110/885',r:190,u:'',pista:r`$\frac{3\cdot56\,110}{M}$.`,sol:r`$\frac{168\,330}{885}=190$.`},
{nivel:'carrera',p:r`Con $K=4,0$, un mol de ácido y tres de alcohol, ¿qué porcentaje de ácido se convierte?`,calc:'100*(16-sqrt(16^2-4*3*12))/(2*3)',r:90.3,u:'',pista:r`$3x^2-16x+12=0$.`,sol:r`$x=\frac{16-\sqrt{112}}{6}=0,903$: $90,3\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué rendimiento por paso, en %, hace falta para que $30$ acoplamientos den un $75\ud{\%}$? Da tres cifras.`,calc:'100*0.75^(1/30)',r:99,u:'',pista:r`$0,75^{1/30}$.`,sol:r`$e^{-0,2877/30}=0,990$: $99\ud{\%}$.`}],
errores:[
['Mezclar un ácido y una amina en frío y esperar una amida','Sale una sal de amonio.'],
['Usar sosa para hacer un éster','La sosa lo destruye. Se usa ácido.'],
['Creer que la amida es básica como una amina','Su par está ocupado en la resonancia.']],
test:[
['base','Una grasa con sosa da…',['dos grasas más pequeñas','jabón y glicerol','un plástico'],1,'Saponificación.'],
['base','El olor de muchas frutas se debe a…',['ésteres','amidas','ácidos grasos de cadena larga'],0,'Volátiles y de cadena corta.'],
['base','Las proteínas se unen por enlaces…',['éter','éster, como las grasas','amida'],2,'El enlace peptídico.'],
['intermedio','El derivado más reactivo es…',['la amida','el éster','el cloruro de ácido'],2,'Cl^{−} se va muy bien.'],
['intermedio','La amida es poco reactiva porque su nitrógeno…',['cede su par al C=O','es muy electronegativo','tiene carga positiva'],0,'Calma al carbono.'],
['intermedio','Para mejorar una esterificación conviene…',['añadir agua','retirar el agua','añadir sosa'],1,'Le Châtelier.'],
['carrera','El ^{18}O del agua aparece en el ácido. Eso indica que se rompe…',['el enlace C–O del lado del C=O','el enlace C–O del alcohol','un enlace C–C'],0,'Experimento de Polanyi.'],
['carrera','La penicilina es reactiva porque…',['lleva un cloruro de ácido','es muy volátil','su amida está en un anillo tenso'],2,'Y con menos resonancia.'],
['carrera','Los tioésteres son más reactivos que los ésteres porque el azufre…',['pesa más','cede peor su par al carbono','es un metal blando'],1,'Orbitales de tamaño distinto.']],
resumen:['Los derivados se ordenan por lo bien que se va su grupo.','El mecanismo es entrar, formar un tetraedro y expulsar.','Esterificar es un equilibrio; saponificar, no.','Para hacer amidas hay que activar el ácido.'],
fuentes:[['OpenStax · Química 2ed, 20.3 Aldehídos, cetonas, ácidos carboxílicos y ésteres',OS+'20-3-aldehidos-cetonas-acidos-carboxilicos-y-esteres'],['Wikipedia · Ácido carboxílico',wiki('Ácido carboxílico')],['Wikipedia · Amida',wiki('Amida')],['Wikipedia · Saponificación',wiki('Saponificación')]]
})

ampliar('Q10.11',{
minutos:55,
pregunta:'¿Cómo se construye una molécula grande a partir de piezas pequeñas?',
clave:r`Uniendo un carbono rico en electrones con otro pobre. El carbono pobre ya lo tenemos: el del C=O. El rico sale de su **vecino**: el H que tiene al lado es ácido, y al quitarlo queda un **enolato**, con la carga repartida entre C y O. Enolato más carbonilo igual a enlace nuevo. La naturaleza hace así los azúcares y las grasas, y los químicos, casi todo lo demás.`,
objetivos:['Explicar enoles y enolatos.','Describir las reacciones aldólica, de Claisen y de Michael.','Predecir productos de Diels-Alder.','Hacer un análisis retrosintético sencillo.'],
requiere:['Q10.09','Q10.10','Q06.10'],
abre:['Q10.12','Q12.08','Q12.10'],
matematicas:[
{t:'Rendimiento de una ruta larga',p:[
r`Se multiplican. Diez pasos al $90\ud{\%}$: $0,9^{10}=0,35$. Si en lugar de ir en fila se preparan dos mitades de cinco pasos y se unen al final, el camino más largo tiene $6$ pasos: $0,9^{6}=0,53$. Por eso se prefieren las rutas **convergentes**.`]}],
niveles:{
base:[
{t:'Dos formas de una cetona',p:[
r`El H de un carbono vecino al C=O puede pasarse al oxígeno. Queda un doble enlace C=C con un OH: un **enol**. Se convierten una en otra sin parar:`,
{f:r`CH_3\text{–}CO\text{–}CH_3\rightleftharpoons CH_2=C(OH)\text{–}CH_3`},
r`La cetona gana de largo: en la acetona hay unas pocas moléculas de enol por cada mil millones. Aun así, por esa forma escasa pasan muchas reacciones.`,
r`Con una base se arranca ese H y queda el **enolato**, un nucleófilo que ataca por el carbono.`]},
{t:'El aldol',p:[
r`Dos moléculas de etanal con un poco de sosa se unen. Una hace de nucleófilo y la otra recibe:`,
{f:r`2CH_3CHO\to CH_3CH(OH)CH_2CHO`},
r`El nombre viene de **ald**ehído y alcoh**ol**. Al calentar pierde agua y queda un doble enlace junto al C=O. De dos piezas de dos carbonos ha salido una de cuatro. Al revés también funciona: tus células parten así un azúcar de seis carbonos en dos de tres ([[Q12.08]]).`]}],
intermedio:[
{t:'Cuánto de ácido es ese H',p:[
{tabla:{cab:['Compuesto','pKa','Base que basta'],filas:[['CH entre dos C=O (acetilacetona)','9','Carbonato'],['CH entre dos ésteres (malonato)','13','Etóxido'],['Cetona','19 a 20','LDA'],['Éster','25','LDA']]}},
r`Entre dos C=O, la carga se reparte entre tres sitios. En la acetilacetona, el $80\ud{\%}$ ya es enol, sujeto por un enlace de hidrógeno interno.`]},
{t:'Cuatro maneras de unir',p:[
{tabla:{cab:['Reacción','Enolato de','Ataca a','Sale'],filas:[['Aldólica','Aldehído o cetona','Aldehído o cetona','β-hidroxicarbonilo'],['Claisen','Éster','Éster','β-cetoéster'],['Alquilación','Cualquiera','R–X primario','Cadena más larga'],['Michael','Estabilizado','C=C junto a C=O','1,5-dicarbonilo']]}},
r`En la de **Claisen** hay que usar la base cuyo alcohol sea el del éster: si no, se mezclan. Gasta un mol entero, porque el producto es ácido y se lleva el protón; ese último paso es el que tira de todo.`,
r`Si se mezclan dos aldehídos distintos salen hasta cuatro productos. Se evita usando uno sin H vecinos, como el benzaldehído, o formando antes el enolato entero.`]},
{t:'Diels-Alder: un anillo de un golpe',p:[
r`Un dieno (cuatro electrones $\pi$) y un alqueno (dos) se cierran en un anillo de seis. Se forman dos enlaces C–C a la vez, sin reactivos ni residuos:`,
{figura:(()=>{const d=anillo(110,85),e=anillo(420,85);return molecula('Reacción de Diels-Alder',170,[[d[0][0],d[0][1],d[5][0],d[5][1],2],[d[5][0],d[5][1],d[4][0],d[4][1]],[d[4][0],d[4][1],d[3][0],d[3][1],2],[205,65,205,105,2],...lados(e,[4])],[[165,85,'+'],[110,150,'dieno'],[215,150,'dienófilo'],[420,150,'ciclohexeno']],[['flecha',275,85,340,85,'']])})(),pie:'Tres enlaces dobles entran; sale uno solo y dos enlaces sencillos nuevos.'},
r`Va mejor si el alqueno lleva grupos que tiren de electrones. Lo que era *cis* en el alqueno sigue *cis* en el anillo.`]}],
carrera:[
{t:'Elegir el enolato',p:[
r`Una cetona con dos lados distintos puede perder un H de uno o de otro. Con **LDA**, una base muy voluminosa, a $-78$ °C y sin que nada sobre, sale el del lado **despejado**: control cinético. Con una base más débil, templado y con tiempo, el enolato **más sustituido**: control termodinámico. Después se añade un haluro y se clava el carbono donde se quería.`]},
{t:'Simetría de orbitales',p:[
r`¿Por qué $4+2$ va con calor y $2+2$ necesita luz? Robert Woodward y Roald Hoffmann lo explicaron en 1965: los orbitales de los extremos deben solaparse con el mismo signo. Con calor y todo por la misma cara, están permitidas las reacciones cíclicas con $4n+2$ electrones; con luz, las de $4n$. Es la regla de Hückel, aplicada al estado de transición.`,
{lista:['**Cicloadición** 4 + 2, seis electrones: con calor.','**Cicloadición** 2 + 2, cuatro: con luz. Así se sueldan dos timinas del ADN al tomar el sol, y por eso el ultravioleta causa mutaciones.','**Apertura de anillo**: tu piel usa luz para abrir un esteroide y fabricar vitamina D.']},
r`En la Diels-Alder suele ganar el producto **endo**, con los grupos metidos debajo del dieno: sus orbitales ayudan un poco en la cima. Es el producto cinético.`]},
{t:'Pensar hacia atrás',p:[
r`Elias Corey propuso el **análisis retrosintético** (Nobel de 1990). Se mira el producto y se corta por un enlace que se sepa hacer. Se repite hasta llegar a cosas que se vendan.`,
{pasos:[
['Busca un patrón','OH y C=O separados por dos enlaces: aldol. Dos C=O en 1,5: Michael. Un ciclohexeno: Diels-Alder.'],
['Corta por el medio','Dos piezas grandes mejor que quitar trocitos.'],
['Cambia grupos si hace falta','Un alqueno puede venir de un alcohol, y una amina, de un nitrilo.'],
['Comprueba hacia delante','¿Qué otros grupos reaccionarían? Protégelos o cambia el orden.']]}]},
{t:'Dos ejemplos reales',p:[
r`La **anelación de Robinson** junta Michael y aldol en un solo matraz y construye un segundo anillo junto al primero: es la entrada clásica a los esteroides. Y el ibuprofeno pasó de seis pasos con un $40\ud{\%}$ de economía atómica a tres con un $77$, al cambiar reactivos por catalizadores ([[Q05.10]]). Una buena ruta es corta, convergente, sin protecciones y con pocos residuos. Muchas veces la mejor idea no es una reacción nueva, sino otro orden.`]}]},
formulas:[
{n:'Aldólica',f:r`2RCH_2CHO\to RCH_2CH(OH)CHR\,CHO`,d:'Catalizada por base o por ácido.'},
{n:'Claisen',f:r`2CH_3COOEt\to CH_3COCH_2COOEt+EtOH`,d:'Con un mol de etóxido.'},
{n:'Ruta en línea y convergente',f:r`R=r^{N}\qquad R=r^{N_{max}}`,d:r`$N_{max}$: pasos de la rama más larga.`}],
ejemplo:{t:'Retrosíntesis de la benzalacetona',p:[
r`La benzalacetona, C_{6}H_{5}–CH=CH–CO–CH_{3} ($146,2\ud{g/mol}$), huele a guisante dulce. ¿De dónde sale? Si se usan $10,6\ud{g}$ de benzaldehído ($106,1$) y se obtienen $10,8\ud{g}$, ¿qué rendimiento hay?`,
{pasos:[
['Patrón','Un C=C junto a un C=O: aldol con pérdida de agua.'],
['Corte','Por el doble enlace: benzaldehído y acetona.'],
['Condición','Acetona en exceso. Si no, reacciona por los dos lados y sale dibenzalacetona.'],
['Máximo',r`$\frac{10,6}{106,1}\cdot146,2=14,6\ud{g}$.`],
['Rendimiento',r`$\frac{10,8}{14,6}=74\ud{\%}$.`]]}],
fin:[r`El benzaldehído no tiene H vecinos, así que solo puede recibir. Eso evita la mezcla. La dibenzalacetona, el producto doble, se usó en protectores solares: su sistema conjugado absorbe el ultravioleta.`],
comprueba:[['10.6/106.1*146.2',14.606,''],['10.8/14.606*100',73.9,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos carbonos tiene el producto aldólico del butanal consigo mismo?`,calc:'2*4',r:8,u:'',pista:'Dos moléculas.',sol:r`$2\cdot4=8$. Al hidrogenarlo da 2-etilhexan-1-ol, base de plastificantes.`},
{nivel:'base',p:r`¿Cuántos pasos al $80\ud{\%}$ dan un $51\ud{\%}$ en total?`,calc:'ln(0.512)/ln(0.8)',r:3,u:'',pista:'Multiplica hasta llegar.',sol:r`$0,8^3=0,512$: $3$ pasos.`},
{nivel:'intermedio',p:r`¿Qué rendimiento, en %, dan $12$ pasos al $85\ud{\%}$ en línea?`,calc:'100*0.85^12',r:14.2,u:'',pista:r`$0,85^{12}$.`,sol:r`$0,142$: $14,2\ud{\%}$.`},
{nivel:'intermedio',p:r`La misma síntesis con dos ramas de seis pasos y uno de unión, todos al $85\ud{\%}$. ¿Rendimiento en %?`,calc:'100*0.85^7',r:32.1,u:'',pista:'Siete pasos seguidos.',sol:r`$0,85^7=0,321$: $32,1\ud{\%}$, más del doble.`},
{nivel:'carrera',p:r`¿Cuánto vale $\log K$ al formar el enolato de una cetona (pKa $19,5$) con LDA (amina, $36$)?`,calc:'36-19.5',r:16.5,u:'',pista:'Resta los pKa.',sol:r`$36-19,5=16,5$: conversión completa.`},
{nivel:'carrera',p:r`La acetilacetona tiene un $80\ud{\%}$ de enol. ¿Cuánto vale $\Delta G^\circ$ de la enolización a $298\ud{K}$, en kJ/mol?`,calc:'-8.314*298*ln(4)/1000',r:-3.43,u:'',pista:r`$K=\frac{80}{20}$.`,sol:r`$-2,478\cdot\ln4=-3,43\ud{kJ/mol}$.`}],
errores:[
['Quitar el H del propio C=O de un aldehído','No es ácido. Lo es el del carbono de al lado.'],
['Alquilar un enolato con un haluro terciario','Sale una eliminación.'],
['Empezar una síntesis por el principio','Se empieza por el producto.']],
test:[
['base','En una cetona, el H ácido es el…',['del anillo más cercano','del carbono vecino al C=O','del oxígeno'],1,'Su anión reparte la carga.'],
['base','Un aldol tiene…',['un alcohol y un aldehído o cetona','dos ácidos','un anillo de tres'],0,'De ahí su nombre.'],
['base','La reacción de Diels-Alder forma…',['un anillo de cuatro','una cadena muy larga','un anillo de seis'],2,'Cuatro carbonos más dos.'],
['intermedio','La condensación de Claisen une dos…',['alcoholes','ésteres','alquenos'],1,'Da un β-cetoéster.'],
['intermedio','El malonato es más ácido que un éster corriente porque…',['su carga se reparte entre dos C=O','es mayor','tiene más oxígeno en peso'],0,'pKa 13 frente a 25.'],
['intermedio','En la adición de Michael, el enolato ataca a…',['un haluro terciario','un anillo de benceno','un C=C junto a un C=O'],2,'Por el extremo del doble enlace.'],
['carrera','El LDA a −78 °C da el enolato…',['más sustituido','menos sustituido','de los dos lados por igual'],1,'Coge el H más accesible.'],
['carrera','Una cicloadición 2 + 2 necesita luz porque con calor…',['sus orbitales no encajan','se evapora','es demasiado rápida'],0,'Cuatro electrones: prohibida térmicamente.'],
['carrera','Una ruta convergente rinde más porque…',['usa menos disolvente','todos sus pasos son catalíticos','cada pieza pasa por menos pasos'],2,'Importa la rama más larga.']],
resumen:['El H vecino a un C=O es ácido y da un enolato.','Aldol, Claisen, alquilación y Michael forman enlaces C–C.','Diels-Alder cierra un anillo de seis de una vez.','La retrosíntesis va del producto a los reactivos.'],
fuentes:[['Wikipedia · Condensación aldólica',wiki('Condensación aldólica')],['Wikipedia · Reacción de Diels-Alder',wiki('Reacción de Diels-Alder')],['Wikipedia · Análisis retrosintético',wiki('Análisis retrosintético')],['Wikipedia · Reglas de Woodward-Hoffmann',wiki('Reglas de Woodward-Hoffmann')]]
})

ampliar('Q10.12',{
minutos:55,
pregunta:'¿Por qué una bolsa, un chaleco antibalas y un neumático pueden estar hechos de lo mismo: cadenas de carbono?',
clave:r`Porque no importa solo de qué está hecha la cadena, sino **cuánto mide** y **cómo se coloca**. Un **polímero** es una molécula larguísima hecha de piezas repetidas. Cadenas rectas y ordenadas dan fibras; ramificadas, bolsas blandas; atadas por puentes, goma. La temperatura decide si se mueven o están congeladas.`,
objetivos:['Distinguir polimerización en cadena y por pasos.','Calcular masas medias y grado de polimerización.','Relacionar estructura con propiedades.','Comparar formas de reciclar.'],
requiere:['Q10.06','Q10.10','Q04.09','Q04.05'],
abre:['Q13.01','Q13.11'],
matematicas:[
{t:'Dos medias distintas',p:[
r`Tres cadenas de $10$ y una de $50$. Media por **número**: $\frac{3\cdot10+50}{4}=20$. Media por **masa**, en la que cada gramo cuenta igual: $\frac{3\cdot10^2+50^2}{3\cdot10+50}=35$. La segunda siempre es mayor o igual. Su cociente, $1,75$, es la **dispersidad**.`]}],
niveles:{
base:[
{t:'Piezas que se repiten',p:[
{tabla:{cab:['Plástico','Número','Pieza','Uso'],filas:[['PET','1','Tereftalato y etilenglicol','Botellas, ropa de poliéster'],['HDPE','2','Etileno, cadena recta','Garrafas, tuberías'],['PVC','3','Cloroetileno','Ventanas, cables'],['LDPE','4','Etileno, ramificado','Bolsas, film'],['PP','5','Propileno','Tapones, coches'],['PS','6','Estireno','Bandejas, aislante']]}},
r`El número va dentro del triángulo de la etiqueta y dice **qué plástico es**, no si se recicla.`,
r`La naturaleza lo hacía mucho antes: celulosa, almidón, lana, seda, caucho, ADN. El primer plástico totalmente sintético, la baquelita, es de 1907. Las cadenas suelen tener entre mil y cien mil piezas. Si un eslabón de etileno midiera un centímetro, una cadena corriente pasaría de cien metros y sería tan fina como un cordón.`]},
{t:'Blando o duro según el calor',p:[
{lista:['**Termoplásticos**: cadenas sueltas. Se ablandan al calentar y se pueden moldear otra vez.','**Termoestables**: cadenas unidas en una red. No se funden; se queman. El mango de una sartén es de estos.','**Elastómeros**: red con pocos puentes. Se estiran y vuelven.']},
r`El caucho natural se pega en verano y se rompe en invierno. En 1839, Charles Goodyear lo calentó con azufre: los puentes S–S unen las cadenas y lo arreglan. Es la **vulcanización**.`]}],
intermedio:[
{t:'En cadena o por pasos',p:[
{tabla:{cab:['','En cadena','Por pasos'],filas:[['Piezas','Con C=C','Con dos grupos que reaccionan'],['Crecimiento','Una cadena coge miles de piezas en un segundo','Cualquiera se une con cualquiera'],['Cadenas largas','Desde el principio','Solo al final'],['Residuo','Ninguno','Suele salir agua'],['Ejemplos','PE, PP, PS, PVC, PMMA','Nailon, PET, poliuretano']]}},
r`En cadena hay tres etapas: un **iniciador** se parte en dos radicales; cada uno se suma a un C=C y deja otro radical en la punta; al final dos puntas se encuentran y se apagan. Con más iniciador la reacción va más deprisa, pero salen más cadenas y más cortas.`]},
{t:'Carothers: casi no basta',p:[
r`Por pasos, el número medio de piezas por cadena depende de la fracción $p$ de grupos que han reaccionado:`,
{f:r`\bar X_n=\frac{1}{1-p}`},
{tabla:{cab:['p','0,90','0,95','0,99','0,995'],filas:[['Piezas por cadena','10','20','100','200']]}},
r`Con un $95\ud{\%}$, que en química orgánica es magnífico, sale una cera inútil. Wallace Carothers, en DuPont, aprendió a sacar hasta la última gota de agua y en 1935 hiló el primer nailon. Hace falta también una proporción exacta de los dos reactivos: si sobra uno, todas las puntas acaban iguales y nada más se une.`]},
{t:'Ordenarse o no',p:[
r`Las cadenas regulares forman **cristales**, que dan rigidez; entre ellos quedan zonas desordenadas. Estas se congelan por debajo de la **temperatura de transición vítrea**, $T_g$: goma por encima, vidrio por debajo. El poliestireno ($100$ °C) es rígido en casa; el caucho ($-70$), blando. En 1986, una junta de goma fría, que había perdido elasticidad, destruyó el transbordador *Challenger*.`]}],
carrera:[
{t:'Flory: toda la distribución',p:[
r`Si cada grupo reacciona con probabilidad $p$, la fracción de cadenas con $x$ piezas es $(1-p)p^{x-1}$. De ahí $\bar X_w=\frac{1+p}{1-p}$, y la dispersidad tiende a $2$.`,
r`Con un exceso de uno de los reactivos, de razón $r<1$, la cadena se para aunque $p=1$: $\bar X_n=\frac{1+r}{1-r}$. Un $1\ud{\%}$ de más da $199$; un $5\ud{\%}$, $39$. La industria lo usa a propósito para fijar la longitud.`]},
{t:'El metal que ordena',p:[
r`En el propileno, los CH_{3} pueden quedar todos del mismo lado (**isotáctico**), alternos o al azar. El primero cristaliza y funde a $165$ °C; el último es un pegamento. Karl Ziegler y Giulio Natta lo lograron en 1954 con titanio y aluminio: cada pieza entra siempre por la misma cara (Nobel de 1963). Los **metalocenos**, con un solo tipo de sitio, dan cadenas casi iguales.`,
r`Si las puntas no pueden apagarse, la polimerización es **viva**. Al añadir otra pieza sigue creciendo: salen copolímeros en bloque, como la goma de las suelas, que se organiza sola en dominios de nanómetros.`]},
{t:'La goma tira por entropía',p:[
r`Estirar un muelle de acero separa átomos y cuesta energía. Estirar una goma solo **ordena** sus cadenas. Lo que la hace volver es la entropía, y por eso tira **más** si se calienta: un peso colgado de una goma sube al acercarle un secador. La fuerza es $\sigma=\nu RT\left(\lambda-\frac{1}{\lambda^2}\right)$, donde $\nu$ son los moles de cadenas entre puentes por volumen. Ponte una goma en los labios y estírala de golpe: se calienta.`]},
{t:'Después de usar',p:[
r`Se producen más de $400$ millones de toneladas al año y se recicla menos de un $10\ud{\%}$. Cada opción tiene su límite:`,
{tabla:{cab:['Vía','Cómo','Límite'],filas:[['Mecánica','Lavar, fundir y moldear','Las cadenas se acortan; hay que separar bien'],['Química','Volver a las piezas','Va bien en PET y nailon, mal en PE'],['Energética','Quemar','Emite CO_{2}'],['Biodegradable','PLA, a 60 °C en planta','En el mar o en casa apenas se degrada']]}},
r`En 2016 se halló en Japón una bacteria que come PET. Sus enzimas, mejoradas, deshacen una botella en horas a $70$ °C. Y los trozos diminutos, los **microplásticos**, aparecen ya en el agua, en el aire y en la sangre. Sus efectos en la salud se están estudiando todavía.`]}]},
formulas:[
{n:'Carothers',f:r`\bar X_n=\frac{1}{1-p}`,d:r`Con desequilibrio: $\frac{1+r}{1+r-2rp}$.`},
{n:'Masas medias',f:r`\bar M_n=\frac{\sum N_iM_i}{\sum N_i}\qquad\bar M_w=\frac{\sum N_iM_i^2}{\sum N_iM_i}`,d:r`Dispersidad: $\frac{\bar M_w}{\bar M_n}\ge1$.`},
{n:'Goma ideal',f:r`\sigma=\nu RT\left(\lambda-\frac{1}{\lambda^2}\right)`,d:r`$\lambda$: longitud entre longitud inicial.`}],
ejemplo:{t:'¿Cuánta agua hay que sacar para hacer nailon?',p:[
r`Se hace nailon 6,6 con $1000\ud{mol}$ de diamina y $1000$ de diácido. Cada pieza pesa de media $113,2\ud{g/mol}$ ya unida. Se quiere $\bar M_n=18\,000$. ¿Qué $p$ hace falta y cuántos gramos de agua pueden quedar sin salir, de los $36\ud{kg}$ posibles?`,
{pasos:[
['Grado',r`$\frac{18\,000}{113,2}=159$.`],
['Conversión',r`$p=1-\frac{1}{159}=0,9937$.`],
['Grupos',r`$2000\ud{mol}$ de uniones posibles: $36\,030\ud{g}$ de agua.`],
['Sin formar',r`$0,0063\cdot36\,030=227\ud{g}$.`]]}],
fin:[r`Un vaso de agua de diferencia en treinta y seis litros separa una fibra de un polvo quebradizo. Al final se trabaja a $280$ °C y con vacío.`],
comprueba:[['1-113.2/18000',.99371,''],['113.2/18000*2000*18.015',226.6,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántas piezas de etileno ($28,05$) tiene una cadena de $140\,000\ud{g/mol}$? Da miles.`,calc:'140000/28.05/1000',r:4.99,u:'',pista:'Divide.',sol:r`$4990$, es decir, $4,99$ miles.`},
{nivel:'base',p:r`¿Qué grado de polimerización se alcanza por pasos con $p=0,98$?`,calc:'1/(1-0.98)',r:50,u:'',pista:r`$\frac{1}{1-p}$.`,sol:r`$\frac{1}{0,02}=50$.`},
{nivel:'intermedio',p:r`Una muestra tiene dos moles de cadenas de $10\,000$ y uno de $40\,000\ud{g/mol}$. ¿Cuánto vale $\bar M_w$, en miles?`,calc:'(2*10^2+40^2)/(2*10+40)',r:30,u:'',pista:'Media por masa.',sol:r`$\frac{200+1600}{60}=30$ miles. $\bar M_n$ es $20$.`},
{nivel:'intermedio',p:r`¿Qué conversión, en %, hace falta para una cadena media de $125$ piezas?`,calc:'100*(1-1/125)',r:99.2,u:'',pista:'Despeja p.',sol:r`$1-\frac{1}{125}=99,2\ud{\%}$.`},
{nivel:'carrera',p:r`Con un $2,0\ud{\%}$ de exceso de diácido ($r=0,980$) y reacción completa, ¿cuántas piezas tiene la cadena media?`,calc:'(1+0.980)/(1-0.980)',r:99,u:'',pista:r`$\frac{1+r}{1-r}$.`,sol:r`$\frac{1,98}{0,02}=99$.`},
{nivel:'carrera',p:r`¿Qué tensión hace falta para estirar al doble una goma con $\nu=200\ud{mol/m^3}$ a $298\ud{K}$?`,calc:'200[mol/m^3]*8.314[J/mol/K]*298[K]*(2-1/4)',r:867,u:'kPa',pista:r`$\lambda=2$.`,sol:r`$4,955\cdot10^{5}\cdot1,75=8,67\cdot10^{5}\ud{Pa}=867\ud{kPa}$.`}],
errores:[
['Creer que el triángulo significa reciclable','Solo identifica el plástico.'],
['Pensar que biodegradable es «se deshace en el campo»','Muchos necesitan el calor de una planta de compostaje.'],
['Dar una sola masa molar','Un polímero es una mezcla de longitudes: hay que decir qué media es.']],
test:[
['base','Un polímero es…',['un metal muy blando y ligero','una cadena de piezas repetidas','una mezcla de gases que se ha enfriado'],1,'Como un collar.'],
['base','La vulcanización añade al caucho…',['puentes de azufre','agua a presión','un tinte negro'],0,'Atan las cadenas.'],
['base','Un plástico que no se puede volver a fundir es…',['un termoplástico corriente','una fibra','un termoestable'],2,'Sus cadenas forman una red.'],
['intermedio','En una polimerización por pasos, las cadenas largas aparecen…',['desde el primer segundo','solo con conversiones muy altas','nunca'],1,'Lo dice Carothers.'],
['intermedio',r`Por debajo de $T_g$, un plástico amorfo es…`,['un líquido','más elástico','rígido y frágil'],2,'Las cadenas no se mueven.'],
['intermedio','El polietileno de las bolsas es blando porque…',['es ramificado','tiene cloro','sus cadenas son cortas y rectas'],0,'Las ramas impiden ordenarse.'],
['carrera','La dispersidad por pasos, con conversión alta, tiende a…',['1','10','2'],2,'Distribución de Flory.'],
['carrera','Una goma estirada tira más al calentarla porque…',['su fuerza viene de la entropía','se dilata como un metal','pierde azufre'],0,'El orden cuesta más a mayor T.'],
['carrera','El polipropileno isotáctico se consigue con…',['peróxidos a alta presión','catalizadores Ziegler-Natta','luz ultravioleta'],1,'Colocan cada pieza igual.']],
resumen:['Las propiedades dependen de longitud, ramas, puentes y orden.','En cadena crece de golpe; por pasos exige conversión casi total.','Hay masas medias en número y en masa.','Reciclar es posible, pero cada vía tiene su límite.'],
fuentes:[['Wikipedia · Polímero',wiki('Polímero')],['Wikipedia · Polimerización',wiki('Polimerización')],['Wikipedia · Temperatura de transición vítrea',wiki('Temperatura de transición vítrea')],['Wikipedia · Vulcanización',wiki('Vulcanización')]]
})
