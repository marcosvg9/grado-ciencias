// Bloque Q01 · Estructura atómica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q01.01',{
minutos:55,
pregunta:'¿Cómo se descubrió que el átomo está casi vacío si nadie podía verlo?',
clave:r`Disparándole. En 1909 se lanzaron partículas alfa contra una lámina de oro. Casi todas pasaban, pero unas pocas rebotaban. Solo se explica si la carga positiva y casi toda la masa están reunidas en un **núcleo** diminuto, unas diez mil veces menor que el átomo.`,
objetivos:['Relacionar las leyes de las combinaciones químicas con la idea de átomo.','Explicar qué experimento obligó a cambiar cada modelo.','Calcular cargas elementales y distancias de máxima aproximación.','Usar la fórmula de dispersión de Rutherford y decir por qué su átomo no podía ser estable.'],
requiere:['F01.02'],
abre:['Q01.02','Q01.03'],
matematicas:[
{t:'Razones entre números enteros',p:[
r`Dos cantidades están en razón sencilla si su cociente es una fracción de números pequeños, como $\frac{2}{1}$ o $\frac{3}{2}$. Con masas de $32$ y $16$ gramos la razón es $2:1$. En un experimento nunca sale exacta: $1,98$ se lee como $2$.`]},
{nivel:'carrera',t:'Sección eficaz',p:[
r`Es el área que ofrece un blanco. Si se lanza una lluvia uniforme de partículas, el número que se desvía hacia una dirección es proporcional a un área, $\dd\sigma$. Dividida por el ángulo sólido en el que se recogen, $\frac{\dd\sigma}{\dd\Omega}$ se llama sección eficaz diferencial y se mide en metros cuadrados por estereorradián.`]}],
niveles:{
base:[
{t:'Dalton: la materia se combina por unidades',p:[
'A finales del siglo XVIII se sabía pesar bien. De esas pesadas salieron tres leyes.',
{tabla:{cab:['Ley','Qué dice','Ejemplo'],filas:[['Conservación de la masa','La masa total no cambia en una reacción','Lavoisier, en recipientes cerrados'],['Proporciones definidas','Un compuesto tiene siempre la misma composición','El agua lleva 8 g de oxígeno por cada gramo de hidrógeno'],['Proporciones múltiples','Si dos elementos forman varios compuestos, las masas de uno que se unen a una masa fija del otro guardan una razón sencilla','12 g de carbono se unen a 16 g de oxígeno en el CO y a 32 g en el CO_{2}']]}},
'Dalton propuso en 1803 una explicación: cada elemento está hecho de **átomos** iguales entre sí, y un compuesto une átomos en números enteros. Si cada carbono se une a uno o a dos oxígenos, la razón entre las masas de oxígeno tiene que ser de uno a dos. No puede salir 1,37.']},
{t:'Thomson y Rutherford: el átomo tiene partes',p:[
'En 1897 Thomson estudió los rayos que salen del polo negativo de un tubo con muy poco gas. Se desviaban con campos eléctricos y magnéticos, y siempre igual, fuera cual fuera el metal. Eran partículas negativas presentes en todos los átomos: los **electrones**. Supuso que estaban incrustados en una masa positiva extensa, como las pasas en un bizcocho.',
'Si el átomo fuera así, una partícula alfa rápida lo atravesaría casi sin desviarse. Geiger y Marsden, en el laboratorio de Rutherford, lo probaron con pan de oro. La mayoría pasaba recta. Pero más o menos una de cada ocho mil volvía hacia atrás.',
{figura:esquema({alto:230,titulo:'Trayectorias de partículas alfa cerca de un núcleo de oro',piezas:[['circulo',300,115,95,{}],['circulo',300,115,6,{color:'var(--c2)',relleno:'var(--c2)'}],['flecha',40,40,540,40,''],['flecha',40,190,540,190,''],['trazo','M40 95Q290 95 500 30',{color:'var(--c1)',grosor:3}],['trazo','M40 113Q280 113 285 108Q286 100 90 65',{color:'var(--c3)',grosor:3}],['texto',300,150,'núcleo'],['texto',300,225,'borde del átomo, sin escala']]}),pie:'Casi todas las partículas pasan lejos del núcleo. Solo la que va muy centrada rebota. A escala, el núcleo no se vería.'},
r`Rutherford lo interpretó en 1911: hay un núcleo pequeño, denso y positivo, y los electrones están alrededor. El radio del átomo de oro es de unos $144\ud{pm}$ y el de su núcleo, de unos $7\ud{fm}$. Si el núcleo fuera una canica de un centímetro, el átomo mediría unos doscientos metros.`]}],
intermedio:[
{t:'Medir el electrón',p:[
r`Thomson midió la relación entre la carga y la masa equilibrando dos fuerzas. Un campo eléctrico empuja con $eE$ y uno magnético, con $evB$. Si se compensan, $v=\frac{E}{B}$. Al quitar el campo eléctrico, el haz describe un arco de radio $R$, y`,
{f:r`\frac{e}{m_e}=\frac{E}{B^2R}=1,76\cdot10^{11}\ud{C/kg}`},
r`Es unas $1800$ veces mayor que la del ion hidrógeno. O la carga era enorme o la masa, minúscula. Millikan lo resolvió en 1909 midiendo la carga de gotas de aceite. Todas eran múltiplos de una misma cantidad, $e=1,602\cdot10^{-19}\ud{C}$. Con las dos medidas, $m_e=9,11\cdot10^{-31}\ud{kg}$.`]},
{t:'Protones y neutrones',p:[
'En 1919 Rutherford arrancó núcleos de hidrógeno de átomos de nitrógeno. Los llamó protones. La carga del núcleo es la de sus protones, pero la masa es más o menos el doble de lo que les corresponde. En 1932 Chadwick encontró la partícula que faltaba, el neutrón, sin carga y con una masa casi igual a la del protón.',
{tabla:{cab:['Partícula','Carga','Masa (u)','Dónde está'],filas:[['Protón','+1 e','1,00728','Núcleo'],['Neutrón','0','1,00866','Núcleo'],['Electrón','−1 e','0,000549','Alrededor']]}},
'La química depende de los electrones de fuera. El núcleo decide cuántos hay y con cuánta fuerza los sujeta.']}],
carrera:[
{t:'Hasta dónde llega una partícula alfa',p:[
r`En un choque frontal, toda la energía cinética se convierte en energía potencial eléctrica en el punto más cercano:`,
{f:r`E_c=\frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{d}\quad\Rightarrow\quad d=\frac{2Ze^2}{4\pi\varepsilon_0E_c}`},
r`Es cómodo saber que $\frac{e^2}{4\pi\varepsilon_0}=1,44\ud{MeV\,fm}$. Con $5,5\ud{MeV}$ sobre oro, $d=41\ud{fm}$. El núcleo tiene que ser menor que eso. Al usar partículas más energéticas o núcleos ligeros, la fórmula empieza a fallar cuando la partícula toca el núcleo, y ese fallo permite medir su radio.`]},
{t:'La fórmula de Rutherford',p:[
r`Con la mecánica clásica y la ley de Coulomb, la trayectoria es una hipérbola. El parámetro de impacto $b$ y el ángulo de desviación $\theta$ cumplen $b=\frac{d}{2}\cot\frac{\theta}{2}$. De ahí sale`,
{f:r`\frac{\dd\sigma}{\dd\Omega}=\left(\frac{d}{4}\right)^2\frac{1}{\sen^4(\theta/2)}`},
r`La cuarta potencia del seno hace que haya miles de veces más partículas a $10^\circ$ que a $120^\circ$. Geiger y Marsden comprobaron en 1913 la dependencia con el ángulo, con la energía y con el espesor de la lámina. La mecánica cuántica da la misma fórmula para una fuerza de Coulomb, una coincidencia afortunada.`]},
{t:'Un átomo que no debería existir',p:[
r`Un electrón que gira está acelerado, y una carga acelerada emite ondas electromagnéticas. El átomo de Rutherford perdería energía sin parar y el electrón caería al núcleo en unos $10^{-11}\ud{s}$. Además emitiría luz de todos los colores, y los átomos solo emiten algunos. El modelo acertaba con el núcleo y fallaba con los electrones. La salida fue el modelo de Bohr, en la ficha [[Q01.03]].`]}]},
formulas:[
{n:'Carga y masa del electrón',f:r`\frac{e}{m_e}=\frac{E}{B^2R}`,d:r`$E$ en $\mathrm{V/m}$, $B$ en teslas y $R$ en metros. $E$ es el campo que compensa la desviación magnética.`},
{n:'Gota de Millikan en equilibrio',f:r`qE=mg`,d:r`$q=ne$, con $n$ entero. Desprecia el empuje del aire, que es de una milésima.`},
{n:'Distancia de máxima aproximación',f:r`d=\frac{Z_1Z_2e^2}{4\pi\varepsilon_0E_c}`,d:r`Choque frontal con un núcleo que no retrocede. $\frac{e^2}{4\pi\varepsilon_0}=1,44\ud{MeV\,fm}$.`},
{n:'Dispersión de Rutherford',f:r`\frac{\dd\sigma}{\dd\Omega}=\left(\frac{d}{4}\right)^2\frac{1}{\sen^4(\theta/2)}`,d:r`$d$ es la distancia de máxima aproximación. Vale si la partícula no llega a tocar el núcleo.`}],
ejemplo:{t:'Contar electrones en una gota',p:[
r`Una gota de aceite de $1,00\ud{\mu m}$ de radio y densidad $900\ud{kg/m^3}$ queda quieta entre dos placas separadas $5,00\ud{mm}$ cuando se aplican $385\ud{V}$. ¿Cuántas cargas elementales lleva?`,
{pasos:[
['Masa de la gota',r`$m=\frac43\pi r^3\rho=\frac43\pi(10^{-6})^3\cdot900=3,77\cdot10^{-15}\ud{kg}$.`],
['Campo entre las placas',r`$E=\frac{V}{L}=\frac{385}{0,005}=7,70\cdot10^4\ud{V/m}$.`],
['Equilibrio',r`$q=\frac{mg}{E}=\frac{3,77\cdot10^{-15}\cdot9,81}{7,70\cdot10^4}=4,80\cdot10^{-19}\ud{C}$.`],
['Número de cargas',r`$\frac{4,80\cdot10^{-19}}{1,602\cdot10^{-19}}=3,0$. Lleva tres electrones de más.`]]}],
fin:['El resultado es entero, como debe ser. Millikan repitió la medida con muchas gotas y buscó el divisor común de todas las cargas.'],
comprueba:[['4/3*pi*(1[μm])^3*900[kg/m^3]',3.77e-15,'kg'],['385[V]/(5[mm])',7.7e4,'V/m'],['4/3*pi*(1[μm])^3*900[kg/m^3]*g/(385[V]/(5[mm]))/(1.602e-19[C])',3,''],['8.988e9[N*m^2/C^2]*2*79*(1.602e-19[C])^2/(5.5[MeV])',41.4,'fm']]},
ejercicios:[
{nivel:'base',p:'En un óxido de carbono, 12 g de carbono se unen a 16 g de oxígeno. En otro, a 32 g. ¿Qué razón hay entre las masas de oxígeno del segundo y del primero?',calc:'32[g]/(16[g])',r:2,u:'',pista:'Divide las dos masas.',sol:r`$\frac{32}{16}=2$. El segundo tiene el doble de oxígeno por cada carbono: son el CO_{2} y el CO.`},
{nivel:'base',p:'En el óxido de cobre(II), 63,55 g de cobre se combinan con 16,00 g de oxígeno. ¿Cuánto cobre se combina con 8,00 g de oxígeno?',calc:'63.55[g]/(16[g])*8[g]',r:31.8,u:'g',pista:'La proporción es fija.',sol:r`La mitad de oxígeno pide la mitad de cobre: $\frac{63,55}{2}=31,8\ud{g}$.`},
{nivel:'intermedio',p:r`Una gota de aceite tiene una carga de $-8,01\cdot10^{-19}\ud{C}$. ¿Cuántos electrones de más lleva?`,calc:'8.01e-19[C]/(1.602e-19[C])',r:5,u:'',pista:'Divide entre la carga elemental.',sol:r`$\frac{8,01\cdot10^{-19}}{1,602\cdot10^{-19}}=5$.`},
{nivel:'intermedio',p:'El átomo de oro tiene un radio de 144 pm y su núcleo, de 7,0 fm. ¿Cuántas veces mayor es el radio del átomo?',calc:'144[pm]/(7[fm])',r:20600,u:'',pista:r`$1\ud{pm}=1000\ud{fm}$.`,sol:r`$\frac{144\cdot10^{-12}}{7,0\cdot10^{-15}}=20\,600$. En volumen, casi nueve billones de veces.`},
{nivel:'carrera',p:'Las partículas alfa del radio tienen 4,78 MeV. ¿A qué distancia del centro de un núcleo de oro (Z = 79) se detienen en un choque frontal? Dala en femtómetros.',calc:'8.988e9[N*m^2/C^2]*2*79*(1.602e-19[C])^2/(4.78[MeV])',r:47.6,u:'fm',pista:r`$\frac{e^2}{4\pi\varepsilon_0}=1,44\ud{MeV\,fm}$.`,sol:r`$d=\frac{1,44\cdot2\cdot79}{4,78}=47,6\ud{fm}$, unas siete veces el radio del núcleo.`},
{nivel:'carrera',p:'¿Cuántas veces más partículas alfa llegan a un detector situado a 60° que al mismo detector a 120°?',calc:'(sen(60[°])/sen(30[°]))^4',r:9,u:'',pista:r`El número va con $\frac{1}{\sen^4(\theta/2)}$.`,sol:r`$\left(\frac{\sen60^\circ}{\sen30^\circ}\right)^4=(\sqrt3)^4=9$.`}],
errores:[
['Creer que Dalton descubrió el electrón o el núcleo','Su átomo era indivisible. Las partes aparecieron casi un siglo después.'],
['Imaginar el átomo de Rutherford como un sistema solar que funciona','Con la física clásica, ese átomo se hundiría en un instante. Es un paso intermedio, no la imagen actual.'],
['Pensar que las partículas alfa rebotan al chocar con electrones','Una alfa pesa más de siete mil veces más que un electrón. Apenas nota esos choques. Solo la carga concentrada en el núcleo la hace volver.']],
test:[
['base','¿Qué ley explica que el agua tenga siempre la misma composición?',['La de las proporciones múltiples','La de las proporciones definidas','La de la conservación de la masa'],1,'Un compuesto tiene una composición fija.'],
['base','¿Qué mostró el experimento de la lámina de oro?',['Que la carga positiva está concentrada','Que los electrones son negativos','Que hay neutrones en el núcleo'],0,'Solo un núcleo pequeño y denso hace rebotar una partícula alfa.'],
['base','¿Qué observó Thomson al cambiar el metal del tubo?',['Que los rayos cambiaban de signo','Que los rayos desaparecían','Que los rayos eran iguales'],2,'Por eso dedujo que los electrones están en todos los átomos.'],
['intermedio','¿Qué midió Millikan?',['La masa del protón','La carga elemental','El radio del átomo'],1,'Todas las gotas tenían un múltiplo de la misma carga.'],
['intermedio','Se deduce la masa del electrón a partir de…',['su carga y su relación carga/masa','el radio de la lámina de oro','las leyes ponderales'],0,r`$m_e=\frac{e}{e/m_e}$.`],
['intermedio','¿Por qué hacía falta el neutrón?',['Para explicar la carga del núcleo','Para explicar los rayos catódicos','Para explicar la masa del núcleo'],2,'Los protones dan toda la carga, pero solo la mitad de la masa.'],
['carrera','Se duplica la energía de las partículas alfa. ¿Qué pasa con la distancia de máxima aproximación?',['Se duplica','Baja a la cuarta parte','Se reduce a la mitad'],2,r`$d$ es inversamente proporcional a $E_c$.`],
['carrera','¿Cuándo falla la fórmula de Rutherford?',['Cuando la partícula llega a tocar el núcleo','Con ángulos mayores de 90°','Cuando la lámina es muy fina'],0,'Actúa entonces la fuerza nuclear y no solo la de Coulomb.'],
['carrera','¿Qué predice la física clásica para el átomo de Rutherford?',['Que los electrones se repelen y escapan','Que emite un espectro continuo y se colapsa','Que solo emite unos colores'],1,'Una carga acelerada radia energía.']],
resumen:['Las leyes de las combinaciones se explican si la materia está hecha de átomos.','Thomson descubrió el electrón, y Millikan midió su carga.','La lámina de oro demostró que hay un núcleo diminuto con toda la carga positiva y casi toda la masa.','El átomo de Rutherford es inestable según la física clásica. Hacía falta una idea nueva.'],
fuentes:[['OpenStax · Química 2ed, 2.1 Las primeras ideas de la teoría atómica',OS+'2-1-las-primeras-ideas-de-la-teoria-atomica'],['OpenStax · Química 2ed, 2.2 Evolución de la teoría atómica',OS+'2-2-evolucion-de-la-teoria-atomica'],['Wikipedia · Experimento de Rutherford',wiki('Experimento de Rutherford')]]
})

