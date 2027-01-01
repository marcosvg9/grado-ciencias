// Bloque F14 · Estado sólido
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const TONG=['David Tong, Universidad de Cambridge · Solid State Physics (en inglés)','https://davidtong.org/teaching/solid-state-physics/']

ampliar('F14.01',{
minutos:45,
pregunta:'¿Por qué los granos de sal son cubitos?',
clave:r`Porque sus átomos están colocados en filas, columnas y capas, siempre igual, millones de veces. Un **cristal** es eso: un grupo de átomos que se repite en las tres direcciones, como los azulejos de una pared. Con la forma del azulejo, la **celda unidad**, y los átomos que lleva dentro se sabe todo lo demás, desde la densidad hasta por dónde se rompe.`,
objetivos:['Reconocer la celda unidad de un cristal.','Contar los átomos de una celda y calcular la densidad.','Comparar cómo de llenas están las estructuras más comunes.','Nombrar planos y direcciones con los índices de Miller.'],
requiere:['F01.02'],
abre:['F14.02','F14.03','F14.04','Q03.02'],
matematicas:[
{t:'Repartir un átomo entre celdas',p:[
r`Un átomo en la **esquina** de un cubo pertenece a $8$ cubos a la vez, y a cada uno le toca $\frac18$. En una **cara** lo comparten dos, y le toca $\frac12$. En una arista, $\frac14$. Uno en el centro es entero.`]},
{nivel:'carrera',t:'Volumen de una caja torcida',p:[
r`Tres vectores $\vec a_1,\vec a_2,\vec a_3$ que no están en el mismo plano forman una caja de volumen $V=|\vec a_1\cdot(\vec a_2\times\vec a_3)|$, el **producto mixto**. Si son perpendiculares, es el producto de las longitudes.`]}],
niveles:{
base:[
{t:'Orden que se repite',p:[
'Mira la sal con una lupa: cubos. Rompe un cubo y salen cubos más pequeños. La forma de fuera delata el orden de dentro. En la sal se alternan sodio y cloro en las tres direcciones, como un tablero de ajedrez en tres dimensiones.',
'Casi todos los sólidos son cristales, aunque no lo parezca. Una cuchara de acero está hecha de **granos** microscópicos, cada uno un cristal, mirando cada uno hacia un lado. Se ven a simple vista en las farolas galvanizadas, con sus manchas de cinc.',
'Otros no tienen orden. En el **vidrio** los átomos están revueltos como en un líquido, pero quietos. Por eso al romperse no da caras planas, sino trozos curvos. Son sólidos **amorfos**.']},
{t:'El azulejo',p:[
'Para describir una pared de azulejos basta con un azulejo y la instrucción «repítelo». En un cristal, el azulejo es una cajita, la **celda unidad**. En el cobre es un cubo de 0,36 nanómetros de lado. En un milímetro caben casi tres millones, puestos en fila.',
{figura:(()=>{
  // Las tres celdas cúbicas vistas en perspectiva: esquinas, más el centro del cubo o los centros de las caras.
  const pz=[],P=(x0,[x,y,z])=>[x0+90*x+38*y,165-90*z-26*y]
  const E=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],A=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
  const extra=[[],[[.5,.5,.5]],[[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5],[.5,.5,0],[.5,.5,1]]]
  ;['cúbica simple','centrada en el cuerpo','centrada en las caras'].forEach((n,k)=>{const x0=30+185*k
    for(const [i,j] of A)pz.push(['linea',...P(x0,E[i]),...P(x0,E[j]),{color:'var(--gris)'}])
    for(const e of E)pz.push(['circulo',...P(x0,e),8,{color:'var(--c1)',relleno:'var(--c1)'}])
    for(const e of extra[k])pz.push(['circulo',...P(x0,e),8,{color:'var(--c2)',relleno:'var(--c2)'}])
    pz.push(['texto',x0+64,200,n])})
  return esquema({alto:212,titulo:'Las tres celdas cúbicas',piezas:pz})
})(),pie:'Azul, átomos en las esquinas. Naranja, los añadidos en el centro o en las caras.'},
{tabla:{cab:['Estructura','Átomos por celda','Ejemplos'],filas:[['Cúbica simple','1','Polonio, casi el único'],['Cúbica centrada en el cuerpo','2','Hierro, wolframio, sodio'],['Cúbica centrada en las caras','4','Cobre, aluminio, oro, plata']]}}]},
{t:'Las mismas piezas, otro montaje',p:[
'El **diamante** y el **grafito** son carbono puro. En el diamante, cada átomo se agarra a cuatro vecinos y forma un armazón rígido en todas las direcciones. En el grafito forma láminas que resbalan unas sobre otras: por eso la mina del lápiz pinta. Uno raya el acero, el otro se deshace entre los dedos. La diferencia es solo **cómo están colocados**.']}],
intermedio:[
{t:'Red, motivo y catorce maneras de repetir',p:[
r`Un cristal se describe con dos cosas. La **red** es un conjunto de puntos, todos con los mismos alrededores. El **motivo** es lo que se pone en cada punto: un átomo en el cobre, una pareja de sodio y cloro en la sal, miles de átomos en una proteína cristalizada.`,
'Auguste Bravais demostró en 1850 que solo hay **catorce** redes distintas en tres dimensiones, repartidas en siete sistemas: cúbico, tetragonal, ortorrómbico, hexagonal, trigonal, monoclínico y triclínico. Ninguna tiene simetría de giro de orden cinco. No se puede cubrir un suelo con pentágonos regulares sin dejar huecos.']},
{t:'De la celda a la densidad',p:[
r`Si en una celda de volumen $V$ hay $Z$ átomos de masa molar $M$,`,
{f:r`\rho=\frac{Z\,M}{N_A\,V}`},
r`La fórmula une la balanza con los rayos X. Con la densidad y el tamaño de la celda se cuentan los átomos; o, al revés, así se afinó el número de Avogadro con esferas de silicio casi perfectas.`]},
{t:'¿Cuánto hueco queda?',p:[
'Imagina los átomos como bolas que se tocan. La fracción de espacio ocupado es el **factor de empaquetamiento**.',
{tabla:{cab:['Estructura','Vecinos que toca','Radio','Ocupado'],filas:[['Cúbica simple','6',r`$\frac a2$`,'52 %'],['Centrada en el cuerpo','8',r`$\frac{\sqrt3}{4}a$`,'68 %'],['Centrada en las caras','12',r`$\frac{\sqrt2}{4}a$`,'74 %'],['Hexagonal compacta','12',r`$\frac a2$`,'74 %'],['Diamante','4',r`$\frac{\sqrt3}{8}a$`,'34 %']]}},
r`El $74\ud{\%}$ es el máximo posible para bolas iguales. Lo conjeturó Kepler en $1611$ pensando en balas de cañón, y se demostró en $1998$. Es como apila las naranjas un frutero.`]}],
carrera:[
{t:'Vectores de red y celda primitiva',p:[
r`Los puntos de la red son $\vec R=n_1\vec a_1+n_2\vec a_2+n_3\vec a_3$, con $n_i$ enteros. La caja que forman $\vec a_1,\vec a_2,\vec a_3$ es una **celda primitiva**: contiene un solo punto. La celda cúbica del cobre tiene cuatro, y se usa porque enseña la simetría.`,
{f:r`\vec a_1=\frac a2(0,1,1)\quad\vec a_2=\frac a2(1,0,1)\quad\vec a_3=\frac a2(1,1,0)\qquad V_p=\frac{a^3}{4}`},
r`Hay otra celda primitiva que conserva toda la simetría, la de **Wigner y Seitz**: los puntos del espacio más cercanos a un nudo que a cualquier otro. En la red recíproca se llamará zona de Brillouin ([[F14.02]]).`,
r`El diamante no es una red de Bravais: un átomo ve a sus vecinos hacia un lado y el siguiente, hacia el contrario. Es una red centrada en las caras con un motivo de **dos** átomos, en $(0,0,0)$ y $\frac a4(1,1,1)$. El silicio y el germanio son iguales.`]},
{t:'Índices de Miller',p:[
r`Para nombrar un plano se mira dónde corta a los ejes, en unidades de la celda, se toman los **inversos** y se reducen a enteros. Un plano que corta en $1$, $2$ e $\infty$ da $1,\frac12,0$, es decir, $(210)$. Un cero quiere decir «paralelo a ese eje». Las direcciones se escriben entre corchetes, $[111]$.`,
r`En una red cúbica, la distancia entre planos vecinos es`,
{f:r`d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}`},
r`y la dirección $[hkl]$ es perpendicular al plano $(hkl)$. En las demás redes, en general, no. Los planos con índices pequeños están más separados y más poblados. Por ellos se exfolian los cristales y por ellos deslizan los metales.`]},
{t:'Simetría: 32 grupos puntuales y 230 espaciales',p:[
r`Las operaciones que dejan fijo un punto y el cristal igual (giros, reflexiones, inversión) forman $32$ **grupos puntuales**. Al combinarlas con traslaciones salen $230$ **grupos espaciales**, clasificados por Fiódorov y Schoenflies en $1891$, antes de que nadie hubiera visto un átomo.`,
r`La simetría prohíbe cosas. Un cristal con centro de inversión no puede ser **piezoeléctrico**: al apretarlo no aparece voltaje. El cuarzo no lo tiene, y por eso marca la hora en los relojes.`,
r`¿Y el orden cinco? En $1982$, Dan Shechtman encontró una aleación de aluminio y manganeso con esa simetría en su difracción. Es un **cuasicristal**: está ordenado, pero no se repite nunca. Tardaron en creerle. Le dieron el Nobel de Química en $2011$, y la definición de cristal se cambió: ahora es todo sólido con picos de difracción nítidos.`]}]},
formulas:[
{n:'Densidad de un cristal',f:r`\rho=\frac{ZM}{N_AV}`,d:r`$Z$, átomos o fórmulas por celda.`},
{n:'Factor de empaquetamiento',f:r`f=\frac{Z\cdot\frac43\pi R^3}{V}`,d:'Fracción de volumen ocupada por bolas que se tocan.'},
{n:'Distancia entre planos',f:r`d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}`,d:'Solo en redes cúbicas.'},
{n:'Volumen de la celda',f:r`V=|\vec a_1\cdot(\vec a_2\times\vec a_3)|`,d:'Vale para cualquier red.'}],
ejemplo:{t:'El cobre, de la celda a la balanza',p:[
r`El cobre es cúbico centrado en las caras, con $a=0,3615\ud{nm}$ y $M=63,55\ud{g/mol}$. ¿Qué radio tiene el átomo? ¿Qué densidad se espera? ¿A qué distancia están los planos $(111)$?`,
{pasos:[
['Átomos',r`$8\cdot\frac18+6\cdot\frac12=4$ por celda.`],
['Radio',r`Se tocan en la diagonal de la cara: $4R=\sqrt2\,a$, $R=0,1278\ud{nm}$.`],
['Masa de la celda',r`$\frac{4\cdot63,55}{6,022\cdot10^{23}}=4,221\cdot10^{-22}\ud{g}$.`],
['Densidad',r`$a^3=4,724\cdot10^{-23}\ud{cm^3}$, y $\rho=8,94\ud{g/cm^3}$.`],
['Planos',r`$d_{111}=\frac{0,3615}{\sqrt3}=0,2087\ud{nm}$.`]]}],
fin:['En las tablas, el cobre tiene 8,96 gramos por centímetro cúbico. La coincidencia dice que casi no faltan átomos en su sitio.'],
comprueba:[['sqrt(2)*0.3615[nm]/4',0.1278,'nm'],['4*0.06355[kg]/6.02214e23/(0.3615[nm])^3',8935,'kg/m^3'],['0.3615[nm]/sqrt(3)',0.2087,'nm']]},
ejercicios:[
{nivel:'base',p:'Una celda cúbica tiene átomos en las ocho esquinas y uno en el centro. ¿Cuántos átomos le tocan?',calc:'8/8+1',r:2,u:'',pista:'Cada esquina se reparte entre ocho celdas.',sol:r`$8\cdot\frac18+1=2$.`},
{nivel:'base',p:'La celda de un metal mide 0,4 nm de lado. ¿Cuántas caben en fila en 1 mm, en millones?',calc:'1[mm]/0.4[nm]/1e6',r:2.5,u:'',pista:'Un milímetro es un millón de nanómetros.',sol:r`$\frac{1\,000\,000}{0,4}=2\,500\,000$: $2,5$ millones.`},
{nivel:'intermedio',p:'El hierro es cúbico centrado en el cuerpo, con a = 0,2866 nm y 55,85 g/mol. ¿Qué densidad tiene?',calc:'2*0.05585[kg]/6.02214e23/(0.2866[nm])^3',r:7879,u:'kg/m^3',pista:'Hay dos átomos por celda.',sol:r`$\frac{2\cdot0,05585}{6,022\cdot10^{23}\cdot2,354\cdot10^{-29}}=7879\ud{kg/m^3}$.`},
{nivel:'intermedio',p:'¿Qué parte del volumen ocupan las bolas en una red cúbica simple, en tanto por ciento?',calc:'pi/6',r:52.4,u:'%',pista:r`$R=\frac a2$ y un átomo por celda.`,sol:r`$\frac{\frac43\pi\left(\frac a2\right)^3}{a^3}=\frac\pi6=52,4\ud{\%}$.`},
{nivel:'carrera',p:'¿Qué distancia separa los planos (220) del silicio, con a = 0,5431 nm?',calc:'0.5431[nm]/sqrt(8)',r:0.192,u:'nm',pista:r`$h^2+k^2+l^2=8$.`,sol:r`$\frac{0,5431}{\sqrt8}=0,192\ud{nm}$.`},
{nivel:'carrera',p:'¿A qué distancia están dos átomos vecinos en el silicio, con a = 0,5431 nm?',calc:'sqrt(3)/4*0.5431[nm]',r:0.2352,u:'nm',pista:r`El segundo átomo del motivo está en $\frac a4(1,1,1)$.`,sol:r`$\frac{\sqrt3}{4}\cdot0,5431=0,2352\ud{nm}$.`}],
errores:[
['Contar ocho átomos por las esquinas de la celda','Cada esquina se comparte entre ocho celdas. Entre todas suman uno.'],
['Creer que un metal no es un cristal porque no brilla en caras planas','Está hecho de granos cristalinos muy pequeños.'],
['Confundir la red con los átomos','La red son puntos. Los átomos los pone el motivo, y pueden ser muchos por punto.'],
['Tomar los cortes con los ejes como índices de Miller','Hay que tomar sus inversos.']],
test:[
['base','¿Qué es la celda unidad?',['Un átomo del cristal','La caja que se repite y forma el cristal','La cara visible del cristal'],1,'Como un azulejo.'],
['base','¿Cuál de estos sólidos es amorfo?',['El vidrio de una ventana','La sal de cocina','Un anillo de oro'],0,'Sus átomos no siguen un orden que se repita.'],
['base','¿En qué se diferencian el diamante y el grafito?',['En el elemento','En el color de los átomos','En cómo se colocan los átomos'],2,'Los dos son carbono.'],
['intermedio','¿Cuántos átomos hay en la celda cúbica centrada en las caras?',['14','6','4'],2,r`$1+3$.`],
['intermedio','¿Qué estructura deja más hueco?',['La del diamante','La centrada en las caras','La centrada en el cuerpo'],0,r`Solo ocupa el $34\ud{\%}$.`],
['intermedio','¿Por qué no hay redes con simetría de orden cinco?',['Porque los átomos son redondos','Porque los pentágonos no encajan sin huecos','Porque hacen falta temperaturas altas'],1,'La repetición lo impide.'],
['carrera','Un plano corta los ejes en 1, 1 e infinito. ¿Cuáles son sus índices?',['(110)','(11∞)','(001)'],0,'El inverso de infinito es cero.'],
['carrera','¿Cuántos puntos de red tiene una celda primitiva?',['Ocho','Uno','Depende de la red'],1,'Es su definición.'],
['carrera','¿Qué impide que un cristal sea piezoeléctrico?',['Ser aislante','Ser hexagonal','Tener centro de inversión'],2,'No puede elegir un sentido para el voltaje.']],
resumen:['Un cristal es una celda que se repite en las tres direcciones.',r`Con los átomos por celda y su tamaño sale la densidad: $\rho=\frac{ZM}{N_AV}$.`,'Las estructuras más llenas ocupan el 74 % del espacio.','Hay catorce redes de Bravais y 230 grupos espaciales.','Los índices de Miller nombran los planos.'],
fuentes:[['OpenStax · Física universitaria, 9.3 Enlaces en los sólidos cristalinos',OS+'9-3-enlaces-en-los-solidos-cristalinos'],['Wikipedia · Estructura cristalina',wiki('Estructura_cristalina')],['Wikipedia · Redes de Bravais',wiki('Redes_de_Bravais')],TONG]
})