ampliar('Q01.02',{
minutos:50,
pregunta:'Ningún átomo de cloro pesa 35,45 u. ¿De dónde sale entonces ese número?',
clave:r`Es una media. El cloro natural mezcla dos **isótopos**, uno de masa $35$ y otro de masa $37$, y tres de cada cuatro átomos son del ligero. El número de protones, $Z$, dice qué elemento es. El de neutrones solo cambia la masa.`,
objetivos:['Contar protones, neutrones y electrones de un átomo o un ion.','Calcular una masa atómica a partir de las abundancias, y al revés.','Interpretar el patrón isotópico de un espectro de masas.','Usar la notación delta y explicar qué es el defecto de masa.'],
requiere:['Q01.01'],
abre:['Q01.09','Q05.01','Q11.07'],
matematicas:[
{t:'Media ponderada',p:[
r`Si no todos los valores pesan lo mismo, se multiplica cada uno por su fracción y se suma: $\bar x=\sum f_ix_i$, con $\sum f_i=1$. Una mezcla con tres partes de $35$ y una de $37$ da $0,75\cdot35+0,25\cdot37=35,5$. El resultado queda siempre más cerca del valor más abundante.`]},
{nivel:'carrera',t:'Probabilidad en varios intentos',p:[
r`Si la probabilidad de un isótopo es $p$ y la del otro $q=1-p$, en una molécula con dos átomos los casos son $p^2$, $2pq$ y $q^2$. El $2$ aparece porque hay dos órdenes posibles. En general son los términos de $(p+q)^n$.`]}],
niveles:{
base:[
{t:'Z y A',p:[
r`El **número atómico** $Z$ es el número de protones e identifica al elemento. El **número másico** $A$ suma protones y neutrones. Se escribe $^{A}_{Z}\mathrm{X}$, por ejemplo $^{35}_{17}\mathrm{Cl}$: $17$ protones y $35-17=18$ neutrones.`,
'Un átomo neutro tiene tantos electrones como protones. En un ion no: el Cl^{−} tiene 18 electrones y el Na^{+}, 10. La química cambia los electrones y nunca los protones.',
'Los **isótopos** son átomos del mismo elemento con distinto número de neutrones. Se comportan casi igual en las reacciones, porque sus electrones son los mismos. La excepción más clara es el hidrógeno: el deuterio pesa el doble que el isótopo corriente, y el agua pesada hierve a 101,4 °C y no a 100.']},
{t:'La masa atómica es una media',p:[
r`La unidad de masa atómica, u o dalton, es la doceava parte de la masa de un átomo de $^{12}\mathrm{C}$: $1,6605\cdot10^{-27}\ud{kg}$. En la tabla periódica aparece la media de los isótopos según su abundancia natural:`,
{f:r`\bar m=\sum_i f_i\,m_i`},
{tabla:{cab:['Isótopo','Masa (u)','Abundancia'],filas:[['^{35}Cl','34,969','75,76 %'],['^{37}Cl','36,966','24,24 %']]}},
r`$0,7576\cdot34,969+0,2424\cdot36,966=35,45\ud{u}$. No confundas la masa atómica, que lleva decimales, con el número másico, que cuenta partículas y es entero.`]}],
intermedio:[
{t:'Cómo se miden: el espectrómetro de masas',p:[
'La muestra se ioniza, se acelera y se separa según la relación entre masa y carga. Cada isótopo da un pico, y su altura es proporcional a su abundancia.',
{figura:grafica({x:[69,75.5],y:[0,70],ejeX:'m/z',ejeY:'abundancia (%)',titulo:'Patrón isotópico de la molécula de cloro',series:[{puntos:[[70,0],[70,57.4]],color:'var(--c1)',nombre:'dos átomos de 35'},{puntos:[[72,0],[72,36.7]],color:'var(--c2)',nombre:'uno de cada'},{puntos:[[74,0],[74,5.9]],color:'var(--c3)',nombre:'dos átomos de 37'}]}),pie:'Molécula de Cl₂. Tres picos separados dos unidades, con alturas próximas a 9 : 6 : 1.'},
'Ese dibujo delata al cloro. El bromo tiene dos isótopos casi a partes iguales, 79 y 81, y sus compuestos con un solo bromo muestran dos picos gemelos.']},
{t:'De la media a las abundancias',p:[
r`Si solo hay dos isótopos, basta una ecuación. Con $x$ como fracción del ligero, $\bar m=x\,m_1+(1-x)\,m_2$ y`,
{f:r`x=\frac{m_2-\bar m}{m_2-m_1}`},
'La abundancia natural no es una constante universal. El plomo cambia según la mina, porque parte viene de desintegrar uranio y torio. Por eso la IUPAC da para algunos elementos, como el hidrógeno, el litio o el cloro, un intervalo en lugar de un solo valor.']}],
carrera:[
{t:'El defecto de masa',p:[
r`El $^{12}\mathrm{C}$ pesa exactamente $12\ud{u}$, pero seis protones, seis neutrones y seis electrones sueltos suman $12,099\ud{u}$. Falta un $0,8\ud{\%}$. Es la energía que se liberó al formarse el núcleo, $E=\Delta m\,c^2$, a razón de $931,5\ud{MeV}$ por u.`,
r`Por eso las masas exactas no son enteras y sirven de huella. CO, N_{2} y C_{2}H_{4} tienen masa nominal $28$, pero sus masas exactas son $27,9949$, $28,0061$ y $28,0313\ud{u}$. Un espectrómetro de alta resolución los distingue. En un enlace químico también hay defecto de masa, pero es de una parte en diez mil millones y no se puede pesar en una balanza.`]},
{t:'Pequeñas diferencias entre isótopos',p:[
r`Los isótopos no reaccionan exactamente igual, porque la masa cambia un poco la vibración de los enlaces: el más pesado queda sujeto con algo más de fuerza.  El agua con $^{16}\mathrm{O}$ se evapora algo mejor que la de $^{18}\mathrm{O}$, y las plantas prefieren el $^{12}\mathrm{C}$. El cambio se da en tantos por mil (‰) respecto a un patrón:`,
{f:r`\delta=\left(\frac{R_{\text{muestra}}}{R_{\text{patrón}}}-1\right)\cdot1000`},
r`$R$ es el cociente entre el isótopo pesado y el ligero. En casi todas las plantas $\delta^{13}\mathrm{C}$ ronda $-27$ ‰, y en el maíz y la caña, $-13$ ‰. Así se descubre si a una miel le han añadido jarabe de maíz. El $\delta^{18}\mathrm{O}$ del hielo polar registra la temperatura del pasado.`]},
{t:'Patrones con varios átomos',p:[
r`Con $n$ átomos de un elemento de dos isótopos, la probabilidad de que $k$ sean pesados es $\binom{n}{k}p^{n-k}q^k$. Con carbono, $q=0,0107$. En una molécula con muchos carbonos, casi seguro que alguno es $^{13}\mathrm{C}$: el pico M+1 crece un $1,1\ud{\%}$ por cada carbono y permite contarlos. A partir de unos $90$ carbonos, el pico más alto ya no es el de $^{12}\mathrm{C}$ puro.`]}]},
formulas:[
{n:'Número másico',f:r`A=Z+N`,d:'Protones más neutrones. Siempre es entero.'},
{n:'Masa atómica media',f:r`\bar m=\sum_if_i\,m_i`,d:r`$f_i$ es la fracción de átomos de cada isótopo, en tanto por uno, y $m_i$ su masa en u.`},
{n:'Abundancia con dos isótopos',f:r`x=\frac{m_2-\bar m}{m_2-m_1}`,d:'Fracción del isótopo 1. Las tres masas, en la misma unidad.'},
{n:'Notación delta',f:r`\delta=\left(\frac{R}{R_0}-1\right)\cdot1000`,d:r`En tantos por mil. Para el carbono, el patrón VPDB tiene $R_0=0,01118$.`}],
ejemplo:{t:'Las abundancias del boro',p:[
r`La masa atómica del boro es $10,81\ud{u}$. Sus isótopos son $^{10}\mathrm{B}$, de $10,013\ud{u}$, y $^{11}\mathrm{B}$, de $11,009\ud{u}$. ¿Qué abundancia tiene cada uno?`,
{pasos:[
['Planteamiento',r`$10,81=x\cdot10,013+(1-x)\cdot11,009$.`],
['Despejar',r`$x=\frac{11,009-10,81}{11,009-10,013}=\frac{0,199}{0,996}=0,200$.`],
['Resultado',r`$20,0\ud{\%}$ de $^{10}\mathrm{B}$ y $80,0\ud{\%}$ de $^{11}\mathrm{B}$.`]]}],
fin:[r`Comprobación: $0,2\cdot10,013+0,8\cdot11,009=10,81\ud{u}$. La media está más cerca de $11$, y ese es el más abundante. El $^{10}\mathrm{B}$ absorbe neutrones muy bien y se usa en los reactores nucleares.`],
comprueba:[['(11.009-10.81)/(11.009-10.013)',.1998,''],['0.2*10.013[u]+0.8*11.009[u]',10.81,'u'],['0.7576*34.969[u]+0.2424*36.966[u]',35.45,'u']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos neutrones tiene un átomo de $^{238}_{92}\mathrm{U}$?`,calc:'238-92',r:146,u:'',pista:r`$N=A-Z$.`,sol:r`$238-92=146$.`},
{nivel:'base',p:r`¿Cuántos electrones tiene el ion $^{56}_{26}\mathrm{Fe}^{3+}$?`,calc:'26-3',r:23,u:'',pista:'Un ion positivo ha perdido electrones.',sol:r`$26-3=23$. Los neutrones, $30$, no influyen.`},
{nivel:'intermedio',p:'El cobre tiene un 69,15 % de un isótopo de 62,930 u y un 30,85 % de otro de 64,928 u. ¿Cuál es su masa atómica?',calc:'0.6915*62.930[u]+0.3085*64.928[u]',r:63.55,u:'u',pista:'Media ponderada, con las abundancias en tanto por uno.',sol:r`$0,6915\cdot62,930+0,3085\cdot64,928=63,55\ud{u}$.`},
{nivel:'intermedio',p:r`El galio, de masa atómica $69,723\ud{u}$, tiene dos isótopos, de $68,926$ y $70,925\ud{u}$. ¿Qué porcentaje es del ligero?`,calc:'(70.925-69.723)/(70.925-68.926)',r:60.1,u:'%',pista:r`$x=\frac{m_2-\bar m}{m_2-m_1}$.`,sol:r`$x=\frac{1,202}{1,999}=0,601$, es decir, $60,1\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué porcentaje de las moléculas de Cl_{2} tiene un átomo de cada isótopo? Usa $75,76\ud{\%}$ y $24,24\ud{\%}$.`,calc:'2*0.7576*0.2424',r:36.7,u:'%',pista:r`$2pq$.`,sol:r`$2\cdot0,7576\cdot0,2424=0,367$, un $36,7\ud{\%}$.`},
{nivel:'carrera',p:r`En una muestra de madera, $R=\frac{^{13}\mathrm{C}}{^{12}\mathrm{C}}=0,010900$. Con el patrón VPDB, $R_0=0,011180$, ¿cuánto vale $\delta^{13}\mathrm{C}$ en tantos por mil?`,calc:'(0.010900/0.011180-1)*1000',r:-25,u:'',pista:'Sale negativo si la muestra tiene menos isótopo pesado que el patrón.',sol:r`$\left(\frac{0,010900}{0,011180}-1\right)\cdot1000=-25$ ‰, propio de un árbol.`}],
errores:[
['Tomar la masa atómica redondeada como número másico','El cobre tiene masa 63,55 y no existe un cobre natural de número másico 64. El número másico es de un isótopo concreto.'],
['Hacer la media sin ponderar',r`$\frac{35+37}{2}=36$ no es la masa del cloro, porque los dos isótopos no abundan igual.`],
['Pensar que un isótopo es siempre radiactivo','Hay unos 250 isótopos estables. El carbono 12 y el 13 lo son; el 14, no.']],
test:[
['base','¿Qué identifica a un elemento?',['Su número de neutrones','Su número de protones','Su masa atómica'],1,r`Es $Z$.`],
['base','El ^{14}C y el ^{12}C se diferencian en…',['dos protones','dos electrones','dos neutrones'],2,'Son isótopos: mismo Z.'],
['base','¿Cuántos electrones tiene el ion S^{2−}, con Z = 16?',['18','14','16'],0,'Ha ganado dos.'],
['intermedio','Un compuesto con un solo bromo da en el espectro de masas…',['un pico único','dos picos de altura parecida','dos picos con razón 3 : 1'],1,'Los isótopos 79 y 81 están casi a partes iguales. La razón 3 : 1 es la del cloro.'],
['intermedio','La masa atómica del litio es 6,94 y sus isótopos son el 6 y el 7. ¿Cuál abunda más?',['El 7','El 6','Los dos igual'],0,'La media queda más cerca del más abundante.'],
['intermedio','¿Por qué la masa atómica del plomo depende de la mina?',['Porque se oxida','Porque la balanza mide el peso','Porque parte viene de elementos radiactivos'],2,'Al desintegrarse el uranio y el torio dejan distintos isótopos de plomo.'],
['carrera','¿Por qué un núcleo pesa menos que sus partículas sueltas?',['Porque pierde electrones','Porque al formarse se liberó energía','Porque los neutrones no pesan'],1,r`$\Delta E=\Delta m\,c^2$.`],
['carrera','¿Cómo se distinguen el CO y el N_{2} en un espectrómetro de masas?',['Con su masa exacta','Con su masa nominal','Con su número de picos M+2'],0,'Las dos nominales son 28.'],
['carrera',r`Una miel tiene $\delta^{13}\mathrm{C}=-15$ ‰. Las flores dan $-25$. ¿Qué se sospecha?`,['Que es muy antigua','Que se ha calentado','Que lleva jarabe de maíz'],2,r`El maíz tiene un valor próximo a $-13$ ‰.`]],
resumen:[r`$Z$ identifica al elemento y $A=Z+N$, al isótopo.`,'La masa atómica es la media de los isótopos según su abundancia.','El espectrómetro de masas mide masas y abundancias. El cloro y el bromo dejan patrones inconfundibles.','Las masas exactas no son enteras por el defecto de masa, y las pequeñas diferencias entre isótopos sirven de trazador.'],
fuentes:[['OpenStax · Química 2ed, 2.3 Estructura atómica y simbolismo',OS+'2-3-estructura-atomica-y-simbolismo'],['Wikipedia · Isótopo',wiki('Isótopo')],['Wikipedia · Masa atómica',wiki('Masa atómica')]]
})

ampliar('Q01.03',{
minutos:60,
pregunta:'¿Por qué un tubo de hidrógeno brilla con cuatro colores y no con todos?',
clave:r`Porque el electrón solo puede tener ciertas energías. Al bajar de un nivel a otro suelta un **fotón** con la diferencia exacta, y cada salto da un color. El modelo de Bohr calcula esos niveles para el hidrógeno: $E_n=-\frac{13,6}{n^2}\ud{eV}$.`,
objetivos:['Relacionar la longitud de onda, la frecuencia y la energía de un fotón.','Calcular las líneas del espectro del hidrógeno.','Deducir los radios y las energías de Bohr y aplicarlos a iones con un electrón.','Corregir por la masa del núcleo y decir dónde falla el modelo.'],
requiere:['Q01.01'],
abre:['Q01.04','Q01.08','F13.09'],
matematicas:[
{t:'Restar fracciones inversas',p:[
r`Aparece mucho $\frac{1}{n_1^2}-\frac{1}{n_2^2}$. Se calcula cada cuadrado, su inverso y se resta. Para $2$ y $3$: $\frac14-\frac19=\frac{5}{36}=0,1389$. No es lo mismo que $\frac{1}{(3-2)^2}$.`]},
{nivel:'carrera',t:'Masa reducida',p:[
r`Dos cuerpos que se mueven uno alrededor del otro equivalen a uno solo de masa $\mu=\frac{m_1m_2}{m_1+m_2}$ alrededor de un punto fijo. Si $m_2$ es mucho mayor, $\mu\approx m_1\left(1-\frac{m_1}{m_2}\right)$, un poco menos que la masa pequeña.`]}],
niveles:{
base:[
{t:'Luz en paquetes',p:[
r`La luz es una onda con longitud de onda $\lambda$ y frecuencia $\nu$, y $c=\lambda\nu$. Pero se emite y se absorbe en paquetes, los fotones. La energía de cada uno es`,
{f:r`E=h\nu=\frac{hc}{\lambda}`},
r`con $h=6,626\cdot10^{-34}\ud{J\,s}$. En la práctica se usa $E=\frac{1240}{\lambda}$, con $E$ en electronvoltios y $\lambda$ en nanómetros. Un fotón rojo de $656\ud{nm}$ lleva $1,89\ud{eV}$ y uno violeta de $410$, $3,02\ud{eV}$. Menor longitud de onda, más energía.`]},
{t:'Niveles y saltos',p:[
r`Un gas caliente o atravesado por una corriente no emite un arcoíris, sino **líneas** sueltas. Cada elemento tiene las suyas, como un código de barras. Bohr lo explicó en 1913 con dos ideas: el electrón del hidrógeno solo puede estar en ciertos niveles, numerados con $n=1,2,3\ldots$, y emite o absorbe un fotón al cambiar de uno a otro.`,
{f:r`E_n=-\frac{13,6\ud{eV}}{n^2}`},
{figura:esquema({alto:270,titulo:'Niveles de energía del hidrógeno y saltos de las series de Lyman y Balmer',piezas:[['linea',120,240,500,240,{color:'var(--tinta)'}],['linea',120,110,500,110,{color:'var(--tinta)'}],['linea',120,72,500,72,{color:'var(--tinta)'}],['linea',120,54,500,54,{color:'var(--tinta)'}],['linea',120,30,500,30,{raya:true}],['texto',110,245,'n = 1',{ancla:'end'}],['texto',110,115,'n = 2',{ancla:'end'}],['texto',110,77,'n = 3',{ancla:'end'}],['texto',110,57,'n = 4',{ancla:'end'}],['texto',110,30,'libre',{ancla:'end'}],['texto',505,245,'−13,6',{ancla:'start'}],['texto',505,115,'−3,4',{ancla:'start'}],['texto',505,77,'−1,5',{ancla:'start'}],['texto',505,30,'0 eV',{ancla:'start'}],['flecha',190,110,190,236,'',{color:'var(--c4)'}],['flecha',230,72,230,236,'',{color:'var(--c4)'}],['flecha',360,72,360,106,'',{color:'var(--c2)'}],['flecha',400,54,400,106,'',{color:'var(--c1)'}],['texto',250,180,'Lyman: ultravioleta',{ancla:'start'}],['texto',415,95,'Balmer: visible',{ancla:'start'}]]}),pie:'La energía es negativa porque el electrón está atado. Con energía cero, está libre.'},
'El electrón baja y sale un fotón. Entra un fotón con la energía justa y el electrón sube. Si la energía no coincide con ningún salto, el fotón pasa de largo. Por eso un gas frío delante de una lámpara deja rayas negras justo donde, al calentarlo, pondría rayas brillantes.','Así se sabe de qué están hechas las estrellas. El helio se descubrió en 1868 por una raya amarilla en la luz del Sol, casi treinta años antes de encontrarlo en la Tierra.']}],
intermedio:[
{t:'La fórmula de Rydberg',p:[
r`Restando dos niveles e igualando a la energía del fotón se obtiene`,
{f:r`\frac1\lambda=R_\infty Z^2\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right),\qquad R_\infty=1,0974\cdot10^7\ud{m^{-1}}`},
r`con $n_1<n_2$. Rydberg la había encontrado en 1888 probando números, sin saber por qué funcionaba. El valor de $n_1$ da nombre a la serie:`,
{tabla:{cab:['Serie','n₁','Zona','Primera línea'],filas:[['Lyman','1','Ultravioleta','122 nm'],['Balmer','2','Visible','656 nm'],['Paschen','3','Infrarrojo','1875 nm']]}},
r`Cuando $n_2\to\infty$, el electrón se escapa. Desde el nivel fundamental hacen falta $13,6\ud{eV}$, la **energía de ionización** del hidrógeno, $1312\ud{kJ/mol}$.`]},
{t:'De dónde salen los niveles',p:[
r`Bohr supuso órbitas circulares con momento angular $L=m_evr=n\hbar$. Con la fuerza de Coulomb como fuerza centrípeta, $\frac{Ze^2}{4\pi\varepsilon_0r^2}=\frac{m_ev^2}{r}$, se despeja:`,
{f:r`r_n=a_0\frac{n^2}{Z},\qquad a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}=52,9\ud{pm}`},
r`La energía total es la mitad de la potencial, $E=-\frac{Ze^2}{8\pi\varepsilon_0r}$. Al poner $r_n$ queda $-13,6\frac{Z^2}{n^2}\ud{eV}$. Vale para cualquier ion con un solo electrón: He^{+}, Li^{2+}…`]}],
carrera:[
{t:'El núcleo también se mueve',p:[
r`$R_\infty$ supone un núcleo infinitamente pesado. En un átomo real se usa la masa reducida:`,
{f:r`R_M=\frac{R_\infty}{1+m_e/M}`},
r`Para el hidrógeno, $R_H=1,09678\cdot10^7\ud{m^{-1}}$. La línea roja del deuterio está $0,18\ud{nm}$ más hacia el azul que la del hidrógeno. Así lo descubrió Urey en 1931, al fotografiar una línea tenue pegada a otra intensa.`]},
{t:'Átomos parecidos al hidrógeno',p:[
r`En un átomo alcalino, el electrón de fuera ve al resto casi como una sola carga positiva. Las energías siguen una fórmula casi igual, con un **defecto cuántico** $\delta_l$ que depende del tipo de orbital:`,
{f:r`E_{nl}=-\frac{13,6\ud{eV}}{(n-\delta_l)^2}`},
r`Para el sodio, $\delta_s=1,37$, $\delta_p\approx0,88$ y $\delta_d\approx0,01$. Los orbitales s se acercan al núcleo y notan más carga, así que su energía baja más. En los $d$ el electrón casi no entra y se comporta como en el hidrógeno. Esa **penetración** es la clave del orden de llenado, en [[Q01.05]] y [[Q01.06]].`]},
{t:'Dónde falla Bohr',p:[
{lista:['No sirve para el helio ni para ningún átomo con más de un electrón.','No dice qué líneas son intensas y cuáles no aparecen.',r`Da $L=\hbar$ al estado fundamental, y el experimento dice que es cero.`,'No explica que cada línea sea en realidad un grupo de líneas muy próximas, la estructura fina.','No explica los enlaces: dos átomos de Bohr no tienen por qué unirse.','Habla de órbitas con posición y velocidad definidas, incompatibles con el principio de incertidumbre ([[F13.03]]).']},
r`La estructura fina viene de la relatividad y del espín. Es menor que la separación entre niveles en un factor $\alpha^2$, con $\alpha\approx\frac{1}{137}$. En la primera órbita de Bohr el electrón va a $v=\alpha c$, unos $2200\ud{km/s}$. Las energías de Bohr coinciden con las de la ecuación de Schrödinger ([[F13.09]]), pero la imagen de la órbita se abandona.`]}]},
formulas:[
{n:'Energía de un fotón',f:r`E=h\nu=\frac{hc}{\lambda}`,d:r`$hc=1240\ud{eV\,nm}$, útil con $\lambda$ en nanómetros.`},
{n:'Niveles de un átomo con un electrón',f:r`E_n=-13,6\ud{eV}\cdot\frac{Z^2}{n^2}`,d:'Hidrógeno e iones con un solo electrón. El cero es el electrón libre y en reposo.'},
{n:'Fórmula de Rydberg',f:r`\frac1\lambda=R\,Z^2\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)`,d:r`$n_1<n_2$. $R_\infty=1,0974\cdot10^7\ud{m^{-1}}$. Da la longitud de onda en el vacío.`},
{n:'Radios de Bohr',f:r`r_n=52,9\ud{pm}\cdot\frac{n^2}{Z}`,d:'En la mecánica cuántica es un tamaño típico, no una órbita.'},
{n:'Defecto cuántico',f:r`E_{nl}=-\frac{13,6\ud{eV}}{(n-\delta_l)^2}`,d:r`Electrón externo de un átomo alcalino. $\delta_l$ se mide.`}],
ejemplo:{t:'La línea roja del hidrógeno',p:[
r`Calcula la energía y la longitud de onda del fotón que se emite cuando el electrón del hidrógeno pasa de $n=3$ a $n=2$.`,
{pasos:[
['Niveles',r`$E_3=-\frac{13,6}{9}=-1,51\ud{eV}$ y $E_2=-\frac{13,6}{4}=-3,40\ud{eV}$.`],
['Energía del fotón',r`$3,40-1,51=1,89\ud{eV}$.`],
['Longitud de onda',r`$\lambda=\frac{1240}{1,89}=656\ud{nm}$, roja.`],
['Con Rydberg',r`$\frac1\lambda=1,0974\cdot10^7\cdot\frac{5}{36}=1,524\cdot10^6\ud{m^{-1}}$, y $\lambda=656\ud{nm}$.`]]}],
fin:['Los dos caminos coinciden. Es la línea Hα, que tiñe de rosa las nebulosas en las fotografías.'],
comprueba:[['13.606[eV]*(1/4-1/9)',1.89,'eV'],['1/(1.0974e7[1/m]*5/36)',656,'nm'],['6.626e-34[J*s]*2.998e8[m/s]/(1.89[eV])',656,'nm'],['8.988e9[N*m^2/C^2]*(1.602e-19[C])^2/(2*52.9[pm])',13.6,'eV']]},
ejercicios:[
{nivel:'base',p:'¿Qué energía, en electronvoltios, tiene un fotón de luz verde de 520 nm?',calc:'6.626e-34[J*s]*2.998e8[m/s]/(520[nm])',r:2.38,u:'eV',pista:r`$E=\frac{1240}{\lambda}$.`,sol:r`$\frac{1240}{520}=2,38\ud{eV}$.`},
{nivel:'base',p:r`¿Qué energía tiene el electrón del hidrógeno en el nivel $n=4$?`,calc:'-13.6[eV]/4^2',r:-.85,u:'eV',pista:'Divide entre el cuadrado y no olvides el signo.',sol:r`$-\frac{13,6}{16}=-0,85\ud{eV}$.`},
{nivel:'intermedio',p:r`¿Qué longitud de onda tiene la línea de Balmer que va de $n=4$ a $n=2$?`,calc:'1/(1.0974e7[1/m]*(1/4-1/16))',r:486,u:'nm',pista:r`$\frac14-\frac1{16}=\frac3{16}$.`,sol:r`$\frac1\lambda=1,0974\cdot10^7\cdot0,1875=2,058\cdot10^6\ud{m^{-1}}$, y $\lambda=486\ud{nm}$, azul verdosa.`},
{nivel:'intermedio',p:'¿Cuánta energía hace falta para arrancar el único electrón del He^{+} desde su estado fundamental?',calc:'13.606[eV]*2^2',r:54.4,u:'eV',pista:r`$Z=2$.`,sol:r`$13,6\cdot2^2=54,4\ud{eV}$, cuatro veces más que en el hidrógeno.`},
{nivel:'carrera',p:r`¿Cuánto se desplaza la línea de $656,3\ud{nm}$ al pasar de hidrógeno a deuterio? Usa $\frac{m_e}{m_p}=5,446\cdot10^{-4}$ y $\frac{m_e}{m_d}=2,724\cdot10^{-4}$. Da el valor absoluto.`,calc:'656.3[nm]*(1-(1+2.724e-4)/(1+5.446e-4))',r:.1786,u:'nm',pista:r`$\lambda$ es proporcional a $1+\frac{m_e}{M}$.`,sol:r`$\Delta\lambda=656,3\cdot(5,446-2,724)\cdot10^{-4}=0,1786\ud{nm}$.`},
{nivel:'carrera',p:r`La energía de ionización del sodio, cuyo electrón externo está en $3s$, es de $5,139\ud{eV}$. ¿Cuánto vale el defecto cuántico?`,calc:'3-sqrt(13.606[eV]/(5.139[eV]))',r:1.373,u:'',pista:r`$n-\delta=\sqrt{\frac{13,606}{E_i}}$.`,sol:r`$3-\delta=\sqrt{\frac{13,606}{5,139}}=1,627$, y $\delta=1,373$.`}],
errores:[
['Pensar que más longitud de onda es más energía','Es al revés. El infrarrojo tiene menos energía por fotón que el visible.'],
['Olvidar el signo de los niveles',r`Pasar de $n=3$ a $n=2$ baja la energía del átomo, aunque $3,40$ sea mayor que $1,51$. Los valores son negativos.`],
['Usar la fórmula con átomos de varios electrones','No tiene en cuenta la repulsión entre ellos. En el helio neutro falla por mucho.']],
test:[
['base','¿Qué fotón lleva más energía?',['Uno violeta','Uno rojo','Uno infrarrojo'],0,'Es el de menor longitud de onda de los tres.'],
['base','¿Cuándo emite luz un átomo?',['Cuando un electrón sube de nivel','Cuando pierde un protón','Cuando un electrón baja de nivel'],2,'La energía sobrante sale como fotón.'],
['base','¿Por qué es negativa la energía de los niveles?',['Porque el electrón tiene carga negativa','Porque el electrón está ligado','Porque el átomo está frío'],1,'El cero se pone en el electrón libre.'],
['intermedio','La serie visible del hidrógeno termina en…',['n = 1','n = 3','n = 2'],2,'Es la de Balmer.'],
['intermedio','¿Qué radio tiene la segunda órbita de Bohr del hidrógeno?',['Dos veces la primera','Cuatro veces la primera','La mitad de la primera'],1,r`Va con $n^2$.`],
['intermedio','El modelo de Bohr sirve para…',['el Li^{2+}','el He neutro','el H^{−}'],0,'Tiene un solo electrón.'],
['carrera','¿Por qué el deuterio tiene las líneas un poco desplazadas?',['Porque su carga es mayor','Porque cambia la masa reducida','Porque tiene más electrones'],1,'Su núcleo pesa el doble y se mueve menos.'],
['carrera','En el sodio, ¿qué orbitales tienen mayor defecto cuántico?',['Los s','Los p','Los d'],0,'Penetran más y notan más carga nuclear.'],
['carrera','¿Qué dice el experimento sobre el momento angular orbital del hidrógeno en su estado fundamental?',[r`Que vale $\hbar$`,r`Que vale $2\hbar$`,'Que es cero'],2,'Es uno de los fallos del modelo de Bohr.']],
resumen:[r`La energía de un fotón es $\frac{hc}{\lambda}$.`,r`Los niveles del hidrógeno son $-\frac{13,6}{n^2}\ud{eV}$, y cada línea del espectro es un salto entre dos.`,'La fórmula de Rydberg da las longitudes de onda de cualquier átomo con un solo electrón.','El modelo de Bohr acierta con las energías y se equivoca en la imagen de las órbitas.'],
fuentes:[['OpenStax · Química 2ed, 6.1 Energía electromagnética',OS+'6-1-energia-electromagnetica'],['OpenStax · Química 2ed, 6.2 El modelo de Bohr',OS+'6-2-el-modelo-de-bohr'],['Wikipedia · Fórmula de Rydberg',wiki('Fórmula de Rydberg')]]
})

ampliar('Q01.04',{
minutos:65,
pregunta:'Si el electrón no gira en una órbita, ¿dónde está?',
clave:r`No se puede decir dónde está, pero sí dónde es probable encontrarlo. Un **orbital** es una función de onda cuyo cuadrado da esa probabilidad. Se identifica con tres números cuánticos, $n$, $l$ y $m_l$, y en cada uno caben dos electrones de espín contrario.`,
objetivos:['Decir qué valores pueden tomar los cuatro números cuánticos.','Contar orbitales, electrones y nodos.','Leer una función de distribución radial.','Calcular distancias medias y probabilidades en átomos con un electrón.'],
requiere:['Q01.03'],
abre:['Q01.05','Q01.06','Q03.06','F13.09'],
matematicas:[
{t:'Probabilidad y densidad',p:[
r`Una densidad de probabilidad se multiplica por un volumen para obtener una probabilidad, igual que una densidad de masa da una masa. La suma en todo el espacio tiene que valer $1$: en algún sitio está el electrón.`]},
{nivel:'carrera',t:'Integrales con exponenciales',p:[
r`Casi todas las de esta ficha son $\int_0^\infty r^ne^{-ar}\,\dd r=\frac{n!}{a^{n+1}}$. Por ejemplo, $\int_0^\infty r^2e^{-2r}\,\dd r=\frac{2}{8}=\frac14$. Si el límite superior no es infinito, se integra por partes.`]}],
niveles:{
base:[
{t:'De la órbita a la nube',p:[
r`Un electrón se comporta también como una onda, con longitud de onda $\lambda=\frac{h}{mv}$. A $10^6\ud{m/s}$ son $0,73\ud{nm}$, más que el átomo entero. A esa escala no tiene sentido una trayectoria. Lo que se conoce es la función de onda, $\psi$, y $\psi^2$ dice cuánta probabilidad hay en cada punto.`,
'La función de onda de un electrón en un átomo se llama **orbital**. Se suele dibujar la superficie que encierra el 90 % de la probabilidad. No es una cáscara ni un recipiente: fuera de ella queda un 10 %.',
{tabla:{cab:['Tipo','Forma','Cuántos hay por nivel'],filas:[['s','Esfera','1'],['p','Dos lóbulos opuestos','3, desde n = 2'],['d','Casi todos, cuatro lóbulos','5, desde n = 3'],['f','Más complicada','7, desde n = 4']]}}]},
{t:'Los números cuánticos',p:[
{tabla:{cab:['Número','Qué indica','Valores'],filas:[[r`$n$, principal`,'Tamaño y energía','1, 2, 3…'],[r`$l$, secundario`,'Forma: 0 es s, 1 es p, 2 es d y 3 es f',r`De 0 a $n-1$`],[r`$m_l$, magnético`,'Orientación',r`De $-l$ a $l$`],[r`$m_s$, de espín`,'Una propiedad interna del electrón',r`$+\tfrac12$ o $-\tfrac12$`]]}},
r`Los tres primeros designan un orbital. Por ejemplo, $n=3$, $l=1$ es un $3p$, y hay tres. El **principio de exclusión de Pauli** prohíbe que dos electrones de un átomo tengan los cuatro números iguales. Por eso en cada orbital caben dos, con espines opuestos.`,
r`En el nivel $n$ hay $n^2$ orbitales y caben $2n^2$ electrones: $2$, $8$, $18$, $32$.`]}],
intermedio:[
{t:'A qué distancia está el electrón',p:[
r`En el $1s$ la densidad $\psi^2$ es máxima en el propio núcleo. Pero la pregunta útil es otra: la probabilidad de estar a una distancia $r$ en cualquier dirección. Una capa de radio $r$ tiene más volumen cuanto mayor es, $4\pi r^2\,\dd r$. El producto es la **distribución radial**, $P(r)$.`,
{figura:grafica({x:[0,14],y:[0,.6],ejeX:'r / a_{0}',ejeY:'P(r) · a_{0}',titulo:'Distribución radial de los orbitales 1s, 2s y 2p del hidrógeno',series:[{f:x=>4*x*x*Math.exp(-2*x),nombre:'1s'},{f:x=>x*x*(2-x)**2*Math.exp(-x)/8,nombre:'2s'},{f:x=>x**4*Math.exp(-x)/24,nombre:'2p'}]}),pie:'El 2s tiene un pico pequeño muy cerca del núcleo. El 2p, no. Esa diferencia se llama penetración.'},
r`En el $1s$, el máximo cae justo en $a_0=52,9\ud{pm}$, el radio de Bohr. La órbita se ha convertido en la distancia más probable.`]},
{t:'Nodos',p:[
r`Un **nodo** es una zona donde $\psi=0$: allí nunca se encuentra el electrón. Un orbital tiene $n-1$ nodos en total:`,
{f:r`\underbrace{n-l-1}_{\text{radiales}}+\underbrace{l}_{\text{angulares}}=n-1`},
r`Los radiales son esferas y los angulares, planos o conos. El $2s$ tiene una esfera nodal en $r=2a_0$. El $2p_z$ tiene un plano nodal, el $xy$. A más nodos, más ondulada es la función y más energía tiene el electrón, como en las cuerdas de una guitarra. El signo de $\psi$ cambia al cruzar un nodo. No es una carga, pero decide cómo se combinan los orbitales al formar un enlace.`]}],
carrera:[
{t:'De la ecuación de Schrödinger al orbital',p:[
r`En un potencial central la función de onda se separa en una parte radial y otra angular (el cálculo está en [[F13.09]]):`,
{f:r`\psi_{nlm}(r,\theta,\varphi)=R_{nl}(r)\,Y_l^{m}(\theta,\varphi)`},
r`Los armónicos esféricos $Y_l^m$ son los mismos en todos los átomos. De ellos vienen las formas. La parte radial depende de la carga. Las primeras, con $\rho=\frac{Zr}{a_0}$:`,
{tabla:{cab:['Orbital',r`$R_{nl}\cdot(a_0/Z)^{3/2}$`],filas:[['1s',r`$2e^{-\rho}$`],['2s',r`$\frac{1}{2\sqrt2}(2-\rho)e^{-\rho/2}$`],['2p',r`$\frac{1}{2\sqrt6}\,\rho\,e^{-\rho/2}$`]]}},
r`Con $m\neq0$ las funciones son complejas. Los químicos usan combinaciones reales, como $p_x=\frac{1}{\sqrt2}(p_{-1}-p_{+1})$. Son igual de válidas, pero $p_x$ y $p_y$ no tienen un valor definido de $m_l$. Por eso no es correcto asignar $m_l=1$ al $p_x$.`]},
{t:'Distancias medias y probabilidades',p:[
r`La distancia media se obtiene con $\langle r\rangle=\int_0^\infty r\,P(r)\,\dd r$. El resultado general es`,
{f:r`\langle r\rangle=\frac{a_0}{2Z}\left[3n^2-l(l+1)\right]`},
r`Para el $1s$ da $1,5a_0$, más que la distancia más probable, porque la distribución tiene una cola larga. A igual $n$, el $2p$ ($5a_0$) queda en promedio más cerca que el $2s$ ($6a_0$), aunque el $2s$ pase más tiempo junto al núcleo. Con varios electrones, eso último es lo que más pesa en la energía.`,
r`La probabilidad de encontrar el electrón $1s$ dentro de una esfera de radio $R$, con $x=\frac{ZR}{a_0}$, es $1-e^{-2x}(1+2x+2x^2)$. Dentro del radio de Bohr hay un $32\ud{\%}$.`]},
{t:'Lo que un orbital no es',p:[
r`En un átomo con varios electrones no hay una solución exacta con orbitales. Cada electrón se mueve en el campo de los demás, y la función de onda es de todos a la vez. Los orbitales son una **aproximación** muy buena: cada electrón nota el campo medio del resto. Con ellos se construye un determinante de Slater, que cambia de signo al intercambiar dos electrones, como pide el principio de Pauli. Lo que falta por corregir se llama energía de correlación. En el helio son $1,1\ud{eV}$ de un total de $79$. Parece poco, pero es del tamaño de lo que se gana en un enlace débil ([[Q06.11]]).`]}]},
formulas:[
{n:'Capacidad de un nivel',f:r`N_{\text{máx}}=2n^2`,d:r`Electrones en el nivel $n$. En un subnivel caben $2(2l+1)$.`},
{n:'Nodos',f:r`n-l-1\ \text{radiales},\quad l\ \text{angulares}`,d:r`En total, $n-1$. No se cuenta el infinito.`},
{n:'Distancia media al núcleo',f:r`\langle r\rangle=\frac{a_0}{2Z}\left[3n^2-l(l+1)\right]`,d:r`Átomos con un solo electrón. $a_0=52,9\ud{pm}$.`},
{n:'Probabilidad dentro de una esfera (1s)',f:r`P(<R)=1-e^{-2x}(1+2x+2x^2)`,d:r`$x=\frac{ZR}{a_0}$. Solo para el orbital $1s$.`}],
ejemplo:{t:'El electrón 1s del hidrógeno',p:[
r`La distribución radial del $1s$ es $P(r)=\frac{4r^2}{a_0^3}e^{-2r/a_0}$. Halla la distancia más probable, la media y la probabilidad de que el electrón esté más allá de $2a_0$.`,
{pasos:[
['Más probable',r`Se deriva y se iguala a cero: $2r-\frac{2r^2}{a_0}=0$, y $r=a_0=52,9\ud{pm}$.`],
['Media',r`$\langle r\rangle=\frac{4}{a_0^3}\int_0^\infty r^3e^{-2r/a_0}\,\dd r=\frac{4}{a_0^3}\cdot\frac{3!\,a_0^4}{2^4}=\frac32a_0=79,4\ud{pm}$.`],
['Más allá de $2a_0$',r`Con $x=2$, $e^{-4}(1+4+8)=13e^{-4}=0,238$.`]]}],
fin:[r`Comprobación con la fórmula general: $\frac{a_0}{2}(3-0)=1,5a_0$. Casi una de cada cuatro veces, el electrón aparece a más del doble del radio de Bohr. No hay órbita.`],
comprueba:[['1.5*52.9[pm]',79.4,'pm'],['exp(-4)*(1+2*2+2*2^2)',.238,''],['6.626e-34[J*s]/(9.109e-31[kg]*1e6[m/s])',.727,'nm'],['1-exp(-2)*5',.323,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos orbitales hay en el nivel $n=3$?`,calc:'3^2',r:9,u:'',pista:'Uno s, tres p y cinco d.',sol:r`$1+3+5=9=3^2$.`},
{nivel:'base',p:r`¿Cuántos electrones caben como máximo en un subnivel $4f$?`,calc:'2*(2*3+1)',r:14,u:'',pista:r`$l=3$.`,sol:r`Hay $2\cdot3+1=7$ orbitales, y caben $14$ electrones.`},
{nivel:'intermedio',p:r`¿Cuántos nodos radiales tiene un orbital $5p$?`,calc:'5-1-1',r:3,u:'',pista:r`$n-l-1$.`,sol:r`$5-1-1=3$. Con el nodo angular suman $4=n-1$.`},
{nivel:'intermedio',p:r`¿Qué longitud de onda, en nanómetros, tiene un electrón a $2,0\cdot10^6\ud{m/s}$? $m_e=9,109\cdot10^{-31}\ud{kg}$.`,calc:'6.626e-34[J*s]/(9.109e-31[kg]*2e6[m/s])',r:.364,u:'nm',pista:r`$\lambda=\frac{h}{mv}$.`,sol:r`$\frac{6,626\cdot10^{-34}}{9,109\cdot10^{-31}\cdot2,0\cdot10^6}=3,64\cdot10^{-10}\ud{m}=0,364\ud{nm}$.`},
{nivel:'carrera',p:r`¿A qué distancia media del núcleo está el electrón de un hidrógeno en el estado $3d$?`,calc:'52.9[pm]/2*(3*9-2*3)',r:555,u:'pm',pista:r`$n=3$, $l=2$.`,sol:r`$\langle r\rangle=\frac{52,9}{2}(27-6)=555\ud{pm}$. En el $3s$ serían $714$.`},
{nivel:'carrera',p:r`¿Qué probabilidad, en tanto por ciento, hay de encontrar el electrón $1s$ del hidrógeno a menos de $1,5a_0$ del núcleo?`,calc:'1-exp(-3)*(1+3+4.5)',r:57.7,u:'%',pista:r`$x=1,5$.`,sol:r`$1-e^{-3}(1+3+4,5)=1-0,423=0,577$, un $57,7\ud{\%}$.`}],
errores:[
['Decir que el electrón gira dentro del orbital','El orbital no es una caja. Es la propia función de onda del electrón.'],
['Aceptar combinaciones imposibles',r`No existen $1p$, $2d$ ni $3f$, porque $l$ no puede llegar a $n$.`],
['Confundir la densidad con la distribución radial',r`En el $1s$, $\psi^2$ es máxima en el núcleo y $P(r)$ vale allí cero. Una habla de un punto y la otra, de una capa entera.`]],
test:[
['base','¿Cuál de estos orbitales no existe?',['3d','2d','4s'],1,r`Con $n=2$, $l$ solo puede ser $0$ o $1$.`],
['base','¿Cuántos electrones caben en un orbital?',['Dos','Seis','Depende de n'],0,'Con espines opuestos.'],
['base',r`¿Qué indica el número cuántico $l$?`,['El tamaño','La orientación','La forma'],2,r`$n$ da el tamaño y $m_l$, la orientación.`],
['intermedio','¿Qué orbital tiene un plano nodal y ninguna esfera nodal?',['El 3s','El 2p','El 3p'],1,r`$n-l-1=0$ y $l=1$.`],
['intermedio','¿Qué ocurre en un nodo?',['El electrón va más deprisa','Cambia la carga','La probabilidad es cero'],2,r`Allí $\psi=0$ y cambia de signo.`],
['intermedio','El 2s penetra más que el 2p. ¿Qué significa?',['Que tiene más probabilidad muy cerca del núcleo','Que está en promedio más cerca','Que tiene menos nodos radiales'],0,r`Su distancia media es incluso mayor: $6a_0$ frente a $5a_0$.`],
['carrera',r`¿Qué valor de $m_l$ tiene el orbital real $p_x$?`,['1','0','Ninguno definido'],2,r`Es una mezcla de $m_l=1$ y $m_l=-1$.`],
['carrera','En el 1s, la distancia media es mayor que la más probable porque…',['la distribución tiene una cola larga','el núcleo repele al electrón','hay un nodo en medio'],0,'Las distancias grandes, aunque raras, suben la media.'],
['carrera','En el helio, los orbitales son…',['exactos','una aproximación de campo medio','inútiles'],1,'La repulsión entre los electrones impide una solución exacta con orbitales.']],
resumen:['Un orbital es una función de onda, y su cuadrado da la probabilidad de encontrar el electrón.',r`$n$ marca el tamaño y la energía, $l$ la forma y $m_l$ la orientación. En cada orbital caben dos electrones.`,'La distribución radial dice a qué distancias es más probable encontrarlo.',r`Hay $n-1$ nodos. La penetración distinta de s, p y d explica el orden de las energías con varios electrones.`],
fuentes:[['OpenStax · Química 2ed, 6.3 Desarrollo de la teoría cuántica',OS+'6-3-desarrollo-de-la-teoria-cuantica'],['Wikipedia · Orbital atómico',wiki('Orbital atómico')],['Wikipedia · Número cuántico',wiki('Número cuántico')]]
})