ampliar('F14.02',{
minutos:50,
pregunta:'¿Cómo se sabe dónde están los átomos si no se pueden ver?',
clave:r`Con rayos X. Su longitud de onda es parecida a la distancia entre átomos, y las capas de un cristal los reflejan como un montón de espejos. Solo en ciertos ángulos las reflexiones se refuerzan y aparece una mancha. Midiendo los ángulos se calcula la separación entre capas; midiendo el brillo, qué átomos hay. Así se descubrió la forma del ADN.`,
objetivos:['Usar la ley de Bragg.','Identificar una red cúbica por sus picos.','Entender qué es la red recíproca.','Calcular qué reflexiones desaparecen y por qué.'],
requiere:['F14.01','F10.06'],
abre:['F14.04','F14.06','Q01.08'],
matematicas:[
{t:'Sumar ondas',p:[
r`Dos ondas iguales se refuerzan si una va retrasada un número **entero** de longitudes de onda, $m\lambda$. Si el retraso es de media, se anulan. Con millones de ondas sumadas, todo lo que no sea exactamente un entero acaba en cero ([[F10.06]]).`]},
{nivel:'carrera',t:'Fases como números complejos',p:[
r`Una onda con retraso $\varphi$ se escribe $e^{i\varphi}=\cos\varphi+i\operatorname{sen}\varphi$: una flecha de longitud uno girada un ángulo $\varphi$. Sumar ondas es sumar flechas, y la intensidad es el cuadrado de la longitud del resultado. Dos casos útiles: $e^{2\pi in}=1$ y $e^{i\pi n}=(-1)^n$.`]}],
niveles:{
base:[
{t:'Una regla del tamaño de un átomo',p:[
'Para ver algo hace falta una onda más pequeña que ese algo. La luz visible mide unos 500 nanómetros, miles de veces más que un átomo. Por eso ningún microscopio de luz verá jamás átomos. Los **rayos X** miden una décima de nanómetro, justo lo que separa a los átomos.',
'No hay buenas lentes de rayos X para hacer una foto. Pero en 1912 Max von Laue tuvo una idea: usar el cristal como rejilla. Apuntó un haz a un cristal y en la placa apareció un **dibujo de manchas** ordenadas. De golpe quedaron probadas dos cosas: que los rayos X son ondas y que los cristales son átomos en fila.']},
{t:'Capas que hacen de espejos',p:[
'William Henry Bragg y su hijo Lawrence lo explicaron de forma sencilla. Cada capa de átomos refleja una pizca de los rayos. El que rebota en la segunda capa recorre un poco más que el de la primera. Si ese poco más es una longitud de onda justa, los dos salen a la vez y se refuerzan. Si no, se estorban.',
{figura:(()=>{
  // Dos rayos paralelos que se reflejan en capas vecinas; en naranja, el camino de más del segundo.
  const t=32*Math.PI/180,c=Math.cos(t),s=Math.sin(t),pz=[],d=75,y1=90,y2=y1+d,X=280,L=150,u=d*s
  for(const y of [y1,y2])for(let i=0;i<9;i++)pz.push(['circulo',40+60*i,y,6,{color:'var(--gris)',relleno:'var(--gris)'}])
  pz.push(['flecha',X-L*c,y1-L*s+5,X,y1,'',{color:'var(--c1)'}],['flecha',X,y1,X+L*c,y1-L*s+5,'',{color:'var(--c1)'}])
  const M=L*.75+u;pz.push(['linea',X-M*c,y2-M*s,X,y2,{color:'var(--c1)'}],['flecha',X,y2,X+M*c,y2-M*s,'',{color:'var(--c1)'}])
  pz.push(['linea',X-u*c,y2-u*s,X,y2,{color:'var(--c2)',grosor:4}],['linea',X,y2,X+u*c,y2-u*s,{color:'var(--c2)',grosor:4}],['linea',X,y1,X-u*c,y2-u*s,{color:'var(--tinta)',raya:true}],['linea',X,y1,X+u*c,y2-u*s,{color:'var(--tinta)',raya:true}],['linea',X,y1,X,y2,{color:'var(--gris)',raya:true}],['texto',X,y2+28,'camino de más: 2 d sen θ'],['texto',X+10,y1+32,'d',{ancla:'start'}],['texto',X-62,y1-10,'θ'])
  return esquema({alto:205,titulo:'Reflexión de Bragg en dos capas',piezas:pz})
})(),pie:'El rayo de abajo recorre de más los dos trozos naranjas.'},
'Girando el cristal se busca en qué ángulos brilla. Cada ángulo dice la separación de una familia de capas. Lawrence Bragg tenía 25 años cuando le dieron el Nobel, en 1915. Sigue siendo el más joven en ganar uno de ciencias.']},
{t:'Para qué se usa',p:[
{lista:['**El ADN.** La «fotografía 51», hecha en 1952 en el laboratorio de Rosalind Franklin, tenía una cruz de manchas: la huella de una hélice.','**Medicamentos.** Se ve la forma de una proteína del virus y se busca una molécula que encaje.','**Comprobar materiales.** En una fábrica de cemento, un difractómetro dice qué minerales hay en el polvo.','**Marte.** El robot Curiosity lleva uno y ha identificado arcillas.']}]}],
intermedio:[
{t:'La ley de Bragg',p:[
{f:r`2d\operatorname{sen}\theta=m\lambda`},
r`El ángulo $\theta$ se mide desde el **plano**, no desde la perpendicular, y el haz se desvía $2\theta$. Como el seno no pasa de uno, hace falta $\lambda\le2d$: con luz visible no hay solución. El rayo más usado es el $K_\alpha$ del cobre, de $0,1542\ud{nm}$.`,
r`Combinada con $d=\frac{a}{\sqrt{h^2+k^2+l^2}}$, en una red cúbica queda`,
{f:r`\operatorname{sen}^2\theta=\frac{\lambda^2}{4a^2}\left(h^2+k^2+l^2\right)`}]},
{t:'Reconocer la red por los picos',p:[
'No hace falta un cristal grande. En un **polvo** fino siempre hay granitos bien orientados, y cada familia de planos da un pico. La lista de picos es la huella dactilar del material. Según la red, faltan algunos:',
{tabla:{cab:['Red cúbica','Condición',r`Valores de $h^2+k^2+l^2$`],filas:[['Simple','Todos','1, 2, 3, 4, 5, 6, 8…'],['Centrada en el cuerpo',r`$h+k+l$ par`,'2, 4, 6, 8, 10, 12…'],['Centrada en las caras','Los tres pares o los tres impares','3, 4, 8, 11, 12, 16…'],['Diamante','Impares, o pares con suma múltiplo de 4','3, 8, 11, 16, 19…']]}},
r`Basta dividir los $\operatorname{sen}^2\theta$ entre el primero. Si salen $1$, $1,33$, $2,67$, $3,67$, es centrada en las caras.`]},
{t:'Anchura de los picos',p:[
r`Un cristal pequeño tiene pocas capas y su suma es menos exigente: los picos se ensanchan. La ecuación de **Scherrer**, $t\approx\frac{0,9\lambda}{\beta\cos\theta}$, con $\beta$ en radianes, da el tamaño del grano. Se usa a diario con nanopartículas.`]}],
carrera:[
{t:'La red recíproca',p:[
r`Un cristal dispersa una onda que entra con vector $\vec k$ y sale con $\vec k'$. Las contribuciones de todos los nudos se suman si $e^{i(\vec k'-\vec k)\cdot\vec R}=1$ para todo $\vec R$. Los vectores $\vec G$ que cumplen $e^{i\vec G\cdot\vec R}=1$ forman otra red, la **red recíproca**, con base`,
{f:r`\vec b_1=2\pi\frac{\vec a_2\times\vec a_3}{\vec a_1\cdot(\vec a_2\times\vec a_3)}\qquad\vec a_i\cdot\vec b_j=2\pi\delta_{ij}`},
r`La condición de **Laue** es $\vec k'-\vec k=\vec G$. Un experimento de difracción fotografía la red recíproca. Cada $\vec G=h\vec b_1+k\vec b_2+l\vec b_3$ es perpendicular a los planos $(hkl)$, y $|\vec G|=\frac{2\pi}{d_{hkl}}$. Como $|\vec k'-\vec k|=2k\operatorname{sen}\theta$, sale la ley de Bragg.`,
r`La recíproca de una cúbica centrada en las caras es centrada en el cuerpo, y al revés. Su celda de Wigner y Seitz es la **primera zona de Brillouin**. Todo lo que se propaga por un cristal (electrones, vibraciones) se describe dentro de ella. Sus bordes son los $\vec k$ que cumplen Bragg, y ahí se abren los huecos de energía ([[F14.06]]).`]},
{t:'Factor de estructura',p:[
r`La posición de las manchas la da la red. La intensidad la da el motivo:`,
{f:r`F_{hkl}=\sum_jf_j\,e^{2\pi i(hx_j+ky_j+lz_j)}\qquad I\propto|F_{hkl}|^2`},
r`Aquí $f_j$ es el factor atómico, que para ángulos pequeños vale $Z$, el número de electrones. Con un átomo en el origen y otro en el centro del cubo, $F=f\left[1+(-1)^{h+k+l}\right]$, cero si la suma es impar. De ahí las **ausencias** de la tabla.`,
r`En el cloruro de potasio, los dos iones tienen $18$ electrones. Los rayos X casi no los distinguen, y la red parece cúbica simple con la mitad de lado. Despistó a los primeros cristalógrafos.`]},
{t:'El problema de la fase, y otras sondas',p:[
r`La densidad electrónica es la transformada de Fourier de $F_{hkl}$. Pero el detector mide $|F|^2$ y pierde la **fase** de cada número complejo. Recuperarla es el gran problema de la cristalografía. Se resuelve metiendo átomos pesados, aprovechando un fragmento conocido o con métodos estadísticos. Hoy ayuda predecir antes la estructura por ordenador.`,
r`Los **neutrones** ven núcleos y no electrones: localizan el hidrógeno y, con su espín, el orden magnético. Los **electrones** interactúan tanto que sirven para películas finas y superficies. Y la temperatura no ensancha los picos, pero los debilita por un factor $e^{-\frac13G^2\langle u^2\rangle}$, el de **Debye y Waller**: los átomos vibran y la suma pierde coherencia.`]}]},
formulas:[
{n:'Ley de Bragg',f:r`2d\operatorname{sen}\theta=m\lambda`,d:r`$\theta$ se mide desde los planos.`},
{n:'Picos de una red cúbica',f:r`\operatorname{sen}^2\theta=\frac{\lambda^2}{4a^2}(h^2+k^2+l^2)`,d:'Con las ausencias propias de cada red.'},
{n:'Condición de Laue',f:r`\vec k'-\vec k=\vec G`,d:r`$\vec G$ es un vector de la red recíproca.`},
{n:'Planos y red recíproca',f:r`|\vec G_{hkl}|=\frac{2\pi}{d_{hkl}}`,d:'Planos juntos, puntos recíprocos lejanos.'},
{n:'Factor de estructura',f:r`F_{hkl}=\sum_jf_je^{2\pi i(hx_j+ky_j+lz_j)}`,d:'Suma sobre los átomos de la celda.'},
{n:'Ecuación de Scherrer',f:r`t\approx\frac{0,9\,\lambda}{\beta\cos\theta}`,d:r`$\beta$, anchura a media altura en $2\theta$, en radianes.`}],
ejemplo:{t:'Un metal desconocido',p:[
r`Con rayos de $0,1542\ud{nm}$, un polvo metálico da sus tres primeros picos en $2\theta=38,47\ud{°}$, $44,72\ud{°}$ y $65,10\ud{°}$. ¿Qué red tiene y cuánto mide su celda?`,
{pasos:[
['Senos al cuadrado',r`$\operatorname{sen}^2\theta$: $0,1085$; $0,1447$; $0,2895$.`],
['Cocientes',r`Entre el primero: $1$; $1,333$; $2,667$.`],
['Red',r`Por $3$ dan $3,4,8$: centrada en las caras, planos $(111)$, $(200)$ y $(220)$.`],
['Celda',r`$a=\frac{\lambda\sqrt3}{2\operatorname{sen}\theta_1}=\frac{0,1542\cdot1,732}{2\cdot0,3294}=0,405\ud{nm}$.`]]}],
fin:['Centrada en las caras y de 0,405 nanómetros: es aluminio. Plata y oro tienen celdas muy parecidas, de 0,408 o 0,409 nm, pero sus densidades los delatan enseguida.'],
comprueba:[['(sen(44.72[°]/2)/sen(38.47[°]/2))^2*3',4,''],['(sen(65.10[°]/2)/sen(38.47[°]/2))^2*3',8,''],['0.1542[nm]*sqrt(3)/(2*sen(38.47[°]/2))',0.4054,'nm']]},
ejercicios:[
{nivel:'base',p:'El camino de más entre dos capas es de 0,45 nm. Si la onda mide 0,15 nm, ¿cuántas longitudes de onda son?',calc:'0.45/0.15',r:3,u:'',pista:'Divide.',sol:r`$\frac{0,45}{0,15}=3$. Es un entero: se refuerzan.`},
{nivel:'base',p:'¿Cuántas veces es mayor la luz verde, de 500 nm, que unos rayos X de 0,1 nm?',calc:'500/0.1',r:5000,u:'',pista:'Divide las dos longitudes.',sol:r`$\frac{500}{0,1}=5000$ veces.`},
{nivel:'intermedio',p:'Unos planos separados 0,282 nm reciben rayos de 0,1542 nm. ¿En qué ángulo θ está el primer máximo?',calc:'asen(0.1542/(2*0.282))*1[rad]',r:15.87,u:'°',pista:r`$\operatorname{sen}\theta=\frac{\lambda}{2d}$.`,sol:r`$\operatorname{sen}\theta=\frac{0,1542}{0,564}=0,2734$: $\theta=15,87\ud{°}$.`},
{nivel:'intermedio',p:'Un pico en θ = 20° tiene una anchura de 0,0100 rad con λ = 0,1542 nm. ¿De qué tamaño son los granos?',calc:'0.9*0.1542[nm]/(0.01*cos(20[°]))',r:14.8,u:'nm',pista:'Ecuación de Scherrer.',sol:r`$\frac{0,9\cdot0,1542}{0,01\cdot0,9397}=14,8\ud{nm}$.`},
{nivel:'carrera',p:'¿Cuánto mide el vector recíproco (111) de una red cúbica con a = 0,405 nm, en nm⁻¹?',calc:'2*pi*sqrt(3)/0.405',r:26.9,u:'',pista:r`$|\vec G|=\frac{2\pi}{d}$.`,sol:r`$\frac{2\pi\sqrt3}{0,405}=26,9\ud{nm^{-1}}$.`},
{nivel:'carrera',p:'En la sal, F vale 4(f₁ + f₂) para índices pares y 4(f₁ − f₂) para impares. Con f₁ = 10 y f₂ = 18, ¿cuántas veces mayor es |F|² en los pares?',calc:'((10+18)/(18-10))^2',r:12.25,u:'',pista:'Cociente de cuadrados.',sol:r`$\left(\frac{28}{8}\right)^2=12,25$. Por eso las reflexiones pares son mucho más fuertes.`}],
errores:[
['Medir el ángulo de Bragg desde la perpendicular','Se mide desde el plano, al revés que en óptica. El haz se desvía el doble.'],
['Creer que la mancha es la imagen de un átomo','Es la suma de las ondas de millones de átomos.'],
['Esperar todos los picos','El motivo y la red hacen desaparecer algunos.'],
['Pensar que la red recíproca es un segundo cristal','Es una forma de describir las ondas que encajan en el primero.']],
test:[
['base','¿Por qué no se ven átomos con un microscopio de luz?',['Porque se mueven','Porque la luz es demasiado larga','Porque son transparentes'],1,'Miles de veces más larga.'],
['base','¿Qué pasa en los ángulos de Bragg?',['Los reflejos de las capas se refuerzan','El cristal se calienta','Los rayos atraviesan sin desviarse'],0,'El camino de más es un número entero de ondas.'],
['base','¿Qué se descubrió con ayuda de la fotografía 51?',['El electrón','El átomo de carbono','La hélice del ADN'],2,'Una cruz de manchas.'],
['intermedio','¿Qué pasa si λ es mayor que 2d?',['No hay reflexión de Bragg','Salen más picos','El ángulo es de 90 grados'],0,'El seno no puede pasar de uno.'],
['intermedio','Los cocientes de los senos al cuadrado van como 3, 4, 8, 11. ¿Qué red es?',['Cúbica simple','Centrada en el cuerpo','Centrada en las caras'],2,'Índices todos pares o todos impares.'],
['intermedio','Un polvo da picos muy anchos. ¿Qué indica?',['Que el haz es débil','Que los granos son muy pequeños','Que no es un cristal'],1,'Ecuación de Scherrer.'],
['carrera','¿Qué determina la posición de las manchas?',['Los electrones de cada átomo','La red','La intensidad del haz'],1,'El motivo fija la intensidad.'],
['carrera','¿Qué información se pierde al medir las intensidades?',['La fase','La separación de planos','La simetría'],0,r`Se mide $|F|^2$.`],
['carrera','¿Con qué sonda se localiza mejor el hidrógeno?',['Con rayos X','Con luz ultravioleta','Con neutrones'],2,'Ven los núcleos; los rayos X, electrones.']],
resumen:[r`Las capas de un cristal reflejan rayos X cuando $2d\operatorname{sen}\theta=m\lambda$.`,'La lista de picos identifica la red y el material.','La difracción fotografía la red recíproca.','La red fija dónde hay manchas, y el motivo, cuánto brillan.','El detector pierde la fase, y recuperarla es lo difícil.'],
fuentes:[['OpenStax · Física universitaria, 9.3 Enlaces en los sólidos cristalinos',OS+'9-3-enlaces-en-los-solidos-cristalinos'],['Wikipedia · Ley de Bragg',wiki('Ley_de_Bragg')],['Wikipedia · Cristalografía de rayos X',wiki('Cristalograf%C3%ADa_de_rayos_X')],['Wikipedia · Red recíproca',wiki('Red_rec%C3%ADproca')],TONG]
})

ampliar('F14.03',{
minutos:50,
pregunta:'¿Por qué el acero aguanta más que el hierro puro?',
clave:r`Porque tiene **más defectos**, no menos. Un metal se dobla cuando unas líneas mal colocadas, las **dislocaciones**, corren por el cristal. Los átomos de carbono del acero les estorban. La forma de unirse los átomos dice si un sólido es duro, blando o frágil; los fallos de su orden dicen casi todo lo demás.`,
objetivos:['Distinguir los tipos de enlace en los sólidos.','Calcular la energía de un cristal iónico.','Explicar cómo se deforma un metal.','Calcular cuántas vacantes hay a una temperatura.'],
requiere:['F14.01','F11.03'],
abre:['F14.04','F14.07','Q03.02'],
matematicas:[
{t:'Exponenciales con la temperatura',p:[
r`Algo que cuesta una energía $E$ ocurre con probabilidad $e^{-\frac{E}{k_BT}}$ ([[F08.05]]). A temperatura ambiente, $k_BT=0,0259\ud{eV}$. Si cuesta $1\ud{eV}$, la exponencial vale $10^{-17}$; a mil grados, unas $10^{-4}$.`]},
{nivel:'intermedio',t:'Sumas que se compensan a medias',p:[
r`En una fila de cargas alternas, una carga ve vecinas contrarias a distancia $1$, iguales a distancia $2$, y así: $2\left(1-\frac12+\frac13-\frac14+\dots\right)=2\ln2=1,386$. En tres dimensiones pasa lo mismo, con otro número.`]}],
niveles:{
base:[
{t:'Cuatro maneras de estar juntos',p:[
{tabla:{cab:['Sólido','Qué lo une','Cómo es'],filas:[['Iónico, como la sal','Cargas opuestas que se atraen','Duro y frágil; no conduce en seco'],['Covalente, como el diamante','Electrones compartidos entre vecinos','Muy duro; funde muy arriba'],['Metálico, como el cobre','Un mar de electrones común','Se dobla, brilla y conduce'],['Molecular, como el hielo','Atracciones débiles entre moléculas','Blando; funde pronto']]}},
'Dale un martillazo a un grano de sal. Una capa se desplaza un lugar y quedan enfrentadas cargas iguales: se repelen y el cristal salta en pedazos. Dale otro a un trozo de cobre. Los átomos cambian de vecino y el mar de electrones los sigue pegando. Se aplasta, pero no se rompe.']},
{t:'La alfombra arrugada',p:[
'Mover una alfombra grande tirando de ella cuesta mucho. Es más fácil hacer una **arruga** en un extremo y empujarla hasta el otro. Los metales se deforman así. Dentro tienen filas de átomos a medio colocar, las **dislocaciones**. Al empujar, la arruga avanza fila a fila y la pieza cede sin romper todos los enlaces a la vez.',
{figura:(()=>{
  // Dislocación de borde: una semifila de más en la mitad superior, con las columnas que se abren a su alrededor.
  const pz=[],cx=280
  for(let j=0;j<7;j++){const y=24+24*j,arriba=j<4,n=arriba?13:12
    for(let i=0;i<n;i++){const k=i-(n-1)/2,centro=arriba&&k===0,p=Math.exp(-Math.abs(j-3.5)/3),s=32,x=cx+k*s*(1+(arriba?-1:1)*.04*p)
      pz.push(['circulo',x,y,6.5,{color:centro?'var(--c2)':'var(--c1)',relleno:centro?'var(--c2)':'var(--c1)'}])}}
  pz.push(['texto',cx,200,'media fila de más'])
  return esquema({alto:212,titulo:'Una dislocación de borde',piezas:pz})
})(),pie:'La media fila naranja termina dentro del cristal. Ahí se desliza con poca fuerza.'},
'Por eso, si pones obstáculos a las arrugas, el metal se endurece:',
{lista:['**Átomos extraños.** El carbono en el hierro, o el estaño en el cobre: acero y bronce.','**Más arrugas.** Dobla un clip varias veces: cada vez cuesta más, porque se enredan, y al final parte.','**Granos pequeños.** Cada frontera entre granos las frena.']}]},
{t:'Defectos con color',p:[
'El rubí es un cristal transparente, óxido de aluminio, con un poco de cromo en lugar de aluminio. El zafiro es **el mismo cristal** con hierro y titanio. El diamante azul lleva boro. Muchas joyas son su defecto.']}],
intermedio:[
{t:'La energía de un cristal iónico',p:[
r`Cada ion atrae a los de signo contrario y repele a los del suyo. Sumando todo el cristal, la energía por pareja es la de una sola multiplicada por la **constante de Madelung** $\alpha$, que solo depende de la geometría: $1,748$ en la sal. Con la repulsión al acercarse demasiado, que crece como $\frac{1}{r^n}$,`,
{f:r`U=-\alpha\,\frac{e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right)`},
r`Con $r_0=0,282\ud{nm}$ y $n=8$, salen $-7,8\ud{eV}$ por pareja. La medida es $-7,9$. En química se llama energía reticular ([[Q03.02]]).`]},
{t:'Catálogo de defectos',p:[
{tabla:{cab:['Dimensión','Defecto','Efecto'],filas:[['Puntual','Vacante, átomo intersticial, impureza','Difusión, color, dopaje'],['Lineal','Dislocación','Deformación plástica'],['Superficial','Frontera de grano, falla de apilamiento','Resistencia, corrosión'],['De volumen','Poro, precipitado','Fragilidad o endurecimiento']]}},
r`Las **vacantes** no se pueden evitar. Cada una cuesta una energía $E_v$, cercana a $1\ud{eV}$, pero aumenta el desorden. El equilibrio deja una fracción`,
{f:r`\frac{n}{N}\approx e^{-\frac{E_v}{k_BT}}`},
'En el cobre a punto de fundir falta un átomo de cada varios miles. En frío, prácticamente ninguno. Gracias a ellas los átomos cambian de sitio dentro de un sólido, y se pueden fabricar aleaciones y chips.']},
{t:'El límite elástico y los granos',p:[
r`La tensión a la que un metal empieza a deformarse para siempre sigue la ley de **Hall y Petch**, $\sigma=\sigma_0+\frac{k}{\sqrt d}$, con $d$ el tamaño del grano. Partir los granos por cuatro duplica el segundo término. Deja de valer por debajo de unos $10$ o $20$ nanómetros, cuando lo que desliza son las propias fronteras.`]}],
carrera:[
{t:'Por qué un cristal perfecto sería fortísimo',p:[
r`En $1926$, Frenkel calculó la fuerza para deslizar de golpe un plano entero sobre otro. La tensión necesaria varía como un seno al pasar de un valle al siguiente, y su máximo es $\tau\approx\frac{G}{2\pi}$, con $G$ el módulo de cizalla. Para el cobre, unos $7\ud{GPa}$. Un monocristal real cede con menos de **un megapascal**, miles de veces menos.`,
r`La explicación llegó en $1934$, por Taylor, Orowan y Polanyi a la vez: las dislocaciones. Se vieron con microscopio electrónico en los años cincuenta. Los filamentos de cristal casi sin ellas, los *whiskers*, sí se acercan al valor de Frenkel.`]},
{t:'El vector de Burgers',p:[
r`Da una vuelta alrededor de la dislocación contando pasos de red, los mismos a cada lado. No cierras: lo que falta es el **vector de Burgers** $\vec b$. Si es perpendicular a la línea, es de **borde**; si es paralelo, **helicoidal**. La energía por unidad de longitud y la fuerza que empuja la línea bajo una tensión $\tau$ son`,
{f:r`\frac EL\approx\frac12Gb^2\qquad\qquad\frac FL=\tau b`},
r`Como va con $b^2$, las dislocaciones tienen el menor $\vec b$ posible y deslizan en los planos más compactos. Los metales centrados en las caras tienen doce sistemas de deslizamiento de ese tipo y son muy dúctiles. Para pasar entre dos obstáculos a distancia $\ell$, la línea tiene que arquearse, y hace falta $\tau\approx\frac{Gb}{\ell}$ (Orowan). De ahí sale el endurecimiento de las aleaciones de aviación, con precipitados finos y muy juntos.`]},
{t:'Difusión y defectos con carga',p:[
r`Un átomo salta a una vacante vecina si la hay y si supera una barrera $E_m$. El coeficiente de difusión es`,
{f:r`D=D_0\,e^{-\frac{E_v+E_m}{k_BT}}`},
r`En un cristal iónico no puede faltar un ion sin más: quedaría carga. Aparecen parejas, una vacante de cada signo (**Schottky**) o una vacante con su ion en un hueco (**Frenkel**). Entonces la fracción lleva la mitad de la energía: $n\approx N\,e^{-\frac{E_s}{2k_BT}}$, como en los pares de electrón y hueco de un semiconductor ([[F14.07]]). Una vacante de cloro que atrapa un electrón es un **centro F**. El electrón está en una caja, absorbe en el visible y tiñe la sal de amarillo ([[F13.05]]).`,
r`La vacante de diamante junto a un nitrógeno, el centro NV, conserva su espín a temperatura ambiente. Se usa como sensor de campo magnético a escala de nanómetros y como bit cuántico.`]}]},
formulas:[
{n:'Energía de un cristal iónico',f:r`U=-\alpha\frac{e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right)`,d:r`Por pareja de iones. $\alpha=1,748$ en la sal.`},
{n:'Vacantes en equilibrio',f:r`\frac nN\approx e^{-\frac{E_v}{k_BT}}`,d:r`$E_v$, energía de formar una.`},
{n:'Difusión',f:r`D=D_0e^{-\frac{E_a}{k_BT}}`,d:r`$E_a=E_v+E_m$ si hacen falta vacantes.`},
{n:'Hall y Petch',f:r`\sigma=\sigma_0+\frac{k}{\sqrt d}`,d:'Granos pequeños, metal más resistente.'},
{n:'Tensión de Orowan',f:r`\tau\approx\frac{Gb}{\ell}`,d:r`$\ell$, separación entre obstáculos.`}],
ejemplo:{t:'La sal y los huecos del cobre',p:[
r`Calcula la energía de la sal por pareja de iones, con $r_0=0,282\ud{nm}$, $\alpha=1,748$ y $n=8$. Después, la fracción de vacantes del cobre a $300\ud{K}$ y a $1300\ud{K}$, con $E_v=1,0\ud{eV}$.`,
{pasos:[
['Una pareja',r`$\frac{1,440\ud{eV\,nm}}{0,282\ud{nm}}=5,106\ud{eV}$.`],
['El cristal',r`$1,748\cdot5,106\cdot\frac78=7,81\ud{eV}$.`],
['En frío',r`$e^{-\frac{1}{0,02585}}=e^{-38,7}=1,6\cdot10^{-17}$.`],
['Cerca de fundir',r`$e^{-\frac{1}{0,1120}}=e^{-8,93}=1,33\cdot10^{-4}$.`]]}],
fin:['En un gramo de cobre, con casi diez mil trillones de átomos, en frío solo faltarían unos 150 000. A 1300 kelvin, uno de cada 7500. Si se enfría de golpe, muchas vacantes quedan atrapadas.'],
comprueba:[['1.748*1.44[eV]*1[nm]/0.282[nm]*7/8',7.81,'eV'],['exp(-1[eV]/(8.617e-5[eV/K]*300[K]))*1e17',1.585,''],['exp(-1[eV]/(8.617e-5[eV/K]*1300[K]))*1e4',1.327,'']]},
ejercicios:[
{nivel:'base',p:'Un cristal tiene una vacante por cada 5000 sitios. ¿Cuántas hay en un trozo de 2 millones de sitios?',calc:'2e6/5000',r:400,u:'',pista:'Divide.',sol:r`$\frac{2\,000\,000}{5000}=400$.`},
{nivel:'base',p:'Un acero lleva un 0,8 % de carbono en masa. ¿Cuántos gramos de carbono hay en una viga de 50 kg?',calc:'0.008*50000',r:400,u:'',pista:'Pasa los kilos a gramos.',sol:r`$0,008\cdot50\,000=400\ud{g}$.`},
{nivel:'intermedio',p:'¿Cuánto vale la energía por pareja del cloruro de potasio, sin signo, con r₀ = 0,315 nm, α = 1,748 y n = 9?',calc:'1.748*1.44[eV]*1[nm]/0.315[nm]*8/9',r:7.1,u:'eV',pista:r`$\frac{e^2}{4\pi\varepsilon_0}=1,440\ud{eV\,nm}$.`,sol:r`$1,748\cdot\frac{1,440}{0,315}\cdot\frac89=7,10\ud{eV}$.`},
{nivel:'intermedio',p:'Un metal tiene σ₀ = 70 MPa y k = 0,70 MPa·m^½. ¿Cuál es su límite elástico con granos de 25 μm?',calc:'70[MPa]+0.7/sqrt(25e-6)*1[MPa]',r:210,u:'MPa',pista:'Ley de Hall y Petch, con el tamaño en metros.',sol:r`$\frac{0,70}{0,005}=140$, y $70+140=210\ud{MPa}$.`},
{nivel:'carrera',p:'¿Qué tensión hace falta para que una dislocación pase entre precipitados separados 50 nm en aluminio (G = 26 GPa, b = 0,286 nm)?',calc:'26[GPa]*0.286[nm]/50[nm]',r:149,u:'MPa',pista:'Tensión de Orowan.',sol:r`$\frac{26\,000\cdot0,286}{50}=149\ud{MPa}$.`},
{nivel:'carrera',p:'La difusión tiene Eₐ = 2,0 eV. ¿Por cuánto se multiplica D al pasar de 1000 a 1100 K?',calc:'exp(2/8.617e-5*(1/1000-1/1100))',r:8.25,u:'',pista:r`$\exp\left[\frac{E_a}{k_B}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)\right]$.`,sol:r`$e^{23\,210\cdot9,09\cdot10^{-5}}=e^{2,110}=8,25$.`}],
errores:[
['Creer que un cristal perfecto sería más blando','Sería miles de veces más fuerte. Lo que cede son las dislocaciones.'],
['Pensar que las vacantes son fallos de fabricación','A cualquier temperatura por encima del cero absoluto hay algunas en equilibrio.'],
['Confundir duro con tenaz','El diamante raya casi todo, pero un martillazo lo parte.'],
['Sumar solo los vecinos más cercanos en un cristal iónico','La fuerza eléctrica llega lejos: hay que sumar todo el cristal.']],
test:[
['base','¿Por qué un metal se dobla y la sal se parte?',['Porque el metal pesa más','Porque la sal tiene agua','Porque al deslizar, en la sal quedan enfrentadas cargas iguales'],2,'Se repelen y el cristal salta.'],
['base','¿Qué es una dislocación?',['Una línea de átomos mal colocados','Una grieta en la superficie','Un átomo que falta'],0,'Como la arruga de una alfombra.'],
['base','¿Qué da color al rubí?',['El pulido','Átomos de cromo','El agua que contiene'],1,'El óxido de aluminio puro es transparente.'],
['intermedio','¿De qué depende la constante de Madelung?',['De la carga de los iones','De la geometría del cristal','De la temperatura'],1,'Es una suma de distancias relativas.'],
['intermedio','¿Qué les pasa a las vacantes al calentar?',['Crecen de forma exponencial','Desaparecen','No cambian'],0,r`$e^{-\frac{E_v}{k_BT}}$.`],
['intermedio','¿Cómo se endurece un metal sin cambiar su composición?',['Calentándolo mucho rato','Dejando granos grandes','Con granos más pequeños'],2,'Las fronteras frenan las dislocaciones.'],
['carrera','En una dislocación helicoidal, ¿cómo es el vector de Burgers respecto a la línea?',['Perpendicular','Paralelo','Nulo'],1,'En la de borde es perpendicular.'],
['carrera','Frenkel obtuvo una resistencia miles de veces mayor que la real. ¿Qué le faltaba?',['Las dislocaciones','La temperatura','La gravedad'],0,'Supuso que un plano entero desliza a la vez.'],
['carrera','¿Por qué aparece un 2 en el exponente de los defectos de Schottky?',['Por los dos electrones','Porque hay dos temperaturas','Porque se crean dos vacantes a la vez'],2,'Una de cada signo, para no dejar carga.']],
resumen:['El tipo de enlace decide si un sólido es duro, frágil o dúctil.',r`Un cristal iónico se sostiene con $\alpha\frac{e^2}{4\pi\varepsilon_0r_0}$ por pareja.`,'Los metales se deforman moviendo dislocaciones, y se endurecen estorbándolas.',r`Siempre hay vacantes, en proporción $e^{-\frac{E_v}{k_BT}}$.`],
fuentes:[['OpenStax · Física universitaria, 9.3 Enlaces en los sólidos cristalinos',OS+'9-3-enlaces-en-los-solidos-cristalinos'],['OpenStax · Física universitaria, 9.1 Tipos de enlaces moleculares',OS+'9-1-tipos-de-enlaces-moleculares'],['Wikipedia · Defecto cristalino',wiki('Defecto_cristalino')]]
})