ampliar('Q01.05',{
minutos:55,
pregunta:'¿Por qué el hierro pierde antes los electrones 4s que los 3d, si los 4s se llenaron primero?',
clave:r`Porque las energías de los orbitales cambian con la carga y con la ocupación. Al construir átomos neutros, el orden de $n+l$ funciona casi siempre. Al quitar electrones salen primero los de **mayor $n$**, que están más lejos y mejor apantallados.`,
objetivos:['Escribir la configuración electrónica de un átomo o de un ion.','Contar electrones de valencia y desapareados.','Explicar las excepciones del cromo y del cobre.','Relacionar los electrones desapareados con el magnetismo y con la energía de intercambio.'],
requiere:['Q01.04'],
abre:['Q01.06','Q01.07','Q02.02','Q09.06'],
matematicas:[
{t:'Ordenar por una suma',p:[
r`La regla de llenado ordena los subniveles por $n+l$. Si dos empatan, va antes el de menor $n$. Para el $4s$, $4+0=4$. Para el $3d$, $3+2=5$. Para el $4p$, $4+1=5$. El orden es $4s$, $3d$, $4p$.`]},
{nivel:'intermedio',t:'Contar parejas',p:[
r`Con $N$ objetos se pueden formar $\frac{N(N-1)}{2}$ parejas distintas. Con cinco, $\frac{5\cdot4}{2}=10$.`]}],
niveles:{
base:[
{t:'Tres reglas para llenar',p:[
{lista:['**Construcción (Aufbau).** Se ocupan primero los orbitales de menor energía.','**Exclusión de Pauli.** Dos electrones por orbital como máximo, con espines opuestos.','**Hund.** En orbitales de la misma energía, los electrones se reparten uno en cada uno antes de emparejarse, con los espines paralelos.']},
{f:r`1s\;2s\;2p\;3s\;3p\;4s\;3d\;4p\;5s\;4d\;5p\;6s\;4f\;5d\;6p\;7s\ldots`},
r`El oxígeno tiene $8$ electrones: $1s^2\,2s^2\,2p^4$. Los cuatro del $2p$ se colocan en tres orbitales: uno lleno y dos con un solo electrón. Tiene dos electrones **desapareados**.`,
{figura:esquema({alto:130,ancho:480,titulo:'Diagrama de orbitales del oxígeno',piezas:[['trazo','M40 40h44v50h-44z',{}],['trazo','M130 40h44v50h-44z',{}],['trazo','M220 40h132v50h-132zM264 40v50M308 40v50',{}],['flecha',55,82,55,48,''],['flecha',70,48,70,82,'',{color:'var(--c2)'}],['flecha',145,82,145,48,''],['flecha',160,48,160,82,'',{color:'var(--c2)'}],['flecha',235,82,235,48,''],['flecha',250,48,250,82,'',{color:'var(--c2)'}],['flecha',286,82,286,48,''],['flecha',330,82,330,48,''],['texto',62,115,'1s'],['texto',152,115,'2s'],['texto',286,115,'2p']]}),pie:'Cada flecha es un electrón, y su sentido indica el espín.'}]},
{t:'Valencia y forma abreviada',p:[
r`Los electrones que cuentan en la química son los de la capa más externa, los de **valencia**. En los metales de transición se suman los del subnivel d a medio llenar. Lo de dentro se abrevia con el gas noble anterior: el cloro es $[\mathrm{Ne}]\,3s^2\,3p^5$ y tiene siete electrones de valencia. El sodio es $[\mathrm{Ne}]\,3s^1$, con uno.`,
'Los elementos de una misma columna de la tabla tienen la misma configuración externa. Por eso se parecen. Los átomos con la capa completa, los gases nobles, casi no reaccionan. Muchos iones comunes tienen la configuración de un gas noble: Na^{+}, Mg^{2+}, O^{2−} y F^{−} tienen los diez electrones del neón.']}],
intermedio:[
{t:'Metales de transición y excepciones',p:[
r`Del escandio al cinc se llenan los $3d$. Dos configuraciones se salen de la regla:`,
{tabla:{cab:['Elemento','Según la regla','Medida'],filas:[['Cr',r`$[\mathrm{Ar}]\,3d^4\,4s^2$`,r`$[\mathrm{Ar}]\,3d^5\,4s^1$`],['Cu',r`$[\mathrm{Ar}]\,3d^9\,4s^2$`,r`$[\mathrm{Ar}]\,3d^{10}\,4s^1$`]]}},
r`Las energías de $3d$ y $4s$ están tan próximas que decide la repulsión entre electrones. Tener seis electrones en seis orbitales con espines paralelos evita emparejar dos en el $4s$. En la segunda y la tercera series hay más excepciones: el paladio es $[\mathrm{Kr}]\,4d^{10}$, sin ningún electrón $5s$.`]},
{t:'Iones',p:[
r`Para formar un catión se quitan primero los electrones de mayor $n$. El hierro es $[\mathrm{Ar}]\,3d^6\,4s^2$. El Fe^{2+} es $[\mathrm{Ar}]\,3d^6$ y el Fe^{3+}, $[\mathrm{Ar}]\,3d^5$. En un ion positivo la carga nuclear pesa más y los $3d$, más próximos al núcleo, quedan claramente por debajo del $4s$.`,
r`Los electrones desapareados hacen que una sustancia sea atraída por un imán, es decir, **paramagnética**. Si solo cuenta el espín, el momento magnético en magnetones de Bohr es`,
{f:r`\mu=\sqrt{N(N+2)}\,\mu_B`},
r`con $N$ electrones desapareados. Medir $\mu$ con una balanza permite saber $N$. Si todos están emparejados, la sustancia es diamagnética y un imán la repele un poco.`]}],
carrera:[
{t:'La energía de intercambio',p:[
r`La regla de Hund no se debe a que los espines se atraigan. Dos electrones con espines paralelos no pueden estar en el mismo punto, porque su función de onda espacial es antisimétrica. Se evitan más, se estorban menos entre sí y se acercan más al núcleo. La energía baja en una cantidad $K$ por cada pareja de espines paralelos:`,
{f:r`E_{\text{int}}=-K\left[\frac{N_\uparrow(N_\uparrow-1)}{2}+\frac{N_\downarrow(N_\downarrow-1)}{2}\right]`},
r`Un subnivel $d^5$ con los cinco paralelos tiene diez parejas. Un $d^4$, seis. Pasar de $3d^4\,4s^2$ a $3d^5\,4s^1$ gana cuatro parejas en los $d$ y además evita el coste de emparejar en el $4s$. Es lo que compensa en el cromo.`,
r`La misma cuenta explica que la energía de ionización baje del nitrógeno, $2p^3$, al oxígeno, $2p^4$: el oxígeno pierde un electrón emparejado y no sacrifica ningún intercambio.`]},
{t:'Por qué «subnivel semilleno» no es una explicación',p:[
r`Se oye que el cromo busca un subnivel semilleno porque es muy estable. Pero el volframio, en el mismo grupo, es $5d^4\,6s^2$, y el níquel, con $3d^8\,4s^2$, está tan cerca de $3d^9\,4s^1$ que, promediando los niveles de cada configuración, la segunda queda más baja. No hay una regla sencilla que acierte siempre, y las excepciones se aprenden de los datos medidos. La configuración sale de un equilibrio entre la atracción del núcleo, la repulsión y el intercambio.`,
r`Tampoco es cierto que en el escandio el $3d$ tenga más energía que el $4s$. Está por debajo. El electrón se queda en $4s$ porque los $3d$ son muy compactos y la repulsión entre dos electrones allí es mayor. La energía de un orbital depende de qué otros orbitales estén ocupados. No es una lista fija.`]},
{t:'Una configuración no es un estado',p:[
r`Escribir $2p^2$ no dice cómo se orientan los espines ni los momentos angulares. A una configuración le corresponden varios estados con energías distintas, los términos espectroscópicos de [[Q01.07]]. En átomos muy pesados, incluso la configuración fundamental es una mezcla de varias.`]}]},
formulas:[
{n:'Orden de llenado',f:r`(n+l)\ \text{creciente; a igualdad, menor } n`,d:'Regla de Madelung. Para átomos neutros, con unas veinte excepciones.'},
{n:'Momento magnético de espín',f:r`\mu=\sqrt{N(N+2)}\,\mu_B`,d:r`$N$ es el número de electrones desapareados. Funciona bien en la primera serie de transición.`},
{n:'Parejas de intercambio',f:r`\Pi=\frac{N_\uparrow(N_\uparrow-1)}{2}+\frac{N_\downarrow(N_\downarrow-1)}{2}`,d:'Dentro de un mismo subnivel. Cada pareja estabiliza en K.'}],
ejemplo:{t:'El hierro y sus iones',p:[
r`Escribe las configuraciones de Fe ($Z=26$), Fe^{2+} y Fe^{3+}, y calcula el momento magnético de los dos iones si solo cuenta el espín.`,
{pasos:[
['Átomo neutro',r`$[\mathrm{Ar}]\,3d^6\,4s^2$: $18+6+2=26$.`],
['Fe^{2+}',r`Salen los dos $4s$: $[\mathrm{Ar}]\,3d^6$. En cinco orbitales, seis electrones: un par y $4$ desapareados.`],
['Fe^{3+}',r`$[\mathrm{Ar}]\,3d^5$. Cinco desapareados.`],
['Momentos',r`$\sqrt{4\cdot6}=4,90\,\mu_B$ y $\sqrt{5\cdot7}=5,92\,\mu_B$.`]]}],
fin:[r`En las sales de Fe^{3+} se miden unos $5,9\,\mu_B$, como predice el modelo. En las de Fe^{2+} se miden de $5,1$ a $5,5$, porque también aporta algo el momento orbital.`],
comprueba:[['18+6+2',26,''],['sqrt(4*6)',4.9,''],['sqrt(5*7)',5.92,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos electrones de valencia tiene el azufre ($Z=16$)?`,calc:'16-10',r:6,u:'',pista:r`$[\mathrm{Ne}]\,3s^2\,3p^4$.`,sol:r`Fuera del neón quedan $2+4=6$.`},
{nivel:'base',p:r`¿Cuántos electrones desapareados tiene el nitrógeno ($Z=7$)?`,calc:'7-4',r:3,u:'',pista:r`Los del $2p^3$, según Hund.`,sol:r`$1s^2\,2s^2\,2p^3$: uno en cada orbital $p$, en total $3$.`},
{nivel:'intermedio',p:r`¿Cuántos electrones $3d$ tiene el ion Co^{3+}? El cobalto tiene $Z=27$.`,calc:'27-18-3',r:6,u:'',pista:r`Se quitan primero los $4s$.`,sol:r`Co es $[\mathrm{Ar}]\,3d^7\,4s^2$. Al perder dos $4s$ y un $3d$ queda $3d^6$.`},
{nivel:'intermedio',p:r`¿Qué momento magnético de espín, en magnetones de Bohr, tiene el Cr^{3+} ($Z=24$)?`,calc:'sqrt(3*5)',r:3.87,u:'',pista:r`Es $3d^3$.`,sol:r`Tres desapareados: $\sqrt{3\cdot5}=3,87\,\mu_B$.`},
{nivel:'carrera',p:r`¿Cuántas parejas de intercambio hay en un subnivel $d^7$ con la ocupación que indica la regla de Hund?`,calc:'5*4/2+2*1/2',r:11,u:'',pista:'Cinco con un espín y dos con el otro.',sol:r`$\frac{5\cdot4}{2}+\frac{2\cdot1}{2}=10+1=11$.`},
{nivel:'carrera',p:r`Un complejo de una sola especie de metal de la primera serie da un momento magnético de $2,83\,\mu_B$. ¿Cuántos electrones desapareados tiene, si solo cuenta el espín?`,calc:'sqrt(1+2.83^2)-1',r:2,u:'',pista:r`$N(N+2)=\mu^2$.`,sol:r`$N^2+2N-8=0$, y $N=2$. Es lo que se espera de un Ni^{2+} octaédrico.`}],
errores:[
['Quitar primero los electrones 3d al formar un catión',r`Salen antes los de mayor $n$. El Fe^{2+} es $3d^6$ y no $3d^4\,4s^2$.`],
['Emparejar antes de tiempo',r`En $2p^3$ hay tres electrones solos y no un par y uno suelto.`],
['Creer que un semilleno es siempre más estable',r`Ayuda en el cromo, pero el volframio prefiere $5d^4\,6s^2$.`]],
test:[
['base','¿Qué regla obliga a repartir los electrones antes de emparejarlos?',['La de Hund','La de Pauli','La de Aufbau'],0,'En orbitales de la misma energía.'],
['base',r`¿Qué átomo es $[\mathrm{Ne}]\,3s^2\,3p^1$?`,['Magnesio','Sodio','Aluminio'],2,r`$10+3=13$.`],
['base','¿Qué par tiene el mismo número de electrones?',['Na y Mg','Na^{+} y F^{−}','Cl y Ar'],1,'Los dos tienen diez, como el neón.'],
['intermedio','La configuración del Mn^{2+} (Z = 25) es…',[r`$[\mathrm{Ar}]\,3d^3\,4s^2$`,r`$[\mathrm{Ar}]\,3d^5$`,r`$[\mathrm{Ar}]\,3d^4\,4s^1$`],1,r`Pierde los dos $4s$.`],
['intermedio','¿Qué ion es diamagnético?',['Cu^{2+}','Fe^{3+}','Zn^{2+}'],2,r`$3d^{10}$, todos emparejados.`],
['intermedio','¿Cuál es la configuración del cobre?',[r`$[\mathrm{Ar}]\,3d^{10}\,4s^1$`,r`$[\mathrm{Ar}]\,3d^9\,4s^2$`,r`$[\mathrm{Ar}]\,3d^8\,4s^2\,4p^1$`],0,'Es una de las excepciones.'],
['carrera','¿A qué se debe la energía de intercambio?',['A que los espines paralelos se atraen','A que los electrones de igual espín se evitan','A la gravedad del núcleo'],1,'Su función de onda espacial se anula cuando coinciden.'],
['carrera','¿Por qué baja la energía de ionización del N al O?',['Porque el O pierde un electrón emparejado','Porque el O tiene menos carga','Porque el O tiene más capas'],0,'No pierde intercambio y alivia repulsión.'],
['carrera',r`En el átomo de escandio, el orbital $3d$…`,[r`tiene más energía que el $4s$`,'no existe',r`tiene menos energía que el $4s$`],2,'El llenado depende de la energía total, que incluye las repulsiones.']],
resumen:[r`El orden de llenado sigue $n+l$, con dos electrones por orbital y repartidos según Hund.`,'Los electrones de valencia deciden la química.',r`En los cationes salen primero los de mayor $n$.`,'Los electrones desapareados dan paramagnetismo y se pueden contar midiendo el momento magnético.'],
fuentes:[['OpenStax · Química 2ed, 6.4 Estructura electrónica de los átomos',OS+'6-4-estructura-electronica-de-los-atomos-configuraciones-de-electrones'],['Wikipedia · Configuración electrónica',wiki('Configuración electrónica')],['Wikipedia · Regla de Hund',wiki('Regla de Hund')]]
})

ampliar('Q01.06',{
minutos:55,
pregunta:'El sodio tiene 11 protones. ¿Por qué su electrón de fuera se comporta como si solo hubiera dos?',
clave:r`Porque los otros diez electrones tapan casi toda la carga del núcleo. Lo que nota cada electrón es la **carga nuclear efectiva**, $Z^*=Z-\sigma$. Con ella se entienden de una vez los tamaños, las energías de ionización y casi toda la tabla periódica.`,
objetivos:['Explicar qué son el apantallamiento y la penetración.','Calcular la carga efectiva con las reglas de Slater.','Predecir tendencias comparando cargas efectivas.','Estimar energías con ella y con el método variacional en el helio.'],
requiere:['Q01.05'],
abre:['Q02.03','Q02.04','Q02.05'],
matematicas:[
{t:'Sumar contribuciones distintas',p:[
r`La constante de pantalla es una suma de grupos: número de electrones de cada grupo por lo que tapa cada uno. Con ocho electrones que tapan $0,85$ y dos que tapan $1$, $8\cdot0,85+2\cdot1$, es decir, $\sigma=8,8$.`]},
{nivel:'carrera',t:'Mínimo de una parábola',p:[
r`$f(x)=x^2-bx$ tiene el mínimo donde su derivada, $2x-b$, vale cero: $x=\frac b2$. Allí $f=-\frac{b^2}{4}$.`]}],
niveles:{
base:[
{t:'Electrones que estorban',p:[
r`El núcleo atrae a cada electrón con toda su carga, pero los demás electrones lo repelen. Desde fuera, los de las capas internas forman una nube negativa que cancela parte de la carga positiva. A eso se le llama **apantallamiento**.`,
{f:r`Z^*=Z-\sigma`},
r`$\sigma$ es la constante de pantalla. Si los diez electrones internos del sodio taparan del todo, el externo notaría $11-10=1$. En realidad nota algo más, unos $2,2$, porque a ratos se mete dentro de la nube.`]},
{t:'Qué pasa al moverse por la tabla',p:[
r`**Hacia la derecha** cada elemento añade un protón y un electrón. El nuevo electrón entra en la misma capa y tapa poco a sus compañeros. La carga efectiva crece, los electrones quedan más sujetos y el átomo se encoge.`,
r`**Hacia abajo** se añade una capa entera. La carga efectiva cambia poco, pero el electrón externo está mucho más lejos. El átomo es mayor y suelta el electrón con más facilidad.`,
{tabla:{cab:['Elemento','Li','Be','B','C','N','O','F'],filas:[[r`$Z^*$ del electrón externo, según Slater`,'1,30','1,95','2,60','3,25','3,90','4,55','5,20'],['Radio covalente (pm)','128','96','84','76','71','66','57']]}}]}],
intermedio:[
{t:'Las reglas de Slater',p:[
r`Slater propuso en 1930 unas reglas para estimar $\sigma$. Se escriben los electrones por grupos:`,
{f:r`(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)(5s,5p)\ldots`},
r`Los de grupos más a la derecha no cuentan. Los demás tapan así:`,
{tabla:{cab:['Electrón estudiado','Mismo grupo',r`Capa $n-1$`,r`Capas $n-2$ y anteriores`],filas:[['s o p','0,35 cada uno (0,30 en el 1s)','0,85 cada uno','1 cada uno'],['d o f','0,35 cada uno','1 cada uno','1 cada uno']]}},
r`Para un $3p$ del cloro, $(1s)^2(2s,2p)^8(3s,3p)^7$: $\sigma=6\cdot0,35+8\cdot0,85+2\cdot1=10,9$, y $Z^*=17-10,9=6,1$.`]},
{t:'Penetración: por qué el 3s está por debajo del 3p',p:[
r`En el hidrógeno, los orbitales de un mismo $n$ tienen la misma energía. Con más electrones, no. Un $3s$ tiene algo de probabilidad muy cerca del núcleo, donde nadie lo apantalla. Un $3p$ entra menos y un $3d$, casi nada. Por eso, en un átomo dado,`,
{f:r`E_{ns}<E_{np}<E_{nd}<E_{nf}`},
r`Las reglas de Slater juntan $s$ y $p$ en un grupo y no ven esta diferencia. Los cálculos de Clementi y Raimondi, más finos, dan para el sodio $Z^*=2,51$ en el $3s$. En el potasio, el $4s$ penetra tanto que queda por debajo del $3d$ vacío.`]}],
carrera:[
{t:'De la carga efectiva a la energía',p:[
r`Slater asigna a cada electrón la energía de un átomo con un solo electrón y carga $Z^*$:`,
{f:r`E=-13,6\ud{eV}\left(\frac{Z^*}{n^*}\right)^2`},
r`con un número cuántico efectivo $n^*=1$, $2$, $3$, $3,7$, $4,0$ y $4,2$ para $n$ de $1$ a $6$. La energía de ionización es la diferencia entre la suma de energías del ion y la del átomo. No basta con la energía del electrón que sale, porque al irse cambia la pantalla de los que se quedan.`,
r`En el helio, $\sigma=0,30$ y $Z^*=1,70$. La energía total es $2\cdot(-13,6)\cdot1,7^2=-78,6\ud{eV}$ y la del He^{+}, $-54,4\ud{eV}$. La diferencia, $24,2\ud{eV}$, se acerca mucho a los $24,59$ medidos.`]},
{t:'El helio con el método variacional',p:[
r`El principio variacional dice que la energía calculada con cualquier función de prueba es igual o mayor que la verdadera ([[F13.11]]). Se toma para cada electrón un $1s$ con una carga $\zeta$ ajustable. En hartrees ($1\ud{E_h}=27,2\ud{eV}$) la energía es`,
{f:r`E(\zeta)=\zeta^2-2Z\zeta+\tfrac58\zeta`},
r`El primer término es la cinética, el segundo la atracción del núcleo y el último la repulsión entre los dos electrones. El mínimo está en $\zeta=Z-\frac{5}{16}$. Para el helio, $\zeta=1,6875$ y $E=-\zeta^2=-2,848\ud{E_h}=-77,5\ud{eV}$. El valor real es $-79,0$. La pantalla de $\frac{5}{16}=0,3125$ que sale del cálculo es casi el $0,30$ de Slater.`]},
{t:'Contracciones',p:[
r`Los electrones $d$ y $f$ tapan mal, porque sus orbitales son difusos en ángulo y no se acercan al núcleo. A lo largo de los catorce lantánidos, $Z$ sube en $14$ y la pantalla, bastante menos. El tamaño baja en unos $17\ud{pm}$, la **contracción lantánida**. Por eso el hafnio es casi igual de grande que el circonio, que está justo encima, y cuesta tanto separarlos. La contracción de los $3d$ explica que el galio no sea mayor que el aluminio y que retenga mejor sus electrones.`]}]},
formulas:[
{n:'Carga nuclear efectiva',f:r`Z^*=Z-\sigma`,d:r`$\sigma$ es la constante de pantalla. Depende del electrón que se mire.`},
{n:'Slater, electrón s o p',f:r`\sigma=0,35\,N_n+0,85\,N_{n-1}+1\cdot N_{\le n-2}`,d:r`$N_n$ son los otros electrones de su grupo. En el $1s$ se usa $0,30$.`},
{n:'Slater, electrón d o f',f:r`\sigma=0,35\,N_{\text{grupo}}+1\cdot N_{\text{interiores}}`,d:'Los de los grupos escritos a su izquierda tapan una unidad cada uno.'},
{n:'Energía de un electrón',f:r`E=-13,6\ud{eV}\left(\frac{Z^*}{n^*}\right)^2`,d:'Estimación. Sirve sobre todo para comparar.'}],
ejemplo:{t:'¿Qué electrón pierde antes el cinc?',p:[
r`Calcula con Slater la carga efectiva de un electrón $4s$ y de uno $3d$ del cinc ($Z=30$), y compara sus energías.`,
{pasos:[
['Grupos',r`$(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s)^2$.`],
['Electrón 4s',r`$\sigma=1\cdot0,35+18\cdot0,85+10\cdot1=25,65$. $Z^*=4,35$.`],
['Electrón 3d',r`$\sigma=9\cdot0,35+18\cdot1=21,15$. $Z^*=8,85$.`],
['Energías',r`$4s$: $-13,6\left(\frac{4,35}{3,7}\right)^2=-18,8\ud{eV}$. $3d$: $-13,6\left(\frac{8,85}{3}\right)^2=-118\ud{eV}$.`]]}],
fin:[r`Los $3d$ están mucho más sujetos. El cinc pierde los dos $4s$ y forma solo Zn^{2+}. Los valores absolutos no son buenos (la primera ionización real es de $9,4\ud{eV}$), pero la comparación sí.`],
comprueba:[['30-(1*0.35+18*0.85+10)',4.35,''],['30-(9*0.35+18)',8.85,''],['-13.6[eV]*(4.35/3.7)^2',-18.8,'eV'],['-13.6[eV]*(8.85/3)^2',-118.4,'eV'],['2*13.6[eV]*1.7^2-54.4[eV]',24.2,'eV']]},
ejercicios:[
{nivel:'base',p:'Si los electrones internos taparan por completo y los de valencia nada, ¿qué carga efectiva notaría un electrón externo del azufre (Z = 16)?',calc:'16-10',r:6,u:'',pista:'Hay diez electrones internos.',sol:r`$16-10=6$. Con Slater sale algo menos, $5,45$, porque los de valencia también se tapan un poco entre sí.`},
{nivel:'base',p:r`Un electrón externo del magnesio ($Z=12$) tiene una constante de pantalla de $9,15$. ¿Qué carga efectiva nota?`,calc:'12-9.15',r:2.85,u:'',pista:r`$Z^*=Z-\sigma$.`,sol:r`$12-9,15=2,85$.`},
{nivel:'intermedio',p:r`Calcula con Slater la carga efectiva de un electrón $2p$ del oxígeno ($Z=8$).`,calc:'8-(5*0.35+2*0.85)',r:4.55,u:'',pista:r`Otros cinco en su grupo y dos en el $1s$.`,sol:r`$\sigma=5\cdot0,35+2\cdot0,85=3,45$. $Z^*=4,55$.`},
{nivel:'intermedio',p:r`Calcula con Slater la carga efectiva de un electrón $3d$ del hierro ($Z=26$, $3d^6\,4s^2$).`,calc:'26-(5*0.35+18)',r:6.25,u:'',pista:r`Los $4s$ no cuentan.`,sol:r`$\sigma=5\cdot0,35+18=19,75$. $Z^*=6,25$. Para un $4s$ sale $3,75$.`},
{nivel:'carrera',p:r`Con el método variacional, ¿qué energía total, en electronvoltios, se obtiene para el Li^{+} ($Z=3$, dos electrones)? Usa $1\ud{E_h}=27,21\ud{eV}$.`,calc:'-(3-5/16)^2*27.21[eV]',r:-196.5,u:'eV',pista:r`$E=-\left(Z-\frac5{16}\right)^2$ hartrees.`,sol:r`$\zeta=2,6875$. $E=-7,223\ud{E_h}=-196,5\ud{eV}$. El valor real es $-198,1$.`},
{nivel:'carrera',p:r`Con las energías de Slater, ¿qué energía de ionización sale para el litio? Los electrones $1s$ no cambian. Usa $13,6\ud{eV}$.`,calc:'13.6[eV]*((3-2*0.85)/2)^2',r:5.75,u:'eV',pista:r`$Z^*=3-2\cdot0,85$ y $n^*=2$.`,sol:r`$Z^*=1,30$. $13,6\left(\frac{1,30}{2}\right)^2=5,75\ud{eV}$. El valor medido es $5,39$.`}],
errores:[
['Creer que la carga efectiva es la misma para todos los electrones',r`En el sodio, un $1s$ nota $10,7$ y el $3s$, $2,2$.`],
['Contar como pantalla los electrones de fuera','Según las reglas de Slater, los que están en grupos exteriores no tapan nada.'],
['Pensar que la carga efectiva baja al descender en un grupo','Se mantiene o crece un poco. Los átomos son mayores porque el electrón externo está en una capa más alta.']],
test:[
['base','¿Qué apantalla mejor a un electrón de valencia?',['Otro electrón de su capa','Un electrón interno','Un neutrón'],1,'Está entre él y el núcleo casi siempre.'],
['base','¿Cómo cambia la carga efectiva de izquierda a derecha en un periodo?',['Baja','No cambia','Sube'],2,'Cada protón nuevo se tapa solo en parte.'],
['base','Una carga efectiva mayor produce un átomo…',['más pequeño','más grande','más reactivo siempre'],0,'El núcleo tira más de la nube.'],
['intermedio','¿Qué orbital penetra más?',['3p','3s','3d'],1,'Tiene más probabilidad junto al núcleo.'],
['intermedio',r`Según Slater, ¿cuánto tapa un electrón $1s$ a otro $1s$?`,['0,30','0,85','1,00'],0,'Es el único grupo con ese valor.'],
['intermedio',r`Para un electrón $3d$, ¿cuánto tapa cada electrón $3p$?`,['0,35','0,85','1,00'],2,r`Para los $d$ y $f$, todos los grupos interiores tapan una unidad.`],
['carrera','¿Por qué el hafnio y el circonio tienen casi el mismo tamaño?',['Por la contracción lantánida','Por la regla de Hund','Porque tienen la misma masa'],0,r`Los $4f$ apantallan mal.`],
['carrera','La energía obtenida con una función de prueba es…',['menor que la real','igual o mayor que la real','siempre exacta'],1,'Es el principio variacional.'],
['carrera','En el helio, la carga efectiva óptima del cálculo variacional es…',['2,00','1,31','1,69'],2,r`$2-\frac5{16}=1,6875$.`]],
resumen:[r`Cada electrón nota una carga efectiva $Z^*=Z-\sigma$.`,r`A la derecha de un periodo, $Z^*$ sube y el átomo se encoge.`,'Las reglas de Slater dan una estimación rápida. Los orbitales s penetran más que los p y los d.',r`Los electrones $d$ y $f$ tapan mal, y de ahí vienen las contracciones.`],
fuentes:[['OpenStax · Química 2ed, 6.5 Variaciones periódicas de las propiedades de los elementos',OS+'6-5-variaciones-periodicas-de-las-propiedades-de-los-elementos'],['Wikipedia · Carga nuclear efectiva',wiki('Carga nuclear efectiva')],['Wikipedia · Reglas de Slater',wiki('Reglas de Slater')]]
})

ampliar('Q01.07',{
minutos:65,
pregunta:'Dos átomos de carbono con la misma configuración pueden tener energías distintas. ¿Qué los diferencia?',
clave:r`Cómo están orientados los espines y los momentos orbitales de sus electrones. Una configuración agrupa varios estados. Cada uno se nombra con un **término**, $^{2S+1}L_J$, y las reglas de Hund dicen cuál tiene menos energía.`,
objetivos:['Calcular el espín total y la multiplicidad.','Contar los microestados de una configuración.','Obtener el término fundamental con las reglas de Hund.','Explicar el desdoblamiento por la interacción espín-órbita y calcular el factor de Landé.'],
requiere:['Q01.05'],
abre:['Q01.08','Q09.10'],
matematicas:[
{t:'Sumar espines',p:[
r`Cada electrón desapareado aporta $\tfrac12$ si todos apuntan igual. Con tres, $S=\tfrac32$. Los emparejados suman cero.`]},
{nivel:'intermedio',t:'Combinaciones',p:[
r`El número de formas de elegir $k$ huecos entre $N$ es $\binom Nk=\frac{N!}{k!\,(N-k)!}$. Para dos entre seis, $\frac{6\cdot5}{2}=15$.`]},
{nivel:'carrera',t:'Sumar dos momentos angulares',p:[
r`Dos momentos $j_1$ y $j_2$ se combinan en valores que van de $|j_1-j_2|$ a $j_1+j_2$, de uno en uno. Con $1$ y $1$ salen $0$, $1$ y $2$. Cada valor $J$ tiene $2J+1$ orientaciones.`]}],
niveles:{
base:[
{t:'Multiplicidad',p:[
r`Se suman los espines de los electrones desapareados para obtener $S$. La **multiplicidad** es $2S+1$, el número de orientaciones posibles del espín total en un campo magnético.`,
{tabla:{cab:['Desapareados',r`$S$`,r`$2S+1$`,'Nombre','Ejemplo'],filas:[['0','0','1','Singlete','He, Ne'],['1','1/2','2','Doblete','H, Na'],['2','1','3','Triplete','C, O'],['3','3/2','4','Cuartete','N'],['5','5/2','6','Sextete','Mn, Fe^{3+}']]}},
'Los nombres se usan también en moléculas. El oxígeno del aire, O_{2}, es un triplete: tiene dos electrones desapareados y un imán lo atrae. Casi todas las moléculas orgánicas son singletes, y ese desajuste es una de las razones de que la madera no arda sola al aire.']},
{t:'El experimento que lo muestra',p:[
r`En 1922 Stern y Gerlach hicieron pasar un haz de átomos de plata por un imán con un campo desigual. El haz se partió en dos. La plata tiene un solo electrón desapareado, un doblete, y sus dos orientaciones se separan. Si el espín pudiera apuntar en cualquier dirección, se habría visto una mancha continua.`,
r`Con átomos de cinc, que tienen todos sus electrones emparejados, el haz no se divide. Con nitrógeno, un cuartete, salen cuatro.`]}],
intermedio:[
{t:'Microestados',p:[
r`Un **microestado** es una forma concreta de colocar los electrones, indicando $m_l$ y $m_s$ de cada uno. Un subnivel $p$ tiene seis huecos ($3$ orbitales por $2$ espines). Con dos electrones hay`,
{f:r`\binom62=15`},
r`microestados. Un $d^2$ tiene $\binom{10}{2}=45$. No todos tienen la misma energía, porque en unos los electrones se estorban más que en otros. Los que comparten el momento orbital total $L$ y el espín total $S$ forman un término.`,
{tabla:{cab:[r`$L$`,'0','1','2','3','4'],filas:[['Letra que se usa','S','P','D','F','G']]}},
r`Un término $^{2S+1}L$ reúne $(2S+1)(2L+1)$ microestados. Para $p^2$ salen tres: $^3P$, $^1D$ y $^1S$, con $9+5+1=15$. La cuenta cuadra.`]},
{t:'Las reglas de Hund, completas',p:[
{pasos:[
['Primera',r`El término de mayor $S$ tiene menos energía.`],
['Segunda',r`A igual $S$, el de mayor $L$.`],
['Tercera',r`El valor de $J$: si el subnivel está a menos de la mitad, $J=|L-S|$. Si está a más de la mitad, $J=L+S$.`]]},
r`En la práctica se dibujan las cajas, se ponen los electrones con el espín hacia arriba empezando por el mayor $m_l$, y se suma. Para $p^2$: $m_l=1$ y $0$, así que $L=1$ y $S=1$. Es un $^3P_0$, el estado fundamental del carbono.`,
'Las reglas solo valen para hallar el término fundamental. No sirven para ordenar los demás.']}],
carrera:[
{t:'La interacción espín-órbita',p:[
r`Desde el electrón, el núcleo gira alrededor y crea un campo magnético que actúa sobre su espín. Esa interacción separa cada término en niveles con distinto $J$:`,
{f:r`E_{SO}=\frac{A}{2}\left[J(J+1)-L(L+1)-S(S+1)\right]`},
r`De ahí sale la **regla del intervalo de Landé**: la separación entre $J-1$ y $J$ es proporcional a $J$. En el carbono, los niveles $^3P_1$ y $^3P_2$ están a $16,4$ y $43,4\ud{cm^{-1}}$ sobre el $^3P_0$. La razón entre los intervalos, $27,0/16,4=1,65$, se parece al $2$ previsto.`,
r`En el sodio, el nivel $3p$ se parte en $^2P_{1/2}$ y $^2P_{3/2}$, y la luz amarilla de las farolas tiene dos líneas, a $589,0$ y $589,6\ud{nm}$. La constante crece mucho con la carga nuclear, casi como $Z^4$ en átomos con un solo electrón. En el plomo ya compite con la repulsión entre electrones.`]},
{t:'Cuando L y S dejan de servir',p:[
r`En los átomos ligeros se suman primero los momentos orbitales por un lado y los espines por otro. Es el acoplamiento **LS** o de Russell-Saunders. En los muy pesados la interacción espín-órbita gana, y cada electrón combina antes su $l$ y su $s$ en un $j$ propio: es el acoplamiento **jj**. La mayoría de los elementos pesados está en medio. Solo $J$ y la paridad son siempre buenas etiquetas.`,
r`Esto tiene consecuencias. La luz no cambia el espín, así que los saltos entre singletes y tripletes están prohibidos ($\Delta S=0$). En el mercurio, la mezcla espín-órbita permite la línea de $254\ud{nm}$, de triplete a singlete, y es la que hace funcionar los tubos fluorescentes y las lámparas germicidas.`]},
{t:'Factor de Landé y magnetismo',p:[
r`El momento magnético de un nivel es $\mu=g_J\sqrt{J(J+1)}\,\mu_B$, con`,
{f:r`g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}`},
r`Si $L=0$, $g_J=2$ y se recupera $\sqrt{N(N+2)}$. En los lantánidos, los $4f$ están protegidos y esta fórmula acierta casi siempre. En los metales $3d$ los átomos vecinos bloquean el momento orbital, y funciona mejor la fórmula de solo espín ([[Q09.10]]).`]}]},
formulas:[
{n:'Multiplicidad',f:r`2S+1`,d:r`$S=\frac N2$ con $N$ electrones desapareados y paralelos.`},
{n:'Microestados de una configuración',f:r`\binom{2(2l+1)}{k}`,d:r`$k$ electrones en un subnivel $l$. Si hay varios subniveles incompletos, se multiplican.`},
{n:'Microestados de un término',f:r`(2S+1)(2L+1)`,d:r`Cada nivel $J$ tiene $2J+1$, y su suma coincide.`},
{n:'Factor de Landé',f:r`g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}`,d:r`Acoplamiento LS, con el factor $g$ del electrón redondeado a $2$.`}],
ejemplo:{t:'El término fundamental del oxígeno',p:[
r`Halla el término fundamental del átomo de oxígeno, $2p^4$, y comprueba cuántos microestados tiene la configuración.`,
{pasos:[
['Colocar',r`Tres electrones hacia arriba en $m_l=1,0,-1$ y el cuarto hacia abajo en $m_l=1$.`],
['Espín',r`$S=\frac32-\frac12=1$: triplete.`],
['Momento orbital',r`$M_L=1+0-1+1=1$, así que $L=1$: término P.`],
['J',r`El subnivel está a más de la mitad: $J=L+S=2$. Resultado: $^3P_2$.`],
['Microestados',r`$\binom64=15$, los mismos que en $p^2$.`]]}],
fin:[r`Un subnivel con dos huecos da los mismos términos que otro con dos electrones: $^3P$, $^1D$ y $^1S$. Cambia el orden de $J$. En el carbono el más bajo es $^3P_0$ y en el oxígeno, $^3P_2$.`],
comprueba:[['6*5*4*3/(4*3*2)',15,''],['3*3+1*5+1',15,''],['(2*2+1)+(2*1+1)+1',9,''],['1+(2*3+1*2-1*2)/(2*2*3)',1.5,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué multiplicidad tiene un átomo con cuatro electrones desapareados y paralelos?',calc:'2*(4/2)+1',r:5,u:'',pista:r`$S=\frac42$.`,sol:r`$S=2$ y $2S+1=5$: un quintete, como el hierro.`},
{nivel:'base',p:'¿En cuántos haces se dividiría un haz de átomos con S = 1 y sin momento orbital en el experimento de Stern y Gerlach?',calc:'2*1+1',r:3,u:'',pista:'Tantos como orientaciones.',sol:r`$2S+1=3$.`},
{nivel:'intermedio',p:r`¿Cuántos microestados tiene la configuración $d^3$?`,calc:'10*9*8/(3*2)',r:120,u:'',pista:r`$\binom{10}{3}$.`,sol:r`$\frac{10\cdot9\cdot8}{6}=120$.`},
{nivel:'intermedio',p:r`¿Cuánto vale $L$ en el término fundamental de una configuración $d^3$?`,calc:'2+1+0',r:3,u:'',pista:r`Coloca los tres electrones en los mayores $m_l$.`,sol:r`$2+1+0=3$: es un $^4F$. Lo tienen el V^{2+} y el Cr^{3+}.`},
{nivel:'carrera',p:r`Calcula el momento magnético, en magnetones de Bohr, del Nd^{3+}, cuyo nivel fundamental es $^4I_{9/2}$ ($S=\frac32$, $L=6$).`,calc:'g1=1+(4.5*5.5+1.5*2.5-6*7)/(2*4.5*5.5); g1*sqrt(4.5*5.5)',r:3.62,u:'',pista:r`Primero $g_J$, que sale menor que $1$.`,sol:r`$g_J=1+\frac{24,75+3,75-42}{49,5}=0,727$. $\mu=0,727\sqrt{24,75}=3,62\,\mu_B$. Se miden entre $3,5$ y $3,6$.`},
{nivel:'carrera',p:r`Las dos líneas amarillas del sodio están a $588,995$ y $589,592\ud{nm}$. ¿Qué separación hay entre los niveles $^2P_{3/2}$ y $^2P_{1/2}$, en $\mathrm{cm^{-1}}$?`,calc:'1/(588.995[nm])-1/(589.592[nm])',r:17.2,u:'1/cm',pista:'Resta los inversos de las longitudes de onda, en centímetros.',sol:r`$\frac{1}{588,995\cdot10^{-7}}-\frac{1}{589,592\cdot10^{-7}}=16978,1-16960,9=17,2\ud{cm^{-1}}$.`}],
errores:[
['Confundir la multiplicidad con el número de electrones desapareados','Con dos desapareados es tres. Hay que sumar uno.'],
[r`Usar la tercera regla siempre como $J=L+S$`,r`Solo si el subnivel está a más de la mitad. Con la mitad justa, $L=0$ y no hay elección.`],
['Usar las reglas de Hund para ordenar los estados excitados','Solo identifican el fundamental.']],
test:[
['base','¿Qué multiplicidad tiene un átomo con todos los electrones emparejados?',['0','1','2'],1,r`$S=0$, y $2\cdot0+1=1$.`],
['base','¿En cuántos haces se dividió la plata en el experimento de Stern y Gerlach?',['Uno','Tres','Dos'],2,'Un electrón desapareado tiene dos orientaciones.'],
['base','El O_{2} del aire es…',['un triplete','un singlete','un doblete'],0,'Tiene dos electrones desapareados.'],
['intermedio',r`¿Qué letra corresponde a $L=2$?`,['P','F','D'],2,'S, P, D, F para 0, 1, 2 y 3.'],
['intermedio',r`¿Cuál es el término fundamental del nitrógeno, $2p^3$?`,[r`$^2D$`,r`$^4S$`,r`$^3P$`],1,r`$S=\frac32$ y $L=1+0-1=0$.`],
['intermedio',r`¿Cuántos microestados tiene un término $^3F$?`,['21','10','9'],0,r`$3\cdot7=21$.`],
['carrera','¿Qué causa las dos líneas amarillas del sodio?',['Los isótopos','El efecto Doppler','La interacción espín-órbita'],2,r`Separa $^2P_{1/2}$ y $^2P_{3/2}$.`],
['carrera','En los átomos muy pesados, el acoplamiento se acerca al…',['LS','jj','de solo espín'],1,'La interacción espín-órbita supera a la repulsión.'],
['carrera','¿Por qué emite el mercurio la línea de 254 nm, si va de triplete a singlete?',['Porque el espín-órbita mezcla estados','Porque no tiene electrones 6s','Porque Pauli no se cumple'],0,r`En un átomo pesado, $\Delta S=0$ es una regla aproximada.`]],
resumen:[r`La multiplicidad $2S+1$ cuenta las orientaciones del espín total.`,'Una configuración tiene muchos microestados, agrupados en términos.',r`El término fundamental tiene el mayor $S$ y, a igualdad, el mayor $L$.`,r`El espín-órbita separa cada término en niveles $J$ y gana importancia en los átomos pesados.`],
fuentes:[['LibreTexts · 8.10 Las reglas de Hund y los símbolos de término','https://espanol.libretexts.org/Quimica/Qu%C3%ADmica_F%C3%ADsica_y_Te%C3%B3rica/Qu%C3%ADmica_F%C3%ADsica_(LibreTexts)/08:_%C3%81tomos_multielectr%C3%B3n/8.10:_Las_reglas_de_Hund_determinan_los_s%C3%ADmbolos_de_t%C3%A9rmino_de_los_estados_electr%C3%B3nicos_terrestres'],['Wikipedia · Acoplamiento de momento angular',wiki('Acoplamiento de momento angular')],['Wikipedia · Regla de Hund',wiki('Regla de Hund')]]
})

ampliar('Q01.08',{
minutos:55,
pregunta:'¿Cómo se puede saber cuánto sujeta un átomo a cada uno de sus electrones?',
clave:r`Arrancándolos con luz de energía conocida y midiendo con qué velocidad salen. La **espectroscopia fotoelectrónica** resta las dos energías y da la de enlace: $E_i=h\nu-E_c$. Aparece un pico por cada subnivel, la mejor prueba de que los orbitales no son un invento.`,
objetivos:['Distinguir absorción, emisión y fotoemisión.','Calcular energías de ionización a partir de un espectro fotoelectrónico.','Interpretar posiciones e intensidades de los picos.','Usar la distribución de Boltzmann, la ley de Moseley y el desplazamiento químico.'],
requiere:['Q01.03','Q01.05'],
abre:['Q11.04','Q11.09'],
matematicas:[
{t:'De electronvoltios a kilojulios por mol',p:[
r`Un electronvoltio por átomo son $96,5\ud{kJ/mol}$. Se obtiene multiplicando $1,602\cdot10^{-19}\ud{J}$ por el número de Avogadro. Así $13,6\ud{eV}$ son $1312\ud{kJ/mol}$.`]},
{nivel:'carrera',t:'El factor de Boltzmann',p:[
r`En equilibrio a temperatura $T$, el cociente entre las poblaciones de dos niveles es $\frac{N_2}{N_1}=\frac{g_2}{g_1}e^{-\Delta E/k_BT}$. $g$ es el número de estados de cada nivel y $k_B=8,617\cdot10^{-5}\ud{eV/K}$. A temperatura ambiente, $k_BT=0,0257\ud{eV}$.`]}],
niveles:{
base:[
{t:'Tres maneras de preguntar a un átomo',p:[
{tabla:{cab:['Técnica','Qué se hace','Qué se mide'],filas:[['Emisión','Se excita con una llama o una descarga','La luz que suelta al bajar de nivel'],['Absorción','Se ilumina','La luz que falta después'],['Fotoemisión','Se ilumina con fotones de mucha energía','La energía de los electrones que arranca']]}},
r`Las dos primeras se han visto con el hidrógeno en [[Q01.03]]. Un poco de sal en la llama de la cocina la pone amarilla: son los átomos de sodio, a $589\ud{nm}$. El litio da rojo carmín, a $671$. El cobre, verde azulado. Los fuegos artificiales se hacen con esas sales.`]},
{t:'Contar capas',p:[
r`Si un fotón de energía $h\nu$ arranca un electrón, parte de la energía se gasta en soltarlo y el resto queda como energía cinética:`,
{f:r`h\nu=E_i+E_c`},
r`Se conoce $h\nu$, se mide $E_c$ y se obtiene $E_i$. Los electrones de un átomo de neón salen con tres energías distintas, no con diez ni con una:`,
{tabla:{cab:['Pico','Energía de ionización','Electrones'],filas:[['1s','870 eV','2'],['2s','48,5 eV','2'],['2p','21,6 eV','6']]}},
'Cada pico es un subnivel, y su área es más o menos proporcional al número de electrones que contiene. Los 1s están cuarenta veces más sujetos que los 2p.']}],
intermedio:[
{t:'Ultravioleta y rayos X',p:[
{figura:grafica({x:[0,60],y:[0,7],ejeX:'energía de ionización (eV)',ejeY:'intensidad relativa',titulo:'Espectro fotoelectrónico idealizado del neón en la zona de valencia',series:[{f:x=>6*Math.exp(-(((x-21.6)/1)**2)),nombre:'2p, seis electrones',relleno:true},{f:x=>2*Math.exp(-(((x-48.5)/1)**2)),nombre:'2s, dos electrones',relleno:true}]}),pie:'Zona de valencia del neón. El pico 1s queda muy lejos, a 870 eV.'},
r`Con luz ultravioleta de helio, de $21,22\ud{eV}$, solo se llega a los electrones de valencia. Es la UPS. Con rayos X, por ejemplo la línea Kα del aluminio, de $1486,6\ud{eV}$, se llega a los internos. Es la **XPS**.`,
r`Las energías de los electrones internos identifican al elemento: $1s$ del carbono, unos $285\ud{eV}$; del nitrógeno, $400$; del oxígeno, $532$. Los electrones solo escapan de los primeros nanómetros, así que la XPS analiza superficies. En un sólido, la energía se mide desde el nivel de Fermi y hay que restar la función de trabajo del aparato: $E_i=h\nu-E_c-\phi$.`]},
{t:'Lo que sigue a un hueco interno',p:[
r`Al arrancar un electrón $1s$ queda un hueco, y lo ocupa otro de una capa superior. La energía sobrante sale de dos maneras:`,
{lista:['Como un fotón de rayos X característico. Es la **fluorescencia de rayos X**, que se usa para analizar aleaciones, suelos y cuadros sin tocarlos.','Expulsando otro electrón, el **electrón Auger**. Domina en los elementos ligeros.']},
r`Moseley midió en 1913 esos rayos X y vio que la raíz cuadrada de su frecuencia crece en línea recta con un número entero. Era $Z$. Desde entonces la tabla periódica se ordena por el número atómico, y quedó claro qué elementos faltaban.`]}],
carrera:[
{t:'La ley de Moseley',p:[
r`La línea Kα viene del salto de $n=2$ a $n=1$. El electrón que baja ve la carga del núcleo tapada por el otro $1s$:`,
{f:r`E_{K\alpha}\approx\frac34\cdot13,6\ud{eV}\cdot(Z-1)^2`},
r`Para el cobre, $10,2\cdot28^2=8,00\ud{keV}$, y el valor medido es $8,05$. Que una fórmula de Bohr funcione tan bien se debe a que los electrones externos apenas influyen en los niveles internos.`]},
{t:'Desplazamiento químico y teorema de Koopmans',p:[
r`La energía del $1s$ de un carbono depende un poco de sus vecinos. En el trifluoroacetato de etilo hay cuatro carbonos y la XPS muestra cuatro picos, separados hasta $8\ud{eV}$. Cuanto más positivo queda un átomo, más le cuesta soltar otro electrón. Permite distinguir silicio de óxido de silicio, o Fe^{2+} de Fe^{3+}, en una superficie.`,
r`El **teorema de Koopmans** aproxima la energía de ionización por la del orbital cambiada de signo, $E_i\approx-\varepsilon$. Supone que los demás electrones no se reacomodan al irse uno. Sí lo hacen, y eso baja la energía del ion. También se desprecia la correlación, que actúa al revés. En los electrones de valencia los dos errores casi se compensan. En los internos la relajación llega a decenas de electronvoltios.`]},
{t:'Poblaciones: absorber o emitir',p:[
r`En una llama a $2500\ud{K}$, de cada $6000$ átomos de sodio solo uno está excitado. Sale de $\frac{N_2}{N_1}=3\,e^{-2,104/0,2154}=1,7\cdot10^{-4}$. Los demás están en el nivel fundamental, listos para absorber.`,
r`Por eso la absorción atómica depende poco de la temperatura de la llama, y la emisión, muchísimo: con $10\ud{K}$ más, la población excitada sube casi un $4\ud{\%}$. Para elementos con el primer nivel excitado muy alto, como el cinc, la emisión en llama no sirve y se recurre a un plasma a unos $8000\ud{K}$ ([[Q11.09]]).`]}]},
formulas:[
{n:'Efecto fotoeléctrico en un átomo',f:r`E_i=h\nu-E_c`,d:r`En fase gaseosa. En un sólido se resta además la función de trabajo $\phi$.`},
{n:'Cambio de unidades',f:r`1\ud{eV}\equiv96,485\ud{kJ/mol}\equiv8065,5\ud{cm^{-1}}`,d:'Energía por partícula, por mol y en número de ondas.'},
{n:'Ley de Moseley',f:r`E_{K\alpha}\approx10,2\ud{eV}\,(Z-1)^2`,d:'Buena hasta Z de unos 50. En los pesados hay que corregir por la relatividad.'},
{n:'Distribución de Boltzmann',f:r`\frac{N_2}{N_1}=\frac{g_2}{g_1}e^{-\Delta E/k_BT}`,d:r`$k_B=8,617\cdot10^{-5}\ud{eV/K}$. En equilibrio térmico.`}],
ejemplo:{t:'¿Qué hay en esta superficie?',p:[
r`Se ilumina una muestra con rayos X de $1486,6\ud{eV}$. Los electrones llegan a un analizador con función de trabajo de $4,5\ud{eV}$ y dan picos a $950,1$ y $1197,1\ud{eV}$ de energía cinética. ¿Qué elementos tiene?`,
{pasos:[
['Primer pico',r`$E_i=1486,6-950,1-4,5=532,0\ud{eV}$. Es el $1s$ del oxígeno.`],
['Segundo pico',r`$E_i=1486,6-1197,1-4,5=285,0\ud{eV}$. Es el $1s$ del carbono.`],
['Conclusión','La superficie tiene carbono y oxígeno. Puede ser un polímero, o la suciedad que cubre casi cualquier cosa expuesta al aire.']]}],
fin:['Ese carbono de contaminación aparece casi siempre, y muchos laboratorios lo usan para calibrar la escala.'],
comprueba:[['1486.6[eV]-950.1[eV]-4.5[eV]',532,'eV'],['1486.6[eV]-1197.1[eV]-4.5[eV]',285,'eV'],['0.75*13.6[eV]*28^2',8,'keV'],['1[eV]*6.022e23[1/mol]',96.5,'kJ/mol']]},
ejercicios:[
{nivel:'base',p:'Un fotón de 21,22 eV arranca de un átomo de argón un electrón que sale con 5,46 eV. ¿Cuál es la energía de ionización?',calc:'21.22[eV]-5.46[eV]',r:15.76,u:'eV',pista:'Resta la energía cinética.',sol:r`$21,22-5,46=15,76\ud{eV}$.`},
{nivel:'base',p:'La llama del litio es roja, de 670,8 nm. ¿Qué energía, en electronvoltios, tiene cada fotón?',calc:'6.626e-34[J*s]*2.998e8[m/s]/(670.8[nm])',r:1.85,u:'eV',pista:r`$E=\frac{1240}{\lambda}$.`,sol:r`$\frac{1240}{670,8}=1,85\ud{eV}$.`},
{nivel:'intermedio',p:'El pico 2p del neón está a 21,6 eV. ¿Cuánto es en kilojulios por mol?',calc:'21.6[eV]*6.022e23[1/mol]',r:2084,u:'kJ/mol',pista:r`$96,5\ud{kJ/mol}$ por electronvoltio.`,sol:r`$21,6\cdot96,485=2084\ud{kJ/mol}$, la primera energía de ionización del neón.`},
{nivel:'intermedio',p:'Con rayos X de 1253,6 eV (Kα del magnesio), ¿qué energía cinética tienen los electrones 1s de un gas de nitrógeno, con energía de ionización de 409,9 eV?',calc:'1253.6[eV]-409.9[eV]',r:843.7,u:'eV',pista:'En un gas no se resta la función de trabajo.',sol:r`$1253,6-409,9=843,7\ud{eV}$.`},
{nivel:'carrera',p:r`Con la ley de Moseley, ¿qué energía, en kiloelectronvoltios, tiene la línea Kα del molibdeno ($Z=42$)?`,calc:'0.75*13.606[eV]*41^2',r:17.15,u:'keV',pista:r`$10,2\,(Z-1)^2$.`,sol:r`$10,204\cdot41^2=17\,150\ud{eV}=17,15\ud{keV}$. El valor medido es $17,48$.`},
{nivel:'carrera',p:r`¿Cuántos átomos de sodio están excitados por cada millón en una llama a $2500\ud{K}$? $\Delta E=2,104\ud{eV}$, $g_2=6$ y $g_1=2$.`,calc:'1e6*3*exp(-2.104/(8.617e-5*2500))',r:172,u:'',pista:r`$k_BT=0,2154\ud{eV}$.`,sol:r`$3e^{-9,767}=1,72\cdot10^{-4}$, es decir, $172$ por millón.`,tol:.03}],
errores:[
['Pensar que un pico fotoelectrónico es un electrón','Es un subnivel. Los seis electrones 2p del neón dan un solo pico, más intenso.'],
['Leer al revés la escala','Mucha energía cinética significa que el electrón estaba poco sujeto.'],
['Creer que la XPS analiza el interior','Los electrones solo escapan de unos pocos nanómetros. Lo que se ve es la superficie.']],
test:[
['base','En la fotoemisión se mide…',['la luz emitida','la energía cinética de los electrones','la temperatura del gas'],1,r`Y de ahí sale $E_i=h\nu-E_c$.`],
['base','¿Cuántos picos da el neón en fotoemisión?',['Tres','Diez','Uno'],0,'1s, 2s y 2p.'],
['base','¿De qué color pone la llama la sal común?',['Verde','Roja','Amarilla'],2,'Es la emisión del sodio.'],
['intermedio','¿Qué técnica llega a los electrones internos?',['La UPS','La XPS','La emisión en llama'],1,'Hacen falta fotones de rayos X.'],
['intermedio','¿Qué demostró Moseley?',['Que el orden de los elementos es Z','Que la masa ordena la tabla','Que los rayos X son partículas'],0,r`$\sqrt\nu$ crece en línea recta con $Z$.`],
['intermedio','Tras arrancar un electrón interno, un átomo ligero suele emitir…',['un neutrón','una partícula alfa','un electrón Auger'],2,'En los pesados domina la fluorescencia de rayos X.'],
['carrera',r`El $1s$ de un carbono unido a tres flúor está a más energía porque el carbono…`,['tiene más protones','está más positivo','tiene más masa'],1,'El flúor le retira carga y los electrones que quedan están más sujetos.'],
['carrera','¿Qué desprecia el teorema de Koopmans?',['La relajación de los demás electrones','La carga del núcleo','La energía del fotón'],0,'Supone que los orbitales no cambian al ionizar.'],
['carrera','¿Qué técnica depende más de la temperatura de la llama?',['La absorción','Las dos igual','La emisión'],2,'Depende de los pocos átomos excitados, con un factor exponencial.']],
resumen:['La emisión y la absorción muestran las diferencias entre niveles.',r`La fotoemisión da la energía de cada subnivel: $E_i=h\nu-E_c$.`,'Las energías internas identifican al elemento, y sus pequeños desplazamientos, su entorno.','Los rayos X característicos siguen la ley de Moseley y ordenaron la tabla por el número atómico.'],
fuentes:[['Wikipedia · Espectroscopia de fotoemisión',wiki('Espectroscopia de fotoemisión')],['Wikipedia · Espectroscopia de fotoelectrones emitidos por rayos X',wiki('Espectroscopia de fotoelectrones emitidos por rayos X')],['OpenStax · Química 2ed, 6.1 Energía electromagnética',OS+'6-1-energia-electromagnetica']]
})

ampliar('Q01.09',{
minutos:55,
pregunta:'¿Cómo se sabe la edad de un trozo de madera sin preguntar a nadie?',
clave:r`Midiendo cuánto carbono 14 le queda. Un ser vivo lo renueva y al morir deja de hacerlo. Se reduce a la mitad cada $5730$ años. Los **radioisótopos** se comportan químicamente como los demás átomos de su elemento, pero avisan de dónde están.`,
objetivos:['Usar el periodo de semidesintegración para calcular cantidades y edades.','Explicar qué es un trazador y poner ejemplos.','Calcular con la dilución isotópica.','Interpretar un efecto isotópico cinético y elegir un radioisótopo para un uso.'],
requiere:['Q01.02'],
abre:['F15.02','B13.10'],
matematicas:[
{t:'Mitades sucesivas',p:[
r`Tras $n$ periodos queda $\left(\frac12\right)^n$. No hace falta que $n$ sea entero: con $1,5$ periodos queda $0,5^{1,5}=0,354$.`]},
{nivel:'intermedio',t:'Despejar un exponente',p:[
r`Para hallar $t$ en $f=e^{-\lambda t}$ se toman logaritmos: $\ln f=-\lambda t$, y $t=-\frac{\ln f}{\lambda}$. Como $\ln\frac12=-0,693$, $\lambda=\frac{0,693}{t_{1/2}}$.`]}],
niveles:{
base:[
{t:'Átomos que cambian solos',p:[
r`Algunos núcleos son inestables. Tarde o temprano emiten una partícula o radiación y se convierten en otro. No se puede predecir cuándo lo hará uno, pero sí qué parte de muchos lo hará. El **periodo de semidesintegración**, $t_{1/2}$, es el tiempo en que desaparece la mitad:`,
{f:r`N=N_0\left(\tfrac12\right)^{t/t_{1/2}}`},
{tabla:{cab:['Isótopo','Periodo','Uso'],filas:[['Tecnecio 99m','6,01 h','Gammagrafías'],['Flúor 18','110 min','Tomografías PET'],['Yodo 131','8,02 días','Tiroides'],['Cobalto 60','5,27 años','Esterilizar y radioterapia'],['Carbono 14','5730 años','Datar restos orgánicos'],['Uranio 238','4470 millones de años','Datar rocas']]}},
r`La **actividad** es el número de desintegraciones por segundo, en becquerels (Bq). La física de estos procesos y las dosis están en [[F15.02]] y [[F15.07]]. Aquí interesa para qué los usa un químico.`]},
{t:'Trazadores: seguir a un átomo',p:[
'Un átomo radiactivo reacciona como sus hermanos estables. Si se pone en una molécula, se puede seguir su camino con un detector, aunque haya una cantidad ínfima.',
{lista:['Con agua marcada con ^{18}O (que es estable, pero se distingue por su masa) se demostró que el oxígeno que desprenden las plantas viene del agua y no del CO_{2}.','Calvin siguió el ^{14}C en algas y descubrió paso a paso cómo fijan el carbono.','En un hospital se inyecta glucosa marcada con ^{18}F. Se acumula donde más se gasta, como en el cerebro o en un tumor.','Un poco de trazador en una tubería enterrada señala dónde está la fuga.']}]}],
intermedio:[
{t:'Datar con carbono 14',p:[
r`Los rayos cósmicos producen ^{14}C en la atmósfera sin parar. Los seres vivos lo incorporan y mantienen una proporción casi constante, de un átomo por cada billón de carbonos. Al morir, solo se pierde:`,
{f:r`t=\frac{t_{1/2}}{\ln2}\,\ln\frac{A_0}{A}`},
r`$A_0$ es la actividad de un ser vivo, unos $0,23\ud{Bq}$ por gramo de carbono, y $A$ la de la muestra. A partir de unos $50\,000$ años queda tan poco que no se distingue del fondo.`,
'La proporción en la atmósfera ha cambiado con el tiempo, así que la edad se corrige con una curva hecha con anillos de árboles. El carbón y el petróleo ya no tienen ^{14}C, y al quemarlos se diluye el del aire. Las pruebas nucleares de los años sesenta casi lo duplicaron.']},
{t:'Dilución isotópica',p:[
r`Sirve para medir cuánto hay de algo sin tener que extraerlo todo. Se añade una masa $m_0$ del mismo compuesto marcado, con actividad específica $a_0$ (en becquerels por gramo). Se mezcla bien, se aísla una porción pura, por pequeña que sea, y se mide su actividad específica, $a$. La actividad total no ha cambiado:`,
{f:r`m=m_0\left(\frac{a_0}{a}-1\right)`},
'Con isótopos estables y un espectrómetro de masas se hace lo mismo. Es uno de los métodos más exactos que existen para certificar materiales de referencia.']}],
carrera:[
{t:'Efecto isotópico cinético',p:[
r`Cambiar un hidrógeno por deuterio no altera la energía electrónica, pero sí la vibración. La energía del punto cero de un enlace es $\frac12hc\tilde\nu$, y la del C–D, más pesado, es menor. Para romperlo hay que subir más. Si en el estado de transición la vibración se ha perdido,`,
{f:r`\frac{k_H}{k_D}=\exp\left[\frac{hc(\tilde\nu_H-\tilde\nu_D)}{2k_BT}\right]`},
r`Con $2900$ y $2100\ud{cm^{-1}}$ sale cerca de $7$ a temperatura ambiente. Si al marcar una posición la reacción va siete veces más despacio, ese enlace se rompe en la etapa que marca la velocidad. Si no cambia nada, no. Valores mucho mayores delatan que el hidrógeno atraviesa la barrera por **efecto túnel**, como en algunas enzimas ([[Q06.08]]).`]},
{t:'Elegir un radioisótopo',p:[
{tabla:{cab:['Qué se necesita','Qué conviene'],filas:[['Ver desde fuera del cuerpo','Emisor gamma puro, de 100 a 200 keV'],['Destruir un tumor desde dentro','Emisor beta o alfa, de corto alcance'],['Poca dosis al paciente','Periodo de unas horas'],['Seguir una ruta metabólica en un tubo','Beta de baja energía: ^{14}C, ^{3}H']]}},
r`El ^{99m}Tc cumple lo primero y lo tercero. Emite gammas de $140\ud{keV}$ y se obtiene en el propio hospital de un generador de molibdeno 99, de $66\ud{h}$ de periodo. La química hace el resto: según a qué ligando se una el tecnecio, irá al hueso, al corazón o al riñón. La cantidad es ridícula. Un gigabecquerel de ^{99m}Tc pesa $5\ud{ng}$.`]},
{t:'Análisis por activación',p:[
r`Se irradia la muestra con neutrones y algunos núcleos se vuelven radiactivos. La energía de los gammas que emiten identifica el elemento, y su intensidad da la cantidad. Durante la irradiación, la actividad crece como $A=N\sigma\phi\,(1-e^{-\lambda t})$, con un flujo $\phi$ y una sección eficaz $\sigma$. No hay que disolver nada y se detectan nanogramos de oro, arsénico o manganeso. Se usa con piezas arqueológicas y con meteoritos.`]}]},
formulas:[
{n:'Ley de desintegración',f:r`N=N_0e^{-\lambda t}=N_0\left(\tfrac12\right)^{t/t_{1/2}}`,d:r`$\lambda=\frac{\ln2}{t_{1/2}}$. Vale igual para la actividad.`},
{n:'Actividad',f:r`A=\lambda N`,d:r`En becquerels, con $\lambda$ en $\mathrm{s^{-1}}$.`},
{n:'Edad por carbono 14',f:r`t=\frac{t_{1/2}}{\ln2}\ln\frac{A_0}{A}`,d:'Edad sin calibrar. Supone que la proporción inicial era como la actual.'},
{n:'Dilución isotópica',f:r`m=m_0\left(\frac{a_0}{a}-1\right)`,d:r`$a_0$ y $a$ son actividades por gramo, antes y después de mezclar.`},
{n:'Efecto isotópico cinético máximo',f:r`\frac{k_H}{k_D}=e^{hc(\tilde\nu_H-\tilde\nu_D)/2k_BT}`,d:r`$\frac{hc}{k_B}=1,439\ud{cm\,K}$. Sin efecto túnel.`}],
ejemplo:{t:'La viga de una iglesia',p:[
r`Una viga tiene una actividad de $0,204\ud{Bq}$ por gramo de carbono. En la madera recién cortada es de $0,227$. ¿Qué edad tiene?`,
{pasos:[
['Constante',r`$\lambda=\frac{\ln2}{5730}=1,210\cdot10^{-4}\ud{a^{-1}}$ (por año).`],
['Cociente',r`$\frac{A_0}{A}=\frac{0,227}{0,204}=1,113$.`],
['Edad',r`$t=\frac{\ln1,113}{1,210\cdot10^{-4}}=883$ años.`]]}],
fin:[r`Comprobación: $0,227\cdot0,5^{883/5730}=0,204$. Un error de $0,002\ud{Bq}$ en la medida cambia la edad en unos $80$ años, y además falta calibrar. El dato es la fecha en que murió el árbol, no la de la obra.`],
comprueba:[['5730/ln(2)*ln(0.227/0.204)',883,''],['0.227[Bq]*0.5^(883/5730)',.204,'Bq'],['1e9[Bq]*6.01[h]/ln(2)/(6.022e23[1/mol])*99[g/mol]',5.13,'ng']]},
ejercicios:[
{nivel:'base',p:'Una muestra de yodo 131 (8,02 días) tiene 400 MBq. ¿Qué actividad tendrá al cabo de 24,06 días?',calc:'400[MBq]*0.5^3',r:50,u:'MBq',pista:'Son tres periodos justos.',sol:r`$\frac{400}{2^3}=50\ud{MBq}$.`},
{nivel:'base',p:'Un hueso conserva la cuarta parte del carbono 14 original. ¿Qué edad tiene, en años?',calc:'2*5730',r:11460,u:'',pista:'Han pasado dos periodos.',sol:r`$2\cdot5730=11\,460$ años.`},
{nivel:'intermedio',p:'Se prepara flúor 18 (109,8 min) y se usa tres horas después. ¿Qué porcentaje queda?',calc:'0.5^(180/109.8)',r:32.1,u:'%',pista:r`$\left(\frac12\right)^{t/t_{1/2}}$.`,sol:r`$0,5^{180/109,8}=0,321$, un $32,1\ud{\%}$.`},
{nivel:'intermedio',p:'A una mezcla se añaden 5,0 mg de penicilina marcada, de 800 Bq/mg. Se aísla un poco de penicilina pura y da 200 Bq/mg. ¿Cuánta penicilina había al principio?',calc:'5[mg]*(800/200-1)',r:15,u:'mg',pista:'La actividad se ha diluido cuatro veces.',sol:r`$5,0\left(\frac{800}{200}-1\right)=15\ud{mg}$.`},
{nivel:'carrera',p:r`Calcula el efecto isotópico $\frac{k_H}{k_D}$ máximo a $298\ud{K}$ si las vibraciones son de $2900$ y $2100\ud{cm^{-1}}$. Usa $\frac{hc}{k_B}=1,439\ud{cm\,K}$.`,calc:'exp(1.439*800/(2*298))',r:6.9,u:'',pista:r`El exponente es $\frac{1,439\cdot800}{2\cdot298}$.`,sol:r`$e^{1,932}=6,9$.`},
{nivel:'carrera',p:r`Un miligramo de oro tiene $3,06\cdot10^{18}$ átomos. Se irradia un tiempo igual a un periodo del ^{198}Au en un flujo de $10^{16}\ud{m^{-2}s^{-1}}$. La sección eficaz es de $9,87\cdot10^{-27}\ud{m^2}$. ¿Qué actividad se alcanza, en megabecquerels?`,calc:'3.06e18*9.87e-27[m^2]*1e16[1/m^2/s]*(1-0.5)',r:151,u:'MBq',pista:r`Tras un periodo, $1-e^{-\lambda t}=\frac12$.`,sol:r`$3,06\cdot10^{18}\cdot9,87\cdot10^{-27}\cdot10^{16}\cdot0,5=1,51\cdot10^8\ud{Bq}=151\ud{MBq}$.`}],
errores:[
['Pensar que tras dos periodos no queda nada','Queda la cuarta parte. Cada periodo quita la mitad de lo que había al empezar ese periodo.'],
['Datar con carbono 14 una roca o un dinosaurio','No contienen carbono de un ser vivo reciente, y en 66 millones de años no queda ni un átomo.'],
['Creer que un trazador radiactivo se comporta de otra manera','Químicamente es casi idéntico. Solo el hidrógeno, por la gran diferencia de masa, se nota mucho.']],
test:[
['base','Tras tres periodos queda…',['un tercio','un sexto','un octavo'],2,r`$\left(\frac12\right)^3$.`],
['base','¿Por qué funciona un trazador?',['Porque reacciona más deprisa','Porque reacciona igual y se detecta','Porque pesa menos'],1,'Tiene los mismos electrones que el isótopo estable.'],
['base','¿Qué se puede datar con carbono 14?',['Una viga de madera','Una roca volcánica','Una moneda de plata'],0,'Solo restos que estuvieron vivos.'],
['intermedio','¿Por qué hay que calibrar las edades de carbono 14?',['Porque el periodo cambia','Porque la proporción en el aire ha variado','Porque la madera se seca'],1,'Se usan anillos de árboles de edad conocida.'],
['intermedio','En la dilución isotópica hace falta…',['aislar un poco de sustancia pura','recuperar toda la sustancia','conocer el periodo exacto'],0,'Es su gran ventaja.'],
['intermedio','¿Qué efecto tiene quemar carbón sobre el carbono 14 del aire?',['Lo aumenta','No lo cambia','Lo diluye'],2,'El carbón es tan antiguo que ya no tiene.'],
['carrera',r`Al cambiar C–H por C–D, la reacción va igual de rápido. ¿Qué se deduce?`,['Que ese enlace no se rompe en la etapa lenta','Que hay efecto túnel','Que no hay reacción'],0,r`Si se rompiera, $\frac{k_H}{k_D}$ rondaría de $2$ a $7$.`],
['carrera','¿Por qué el tecnecio 99m es bueno para diagnóstico?',['Porque emite partículas alfa','Porque dura años','Porque emite gammas y dura horas'],2,'Los gammas salen del cuerpo y la dosis es pequeña.'],
['carrera',r`¿Qué energía cambia al sustituir H por D?`,['La electrónica','La del punto cero','La del núcleo de carbono'],1,'Depende de la masa a través de la frecuencia de vibración.']],
resumen:[r`En cada periodo desaparece la mitad de los núcleos: $N=N_0\,(\frac12)^{t/t_{1/2}}$.`,'Los trazadores siguen el camino de un átomo en una reacción, un organismo o una tubería.','El carbono 14 data restos orgánicos de hasta unos 50 000 años, con calibración.','La dilución isotópica mide cantidades, y el efecto isotópico cinético, qué enlace se rompe en la etapa lenta.'],
fuentes:[['OpenStax · Química 2ed, 21.3 Decaimiento radiactivo',OS+'21-3-decaimiento-radiactivo'],['OpenStax · Química 2ed, 21.5 Usos de los radioisótopos',OS+'21-5-usos-de-los-radioisotopos'],['Wikipedia · Datación por radiocarbono',wiki('Datación por radiocarbono')],['Wikipedia · Efecto isotópico cinético',wiki('Efecto isotópico cinético')]]
})

ampliar('Q01.10',{
minutos:50,
pregunta:'¿De dónde salió el hierro de tu sangre?',
clave:r`De estrellas que explotaron antes de que existiera el Sol. El hidrógeno y casi todo el helio vienen de los primeros minutos del universo. Los elementos hasta el hierro se fabrican por **fusión** en las estrellas. Los más pesados, casi todos por **captura de neutrones**.`,
objetivos:['Decir en qué proceso se forma cada grupo de elementos.','Interpretar la curva de abundancias.','Calcular la energía de una reacción de fusión a partir de las masas.','Usar escalas logarítmicas de abundancia y estimar edades con dos isótopos.'],
requiere:['Q01.02'],
abre:['F16.09','Q02.10'],
matematicas:[
{t:'Escala logarítmica',p:[
r`Las abundancias van de $1$ a $10^{-12}$. Para verlas juntas se dibuja el logaritmo decimal: cada unidad es un factor $10$. De $7,5$ a $4,5$ hay tres unidades, un factor $1000$.`]},
{nivel:'intermedio',t:'Masa que se convierte en energía',p:[
r`Se restan las masas de los productos a las de los reactivos. Cada unidad de masa atómica equivale a $931,5\ud{MeV}$. Las masas se necesitan con seis decimales, porque la diferencia es pequeña.`]}],
niveles:{
base:[
{t:'Qué abunda y dónde',p:[
{tabla:{cab:['Lugar','Los más abundantes, en masa'],filas:[['Universo','Hidrógeno 74 %, helio 24 %, todo lo demás 2 %'],['Corteza terrestre','Oxígeno 46 %, silicio 28 %, aluminio 8 %, hierro 5 %'],['La Tierra entera','Hierro 32 %, oxígeno 30 %, silicio 15 %, magnesio 14 %'],['Cuerpo humano','Oxígeno 65 %, carbono 18 %, hidrógeno 10 %, nitrógeno 3 %']]}},
'La Tierra perdió casi todo el hidrógeno y el helio, porque son gases ligeros y se formó cerca del Sol. El hierro se hundió en el núcleo. Por eso la corteza se parece tan poco al resto.']},
{t:'Tres fábricas',p:[
{lista:['**El Big Bang.** En los primeros veinte minutos se formaron hidrógeno, helio y una pizca de litio. Después el universo se enfrió y no dio tiempo a más.','**Las estrellas.** Funden hidrógeno en helio. Las mayores siguen con carbono, oxígeno, neón y silicio, hasta llegar al hierro. Los elementos salen al espacio con los vientos estelares y las explosiones.','**Sucesos violentos.** En explosiones de supernova y en choques de estrellas de neutrones se forman elementos como el oro, el platino y el uranio.']},
'Falta un caso raro. El litio, el berilio y el boro se destruyen en las estrellas. La mayor parte sale de rayos cósmicos que rompen átomos de carbono y oxígeno en el espacio. Por eso son tan escasos siendo tan ligeros.']}],
intermedio:[
{t:'Por qué la fusión se para en el hierro',p:[
r`Al unir núcleos ligeros, el producto pesa menos que los reactivos y la diferencia sale como energía. Para fabricar un helio con cuatro hidrógenos:`,
{f:r`\Delta m=4\cdot1,007825-4,002602=0,028698\ud{u}\quad\Rightarrow\quad 26,7\ud{MeV}`},
r`La energía de enlace por nucleón crece hasta el entorno del hierro, unos $8,8\ud{MeV}$, y luego baja despacio. Fundir hierro consume energía en lugar de darla. Cuando el centro de una estrella grande se convierte en hierro, se queda sin fuente de energía y se hunde en menos de un segundo.`,
r`El paso difícil es el del carbono. Dos helios dan ^{8}Be, que se rompe en $10^{-16}\ud{s}$. Solo si un tercero llega a tiempo se forma ^{12}C. Es el **proceso triple alfa** y necesita unos cien millones de kelvin.`]},
{t:'La curva de abundancias',p:[
{figura:grafica({x:[1,30],y:[0,12.5],ejeX:'número atómico, Z',ejeY:'log de la abundancia (H = 12)',titulo:'Abundancia de los treinta primeros elementos en el sistema solar',series:[{puntos:[[1,12],[2,10.93],[3,3.26],[4,1.30],[5,2.79],[6,8.43],[7,7.83],[8,8.69],[9,4.42],[10,7.93],[11,6.24],[12,7.60],[13,6.45],[14,7.51],[15,5.41],[16,7.12],[17,5.23],[18,6.40],[19,5.03],[20,6.34],[21,3.15],[22,4.95],[23,3.93],[24,5.64],[25,5.43],[26,7.50],[27,4.99],[28,6.22],[29,4.19],[30,4.56]]}],marcas:[{x:6,y:8.43,texto:'C'},{x:8,y:8.69,texto:'O'},{x:26,y:7.5,texto:'Fe'},{x:4,y:1.3,texto:'Be'}]}),pie:'Datos del Sol y de meteoritos (Asplund y otros, 2009). Cada unidad es un factor diez.'},
{lista:['Baja muy deprisa al aumentar Z.','Hay un hueco enorme en Li, Be y B.','Hay un pico en el hierro, el final de la fusión.','Va en zigzag: los elementos con Z par abundan más que sus vecinos impares. Es la **regla de Oddo y Harkins**. Los protones emparejados forman núcleos más estables, y muchos se construyen añadiendo núcleos de helio.']}]}],
carrera:[
{t:'Los primeros minutos',p:[
r`Un segundo después del Big Bang, protones y neutrones dejaron de convertirse unos en otros, con unos seis protones por neutrón. Hasta que se pudo formar deuterio pasaron unos minutos, y algunos neutrones se desintegraron. Quedó $\frac np\approx\frac17$. Casi todos los neutrones acabaron en ^{4}He, así que la fracción de masa de helio es`,
{f:r`Y=\frac{2\,(n/p)}{1+n/p}=\frac{2/7}{8/7}=0,25`},
r`Coincide con lo que se mide en el gas menos contaminado por estrellas. Es una de las pruebas más firmes del modelo ([[F16.09]]). No hay núcleos estables con $5$ ni con $8$ nucleones, y ahí se atascó la fabricación.`]},
{t:'Capturar neutrones: lento o rápido',p:[
r`Un neutrón no tiene carga y entra en un núcleo sin que nada lo rechace. Si el núcleo resultante es inestable, sufre una desintegración beta y sube un puesto en la tabla. Todo depende de qué ocurre antes.`,
{tabla:{cab:['','Proceso s (lento)','Proceso r (rápido)'],filas:[['Neutrones por cm³',r`$10^7$ a $10^{11}$`,r`Más de $10^{20}$`],['Entre dos capturas','Años: da tiempo a desintegrarse','Milésimas de segundo'],['Dónde','Gigantes rojas','Choques de estrellas de neutrones y algunas supernovas'],['Elementos típicos','Estroncio, bario, plomo','Oro, platino, europio, uranio']]}},
r`En 2017 se detectaron las ondas gravitatorias de un choque de estrellas de neutrones, GW170817, y su luz mostró elementos pesados recién hechos, entre ellos estroncio. Todavía se discute qué parte del oro viene de ahí. Los elementos por encima del bismuto solo se hacen por el proceso r, porque el lento se detiene ante los núcleos alfa.`]},
{t:'Escalas y edades',p:[
r`Los astrónomos usan $A(X)=12+\log_{10}\frac{N_X}{N_H}$ y comparan con el Sol mediante $[\mathrm{Fe/H}]$. Una estrella con $[\mathrm{Fe/H}]=-2$ tiene cien veces menos hierro que el Sol: se formó pronto, con gas poco reciclado.`,
r`Dos isótopos de periodos distintos hacen de reloj. El proceso r produce unos $1,35$ átomos de ^{235}U por cada ^{238}U, y hoy quedan $0,00725$. Si se hubieran formado todos a la vez, $t=\frac{\ln(1,35/0,00725)}{\lambda_{235}-\lambda_{238}}=6300$ millones de años. Son más que los $4570$ del sistema solar, como debe ser. En la realidad se formaron poco a poco a lo largo de la historia de la galaxia.`]}]},
formulas:[
{n:'Energía de una reacción nuclear',f:r`Q=\left(\sum m_{\text{reactivos}}-\sum m_{\text{productos}}\right)\cdot931,5\ud{MeV/u}`,d:'Masas atómicas, en u. Si es positiva, se libera energía.'},
{n:'Helio primordial',f:r`Y=\frac{2\,(n/p)}{1+n/p}`,d:'Fracción de la masa. Supone que todos los neutrones acaban en helio 4.'},
{n:'Abundancia logarítmica',f:r`A(X)=12+\log_{10}\frac{N_X}{N_H}`,d:'Cociente de números de átomos. El hidrógeno vale 12.'},
{n:'Reloj de dos isótopos',f:r`t=\frac{\ln(R_0/R)}{\lambda_1-\lambda_2}`,d:r`$R$ es el cociente entre el isótopo 1, que se desintegra más deprisa, y el 2.`}],
ejemplo:{t:'Cuánto dura el Sol',p:[
r`El Sol emite $3,83\cdot10^{26}\ud{W}$ fundiendo hidrógeno. ¿Cuántas toneladas de hidrógeno gasta por segundo? Si puede gastar $2,0\cdot10^{29}\ud{kg}$, ¿cuánto vivirá?`,
{pasos:[
['Energía por helio',r`$26,73\ud{MeV}=4,283\cdot10^{-12}\ud{J}$.`],
['Reacciones por segundo',r`$\frac{3,83\cdot10^{26}}{4,283\cdot10^{-12}}=8,94\cdot10^{37}$.`],
['Hidrógeno gastado',r`$8,94\cdot10^{37}\cdot4\cdot1,0078\cdot1,6605\cdot10^{-27}=5,99\cdot10^{11}\ud{kg/s}$, unos $600$ millones de toneladas.`],
['Duración',r`$\frac{2,0\cdot10^{29}}{5,99\cdot10^{11}}=3,3\cdot10^{17}\ud{s}$, unos $10\,600$ millones de años.`]]}],
fin:['El Sol lleva 4570 millones de años brillando. Está hacia la mitad de su vida.'],
comprueba:[['(4*1.007825-4.002602)*931.5[MeV]',26.73,'MeV'],['3.83e26[W]/(26.73[MeV])*4*1.007825[u]/(1[s])*1[s]',5.99e11,'kg/s'],['2e29[kg]/(5.99e11[kg/s])/(365.25[d])',1.058e10,'']]},
ejercicios:[
{nivel:'base',p:'En la escala logarítmica, el carbono está en 8,43 y el boro, en 2,79. ¿Cuántas unidades logarítmicas los separan?',calc:'8.43-2.79',r:5.64,u:'',pista:'Es una resta.',sol:r`$8,43-2,79=5,64$. Hay más de cuatrocientos mil átomos de carbono por cada uno de boro.`},
{nivel:'base',p:'Una persona de 70 kg tiene un 65 % de su masa en oxígeno. ¿Cuántos kilos son?',calc:'70[kg]*0.65',r:45.5,u:'kg',pista:'La mayor parte está en el agua.',sol:r`$70\cdot0,65=45,5\ud{kg}$.`},
{nivel:'intermedio',p:'¿Cuánta energía libera el proceso triple alfa? La masa del helio 4 es 4,002602 u y la del carbono 12, 12 u.',calc:'(3*4.002602-12)*931.5[MeV]',r:7.27,u:'MeV',pista:r`$Q=\Delta m\cdot931,5$.`,sol:r`$(12,007806-12)\cdot931,5=7,27\ud{MeV}$.`},
{nivel:'intermedio',p:r`¿Qué fracción de la masa del hidrógeno, en tanto por ciento, se convierte en energía al formar helio?`,calc:'(4*1.007825-4.002602)/(4*1.007825)',r:.712,u:'%',pista:r`$\frac{\Delta m}{m}$.`,sol:r`$\frac{0,028698}{4,0313}=0,00712$, un $0,712\ud{\%}$.`},
{nivel:'carrera',p:'Si al empezar la nucleosíntesis hubiera habido un neutrón por cada cinco protones, ¿qué fracción de la masa sería helio?',calc:'2*0.2/(1+0.2)',r:.333,u:'',pista:r`$\frac np=0,2$.`,sol:r`$Y=\frac{0,4}{1,2}=0,333$.`},
{nivel:'carrera',p:r`Con $\frac{^{235}\mathrm{U}}{^{238}\mathrm{U}}=0,00725$ hoy, ¿cuánto valía ese cociente hace $2,0$ mil millones de años? Periodos: $0,704$ y $4,468$ mil millones de años.`,calc:'0.00725*exp(ln(2)*2*(1/0.704-1/4.468))',r:.0381,u:'',pista:r`$R=R_{\text{hoy}}\,e^{(\lambda_{235}-\lambda_{238})t}$.`,sol:r`$\lambda_{235}-\lambda_{238}=0,829$. $0,00725\,e^{1,659}=0,0381$. Con un $3,7\ud{\%}$ de ^{235}U funcionó un reactor nuclear natural en Oklo, Gabón.`}],
errores:[
['Decir que todos los elementos se formaron en el Big Bang','Solo hidrógeno, helio y trazas de litio.'],
['Creer que el Sol fabricará oro','No tiene masa suficiente para pasar del carbono y el oxígeno.'],
['Confundir abundancia en la corteza con abundancia en el universo','El oxígeno domina la corteza, pero en el universo hay unos dos mil átomos de hidrógeno por cada uno de oxígeno.']],
test:[
['base','¿Qué elementos se formaron en los primeros minutos del universo?',['Hidrógeno y helio','Carbono y oxígeno','Hierro y níquel'],0,'Y una traza de litio.'],
['base','¿Cuál es el elemento más abundante de la corteza terrestre?',['El hierro','El silicio','El oxígeno'],2,'Forma parte de silicatos y óxidos.'],
['base','¿Por qué hay tan poco berilio?',['Porque es muy ligero y escapa','Porque las estrellas lo destruyen','Porque es radiactivo'],1,'La mayor parte sale de los rayos cósmicos.'],
['intermedio','¿Por qué se detiene la fusión en el hierro?',['Porque fundirlo no libera energía','Porque se agota el hidrógeno','Porque el hierro es magnético'],0,'Está en el máximo de energía de enlace por nucleón.'],
['intermedio','Según la regla de Oddo y Harkins, ¿qué elemento abunda más?',['El aluminio (13)','El silicio (14)','El fósforo (15)'],1,'Tiene Z par.'],
['intermedio','¿Qué se necesita para formar carbono en una estrella?',['Un neutrón y un boro','Dos litios','Tres núcleos de helio'],2,'Es el proceso triple alfa.'],
['carrera','¿Qué distingue al proceso r del s?',['Que usa protones','Que las capturas son más rápidas que la beta','Que ocurre en el Sol'],1,'Se acumulan muchos neutrones antes de desintegrarse.'],
['carrera',r`Una estrella tiene $[\mathrm{Fe/H}]=-1$. ¿Cuánto hierro tiene respecto al Sol?`,['Un décimo','Diez veces más','La mitad'],0,'Es una escala logarítmica decimal.'],
['carrera','¿Por qué el Big Bang apenas produjo núcleos más pesados que el helio?',['Porque no había protones','Porque hacía demasiado frío desde el principio','Porque no hay núcleos estables de masa 5 y 8'],2,'Y el universo se enfrió antes de poder saltar ese hueco.']],
resumen:['El hidrógeno y el helio vienen del Big Bang, los elementos hasta el hierro, de la fusión en las estrellas, y los pesados, de capturas de neutrones.','Las abundancias bajan con Z, con un hueco en Li, Be y B y un pico en el hierro.','Los elementos de Z par abundan más que los impares.','Los isótopos de vida larga permiten datar la formación de los elementos.'],
fuentes:[['Wikipedia · Nucleosíntesis estelar',wiki('Nucleosíntesis estelar')],['Wikipedia · Abundancia de los elementos químicos',wiki('Abundancia de los elementos químicos')],['Asplund y otros · The Chemical Composition of the Sun (2009)','https://arxiv.org/abs/0909.0948']]
})