ampliar('F14.04',{
minutos:50,
pregunta:'¿Cómo viajan el sonido y el calor por un sólido?',
clave:r`Los átomos de un cristal están unidos como por muelles. Si uno se mueve, tira del siguiente, y la sacudida corre en forma de onda. Las ondas largas son **sonido**; el barullo de todas a la vez es **calor**. Y como todo oscilador en el mundo cuántico, cada onda cambia de energía por escalones: los **fonones**.`,
objetivos:['Explicar la cadena de masas y muelles.','Calcular la frecuencia máxima de un cristal.','Distinguir ramas acústicas y ópticas.','Relacionar los fonones con el calor específico y la conductividad térmica.'],
requiere:['F14.01','F09.01','F13.06'],
abre:['F14.05','F14.10','Q11.05'],
matematicas:[
{t:'De masas sueltas a una onda',p:[
r`Una onda en una fila de átomos dice cuánto se aparta cada uno: el número $n$ se mueve $u_n=A\cos(kna-\omega t)$. Entre dos átomos, a distancia $a$, el retraso es siempre $ka$.`]},
{nivel:'intermedio',t:'Una identidad útil',p:[
r`$1-\cos x=2\operatorname{sen}^2\frac x2$. Convierte la resta que saldrá de los muelles en un solo seno.`]},
{nivel:'carrera',t:'Contar estados',p:[
r`En un cristal de volumen $V$, cada vector $\vec k$ permitido ocupa $\frac{(2\pi)^3}{V}$. Dentro de una esfera de radio $k$ hay $\frac{V}{(2\pi)^3}\cdot\frac43\pi k^3$.`]}],
niveles:{
base:[
{t:'Muelles por todas partes',p:[
'Imagina una fila de gente cogida por los hombros. Si empujas al primero, el empujón llega al último, aunque nadie cambie de sitio. En un sólido pasa igual: cada átomo está en su lugar, sujeto a sus vecinos, y las sacudidas viajan.',
'Cuanto más **rígidos** los muelles y más **ligeros** los átomos, más deprisa. En el diamante, con átomos de carbono ligeros y enlaces durísimos, el sonido va a unos 18 kilómetros por segundo. En el plomo, pesado y blando, a 2. En el aire, a un tercio de kilómetro.',
'Pega la oreja a una barandilla larga y pide que la golpeen lejos. Oirás dos golpes: primero el que llega por el metal y luego el del aire.']},
{t:'El calor es ruido',p:[
'Calentar un sólido es hacer vibrar sus átomos en todas las direcciones a la vez. Es un ruido tan agudo que ningún oído lo captaría: billones de vibraciones por segundo. Si tocas el extremo caliente de una cuchara, el ruido ha viajado por ella hasta tu dedo.',
'El **diamante** conduce el calor cinco veces mejor que el cobre, sin un solo electrón libre. Por eso un diamante de verdad se nota frío en los labios, y los joyeros lo comprueban con una punta caliente. En cambio, en un material desordenado como el vidrio o la porcelana las ondas tropiezan enseguida, y aísla.']},
{t:'Escalones de vibración',p:[
'Una vibración no puede tener cualquier energía: sube y baja por escalones iguales. A cada escalón se le llama **fonón**, como al de la luz se le llama fotón. Con mucho calor hay muchísimos. Cerca del cero absoluto casi no queda ninguno, porque no hay energía ni para subir el primero. Por eso cuesta tan poco calentar algo que está muy frío.',
{lista:['**Sonido:** muchos fonones de onda larga, todos a la vez.','**Calor:** fonones de todos los tamaños, revueltos.','**Dilatación:** los muelles no son perfectos. Es más fácil estirarlos que apretarlos, y al vibrar más, el sólido crece.']}]}],
intermedio:[
{t:'La cadena de átomos',p:[
r`Átomos de masa $m$ a distancia $a$, unidos por muelles de constante $K$. La fuerza sobre el número $n$ es $K(u_{n+1}-u_n)-K(u_n-u_{n-1})$. Con una onda $u_n=A\cos(kna-\omega t)$, la segunda ley da $m\omega^2=2K(1-\cos ka)$:`,
{f:r`\omega=2\sqrt{\frac Km}\,\left|\operatorname{sen}\frac{ka}{2}\right|`},
{figura:(()=>{
  // Ramas acústica y óptica de una cadena con dos masas (1 y 2), y la de la cadena de una sola masa con periodo la mitad.
  const S=(x,s)=>{const a=1+1/2;return Math.sqrt(a+s*Math.sqrt(a*a-4*Math.sin(x*Math.PI/2)**2/2))},q=s=>Array.from({length:201},(_,i)=>-1+i/100).map(x=>[x,S(x,s)])
  return grafica({x:[-1,1],y:[0,2],ejeX:'número de onda (en unidades de π/a)',ejeY:'frecuencia (relativa)',titulo:'Ramas de una cadena con dos clases de átomos',series:[{puntos:q(-1),nombre:'acústica'},{puntos:q(1),nombre:'óptica'}]})
})(),pie:'Con dos átomos distintos por celda aparecen dos ramas y una zona prohibida entre ellas.'},
r`Para ondas largas, $\omega\approx a\sqrt{\frac Km}\,k$: una velocidad fija, la del **sonido**. Para ondas cortas la curva se dobla. En $k=\frac\pi a$ los vecinos se mueven al revés, y la onda no avanza. Es la frecuencia más alta que admite el cristal. Ondas de menos de $2a$ no tienen sentido: entre átomo y átomo no hay nada que ondule.`]},
{t:'Acústicas y ópticas',p:[
r`Si en la celda hay dos átomos, aparece una segunda rama. En la **acústica** los dos se mueven juntos. En la **óptica**, uno contra otro, y la frecuencia no baja a cero. Si los átomos tienen carga, como en la sal, ese vaivén es una antena: absorbe luz infrarroja, y de ahí el nombre. Con $p$ átomos por celda, en tres dimensiones, hay $3$ ramas acústicas y $3p-3$ ópticas.`]},
{t:'El calor específico',p:[
r`Cada modo es un oscilador con $\bar n=\frac{1}{e^{\hbar\omega/k_BT}-1}$ fonones de media ([[F08.09]]). Con calor de sobra, cada átomo aporta $3k_B$: la ley de Dulong y Petit, $24,9\ud{J/(mol\,K)}$. En frío solo se excitan las ondas largas, y la capacidad cae como $T^3$. El límite lo marca la **temperatura de Debye** ([[F08.06]]):`,
{tabla:{cab:['Sólido','Temperatura de Debye'],filas:[['Plomo','105 K'],['Cobre','343 K'],['Silicio','645 K'],['Diamante','2230 K']]}},
'Un anillo de oro a temperatura ambiente se comporta como dice la física clásica. Un diamante, no: todavía está «frío».']}],
carrera:[
{t:'El modelo de Debye',p:[
r`Debye supuso $\omega=vk$ para las tres ramas y cortó en el $k_D$ que da justo $3N$ modos:`,
{f:r`k_D=\left(6\pi^2\frac NV\right)^{1/3}\qquad\qquad\Theta_D=\frac{\hbar vk_D}{k_B}`},
{f:r`C_V=9Nk_B\left(\frac{T}{\Theta_D}\right)^3\int_0^{\Theta_D/T}\frac{x^4e^x}{(e^x-1)^2}\,\dd x\;\xrightarrow{T\ll\Theta_D}\;\frac{12\pi^4}{5}Nk_B\left(\frac{T}{\Theta_D}\right)^3`},
r`La velocidad del sonido, medida con un martillo y un cronómetro, predice el calor específico cerca del cero absoluto. Es la misma cuenta que la de los fotones, con tres polarizaciones en vez de dos y un tope.`]},
{t:'Momento cristalino y choques',p:[
r`Un fonón se comporta como si llevara un momento $\hbar\vec k$, pero es un **momento cristalino**: solo está definido salvo un vector recíproco, y se conserva así:`,
{f:r`\vec k_1+\vec k_2=\vec k_3+\vec G`},
r`Con esa regla y la de la energía se mide $\omega(\vec k)$ lanzando **neutrones** lentos, que ganan o ceden un fonón. Bertram Brockhouse lo hizo en los años cincuenta y recibió el Nobel en $1994$. Con luz se ven solo los de $k\approx0$: dispersión **Raman** (ópticos) y **Brillouin** (acústicos).`]},
{t:'La conductividad térmica',p:[
r`Los fonones forman un gas, y como en la teoría cinética ([[F08.01]]),`,
{f:r`\kappa=\frac13C\,v\,\ell`},
r`con $C$ por unidad de volumen y $\ell$ el recorrido libre. Si los muelles fueran perfectos, los fonones no chocarían nunca y $\kappa$ sería infinita. Lo impide la anarmonicidad. Pero un choque con $\vec G=0$ conserva el momento total y no frena el flujo. Los que frenan son los de $\vec G\ne0$, llamados **umklapp** por Peierls. Necesitan fonones de $k$ grande, y al enfriar desaparecen como $e^{-\frac{\Theta_D}{bT}}$, con $b$ cercano a $2$.`,
r`Por eso $\kappa$ sube al enfriar, llega a un máximo y cae con el $T^3$ de $C$, cuando $\ell$ ya es el tamaño de la muestra. También molestan los **isótopos**. Un diamante de carbono $12$ casi puro conduce un $50\ud{\%}$ mejor que uno natural, con su $1\ud{\%}$ de carbono $13$. Para un termoeléctrico se busca lo contrario: un cristal con átomos pesados que bailen sueltos y dispersen fonones sin estorbar a los electrones.`]}]},
formulas:[
{n:'Cadena de átomos iguales',f:r`\omega=2\sqrt{\frac Km}\left|\operatorname{sen}\frac{ka}{2}\right|`,d:'Relación de dispersión.'},
{n:'Velocidad del sonido',f:r`v=a\sqrt{\frac Km}`,d:r`Para ondas largas, $ka\ll1$.`},
{n:'Número de fonones',f:r`\bar n=\frac{1}{e^{\hbar\omega/k_BT}-1}`,d:'Distribución de Bose-Einstein sin potencial químico.'},
{n:'Temperatura de Debye',f:r`\Theta_D=\frac{\hbar v}{k_B}\left(6\pi^2\frac NV\right)^{1/3}`,d:r`$v$, media de las tres ramas acústicas.`},
{n:'Calor específico en frío',f:r`C_V=\frac{12\pi^4}{5}Nk_B\left(\frac{T}{\Theta_D}\right)^3`,d:r`Para $T\ll\Theta_D$.`},
{n:'Conductividad térmica',f:r`\kappa=\frac13Cv\ell`,d:r`$\ell$, recorrido libre de los fonones.`}],
ejemplo:{t:'Los muelles del cobre',p:[
r`En el cobre, el sonido va a $4700\ud{m/s}$ y los átomos, de $63,55\ud{u}$, distan $0,255\ud{nm}$. Trátalo como una cadena. ¿Qué constante tienen los muelles? ¿Cuál es la frecuencia más alta? ¿Y su fonón?`,
{pasos:[
['Masa',r`$63,55\cdot1,661\cdot10^{-27}=1,055\cdot10^{-25}\ud{kg}$.`],
['Raíz',r`$\sqrt{\frac Km}=\frac va=\frac{4700}{0,255\cdot10^{-9}}=1,843\cdot10^{13}\ud{s^{-1}}$.`],
['Muelle',r`$K=1,055\cdot10^{-25}\cdot(1,843\cdot10^{13})^2=35,8\ud{N/m}$.`],
['Frecuencia',r`$\omega_{máx}=3,686\cdot10^{13}\ud{rad/s}$, y $f=5,87\ud{THz}$.`.replace('máx','\\text{máx}')],
['Fonón',r`$hf=24,3\ud{meV}$, que equivale a $\frac{24,3}{0,08617}=282\ud{K}$.`]]}],
fin:['Los muelles entre átomos son tan blandos como los de un bolígrafo; lo que va deprisa es la masa, que es ridícula. Con neutrones se miden en el cobre frecuencias de hasta 7 THz: la cadena no va desencaminada.'],
comprueba:[['63.55[u]*(4700[m/s]/0.255[nm])^2',35.85,'N/m'],['2*4700[m/s]/0.255[nm]/(2*pi)',5.867,'THz'],['6.62607e-34[J*s]*5.867[THz]',24.26,'meV']]},
ejercicios:[
{nivel:'base',p:'Golpean una vía de tren a 1700 m. El sonido va a 5000 m/s por el acero. ¿Cuánto tarda en llegar?',calc:'1700[m]/5000[m/s]',r:0.34,u:'s',pista:'Distancia entre velocidad.',sol:r`$\frac{1700}{5000}=0,34\ud{s}$. Por el aire, unos cinco segundos.`},
{nivel:'base',p:'Una vibración tiene escalones de 25 meV. ¿Cuánta energía suman 8 fonones, en meV?',calc:'8*25',r:200,u:'',pista:'Escalones iguales.',sol:r`$8\cdot25=200\ud{meV}$.`},
{nivel:'intermedio',p:'Un cristal tiene 5 átomos por celda. ¿Cuántas ramas ópticas hay en tres dimensiones?',calc:'3*5-3',r:12,u:'',pista:r`$3p-3$.`,sol:r`$3\cdot5-3=12$.`},
{nivel:'intermedio',p:'¿Cuántos fonones hay de media en un modo de 20 meV a 300 K?',calc:'1/(exp(20[meV]/(8.617e-5[eV/K]*300[K]))-1)',r:0.856,u:'',pista:r`$k_BT=25,85\ud{meV}$.`,sol:r`$\frac{1}{e^{0,7736}-1}=\frac{1}{1,1677}=0,856$.`},
{nivel:'carrera',p:'¿Cuál es la capacidad calorífica por fonones del cobre a 10 K, con una temperatura de Debye de 343 K?',calc:'12*pi^4/5*8.314[J/mol/K]*(10/343)^3',r:0.0482,u:'J/mol/K',pista:r`Ley $T^3$ de Debye.`,sol:r`$1944\cdot\left(\frac{10}{343}\right)^3=0,0482\ud{J/(mol\,K)}$.`},
{nivel:'carrera',p:'En el diamante, κ = 2200 W/(m·K), C = 1,8·10⁶ J/(m³·K) y v = 12 000 m/s. ¿Cuál es el recorrido libre de los fonones?',calc:'3*2200[W/m/K]/(1.8e6[J/m^3/K]*12000[m/s])',r:306,u:'nm',pista:r`$\ell=\frac{3\kappa}{Cv}$.`,sol:r`$\frac{6600}{2,16\cdot10^{10}}=3,06\cdot10^{-7}\ud{m}=306\ud{nm}$: casi dos mil enlaces sin chocar.`}],
errores:[
['Pensar que los átomos viajan con el calor','Solo oscilan. Lo que viaja es la vibración.'],
['Creer que solo los metales conducen bien el calor','El diamante, sin electrones libres, gana a todos.'],
['Tratar un fonón como una partícula que existe fuera del cristal','Es un movimiento de todos los átomos. Sin cristal no hay fonón.'],
['Suponer que todos los choques entre fonones frenan el calor','Los que conservan el momento total no lo frenan. Hacen falta los umklapp.']],
test:[
['base','¿Por qué va más rápido el sonido en el diamante que en el plomo?',['Porque es transparente','Porque sus átomos son ligeros y están muy unidos','Porque tiene más átomos'],1,'Muelles rígidos y masas pequeñas.'],
['base','¿Qué es un fonón?',['Un escalón de energía de una vibración','Un electrón que suena','Un átomo suelto'],0,'Como el fotón lo es de la luz.'],
['base','¿Por qué aísla bien la porcelana?',['Porque es blanca','Porque no tiene átomos pesados','Porque las vibraciones tropiezan enseguida'],2,'Su interior está desordenado.'],
['intermedio','¿Qué ocurre con una onda de $k=\\frac\\pi a$?',['Viaja a la velocidad del sonido','Los átomos vecinos se mueven al revés','Tiene frecuencia cero'],1,'La onda no avanza.'],
['intermedio','¿Por qué se llaman ópticas las ramas altas?',['Porque pueden absorber luz infrarroja','Porque se ven a simple vista','Porque van a la velocidad de la luz'],0,'Dos cargas contrarias vibrando son una antena.'],
['intermedio','¿Cómo cae el calor específico de un aislante muy frío?',['Como $T$','No cae','Como $T^3$'],2,'Solo quedan ondas largas.'],
['carrera','¿Con qué se mide la relación de dispersión completa?',['Con neutrones','Con ultrasonidos','Con luz visible'],0,'Tienen el momento y la energía adecuados.'],
['carrera','¿Qué distingue un choque umklapp?',['No conserva la energía','Interviene un electrón','Entra un vector de la red recíproca'],2,r`$\vec G\ne0$.`],
['carrera','A muy baja temperatura, ¿qué limita el recorrido de los fonones en un cristal puro?',['Los isótopos','El tamaño de la muestra','Los electrones'],1,'Ya no hay umklapp.']],
resumen:['Un cristal vibra como masas unidas por muelles.','Ondas largas: sonido. Todas a la vez: calor.','Dos átomos por celda dan ramas acústicas y ópticas.',r`El calor específico cae como $T^3$ por debajo de la temperatura de Debye.`,r`El calor lo llevan los fonones: $\kappa=\frac13Cv\ell$.`],
fuentes:[['Wikipedia · Fonón',wiki('Fon%C3%B3n')],['Wikipedia · Modelo de Debye',wiki('Modelo_de_Debye')],TONG]
})

ampliar('F14.05',{
minutos:50,
pregunta:'¿Por qué los metales conducen la electricidad y están fríos al tacto?',
clave:r`En un metal, cada átomo suelta uno o dos electrones, que se mueven por toda la pieza como un gas. Llevan corriente y llevan calor. Pero no son un gas corriente: por el principio de exclusión llenan los estados uno a uno, hasta la **energía de Fermi**. Los de arriba van a más de mil kilómetros por segundo, aunque el metal esté en el congelador.`,
objetivos:['Calcular la conductividad con el modelo de Drude.','Calcular la energía de Fermi de un metal.','Explicar por qué los electrones casi no cuentan en el calor específico.','Relacionar la conductividad eléctrica y la térmica.'],
requiere:['F14.04','F11.05','F13.10'],
abre:['F14.06','F14.09','F14.10','Q03.09'],
matematicas:[
{t:'Velocidad media con frenazos',p:[
r`Algo que acelera con $a$ y se para en seco cada $\tau$ segundos no gana velocidad sin fin. De media, va a $v=a\tau$.`]},
{nivel:'intermedio',t:'Llenar una esfera',p:[
r`Cada estado es un punto en el espacio de los $\vec k$. Al llenar por orden de energía, los ocupados forman una **esfera**. El número de puntos dentro es su volumen por la densidad de puntos, y caben dos electrones en cada uno.`]}],
niveles:{
base:[
{t:'Un mar de electrones',p:[
'En el cobre, cada átomo presta un electrón a la comunidad. En un centímetro cúbico hay 85 000 trillones. Van de un lado a otro, chocando con las vibraciones y con los defectos. Sin pila, tantos van hacia un lado como hacia el otro.',
'Al conectar la pila, todo ese enjambre se desplaza un poco. Muy poco: en el cable de una lámpara, menos de un milímetro por segundo. La luz se enciende al instante porque todos empiezan a moverse a la vez, como el agua de una manguera que ya estaba llena.']},
{t:'El frío que no es frío',p:[
'El tirador metálico de una puerta y su madera están a la misma temperatura. El metal parece más frío porque sus electrones se llevan el calor de tu mano muy deprisa. Lo que buen conductor eléctrico es, buen conductor térmico es: el trabajo lo hacen los mismos.',
{tabla:{cab:['Material','Conductividad eléctrica (millones de S/m)','Conductividad térmica (W/(m K))'],filas:[['Plata','63','429'],['Cobre','60','401'],['Aluminio','38','237'],['Hierro','10','80'],['Vidrio','casi cero','1']]}}]},
{t:'El aparcamiento lleno',p:[
'Un gas corriente se para al enfriarse. Los electrones no pueden. Dos electrones no caben en el mismo estado, así que se van apilando, como coches en un aparcamiento de muchas plantas. Las de abajo se llenan y los últimos tienen que irse arriba del todo. Esa última planta es la **energía de Fermi**.',
'Solo los de las plantas altas tienen sitios libres cerca a los que moverse. Los de abajo están atascados. Por eso, al calentar un metal, casi ningún electrón se entera. Durante treinta años nadie entendió por qué; lo explicó la cuántica.']},
{t:'El espejo',p:[
'El brillo de los metales también es cosa suya. Cuando llega la luz, los electrones se mueven con ella y la devuelven. Un espejo es un vidrio con una capa finísima de aluminio o plata detrás. Si la luz vibra demasiado deprisa, como los rayos X, los electrones no pueden seguirla y pasa de largo.']}],
intermedio:[
{t:'El modelo de Drude',p:[
r`Paul Drude lo planteó en $1900$, tres años después de descubrirse el electrón. Con $n$ electrones por unidad de volumen y un tiempo medio entre choques $\tau$, el campo $E$ les da una velocidad media $v=\frac{eE\tau}{m}$, y`,
{f:r`J=nev=\sigma E\qquad\qquad\sigma=\frac{ne^2\tau}{m}`},
r`Es la ley de Ohm ([[F11.05]]). La resistencia de un metal **aumenta** con la temperatura, porque hay más fonones con los que chocar. En frío queda la parte de las impurezas: los choques de cada clase se suman (regla de Matthiessen), $\rho=\rho_0+\rho(T)$.`]},
{t:'La energía de Fermi',p:[
r`Drude supuso velocidades de gas clásico. Sommerfeld, en $1927$, metió a los electrones en una caja y los hizo cumplir el principio de exclusión. Resultado:`,
{f:r`k_F=(3\pi^2n)^{1/3}\qquad\qquad E_F=\frac{\hbar^2k_F^2}{2m}`},
{tabla:{cab:['Metal','Electrones por átomo',r`$n$ ($10^{28}\ud{m^{-3}}$)`,r`$E_F$ (eV)`],filas:[['Sodio','1','2,65','3,24'],['Cobre','1','8,47','7,03'],['Plata','1','5,86','5,49'],['Aluminio','3','18,1','11,7']]}},
r`La **temperatura de Fermi**, $T_F=\frac{E_F}{k_B}$, es de decenas de miles de kelvin. Comparado con eso, un metal a punto de fundir está helado.`]},
{t:'El calor específico que faltaba',p:[
r`Un gas clásico de electrones añadiría $\frac32R$ por mol, un $50\ud{\%}$ más que los fonones. No se ve. Solo se excita la fracción $\sim\frac{T}{T_F}$ cercana al borde:`,
{f:r`C_e=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}=\gamma T`},
r`A temperatura ambiente es menos del $1\ud{\%}$. Por debajo de unos pocos kelvin gana a los fonones, que caen como $T^3$. Al dibujar $\frac CT$ frente a $T^2$ sale una recta. La ordenada da los electrones y la pendiente, los fonones.`]}],
carrera:[
{t:'Por qué acertaba Drude',p:[
r`La **ley de Wiedemann y Franz** ($1853$) dice que $\frac{\kappa}{\sigma T}$ es igual en casi todos los metales. Con $\kappa=\frac13C_ev_F^2\tau$ y la $\sigma$ de Drude,`,
{f:r`L=\frac{\kappa}{\sigma T}=\frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2=2,44\cdot10^{-8}\ud{W\,\Omega/K^2}`},
r`El tiempo $\tau$ se cancela. Drude obtuvo un número parecido por suerte. Usó un calor específico cien veces mayor de lo real y un cuadrado de velocidad cien veces menor. Falla a temperaturas intermedias, donde un choque con un fonón cambia la energía del electrón sin desviarlo mucho: estropea el calor, no la corriente.`,
r`En la imagen correcta, un campo desplaza la **esfera de Fermi** entera una cantidad minúscula, $\delta k=\frac{eE\tau}{\hbar}$. Los electrones de un lado quedan sin pareja en el otro, y son esos, con velocidad $v_F$, los que llevan la corriente. El recorrido libre es $\ell=v_F\tau$: unos $40$ nanómetros en el cobre, más de cien átomos. ¿Por qué no chocan con cada uno? Porque en un cristal perfecto la onda del electrón no se dispersa ([[F14.06]]).`]},
{t:'Efecto Hall: una sorpresa',p:[
r`Con un campo magnético perpendicular a la corriente aparece un voltaje lateral. El coeficiente es $R_H=\frac{E_y}{J_xB}=-\frac{1}{ne}$: no depende de $\tau$ y cuenta los portadores. Funciona en los alcalinos. En el berilio, el cinc o el aluminio a campo alto sale **positivo**, como si las cargas lo fueran. El gas de electrones no puede explicarlo. Las bandas, sí.`]},
{t:'Respuesta a la luz',p:[
r`Con un campo que oscila a $\omega\gg\frac1\tau$, los electrones libres dan una permitividad`,
{f:r`\varepsilon(\omega)=1-\frac{\omega_p^2}{\omega^2}\qquad\qquad\omega_p=\sqrt{\frac{ne^2}{\varepsilon_0m}}`},
r`Por debajo de la **frecuencia de plasma**, $\varepsilon<0$: la onda no entra y se refleja. Por encima, el metal es transparente. Los alcalinos lo son en el ultravioleta. Con la ionosfera pasa lo mismo: refleja la onda media y deja pasar la FM. El color del oro y el cobre no sale de aquí, sino de electrones $d$ que absorben el azul.`,
r`Las oscilaciones del plasma también van por escalones, los **plasmones**, de unos $15\ud{eV}$ en el aluminio. En nanopartículas dan el rojo del vidrio medieval con oro y las líneas de muchas pruebas de embarazo.`]}]},
formulas:[
{n:'Conductividad de Drude',f:r`\sigma=\frac{ne^2\tau}{m}`,d:r`$\tau$, tiempo medio entre choques.`},
{n:'Energía de Fermi',f:r`E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}`,d:'Gas de electrones libres a cero kelvin.'},
{n:'Calor específico electrónico',f:r`C_e=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}`,d:r`Para $T\ll T_F$.`},
{n:'Wiedemann-Franz',f:r`\frac{\kappa}{\sigma T}=\frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2`,d:r`$2,44\cdot10^{-8}\ud{W\,\Omega/K^2}$.`},
{n:'Coeficiente de Hall',f:r`R_H=-\frac{1}{ne}`,d:'Electrones libres.'},
{n:'Frecuencia de plasma',f:r`\omega_p=\sqrt{\frac{ne^2}{\varepsilon_0m}}`,d:'Por debajo, el metal refleja.'}],
ejemplo:{t:'Los electrones del cobre',p:[
r`El cobre tiene $n=8,47\cdot10^{28}\ud{m^{-3}}$ y $\sigma=5,96\cdot10^7\ud{S/m}$. Calcula la energía de Fermi, la velocidad de los electrones más rápidos, el tiempo entre choques y el recorrido libre.`,
{pasos:[
['Radio de Fermi',r`$k_F=(3\pi^2\cdot8,47\cdot10^{28})^{1/3}=1,359\cdot10^{10}\ud{m^{-1}}$.`],
['Energía',r`$\frac{(1,0546\cdot10^{-34}\cdot1,359\cdot10^{10})^2}{2\cdot9,109\cdot10^{-31}}=1,127\cdot10^{-18}\ud{J}=7,03\ud{eV}$.`],
['Velocidad',r`$v_F=\frac{\hbar k_F}{m}=1,57\cdot10^6\ud{m/s}$.`],
['Tiempo',r`$\tau=\frac{\sigma m}{ne^2}=2,50\cdot10^{-14}\ud{s}$.`],
['Recorrido',r`$\ell=v_F\tau=39\ud{nm}$.`]]}],
fin:['Un electrón del cobre recorre más de cien átomos entre choque y choque. Los cables de los chips actuales ya son más estrechos que eso, y por eso su resistencia se dispara: chocan con las paredes.'],
comprueba:[['(1.05457e-34[J*s])^2*exp(2/3*ln(3*pi^2*8.47e28))*1[1/m^2]/(2*9.1094e-31[kg])',7.03,'eV'],['1.05457e-34[J*s]*exp(ln(3*pi^2*8.47e28)/3)*1[1/m]/(9.1094e-31[kg])/1e6',1.573,'m/s'],['5.96e7*9.1094e-31/(8.47e28*(1.60218e-19)^2)*1e14',2.497,'']]},
ejercicios:[
{nivel:'base',p:'La conductividad térmica de la plata es 429 W/(m·K) y la del vidrio, 1. ¿Cuántas veces más calor pasa por la plata en igualdad de condiciones?',calc:'429/1',r:429,u:'',pista:'El calor que pasa es proporcional a la conductividad.',sol:r`$\frac{429}{1}=429$ veces.`},
{nivel:'base',p:'Los electrones de un cable avanzan a 0,2 mm/s. ¿Cuántos minutos tardan en recorrer 60 cm?',calc:'60[cm]/0.2[mm/s]',r:50,u:'min',pista:'Pasa los centímetros a milímetros.',sol:r`$\frac{600}{0,2}=3000\ud{s}=50\ud{min}$.`},
{nivel:'intermedio',p:'¿Cuál es la temperatura de Fermi del sodio, con 3,24 eV, en miles de kelvin?',calc:'3.24[eV]/(8.617e-5[eV/K])/1000',r:37.6,u:'K',pista:r`$T_F=\frac{E_F}{k_B}$.`,sol:r`$\frac{3,24}{8,617\cdot10^{-5}}=37\,600\ud{K}$: $37,6$ miles.`},
{nivel:'intermedio',p:'¿Cuánto aportan los electrones al calor específico del cobre a 300 K, con T_F = 81 600 K?',calc:'pi^2/2*8.314[J/mol/K]*300/81600',r:0.151,u:'J/mol/K',pista:r`$\frac{\pi^2}{2}R\frac{T}{T_F}$.`,sol:r`$4,935\cdot8,314\cdot0,003676=0,151\ud{J/(mol\,K)}$, frente a los $24,5$ de la red.`},
{nivel:'carrera',p:'Con σ = 5,96·10⁷ S/m, ¿qué conductividad térmica predice la ley de Wiedemann y Franz para el cobre a 300 K?',calc:'2.44e-8[W*Ω/K^2]*5.96e7[1/Ω/m]*300[K]',r:436,u:'W/m/K',pista:r`$\kappa=L\sigma T$.`,sol:r`$2,44\cdot10^{-8}\cdot5,96\cdot10^7\cdot300=436\ud{W/(m\,K)}$. La medida es $401$.`},
{nivel:'carrera',p:'¿Qué energía tiene el plasmón del aluminio, con n = 1,81·10²⁹ m⁻³?',calc:'1.05457e-34[J*s]*sqrt(1.81e29[1/m^3]*(1.60218e-19[C])^2/(8.8542e-12[F/m]*9.1094e-31[kg]))',r:15.8,u:'eV',pista:r`$\hbar\omega_p$.`,sol:r`$\omega_p=2,40\cdot10^{16}\ud{rad/s}$, y $\hbar\omega_p=15,8\ud{eV}$. Se miden $15$.`}],
errores:[
['Creer que los electrones del cable van a la velocidad de la luz','El conjunto avanza a menos de un milímetro por segundo. Lo que va deprisa es la señal.'],
['Pensar que el metal está más frío que la madera','Están igual. El metal se lleva antes el calor de tu mano.'],
['Imaginar quietos los electrones en el cero absoluto','Los más altos siguen a más de mil kilómetros por segundo.'],
['Atribuir la resistencia a choques con cada átomo','Un cristal perfecto no los frena. Lo hacen las vibraciones y los defectos.']],
test:[
['base','¿Por qué conduce bien el calor el cobre?',['Por sus electrones libres','Porque está frío','Porque es pesado'],0,'Son los mismos que llevan la corriente.'],
['base','¿Por qué no se paran los electrones de un metal muy frío?',['Porque chocan','Porque los estados de abajo ya están llenos','Porque el metal siempre tiene corriente'],1,'Principio de exclusión.'],
['base','¿A qué se debe el brillo de los metales?',['A una capa de óxido','A que son lisos por dentro','A los electrones que devuelven la luz'],2,'Siguen el vaivén de la onda.'],
['intermedio','¿Qué le pasa a la resistencia de un metal al calentarlo?',['Aumenta','Baja','No cambia'],0,'Hay más vibraciones con las que chocar.'],
['intermedio','¿Qué fracción de electrones se excita a la temperatura T?',['Todos','La mitad','Del orden de $T/T_F$'],2,'Los cercanos al borde.'],
['intermedio','Si se duplica la densidad de electrones, ¿por cuánto se multiplica la energía de Fermi?',['Por 2','Por 1,59','Por 4'],1,r`$2^{2/3}$.`],
['carrera','¿Qué se cancela en el cociente de Wiedemann y Franz?',['La temperatura','El tiempo entre choques','La carga'],1,'El mismo tiempo sirve para las dos conductividades.'],
['carrera','Un coeficiente de Hall positivo en un metal indica que…',['el modelo de electrones libres no basta','hay protones móviles','la medida está mal'],0,'Hace falta la teoría de bandas.'],
['carrera','¿Qué hace un metal con luz por encima de su frecuencia de plasma?',['La refleja toda','La convierte en corriente','La deja pasar'],2,'Los electrones no pueden seguirla.']],
resumen:['Los electrones libres de un metal llevan la corriente y el calor.',r`Drude: $\sigma=\frac{ne^2\tau}{m}$.`,r`Por exclusión se apilan hasta la energía de Fermi, de varios eV.`,r`Solo los cercanos al borde se excitan: $C_e\propto T$.`,r`$\frac{\kappa}{\sigma T}$ es casi igual en todos los metales.`],
fuentes:[['OpenStax · Física universitaria, 9.4 Modelo de electrones libres de los metales',OS+'9-4-modelo-de-electrones-libres-de-los-metales'],['Wikipedia · Modelo de Drude',wiki('Modelo_de_Drude')],['Wikipedia · Gas de Fermi',wiki('Gas_de_Fermi')],TONG]
})

ampliar('F14.06',{
minutos:55,
pregunta:'¿Por qué el cobre conduce y el diamante no, si los dos están llenos de electrones?',
clave:r`Un átomo suelto tiene niveles de energía. Al juntar muchos, cada nivel se abre en una **banda** de niveles pegados, y entre banda y banda puede quedar una zona prohibida. Si la última banda está a medio llenar, los electrones tienen sitio para moverse: es un metal. Si está llena y el hueco es ancho, están atascados: es un aislante. Si es estrecho, un semiconductor.`,
objetivos:['Explicar cómo nacen las bandas.','Clasificar un material por sus bandas.','Calcular la masa efectiva de un electrón en un cristal.','Usar el teorema de Bloch.'],
requiere:['F14.02','F14.05','F13.05'],
abre:['F14.07','F14.09','Q03.09'],
matematicas:[
{t:'Dos péndulos atados',p:[
r`Dos péndulos iguales unidos por una goma ya no tienen una frecuencia, sino dos, una algo más baja y otra algo más alta. Con tres salen tres, y con $N$, $N$. Los niveles de los átomos hacen lo mismo al acercarse.`]},
{nivel:'intermedio',t:'Curvatura',p:[
r`Cerca de un mínimo, toda curva suave parece una parábola: $E(k)\approx E_0+\frac12E''k^2$. La segunda derivada $E''$ mide lo **cerrada** que es. Es grande en un valle estrecho y negativa en una cima.`]}],
niveles:{
base:[
{t:'De escalera a autopista',p:[
'Un átomo solo tiene niveles de energía separados, como peldaños. Pon otro igual al lado: cada peldaño se parte en dos. Con tres átomos, en tres. En un trozo de metal hay billones de billones, y los peldaños quedan tan juntos que forman una franja continua, una **banda**.',
'Entre una banda y la siguiente puede quedar una zona donde no hay ningún nivel. Es la **banda prohibida**, y su anchura decide casi todo.',
{figura:(()=>{
  // Esquema de bandas de un metal, un semiconductor y un aislante: naranja, lo ocupado.
  const pz=[],caja=(x,y,w,h,lleno)=>pz.push(['trazo',`M${x} ${y}h${w}v${h}h${-w}z`,lleno?{color:'var(--c2)',relleno:'var(--c2)'}:{color:'var(--gris)'}])
  caja(50,20,110,90,false);caja(50,110,110,60,true);caja(225,20,110,62,false);caja(225,108,110,62,true);caja(400,12,110,28,false);caja(400,130,110,40,true)
  pz.push(['flecha',280,106,280,84,'',{color:'var(--tinta)'}],['flecha',455,128,455,42,'',{color:'var(--tinta)'}],['texto',292,100,'1 eV',{ancla:'start'}],['texto',467,90,'más de 4 eV',{ancla:'start'}],['texto',105,195,'metal'],['texto',280,195,'semiconductor'],['texto',455,195,'aislante'])
  return esquema({alto:208,titulo:'Bandas de un metal, un semiconductor y un aislante',piezas:pz})
})(),pie:'En naranja, los estados ocupados. En blanco, los libres.'}]},
{t:'El cine lleno',p:[
'Piensa en un cine. Si todas las butacas de la sala están ocupadas, nadie puede cambiar de sitio, por mucho que quiera. Una banda **llena** no conduce. Si la mitad está vacía, la gente se mueve con libertad: es un **metal**.',
'En un **aislante** la sala está llena y la de arriba, vacía, pero la escalera es altísima: nadie sube. En un **semiconductor** la escalera es corta, y con el calor de la habitación siempre suben unos pocos. Dejan butacas libres abajo, y entonces se mueven los de las dos salas.']},
{t:'Por qué se ve a través del vidrio',p:[
'Para absorber luz, un electrón tiene que subir a un sitio libre. La luz visible lleva entre 1,6 y 3,1 electronvoltios. El hueco del diamante es de 5,5 y el del vidrio, mayor: la luz no basta y pasa. En el silicio, de 1,1, toda la luz visible sirve, y por eso es opaco y gris. El azufre se queda con el azul y el violeta, y lo que devuelve es amarillo.']}],
intermedio:[
{t:'Dos caminos hacia la misma idea',p:[
r`**Desde los átomos.** Un electrón puede saltar al átomo vecino por túnel, con una energía de salto $t$. En una fila de átomos a distancia $a$, el resultado es`,
{f:r`E(k)=E_0-2t\cos ka`},
r`una banda de anchura $4t$. Cuanto más cerca están los átomos, mayor $t$ y más ancha la banda. Los electrones internos casi no saltan, y sus bandas son líneas.`,
r`**Desde el electrón libre.** Parte de $E=\frac{\hbar^2k^2}{2m}$ y añade el cristal. Cuando la onda cumple la ley de Bragg, $k=\frac\pi a$, se refleja y se forma una onda estacionaria. Hay dos posibles: una con los máximos sobre los átomos, donde la energía es baja, y otra con los máximos en medio. Entre las dos no hay nada: es el **hueco**.`]},
{t:'Contar electrones',p:[
r`Una banda tiene tantos estados como celdas el cristal, y en cada uno caben **dos** electrones. De ahí una regla: con un número **impar** de electrones por celda, la última banda queda a medias y el material es metal. Con número par **puede** ser aislante, salvo que las bandas se solapen. El calcio tiene dos electrones y es metal porque se solapan.`,
{tabla:{cab:['Material','Hueco (eV)','Tipo'],filas:[['Cobre','—','Metal'],['Germanio','0,66','Semiconductor'],['Silicio','1,12','Semiconductor'],['Arseniuro de galio','1,42','Semiconductor'],['Nitruro de galio','3,4','Semiconductor de hueco ancho'],['Diamante','5,5','Aislante']]}}]},
{t:'Velocidad y masa en un cristal',p:[
r`El electrón se mueve con la velocidad de grupo de su onda ([[F09.08]]), y responde a una fuerza como si tuviera otra masa:`,
{f:r`v=\frac1\hbar\frac{\dd E}{\dd k}\qquad\qquad m^*=\frac{\hbar^2}{\dd^2E/\dd k^2}`},
r`Toda la influencia del cristal va metida en $m^*$, la **masa efectiva**. En el arseniuro de galio es $0,067\,m$: electrones ligerísimos, buenos para alta frecuencia. En el techo de una banda la curvatura es negativa. Un electrón que falta ahí se comporta como una carga **positiva** de masa positiva, un **hueco**. Así se entiende el efecto Hall con el signo cambiado.`]}],
carrera:[
{t:'El teorema de Bloch',p:[
r`En un potencial periódico, $V(\vec r+\vec R)=V(\vec r)$, los estados se pueden elegir de la forma`,
{f:r`\psi_{n\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u_{n\vec k}(\vec r)\qquad u_{n\vec k}(\vec r+\vec R)=u_{n\vec k}(\vec r)`},
r`Es una onda plana modulada por algo que se repite en cada celda. Se demuestra con las traslaciones: conmutan con el hamiltoniano, y sus valores propios son fases $e^{i\vec k\cdot\vec R}$. Dos consecuencias. El electrón está extendido por todo el cristal y, si es perfecto, **no se dispersa**. Y $\vec k$ solo está definido salvo un vector recíproco, así que basta la primera zona de Brillouin.`]},
{t:'Electrones casi libres',p:[
r`Se trata $V$ como una perturbación. Cerca del borde de zona se mezclan dos ondas planas de energía casi igual, $\vec k$ y $\vec k-\vec G$, y hay que usar teoría degenerada ([[F13.11]]):`,
{f:r`E_\pm=\frac{\varepsilon_k+\varepsilon_{k-G}}{2}\pm\sqrt{\left(\frac{\varepsilon_k-\varepsilon_{k-G}}{2}\right)^2+|V_G|^2}`},
r`En el borde, el hueco vale $2|V_G|$, con $V_G$ la componente de Fourier del potencial. El modelo de **Kronig y Penney**, con una fila de barreras infinitamente finas, se resuelve exacto: $\cos ka=\cos\alpha a+P\frac{\operatorname{sen}\alpha a}{\alpha a}$, con $\alpha=\frac{\sqrt{2mE}}{\hbar}$. Donde el lado derecho pasa de uno, no hay estados.`]},
{t:'Dinámica: un campo constante hace oscilar',p:[
r`La ecuación semiclásica es $\hbar\frac{\dd\vec k}{\dd t}=-e(\vec E+\vec v\times\vec B)$. Con un campo constante, $k$ crece, llega al borde de zona y reaparece por el otro lado. La velocidad cambia de signo y el electrón **oscila** en vez de avanzar, con periodo`,
{f:r`T_B=\frac{h}{eEa}`},
r`Son las **oscilaciones de Bloch**. En un metal no se ven, porque los choques llegan mucho antes. Se han observado en superredes de semiconductores y con átomos fríos en redes de luz. Una banda llena no da corriente por lo mismo: por cada $\vec k$ está $-\vec k$.`]},
{t:'Cuando las bandas no bastan',p:[
r`La teoría trata cada electrón por separado. El **óxido de níquel** tiene una banda a medias y debería ser metal, pero es aislante. Dos electrones en el mismo átomo se repelen con energía $U$, y si $U\gg t$ se quedan cada uno en su sitio. Es un **aislante de Mott**, y de ellos salen los superconductores de alta temperatura ([[F14.10]]).`,
r`En el **grafeno**, las bandas se tocan en puntos y cerca de ellos $E=\pm\hbar v_Fk$, con $v_F\approx10^6\ud{m/s}$: electrones sin masa efectiva. Y en los **aislantes topológicos**, la manera en que se enroscan las bandas obliga a la superficie a conducir, aunque el interior no lo haga.`]}]},
formulas:[
{n:'Banda de enlace fuerte',f:r`E(k)=E_0-2t\cos ka`,d:r`Una dimensión; anchura $4t$.`},
{n:'Masa efectiva',f:r`m^*=\frac{\hbar^2}{\dd^2E/\dd k^2}`,d:'Banda muy curvada, electrón ligero.'},
{n:'Velocidad',f:r`v=\frac1\hbar\frac{\dd E}{\dd k}`,d:'Velocidad de grupo.'},
{n:'Teorema de Bloch',f:r`\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)`,d:r`$u$ se repite en cada celda.`},
{n:'Hueco de electrones casi libres',f:r`E_g=2|V_G|`,d:'En el borde de la zona de Brillouin.'},
{n:'Oscilación de Bloch',f:r`T_B=\frac{h}{eEa}`,d:'Periodo bajo un campo constante.'}],
ejemplo:{t:'Una fila de átomos',p:[
r`En una cadena con $a=0,30\ud{nm}$, los electrones saltan al vecino con $t=1,0\ud{eV}$. ¿Qué anchura tiene la banda? ¿Qué masa efectiva tiene un electrón en el fondo? ¿Cuál es la velocidad máxima?`,
{pasos:[
['Anchura',r`De $E_0-2t$ a $E_0+2t$: $4t=4\ud{eV}$.`],
['Curvatura',r`En $k=0$, $E''=2ta^2=0,18\ud{eV\,nm^2}$.`],
['Masa efectiva',r`$\frac{\hbar^2}{m}=0,0762\ud{eV\,nm^2}$, y $\frac{m^*}{m}=\frac{0,0762}{0,18}=0,423$.`],
['Velocidad máxima',r`En $ka=\frac\pi2$, $v=\frac{2ta}{\hbar}=\frac{0,60\ud{eV\,nm}}{6,582\cdot10^{-16}\ud{eV\,s}}=9,1\cdot10^5\ud{m/s}$.`]]}],
fin:['El electrón pesa menos de la mitad que en el vacío. Si los átomos se alejan, el salto cae y la masa crece: una banda estrecha es una banda de electrones pesados.'],
comprueba:[['(1.05457e-34[J*s])^2/(2*1[eV]*(0.3[nm])^2)/(9.1094e-31[kg])',0.4233,''],['2*1[eV]*0.3[nm]/(1.05457e-34[J*s])',911600,'m/s']]},
ejercicios:[
{nivel:'base',p:'Una banda tiene 1000 celdas y caben dos electrones por estado. Hay 1500 electrones. ¿Qué parte está llena, en tanto por ciento?',calc:'1500/2000',r:75,u:'%',pista:'Caben 2000.',sol:r`$\frac{1500}{2000}=75\ud{\%}$. Conduce.`},
{nivel:'base',p:'Un cristal solo absorbe luz de más de 2,5 eV. ¿Cuántos electronvoltios le faltan a la luz roja, de 1,8 eV?',calc:'2.5-1.8',r:0.7,u:'',pista:'Resta.',sol:r`$2,5-1,8=0,7\ud{eV}$: el rojo pasa y el azul no. Se ve anaranjado.`},
{nivel:'intermedio',p:'¿A partir de qué longitud de onda deja de absorber el arseniuro de galio, con un hueco de 1,42 eV?',calc:'6.62607e-34[J*s]*2.99792e8[m/s]/1.42[eV]',r:873,u:'nm',pista:r`$\lambda=\frac{1239,8}{E}$.`,sol:r`$\frac{1239,8}{1,42}=873\ud{nm}$, infrarrojo cercano.`},
{nivel:'intermedio',p:'¿Por cuánto queda multiplicado el número de electrones en la banda alta del silicio, e^(−E/2kT) con E = 1,12 eV, al pasar de 300 a 330 K?',calc:'exp(1.12/(2*8.617e-5)*(1/300-1/330))',r:7.16,u:'',pista:'Divide las dos exponenciales.',sol:r`$e^{6499\cdot3,03\cdot10^{-4}}=e^{1,969}=7,16$. Un metal nunca cambia así.`},
{nivel:'carrera',p:'¿Cuál es el periodo de las oscilaciones de Bloch en una superred de 10 nm con un campo de 10⁶ V/m?',calc:'6.62607e-34[J*s]/(1.60218e-19[C]*1e6[V/m]*10[nm])',r:0.414,u:'ps',pista:r`$\frac{h}{eEa}$.`,sol:r`$eEa=10\ud{meV}$, y $\frac{4,136\cdot10^{-15}}{0,010}=4,14\cdot10^{-13}\ud{s}=0,414\ud{ps}$.`},
{nivel:'carrera',p:'La componente de Fourier del potencial es de 0,35 eV. ¿Qué separación hay en k a una diferencia ε₁ − ε₂ = 0,8 eV?',calc:'2*sqrt((0.8/2)^2+0.35^2)*1[eV]',r:1.063,u:'eV',pista:r`$E_+-E_-=2\sqrt{\left(\frac{\Delta\varepsilon}{2}\right)^2+|V_G|^2}$.`,sol:r`$2\sqrt{0,16+0,1225}=1,063\ud{eV}$. En el borde, con $\Delta\varepsilon=0$, sería $0,70$.`}],
errores:[
['Creer que un aislante no tiene electrones','Tiene tantos como un metal. Lo que le falta son sitios libres cerca.'],
['Pensar que una banda es una región del espacio','Es un intervalo de energías. Los electrones de todas las bandas están por todo el cristal.'],
['Tomar la masa efectiva por la masa real','Es la manera de resumir lo que empuja el cristal. Puede ser menor, mayor y hasta negativa.'],
['Aplicar la regla de par e impar sin más','Las bandas pueden solaparse, o los electrones repelerse demasiado.']],
test:[
['base','¿Qué es la banda prohibida?',['Una zona del cristal sin átomos','Un intervalo de energías sin estados','Una franja que no deja pasar la luz'],1,'Ningún electrón puede tener esas energías.'],
['base','¿Por qué no conduce una banda llena?',['Porque nadie tiene sitio para moverse','Porque sus electrones no tienen carga','Porque está muy fría'],0,'Como un cine sin butacas libres.'],
['base','¿Por qué es transparente el diamante?',['Porque es muy duro','Porque está pulido','Porque la luz visible no salva su hueco'],2,r`$5,5\ud{eV}$ son demasiados.`],
['intermedio','¿Cuántos electrones caben en una banda?',['Dos por celda','Uno por átomo','Infinitos'],0,'Un estado por celda y dos espines.'],
['intermedio','Una banda muy plana significa que los electrones…',['son muy rápidos','tienen mucha masa efectiva','no existen'],1,'Poca curvatura, masa grande.'],
['intermedio','¿Por qué es metal el calcio, con dos electrones por átomo?',['Porque pesa mucho','Porque le sobra un electrón','Porque sus bandas se solapan'],2,'Quedan dos bandas a medias.'],
['carrera','¿Qué dice el teorema de Bloch sobre un cristal perfecto?',['Que la onda se extiende sin dispersarse','Que los electrones se paran','Que no puede haber huecos'],0,'Los choques vienen de las imperfecciones.'],
['carrera','En electrones casi libres, ¿dónde se abre el hueco?',['En el centro de la zona','En todas partes','Donde se cumple la condición de Bragg'],2,'En el borde de la zona de Brillouin.'],
['carrera','¿Por qué es aislante el óxido de níquel?',['Porque su banda está llena','Porque los electrones se repelen demasiado','Porque es amorfo'],1,'Aislante de Mott.']],
resumen:['Al juntar átomos, sus niveles se abren en bandas separadas por huecos.','Banda a medias, metal. Banda llena y hueco ancho, aislante.',r`La masa efectiva depende de la curvatura: $m^*=\frac{\hbar^2}{E''}$.`,'El hueco nace de la reflexión de Bragg de los electrones.','En un cristal perfecto la onda de Bloch no se dispersa.'],
fuentes:[['OpenStax · Física universitaria, 9.5 Teoría de bandas de los sólidos',OS+'9-5-teoria-de-bandas-de-los-solidos'],['Wikipedia · Teorema de Bloch',wiki('Teorema_de_Bloch')],['Wikipedia · Banda prohibida',wiki('Banda_prohibida')],TONG]
})

ampliar('F14.07',{
minutos:50,
pregunta:'¿Cómo se fabrica un material que conduce justo lo que tú quieras?',
clave:r`Con silicio purísimo y una pizca de otra cosa. El silicio solo casi no conduce. Si cambias un átomo de cada millón por fósforo, sobra un electrón y conduce miles de veces más; si lo cambias por boro, falta uno y se mueve el **hueco**. A eso se le llama **dopar**. Calor, luz y dopaje controlan la corriente, y de ese control sale toda la electrónica.`,
objetivos:['Explicar qué son los electrones y los huecos.','Calcular cuántos portadores hay en un semiconductor dopado.','Calcular su resistividad.','Distinguir un hueco de energía directo de uno indirecto.'],
requiere:['F14.06','F08.05'],
abre:['F14.08','F17.05'],
matematicas:[
{t:'Números muy grandes y muy pequeños',p:[
r`Aquí se cuentan portadores por centímetro cúbico, y van de $10^{4}$ a $10^{20}$. Para multiplicar potencias de diez se **suman** los exponentes, y para dividir se restan: $\frac{10^{20}}{10^{16}}=10^4$.`]},
{nivel:'intermedio',t:'La mitad del hueco en el exponente',p:[
r`Si un producto cumple $n\,p=Ae^{-E/k_BT}$ y además $n=p$, entonces $n=\sqrt A\,e^{-E/2k_BT}$. Sacar la raíz divide el exponente entre dos.`]}],
niveles:{
base:[
{t:'Ni metal ni aislante',p:[
'El silicio tiene una banda llena, otra vacía y un hueco entre ellas de 1,1 electronvoltios. A temperatura ambiente, el calor logra subir a uno de cada billones de electrones. Conduce, pero poquísimo.',
'Cuando un electrón sube, deja un sitio libre abajo. El vecino puede ocuparlo, y entonces el sitio libre pasa al vecino. El **hueco** se mueve, como el que queda libre en un atasco: los coches avanzan hacia un lado y el espacio vacío, hacia el otro. Se comporta como una carga positiva.',
'En un metal, el calor aumenta la resistencia. En un semiconductor pasa lo contrario: con más calor hay más portadores y conduce **mejor**. El termómetro digital de tu casa mide justo eso.']},
{t:'Dopar',p:[
'Cada átomo de silicio se agarra a cuatro vecinos con sus cuatro electrones.',
{figura:(()=>{
  // Red plana de silicio con una impureza en el centro: fósforo con un electrón de más, boro con un hueco.
  const pz=[]
  ;[[140,'P','tipo n: sobra un electrón',1],[420,'B','tipo p: falta uno',0]].forEach(([cx,s,t,n])=>{
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const x=cx+72*i,y=92+62*j
      if(i<1)pz.push(['linea',x+16,y-3,x+56,y-3,{color:'var(--gris)'}],['linea',x+16,y+3,x+56,y+3,{color:'var(--gris)',raya:!n&&!i&&!j}])
      if(j<1)pz.push(['linea',x-3,y+16,x-3,y+46,{color:'var(--gris)'}],['linea',x+3,y+16,x+3,y+46,{color:'var(--gris)'}])
      const c=!i&&!j;pz.push(['circulo',x,y,15,{color:c?'var(--c2)':'var(--c1)'}],['texto',x,y+5,c?s:'Si',{color:c?'var(--c2)':'var(--c1)'}])}
    pz.push(n?['circulo',cx+24,118,5,{color:'var(--c2)',relleno:'var(--c2)'}]:['circulo',cx+36,98,5,{color:'var(--c2)'}],['texto',cx,200,t])})
  return esquema({alto:212,titulo:'Silicio dopado con fósforo y con boro',piezas:pz})
})(),pie:'El fósforo trae cinco electrones y el boro, tres. El silicio usa cuatro.'},
{lista:['**Tipo n** (de negativo): con fósforo o arsénico. Un electrón sobra y queda casi suelto.','**Tipo p** (de positivo): con boro. Falta un electrón, y ese hueco se mueve.']},
'La pieza sigue siendo neutra en los dos casos: cada átomo llegó con tantos protones como electrones. Lo que cambia es quién puede moverse.']},
{t:'Limpieza extrema',p:[
'Para controlar una parte por millón hay que empezar con mucha menos suciedad que eso. El silicio de los chips tiene una pureza de **nueve nueves**: 99,9999999 %. Es de las cosas más puras que se fabrican. Se saca de arena de cuarzo y se hace crecer en un solo cristal, un cilindro de hasta 300 kilos, que se corta en obleas.']}],
intermedio:[
{t:'Contar portadores',p:[
r`En equilibrio, electrones ($n$) y huecos ($p$) se crean y se destruyen al mismo ritmo, y su producto solo depende de la temperatura. Es la **ley de acción de masas**, como en química:`,
{f:r`n\,p=n_i^2\qquad\qquad n_i=\sqrt{N_cN_v}\;e^{-\frac{E_g}{2k_BT}}`},
r`En silicio a $300\ud{K}$, $n_i\approx10^{10}\ud{cm^{-3}}$, frente a $5\cdot10^{22}$ átomos. Con $N_d$ donadores por centímetro cúbico, todos ionizados, $n\approx N_d$ y $p\approx\frac{n_i^2}{N_d}$. Añadir electrones **quita** huecos.`]},
{t:'Conductividad',p:[
r`La velocidad de arrastre es proporcional al campo, $v=\mu E$, y $\mu=\frac{e\tau}{m^*}$ se llama **movilidad**. Suman los dos portadores:`,
{f:r`\sigma=e\,(n\mu_n+p\mu_p)`},
{tabla:{cab:['Semiconductor','Hueco (eV)',r`$\mu_n$ ($\ud{cm^2/(V\,s)}$)`,r`$\mu_p$`],filas:[['Silicio','1,12','1400','450'],['Germanio','0,66','3900','1900'],['Arseniuro de galio','1,42','8500','400']]}},
r`El **efecto Hall** dice el signo de los portadores mayoritarios y cuántos hay: es la prueba estándar de una oblea.`]},
{t:'Tres regímenes de temperatura',p:[
'Un semiconductor dopado, al calentarlo desde el frío, pasa por tres etapas. Primero los electrones sobrantes están **congelados** en sus átomos. Luego, entre unos 150 y 450 K en el silicio, todos están sueltos y su número no cambia: es la zona de trabajo. Por encima, el calor crea tantos pares que el dopaje deja de importar. Un chip demasiado caliente deja de ser un chip.']}],
carrera:[
{t:'De la densidad de estados al nivel de Fermi',p:[
r`Con una banda parabólica, $g(E)\propto\sqrt{E-E_c}$, y la cola de la distribución de Fermi se aproxima por una exponencial. Integrando,`,
{f:r`n=N_c\,e^{-\frac{E_c-\mu}{k_BT}}\qquad p=N_v\,e^{-\frac{\mu-E_v}{k_BT}}\qquad N_c=2\left(\frac{m_n^*k_BT}{2\pi\hbar^2}\right)^{3/2}`},
r`En el producto desaparece $\mu$: de ahí la ley de acción de masas. Sin dopar, $\mu$ cae cerca del **centro** del hueco. Al dopar se desplaza`,
{f:r`\mu-\mu_i=k_BT\ln\frac{n}{n_i}`},
'hacia la banda de conducción en el tipo n y hacia la de valencia en el p. Esa diferencia será el voltaje interno de la unión ([[F14.08]]).']},
{t:'Un átomo de hidrógeno gigante',p:[
r`El electrón que sobra en un donador gira alrededor de una carga $+e$, pero dentro de un medio que apantalla, con permitividad relativa $\varepsilon_r$, y con masa $m^*$. Es un hidrógeno ([[F13.09]]) con otra escala:`,
{f:r`E_d=13,6\ud{eV}\,\frac{m^*/m}{\varepsilon_r^2}\qquad\qquad a_d=0,0529\ud{nm}\,\frac{\varepsilon_r}{m^*/m}`},
r`Salen milielectronvoltios y órbitas de varios nanómetros, que abarcan miles de átomos. Eso justifica haber usado $\varepsilon_r$ y $m^*$ como si el cristal fuera continuo, y explica que a temperatura ambiente estén sueltos. Un electrón y un hueco atados forman el mismo sistema, un **excitón**. Cuando las órbitas de donadores vecinos se solapan, el material pasa a ser metal (transición de Mott).`]},
{t:'Directo e indirecto',p:[
r`Un fotón casi no lleva momento comparado con $\frac\pi a$. Si el mínimo de la banda alta y el máximo de la baja están en el mismo $\vec k$, el hueco es **directo** y el electrón cae emitiendo luz. Así es el arseniuro de galio, el de los láseres. En el silicio están en sitios distintos: hace falta además un **fonón** ([[F14.04]]), un suceso a tres, poco probable. Por eso el silicio no sirve para hacer bombillas y una célula solar suya necesita cien micras de grosor, cuando de arseniuro basta con una o dos.`]},
{t:'Fuera de equilibrio',p:[
r`La luz crea pares por encima de $n_i^2$. El exceso se recombina en un tiempo $\tau_r$ y, mientras, se difunde una longitud $L=\sqrt{D\tau_r}$. Difusión y arrastre son el mismo desorden visto de dos maneras, y los une la **relación de Einstein**, $\frac D\mu=\frac{k_BT}{e}$. En silicio bueno, $L$ llega a milímetros. Una impureza de oro o de hierro con un nivel en mitad del hueco hace de escalón y acorta $\tau_r$ miles de veces.`]}]},
formulas:[
{n:'Acción de masas',f:r`np=n_i^2`,d:'En equilibrio, con cualquier dopaje.'},
{n:'Portadores intrínsecos',f:r`n_i=\sqrt{N_cN_v}\,e^{-\frac{E_g}{2k_BT}}`,d:r`En silicio a $300\ud{K}$, $10^{10}\ud{cm^{-3}}$.`},
{n:'Conductividad',f:r`\sigma=e(n\mu_n+p\mu_p)`,d:'Arrastre de electrones y huecos.'},
{n:'Nivel de Fermi',f:r`\mu-\mu_i=k_BT\ln\frac{n}{n_i}`,d:'Medido desde el caso sin dopar.'},
{n:'Energía de un donador',f:r`E_d=13,6\ud{eV}\,\frac{m^*/m}{\varepsilon_r^2}`,d:'Modelo de hidrógeno.'},
{n:'Relación de Einstein',f:r`\frac D\mu=\frac{k_BT}{e}`,d:'Difusión y movilidad.'}],
ejemplo:{t:'Una pizca de fósforo',p:[
r`Se dopa silicio con $10^{16}$ átomos de fósforo por centímetro cúbico. La movilidad de los electrones queda en $1200\ud{cm^2/(V\,s)}$. ¿Cuántos huecos hay? ¿Cuánto mejora la conductividad? ¿Dónde está el nivel de Fermi?`,
{pasos:[
['Proporción',r`$\frac{5\cdot10^{22}}{10^{16}}$: un fósforo por cada cinco millones de átomos.`],
['Huecos',r`$p=\frac{10^{20}}{10^{16}}=10^4\ud{cm^{-3}}$, un millón de veces menos que antes.`],
['Dopado',r`$\sigma=1,602\cdot10^{-19}\cdot10^{22}\cdot0,12=192\ud{S/m}$.`],
['Puro',r`$1,602\cdot10^{-19}\cdot10^{16}\cdot(0,14+0,045)=2,96\cdot10^{-4}\ud{S/m}$.`],
['Nivel de Fermi',r`$0,02585\cdot\ln10^6=0,357\ud{eV}$ por encima del centro.`]]}],
fin:['Un átomo de cada cinco millones multiplica la conductividad por 650 000. Con una sensibilidad así se entiende que los chips se hagan en salas más limpias que un quirófano.'],
comprueba:[['1.60218e-19*1e22*0.12/(1.60218e-19*1e16*(0.14+0.045))',648600,''],['8.617e-5[eV/K]*300[K]*ln(1e6)',0.3571,'eV'],['1.60218e-19*1e22*0.12',192.3,'']]},
ejercicios:[
{nivel:'base',p:'Un cristal tiene 50 000 millones de átomos y 1 de cada millón es boro. ¿Cuántos huecos aporta el boro?',calc:'5e10/1e6',r:50000,u:'',pista:'Un hueco por átomo de boro.',sol:r`$\frac{50\,000\,000\,000}{1\,000\,000}=50\,000$.`},
{nivel:'base',p:'Un termistor tiene 10 kΩ en frío y su resistencia baja a la cuarta parte al calentarlo. ¿Cuántos kΩ marca?',calc:'10/4',r:2.5,u:'',pista:'Divide entre cuatro.',sol:r`$\frac{10}{4}=2,5\ud{k\Omega}$. Un metal habría subido.`},
{nivel:'intermedio',p:'Un silicio tiene 4·10¹⁵ huecos por cm³ y n_i = 10¹⁰ cm⁻³. ¿Cuántos electrones hay por cm³?',calc:'1e20/4e15',r:25000,u:'',pista:'Acción de masas.',sol:r`$\frac{10^{20}}{4\cdot10^{15}}=25\,000\ud{cm^{-3}}$.`},
{nivel:'intermedio',p:'¿Qué resistencia tiene una barra de 1 cm de largo y 1 mm² de sección con σ = 192 S/m?',calc:'0.01[m]/(192[1/Ω/m]*1e-6[m^2])',r:52.1,u:'Ω',pista:r`$R=\frac{L}{\sigma S}$.`,sol:r`$\frac{0,01}{192\cdot10^{-6}}=52,1\ud{\Omega}$.`},
{nivel:'carrera',p:'¿Qué energía ata a un donador en arseniuro de galio, con m* = 0,067 m y ε_r = 12,9?',calc:'13.6057[eV]*0.067/12.9^2',r:5.48,u:'meV',pista:'Modelo de hidrógeno.',sol:r`$\frac{13,6\cdot0,067}{166,4}=0,00548\ud{eV}=5,48\ud{meV}$.`},
{nivel:'carrera',p:'¿Cuánto recorre por difusión un portador con μ = 450 cm²/(V·s) y τ = 100 μs a 300 K?',calc:'sqrt(0.045[m^2/V/s]*8.617e-5[eV/K]*300[K]/(1.60218e-19[C])*100[μs])',r:341,u:'μm',pista:r`$D=\mu\frac{k_BT}{e}$ y $L=\sqrt{D\tau}$.`,sol:r`$D=0,045\cdot0,02585=1,163\cdot10^{-3}\ud{m^2/s}$, y $L=\sqrt{1,163\cdot10^{-7}}=341\ud{\mu m}$.`}],
errores:[
['Pensar que un semiconductor tipo n tiene carga negativa','Es neutro. Cada electrón suelto deja un ion positivo fijo.'],
['Creer que el hueco es un positrón o un protón','Es la falta de un electrón en una banda casi llena.'],
['Suponer que al dopar con donadores los huecos siguen igual',r`Bajan, porque $np$ es constante.`],
['Creer que el calor empeora la conducción de todo','Empeora la de los metales. Un semiconductor puro mejora.']],
test:[
['base','¿Qué es un hueco?',['Un agujero en el cristal','Un protón suelto','Un sitio libre que se mueve como carga positiva'],2,'Como el espacio vacío de un atasco.'],
['base','¿Qué se obtiene al dopar silicio con fósforo?',['Un tipo n','Un tipo p','Un metal'],0,'Trae un electrón de más.'],
['base','¿Qué hace la resistencia de un semiconductor puro al calentarlo?',['Sube','Baja','Se queda igual'],1,'Aparecen más portadores.'],
['intermedio','Se multiplican por diez los donadores. ¿Qué les pasa a los huecos?',['Se dividen entre diez','Se multiplican por diez','Siguen igual'],0,r`$np=n_i^2$.`],
['intermedio','¿Qué mide la movilidad?',['Cuántos portadores hay','La velocidad que da un campo de un voltio por metro','La energía del hueco'],1,r`$v=\mu E$.`],
['intermedio','¿Qué falla en un chip muy caliente?',['Se congelan los electrones','Se funde el boro','El calor crea más portadores que el dopaje'],2,'Deja de haber tipos n y p.'],
['carrera','Sin dopar, ¿dónde está el nivel de Fermi?',['En la banda de conducción','Cerca del centro del hueco','En la banda de valencia'],1,'Con masas iguales, justo en el centro.'],
['carrera','¿Por qué emite mal luz el silicio?',['Porque su hueco es indirecto','Porque no tiene huecos','Porque es opaco'],0,'Necesita además un fonón.'],
['carrera','¿Por qué es tan débil la ligadura de un donador?',['Porque está en la superficie','Porque el fósforo es radiactivo','Por el apantallamiento y la masa efectiva'],2,r`$\varepsilon_r^2$ divide la energía por más de cien.`]],
resumen:['Un semiconductor conduce con electrones y con huecos.','Dopar añade unos u otros con cantidades minúsculas.',r`En equilibrio, $np=n_i^2$.`,r`$\sigma=e(n\mu_n+p\mu_p)$.`,'Los de hueco directo emiten luz; el silicio, no.'],
fuentes:[['OpenStax · Física universitaria, 9.6 Semiconductores y dopaje',OS+'9-6-semiconductores-y-dopaje'],['Wikipedia · Semiconductor',wiki('Semiconductor')],['Wikipedia · Dopaje (semiconductores)',wiki('Dopaje_(semiconductores)')]]
})

ampliar('F14.08',{
minutos:55,
pregunta:'¿Qué tienen en común un led, una placa solar y el procesador de tu móvil?',
clave:r`Los tres son fronteras entre silicio, o algo parecido, de tipo p y de tipo n. En esa frontera aparece un campo eléctrico que deja pasar la corriente **en un solo sentido**. Si empujas corriente, sale luz: un led. Si le das luz, sale corriente: una placa solar. Y si un tercer contacto abre y cierra el paso, tienes un **transistor**, el interruptor con el que se construye un ordenador.`,
objetivos:['Explicar qué pasa en una unión p-n.','Calcular el voltaje interno y la anchura de la unión.','Usar la ecuación del diodo.','Explicar cómo funciona un transistor de efecto campo.'],
requiere:['F14.07','F11.04'],
abre:['F17.05','F17.06'],
matematicas:[
{t:'Sumar milivoltios, multiplicar corriente',p:[
r`En un diodo, cada $60\ud{mV}$ de más multiplican la corriente por $10$. Con $180\ud{mV}$, por $10\cdot10\cdot10=1000$. Es una **exponencial**: pasos iguales en voltaje, factores iguales en corriente.`]},
{nivel:'intermedio',t:'Voltaje térmico',p:[
r`La combinación $V_T=\frac{k_BT}{e}$ sale en todas partes. A $300\ud{K}$ vale $25,85\ud{mV}$, y $V_T\ln10=59,5\ud{mV}$.`]}],
niveles:{
base:[
{t:'Una frontera con guardia',p:[
'Une una pieza de tipo p, con huecos, a una de tipo n, con electrones. Cerca de la frontera los electrones pasan al otro lado y caen en los huecos. En esa franja ya no queda nadie que se mueva. Lo que queda son los átomos fijos, con carga: positivos en el lado n y negativos en el p. Crean un **campo eléctrico** que frena a los siguientes.',
{figura:(()=>{
  // Unión p-n: portadores a los lados, iones fijos en la zona de carga espacial y campo interno.
  const pz=[['trazo','M30 30h500v110h-500z',{color:'var(--gris)'}],['linea',280,30,280,140,{color:'var(--gris)'}],['linea',215,30,215,140,{color:'var(--tinta)',raya:true}],['linea',345,30,345,140,{color:'var(--tinta)',raya:true}]]
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){const d=(i*7+j*11)%9-4;pz.push(['circulo',52+34*i,52+33*j+d,5,{color:'var(--c2)'}],['circulo',370+34*i,52+33*j-d,5,{color:'var(--c1)',relleno:'var(--c1)'}])}
  for(let j=0;j<3;j++)for(const x of [232,262])pz.push(['texto',x,57+33*j,'−'],['texto',x+68,57+33*j,'+'])
  pz.push(['flecha',340,160,220,160,'',{color:'var(--c3)'}],['texto',280,182,'campo eléctrico'],['texto',120,22,'tipo p: huecos'],['texto',440,22,'tipo n: electrones'])
  return esquema({alto:192,titulo:'Una unión p-n en equilibrio',piezas:pz})
})(),pie:'En el centro no queda ninguna carga libre, solo iones fijos.'},
'Con la pila en un sentido, el campo se debilita y la corriente pasa. Con la pila al revés, el campo crece y no pasa. Eso es un **diodo**: una válvula para la electricidad. El cargador del móvil lleva varios, para convertir la corriente alterna del enchufe en continua.']},
{t:'Luz que sale, luz que entra',p:[
'En un **led**, los electrones cruzan la frontera, caen en los huecos y sueltan la energía en forma de luz. El color depende de lo ancho que sea el hueco de energía. El azul costó treinta años más que el rojo, y a sus inventores les dieron el Nobel en 2014. Un led blanco es uno azul cubierto de un polvo que convierte parte en amarillo.',
'Una **célula solar** es lo mismo al revés. La luz arranca electrones, el campo de la frontera empuja a cada uno hacia su lado y hay corriente mientras haya sol.']},
{t:'El transistor: un grifo',p:[
'Un transistor tiene tres patas. Entre dos de ellas puede pasar corriente, y la tercera, la **puerta**, decide si pasa. Es un grifo que se abre con un voltaje, sin que casi se gaste nada en moverlo.',
'Abierto es un 1 y cerrado, un 0. Con unos pocos se hace una suma; con 20 000 millones, el procesador de un móvil. El primero, de 1947, medía más de un centímetro. Los de ahora son más pequeños que un virus.']}],
intermedio:[
{t:'La barrera y su anchura',p:[
r`En equilibrio, el nivel de Fermi es el mismo a los dos lados. Las bandas tienen que doblarse justo la diferencia que había ([[F14.07]]):`,
{f:r`V_{bi}=\frac{k_BT}{e}\ln\frac{N_aN_d}{n_i^2}`},
r`La zona sin portadores se resuelve con la ley de Gauss. Si se aplica un voltaje $V$, positivo en el lado p,`,
{f:r`W=\sqrt{\frac{2\varepsilon(V_{bi}-V)}{e}\left(\frac{1}{N_a}+\frac{1}{N_d}\right)}`},
'Al ponerla en inversa se ensancha. Se comporta como un condensador cuya capacidad se ajusta con un voltaje, el **varicap** de las radios.']},
{t:'La ecuación del diodo',p:[
{f:r`I=I_0\left(e^{\frac{eV}{k_BT}}-1\right)`},
{figura:grafica({x:[-.4,.8],y:[-5,40],ejeX:'voltaje (V)',ejeY:'corriente (mA)',titulo:'Curva de un diodo, a oscuras y con luz',series:[{f:v=>1e-9*(Math.exp(Math.min(v,.75)/.02585)-1),nombre:'a oscuras'},{f:v=>1e-9*(Math.exp(Math.min(v,.75)/.02585)-1)-4,nombre:'con luz'}]}),pie:'Con luz, la curva baja. Entre cero y el corte con el eje, la célula entrega potencia.'},
r`En inversa solo queda $I_0$, minúscula. En directa, un diodo de silicio empieza a notarse hacia $0,6\ud{V}$. Con una inversa muy grande, el campo arranca electrones y hay avalancha: los diodos **Zener** trabajan ahí para fijar un voltaje.`]},
{t:'Célula solar',p:[
r`Con luz se suma una corriente $-I_L$. Abierta, da $V_{oc}=\frac{k_BT}{e}\ln\left(\frac{I_L}{I_0}+1\right)$. Un fotón con menos energía que el hueco pasa de largo, y a uno con más le sobra, y lo que sobra es calor. Con un hueco pequeño se pierde voltaje; con uno grande, fotones. El óptimo de una sola unión está en unos $1,3\ud{eV}$ y un $33\ud{\%}$, el límite de **Shockley y Queisser**. Apilando varias uniones con huecos distintos se supera.`]}],
carrera:[
{t:'De dónde sale la exponencial',p:[
r`Con un voltaje directo, la barrera baja $eV$ y pasan más portadores. Junto al borde, los minoritarios suben de $p_0$ a $p_0e^{eV/k_BT}$. Ese exceso se aleja por **difusión** mientras se recombina, en una longitud $L_p$. La corriente es la difusión en el borde:`,
{f:r`J_0=e\,n_i^2\left(\frac{D_p}{L_pN_d}+\frac{D_n}{L_nN_a}\right)`},
r`El factor $n_i^2\propto e^{-E_g/k_BT}$ explica que los diodos pierdan voltaje al calentarse, unos $2\ud{mV}$ por kelvin. Sirve de termómetro dentro del propio chip. Un led azul necesita casi $3\ud{V}$, porque su $n_i$ es ridículo.`]},
{t:'Bipolar',p:[
r`Dos uniones pegadas, n-p-n, con una **base** mucho más fina que la longitud de difusión. El emisor inyecta electrones en la base. Casi todos la cruzan antes de recombinarse y el campo de la segunda unión los recoge en el colector. Unos pocos se pierden y los repone la corriente de base: $I_C=\beta I_B$, con $\beta$ entre $50$ y $500$. Es un amplificador de corriente. Shockley, Bardeen y Brattain recibieron el Nobel en $1956$.`]},
{t:'El MOSFET',p:[
r`Una puerta metálica sobre un aislante finísimo, sobre silicio p. Con voltaje positivo, la puerta aleja los huecos y luego atrae electrones: por encima del **umbral** $V_t$ se forma un canal n entre fuente y drenador. Con capacidad por área $C_{ox}=\frac{\varepsilon}{t}$,`,
{f:r`I_D=\mu C_{ox}\frac{W}{L}\left[(V_G-V_t)V_D-\frac{V_D^2}{2}\right]\;\longrightarrow\;\frac12\mu C_{ox}\frac WL(V_G-V_t)^2`},
r`La segunda expresión vale cuando $V_D>V_G-V_t$: el canal se estrangula y la corriente se satura. En un **CMOS** se pone un canal n y otro p en serie. Uno está siempre cerrado, y solo se gasta al conmutar, $CV^2$ por ciclo. De ahí $P=CV^2f$.`,
r`Por debajo del umbral la corriente no es cero. Cae como mucho un factor $10$ cada $60\ud{mV}$, el mismo $V_T\ln10$ del diodo. Es un límite **termodinámico**, y por su culpa no se puede bajar el voltaje de los chips tanto como se querría. Además, con aislantes de menos de dos nanómetros los electrones se escapan por túnel ([[F13.05]]). Se cambió el óxido de silicio por otro de hafnio, con más permitividad, que permite una capa más gruesa. Y el canal se ha levantado en forma de aleta, y luego de láminas rodeadas por la puerta, para controlarlo por todos los lados.`]}]},
formulas:[
{n:'Voltaje interno',f:r`V_{bi}=\frac{k_BT}{e}\ln\frac{N_aN_d}{n_i^2}`,d:'Unión en equilibrio.'},
{n:'Anchura de la unión',f:r`W=\sqrt{\frac{2\varepsilon(V_{bi}-V)}{e}\left(\frac1{N_a}+\frac1{N_d}\right)}`,d:r`$V>0$ en directa.`},
{n:'Diodo ideal',f:r`I=I_0\left(e^{\frac{eV}{k_BT}}-1\right)`,d:'Un factor 10 cada 60 mV a 300 K.'},
{n:'Voltaje de una célula abierta',f:r`V_{oc}=\frac{k_BT}{e}\ln\left(\frac{I_L}{I_0}+1\right)`,d:r`$I_L$, corriente que crea la luz.`},
{n:'MOSFET saturado',f:r`I_D=\frac12\mu C_{ox}\frac WL(V_G-V_t)^2`,d:r`Para $V_D>V_G-V_t$.`},
{n:'Consumo de un chip',f:r`P=CV^2f`,d:'Parte debida a conmutar.'}],
ejemplo:{t:'Una unión de silicio',p:[
r`Una unión tiene $N_a=10^{17}\ud{cm^{-3}}$ y $N_d=10^{16}\ud{cm^{-3}}$, a $300\ud{K}$, con $n_i=10^{10}\ud{cm^{-3}}$ y $\varepsilon_r=11,7$. Calcula el voltaje interno, la anchura y el campo máximo.`,
{pasos:[
['Voltaje interno',r`$0,02585\cdot\ln\frac{10^{33}}{10^{20}}=0,02585\cdot29,93=0,774\ud{V}$.`],
['Dopajes',r`$\frac{1}{10^{23}}+\frac{1}{10^{22}}=1,1\cdot10^{-22}\ud{m^3}$.`],
['Anchura',r`$\sqrt{\frac{2\cdot1,036\cdot10^{-10}\cdot0,774\cdot1,1\cdot10^{-22}}{1,602\cdot10^{-19}}}=3,32\cdot10^{-7}\ud{m}$.`],
['Campo máximo',r`Es un triángulo: $\frac{2V_{bi}}{W}=4,67\ud{MV/m}$.`]]}],
fin:['En un tercio de micra hay un campo mayor que el que hace saltar chispas en el aire, 3 MV/m, sin ninguna pila conectada. Y no puedes medir esos 0,77 voltios con un voltímetro: los contactos con el metal crean otros que los compensan.'],
comprueba:[['8.617e-5[eV/K]*300[K]*ln(1e13)/(1.60218e-19[C])',0.7739,'V'],['sqrt(2*11.7*8.8542e-12[F/m]*0.7739[V]*1.1e-22[m^3]/(1.60218e-19[C]))',331.8,'nm'],['2*0.7739[V]/331.8[nm]',4.665,'MV/m']]},
ejercicios:[
{nivel:'base',p:'Un diodo ideal da 0,1 mA. Se sube el voltaje 120 mV, y cada 60 mV la corriente se multiplica por 10. ¿Cuántos mA da ahora?',calc:'0.1*10^2',r:10,u:'',pista:'Son dos pasos.',sol:r`$0,1\cdot10\cdot10=10\ud{mA}$.`},
{nivel:'base',p:'Una célula solar da 0,6 V. ¿Cuántas hay que poner en serie para llegar a 36 V?',calc:'36/0.6',r:60,u:'',pista:'En serie, los voltajes se suman.',sol:r`$\frac{36}{0,6}=60$, las que lleva una placa corriente.`},
{nivel:'intermedio',p:'¿Qué longitud de onda emite un led cuyo hueco es de 2,7 eV?',calc:'6.62607e-34[J*s]*2.99792e8[m/s]/2.7[eV]',r:459,u:'nm',pista:r`$\frac{1239,8}{E}$.`,sol:r`$\frac{1239,8}{2,7}=459\ud{nm}$, azul.`},
{nivel:'intermedio',p:'Una célula da 35 mA/cm² con luz e I₀ es de 10⁻¹² A/cm². ¿Qué voltaje tiene abierta, a 300 K?',calc:'8.617e-5[eV/K]*300[K]/(1.60218e-19[C])*ln(3.5e10)',r:0.628,u:'V',pista:r`$V_T\ln\frac{I_L}{I_0}$.`,sol:r`$0,02585\cdot\ln(3,5\cdot10^{10})=0,02585\cdot24,28=0,628\ud{V}$.`},
{nivel:'carrera',p:'¿Qué capacidad por área tiene una puerta con 2 nm de óxido de silicio (ε_r = 3,9), en mF/m²?',calc:'3.9*8.8542e-12[F/m]/2[nm]/(1e-3[F/m^2])',r:17.3,u:'',pista:r`$C_{ox}=\frac\varepsilon t$.`,sol:r`$\frac{3,453\cdot10^{-11}}{2\cdot10^{-9}}=0,0173\ud{F/m^2}=17,3\ud{mF/m^2}$.`},
{nivel:'carrera',p:'Un chip conmuta una capacidad total de 20 nF a 1,0 V y 3 GHz. ¿Cuánto consume?',calc:'20[nF]*(1[V])^2*3[GHz]',r:60,u:'W',pista:r`$CV^2f$.`,sol:r`$20\cdot10^{-9}\cdot1\cdot3\cdot10^9=60\ud{W}$. A $0,7\ud{V}$ serían $29$.`}],
errores:[
['Creer que en la unión se acumulan electrones y huecos','Es al revés: es la zona donde no queda ninguno.'],
['Pensar que una unión sin pila puede alimentar algo','En equilibrio, los contactos compensan el voltaje interno. Hace falta luz o calor.'],
['Suponer que un led de otro color lleva un plástico teñido','El color lo da el hueco de energía del semiconductor.'],
['Tratar el diodo como una resistencia','No cumple la ley de Ohm: su corriente crece de forma exponencial.']],
test:[
['base','¿Qué hace un diodo?',['Guarda carga','Deja pasar la corriente en un solo sentido','Aumenta el voltaje'],1,'Es una válvula.'],
['base','¿De qué depende el color de un led?',['Del hueco de energía del material','De la corriente','Del plástico que lo cubre'],0,'Cada material, su salto.'],
['base','¿Qué papel tiene la puerta de un transistor?',['Dar luz','Enfriarlo','Abrir o cerrar el paso de corriente'],2,'Como la llave de un grifo.'],
['intermedio','¿Qué le pasa a la zona sin portadores con la pila al revés?',['Se ensancha','Desaparece','Se llena de electrones'],0,r`$W\propto\sqrt{V_{bi}-V}$.`],
['intermedio','¿Por qué una célula de una unión no pasa del 33 %?',['Por el polvo','Porque el silicio es caro','Porque desaprovecha fotones pequeños y sobras de los grandes'],2,'Límite de Shockley y Queisser.'],
['intermedio','Un diodo de silicio se calienta con la misma corriente. ¿Qué hace su voltaje?',['Sube','Baja','No cambia'],1,'Unos 2 mV por kelvin.'],
['carrera','¿Por qué es fina la base de un transistor bipolar?',['Para que los electrones la crucen antes de recombinarse','Para ahorrar silicio','Para que se enfríe'],0,'Más fina que la longitud de difusión.'],
['carrera','¿Qué limita a 60 mV por década el corte de un MOSFET?',['El grosor del óxido','La luz ambiente','La distribución térmica de los electrones'],2,r`$\frac{k_BT}{e}\ln10$.`],
['carrera','¿Por qué se cambió el óxido de silicio por otro de más permitividad?',['Por ser más barato','Para tener la misma capacidad con una capa más gruesa','Para conducir mejor'],1,'Así se evita el túnel.']],
resumen:['En una unión p-n queda una franja sin portadores y con campo.',r`La corriente crece como $e^{\frac{eV}{k_BT}}$ en un sentido y casi no pasa en el otro.`,'Un led da luz con corriente; una célula solar, corriente con luz.','Un transistor es un interruptor gobernado por una puerta.','Los 60 mV por década son un límite del calor, no de la fabricación.'],
fuentes:[['OpenStax · Física universitaria, 9.7 Dispositivos semiconductores',OS+'9-7-dispositivos-semiconductores'],['Wikipedia · Unión PN',wiki('Uni%C3%B3n_PN')],['Wikipedia · Transistor de efecto de campo metal-óxido-semiconductor',wiki('Transistor_de_efecto_de_campo_metal-%C3%B3xido-semiconductor')],['Wikipedia · Célula fotoeléctrica',wiki('C%C3%A9lula_fotoel%C3%A9ctrica')]]
})

ampliar('F14.09',{
minutos:50,
pregunta:'¿Por qué un imán atrae un clip y no una moneda de cobre?',
clave:r`Cada electrón es un imán diminuto. En el cobre van por parejas que se anulan. En el hierro quedan varios sueltos en cada átomo, y además los vecinos prefieren apuntar hacia el mismo lado. Ese acuerdo no es magnético: sale de la repulsión eléctrica y del principio de exclusión. Cuando billones de átomos se ponen de acuerdo, tienes un imán.`,
objetivos:['Distinguir diamagnetismo, paramagnetismo y ferromagnetismo.','Calcular la imanación de un material.','Leer un ciclo de histéresis.','Explicar el origen cuántico del orden magnético.'],
requiere:['F11.07','F13.08','F13.10','F08.10'],
abre:['F14.10','Q09.06'],
matematicas:[
{t:'Comparar energía y agitación',p:[
r`Un imán atómico en un campo gana una energía $\mu B$ si se alinea. El calor lo agita con $k_BT$. Lo que importa es el **cociente** $\frac{\mu B}{k_BT}$: si es pequeño, casi no hay orden.`]},
{nivel:'intermedio',t:'Tangente hiperbólica',p:[
r`$\operatorname{tgh}x=\frac{e^x-e^{-x}}{e^x+e^{-x}}$ va de $-1$ a $1$. Para $x$ pequeño vale casi $x$, y para $x$ grande se queda en $1$. Describe la media de algo que solo puede valer $+1$ o $-1$ con pesos $e^{x}$ y $e^{-x}$.`]}],
niveles:{
base:[
{t:'Tres maneras de responder a un imán',p:[
{tabla:{cab:['Tipo','Qué hace','Ejemplos'],filas:[['Diamagnético','Se aparta, muy poco','Agua, cobre, grafito, tú'],['Paramagnético','Se acerca, muy poco','Aluminio, oxígeno, titanio'],['Ferromagnético','Se pega con fuerza','Hierro, níquel, cobalto']]}},
'Todo responde algo. Con un campo muy fuerte se ha hecho **levitar una rana**, que es casi toda agua. Pero en la vida corriente solo se nota el tercer grupo, y es corto. El aluminio de una lata, el oro o el acero de muchas cazuelas no se pegan. Las monedas de 1, 2 y 5 céntimos sí: por dentro son de acero.']},
{t:'El acuerdo entre vecinos',p:[
'Cada electrón es un imán pequeñísimo. Casi siempre van de dos en dos, uno hacia arriba y otro hacia abajo, y se anulan. En el hierro hay electrones sin pareja, y los átomos vecinos prefieren apuntar hacia el mismo lado.',
'Entonces, ¿por qué un clavo no es un imán? Porque el acuerdo es por barrios, los **dominios**. Dentro de cada uno todos apuntan igual, pero cada barrio tira hacia un lado. Al acercar un imán, los barrios bien orientados crecen a costa de los demás y el clavo se vuelve un imán.',
{figura:(()=>{
  // Dominios en un clavo: sin campo, cada uno hacia un lado; con campo, casi todos a la derecha.
  const pz=[],cuadro=(x0,A,t)=>{A.forEach((a,k)=>{const i=k%3,j=(k-i)/3,x=x0+70*i,y=20+55*j;pz.push(['trazo',`M${x} ${y}h70v55h-70z`,{color:'var(--gris)'}]);const c=22*Math.cos(a),s=22*Math.sin(a);pz.push(['flecha',x+35-c,y+27+s,x+35+c,y+27-s,'',{color:Math.cos(a)>.6?'var(--c2)':'var(--c1)'}])});pz.push(['texto',x0+105,205,t])}
  cuadro(40,[1.4,-2.6,.2,3,-.8,2,-1.7,.9,-2.2],'sin campo'),cuadro(310,[.3,-.2,.1,0,-.3,.2,-.1,.25,-.15],'cerca de un imán')
  return esquema({alto:215,titulo:'Dominios magnéticos',piezas:pz})
})(),pie:'Cada recuadro es un dominio, con billones de átomos.'}]},
{t:'Estropear un imán',p:[
'Hay dos maneras. Con **golpes**, los dominios se desordenan. Con **calor**, la agitación gana al acuerdo entre vecinos. En el hierro ocurre de repente a 770 grados, la **temperatura de Curie**. Al enfriarse vuelve a haber dominios, pero cada uno hacia un lado.',
'Las rocas volcánicas guardan al enfriarse la dirección del campo de la Tierra. Leyéndolas se descubrió que el campo se ha invertido cientos de veces y que los continentes se mueven.']}],
intermedio:[
{t:'Imanación y susceptibilidad',p:[
r`La **imanación** $M$ es el momento magnético por unidad de volumen. En muchos materiales es proporcional al campo, $M=\chi H$, con $B=\mu_0(H+M)$.`,
{tabla:{cab:['Material',r`Susceptibilidad $\chi$`],filas:[['Bismuto',r`$-1,7\cdot10^{-4}$`],['Agua',r`$-9\cdot10^{-6}$`],['Aluminio',r`$2,2\cdot10^{-5}$`],['Hierro','Miles, y depende de su historia'],['Superconductor',r`$-1$`]]}},
r`La unidad natural es el **magnetón de Bohr**, $\mu_B=\frac{e\hbar}{2m}=9,274\cdot10^{-24}\ud{J/T}$ ([[F13.08]]).`]},
{t:'Paramagnetismo: la ley de Curie',p:[
r`Con $n$ imanes independientes de espín $\frac12$ por unidad de volumen,`,
{f:r`M=n\mu\operatorname{tgh}\frac{\mu B}{k_BT}\;\approx\;\frac{n\mu^2B}{k_BT}`},
r`A un tesla y temperatura ambiente, $\frac{\mu_BB}{k_BT}=0,002$. Solo se alinea un $0,2\ud{\%}$. La susceptibilidad va como $\frac CT$, la **ley de Curie**, y sirve de termómetro cerca del cero absoluto.`]},
{t:'Ferromagnetismo e histéresis',p:[
r`Por debajo de $T_C$ hay imanación sin campo. Al subir y bajar $H$, $M$ sigue caminos distintos, el **ciclo de histéresis**. Quedan dos números: la **remanencia**, lo que guarda sin campo, y el **campo coercitivo**, el que hace falta para borrarla.`,
{lista:['**Blandos**, de ciclo estrecho: hierro con silicio para transformadores. El área del ciclo es la energía que se pierde en cada vuelta.','**Duros**, de ciclo ancho: neodimio, hierro y boro, para motores y altavoces.']},
{tabla:{cab:['Material','Temperatura de Curie'],filas:[['Cobalto','1388 K'],['Hierro','1043 K'],['Níquel','627 K'],['Gadolinio','293 K']]}}]}],
carrera:[
{t:'El canje no es magnético',p:[
r`Dos imanes atómicos a distancia interatómica tienen una energía magnética de décimas de kelvin. El hierro aguanta hasta $1043\ud{K}$: la fuerza es otra. Dos electrones con espines paralelos tienen función espacial antisimétrica, se evitan ([[F13.10]]) y ahorran repulsión eléctrica. Heisenberg lo resumió en $1928$:`,
{f:r`H=-J\sum_{\langle i,j\rangle}\vec S_i\cdot\vec S_j-g\mu_B\vec B\cdot\sum_i\vec S_i`},
r`Con $J>0$, ferromagnetismo. Con $J<0$, los vecinos se alternan: **antiferromagnetismo**, como en el óxido de manganeso, donde el acuerdo pasa a través del oxígeno (supercanje). Louis Néel lo propuso y los neutrones lo confirmaron: aparecen picos de una celda el doble de grande. En un **ferrimagneto**, como la magnetita, los dos grupos no se compensan.`]},
{t:'Campo medio y lo que se le escapa',p:[
r`Sustituyendo a los $z$ vecinos por su media, para espín $S$,`,
{f:r`k_BT_C=\frac{2zJS(S+1)}{3}\qquad\qquad\chi=\frac{C}{T-T_C}`},
r`Acierta en la forma, la ley de **Curie y Weiss**, y exagera $T_C$. Cerca de $T_C$, $M\propto(T_C-T)^\beta$ con $\beta\approx0,35$ en el hierro, no $\frac12$ ([[F08.10]]). En frío, lo primero que se excita son **ondas de espín**, los **magnones**, con $\hbar\omega\propto k^2$. Quitan imanación como $T^{3/2}$, la ley de Bloch. En dos dimensiones serían tantos que destruirían el orden, salvo que haya una dirección preferida.`]},
{t:'Metales: el criterio de Stoner',p:[
r`En el hierro, los electrones que dan el magnetismo son los mismos que conducen. Su momento es de $2,22\,\mu_B$ por átomo, que no es entero. Pasar electrones de la banda «abajo» a la «arriba» cuesta energía cinética y ahorra repulsión. Compensa si $I\,g(E_F)>1$, con $I$ la integral de canje y $g$ la densidad de estados por espín. Se cumple en hierro, cobalto y níquel, y se queda muy cerca en el paladio.`]},
{t:'Por qué hay dominios',p:[
r`Un solo dominio llena de campo el exterior, y eso cuesta $\frac{B^2}{2\mu_0}$ por unidad de volumen. Dividirse lo ahorra, a cambio de crear **paredes**. En una pared el espín gira poco a poco: el canje $A$ la quiere ancha y la anisotropía $K$, que fija las direcciones cómodas, estrecha. El equilibrio da`,
{f:r`\delta=\pi\sqrt{\frac AK}`},
r`unos $60\ud{nm}$ en el hierro. Una partícula menor que eso es un solo dominio. Y si además $KV$ no llega a unas $40\,k_BT$, el calor le da la vuelta: es **superparamagnética**. Fija el tamaño mínimo de un bit en un disco duro.`]}]},
formulas:[
{n:'Magnetón de Bohr',f:r`\mu_B=\frac{e\hbar}{2m}`,d:r`$9,274\cdot10^{-24}\ud{J/T}$.`},
{n:'Paramagneto de espín 1/2',f:r`M=n\mu\operatorname{tgh}\frac{\mu B}{k_BT}`,d:'Imanes independientes.'},
{n:'Ley de Curie',f:r`\chi=\frac{\mu_0n\mu^2}{k_BT}`,d:r`Espín $\frac12$ y campo débil.`},
{n:'Curie-Weiss',f:r`\chi=\frac{C}{T-T_C}`,d:r`Ferromagneto por encima de $T_C$.`},
{n:'Campo medio',f:r`k_BT_C=\frac{2zJS(S+1)}{3}`,d:r`$z$ vecinos; sobrestima $T_C$.`},
{n:'Pared de dominio',f:r`\delta=\pi\sqrt{\frac AK}`,d:'Canje frente a anisotropía.'}],
ejemplo:{t:'¿Qué alinea al hierro?',p:[
r`Cada átomo de hierro tiene $2,22\,\mu_B$, hay $8,49\cdot10^{28}$ por metro cúbico y los vecinos están a $0,248\ud{nm}$. ¿Cuánto vale la imanación máxima? ¿Basta la fuerza entre imanes para explicar $T_C=1043\ud{K}$?`,
{pasos:[
['Un átomo',r`$\mu=2,22\cdot9,274\cdot10^{-24}=2,06\cdot10^{-23}\ud{J/T}$.`],
['Todos alineados',r`$M=8,49\cdot10^{28}\cdot2,06\cdot10^{-23}=1,75\cdot10^6\ud{A/m}$.`],
['Campo',r`$\mu_0M=2,20\ud{T}$.`],
['Energía magnética',r`$\frac{\mu_0}{4\pi}\frac{\mu^2}{r^3}=10^{-7}\cdot\frac{(2,06\cdot10^{-23})^2}{1,525\cdot10^{-29}}=2,78\cdot10^{-24}\ud{J}$.`],
['En kelvin',r`$\frac{2,78\cdot10^{-24}}{1,381\cdot10^{-23}}=0,20\ud{K}$.`]]}],
fin:['La fuerza entre imanes solo ordenaría el hierro por debajo de unas décimas de kelvin. Falta un factor de varios miles, y lo pone la repulsión eléctrica, a través del principio de exclusión.'],
comprueba:[['4e-7[H/m]*pi*8.49e28[1/m^3]*2.22*9.274e-24[J/T]',2.197,'T'],['1e-7[H/m]*(2.22*9.274e-24[J/T])^2/(0.248[nm])^3/(1.380649e-23[J/K])',0.2013,'K']]},
ejercicios:[
{nivel:'base',p:'El hierro pierde su imanación a 770 °C y un horno de cocina llega a 250 °C. ¿Cuántos grados faltan?',calc:'770-250',r:520,u:'',pista:'Resta.',sol:r`$770-250=520$ grados. Un imán de hierro aguanta el horno; muchos de neodimio, no.`},
{nivel:'base',p:'Un trozo tiene 800 dominios iguales: 500 apuntan a la derecha y 300 a la izquierda. ¿Qué parte de la imanación máxima tiene, en tanto por ciento?',calc:'(500-300)/800',r:25,u:'%',pista:'Resta los que se anulan.',sol:r`$\frac{500-300}{800}=25\ud{\%}$.`},
{nivel:'intermedio',p:'¿Qué alineación media tienen espines de un magnetón de Bohr a 1 K y 1 T, en tanto por ciento?',calc:'tanh(9.274e-24[J/T]*1[T]/(1.380649e-23[J/K]*1[K]))',r:58.6,u:'%',pista:r`$\operatorname{tgh}\frac{\mu B}{k_BT}$.`,sol:r`$\operatorname{tgh}0,6717=0,586=58,6\ud{\%}$.`},
{nivel:'intermedio',p:'Un núcleo de transformador de 2 kg pierde 0,025 J por kilo en cada ciclo. ¿Qué potencia se va en calor a 50 Hz?',calc:'2*0.025[J]*50[Hz]',r:2.5,u:'W',pista:'Energía por ciclo por ciclos por segundo.',sol:r`$2\cdot0,025\cdot50=2,5\ud{W}$.`},
{nivel:'carrera',p:'¿Qué anchura tiene una pared de dominio en el hierro, con A = 2,0·10⁻¹¹ J/m y K = 4,8·10⁴ J/m³?',calc:'pi*sqrt(2e-11[J/m]/4.8e4[J/m^3])',r:64.1,u:'nm',pista:r`$\pi\sqrt{\frac AK}$.`,sol:r`$\pi\sqrt{4,17\cdot10^{-16}}=6,41\cdot10^{-8}\ud{m}=64,1\ud{nm}$.`},
{nivel:'carrera',p:'Un ferromagneto cúbico simple (z = 6) de espín 1/2 tiene T_C = 100 K en campo medio. ¿Cuánto vale J?',calc:'3*1.380649e-23[J/K]*100[K]/(2*6*0.75)',r:2.87,u:'meV',pista:r`$S(S+1)=\frac34$.`,sol:r`$J=\frac{3k_BT_C}{2zS(S+1)}=\frac{300}{9}\cdot0,08617=2,87\ud{meV}$.`}],
errores:[
['Creer que todos los metales se pegan a un imán','Solo unos pocos. El cobre, el oro y el aluminio, no.'],
['Pensar que un clavo sin imanar tiene átomos desordenados','Están ordenados por dominios. Lo que se compensa son los dominios.'],
['Atribuir el orden a la fuerza entre imanes atómicos','Es miles de veces demasiado débil. Es el canje.'],
['Creer que partir un imán separa los polos','Salen dos imanes completos.']],
test:[
['base','¿Qué es un dominio magnético?',['Una zona con todos sus átomos apuntando igual','El polo norte del imán','La zona de alrededor del imán'],0,'Un barrio de acuerdo.'],
['base','¿Qué le pasa al hierro por encima de la temperatura de Curie?',['Se funde','Se vuelve un imán más fuerte','Deja de ser ferromagnético'],2,'La agitación gana.'],
['base','¿Por qué flota una rana en un campo enorme?',['Porque lleva hierro en la sangre','Porque su agua es diamagnética','Porque pesa poco'],1,'El agua se aparta del campo.'],
['intermedio','¿Cómo cambia la susceptibilidad de un paramagneto al duplicar la temperatura?',['Se duplica','No cambia','Se reduce a la mitad'],2,'Ley de Curie.'],
['intermedio','¿Qué conviene para el núcleo de un transformador?',['Un ciclo de histéresis estrecho','Un ciclo ancho','Un material diamagnético'],0,'Menos área, menos pérdidas.'],
['intermedio','¿Qué es el campo coercitivo?',['El que satura el material','El que hace falta para borrar la imanación','El que queda al apagar'],1,'Alto en los imanes permanentes.'],
['carrera','¿De dónde sale la interacción de canje?',['De la gravedad','De la fuerza entre imanes','De la repulsión eléctrica y la exclusión'],2,'Los espines paralelos se evitan.'],
['carrera','¿Cómo cae la imanación de un ferromagneto en frío?',['Como $T^{3/2}$','Como $T^3$','De forma exponencial'],0,'Los magnones, ley de Bloch.'],
['carrera','¿Qué pasa con los vecinos si $J<0$?',['Se alinean','Se alternan','Se desacoplan'],1,'Antiferromagnetismo.']],
resumen:['Todo material responde a un imán; los ferromagnéticos, con fuerza.','En el hierro los átomos se ponen de acuerdo por dominios.','El orden desaparece en la temperatura de Curie.',r`Un paramagneto sigue $\chi\propto\frac1T$.`,'El canje nace de la repulsión eléctrica y del principio de exclusión.'],
fuentes:[['Wikipedia · Ferromagnetismo',wiki('Ferromagnetismo')],['Wikipedia · Paramagnetismo',wiki('Paramagnetismo')],['Wikipedia · Dominio magnético',wiki('Dominio_magn%C3%A9tico')],['OpenStax · Física universitaria, 8.2 Momento dipolar magnético orbital del electrón',OS+'8-2-momento-dipolar-magnetico-orbital-del-electron']]
})

ampliar('F14.10',{
minutos:55,
pregunta:'¿Puede una corriente dar vueltas durante años sin pila?',
clave:r`En un **superconductor**, sí. Por debajo de cierta temperatura, los electrones forman parejas y todas se mueven como una sola onda. La resistencia no es pequeña: es **cero**. Además, el material expulsa el campo magnético, y por eso un imán flota encima. Los grandes imanes de los hospitales funcionan así, sumergidos en helio líquido.`,
objetivos:['Describir las dos propiedades que definen un superconductor.','Calcular la penetración del campo y el hueco de energía.','Distinguir los tipos I y II.','Explicar la teoría BCS y el efecto Josephson.'],
requiere:['F14.05','F14.09','F13.10'],
abre:['F15.08','F17.07'],
matematicas:[
{t:'Apagarse poco a poco',p:[
r`Una cantidad que cae como $e^{-x/\lambda}$ se queda en el $37\ud{\%}$ tras una distancia $\lambda$, en el $14\ud{\%}$ tras dos y en el $5\ud{\%}$ tras tres. $\lambda$ es la profundidad típica.`]},
{nivel:'carrera',t:'Una exponencial que no se deja aproximar',p:[
r`La función $e^{-1/x}$ vale cero en $x=0$, y también todas sus derivadas. Por eso ningún desarrollo en potencias de $x$ la encuentra, aunque se sumen infinitos términos. Es la razón matemática de que la superconductividad tardara en entenderse $46$ años.`]}],
niveles:{
base:[
{t:'Cero de verdad',p:[
'En 1911, en Leiden, Heike Kamerlingh Onnes enfriaba mercurio con helio líquido, que solo sabía fabricar su laboratorio. Esperaba ver bajar la resistencia poco a poco. A 4,2 kelvin, 269 grados bajo cero, desapareció de golpe.',
{figura:grafica({x:[0,10],y:[0,1.2],ejeX:'temperatura (K)',ejeY:'resistencia (relativa)',titulo:'Resistencia de un metal corriente y de un superconductor',series:[{f:t=>.35+.0065*t*t,nombre:'metal corriente'},{puntos:[[0,0],[4.15,0],[4.2,.35],...Array.from({length:30},(_,i)=>{const t=4.2+(i+1)*5.8/30;return [t,.35+.0068*(t*t-4.2*4.2)]})],nombre:'mercurio'}]}),pie:'Dibujo esquemático. El mercurio pierde toda la resistencia de golpe.'},
'¿Cómo se sabe que es cero y no muy poco? Se pone en marcha una corriente en un anillo y se quita la pila. En un cable de cobre se apagaría en una fracción de segundo. En el anillo superconductor ha seguido durante años sin que los aparatos notaran ninguna caída.']},
{t:'El imán que flota',p:[
'Un superconductor no deja entrar el campo magnético. Si está dentro cuando se enfría, lo **expulsa**. En su superficie aparecen corrientes que fabrican el campo contrario, y empujan al imán. Es el **efecto Meissner**. Y es más que no tener resistencia: un conductor perfecto conservaría el campo que ya tuviera, no lo echaría.']},
{t:'Para qué se usa, y por qué no está en todas partes',p:[
{lista:['**Resonancias de hospital.** Un imán de 1,5 o 3 teslas, encendido años sin gastar luz en la corriente.','**Aceleradores.** El LHC guía sus protones con más de mil imanes superconductores.','**Trenes.** El maglev japonés ha pasado de 600 kilómetros por hora.','**Medir el cerebro.** Detectores capaces de notar el campo de las neuronas.']},
'El problema es el frío. Hace falta helio líquido, a 4 kelvin, caro y escaso. En 1986 se descubrieron unas cerámicas que aguantan más, algunas por encima de 77 kelvin, la temperatura del nitrógeno líquido, que cuesta como la leche. Pero son quebradizas y difíciles de hacer en cables. Uno que funcione a temperatura ambiente y sin apretarlo con presiones enormes sigue siendo un sueño. Se ha anunciado varias veces, y hasta ahora no ha resistido la comprobación.']}],
intermedio:[
{t:'Lo que lo destruye',p:[
r`Tres cosas: temperatura, campo y corriente. Por debajo de $T_c$, el campo crítico sigue aproximadamente`,
{f:r`B_c(T)=B_c(0)\left[1-\left(\frac{T}{T_c}\right)^2\right]`},
{tabla:{cab:['Material',r`$T_c$`,'Nota'],filas:[['Aluminio','1,2 K','Bits cuánticos'],['Mercurio','4,15 K','El primero'],['Plomo','7,2 K','Tipo I'],['Niobio-titanio','9,2 K','Cables de resonancias'],['Diboruro de magnesio','39 K','Descubierto en 2001'],['YBCO','92 K','Supera al nitrógeno líquido'],['Hidruro de lantano','250 K','A 170 GPa, más de un millón de atmósferas']]}}]},
{t:'La capa de London',p:[
r`El campo no muere en la superficie, sino en una capa fina, $B=B_0e^{-x/\lambda}$, con`,
{f:r`\lambda=\sqrt{\frac{m}{\mu_0ne^2}}`},
'de decenas de nanómetros. Por ella circulan las corrientes que apantallan. Una lámina más fina que esa capa no consigue expulsar el campo.']},
{t:'Tipo I y tipo II',p:[
r`Los de **tipo I**, casi todos los elementos puros, pierden la superconductividad de golpe a campos de centésimas de tesla: no sirven para hacer imanes. Los de **tipo II** hacen un trato. A partir de un primer campo crítico dejan entrar el campo en hilos finísimos, los **vórtices**, cada uno con un cuanto de flujo`,
{f:r`\Phi_0=\frac{h}{2e}=2,068\cdot10^{-15}\ud{Wb}`},
r`y siguen siendo superconductores entre ellos hasta decenas de teslas. Si los vórtices se mueven, gastan energía y aparece resistencia. Se los sujeta con defectos ([[F14.03]]). Ese anclaje es lo que mantiene a un imán colgado, quieto, debajo de un YBCO.`]}],
carrera:[
{t:'Las parejas de Cooper',p:[
r`Un electrón atrae a los iones a su paso. Como son lentos, la deformación dura, y otro electrón la aprovecha: los **fonones** crean una atracción débil. La prueba es el **efecto isotópico**, $T_c\propto\frac{1}{\sqrt M}$: cambia el neutrón, cambia $T_c$. En $1956$, Cooper demostró que junto a una esfera de Fermi llena **cualquier** atracción, por pequeña que sea, liga a dos electrones de momentos y espines opuestos.`,
r`La pareja es enorme, de decenas a cientos de nanómetros, y en su volumen caben los centros de un millón de otras. Hay que tratarlas todas a la vez. Lo hicieron Bardeen, Cooper y Schrieffer (**BCS**) en $1957$:`,
{f:r`k_BT_c=1,13\,\hbar\omega_D\,e^{-\frac{1}{N(0)V}}\qquad\qquad\Delta(0)=1,764\,k_BT_c`},
r`$N(0)$ es la densidad de estados y $V$, la atracción. Se abre un **hueco** $2\Delta$: no hay excitaciones de poca energía, y un choque débil no puede romper una pareja ni frenar al conjunto. Se ve con luz de microondas y con túnel, y en el calor específico, que cae como $e^{-\Delta/k_BT}$.`]},
{t:'Una onda del tamaño del imán',p:[
r`Ginzburg y Landau describieron el estado con una sola función compleja, $\psi=|\psi|e^{i\varphi}$, con carga $2e$. La corriente es`,
{f:r`\vec J=\frac{2e}{m^*}|\psi|^2\left(\hbar\nabla\varphi-2e\vec A\right)`},
r`Como $\psi$ tiene que volver a su valor al dar una vuelta, la fase cambia $2\pi n$, y el flujo que atraviesa un anillo grueso es $n\Phi_0$. Hay dos longitudes, $\lambda$ y la de coherencia $\xi$, lo que tarda $\psi$ en recuperarse. Si $\frac\lambda\xi>\frac{1}{\sqrt2}$, la frontera entre normal y superconductor tiene energía negativa, y conviene multiplicarla: tipo II (Abrikosov). El segundo campo crítico es $B_{c2}=\frac{\Phi_0}{2\pi\xi^2}$, cuando los núcleos de los vórtices se tocan.`,
r`El fotón adquiere masa dentro de un superconductor: por eso el campo tiene alcance $\lambda$. Anderson lo señaló en $1962$. La misma idea, aplicada al vacío, es el mecanismo de **Higgs** ([[F15.10]]).`]},
{t:'El efecto Josephson',p:[
r`Dos superconductores separados por un aislante de un nanómetro. Las parejas pasan por túnel, y la corriente depende de la diferencia de fase:`,
{f:r`I=I_c\operatorname{sen}\delta\qquad\qquad\frac{\dd\delta}{\dd t}=\frac{2eV}{\hbar}`},
r`Sin voltaje, hay corriente. Con voltaje constante, la corriente **oscila** a $\frac{2e}{h}=483,6\ud{GHz}$ por milivoltio. Como solo intervienen constantes, el voltio se realiza en todo el mundo contando oscilaciones. Dos uniones en un anillo forman un **SQUID**, sensible a millonésimas de $\Phi_0$. Y una unión en un circuito resonante da niveles desiguales, los dos primeros de los cuales son el bit de muchos ordenadores cuánticos.`,
r`Los **cupratos**, como el YBCO, nacen al dopar un aislante de Mott antiferromagnético. Hay parejas de $2e$, pero su función cambia de signo al girar $90\ud{°}$ (onda $d$), y la causa no parecen ser los fonones. Cuarenta años después no hay una teoría aceptada. En los hidruros a presión sí: son BCS con fonones de hidrógeno, rapidísimos.`]}]},
formulas:[
{n:'Campo crítico',f:r`B_c(T)=B_c(0)\left[1-\left(\frac{T}{T_c}\right)^2\right]`,d:'Ley empírica, tipo I.'},
{n:'Penetración de London',f:r`\lambda=\sqrt{\frac{m}{\mu_0ne^2}}`,d:r`$n$, electrones superconductores.`},
{n:'Cuanto de flujo',f:r`\Phi_0=\frac{h}{2e}`,d:r`$2,068\cdot10^{-15}\ud{Wb}$.`},
{n:'Hueco BCS',f:r`\Delta(0)=1,764\,k_BT_c`,d:'Acoplamiento débil.'},
{n:'Temperatura crítica BCS',f:r`k_BT_c=1,13\,\hbar\omega_De^{-\frac{1}{N(0)V}}`,d:'No se puede obtener con perturbaciones.'},
{n:'Josephson',f:r`f=\frac{2eV}{h}`,d:r`$483,6\ud{GHz}$ por milivoltio.`},
{n:'Segundo campo crítico',f:r`B_{c2}=\frac{\Phi_0}{2\pi\xi^2}`,d:r`$\xi$, longitud de coherencia.`}],
ejemplo:{t:'El aluminio de un ordenador cuántico',p:[
r`El aluminio tiene $T_c=1,18\ud{K}$ y temperatura de Debye $428\ud{K}$. ¿Qué frecuencia de microondas rompe sus parejas? ¿Cuánto vale $N(0)V$? ¿Qué campo soporta a $0,59\ud{K}$ si $B_c(0)=10,5\ud{mT}$?`,
{pasos:[
['Hueco',r`$\Delta=1,764\cdot0,08617\cdot1,18=0,179\ud{meV}$.`],
['Romper una pareja',r`$2\Delta=0,359\ud{meV}$, y $f=\frac{2\Delta}{h}=86,7\ud{GHz}$.`],
['Acoplamiento',r`$\ln\frac{1,13\cdot428}{1,18}=6,02$, y $N(0)V=0,166$.`],
['Campo',r`$10,5\cdot(1-0,25)=7,9\ud{mT}$.`]]}],
fin:['Los bits cuánticos de aluminio trabajan a unos 5 GHz, muy por debajo de los 87 que romperían las parejas, y a centésimas de kelvin, para que el calor tampoco lo haga. Un acoplamiento de 0,17 basta: por la exponencial, la temperatura crítica es 400 veces menor que la de Debye.'],
comprueba:[['2*1.764*1.380649e-23[J/K]*1.18[K]/(6.62607e-34[J*s])',86.74,'GHz'],['1/ln(1.13*428/1.18)',0.1662,''],['10.5[mT]*(1-(0.59/1.18)^2)',7.875,'mT']]},
ejercicios:[
{nivel:'base',p:'Un superconductor deja de serlo a 92 K y el nitrógeno líquido está a 77 K. ¿Cuántos kelvin de margen hay?',calc:'92-77',r:15,u:'',pista:'Resta.',sol:r`$92-77=15\ud{K}$.`},
{nivel:'base',p:'Un imán de cobre gasta 20 kW las 24 horas. Uno superconductor, 5 kW en refrigeración. ¿Cuántos kWh se ahorran al día?',calc:'(20-5)*24',r:360,u:'',pista:'Potencia por horas.',sol:r`$15\cdot24=360\ud{kWh}$.`},
{nivel:'intermedio',p:'El plomo tiene T_c = 7,2 K y B_c(0) = 80 mT. ¿Qué campo aguanta a 4,2 K?',calc:'80[mT]*(1-(4.2/7.2)^2)',r:52.8,u:'mT',pista:'Ley del campo crítico.',sol:r`$80\cdot(1-0,3403)=52,8\ud{mT}$.`},
{nivel:'intermedio',p:'¿Cuánto penetra el campo si hay 10²⁹ electrones superconductores por metro cúbico?',calc:'sqrt(9.1094e-31[kg]/(4e-7[H/m]*pi*1e29[1/m^3]*(1.60218e-19[C])^2))',r:16.8,u:'nm',pista:'Longitud de London.',sol:r`$\sqrt{\frac{9,109\cdot10^{-31}}{3,226\cdot10^{-15}}}=1,68\cdot10^{-8}\ud{m}=16,8\ud{nm}$.`},
{nivel:'carrera',p:'Una unión Josephson recibe 20 μV. ¿A qué frecuencia oscila su corriente?',calc:'2*1.602177e-19[C]*20[μV]/(6.62607e-34[J*s])',r:9.67,u:'GHz',pista:r`$483,6\ud{GHz}$ por milivoltio.`,sol:r`$0,020\cdot483,6=9,67\ud{GHz}$.`},
{nivel:'carrera',p:'¿Qué campo destruye un superconductor de tipo II con una longitud de coherencia de 3,6 nm?',calc:'2.067834e-15[Wb]/(2*pi*(3.6[nm])^2)',r:25.4,u:'T',pista:r`$B_{c2}=\frac{\Phi_0}{2\pi\xi^2}$.`,sol:r`$\frac{2,068\cdot10^{-15}}{8,143\cdot10^{-17}}=25,4\ud{T}$. Es parecido al de la aleación de niobio y estaño.`}],
errores:[
['Pensar que un superconductor es solo un conductor muy bueno','Además expulsa el campo. Un conductor perfecto lo dejaría como estaba.'],
['Creer que los buenos conductores son los mejores superconductores','El cobre y la plata no lo son a ninguna temperatura medida. Chocar poco con fonones es justo lo contrario de lo que hace falta.'],
['Imaginar la pareja como una bolita','Mide cientos de átomos, y se solapa con millones de otras.'],
['Suponer que soporta cualquier corriente','Por encima de la corriente crítica vuelve la resistencia, y se calienta de golpe.']],
test:[
['base','¿Qué dos cosas definen un superconductor?',['Brillo y dureza','Resistencia cero y expulsión del campo','Peso y temperatura'],1,'El efecto Meissner es tan importante como la resistencia.'],
['base','¿Por qué flota un imán sobre un superconductor?',['Por el aire frío','Porque no pesa','Por corrientes que crean el campo contrario'],2,'Circulan por la superficie.'],
['base','¿Qué ventaja tiene pasar de 77 K?',['Basta nitrógeno líquido para enfriar','El material es más duro','Aguanta más voltaje'],0,'Es mucho más barato que el helio.'],
['intermedio','¿Por qué se usan superconductores de tipo II en los imanes?',['Porque pesan menos','Porque son imanes de por sí','Porque siguen funcionando con campos muy altos'],2,'El campo entra en vórtices.'],
['intermedio','¿Para qué se añaden defectos a un cable superconductor?',['Para sujetar los vórtices','Para subir la temperatura crítica','Para abaratarlo'],0,'Un vórtice que se mueve gasta energía.'],
['intermedio','¿Qué carga aparece en el cuanto de flujo?',['$e$','$2e$','$3e$'],1,'La prueba de que van por parejas.'],
['carrera','¿Qué demuestra el efecto isotópico?',['Que intervienen los neutrones libres','Que la masa de los iones, y por tanto los fonones, cuenta','Que hay vórtices'],1,r`$T_c\propto M^{-1/2}$.`],
['carrera','¿Por qué no se obtiene $T_c$ con perturbaciones?',['Porque depende de $e^{-1/N(0)V}$','Porque hay demasiados electrones','Porque la atracción es enorme'],0,'Todas sus derivadas se anulan en cero.'],
['carrera','Una unión Josephson con voltaje constante da una corriente…',['constante','nula','que oscila'],2,r`A $\frac{2eV}{h}$.`]],
resumen:['Un superconductor no tiene resistencia y expulsa el campo magnético.','Lo destruyen la temperatura, el campo y la corriente.','Los de tipo II dejan entrar vórtices y sirven para hacer imanes.',r`BCS: parejas unidas por fonones, con un hueco $\Delta=1,764\,k_BT_c$.`,r`Josephson: $f=\frac{2eV}{h}$, la base del voltio.`],
fuentes:[['OpenStax · Física universitaria, 9.8 Superconductividad',OS+'9-8-superconductividad'],['Wikipedia · Superconductividad',wiki('Superconductividad')],['Wikipedia · Teoría BCS',wiki('Teor%C3%ADa_BCS')],['Wikipedia · Efecto Josephson',wiki('Efecto_Josephson')],['Drozdov y otros (2019), superconductividad a 250 K en hidruro de lantano (en inglés)','https://arxiv.org/abs/1812.01561']]
})
