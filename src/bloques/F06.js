// Bloque F06 · Fluidos
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F06.01',{
minutos:50,
pregunta:'¿Cómo puede una persona levantar un coche empujando un pedal?',
clave:r`Porque lo que un líquido encerrado transmite no es la fuerza, sino la **presión**: fuerza repartida entre área. La misma presión sobre un pistón cien veces más ancho da una fuerza cien veces mayor. A cambio, el pistón pequeño tiene que recorrer cien veces más camino.`,
objetivos:['Calcular densidades y presiones y pasar de unas unidades a otras.','Explicar la presión atmosférica y sus efectos.','Aplicar el principio de Pascal a una prensa hidráulica.','Definir la presión en un punto de un fluido y usar el módulo de compresibilidad.'],
requiere:['F01.02','F03.02'],
abre:['F06.02','F06.03','F06.05'],
matematicas:[
{t:'Áreas y diámetros',p:[
r`El área de un círculo es $\pi r^2=\frac{\pi d^2}{4}$. Va con el cuadrado del diámetro: un tubo del doble de diámetro tiene cuatro veces más área, y uno diez veces más ancho, cien. Para pasar unidades, $1\ud{m^2}=10\,000\ud{cm^2}$ y $1\ud{m^3}=1000$ litros.`]},
{nivel:'carrera',t:'Cociente en el límite',p:[
r`La densidad en un punto es $\varrho=\frac{\dd m}{\dd V}$: la masa de un trozo pequeño entre su volumen. El trozo tiene que ser pequeño comparado con el problema y grande comparado con las moléculas. Es la **hipótesis del continuo**. En el aire que respiras, un cubo de una micra de lado contiene unos 25 millones de moléculas, así que se cumple de sobra.`]}],
niveles:{
base:[
{t:'Densidad: cuánta materia cabe',p:[
r`La **densidad** es la masa que hay en cada unidad de volumen, $\varrho=\frac mV$. Un litro de agua tiene $1\ud{kg}$, así que su densidad es $1000\ud{kg/m^3}$, o $1\ud{g/cm^3}$.`,
{tabla:{cab:['Sustancia',r`Densidad (kg/m³)`],filas:[['Aire, a nivel del mar','1,2'],['Corcho','unos 200'],['Hielo','917'],['Agua','1000'],['Agua de mar','1025'],['Aluminio','2700'],['Hierro','7870'],['Mercurio','13 600'],['Oro','19 300']]}},
r`El aire pesa más de lo que parece. En una habitación de $5\times4\times2,5$ metros hay unos $60\ud{kg}$.`]},
{t:'Presión: fuerza repartida',p:[
{f:r`p=\frac FA`},
r`Se mide en **pascales**, $1\ud{Pa}=1\ud{N/m^2}$. Es una unidad pequeña: una hoja de papel sobre la mesa hace casi un pascal. Un cuchillo corta porque concentra la fuerza en muy poca área. Las raquetas de nieve hacen lo contrario.`,
r`El aire de la atmósfera también pesa y aprieta. A nivel del mar lo hace con unos $101\,000\ud{Pa}$, lo que equivale al peso de $10$ toneladas sobre cada metro cuadrado. No lo notas porque empuja por todos los lados y el interior de tu cuerpo empuja igual hacia fuera. Una ventosa no «chupa»: al quitarle el aire de dentro, es la atmósfera la que la aplasta contra la pared.`]}],
intermedio:[
{t:'El principio de Pascal',p:[
r`Un fluido en reposo no aguanta esfuerzos de lado: si se le empuja en paralelo, fluye. De ahí se deduce que en cada punto la presión es la misma en todas las direcciones, y que la fuerza sobre cualquier superficie es perpendicular a ella.`,
{nota:'**Principio de Pascal.** Un aumento de presión en un punto de un fluido encerrado se transmite igual a todos los demás.'},
r`En una prensa hidráulica, la presión que hace el pistón pequeño llega al grande:`,
{f:r`\frac{F_1}{A_1}=\frac{F_2}{A_2}\qquad\qquad F_2=F_1\,\frac{A_2}{A_1}`},
{figura:esquema({alto:250,titulo:'Prensa hidráulica con un pistón estrecho y otro ancho',piezas:[
['trazo','M130 90V215H430V90M290 90V170H170V90',{color:'var(--gris)',grosor:3}],['trazo','M132 122H168V172H292V122H428V213H132Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],
['linea',132,118,168,118,{color:'var(--tinta)',grosor:7}],['linea',292,118,428,118,{color:'var(--tinta)',grosor:7}],
['flecha',150,62,150,110,'',{color:'var(--c2)'}],['texto',150,50,'**F**_{1}',{ancla:'middle'}],['flecha',360,112,360,40,'',{color:'var(--c2)'}],['texto',376,48,'**F**_{2}',{ancla:'start'}],
['texto',122,122,'A_{1}',{ancla:'end'}],['texto',440,122,'A_{2}',{ancla:'start'}]]}),pie:'La presión es la misma en los dos pistones. La fuerza es mayor en el más ancho.'},
r`El trabajo es el mismo en los dos lados. El volumen que sale de un cilindro entra en el otro, $A_1d_1=A_2d_2$, así que lo que se gana en fuerza se pierde en camino. Los frenos de un coche funcionan así.`]},
{t:'Absoluta y manométrica',p:[
r`Casi todos los aparatos miden la presión **por encima de la atmosférica**, la manométrica. Un neumático a $2,3\ud{bar}$ tiene en realidad unos $3,3$ absolutos. Un neumático pinchado marca cero, pero dentro sigue habiendo $1\ud{bar}$.`,
{tabla:{cab:['Unidad','En pascales'],filas:[['bar',r`$100\,000$`],['atmósfera (atm)',r`$101\,325$`],['milímetro de mercurio (mmHg)',r`$133,3$`],['metro de columna de agua',r`$9807$`]]}}]}],
carrera:[
{t:'La presión en un punto',p:[
r`Se aísla una cuña diminuta de fluido en reposo, con dos caras perpendiculares y una inclinada. Las fuerzas de presión van con el área, $\delta^2$, y el peso, con el volumen, $\delta^3$. Al encoger la cuña, el peso se hace despreciable y el equilibrio obliga a que las presiones en todas las caras sean iguales. Por eso la presión es un **escalar**, un número en cada punto.`,
r`En un fluido que se mueve y tiene viscosidad hay además esfuerzos de lado. Todo junto se describe con el tensor de esfuerzos, $\sigma_{ij}=-p\,\delta_{ij}+\tau_{ij}$. En reposo solo queda el primer término ([[F06.09]]).`]},
{t:'Compresibilidad',p:[
r`Ningún líquido es del todo incompresible. El **módulo de compresibilidad** mide su resistencia:`,
{f:r`K=-V\,\frac{\dd p}{\dd V}=\varrho\,\frac{\dd p}{\dd\varrho}`},
r`Para el agua, $K\approx2,2\ud{GPa}$. A $1000\ud{m}$ de profundidad, con $10\ud{MPa}$ más, su volumen baja solo un $0,46\ud{\%}$. En un gas ideal a temperatura constante, $K=p$, unas veinte mil veces menos.`,
r`Esa diferencia tiene una consecuencia práctica. Un líquido comprimido guarda muy poca energía y un gas, muchísima. Las tuberías y los depósitos se prueban con agua a presión y no con aire. Si se rompen, el agua solo gotea. Del mismo módulo depende la velocidad del sonido, $c=\sqrt{K/\varrho}$ ([[F09.09]]).`]},
{t:'De dónde sale la presión de un gas',p:[
r`Las moléculas chocan sin parar con las paredes. Cada choque aporta un impulso diminuto, y hay del orden de $10^{27}$ por segundo en cada metro cuadrado. El promedio es la presión, $p=\tfrac13\varrho\langle v^2\rangle$. En el aire de una habitación, esa fórmula da una velocidad típica de $500\ud{m/s}$. El cálculo completo está en [[F08.01]].`]}]},
formulas:[
{n:'Densidad',f:r`\varrho=\frac mV`,d:r`En $\mathrm{kg/m^3}$. $1\ud{g/cm^3}=1000\ud{kg/m^3}$.`},
{n:'Presión',f:r`p=\frac FA`,d:r`Fuerza perpendicular entre área. $1\ud{Pa}=1\ud{N/m^2}$.`},
{n:'Prensa hidráulica',f:r`\frac{F_1}{A_1}=\frac{F_2}{A_2}`,d:'Pistones a la misma altura, o diferencia de altura despreciable.'},
{n:'Módulo de compresibilidad',f:r`K=-V\frac{\dd p}{\dd V}`,d:r`Para cambios pequeños, $\frac{\Delta V}{V}=-\frac{\Delta p}{K}$.`}],
ejemplo:{t:'El elevador de un taller',p:[
r`Un elevador hidráulico tiene un pistón de $3,0\ud{cm}$ de diámetro y otro de $30\ud{cm}$. Hay que levantar un coche de $1500\ud{kg}$. ¿Qué fuerza se necesita en el pequeño? ¿Qué presión tiene el aceite? ¿Cuánto hay que mover el pequeño para subir el coche $1\ud{cm}$?`,
{pasos:[
['Fuerza en el grande',r`$1500\cdot9,81=14\,715\ud{N}$.`],
['Relación de áreas',r`Diez veces más diámetro son $10^2=100$ veces más área.`],
['Fuerza en el pequeño',r`$\frac{14\,715}{100}=147\ud{N}$, el peso de $15\ud{kg}$.`],
['Presión',r`$\frac{14\,715}{\pi\cdot0,15^2}=208\,000\ud{Pa}=208\ud{kPa}$ por encima de la atmosférica.`],
['Camino',r`Cien veces más: $1\ud{m}$ de recorrido por cada centímetro.`]]}],
fin:['Nadie empuja un pistón durante un metro. Una bomba da muchas emboladas cortas y una válvula impide que el aceite vuelva atrás.'],
comprueba:[['1500[kg]*g',14715,'N'],['1500[kg]*g*(3/30)^2',147,'N'],['1500[kg]*g/(pi*(15[cm])^2)',208,'kPa'],['1025[kg/m^3]*g*1000[m]/(2.2[GPa])',0.457,'%']]},
ejercicios:[
{nivel:'base',p:'Un ladrillo de 2 kg se apoya en una cara de 20 × 10 cm. ¿Qué presión hace sobre la mesa?',calc:'2[kg]*g/(20[cm]*10[cm])',r:981,u:'Pa',pista:'El área, en metros cuadrados.',sol:r`$\frac{2\cdot9,81}{0,02}=981\ud{Pa}$.`},
{nivel:'base',p:r`¿Qué masa de aire hay en una habitación de 5 × 4 × 2,5 m? Densidad, $1,2\ud{kg/m^3}$.`,calc:'1.2[kg/m^3]*5[m]*4[m]*2.5[m]',r:60,u:'kg',pista:'Densidad por volumen.',sol:r`$1,2\cdot50=60\ud{kg}$.`},
{nivel:'intermedio',p:'¿Qué fuerza hace la atmósfera, a 101 325 Pa, sobre una cara de una ventana de 1,2 × 0,8 m? En kilonewtons.',calc:'101325[Pa]*1.2[m]*0.8[m]',r:97.3,u:'kN',pista:r`$F=pA$.`,sol:r`$101\,325\cdot0,96=97\,300\ud{N}=97,3\ud{kN}$. La ventana no se rompe porque el aire del otro lado empuja casi lo mismo.`},
{nivel:'intermedio',p:'Dos semiesferas de 50 cm de diámetro se juntan y se hace el vacío dentro. ¿Qué fuerza hay que hacer para separarlas, con una presión exterior de 101 325 Pa?',calc:'101325[Pa]*pi*(25[cm])^2',r:19.9,u:'kN',pista:'Cuenta el área del círculo, no la de la semiesfera.',sol:r`$101\,325\cdot\pi\cdot0,25^2=19\,900\ud{N}=19,9\ud{kN}$. Es el experimento de Magdeburgo.`},
{nivel:'carrera',p:r`¿Qué tanto por ciento se reduce el volumen del agua a 1000 m de profundidad en el mar? $\varrho=1025\ud{kg/m^3}$ y $K=2,2\ud{GPa}$.`,calc:'1025[kg/m^3]*g*1000[m]/(2.2[GPa])',r:0.457,u:'%',pista:r`$\frac{\Delta V}{V}=\frac{\Delta p}{K}$.`,sol:r`$\Delta p=10,06\ud{MPa}$. $\frac{10,06\cdot10^6}{2,2\cdot10^9}=0,457\ud{\%}$.`},
{nivel:'carrera',p:r`Se mezclan masas iguales de dos líquidos de 1000 y 800 kg/m³, sin que cambie el volumen total. ¿Qué densidad tiene la mezcla?`,calc:'2/(1/(1000[kg/m^3])+1/(800[kg/m^3]))',r:889,u:'kg/m^3',pista:'Suma volúmenes, no densidades.',sol:r`$\frac{2m}{\frac{m}{1000}+\frac{m}{800}}=889\ud{kg/m^3}$, algo menos que la media aritmética, 900.`}],
errores:[
['Confundir presión con fuerza','Un zapato de tacón y uno plano hacen la misma fuerza sobre el suelo, pero no la misma presión.'],
['Creer que la prensa hidráulica crea energía','Multiplica la fuerza y divide el camino. El trabajo es el mismo.'],
['Olvidar la presión atmosférica','Muchas fórmulas de gases piden la presión absoluta, y los manómetros dan la que hay por encima de la atmosférica.']],
test:[
['base','¿Por qué corta mejor un cuchillo afilado?',['Porque pesa más','Porque aumenta la presión','Porque aumenta la fuerza'],1,'La misma fuerza en menos área.'],
['base','Un cuerpo tiene más densidad que otro. ¿Qué se sabe?',['Que es más grande','Que pesa más','Que tiene más masa en el mismo volumen'],2,'La densidad compara volúmenes iguales.'],
['base','¿Qué sujeta una ventosa a la pared?',['La presión del aire','El vacío, que tira','El pegamento'],0,'La empuja desde fuera.'],
['intermedio','En una prensa, el pistón grande tiene el triple de diámetro. ¿Por cuánto se multiplica la fuerza?',['Por 3','Por 9','Por 6'],1,'El área va con el cuadrado del diámetro.'],
['intermedio','Un manómetro marca 2 bar en un neumático. ¿Cuál es la presión absoluta?',['Unos 3 bar','2 bar','1 bar'],0,'Hay que sumar la atmosférica.'],
['intermedio','¿Hacia dónde empuja la presión en un punto de un líquido en reposo?',['Solo hacia abajo','Hacia abajo y hacia los lados','Igual en todas direcciones'],2,'Lo demostró Pascal.'],
['carrera','¿Por qué se prueban los depósitos con agua y no con aire?',['El agua pesa más','El agua comprimida guarda poca energía','El aire se escapa'],1,'Una rotura con gas comprimido es una explosión.'],
['carrera','¿Por qué la presión es un escalar?',['Porque no tiene unidades','Porque la gravedad la anula','Porque es igual en todas las caras de una cuña diminuta'],2,'El peso se hace despreciable al encogerla.'],
['carrera',r`¿Cuánto vale $K$ para un gas ideal a temperatura constante?`,[r`Su presión`,'Cero','Su densidad'],0,r`De $pV=\text{cte}$, $-V\frac{\dd p}{\dd V}=p$.`]],
resumen:['La densidad es masa entre volumen, y la presión, fuerza entre área.','En un fluido en reposo la presión es igual en todas direcciones.','Un fluido encerrado transmite los cambios de presión sin reducirlos.','Los líquidos se comprimen muy poco y los gases, mucho.'],
fuentes:[['OpenStax · Física universitaria, 14.1 Fluidos, densidad y presión',OS+'14-1-fluidos-densidad-y-presion'],['OpenStax · Física universitaria, 14.3 Principio de Pascal y la hidráulica',OS+'14-3-principio-de-pascal-y-la-hidraulica'],['Wikipedia · Principio de Pascal',wiki('Principio_de_Pascal')]]
})

ampliar('F06.02',{
minutos:55,
pregunta:'¿Por qué una presa es mucho más gruesa abajo que arriba?',
clave:r`Porque la presión del agua aumenta con la **profundidad**: cada punto soporta el peso del líquido que tiene encima, $p=p_0+\varrho gh$. No importa cuánta agua haya detrás ni qué forma tenga el embalse. Solo cuenta lo hondo que estás.`,
objetivos:['Calcular la presión a cualquier profundidad.','Leer manómetros y barómetros de columna.','Calcular la fuerza sobre una pared vertical y dónde se aplica.','Deducir cómo cambia la presión con la altura en la atmósfera.'],
requiere:['F06.01'],
abre:['F06.03','F06.04','F06.06'],
matematicas:[
{t:'Una línea recta',p:[
r`$p=p_0+\varrho gh$ es la ecuación de una recta. Al bajar, la presión sube siempre lo mismo por cada metro. En agua dulce son $9810\ud{Pa}$, y unos $10\ud{m}$ equivalen a una atmósfera.`]},
{nivel:'carrera',t:'Una magnitud que cambia en proporción a sí misma',p:[
r`Si $\frac{\dd p}{\dd z}=-\frac pH$, al separar variables sale $p=p_0e^{-z/H}$. Cada vez que se sube una altura $H$, la presión se divide entre $e=2,718$. Cada vez que se sube $H\ln2$, se divide entre dos.`]}],
niveles:{
base:[
{t:'Más hondo, más presión',p:[
r`Bucea hasta el fondo de una piscina de tres metros y te dolerán los oídos. El agua que tienes encima pesa. Una columna de agua de base $A$ y altura $h$ pesa $\varrho gAh$, y al dividir entre $A$ queda:`,
{f:r`p=p_0+\varrho\,g\,h`},
r`$p_0$ es la presión en la superficie, normalmente la del aire. El área ha desaparecido. Un pantano enorme y una tubería estrecha dan la misma presión a la misma profundidad.`,
'Por eso los depósitos de agua de los pueblos están en alto. La altura crea la presión que hace salir el agua por los grifos. Y por eso también te miden la tensión en el brazo, a la altura del corazón.']},
{t:'Vasos comunicantes',p:[
'Si varios recipientes están unidos por abajo y tienen el mismo líquido, el nivel es igual en todos, sea cual sea su forma. Si en uno estuviera más alto, la presión en el fondo sería mayor y empujaría el líquido hacia los otros.',
'Los albañiles lo usan con una manguera transparente llena de agua para marcar la misma altura en dos paredes. La esclusa de un canal también se basa en esto: se abre una compuerta y el nivel se iguala solo.']}],
intermedio:[
{t:'Medir presiones con columnas',p:[
r`Torricelli llenó en 1643 un tubo con mercurio y lo dio la vuelta en una cubeta. La columna bajó hasta unos $76\ud{cm}$ y se quedó ahí. La atmósfera empuja en la cubeta y sostiene ese peso: $p_{\text{atm}}=\varrho gh$. Con agua, la columna mediría más de diez metros. Por eso ninguna bomba que aspire desde arriba puede subir agua más de esa altura.`,
r`Un **manómetro** es un tubo en U. Un lado se conecta al gas y el otro queda al aire. La diferencia de alturas da la presión manométrica, $p-p_{\text{atm}}=\varrho g\,\Delta h$. La regla para resolverlo: dos puntos a la misma altura **dentro del mismo líquido en reposo y conectado** tienen la misma presión.`,
{figura:esquema({alto:250,titulo:'Manómetro en U conectado a un depósito de gas',piezas:[
['trazo','M196 130V212Q196 226 210 226H330Q344 226 344 212V72H356V214Q356 238 332 238H208Q184 238 184 214V130Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],
['trazo','M184 90V214Q184 238 208 238H332Q356 238 356 214V30M196 90V212Q196 226 210 226H330Q344 226 344 212V30',{color:'var(--gris)',grosor:2}],
['circulo',190,58,33,{color:'var(--tinta)'}],['texto',190,64,'gas',{ancla:'middle'}],['texto',368,38,'aire',{ancla:'start'}],
['linea',196,130,420,130,{raya:true}],['linea',356,72,420,72,{raya:true}],['flecha',405,130,405,76,'',{color:'var(--c2)'}],['texto',416,107,'Δh',{ancla:'start'}]]}),pie:'El gas empuja más que el aire. La diferencia de presión sostiene la columna de altura Δh.'}]},
{t:'La fuerza sobre una pared',p:[
r`En una pared vertical la presión crece en línea recta desde cero, sin contar la atmosférica, que actúa por los dos lados. La media es la mitad de la máxima. Para una pared de anchura $b$ con agua hasta una altura $h$:`,
{f:r`F=\tfrac12\,\varrho\,g\,b\,h^2`},
r`Se aplica a **un tercio** de la altura desde el fondo, porque abajo se empuja más. El doble de profundidad son cuatro veces más fuerza y ocho veces más momento para volcarla. De ahí la forma triangular de las presas.`]}],
carrera:[
{t:'La ecuación de la hidrostática',p:[
r`Un trozo de fluido en reposo se sostiene entre la presión y el peso. La fuerza de presión por unidad de volumen es $-\nabla p$, luego`,
{f:r`\nabla p=\varrho\,\vec g\qquad\Rightarrow\qquad\frac{\dd p}{\dd z}=-\varrho g`},
r`con $z$ hacia arriba. Las superficies de igual presión son perpendiculares a $\vec g$, y por eso el agua quieta es horizontal. En un depósito que acelera se usa la gravedad efectiva de [[F03.05]], y la superficie se inclina hasta ser perpendicular a ella.`]},
{t:'La atmósfera',p:[
r`En un gas la densidad depende de la presión. Con aire ideal, $\varrho=\frac{pM}{RT}$, y si la temperatura fuera constante,`,
{f:r`p=p_0\,e^{-z/H}\qquad H=\frac{RT}{Mg}\approx8,4\ud{km}`},
{figura:grafica({x:[0,20],y:[0,105],ejeX:'altura (km)',ejeY:'presión (kPa)',titulo:'Presión del aire según la altura, con temperatura constante y con temperatura que baja',series:[{f:z=>101.3*Math.exp(-z/8.43),nombre:'temperatura constante, 288 K'},{f:z=>z<=11?101.325*(1-6.5*z/288.15)**5.2559:22.632*Math.exp(-(z-11)/6.3416),nombre:'atmósfera estándar',raya:true}]}),pie:'La presión se reduce a la mitad cada 5 o 6 kilómetros.'},
r`En la troposfera la temperatura baja unos $6,5$ grados por kilómetro, y la presión cae algo más deprisa. En la cima del Everest queda un tercio de la del nivel del mar. Los altímetros de los aviones son barómetros, y hay que ajustarlos con la presión del día.`]},
{t:'Fuerzas en superficies cualesquiera',p:[
r`Sobre una superficie plana sumergida, inclinada o no, la fuerza es la presión en su **centro geométrico** por el área, $F=p_CA$. Pero no se aplica ahí, sino algo más abajo, en el centro de presiones. Medido a lo largo del plano desde la superficie del agua, está a $y_P=y_C+\frac{I_C}{y_CA}$, donde $I_C$ es el segundo momento del área.`,
r`En una superficie curva, la componente horizontal es la que actuaría sobre su proyección vertical. La vertical es el peso del líquido que tiene encima, real o imaginario. Con esas dos reglas se calculan compuertas y cúpulas sin integrar.`]}]},
formulas:[
{n:'Presión a una profundidad',f:r`p=p_0+\varrho gh`,d:'Líquido de densidad constante en reposo.'},
{n:'Fuerza sobre una pared vertical',f:r`F=\tfrac12\varrho gbh^2`,d:r`Con el agua hasta arriba. Se aplica a $\frac h3$ del fondo.`},
{n:'Ecuación hidrostática',f:r`\frac{\dd p}{\dd z}=-\varrho g`,d:r`$z$ hacia arriba. Vale también si la densidad cambia.`},
{n:'Atmósfera isoterma',f:r`p=p_0e^{-z/H},\quad H=\frac{RT}{Mg}`,d:r`$M=0,02896\ud{kg/mol}$ para el aire y $R=8,314\ud{J/(mol\,K)}$.`}],
ejemplo:{t:'La fuerza sobre una presa',p:[
r`Una presa recta de $100\ud{m}$ de ancho retiene $20\ud{m}$ de agua. ¿Qué fuerza horizontal soporta y qué momento tiende a volcarla?`,
{pasos:[
['Presión en el fondo',r`$1000\cdot9,81\cdot20=196\ud{kPa}$ por encima de la atmosférica.`],
['Presión media',r`La mitad, $98,1\ud{kPa}$.`],
['Fuerza',r`$98\,100\cdot(100\cdot20)=1,96\cdot10^8\ud{N}=196\ud{MN}$, el peso de $20\,000$ toneladas.`],
['Punto de aplicación',r`A $\frac{20}{3}=6,67\ud{m}$ del fondo.`],
['Momento de vuelco',r`$196\cdot6,67=1310\ud{MN\,m}$ respecto a la base.`]]}],
fin:['El resultado sería el mismo si detrás hubiera un lago de cien kilómetros o una lámina de agua de un metro de grueso. Solo cuenta la profundidad.'],
comprueba:[['1000[kg/m^3]*g*20[m]',196.2,'kPa'],['0.5*1000[kg/m^3]*g*100[m]*(20[m])^2',196.2,'MN'],['196.2[MN]*20[m]/3',1308,'MN*m'],['13595[kg/m^3]*g*760[mm]',101.4,'kPa'],['8.314[J/mol/K]*288[K]/(0.02896[kg/mol]*g)',8.43,'km']]},
ejercicios:[
{nivel:'base',p:'¿Cuánto aumenta la presión al bajar 3 m en una piscina? En kilopascales.',calc:'1000[kg/m^3]*g*3[m]',r:29.4,u:'kPa',pista:r`$\varrho gh$.`,sol:r`$1000\cdot9,81\cdot3=29\,400\ud{Pa}=29,4\ud{kPa}$.`},
{nivel:'base',p:r`¿Qué presión absoluta hay a 10 m de profundidad en el mar? $\varrho=1025\ud{kg/m^3}$ y $p_0=101,3\ud{kPa}$.`,calc:'101.3[kPa]+1025[kg/m^3]*g*10[m]',r:201.9,u:'kPa',pista:'Suma la atmosférica.',sol:r`$101,3+100,6=201,9\ud{kPa}$. Un globo bajado hasta ahí ocupa la mitad.`},
{nivel:'intermedio',p:'En un tubo en U con agua se echa aceite por un lado. La columna de aceite mide 20 cm y, desde el nivel donde se tocan, el agua del otro lado sube 16 cm. ¿Qué densidad tiene el aceite?',calc:'1000[kg/m^3]*16/20',r:800,u:'kg/m^3',pista:'La presión es igual en los dos lados a la altura del contacto.',sol:r`$\varrho\cdot0,20=1000\cdot0,16$, luego $\varrho=800\ud{kg/m^3}$.`},
{nivel:'intermedio',p:'Una compuerta vertical mide 2 m de alto y 1 m de ancho, con el borde superior a ras del agua. ¿Qué fuerza neta hace el agua sobre ella? En kilonewtons.',calc:'0.5*1000[kg/m^3]*g*1[m]*(2[m])^2',r:19.6,u:'kN',pista:'Presión media por área.',sol:r`$9810\cdot1\cdot2=19\,600\ud{N}=19,6\ud{kN}$.`},
{nivel:'carrera',p:r`En una atmósfera a 288 K constantes, ¿a cuántos kilómetros se reduce la presión a la mitad? $M=0,02896\ud{kg/mol}$ y $R=8,314\ud{J/(mol\,K)}$.`,calc:'ln(2)*8.314[J/mol/K]*288[K]/(0.02896[kg/mol]*g)',r:5.84,u:'km',pista:r`$z=H\ln2$.`,sol:r`$H=\frac{8,314\cdot288}{0,02896\cdot9,81}=8428\ud{m}$. $H\ln2=5,84\ud{km}$.`},
{nivel:'carrera',p:r`Un camión cisterna acelera a $1,5\ud{m/s^2}$. ¿Cuántos grados se inclina la superficie del líquido?`,calc:'atan(1.5[m/s^2]/g)',r:8.69,u:'°',pista:'Es perpendicular a la gravedad efectiva.',sol:r`$\tg\theta=\frac{1,5}{9,81}$ y $\theta=8,69^\circ$. El líquido sube por la parte trasera.`}],
errores:[
['Creer que la presión depende de la cantidad de agua','Solo depende de la profundidad. Es la paradoja hidrostática.'],
['Aplicar la fuerza en el centro de la pared','Se aplica más abajo, a un tercio de la altura desde el fondo si el agua llega arriba.'],
['Comparar puntos a la misma altura en líquidos distintos','La regla solo vale dentro del mismo líquido y si hay un camino de líquido entre los dos puntos.']],
test:[
['base','Un vaso ancho y otro estrecho tienen la misma altura de agua. ¿Dónde hay más presión en el fondo?',['En el ancho','Igual en los dos','En el estrecho'],1,'Solo cuenta la profundidad.'],
['base','¿Por qué se ponen los depósitos de agua en alto?',['Para dar presión a los grifos','Para que no se congelen','Para que quepa más agua'],0,'La altura se convierte en presión.'],
['base','¿A qué profundidad en agua dulce se duplica la presión de la superficie?',['A 1 m','A 100 m','A unos 10 m'],2,'Diez metros de agua equivalen a una atmósfera.'],
['intermedio','¿Por qué no puede una bomba aspirar agua desde 15 m más abajo?',['La atmósfera solo la sube unos 10 m','El agua pesa demasiado para el motor','El tubo se rompe'],0,'Es la presión del aire la que empuja el agua.'],
['intermedio','La profundidad de un embalse se duplica. ¿Qué le pasa a la fuerza sobre la presa?',['Se duplica','Se triplica','Se cuadruplica'],2,r`Va con $h^2$.`],
['intermedio','¿A qué altura del fondo se aplica la fuerza del agua sobre una presa vertical?',['A la mitad','A un tercio','En el fondo'],1,'Abajo la presión es mayor.'],
['carrera','¿Qué dirección tienen las superficies de igual presión en un fluido en reposo?',['Perpendicular a la gravedad','Paralela a la gravedad','Cualquiera'],0,r`$\nabla p=\varrho\vec g$.`],
['carrera',r`¿Qué pasa con $H$ en un planeta con el doble de gravedad y el mismo aire?`,['Se duplica','Se reduce a la mitad','No cambia'],1,r`$H=\frac{RT}{Mg}$.`],
['carrera','¿Cuál es la fuerza horizontal sobre una compuerta curva?',['La de su área total','El peso del agua que tiene encima','La de su proyección vertical'],2,'La componente vertical es la del peso del líquido.']],
resumen:[r`La presión crece $\varrho gh$ con la profundidad, sin que importe la forma del recipiente.`,'Una columna de líquido sirve para medir presiones.',r`Sobre una pared vertical, $F=\tfrac12\varrho gbh^2$, aplicada a un tercio de la altura.`,'En la atmósfera la presión baja de forma casi exponencial.'],
fuentes:[['OpenStax · Física universitaria, 14.1 Fluidos, densidad y presión',OS+'14-1-fluidos-densidad-y-presion'],['OpenStax · Física universitaria, 14.2 Medir la presión',OS+'14-2-medir-la-presion'],['Wikipedia · Presión hidrostática',wiki('Presi%C3%B3n_hidrost%C3%A1tica')]]
})

ampliar('F06.03',{
minutos:55,
pregunta:'¿Por qué flota un barco de acero y se hunde un clavo?',
clave:r`Por el agua que desalojan. Un fluido empuja hacia arriba con una fuerza igual al **peso del fluido desplazado**. El barco es hueco y desaloja mucha agua. El clavo, muy poca. Lo que decide es la densidad media: si es menor que la del agua, flota.`,
objetivos:['Calcular el empuje sobre un cuerpo sumergido.','Hallar qué parte de un cuerpo que flota queda bajo el agua.','Medir la densidad de un objeto con una balanza y agua.','Estudiar la estabilidad de un barco con el metacentro.'],
requiere:['F06.02'],
abre:['F06.10'],
matematicas:[
{t:'Comparar densidades',p:[
r`En un cuerpo que flota, el peso es igual al empuje: $\varrho_cV_cg=\varrho_fV_{\text{sum}}g$. Al despejar, la fracción sumergida es $\frac{V_{\text{sum}}}{V_c}=\frac{\varrho_c}{\varrho_f}$. Es un simple cociente de densidades.`]},
{nivel:'carrera',t:'Segundo momento de un área',p:[
r`Para un rectángulo de lados $b$ y $\ell$, $\int x^2\,\dd A$ respecto al eje central paralelo a $\ell$ es $\frac{\ell b^3}{12}$. Mide lo repartida que está el área lejos del eje. Aparece igual que un momento de inercia, con área en lugar de masa.`]}],
niveles:{
base:[
{t:'El empuje',p:[
{nota:'**Principio de Arquímedes.** Un cuerpo sumergido, del todo o en parte, recibe un empuje hacia arriba igual al peso del fluido que desaloja.'},
{f:r`E=\varrho_{\text{fluido}}\,g\,V_{\text{sumergido}}`},
r`Dos litros bajo el agua reciben un empuje de $19,6\ud{N}$, sean de plomo o de corcho. El empuje no depende de qué está hecho el cuerpo ni de lo hondo que esté, solo de su volumen.`,
{lista:['Si pesa **más** que el agua que desaloja, se hunde.','Si pesa **menos**, sube hasta asomar.','Si pesa **lo mismo**, se queda donde lo dejes. Es lo que buscan los submarinos y los peces con su vejiga natatoria.']}]},
{t:'Flotar',p:[
r`Un barco se hunde en el agua justo lo necesario para desalojar su propio peso. Si se carga, baja un poco más. La línea pintada en el casco avisa de hasta dónde se puede.`,
r`El hielo tiene $917\ud{kg/m^3}$ y el agua de mar, $1025$. La fracción sumergida de un iceberg es $\frac{917}{1025}=0,895$. Asoma solo una décima parte.`,
'Un hielo que flota en un vaso no hace subir el nivel al fundirse: ya desalojaba su peso en agua. El hielo de la Antártida, que está sobre tierra, sí hace subir el mar cuando acaba en él.']}],
intermedio:[
{t:'De dónde sale',p:[
r`La presión es mayor abajo que arriba. Para una caja de base $A$ y altura $h$, la diferencia entre la cara inferior y la superior es $\varrho gh$, y al multiplicar por $A$ da $\varrho gV$. Las caras laterales se compensan.`,
r`Para cualquier forma hay un argumento mejor. Imagina que quitas el cuerpo y rellenas el hueco con el mismo fluido. Ese fluido estaría en equilibrio, así que el resto lo empuja con una fuerza igual a su peso. El resto del fluido no sabe lo que hay dentro: empuja igual al cuerpo.`,
'La excepción aparece si el agua no puede meterse debajo, como en una ventosa pegada al fondo. Entonces falta la presión de abajo y no hay empuje.']},
{t:'Medir densidades',p:[
r`Se pesa un objeto en el aire, $P$, y colgado dentro del agua, $P'$. La diferencia es el empuje, y`,
{f:r`\varrho=\varrho_{\text{agua}}\,\frac{P}{P-P'}`},
'No hay que medir el volumen, y vale para formas complicadas. Es la manera más limpia de resolver el famoso problema de la corona de oro. En el aire también hay empuje. Las balanzas de precisión lo corrigen, y es la razón por la que sube un globo de helio o de aire caliente.']}],
carrera:[
{t:'Dónde se aplica el empuje',p:[
r`El empuje se puede poner en el **centro de carena**, que es el centro geométrico del volumen sumergido. Un cuerpo sumergido del todo es estable si su centro de gravedad está por debajo de él. Por eso los submarinos llevan el lastre abajo.`,
r`Un barco no lo necesita. Al inclinarse, cambia la forma de la parte sumergida y el centro de carena se desplaza hacia el lado que se hunde. La vertical que pasa por él corta el eje del barco en el **metacentro**. Si está por encima del centro de gravedad, el par de fuerzas lo endereza. Su altura sobre el centro de carena es`,
{f:r`\overline{BM}=\frac{I}{V_{\text{sum}}}`},
r`donde $I$ es el segundo momento del área de flotación respecto al eje de giro. Para una barcaza rectangular de manga $b$ y calado $h$, $\overline{BM}=\frac{b^2}{12h}$. La anchura cuenta al cuadrado: es lo que hace estable a un catamarán.`]},
{t:'Balancearse',p:[
r`Si se hunde un poco más un cilindro que flota con calado $h$, el empuje sobrante es proporcional al desplazamiento. Es un muelle con $k=\varrho gA$ y masa $\varrho Ah$:`,
{f:r`T=2\pi\sqrt{\frac hg}`},
r`Se comporta como un péndulo de longitud igual al calado. El valor real es algo mayor, porque el cuerpo también tiene que mover el agua que lo rodea. Esa **masa añadida**, para una esfera sumergida del todo, es la mitad de la del fluido que desaloja. Por eso una burbuja de aire, que apenas tiene masa propia, no arranca con una aceleración enorme sino con $2g$.`]},
{t:'Fluidos que cambian con la altura',p:[
r`Un cuerpo queda en equilibrio estable a media altura si la densidad del fluido disminuye hacia arriba, como en la atmósfera o en el mar. Si se le aparta, vuelve y oscila. El propio fluido hace lo mismo, con la **frecuencia de Brunt-Väisälä**, $N=\sqrt{-\frac g\varrho\frac{\dd\varrho}{\dd z}}$ en un líquido. En el aire se usa la densidad corregida por la compresión. Las nubes en bandas que aparecen detrás de las montañas son esas oscilaciones hechas visibles.`]}]},
formulas:[
{n:'Principio de Arquímedes',f:r`E=\varrho_fgV_{\text{sum}}`,d:'Fluido en reposo que rodea al cuerpo también por debajo.'},
{n:'Fracción sumergida',f:r`\frac{V_{\text{sum}}}{V}=\frac{\varrho_c}{\varrho_f}`,d:'Cuerpo que flota. La densidad del cuerpo es la media, con sus huecos.'},
{n:'Densidad por pesada',f:r`\varrho=\varrho_f\frac{P}{P-P'}`,d:r`$P$ en el aire y $P'$ sumergido del todo.`},
{n:'Radio metacéntrico',f:r`\overline{BM}=\frac{I}{V_{\text{sum}}}`,d:r`Para un rectángulo, $\frac{b^2}{12h}$. Inclinaciones pequeñas.`}],
ejemplo:{t:'¿De qué está hecha la pieza?',p:[
r`Una pieza metálica pesa $5,00\ud{N}$ en el aire y $3,15\ud{N}$ dentro del agua. ¿Qué volumen y qué densidad tiene?`,
{pasos:[
['Empuje',r`$5,00-3,15=1,85\ud{N}$.`],
['Volumen',r`$V=\frac{1,85}{1000\cdot9,81}=1,886\cdot10^{-4}\ud{m^3}=189\ud{cm^3}$.`],
['Masa',r`$\frac{5,00}{9,81}=0,510\ud{kg}$.`],
['Densidad',r`$\varrho=1000\cdot\frac{5,00}{1,85}=2700\ud{kg/m^3}$. Coincide con la del aluminio.`]]}],
fin:['Si la pieza tuviera un hueco dentro, saldría una densidad menor que la del metal. El método mide la media de todo lo que hay dentro de la superficie.'],
comprueba:[['(5[N]-3.15[N])/(1000[kg/m^3]*g)*1e6/(1[m^3])',188.6,''],['5[N]/g',0.51,'kg'],['1000[kg/m^3]*5/(5-3.15)',2703,'kg/m^3'],['917/1025',89.5,'%']]},
ejercicios:[
{nivel:'base',p:'¿Qué empuje recibe un cuerpo de 2 litros sumergido del todo en agua?',calc:'1000[kg/m^3]*g*2[L]',r:19.6,u:'N',pista:'Es el peso de dos litros de agua.',sol:r`$1000\cdot9,81\cdot0,002=19,6\ud{N}$.`},
{nivel:'base',p:r`Un tronco de $600\ud{kg/m^3}$ flota en un lago. ¿Qué porcentaje de su volumen está bajo el agua?`,calc:'600/1000',r:60,u:'%',pista:'Cociente de densidades.',sol:r`$\frac{600}{1000}=0,60$, el $60\ud{\%}$.`},
{nivel:'intermedio',p:r`Un globo de $10\ud{m^3}$ se llena de helio, de $0,17\ud{kg/m^3}$. El aire tiene $1,2\ud{kg/m^3}$. ¿Cuántos kilos puede sostener, contando la tela?`,calc:'10[m^3]*(1.2[kg/m^3]-0.17[kg/m^3])',r:10.3,u:'kg',pista:'Resta el peso del helio al del aire desalojado.',sol:r`$10\cdot(1,2-0,17)=10,3\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué porcentaje de un iceberg asoma? Hielo, $917\ud{kg/m^3}$. Agua de mar, $1025\ud{kg/m^3}$.`,calc:'1-917/1025',r:10.5,u:'%',pista:'Calcula antes la parte sumergida.',sol:r`$1-0,895=0,105$, el $10,5\ud{\%}$.`},
{nivel:'carrera',p:'Un cilindro vertical flota con un calado de 40 cm. ¿Con qué periodo sube y baja si se empuja un poco, sin contar la masa añadida?',calc:'2*pi*sqrt(40[cm]/g)',r:1.27,u:'s',pista:r`$T=2\pi\sqrt{h/g}$.`,sol:r`$2\pi\sqrt{\frac{0,4}{9,81}}=1,27\ud{s}$.`},
{nivel:'carrera',p:'Una barcaza rectangular tiene 2 m de ancho y 50 cm de calado. ¿A qué altura sobre el centro de carena está el metacentro? En centímetros.',calc:'(2[m])^2/(12*0.5[m])',r:66.7,u:'cm',pista:r`$\frac{b^2}{12h}$.`,sol:r`$\frac{4}{6}=0,667\ud{m}=66,7\ud{cm}$. Como el centro de carena está a $25\ud{cm}$ del fondo, es estable si el centro de gravedad está a menos de $91,7\ud{cm}$ del fondo.`}],
errores:[
['Usar la densidad del cuerpo en el empuje','Va la del fluido. La del cuerpo sirve para el peso.'],
['Poner todo el volumen en un cuerpo que flota','Solo cuenta la parte sumergida.'],
['Creer que el empuje crece con la profundidad','Aumenta la presión arriba y abajo por igual. La diferencia no cambia si el cuerpo no se comprime.']],
test:[
['base','Una bola de hierro y otra de madera del mismo tamaño están sumergidas del todo. ¿Cuál recibe más empuje?',['La de hierro','La de madera','Las dos igual'],2,'Desalojan la misma agua.'],
['base','¿Por qué flota un barco de acero?',['Su densidad media es menor que la del agua','El acero flota','El motor lo sostiene'],0,'Está lleno de aire.'],
['base','Un barco pasa de un río al mar. ¿Qué le ocurre?',['Se hunde más','Sube un poco','No cambia'],1,'El agua salada es más densa y basta desalojar menos.'],
['intermedio','Un cubito flota en un vaso lleno hasta el borde. Se funde. ¿Qué pasa con el nivel?',['Rebosa','Baja','No cambia'],2,'Ya desalojaba su peso en agua.'],
['intermedio','Un objeto pesa 10 N en el aire y 8 N en el agua. ¿Cuál es su densidad comparada con la del agua?',['5 veces mayor','1,25 veces mayor','2 veces mayor'],0,r`$\frac{10}{10-8}=5$.`],
['intermedio','¿Qué ocurre si el agua no puede entrar bajo un cuerpo pegado al fondo?',['El empuje se duplica','No hay empuje hacia arriba','Flota más'],1,'Falta la presión de la cara inferior.'],
['carrera','¿Cuándo es estable un barco?',['Si el metacentro está sobre el centro de gravedad','Si el centro de gravedad está sobre el metacentro','Si pesa mucho'],0,'Entonces el par lo endereza.'],
['carrera','¿Qué dimensión de una barcaza influye más en su estabilidad?',['La eslora','La altura del casco','La manga'],2,r`$\overline{BM}=\frac{b^2}{12h}$.`],
['carrera','¿Con qué aceleración arranca una burbuja de aire en el agua?',['Con una enorme','Con unas dos veces g','Con g'],1,'Tiene que mover también la mitad de la masa de agua que desaloja.']],
resumen:['El empuje es el peso del fluido desalojado.','Un cuerpo flota si su densidad media es menor que la del fluido.','La fracción sumergida es el cociente de densidades.','Un barco es estable si el metacentro queda por encima de su centro de gravedad.'],
fuentes:[['OpenStax · Física universitaria, 14.4 Principio de Arquímedes y flotabilidad',OS+'14-4-principio-de-arquimedes-y-flotabilidad'],['Wikipedia · Principio de Arquímedes',wiki('Principio_de_Arqu%C3%ADmedes')]]
})

ampliar('F06.04',{
minutos:55,
pregunta:'¿Cómo camina un insecto sobre el agua sin hundirse?',
clave:r`La superficie de un líquido se comporta como una piel tensa. Las moléculas de la superficie tienen menos vecinas que las de dentro, y al líquido le cuesta energía tener superficie. Esa **tensión superficial** redondea las gotas, sostiene insectos y hace subir el agua por los tubos finos.`,
objetivos:['Explicar el origen de la tensión superficial.','Calcular la fuerza que hace una superficie sobre su borde.','Calcular la presión dentro de gotas y burbujas y el ascenso capilar.','Usar la ley de Laplace general y la longitud capilar.'],
requiere:['F06.02','F04.01'],
abre:['F06.08'],
matematicas:[
{t:'Superficie frente a volumen',p:[
r`Al reducir un objeto diez veces, su superficie se divide entre $100$ y su volumen, entre $1000$. En lo pequeño, la superficie manda. Por eso un insecto camina sobre el agua y una persona no, aunque el agua sea la misma.`]},
{nivel:'intermedio',t:'Repartir una fuerza en un borde',p:[
r`La tensión superficial es una fuerza por unidad de **longitud**, no de área. Para tener la fuerza se multiplica por el perímetro mojado. En un círculo, $2\pi r$. Si hay líquido a los dos lados, como en una película de jabón, se cuenta dos veces.`]}],
niveles:{
base:[
{t:'Una piel que no se ve',p:[
'Llena un vaso hasta arriba y sigue añadiendo gotas. El agua forma una cúpula por encima del borde y no se derrama. Pon con cuidado una aguja de acero tumbada sobre el agua. Se queda arriba, aunque el acero es ocho veces más denso.',
'Dentro del líquido, cada molécula se siente atraída por sus vecinas en todas direcciones. En la superficie faltan las de arriba. Estar ahí cuesta energía, así que el líquido intenta tener la menor superficie posible. Para un volumen dado, la forma con menos superficie es la **esfera**, y por eso las gotas pequeñas son redondas.']},
{t:'Mojar o no mojar',p:[
'Si las moléculas del líquido prefieren el sólido a sus compañeras, el líquido se extiende: moja. El agua moja el vidrio limpio. Si prefieren estar entre ellas, se forman gotas. El agua sobre una hoja de loto o sobre una sartén antiadherente hace eso.',
r`El jabón baja la tensión superficial del agua a menos de la mitad. Así puede meterse entre las fibras de un tejido y arrastrar la grasa. También hace posible que una película de agua muy fina no se rompa, y salen pompas.`,
{tabla:{cab:['Líquido, a 20 °C',r`Tensión superficial (mN/m)`],filas:[['Alcohol','22'],['Agua con jabón','unos 25'],['Aceite','unos 32'],['Agua','72,8'],['Mercurio','unos 485']]}}]}],
intermedio:[
{t:'Dos definiciones y una presión',p:[
r`La **tensión superficial** $\gamma$ es la energía que cuesta crear un metro cuadrado de superficie, en $\mathrm{J/m^2}$, y a la vez la fuerza por metro que hace la superficie sobre su borde, en $\mathrm{N/m}$. Son la misma unidad. Un aro con un hilo móvil de longitud $\ell$ y una película de jabón tira de él con $F=2\gamma\ell$, porque la película tiene dos caras.`,
r`Una superficie curva aprieta lo que encierra. Se corta una gota por la mitad: la presión sobrante empuja con $\Delta p\,\pi r^2$ y la tensión del borde sujeta con $\gamma\,2\pi r$. Se igualan:`,
{f:r`\Delta p=\frac{2\gamma}{r}\;\text{(gota)}\qquad\qquad\Delta p=\frac{4\gamma}{r}\;\text{(pompa)}`},
'Cuanto más pequeña, mayor es la presión. Si se conectan dos pompas de distinto tamaño, la pequeña se vacía en la grande.']},
{t:'El ascenso capilar',p:[
r`En un tubo fino de vidrio, el agua se pega a la pared y su superficie queda curvada hacia abajo por el centro. La presión justo debajo es menor que la del aire, y el agua sube hasta compensarlo con su peso. Es la **ley de Jurin**:`,
{f:r`h=\frac{2\gamma\cos\theta}{\varrho g r}`},
{figura:grafica({x:[0,2],y:[0,16],ejeX:'radio del tubo (mm)',ejeY:'altura (cm)',titulo:'Altura que sube el agua en un tubo de vidrio según su radio',series:[{f:x=>x>=.09?1.484/x:NaN,nombre:'agua en vidrio limpio'}],marcas:[{x:.5,y:2.97}]}),pie:'A la mitad de radio, el doble de altura. El punto marca un tubo de medio milímetro de radio.'},
r`$\theta$ es el ángulo de contacto entre el líquido y la pared: casi $0^\circ$ en agua y vidrio limpio, unos $140^\circ$ en mercurio y vidrio. Con más de $90^\circ$ el coseno es negativo y el líquido **baja**. La capilaridad empapa una esponja, sube la cera por la mecha de una vela y humedece las paredes desde el suelo.`]}],
carrera:[
{t:'La ley de Laplace general',p:[
r`En una superficie cualquiera, la curvatura en un punto se describe con dos radios principales, y`,
{f:r`\Delta p=\gamma\left(\frac1{R_1}+\frac1{R_2}\right)`},
r`En una esfera son iguales y sale $\frac{2\gamma}{r}$. En un cilindro uno es infinito y queda $\frac\gamma r$. Una película de jabón abierta por los dos lados tiene $\Delta p=0$, y su superficie cumple $\frac1{R_1}+\frac1{R_2}=0$: es una **superficie mínima**. Con dos aros, la forma es una catenoide, y al separarlos demasiado deja de existir y la película se rompe en dos.`]},
{t:'El ángulo de contacto',p:[
r`En la línea donde se juntan sólido, líquido y gas, el equilibrio horizontal da la **ecuación de Young**:`,
{f:r`\gamma_{SG}=\gamma_{SL}+\gamma\cos\theta`},
r`Una superficie rugosa exagera la tendencia que ya tuviera: si moja, moja más, y si repele, repele más. La hoja de loto combina ceras con relieves microscópicos que atrapan aire bajo la gota, y el ángulo pasa de $150^\circ$. Las gotas ruedan y se llevan el polvo.`]},
{t:'Cuándo manda la superficie',p:[
r`Al comparar la presión hidrostática $\varrho gr$ con la de Laplace $\frac\gamma r$ aparece una longitud propia de cada líquido:`,
{f:r`\ell_c=\sqrt{\frac{\gamma}{\varrho g}}`},
r`Es la **longitud capilar**, $2,7\ud{mm}$ en el agua. Por debajo manda la tensión superficial y las gotas son esferas. Por encima manda el peso y son charcos aplanados. También separa las olas: las más cortas de $1,7\ud{cm}$, que es $2\pi\ell_c$, son ondas capilares, y cuanto más cortas, más rápidas.`,
r`La gran presión de los huecos pequeños plantea un problema en los pulmones. Los alvéolos son como burbujas de $0,1\ud{mm}$ de radio, mojadas por dentro, y los menores se vaciarían en los mayores. Un surfactante que segregan las propias células baja $\gamma$, más cuanto más se encoge el alvéolo, y lo impide. Los bebés muy prematuros aún no lo producen y hay que dárselo.`]},
{t:'Los árboles',p:[
r`¿Sube la savia por capilaridad? Los vasos tienen unos $20\ud{\mu m}$ de radio, que darían $70\ud{cm}$. No basta para un árbol de cien metros. El agua sube porque se evapora en las hojas, por poros de unos nanómetros, y **tira** de una columna continua que resiste estirada gracias a la cohesión entre sus moléculas. Esa agua está a presión negativa ([[B11.10]]).`]}]},
formulas:[
{n:'Fuerza de una superficie',f:r`F=\gamma\,\ell`,d:'Por cada cara y a lo largo del borde. En una película de jabón hay dos caras.'},
{n:'Presión de Laplace',f:r`\Delta p=\frac{2\gamma}{r}`,d:r`Gota o burbuja dentro de un líquido. En una pompa, con dos superficies, $\frac{4\gamma}{r}$.`},
{n:'Ley de Jurin',f:r`h=\frac{2\gamma\cos\theta}{\varrho gr}`,d:'Tubo fino, mucho más estrecho que la longitud capilar.'},
{n:'Longitud capilar',f:r`\ell_c=\sqrt{\frac{\gamma}{\varrho g}}`,d:r`Unos $2,7\ud{mm}$ en el agua.`}],
ejemplo:{t:'Agua en un tubo fino',p:[
r`Se mete en agua un tubo de vidrio limpio de $0,50\ud{mm}$ de radio. $\gamma=0,0728\ud{N/m}$ y $\theta\approx0^\circ$. ¿Cuánto sube el agua? Compruébalo con un balance de fuerzas.`,
{pasos:[
['Ley de Jurin',r`$h=\frac{2\cdot0,0728}{1000\cdot9,81\cdot5,0\cdot10^{-4}}=0,0297\ud{m}=2,97\ud{cm}$.`],
['Fuerza hacia arriba',r`$\gamma\cdot2\pi r=0,0728\cdot2\pi\cdot5,0\cdot10^{-4}=2,29\cdot10^{-4}\ud{N}$.`],
['Peso de la columna',r`$\varrho g\pi r^2h=1000\cdot9,81\cdot\pi\cdot2,5\cdot10^{-7}\cdot0,0297=2,29\cdot10^{-4}\ud{N}$. Coincide.`],
['Presión bajo el menisco',r`$\frac{2\gamma}{r}=291\ud{Pa}$ menos que la atmosférica.`]]}],
fin:[r`Si el tubo asomara solo $2\ud{cm}$, el agua no se derramaría por arriba. Llegaría al borde y su superficie se aplanaría hasta que la curvatura bastara para sostener esos $2\ud{cm}$.`],
comprueba:[['2*0.0728[N/m]/(1000[kg/m^3]*g*0.5[mm])',2.97,'cm'],['0.0728[N/m]*2*pi*0.5[mm]',228.7,'μN'],['1000[kg/m^3]*g*pi*(0.5[mm])^2*2.9684[cm]',228.7,'μN'],['2*0.0728[N/m]/(0.5[mm])',291,'Pa'],['2*0.0728[N/m]/(1000[kg/m^3]*g*20[μm])',74.2,'cm']]},
ejercicios:[
{nivel:'base',p:'Un alambre recto de 5 cm flota en agua, que lo sujeta por sus dos lados. ¿Cuál es la fuerza máxima de la tensión superficial, 72,8 mN/m? En milinewtons.',calc:'2*5[cm]*72.8[mN/m]',r:7.28,u:'mN',pista:'Tensión por longitud, dos veces.',sol:r`$2\cdot0,05\cdot72,8=7,28\ud{mN}$, el peso de $0,74$ gramos.`},
{nivel:'base',p:'Una pompa de jabón tiene 1 cm de radio y una tensión superficial de 25 mN/m. ¿Cuánto supera su presión interior a la exterior?',calc:'4*25[mN/m]/(1[cm])',r:10,u:'Pa',pista:r`Una pompa tiene dos superficies: $\frac{4\gamma}{r}$.`,sol:r`$\frac{4\cdot0,025}{0,01}=10\ud{Pa}$.`},
{nivel:'intermedio',p:'¿Cuánto sube el agua en un tubo de vidrio limpio de 0,1 mm de radio? En centímetros.',calc:'2*72.8[mN/m]/(1000[kg/m^3]*g*0.1[mm])',r:14.8,u:'cm',pista:r`Ley de Jurin con $\cos\theta=1$.`,sol:r`$\frac{2\cdot0,0728}{1000\cdot9,81\cdot10^{-4}}=0,148\ud{m}=14,8\ud{cm}$.`},
{nivel:'intermedio',p:r`¿Cuánta presión añade la tensión superficial dentro de una gotita de niebla de $1\ud{\mu m}$ de radio? En kilopascales.`,calc:'2*72.8[mN/m]/(1[μm])',r:145.6,u:'kPa',pista:r`$\frac{2\gamma}{r}$.`,sol:r`$\frac{2\cdot0,0728}{10^{-6}}=145\,600\ud{Pa}=145,6\ud{kPa}$, más que la atmósfera.`},
{nivel:'carrera',p:r`¿Cuántos milímetros cambia el nivel del mercurio en un tubo de vidrio de 1 mm de radio, con su signo? $\gamma=0,485\ud{N/m}$, $\theta=140^\circ$ y $\varrho=13\,600\ud{kg/m^3}$.`,calc:'2*0.485[N/m]*cos(140[°])/(13600[kg/m^3]*g*1[mm])',r:-5.57,u:'mm',pista:'El coseno es negativo.',sol:r`$\frac{2\cdot0,485\cdot(-0,766)}{13\,600\cdot9,81\cdot0,001}=-5,57\cdot10^{-3}\ud{m}$: baja $5,57\ud{mm}$, es decir, $-5,57\ud{mm}$. Los barómetros de mercurio llevan esa corrección.`},
{nivel:'carrera',p:'Calcula en milímetros la longitud capilar del agua.',calc:'sqrt(72.8[mN/m]/(1000[kg/m^3]*g))',r:2.72,u:'mm',pista:r`$\sqrt{\frac{\gamma}{\varrho g}}$.`,sol:r`$\sqrt{\frac{0,0728}{9810}}=2,72\cdot10^{-3}\ud{m}=2,72\ud{mm}$.`}],
errores:[
['Explicar que un insecto flota por el empuje de Arquímedes','No está sumergido. Lo sostiene la superficie deformada, como una cama elástica.'],
['Usar 2γ/r en una pompa','Tiene una superficie por dentro y otra por fuera. La diferencia de presión es el doble.'],
['Creer que los árboles suben el agua por capilaridad','En sus vasos solo daría unos decímetros. La evaporación en las hojas tira de ella.']],
test:[
['base','¿Por qué son redondas las gotas pequeñas?',['Por la gravedad','Porque así tienen la menor superficie','Porque el aire las moldea'],1,'La esfera es la forma de menor superficie para un volumen dado.'],
['base','¿Qué hace el jabón con la tensión superficial del agua?',['La baja','La sube','No la cambia'],0,'Así el agua moja mejor.'],
['base','¿Por qué se queda arriba una aguja puesta con cuidado sobre el agua?',['Porque es menos densa','Porque está hueca','Porque la sostiene la superficie'],2,'Si se rompe la superficie, se hunde.'],
['intermedio','Se conectan dos pompas de distinto tamaño. ¿Qué ocurre?',['Se igualan','La pequeña se vacía en la grande','La grande se vacía en la pequeña'],1,'Hay más presión en la pequeña.'],
['intermedio','El radio de un tubo capilar se reduce a la mitad. ¿Qué altura alcanza el agua?',['El doble','La mitad','Cuatro veces más'],0,r`$h\propto\frac1r$.`],
['intermedio','¿Qué le ocurre al mercurio en un tubo fino de vidrio?',['Sube mucho','Se queda igual','Baja'],2,r`No moja el vidrio: $\cos\theta<0$.`],
['carrera','¿Qué cumple una película de jabón abierta por los dos lados?',['Su curvatura media es cero','Es siempre plana','Su presión interior es mayor'],0,'Es una superficie mínima.'],
['carrera','¿Qué manda en una gota de medio milímetro?',['La gravedad','La viscosidad','La tensión superficial'],2,'Es mucho menor que la longitud capilar.'],
['carrera','¿Qué evita que se colapsen los alvéolos pequeños de los pulmones?',['La presión de la sangre','Un surfactante','Su forma cúbica'],1,'Baja la tensión superficial.']],
resumen:['Crear superficie cuesta energía, y el líquido procura tener la menor posible.',r`Dentro de una gota la presión es $\frac{2\gamma}{r}$ mayor. En una pompa, $\frac{4\gamma}{r}$.`,r`En un tubo fino el líquido sube $\frac{2\gamma\cos\theta}{\varrho gr}$.`,'Por debajo de la longitud capilar, la superficie manda sobre el peso.'],
fuentes:[['Wikipedia · Tensión superficial',wiki('Tensi%C3%B3n_superficial')],['Wikipedia · Capilaridad',wiki('Capilaridad')],['MIT OpenCourseWare · 2.25 Advanced Fluid Mechanics','https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/']]
})

ampliar('F06.05',{
minutos:45,
pregunta:'¿Por qué sale más rápido el agua de una manguera si tapas parte de la boca?',
clave:r`Por un orificio más pequeño tiene que pasar casi la misma agua cada segundo, así que pasa más deprisa. Lo que se mantiene es el **caudal**, $Q=Av$. Es la conservación de la masa escrita para un fluido que no se comprime.`,
objetivos:['Calcular caudales y velocidades en tuberías.','Aplicar la ecuación de continuidad con ramificaciones.','Explicar qué son las líneas de corriente y el flujo estacionario.','Escribir la ecuación de continuidad en forma diferencial.'],
requiere:['F06.01','F02.01'],
abre:['F06.06','F06.07','F06.09'],
matematicas:[
{t:'Volumen que pasa en un segundo',p:[
r`En un tiempo $\Delta t$, el fluido que avanza a velocidad $v$ recorre $v\,\Delta t$. Por una sección de área $A$ pasa un cilindro de volumen $A\,v\,\Delta t$. Dividido entre el tiempo, $Av$. Para las unidades: $1\ud{m^3/s}=1000\ud{L/s}=60\,000\ud{L/min}$.`]},
{nivel:'carrera',t:'Divergencia',p:[
r`La divergencia de un campo, $\nabla\cdot\vec v=\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}$, mide cuánto sale de un punto por unidad de volumen. Positiva es una fuente y negativa, un sumidero. El teorema de la divergencia dice que sumarla en un volumen es igual al flujo que sale por su superficie.`]}],
niveles:{
base:[
{t:'Caudal',p:[
r`El **caudal** es el volumen que pasa por una sección en cada segundo:`,
{f:r`Q=\frac{V}{t}=A\,v`},
{tabla:{cab:['Corriente','Caudal aproximado'],filas:[['Grifo abierto','0,2 L/s'],['Ducha','0,15 L/s'],['Corazón en reposo','5 L/min'],['Ebro en su desembocadura','unos 400 m³/s'],['Amazonas','unos 200 000 m³/s']]}},
r`Un grifo de $12$ litros por minuto llena una bañera de $150$ litros en doce minutos y medio.`]},
{t:'Lo que entra tiene que salir',p:[
r`Si una tubería no tiene fugas y el líquido no se comprime, el caudal es el mismo en todas sus secciones:`,
{f:r`A_1v_1=A_2v_2`},
'Donde el tubo se estrecha, el fluido corre. Donde se ensancha, va despacio. Un río es rápido en los desfiladeros y lento en las llanuras.',
'Mira el chorro de un grifo. Se va haciendo más fino al caer, porque el agua acelera y el caudal no cambia. Al final es tan delgado que la tensión superficial lo rompe en gotas.']}],
intermedio:[
{t:'Tubos que se dividen',p:[
r`En una bifurcación se reparte: $A_1v_1=A_2v_2+A_3v_3$. Con $n$ ramas iguales de área $a$, $v=\frac{A_1v_1}{na}$. Lo que cuenta es el área **total**.`,
r`La sangre lo aprovecha. La aorta tiene unos $3\ud{cm^2}$ y la sangre va a unos $30\ud{cm/s}$. Se reparte entre miles de millones de capilares. Cada uno es diminuto, pero juntos suman miles de centímetros cuadrados, y en ellos la sangre va a menos de medio milímetro por segundo. Así hay tiempo para intercambiar oxígeno.`]},
{t:'Líneas de corriente',p:[
r`El movimiento de un fluido se describe con la velocidad en cada punto y en cada instante, $\vec v(\vec r,t)$. Una **línea de corriente** es tangente a la velocidad en todos sus puntos. Donde se juntan, el fluido va más rápido, porque entre dos de ellas pasa siempre el mismo caudal.`,
'Si nada cambia con el tiempo en ningún punto, el flujo es **estacionario**. No quiere decir que el fluido no acelere: en un estrechamiento, cada partícula acelera al pasar, pero siempre de la misma forma y en el mismo sitio. En un flujo estacionario, las líneas de corriente coinciden con los caminos de las partículas. En los demás, no.']}],
carrera:[
{t:'Continuidad en cada punto',p:[
r`En un volumen fijo, la masa que sale por la superficie es la que deja de haber dentro. Con el teorema de la divergencia:`,
{f:r`\frac{\partial\varrho}{\partial t}+\nabla\cdot(\varrho\,\vec v)=0`},
r`Vale para cualquier fluido. Si la densidad de cada partícula no cambia, se reduce a $\nabla\cdot\vec v=0$, el flujo **incompresible**. Un gas también puede tratarse así si va mucho más despacio que el sonido: el cambio relativo de densidad es del orden de la mitad del cuadrado del número de Mach. A $100\ud{m/s}$ en el aire es un $4\ud{\%}$.`,
r`La misma ecuación, con otras letras, describe la carga eléctrica ([[F11.05]]) y la probabilidad en la mecánica cuántica. Es la forma de decir que algo se conserva en cada sitio, y no solo en total.`]},
{t:'Dos maneras de mirar',p:[
r`La descripción **euleriana** se queda en un punto y ve pasar el fluido. La **lagrangiana** viaja con una partícula. Las une la derivada material:`,
{f:r`\frac{\mathrm D}{\mathrm Dt}=\frac{\partial}{\partial t}+\vec v\cdot\nabla`},
r`El primer término es lo que cambia en el sitio y el segundo, lo que cambia por haberse movido. La continuidad se escribe entonces $\frac{\mathrm D\varrho}{\mathrm Dt}=-\varrho\,\nabla\cdot\vec v$. Un termómetro en tierra y otro en un globo miden cosas distintas en el mismo viento.`]},
{t:'La función de corriente',p:[
r`En un flujo plano e incompresible se puede escribir $v_x=\frac{\partial\psi}{\partial y}$ y $v_y=-\frac{\partial\psi}{\partial x}$, y la divergencia sale cero sola. Las curvas de $\psi$ constante son las líneas de corriente, y la diferencia de $\psi$ entre dos de ellas es el caudal que pasa entre ambas, por metro de profundidad. Si además no hay rotacional, $\nabla^2\psi=0$, y se pueden usar las funciones de variable compleja para hallar el flujo alrededor de un cilindro o de un perfil de ala.`,
r`Un gas a gran velocidad se comporta de manera sorprendente. Combinando la continuidad con la dinámica sale $\frac{\dd A}{A}=(\mathrm{Ma}^2-1)\frac{\dd v}{v}$. Por debajo de la velocidad del sonido hay que estrechar para acelerar. Por encima, **ensanchar**. Por eso las toberas de los cohetes tienen forma de campana.`]}]},
formulas:[
{n:'Caudal',f:r`Q=A\,v`,d:r`$v$ es la velocidad media en la sección, perpendicular a ella.`},
{n:'Ecuación de continuidad en un tubo',f:r`A_1v_1=A_2v_2`,d:'Fluido incompresible, sin fugas. Si es un gas que cambia de densidad, $\\varrho_1A_1v_1=\\varrho_2A_2v_2$.'},
{n:'Forma diferencial',f:r`\frac{\partial\varrho}{\partial t}+\nabla\cdot(\varrho\vec v)=0`,d:'Conservación de la masa en cada punto.'},
{n:'Flujo incompresible',f:r`\nabla\cdot\vec v=0`,d:'Líquidos, y gases muy por debajo de la velocidad del sonido.'}],
ejemplo:{t:'Una manguera con boquilla',p:[
r`Por una manguera de $2,0\ud{cm}$ de diámetro pasan $0,30$ litros por segundo. La boquilla tiene $8,0\ud{mm}$ de diámetro. ¿Qué velocidad lleva el agua en cada parte? ¿Cuánto tarda en llenar un cubo de $12$ litros?`,
{pasos:[
['Área de la manguera',r`$\pi\cdot0,010^2=3,14\cdot10^{-4}\ud{m^2}$.`],
['Velocidad en la manguera',r`$\frac{3,0\cdot10^{-4}}{3,14\cdot10^{-4}}=0,955\ud{m/s}$.`],
['En la boquilla',r`El diámetro es $2,5$ veces menor y el área, $6,25$ veces menor: $v=0,955\cdot6,25=5,97\ud{m/s}$.`],
['Llenar el cubo',r`$\frac{12}{0,30}=40\ud{s}$, con boquilla o sin ella.`]]}],
fin:['En la realidad, al cerrar la boquilla el caudal baja un poco, porque aumentan las pérdidas. La ecuación de continuidad compara dos secciones en el mismo momento, no el antes y el después de poner la boquilla.'],
comprueba:[['0.3[L/s]/(pi*(1[cm])^2)',0.955,'m/s'],['0.3[L/s]/(pi*(4[mm])^2)',5.97,'m/s'],['12[L]/(0.3[L/s])',40,'s'],['0.5*(100/340)^2',4.325,'%']]},
ejercicios:[
{nivel:'base',p:'Un grifo da 12 litros por minuto. ¿Cuántos minutos tarda en llenar una bañera de 150 litros?',calc:'150[L]/(12[L/min])',r:12.5,u:'min',pista:'Volumen entre caudal.',sol:r`$\frac{150}{12}=12,5\ud{min}$.`},
{nivel:'base',p:'Un río tiene 20 m de ancho y 1,5 m de profundidad, y el agua va a 0,8 m/s de media. ¿Cuál es su caudal?',calc:'20[m]*1.5[m]*0.8[m/s]',r:24,u:'m^3/s',pista:r`$Q=Av$.`,sol:r`$20\cdot1,5\cdot0,8=24\ud{m^3/s}$.`},
{nivel:'intermedio',p:'El agua va a 2 m/s por una tubería de 6 cm de diámetro que se estrecha a 3 cm. ¿A qué velocidad va en la parte estrecha?',calc:'2[m/s]*(6/3)^2',r:8,u:'m/s',pista:'El área va con el cuadrado del diámetro.',sol:r`$2\cdot2^2=8\ud{m/s}$.`},
{nivel:'intermedio',p:'La sangre va a 30 cm/s por una aorta de 3 cm² y se reparte en capilares que suman 2500 cm². ¿Cuántos milímetros por segundo avanza en ellos?',calc:'30[cm/s]*3/2500',r:0.36,u:'mm/s',pista:'Cuenta el área total de los capilares.',sol:r`$\frac{3\cdot30}{2500}=0,036\ud{cm/s}=0,36\ud{mm/s}$.`},
{nivel:'carrera',p:'Un chorro sale de un grifo de 2 cm de diámetro a 0,5 m/s. ¿Qué diámetro tiene 10 cm más abajo, en centímetros?',calc:'2[cm]*sqrt(0.5[m/s]/sqrt((0.5[m/s])^2+2*g*10[cm]))',r:1.16,u:'cm',pista:'Halla la velocidad con la caída y aplica la continuidad.',sol:r`$v=\sqrt{0,25+1,962}=1,487\ud{m/s}$. $d=2\sqrt{\frac{0,5}{1,487}}=1,16\ud{cm}$.`},
{nivel:'carrera',p:r`Un campo de velocidades es $v_x=2x$, $v_y=-3y$, $v_z=cz$, en unidades del SI. ¿Cuánto vale $c$, en $\mathrm{s^{-1}}$, si el fluido es incompresible?`,calc:'3[1/s]-2[1/s]',r:1,u:'1/s',pista:'La divergencia es cero.',sol:r`$2-3+c=0$, luego $c=1\ud{s^{-1}}$.`}],
errores:[
['Comparar diámetros en vez de áreas','A la mitad de diámetro, la velocidad se multiplica por cuatro.'],
['Creer que en flujo estacionario nada acelera','No cambia lo que se ve en cada punto. Las partículas sí aceleran al pasar de uno a otro.'],
['Usar el área de una sola rama','En una bifurcación se suman los caudales de todas.']],
test:[
['base','Un río se estrecha sin cambiar de profundidad. ¿Qué hace el agua?',['Va más rápido','Va más lento','Va igual'],0,'El caudal es el mismo.'],
['base','¿Qué es el caudal?',['La velocidad del agua','La presión del agua','El volumen que pasa por segundo'],2,'Área por velocidad.'],
['base','¿Por qué se afina el chorro de un grifo al caer?',['Porque se evapora','Porque el agua va más deprisa','Porque el aire lo aprieta'],1,'Más velocidad, menos sección.'],
['intermedio','Un tubo se divide en cuatro, cada uno con la mitad de diámetro. ¿Cómo es la velocidad en ellos?',['El doble','La mitad','La misma'],2,'Cada área es la cuarta parte y hay cuatro.'],
['intermedio','¿Dónde va más rápido el fluido?',['Donde las líneas de corriente se juntan','Donde se separan','Es igual en todas partes'],0,'Entre dos líneas pasa siempre el mismo caudal.'],
['intermedio','¿Por qué va tan despacio la sangre en los capilares?',['Porque son estrechos','Porque su área total es enorme','Porque está fría'],1,'Cada uno es estrecho, pero hay miles de millones.'],
['carrera',r`¿Qué expresa $\nabla\cdot\vec v=0$?`,['Que no hay remolinos','Que no se comprime','Que el flujo es estacionario'],1,'Lo que entra en cada volumen sale de él.'],
['carrera',r`¿Qué añade el término $\vec v\cdot\nabla$ a la derivada?`,['El efecto de la viscosidad','El peso del fluido','El cambio por desplazarse'],2,'Es la diferencia entre viajar con el fluido y quedarse quieto.'],
['carrera','¿Cómo se acelera un gas que ya va más rápido que el sonido?',['Ensanchando el conducto','Estrechando el conducto','No se puede'],0,'La densidad baja más deprisa de lo que sube la velocidad.']],
resumen:[r`El caudal es $Q=Av$ y se conserva a lo largo de un tubo.`,'Donde el conducto se estrecha, el fluido acelera.','En las ramificaciones cuenta el área total.',r`En cada punto, $\frac{\partial\varrho}{\partial t}+\nabla\cdot(\varrho\vec v)=0$.`],
fuentes:[['OpenStax · Física universitaria, 14.5 Dinámicas de fluidos',OS+'14-5-dinamicas-de-fluidos'],['Wikipedia · Ecuación de continuidad',wiki('Ecuaci%C3%B3n_de_continuidad')]]
})

ampliar('F06.06',{
minutos:55,
pregunta:'¿Por qué dos barcos que navegan muy juntos se acercan aunque nadie gire el timón?',
clave:r`Entre los dos cascos el agua tiene que pasar más deprisa. Donde un fluido va más rápido a lo largo de su camino, su **presión es menor**, y el agua del otro lado los empuja uno contra otro. Es la conservación de la energía aplicada a cada metro cúbico de fluido: $p+\tfrac12\varrho v^2+\varrho gh$ se mantiene.`,
objetivos:['Aplicar la ecuación de Bernoulli junto con la de continuidad.','Calcular la velocidad de salida de un depósito y el tiempo de vaciado.','Medir velocidades con un tubo de Venturi y uno de Pitot.','Decir cuándo no se puede usar.'],
requiere:['F06.02','F06.05','F04.04'],
abre:['F06.07','F06.09','F06.10'],
matematicas:[
{t:'Dos ecuaciones a la vez',p:[
r`Casi todos los problemas combinan $A_1v_1=A_2v_2$ con la de Bernoulli. Se despeja $v_1=v_2\frac{A_2}{A_1}$ en la primera y se sustituye en la segunda. Queda una ecuación con una sola incógnita, que sale con una raíz cuadrada.`]},
{nivel:'carrera',t:'Integrar a lo largo de una línea',p:[
r`Si $v\frac{\dd v}{\dd s}=\frac{\dd}{\dd s}\left(\tfrac12v^2\right)$, una suma de derivadas igual a cero a lo largo de una curva dice que lo que hay dentro es constante en esa curva. La constante puede ser distinta en otra curva.`]}],
niveles:{
base:[
{t:'Más rápido, menos presión',p:[
'Sujeta una hoja de papel por un borde, deja que cuelgue y sopla con fuerza por encima. La hoja sube. Cuelga dos globos separados unos centímetros y sopla entre ellos: se juntan.',
'Piensa en el agua que entra en un estrechamiento. Tiene que acelerar, y para acelerar algo hace falta una fuerza hacia delante. Solo puede venir de que la presión de detrás sea mayor que la de delante. Así que en la parte estrecha, donde va rápida, la presión es menor. La causa no es la velocidad: es la diferencia de presión la que acelera el agua.']},
{t:'La cuenta de la energía',p:[
{f:r`p+\tfrac12\,\varrho\,v^2+\varrho\,g\,h=\text{constante}`},
r`Son tres maneras de tener energía por metro cúbico: la de la **presión**, la del **movimiento** y la de la **altura**. Cuando una sube, otra baja. Si el fluido está quieto, queda $p+\varrho gh$ constante, la ley de la hidrostática.`,
r`Un ejemplo es un depósito con un agujero. Arriba, el agua casi no se mueve y está a la presión del aire. En el agujero también hay presión del aire. Toda la energía de altura se convierte en velocidad: $v=\sqrt{2gh}$, la misma que si el agua hubiera caído desde la superficie. Es el **teorema de Torricelli**.`]}],
intermedio:[
{t:'Medir con la presión',p:[
r`El **tubo de Venturi** es un estrechamiento con dos tomas de presión. Con la diferencia $\Delta p$ se halla el caudal:`,
{f:r`v_1=\sqrt{\frac{2\,\Delta p}{\varrho\left[(A_1/A_2)^2-1\right]}}`},
{figura:esquema({alto:250,titulo:'Tubo de Venturi con dos columnas que marcan la presión',piezas:[
['trazo','M50 150H200C240 150 245 172 280 172H330C365 172 370 150 410 150H510V226H410C370 226 365 204 330 204H280C245 204 240 226 200 226H50Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:2}],
['trazo','M118 150V62H132V150Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],['trazo','M298 172V126H312V172Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:1}],
['trazo','M118 150V30M132 150V30M298 172V30M312 172V30',{color:'var(--gris)',grosor:2}],
['linea',132,62,440,62,{raya:true}],['linea',312,126,440,126,{raya:true}],['flecha',425,126,425,68,'',{color:'var(--c2)'}],['texto',438,100,'más presión',{ancla:'start'}],
['flecha',80,188,130,188,'',{color:'var(--c2)'}],['texto',105,212,'lento',{ancla:'middle'}],['flecha',268,188,350,188,'',{color:'var(--c2)'}],['texto',400,193,'rápido',{ancla:'middle'}]]}),pie:'En el estrechamiento el agua va más rápida y la columna, que mide la presión, está más baja.'},
r`El **tubo de Pitot** de los aviones tiene un orificio de frente, donde el aire se detiene. Ahí la presión sube hasta $p+\tfrac12\varrho v^2$. Comparada con la de un orificio lateral, da la velocidad: $v=\sqrt{\frac{2\Delta p}{\varrho}}$.`]},
{t:'Cuándo vale',p:[
{lista:['El fluido no se comprime. En gases, muy por debajo de la velocidad del sonido.','El flujo es estacionario.','No hay rozamiento que cuente, ni bombas o turbinas entre los dos puntos.','Los dos puntos están en la **misma línea de corriente**.']},
r`Con una bomba o con pérdidas se añaden términos. Los ingenieros lo escriben en metros de altura: $\frac{p_1}{\varrho g}+\frac{v_1^2}{2g}+h_1+h_{\text{bomba}}=\frac{p_2}{\varrho g}+\frac{v_2^2}{2g}+h_2+h_{\text{pérdidas}}$. La potencia que hace falta para elevar un caudal $Q$ a una altura $h$ es $P=\varrho gQh$.`]}],
carrera:[
{t:'De la segunda ley a Bernoulli',p:[
r`Un trozo de fluido sin viscosidad que avanza por una línea de corriente cumple, en flujo estacionario,`,
{f:r`\varrho\,v\,\frac{\dd v}{\dd s}=-\frac{\dd p}{\dd s}-\varrho g\frac{\dd z}{\dd s}`},
r`Al integrar a lo largo de $s$ con densidad constante sale Bernoulli. También se puede obtener con el teorema del trabajo y la energía: la presión hace un trabajo $(p_1-p_2)V$ sobre cada volumen $V$ que pasa.`,
r`Si el flujo es **irrotacional**, la constante es la misma en todo el fluido y no solo en cada línea. Entonces, además, $\vec v=\nabla\phi$ y vale una versión para flujos que cambian con el tiempo: $\frac{\partial\phi}{\partial t}+\frac{v^2}2+\frac p\varrho+gz=C(t)$.`]},
{t:'Vaciar un depósito',p:[
r`El nivel baja despacio, y en cada momento se puede usar Torricelli. Con una sección $A$, un orificio $a\ll A$ y un coeficiente de descarga $C$:`,
{f:r`A\,\frac{\dd h}{\dd t}=-C\,a\sqrt{2gh}\quad\Rightarrow\quad t=\frac{A}{C\,a}\sqrt{\frac{2h_0}{g}}`},
r`El tiempo es el doble del que haría falta si el caudal inicial se mantuviera. En un orificio de borde afilado, el chorro sigue estrechándose después de salir, hasta un $62\ud{\%}$ del área. Es la *vena contracta*, y por eso $C\approx0,6$.`]},
{t:'Cavitación y compresibilidad',p:[
r`Si la velocidad es muy alta, la presión puede bajar hasta la de vapor. El líquido hierve en frío y se llena de burbujas, que implosionan al llegar a zonas de más presión y arrancan metal de hélices y turbinas. En agua a $20\ud{^\circ C}$ la presión de vapor es $2,3\ud{kPa}$. Partiendo de agua casi quieta a presión atmosférica, basta con $\sqrt{\frac{2\cdot99\,000}{1000}}=14\ud{m/s}$.`,
r`En un gas rápido, la energía interna también cuenta. La ecuación pasa a ser $\frac{v^2}2+c_pT=\text{constante}$, donde la temperatura sube al frenar el gas. En un avión a Mach $2$, el aire detenido en el morro se calienta más de $150$ grados.`]}]},
formulas:[
{n:'Ecuación de Bernoulli',f:r`p+\tfrac12\varrho v^2+\varrho gh=\text{cte}`,d:'En una línea de corriente. Estacionario, incompresible y sin viscosidad.'},
{n:'Teorema de Torricelli',f:r`v=\sqrt{2gh}`,d:'Depósito abierto y ancho, con un orificio pequeño a una profundidad $h$.'},
{n:'Tubo de Pitot',f:r`v=\sqrt{\frac{2\,\Delta p}{\varrho}}`,d:r`$\Delta p$ entre el punto donde se detiene el fluido y el fluido libre.`},
{n:'Tiempo de vaciado',f:r`t=\frac{A}{Ca}\sqrt{\frac{2h_0}{g}}`,d:'Depósito de paredes verticales con el orificio en el fondo.'}],
ejemplo:{t:'Un tubo de Venturi',p:[
r`Por una tubería horizontal de $10\ud{cm}$ de diámetro pasa agua. En un estrechamiento de $5,0\ud{cm}$ la presión es $15\ud{kPa}$ menor. ¿Qué caudal lleva?`,
{pasos:[
['Continuidad',r`El diámetro es la mitad y el área, la cuarta parte: $v_2=4v_1$.`],
['Bernoulli',r`Misma altura: $p_1-p_2=\tfrac12\varrho(v_2^2-v_1^2)=\tfrac12\varrho\cdot15v_1^2$.`],
['Velocidad',r`$v_1=\sqrt{\frac{2\cdot15\,000}{1000\cdot15}}=1,41\ud{m/s}$ y $v_2=5,66\ud{m/s}$.`],
['Caudal',r`$Q=\pi\cdot0,05^2\cdot1,41=0,0111\ud{m^3/s}=11,1\ud{L/s}$.`]]}],
fin:['Un medidor real da un poco menos, por el rozamiento, y se corrige con un coeficiente que el fabricante mide. Suele estar entre 0,95 y 0,99.'],
comprueba:[['sqrt(2*15[kPa]/(1000[kg/m^3]*15))',1.414,'m/s'],['pi*(5[cm])^2*sqrt(2*15[kPa]/(1000[kg/m^3]*15))',11.1,'L/s'],['sqrt(2*99[kPa]/(1000[kg/m^3]))',14.07,'m/s'],['sqrt(2*g*3[m])',7.67,'m/s']]},
ejercicios:[
{nivel:'base',p:'Un depósito tiene un agujero pequeño 3 m por debajo de la superficie del agua. ¿A qué velocidad sale el chorro?',calc:'sqrt(2*g*3[m])',r:7.67,u:'m/s',pista:'Torricelli.',sol:r`$\sqrt{2\cdot9,81\cdot3}=7,67\ud{m/s}$.`},
{nivel:'base',p:r`El agua va a 6 m/s. ¿Cuánto vale su energía cinética por unidad de volumen, $\tfrac12\varrho v^2$? En kilopascales.`,calc:'0.5*1000[kg/m^3]*(6[m/s])^2',r:18,u:'kPa',pista:'Se mide en pascales.',sol:r`$0,5\cdot1000\cdot36=18\,000\ud{Pa}=18\ud{kPa}$.`},
{nivel:'intermedio',p:r`El tubo de Pitot de una avioneta marca 2,4 kPa. El aire tiene $1,2\ud{kg/m^3}$. ¿A qué velocidad va, en km/h?`,calc:'sqrt(2*2.4[kPa]/(1.2[kg/m^3]))',r:228,u:'km/h',pista:r`$v=\sqrt{2\Delta p/\varrho}$.`,sol:r`$\sqrt{4000}=63,2\ud{m/s}=228\ud{km/h}$.`},
{nivel:'intermedio',p:'¿Qué potencia útil necesita una bomba para subir 5 litros de agua por segundo a 20 m? En vatios.',calc:'1000[kg/m^3]*g*5[L/s]*20[m]',r:981,u:'W',pista:r`$P=\varrho gQh$.`,sol:r`$1000\cdot9,81\cdot0,005\cdot20=981\ud{W}$.`},
{nivel:'carrera',p:r`Un depósito de $1,0\ud{m^2}$ de sección tiene 2,0 m de agua y un orificio de $4,0\ud{cm^2}$ en el fondo, con $C=0,62$. ¿Cuántos minutos tarda en vaciarse?`,calc:'1[m^2]/(0.62*4[cm^2])*sqrt(2*2[m]/g)',r:42.9,u:'min',pista:'Usa la fórmula integrada, no el caudal inicial.',sol:r`$\frac{1}{0,62\cdot4\cdot10^{-4}}\sqrt{\frac{4}{9,81}}=2575\ud{s}=42,9\ud{min}$.`},
{nivel:'carrera',p:'Un sifón saca agua de un depósito. Su salida está 1,5 m por debajo de la superficie y su punto más alto, 2 m por encima. ¿Cuál es la presión absoluta en ese punto, con 101,3 kPa de presión exterior y sección constante?',calc:'101.3[kPa]-1000[kg/m^3]*g*(2[m]+1.5[m])',r:67,u:'kPa',pista:'Halla la velocidad con la salida y aplica Bernoulli entre el punto alto y la salida.',sol:r`La velocidad es la misma en todo el tubo, así que $p=p_0-\varrho g\cdot3,5=101,3-34,3=67,0\ud{kPa}$.`}],
errores:[
['Decir que la velocidad causa la baja presión','La diferencia de presión es la que acelera el fluido. Van unidas, pero la fuerza es la presión.'],
['Comparar dos corrientes distintas','La constante puede cambiar de una línea de corriente a otra. Un chorro de aire libre está a la presión atmosférica aunque vaya rápido.'],
['Usarla en tuberías largas y finas','Ahí manda el rozamiento, y la presión baja aunque la velocidad no cambie.']],
test:[
['base','En una tubería horizontal, ¿dónde hay menos presión?',['Donde es más ancha','Donde es más estrecha','Es igual en todas partes'],1,'Ahí el agua va más rápida.'],
['base','¿A qué velocidad sale el agua de un agujero, sin rozamiento?',['Depende del tamaño del agujero','Depende del ancho del depósito','A la de una caída desde la superficie'],2,'Es el teorema de Torricelli.'],
['base','¿Qué acelera el agua al entrar en un estrechamiento?',['La mayor presión de detrás','El rozamiento','La propia velocidad'],0,'Toda aceleración necesita una fuerza.'],
['intermedio','¿Cuál es la profundidad del agujero si el chorro sale el doble de rápido que en otro a 1 m?',['2 m','4 m','8 m'],1,r`$v\propto\sqrt h$.`],
['intermedio','¿Qué mide un tubo de Pitot?',['La temperatura del aire','La densidad del fluido','La velocidad, a partir de una presión'],2,'Compara el punto donde el aire se detiene con el aire libre.'],
['intermedio','¿Cuándo falla la ecuación de Bernoulli?',['En tuberías largas y finas','Si el fluido es agua','Si hay cambios de altura'],0,'El rozamiento gasta energía.'],
['carrera','¿Cuándo es la constante la misma en todo el fluido?',['Siempre','Si el flujo es irrotacional','Si el flujo es turbulento'],1,'En otro caso, solo en cada línea de corriente.'],
['carrera','¿Cuánto tarda en vaciarse un depósito, comparado con mantener el caudal inicial?',['Lo mismo','La mitad','El doble'],2,'El caudal baja en línea recta con el tiempo.'],
['carrera','¿Qué es la cavitación?',['Que el líquido hierve por falta de presión','Que entra aire de fuera','Que el tubo se dilata'],0,'La presión baja hasta la de vapor.']],
resumen:[r`$p+\tfrac12\varrho v^2+\varrho gh$ se conserva en una línea de corriente si no hay rozamiento.`,'A la misma altura, donde el fluido va más rápido hay menos presión.',r`El agua sale de un depósito a $\sqrt{2gh}$.`,'Midiendo presiones se conocen velocidades: Venturi y Pitot.'],
fuentes:[['OpenStax · Física universitaria, 14.6 Ecuación de Bernoulli',OS+'14-6-ecuacion-de-bernoulli'],['Wikipedia · Principio de Bernoulli',wiki('Principio_de_Bernoulli')]]
})

ampliar('F06.07',{
minutos:50,
pregunta:'¿Por qué una arteria un poco más estrecha obliga al corazón a trabajar mucho más?',
clave:r`Porque en un tubo la resistencia al paso de un fluido viscoso va con la **cuarta potencia del radio**, al revés. Con un $20\ud{\%}$ menos de radio, la resistencia se multiplica por $2,4$. La viscosidad es el rozamiento entre las capas del propio fluido.`,
objetivos:['Definir la viscosidad y manejar sus unidades.','Aplicar la ley de Poiseuille y la resistencia hidráulica.','Deducir el perfil de velocidades en un tubo.','Calcular la velocidad límite de una esfera pequeña.'],
requiere:['F06.05','F06.06','F03.03'],
abre:['F06.08','F06.09'],
matematicas:[
{t:'Cuartas potencias',p:[
r`$r^4$ es $r^2$ al cuadrado. Si el radio se multiplica por $1,1$, la cuarta potencia lo hace por $1,1^4=1,46$. Un $10\ud{\%}$ más de radio da un $46\ud{\%}$ más de caudal.`]},
{nivel:'carrera',t:'Sumar anillos',p:[
r`Si la velocidad depende de la distancia $r$ al eje, el caudal se suma por anillos de área $2\pi r\,\dd r$: $Q=\int_0^Rv(r)\,2\pi r\,\dd r$. Con $v=v_0\left(1-\frac{r^2}{R^2}\right)$ sale $\tfrac12\pi R^2v_0$: la velocidad media es la mitad de la máxima.`]}],
niveles:{
base:[
{t:'Fluidos espesos',p:[
'La miel cae despacio de la cuchara y el agua, deprisa. No es cosa de densidad, porque el aceite es menos denso que el agua y más espeso. Es la **viscosidad**, que mide lo que le cuesta a una capa de fluido resbalar sobre la de al lado.',
{tabla:{cab:['Fluido',r`Viscosidad aproximada (mPa·s)`],filas:[['Aire, 20 °C','0,018'],['Agua, 20 °C','1,0'],['Agua, 60 °C','0,47'],['Sangre, 37 °C','3 a 4'],['Aceite de oliva, 20 °C','unos 80'],['Miel','unos 10 000']]}},
'En los líquidos baja con la temperatura: la miel caliente fluye mejor, y el aceite del motor en frío ofrece más resistencia. En los gases sube.']},
{t:'Pegado a la pared',p:[
'Un fluido viscoso no resbala sobre las paredes: la capa que las toca está quieta. Por eso queda polvo en las aspas de un ventilador que gira. En un tubo, el fluido va más rápido en el centro y se detiene en el borde.',
'Para que circule hay que empujar todo el rato. La presión baja a lo largo del tubo, aunque sea horizontal y de anchura constante. Con la ecuación de Bernoulli no bajaría. Esa es la diferencia que pone la viscosidad.',
'Un tubo el doble de ancho deja pasar **dieciséis** veces más con el mismo empuje. Por eso las agujas gruesas se usan para donar sangre y las finas, para inyectar poco volumen.']}],
intermedio:[
{t:'Definir la viscosidad',p:[
r`Entre dos placas separadas una distancia $d$ hay un fluido. Para arrastrar una de área $A$ a velocidad $v$ hace falta una fuerza`,
{f:r`F=\eta\,A\,\frac{v}{d}`},
r`$\eta$ es la **viscosidad dinámica**, en $\mathrm{Pa\,s}$. Dividida entre la densidad es la viscosidad cinemática, $\nu=\frac\eta\varrho$, en $\mathrm{m^2/s}$. La del aire, $1,5\cdot10^{-5}$, es quince veces mayor que la del agua, porque el aire tiene muy poca masa que mover.`]},
{t:'La ley de Poiseuille',p:[
{f:r`Q=\frac{\pi\,r^4\,\Delta p}{8\,\eta\,L}`},
{figura:grafica({x:[.5,1.2],y:[0,2.2],ejeX:'radio, comparado con el inicial',ejeY:'caudal, comparado con el inicial',titulo:'El caudal con la misma presión va con la cuarta potencia del radio',series:[{f:x=>x**4,nombre:'misma diferencia de presión'}],marcas:[{x:1,y:1},{x:.8,y:.4096}]}),pie:'Con un 20 % menos de radio solo pasa el 41 % del caudal.'},
r`Se parece a la ley de Ohm: $\Delta p=RQ$ con una **resistencia** $R=\frac{8\eta L}{\pi r^4}$. Los tubos en serie suman resistencias y los que van en paralelo suman sus inversas. Con esa cuenta se estudia la circulación de la sangre. El mayor control lo ejercen las arteriolas: con un pequeño cambio de radio deciden qué órgano recibe más.`,
r`La potencia que se gasta en vencer la viscosidad es $P=Q\,\Delta p$. El corazón mueve $5$ litros por minuto contra unos $13\ud{kPa}$: algo más de un vatio.`]}],
carrera:[
{t:'El perfil parabólico',p:[
r`En un cilindro de fluido de radio $r$ y longitud $L$ que avanza a velocidad constante, el empuje de la presión, $\Delta p\,\pi r^2$, iguala el rozamiento en su superficie, $\tau\,2\pi rL$. Entonces $\tau=\frac{\Delta p\,r}{2L}$, cero en el eje y máximo en la pared. Con $\tau=-\eta\frac{\dd v}{\dd r}$ y la condición $v(R)=0$:`,
{f:r`v(r)=\frac{\Delta p}{4\eta L}\,(R^2-r^2)`},
r`Es una parábola. La velocidad media es la mitad de la máxima, y al sumar por anillos sale la ley de Poiseuille. Vale si el flujo es laminar y está a una distancia de la entrada de unos $0,06\,\mathrm{Re}$ diámetros, que es lo que tarda en formarse el perfil.`]},
{t:'Una esfera que cae despacio',p:[
r`Stokes resolvió el flujo muy lento alrededor de una esfera, donde la inercia no cuenta. La resistencia es $F=6\pi\eta rv$. Al igualarla con el peso aparente se obtiene la velocidad límite:`,
{f:r`v=\frac{2}{9}\,\frac{(\varrho_e-\varrho_f)\,g\,r^2}{\eta}`},
r`Va con el cuadrado del radio. El polvo grueso cae y el fino flota horas. Una centrifugadora aumenta $g$ miles de veces y separa en minutos lo que tardaría días. Millikan midió la carga del electrón con esta fórmula y gotitas de aceite. Solo vale con número de Reynolds menor que $1$ ([[F06.08]]).`]},
{t:'Fluidos que no obedecen',p:[
r`En un fluido **newtoniano**, $\tau$ es proporcional al ritmo de deformación. Muchos no lo son:`,
{lista:['La **pintura** y el **kétchup** se vuelven más fluidos al agitarlos. Son pseudoplásticos.','La **maicena con agua** se endurece si se golpea. Es dilatante.','La **pasta de dientes** no fluye hasta que se supera un esfuerzo mínimo, $\\tau_0$. Es un fluido de Bingham.']},
r`Un modelo sencillo es $\tau=K\left(\frac{\dd v}{\dd y}\right)^n$, con $n<1$ en los primeros y $n>1$ en los segundos. La sangre pertenece al primer grupo, porque sus glóbulos rojos se apilan cuando va despacio y se deforman y se alinean cuando va rápido.`]}]},
formulas:[
{n:'Definición de viscosidad',f:r`F=\eta A\frac vd`,d:r`En $\mathrm{Pa\,s}$. $1\ud{cP}=1\ud{mPa\,s}$.`},
{n:'Ley de Poiseuille',f:r`Q=\frac{\pi r^4\Delta p}{8\eta L}`,d:'Flujo laminar en un tubo recto y largo, fluido newtoniano.'},
{n:'Perfil de velocidad',f:r`v=\frac{\Delta p}{4\eta L}(R^2-r^2)`,d:'Máxima en el centro, cero en la pared. La media es la mitad de la máxima.'},
{n:'Velocidad límite de Stokes',f:r`v=\frac29\frac{(\varrho_e-\varrho_f)gr^2}{\eta}`,d:'Esfera pequeña con número de Reynolds menor que 1.'}],
ejemplo:{t:'Agua por un tubo fino',p:[
r`Un tubo horizontal de $2,0\ud{m}$ de largo y $1,0\ud{mm}$ de radio une un depósito con el aire. La diferencia de presión es $5,0\ud{kPa}$ y la viscosidad, $1,0\ud{mPa\,s}$. ¿Qué caudal pasa? ¿Es laminar?`,
{pasos:[
['Poiseuille',r`$Q=\frac{\pi\cdot(10^{-3})^4\cdot5000}{8\cdot10^{-3}\cdot2,0}=9,82\cdot10^{-7}\ud{m^3/s}$.`],
['En otras unidades',r`$58,9\ud{mL/min}$, un vaso cada cuatro minutos.`],
['Velocidad media',r`$\frac{9,82\cdot10^{-7}}{\pi\cdot10^{-6}}=0,3125\ud{m/s}$. En el centro, el doble, $0,625$.`],
['Comprobación',r`El número de Reynolds es $\frac{1000\cdot0,3125\cdot0,002}{0,001}=625$, menor que $2000$. Es laminar y la fórmula vale.`]]}],
fin:[r`Con $2\ud{mm}$ de radio, la fórmula daría $16$ veces más caudal y un número de Reynolds de $5000$. El flujo sería turbulento y el caudal real, menor.`],
comprueba:[['pi*(1[mm])^4*5[kPa]/(8*1[mPa*s]*2[m])*60[s]',58.9,'cm^3'],['5[kPa]*(1[mm])^2/(8*1[mPa*s]*2[m])',0.3125,'m/s'],['1000[kg/m^3]*0.3125[m/s]*2[mm]/(1[mPa*s])',625,''],['5[L/min]*13[kPa]',1.08,'W'],['1/0.8^4',2.44,'']]},
ejercicios:[
{nivel:'base',p:'Un tubo se cambia por otro con el triple de radio. Con la misma presión y flujo laminar, ¿por cuánto se multiplica el caudal?',calc:'3^4',r:81,u:'',pista:'Cuarta potencia.',sol:r`$3^4=81$.`},
{nivel:'base',p:r`Una placa de $0,02\ud{m^2}$ resbala a 0,5 m/s sobre una capa de aceite de 1 mm. La viscosidad es 0,1 Pa·s. ¿Qué fuerza hace falta?`,calc:'0.1[Pa*s]*0.02[m^2]*0.5[m/s]/(1[mm])',r:1,u:'N',pista:r`$F=\eta Av/d$.`,sol:r`$\frac{0,1\cdot0,02\cdot0,5}{0,001}=1\ud{N}$.`},
{nivel:'intermedio',p:'¿Qué diferencia de presión, en pascales, hace pasar 100 mL de agua por minuto por un tubo de 1 m y 2 mm de radio? Viscosidad, 1,0 mPa·s.',calc:'8*1[mPa*s]*1[m]*100[cm^3]/(60[s])/(pi*(2[mm])^4)',r:265,u:'Pa',pista:'Pasa el caudal a metros cúbicos por segundo.',sol:r`$Q=1,667\cdot10^{-6}\ud{m^3/s}$. $\frac{8\cdot10^{-3}\cdot1,667\cdot10^{-6}}{\pi\cdot1,6\cdot10^{-11}}=265\ud{Pa}$.`},
{nivel:'intermedio',p:'Una arteria pierde un 15 % de su radio. ¿En qué porcentaje tiene que aumentar la diferencia de presión para mantener el caudal?',calc:'1/0.85^4-1',r:91.6,u:'%',pista:r`$\Delta p\propto r^{-4}$.`,sol:r`$\frac{1}{0,85^4}=1,916$: un $91,6\ud{\%}$ más.`},
{nivel:'carrera',p:r`Una partícula de polvo esférica de $5\ud{\mu m}$ de radio y $2500\ud{kg/m^3}$ cae en el aire, de viscosidad $1,8\cdot10^{-5}\ud{Pa\,s}$. ¿Con qué velocidad límite, en mm/s?`,calc:'2/9*2500[kg/m^3]*g*(5[μm])^2/(1.8e-5[Pa*s])',r:7.57,u:'mm/s',pista:'El empuje del aire es despreciable.',sol:r`$\frac29\cdot\frac{2500\cdot9,81\cdot25\cdot10^{-12}}{1,8\cdot10^{-5}}=7,57\cdot10^{-3}\ud{m/s}=7,57\ud{mm/s}$.`},
{nivel:'carrera',p:r`En un tubo con flujo laminar de radio $R$, ¿a qué distancia del eje, como fracción de $R$, la velocidad es igual a la media?`,calc:'sqrt(1/2)',r:0.707,u:'',pista:r`$1-\frac{r^2}{R^2}=\frac12$.`,sol:r`$\frac rR=\frac1{\sqrt2}=0,707$.`}],
errores:[
['Confundir viscosidad y densidad','El aceite es más viscoso que el agua y menos denso. El mercurio es muy denso y poco viscoso.'],
['Usar la ley de Poiseuille en flujo turbulento','Solo vale en laminar. En una tubería de casa casi siempre es turbulento.'],
['Mezclar radio y diámetro','Con la cuarta potencia, el error es de un factor 16.']],
test:[
['base','¿Qué mide la viscosidad?',['Lo que pesa un fluido','El rozamiento entre sus capas','Lo que se comprime'],1,'Es la resistencia a fluir.'],
['base','¿Qué velocidad tiene el fluido que toca la pared de un tubo?',['Cero','La máxima','La media'],0,'Se queda pegado.'],
['base','¿Qué le pasa a la miel al calentarla?',['Se vuelve más viscosa','No cambia','Se vuelve menos viscosa'],2,'En los líquidos la viscosidad baja con la temperatura.'],
['intermedio','El radio de un tubo se reduce a la mitad. ¿Qué caudal pasa con la misma presión?',['La mitad','La cuarta parte','La dieciseisava parte'],2,r`$Q\propto r^4$.`],
['intermedio','¿Cómo es la presión a lo largo de un tubo horizontal de anchura constante?',['Baja poco a poco','No cambia','Sube poco a poco'],0,'Hace falta empuje para vencer la viscosidad.'],
['intermedio','Dos tubos iguales se ponen en paralelo en lugar de uno. ¿Cómo queda la resistencia?',['El doble','La mitad','Igual'],1,'Se suman las inversas.'],
['carrera','¿Dónde es máximo el esfuerzo viscoso en un tubo?',['En el eje','A mitad de camino','En la pared'],2,r`$\tau=\frac{\Delta p\,r}{2L}$.`],
['carrera','Una gota tiene el triple de radio que otra, ambas en régimen de Stokes. ¿Cuánto más rápido cae?',['9 veces','3 veces','27 veces'],0,r`$v\propto r^2$.`],
['carrera','¿Qué es un fluido de Bingham?',['Uno sin viscosidad','Uno que no fluye hasta superar un esfuerzo mínimo','Uno que se endurece al golpearlo'],1,'Como la pasta de dientes.']],
resumen:['La viscosidad es el rozamiento interno de un fluido.','En la pared el fluido está quieto, y en el centro va al máximo.',r`En flujo laminar, el caudal va con $r^4$.`,r`Una esfera pequeña cae con velocidad límite proporcional a $r^2$.`],
fuentes:[['OpenStax · Física universitaria, 14.7 Viscosidad y turbulencia',OS+'14-7-viscosidad-y-turbulencia'],['Wikipedia · Ley de Poiseuille',wiki('Ley_de_Poiseuille')],['Wikipedia · Viscosidad',wiki('Viscosidad')]]
})

ampliar('F06.08',{
minutos:50,
pregunta:'¿Por qué el humo de una vela sube recto y de pronto se revuelve?',
clave:r`En un fluido compiten la inercia, que amplifica cualquier remolino, y la viscosidad, que lo borra. El **número de Reynolds** dice cuál gana. Si es pequeño, el flujo es ordenado. Si es grande, se vuelve turbulento. Al subir, el humo acelera y la columna se ensancha, hasta que cruza el límite.`,
objetivos:['Calcular el número de Reynolds de un flujo.','Distinguir el régimen laminar del turbulento.','Usar la semejanza para trasladar un ensayo a escala.','Calcular pérdidas en tuberías y las escalas de la turbulencia.'],
requiere:['F06.07','F01.03'],
abre:['F06.09','F06.10'],
matematicas:[
{t:'Un número sin unidades',p:[
r`$\frac{\varrho vL}{\eta}$ no tiene unidades: $\frac{\mathrm{kg\,m^{-3}\cdot m\,s^{-1}\cdot m}}{\mathrm{kg\,m^{-1}\,s^{-1}}}=1$. Por eso vale lo mismo en cualquier sistema, y sirve para comparar una maqueta con el objeto real.`]},
{nivel:'carrera',t:'Exponentes fraccionarios',p:[
r`$\mathrm{Re}^{3/4}$ es la raíz cuarta de $\mathrm{Re}^3$. Con $\mathrm{Re}=10^4$ sale $10^3$. Con $\mathrm{Re}=10^6$, unos $31\,600$. Al calcularlos conviene usar logaritmos: el exponente multiplica.`]}],
niveles:{
base:[
{t:'Dos maneras de fluir',p:[
'Abre un poco un grifo sin difusor. Sale un hilo transparente que parece de cristal. Es un flujo **laminar**: las capas se deslizan sin mezclarse. Ábrelo del todo. El chorro se vuelve blanco e irregular. Es **turbulento**, con remolinos de todos los tamaños que cambian sin parar.',
'Osborne Reynolds lo estudió en 1883 con un hilo de tinta dentro de un tubo de vidrio. Con poca velocidad, la tinta formaba una línea recta. A partir de cierta velocidad se rompía y teñía todo el tubo.']},
{t:'El número que lo decide',p:[
{f:r`\mathrm{Re}=\frac{\varrho\,v\,L}{\eta}`},
r`$v$ es la velocidad y $L$, un tamaño típico: el diámetro en un tubo, la longitud en un barco. Crece con el tamaño y la velocidad y baja con la viscosidad. En un tubo, por debajo de unos $2000$ es laminar. Por encima de unos $3000$ o $4000$ suele ser turbulento. Entre medias puede cambiar de uno a otro.`,
{tabla:{cab:['Situación','Número de Reynolds aproximado'],filas:[['Bacteria que nada','0,00001'],['Miel que cae de una cuchara','0,01'],['Sangre en un capilar','0,001'],['Agua en una tubería de casa','20 000'],['Persona que nada','1 000 000'],['Avión comercial','50 000 000 o más']]}},
'Para una bacteria, el agua es como para ti una piscina de miel. Si deja de mover su flagelo, se para en una distancia menor que un átomo.']}],
intermedio:[
{t:'De dónde sale',p:[
r`La inercia de un trozo de fluido, por unidad de volumen, es del orden de $\frac{\varrho v^2}{L}$. La fuerza viscosa es del orden de $\frac{\eta v}{L^2}$. Su cociente es el número de Reynolds. Con valores pequeños se puede olvidar la inercia, y la resistencia va con $v$. Con valores grandes manda la inercia, y va con $v^2$.`,
{nota:'Dos flujos con la misma forma y el mismo número de Reynolds son iguales, salvo la escala. Es el **principio de semejanza**.'},
r`Permite probar una maqueta en un túnel de viento. Hay una dificultad: si es diez veces más pequeña, el aire tiene que ir diez veces más rápido. Se resuelve con aire comprimido o enfriado, que es más denso y menos viscoso.`]},
{t:'Pérdidas en tuberías',p:[
r`La caída de presión se escribe con un **factor de fricción** $f$, en la ecuación de Darcy-Weisbach:`,
{f:r`\Delta p=f\,\frac LD\,\frac{\varrho v^2}{2}`},
{figura:grafica({x:[0,8],y:[0,2.4],ejeX:'número de Reynolds (miles)',ejeY:'caída de presión (relativa)',titulo:'La caída de presión crece más deprisa en régimen turbulento',series:[{f:x=>x<=2.3?.064*x:NaN,nombre:'laminar'},{f:x=>x>=4?.316*(1000*x)**1.75/1e6:NaN,nombre:'turbulento, tubo liso'}]}),pie:'En laminar la presión crece en proporción a la velocidad. En turbulento, casi con su cuadrado.'},
r`En laminar, $f=\frac{64}{\mathrm{Re}}$, que es otra forma de escribir la ley de Poiseuille. En turbulento, para tubos lisos, sirve la fórmula de Blasius, $f=0,316\,\mathrm{Re}^{-1/4}$, hasta $\mathrm{Re}\approx10^5$. En tubos rugosos y con mucho caudal, $f$ deja de depender del número de Reynolds y solo cuenta la rugosidad.`]}],
carrera:[
{t:'La cascada de energía',p:[
r`Los remolinos grandes se rompen en otros más pequeños, y estos en otros, hasta un tamaño en el que la viscosidad los convierte en calor. Kolmogorov supuso en 1941 que en las escalas intermedias solo cuenta la potencia que pasa por cada kilo de fluido, $\varepsilon$. El análisis dimensional da entonces el espectro de energía y el tamaño de los remolinos menores:`,
{f:r`E(k)\propto\varepsilon^{2/3}\,k^{-5/3}\qquad\qquad\ell_K=\left(\frac{\nu^3}{\varepsilon}\right)^{1/4}`},
r`Los experimentos lo confirman, en túneles de viento, en el mar y en la atmósfera. Como $\varepsilon\sim\frac{v^3}{L}$, la relación entre el remolino mayor y el menor es $\frac{L}{\ell_K}\sim\mathrm{Re}^{3/4}$.`]},
{t:'Por qué es tan difícil calcularla',p:[
r`Para simular todos los remolinos hacen falta del orden de $\mathrm{Re}^{3/4}$ puntos en cada dirección: $\mathrm{Re}^{9/4}$ en total. Con $\mathrm{Re}=10^4$ son mil millones. Con los valores de un avión, muchos más de los que caben en ningún ordenador.`,
r`Se recurre a promediar. Se separa $\vec v=\bar{\vec v}+\vec v'$ y al promediar las ecuaciones aparece un término nuevo, el tensor de Reynolds $-\varrho\,\overline{v_i'v_j'}$. No hay ecuación cerrada para él, y hay que añadir un modelo. Es el **problema del cierre**.`]},
{t:'El paso a la turbulencia',p:[
r`En un tubo recto, el flujo laminar es estable frente a perturbaciones infinitamente pequeñas a cualquier número de Reynolds, hasta donde se sabe. Con montajes muy cuidadosos se ha mantenido laminar hasta $10^5$. Lo que lo rompe son perturbaciones de tamaño finito, y basta con que sean más pequeñas cuanto mayor es $\mathrm{Re}$. Cerca de $2000$ aparecen paquetes de turbulencia aislados, que unas veces mueren y otras se dividen. El umbral es estadístico, no un número exacto.`,
r`Alrededor de un cilindro el camino es otro. Con $\mathrm{Re}\approx47$ el flujo empieza a oscilar y suelta remolinos por turnos a cada lado: la **calle de Von Kármán**. Su frecuencia es $f=\mathrm{St}\frac vD$, con un número de Strouhal cercano a $0,2$ en un intervalo muy amplio. Es el silbido de los cables con el viento, y obliga a poner espirales en las chimeneas altas para que no vibren.`]}]},
formulas:[
{n:'Número de Reynolds',f:r`\mathrm{Re}=\frac{\varrho vL}{\eta}=\frac{vL}{\nu}`,d:'$L$, tamaño típico. En un tubo, el diámetro.'},
{n:'Ecuación de Darcy-Weisbach',f:r`\Delta p=f\frac LD\frac{\varrho v^2}{2}`,d:'Vale en laminar y en turbulento. Cambia $f$.'},
{n:'Factor de fricción',f:r`f=\frac{64}{\mathrm{Re}}\qquad f=\frac{0,316}{\mathrm{Re}^{1/4}}`,d:r`Laminar, y turbulento en tubo liso con $\mathrm{Re}$ entre $4000$ y $10^5$.`},
{n:'Escala de Kolmogorov',f:r`\frac{L}{\ell_K}\sim\mathrm{Re}^{3/4}`,d:'Relación entre los remolinos mayores y los menores.'}],
ejemplo:{t:'La tubería de una casa',p:[
r`Por una tubería lisa de $16\ud{mm}$ de diámetro interior y $20\ud{m}$ de largo pasan $0,20$ litros de agua por segundo. $\eta=1,0\ud{mPa\,s}$. ¿Cómo es el flujo? ¿Cuánta presión se pierde?`,
{pasos:[
['Velocidad',r`$\frac{2,0\cdot10^{-4}}{\pi\cdot0,008^2}=0,995\ud{m/s}$.`],
['Reynolds',r`$\frac{1000\cdot0,995\cdot0,016}{0,001}=15\,900$: turbulento.`],
['Factor de fricción',r`$\frac{0,316}{15\,900^{1/4}}=0,0281$.`],
['Pérdida',r`$0,0281\cdot\frac{20}{0,016}\cdot\frac{1000\cdot0,995^2}{2}=17\,400\ud{Pa}=17,4\ud{kPa}$, como $1,8$ metros de altura.`]]}],
fin:[r`La ley de Poiseuille habría dado $2,5\ud{kPa}$, siete veces menos. Por eso conviene calcular siempre antes el número de Reynolds.`],
comprueba:[['0.2[L/s]/(pi*(8[mm])^2)',0.995,'m/s'],['1000[kg/m^3]*0.9947[m/s]*16[mm]/(1[mPa*s])',15915,''],['0.316/exp(ln(15915)/4)',0.02813,''],['0.02813*20[m]/(16[mm])*1000[kg/m^3]*(0.9947[m/s])^2/2',17.4,'kPa'],['8*1[mPa*s]*20[m]*0.2[L/s]/(pi*(8[mm])^4)',2.49,'kPa']]},
ejercicios:[
{nivel:'base',p:'Por un tubo de 2 cm de diámetro va agua a 0,08 m/s, con una viscosidad de 1,0 mPa·s. ¿Cuál es el número de Reynolds?',calc:'1000[kg/m^3]*0.08[m/s]*2[cm]/(1[mPa*s])',r:1600,u:'',pista:'Usa el diámetro en metros.',sol:r`$\frac{1000\cdot0,08\cdot0,02}{0,001}=1600$: laminar.`},
{nivel:'base',p:'En ese tubo de 2 cm, ¿a qué velocidad llega el número de Reynolds a 2000? En centímetros por segundo.',calc:'2000*1[mPa*s]/(1000[kg/m^3]*2[cm])',r:10,u:'cm/s',pista:'Despeja la velocidad.',sol:r`$\frac{2000\cdot0,001}{1000\cdot0,02}=0,1\ud{m/s}=10\ud{cm/s}$. Muy poco: en casa casi todo es turbulento.`},
{nivel:'intermedio',p:'Un coche de 4 m va a 25 m/s. Se prueba en agua una maqueta de 0,5 m. ¿A qué velocidad debe ir el agua? Viscosidad cinemática: aire, 1,5·10⁻⁵ m²/s; agua, 1,0·10⁻⁶ m²/s.',calc:'25[m/s]*4/0.5*1.0e-6/1.5e-5',r:13.3,u:'m/s',pista:'Iguala los números de Reynolds.',sol:r`$25\cdot8\cdot\frac{1}{15}=13,3\ud{m/s}$.`},
{nivel:'intermedio',p:'¿Cuánto vale el factor de fricción de un tubo liso con un número de Reynolds de 40 000? Usa la fórmula de Blasius.',calc:'0.316/exp(ln(40000)/4)',r:0.02234,u:'',pista:r`$\sqrt[4]{40\,000}=14,14$.`,sol:r`$\frac{0,316}{14,14}=0,02234$.`},
{nivel:'carrera',p:'El viento sopla a 10 m/s sobre un cable de 5 mm de diámetro. ¿Con qué frecuencia silba, con un número de Strouhal de 0,2?',calc:'0.2*10[m/s]/(5[mm])',r:400,u:'Hz',pista:r`$f=\mathrm{St}\,v/D$.`,sol:r`$\frac{0,2\cdot10}{0,005}=400\ud{Hz}$, cerca del sol central de un piano.`},
{nivel:'carrera',p:'En una corriente con remolinos de 10 cm, el número de Reynolds es 10 000. ¿Qué tamaño tienen los remolinos más pequeños, en milímetros?',calc:'10[cm]/exp(0.75*ln(10000))',r:0.1,u:'mm',pista:r`$\ell_K\sim L\,\mathrm{Re}^{-3/4}$.`,sol:r`$\mathrm{Re}^{3/4}=1000$. $\frac{100\ud{mm}}{1000}=0,1\ud{mm}$.`}],
errores:[
['Tratar 2000 como una frontera exacta','Depende de la rugosidad, de la entrada y de las vibraciones. Entre 2000 y 4000 puede ocurrir cualquiera de las dos cosas.'],
['Aplicar el umbral de los tubos a otros cuerpos','El tamaño que se elige y el valor crítico cambian con la geometría. En una placa es del orden de 500 000.'],
['Creer que la turbulencia siempre es mala','Mezcla el azúcar en el café, reparte el calor de un radiador y retrasa el desprendimiento del aire en una pelota de golf.']],
test:[
['base','¿Qué indica un número de Reynolds pequeño?',['Que el fluido está quieto','Que hay turbulencia','Que manda la viscosidad'],2,'El flujo es ordenado.'],
['base','¿Cómo es el flujo cuando el humo de una vela se revuelve?',['Turbulento','Laminar','Nulo'],0,'Aparecen remolinos.'],
['base','¿Qué unidades tiene el número de Reynolds?',['Metros por segundo','Ninguna','Pascales por segundo'],1,'Es un cociente de magnitudes iguales.'],
['intermedio','Una maqueta 10 veces menor se prueba en el mismo aire. ¿A qué velocidad debe ir?',['Diez veces menor','Diez veces mayor','La misma'],1,r`$vL$ tiene que ser el mismo.`],
['intermedio','En un flujo muy turbulento, ¿cómo crece la caída de presión con la velocidad?',['Casi con el cuadrado','Con la raíz','No crece'],0,'Manda la inercia.'],
['intermedio',r`¿Qué ley está escondida en $f=\frac{64}{\mathrm{Re}}$?`,['La de Bernoulli','La de Pascal','La de Poiseuille'],2,'Es la misma en otra forma.'],
['carrera','¿Dónde se convierte en calor la energía de la turbulencia?',['En los remolinos más pequeños','En los más grandes','En todos por igual'],0,'Ahí actúa la viscosidad.'],
['carrera','¿Cómo crece el número de puntos de una simulación completa?',[r`Como $\mathrm{Re}$`,r`Como $\mathrm{Re}^{1/4}$`,r`Como $\mathrm{Re}^{9/4}$`],2,'Tres direcciones con tres cuartos cada una.'],
['carrera','¿Qué es el problema del cierre?',['Que las tuberías se obstruyen','Que al promediar quedan más incógnitas que ecuaciones','Que faltan condiciones de contorno'],1,'Aparece el tensor de Reynolds.']],
resumen:['El número de Reynolds compara la inercia con la viscosidad.','En un tubo, el flujo es laminar por debajo de unos 2000.','Con igual forma e igual Reynolds, dos flujos son semejantes.','En la turbulencia la energía pasa de los remolinos grandes a los pequeños, que la convierten en calor.'],
fuentes:[['OpenStax · Física universitaria, 14.7 Viscosidad y turbulencia',OS+'14-7-viscosidad-y-turbulencia'],['Wikipedia · Número de Reynolds',wiki('N%C3%BAmero_de_Reynolds')],['Wikipedia · Turbulencia',wiki('Turbulencia')]]
})

ampliar('F06.09',{
minutos:65,
pregunta:'¿Qué ecuación describe a la vez el café que remueves, un huracán y la sangre de tus venas?',
clave:r`La segunda ley de Newton escrita para un fluido. A cada trozo lo empujan la presión, el peso y la viscosidad, y acelera en consecuencia. Son las **ecuaciones de Navier-Stokes**. Se escriben en una línea y se conocen desde el siglo XIX, pero solo se saben resolver a mano en casos sencillos.`,
objetivos:['Identificar las fuerzas que actúan sobre un trozo de fluido.','Leer cada término de la ecuación de Navier-Stokes.','Resolver flujos sencillos entre placas y en un plano inclinado.','Usar la vorticidad y las ecuaciones sin dimensiones.'],
requiere:['F06.05','F06.07','F06.08'],
abre:['F06.10','F09.04'],
matematicas:[
{t:'Pendientes que empujan',p:[
r`Lo que empuja un fluido no es la presión, sino que cambie de un sitio a otro. Si la presión baja $100\ud{Pa}$ en $2\ud{m}$, su **gradiente** es $50\ud{Pa/m}$, y cada metro cúbico recibe una fuerza de $50\ud{N}$ hacia donde la presión es menor.`]},
{nivel:'intermedio',t:'El laplaciano',p:[
r`$\nabla^2v$ compara el valor de $v$ en un punto con la media a su alrededor. Si el punto va más lento que sus vecinos, es positivo, y la viscosidad lo acelera. Si solo depende de $y$, es la segunda derivada, $\frac{\dd^2v}{\dd y^2}$.`]},
{nivel:'carrera',t:'Rotacional',p:[
r`$\nabla\times\vec v$ mide el giro local. En un sólido que gira con velocidad angular $\omega$ vale $2\omega$. En el plano, $\omega_z=\frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}$. Un corcho con una cruz pintada giraría sobre sí mismo a la mitad de ese valor.`]}],
niveles:{
base:[
{t:'Newton en un fluido',p:[
'Imagina un cubito de agua dentro de un río. Sobre él actúan tres cosas:',
{lista:['El **agua de alrededor lo aprieta**. Si por detrás aprieta más que por delante, avanza.','La **gravedad** tira de él hacia abajo.','El **agua vecina lo roza**. Si va más rápida, lo arrastra. Si va más lenta, lo frena.']},
r`La suma de esas fuerzas es su masa por su aceleración. Eso es todo. Lo difícil es que hay un cubito en cada punto, que todos se empujan entre sí y que cada uno cambia de sitio mientras ocurre.`]},
{t:'Para qué se usan',p:[
'Con estas ecuaciones se predice el tiempo, se diseñan alas, turbinas y válvulas para el corazón, y se calcula cómo se reparte el humo en un túnel. Los ordenadores dividen el espacio en millones de celdas y calculan en cada una el instante siguiente.',
'Las propuso Claude-Louis Navier en 1822 y las completó George Stokes en 1845. Leonhard Euler había escrito la versión sin rozamiento en el siglo XVIII. Demostrar que siempre tienen una solución sin infinitos, en tres dimensiones, es uno de los siete problemas del milenio. El Instituto Clay ofrece un millón de dólares.']}],
intermedio:[
{t:'La ecuación, término a término',p:[
r`Para un fluido incompresible y newtoniano, por unidad de volumen:`,
{f:r`\varrho\left(\frac{\partial\vec v}{\partial t}+(\vec v\cdot\nabla)\vec v\right)=-\nabla p+\varrho\vec g+\eta\nabla^2\vec v`},
{tabla:{cab:['Término','Qué es'],filas:[[r`$\varrho\frac{\partial\vec v}{\partial t}$`,'Cambio con el tiempo en un punto fijo'],[r`$\varrho(\vec v\cdot\nabla)\vec v$`,'Aceleración por pasar a un sitio con otra velocidad'],[r`$-\nabla p$`,'Empuje hacia donde hay menos presión'],[r`$\varrho\vec g$`,'Peso'],[r`$\eta\nabla^2\vec v$`,'Rozamiento con el fluido vecino']]}},
r`Se completa con $\nabla\cdot\vec v=0$. Son cuatro ecuaciones para cuatro incógnitas: tres componentes de la velocidad y la presión. Si se quita la viscosidad, quedan las **ecuaciones de Euler**. Si además el fluido está quieto, queda la hidrostática.`]},
{t:'Dos soluciones sencillas',p:[
r`**Couette.** Dos placas separadas una distancia $h$, y la de arriba se mueve a velocidad $U$. Sin gradiente de presión, $\frac{\dd^2v}{\dd y^2}=0$ y la velocidad crece en línea recta: $v=U\frac yh$.`,
r`**Poiseuille plano.** Las dos placas quietas y una presión que baja a un ritmo $G=-\frac{\dd p}{\dd x}$. Entonces $\eta\frac{\dd^2v}{\dd y^2}=-G$ y sale una parábola, $v=\frac{G}{2\eta}y(h-y)$, con un máximo de $\frac{Gh^2}{8\eta}$ en el centro.`,
{figura:grafica({x:[0,1.1],y:[0,1],ejeX:'velocidad (relativa)',ejeY:'altura entre las placas, y/h',titulo:'Perfiles de velocidad de Couette y de Poiseuille',series:[{puntos:[[0,0],[1,1]],nombre:'Couette: se mueve la placa de arriba'},{puntos:Array.from({length:61},(_,i)=>[4*(i/60)*(1-i/60),i/60]),nombre:'Poiseuille: empuja la presión',color:'var(--c2)'}]}),pie:'En los dos casos, el fluido que toca una placa se mueve con ella.'}]}],
carrera:[
{t:'La deducción',p:[
r`La fuerza sobre un volumen se escribe con el tensor de esfuerzos, y la segunda ley queda $\varrho\frac{\mathrm D\vec v}{\mathrm Dt}=\nabla\cdot\sigma+\varrho\vec g$, la ecuación de Cauchy. Vale para cualquier medio continuo. Lo que distingue a un fluido newtoniano es su ley de esfuerzos: lineal, sin direcciones privilegiadas y dependiente solo de la deformación. En el caso incompresible,`,
{f:r`\sigma_{ij}=-p\,\delta_{ij}+\eta\left(\frac{\partial v_i}{\partial x_j}+\frac{\partial v_j}{\partial x_i}\right)`},
r`Al tomar la divergencia, y como $\nabla\cdot\vec v=0$, queda $\eta\nabla^2\vec v$. En las paredes se impone que no haya deslizamiento.`]},
{t:'Sin dimensiones',p:[
r`Con longitudes medidas en $L$, velocidades en $U$, tiempos en $\frac LU$ y presiones en $\varrho U^2$, y con el peso incluido en la presión:`,
{f:r`\frac{\partial\vec v}{\partial t}+(\vec v\cdot\nabla)\vec v=-\nabla p+\frac1{\mathrm{Re}}\nabla^2\vec v`},
r`Solo queda un número. Es la demostración del principio de semejanza de [[F06.08]]. Con $\mathrm{Re}\ll1$ se puede quitar el término de la izquierda, y quedan las ecuaciones de **Stokes**, que son lineales y no distinguen el pasado del futuro. Por eso un nadador microscópico que abre y cierra una concha no avanza: deshace al cerrar lo que hizo al abrir. Lo contó Purcell en 1977 y se conoce como teorema de la vieira.`,
r`Con $\mathrm{Re}\gg1$ no basta con quitar la viscosidad. Es la que multiplica la derivada de mayor orden, y sin ella no se puede cumplir que el fluido se pare en la pared. El efecto se concentra en una lámina muy fina, que es el tema de [[F06.10]].`]},
{t:'Vorticidad',p:[
r`Al tomar el rotacional desaparece la presión. Con $\vec\omega=\nabla\times\vec v$:`,
{f:r`\frac{\mathrm D\vec\omega}{\mathrm Dt}=(\vec\omega\cdot\nabla)\vec v+\nu\nabla^2\vec\omega`},
r`El último término difunde los remolinos: en un tiempo $t$ se extienden $\sqrt{\nu t}$. El primero de la derecha los estira, y al estirarse giran más rápido, como un patinador que cierra los brazos. En dos dimensiones ese término es cero, y se demuestra que las soluciones no se estropean. En tres, nadie sabe si puede crecer sin límite. Ese es el problema del milenio.`,
r`Sin viscosidad, la circulación $\Gamma=\oint\vec v\cdot\dd\vec r$ de una curva que viaja con el fluido se conserva. Es el **teorema de Kelvin**, y explica que un anillo de humo se mantenga unido tanto tiempo.`]},
{t:'Otra solución: una lámina que resbala',p:[
r`Una capa de espesor $h$ baja por un plano inclinado un ángulo $\theta$, con la superficie libre. Queda $\eta\frac{\dd^2v}{\dd y^2}=-\varrho g\sen\theta$, con $v(0)=0$ y sin rozamiento arriba, $\frac{\dd v}{\dd y}(h)=0$. La velocidad en la superficie es $\frac{\varrho g\sen\theta\,h^2}{2\eta}$ y la media, dos tercios de ella. Sirve para la pintura en una pared, para la lava y, con otra ley de esfuerzos, para los glaciares.`]}]},
formulas:[
{n:'Ecuación de Navier-Stokes',f:r`\varrho\frac{\mathrm D\vec v}{\mathrm Dt}=-\nabla p+\varrho\vec g+\eta\nabla^2\vec v`,d:r`Incompresible y newtoniano. $\frac{\mathrm D}{\mathrm Dt}=\frac{\partial}{\partial t}+\vec v\cdot\nabla$.`},
{n:'Ecuación de Euler',f:r`\varrho\frac{\mathrm D\vec v}{\mathrm Dt}=-\nabla p+\varrho\vec g`,d:'Sin viscosidad.'},
{n:'Flujo de Couette',f:r`v=U\frac yh`,d:r`Placa que se mueve a velocidad $U$. Esfuerzo $\tau=\eta\frac Uh$.`},
{n:'Flujo de Poiseuille plano',f:r`v=\frac{G}{2\eta}\,y(h-y)`,d:r`$G$ es la caída de presión por metro. Máximo $\frac{Gh^2}{8\eta}$.`}],
ejemplo:{t:'Agua entre dos placas',p:[
r`Entre dos placas quietas separadas $1,0\ud{mm}$ circula agua, de $1,0\ud{mPa\,s}$. La presión baja $200\ud{Pa}$ en cada metro. Halla la velocidad máxima, la media, el caudal por metro de anchura y el esfuerzo en la pared.`,
{pasos:[
['Ecuación',r`Flujo estacionario en una dirección: $\eta\,v''=-G$, con $v(0)=v(h)=0$.`],
['Velocidad máxima',r`$\frac{Gh^2}{8\eta}=\frac{200\cdot10^{-6}}{8\cdot10^{-3}}=0,0250\ud{m/s}$.`],
['Media',r`Dos tercios de la máxima: $0,0167\ud{m/s}$.`],
['Caudal por metro',r`$0,0167\cdot10^{-3}=1,67\cdot10^{-5}\ud{m^2/s}$, un litro por minuto en cada metro de anchura.`],
['Esfuerzo en la pared',r`$\frac{Gh}{2}=0,100\ud{Pa}$.`],
['Comprobación',r`$\mathrm{Re}=\frac{1000\cdot0,0167\cdot0,001}{0,001}=16,7$: laminar.`]]}],
fin:[r`El esfuerzo de las dos paredes, $2\cdot0,1\ud{Pa}$ por metro cuadrado, compensa el empuje de la presión, $200\ud{Pa/m}\cdot0,001\ud{m}=0,2\ud{Pa}$. El balance cuadra.`],
comprueba:[['200[Pa/m]*(1[mm])^2/(8*1[mPa*s])',2.5,'cm/s'],['200[Pa/m]*(1[mm])^3/(12*1[mPa*s])*60[s]',1,'L/m'],['200[Pa/m]*1[mm]/2',0.1,'Pa'],['sqrt(1e-6[m^2/s]*60[s])',7.75,'mm']]},
ejercicios:[
{nivel:'base',p:'En una tubería horizontal, la presión baja 600 Pa en 3 m. ¿Qué fuerza, en newtons, recibe cada metro cúbico de agua a causa de la presión?',calc:'600[Pa]/(3[m])*1[m^3]',r:200,u:'N',pista:'Es el gradiente de presión.',sol:r`$\frac{600}{3}=200\ud{Pa/m}$, es decir, $200\ud{N}$ por metro cúbico.`},
{nivel:'base',p:'Si esa fuera la única fuerza, 200 N sobre cada metro cúbico de agua, ¿qué aceleración tendría el agua?',calc:'200[N]/(1000[kg])',r:0.2,u:'m/s^2',pista:'Un metro cúbico de agua tiene 1000 kg.',sol:r`$\frac{200}{1000}=0,2\ud{m/s^2}$.`},
{nivel:'intermedio',p:'Una placa se mueve a 2 m/s sobre una capa de aceite de 0,5 mm y 0,08 Pa·s. ¿Qué esfuerzo hace falta, en pascales?',calc:'0.08[Pa*s]*2[m/s]/(0.5[mm])',r:320,u:'Pa',pista:'Flujo de Couette.',sol:r`$\frac{0,08\cdot2}{5\cdot10^{-4}}=320\ud{Pa}$.`},
{nivel:'intermedio',p:'Un fluido va a 2 m/s y entra en una zona donde su velocidad aumenta 3 m/s por cada metro. El flujo es estacionario. ¿Qué aceleración tiene una partícula allí?',calc:'2[m/s]*3[1/s]',r:6,u:'m/s^2',pista:r`$v\frac{\dd v}{\dd x}$.`,sol:r`$2\cdot3=6\ud{m/s^2}$, aunque en cada punto la velocidad no cambie con el tiempo.`},
{nivel:'carrera',p:r`Una capa de miel de 2 mm baja por una pared vertical. $\varrho=1400\ud{kg/m^3}$ y $\eta=10\ud{Pa\,s}$. ¿Qué velocidad tiene la superficie, en mm/s?`,calc:'1400[kg/m^3]*g*(2[mm])^2/(2*10[Pa*s])',r:2.75,u:'mm/s',pista:r`$\frac{\varrho gh^2}{2\eta}$.`,sol:r`$\frac{1400\cdot9,81\cdot4\cdot10^{-6}}{20}=2,75\cdot10^{-3}\ud{m/s}=2,75\ud{mm/s}$.`},
{nivel:'carrera',p:r`¿Cuánto tarda la viscosidad en frenar el agua de una taza de 4 cm de radio, según $t\sim\frac{R^2}{\nu}$, con $\nu=1,0\cdot10^{-6}\ud{m^2/s}$? En minutos.`,calc:'(4[cm])^2/(1e-6[m^2/s])',r:26.7,u:'min',pista:'Es una estimación por difusión.',sol:r`$\frac{0,0016}{10^{-6}}=1600\ud{s}=26,7\ud{min}$. El café se para mucho antes: el giro crea una corriente por el fondo que acelera el frenado.`}],
errores:[
['Olvidar el término convectivo','Aunque el flujo no cambie con el tiempo, el fluido acelera al pasar de un sitio a otro.'],
['Creer que la viscosidad no importa si es pequeña','Cerca de las paredes siempre cuenta. Sin ella no habría resistencia ni sustentación.'],
['Pensar que no se sabe resolver ninguna','Hay soluciones exactas en flujos sencillos y los ordenadores calculan las demás. Lo que falta es una demostración general.']],
test:[
['base','¿Qué ley hay detrás de las ecuaciones de Navier-Stokes?',['La gravitación','La segunda ley de Newton','La ley de Ohm'],1,'Fuerza igual a masa por aceleración, en cada trozo de fluido.'],
['base','¿Hacia dónde empuja la presión a un fluido?',['Hacia donde hay menos','Hacia donde hay más','Siempre hacia abajo'],0,'Lo que cuenta es la diferencia.'],
['base','Una capa de agua va más lenta que la de al lado. ¿Qué hace la viscosidad?',['La frena más','Nada','La acelera'],2,'Tiende a igualar las velocidades.'],
['intermedio',r`¿Qué representa $\eta\nabla^2\vec v$?`,['El peso','El rozamiento con el fluido vecino','La presión'],1,'Compara la velocidad de un punto con la de su alrededor.'],
['intermedio','¿Qué queda si se quita la viscosidad?',['Las ecuaciones de Euler','La ley de Poiseuille','Nada'],0,'Con ellas se deduce Bernoulli.'],
['intermedio','¿Qué forma tiene el perfil de velocidad de Couette?',['Una parábola','Una línea recta','Una exponencial'],1,'Sin gradiente de presión, la segunda derivada es cero.'],
['carrera','¿Qué número queda al escribir las ecuaciones sin dimensiones?',['El de Mach','El de Avogadro','El de Reynolds'],2,'Por eso dos flujos con igual Reynolds son semejantes.'],
['carrera','¿Por qué no avanza un nadador diminuto que abre y cierra una concha?',['El flujo de Stokes es reversible','Le falta fuerza','El agua no lo moja'],0,'Al cerrar deshace lo que hizo al abrir.'],
['carrera','¿Qué se desconoce en tres dimensiones?',['La forma de las ecuaciones','El valor de la viscosidad','Si las soluciones son siempre regulares'],2,'Es el problema del milenio.']],
resumen:['Son la segunda ley de Newton para cada trozo de fluido.','A un lado, la aceleración. Al otro, presión, peso y viscosidad.','Entre placas dan una recta o una parábola.','Sin dimensiones solo depende del número de Reynolds.'],
fuentes:[['Wikipedia · Ecuaciones de Navier-Stokes',wiki('Ecuaciones_de_Navier-Stokes')],['MIT OpenCourseWare · 2.25 Advanced Fluid Mechanics','https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/']]
})

ampliar('F06.10',{
minutos:60,
pregunta:'¿Qué sostiene a un avión de cuatrocientas toneladas en el aire?',
clave:r`El ala desvía aire hacia abajo, y el aire empuja el ala hacia arriba. Es la tercera ley de Newton, y se ve también en las presiones: más baja por encima del ala que por debajo. El precio es la **resistencia**. Las dos fuerzas dependen de lo que ocurre en una lámina de aire muy fina pegada a la superficie, la **capa límite**.`,
objetivos:['Calcular la resistencia y la velocidad límite con el coeficiente de arrastre.','Explicar la sustentación sin errores habituales.','Estimar el espesor de una capa límite.','Relacionar la sustentación con la circulación.'],
requiere:['F06.06','F06.08','F06.09'],
abre:['F09.10'],
matematicas:[
{t:'Dependencia con el cuadrado',p:[
r`La fuerza del aire va con $v^2$. Al duplicar la velocidad se multiplica por cuatro. La potencia para vencerla es $Fv$ y va con $v^3$: se multiplica por ocho. Para despejar la velocidad se usa una raíz cuadrada.`]},
{nivel:'carrera',t:'Minimizar una suma',p:[
r`Para hallar el mínimo de $av^2+\frac b{v^2}$ se deriva y se iguala a cero: $2av=\frac{2b}{v^3}$, es decir, $av^2=\frac b{v^2}$. En el mínimo, los dos sumandos son iguales.`]}],
niveles:{
base:[
{t:'La resistencia del aire',p:[
{f:r`F=\tfrac12\,\varrho\,v^2\,C\,A`},
r`$A$ es el área que el cuerpo presenta de frente y $C$, el **coeficiente de arrastre**, que depende de la forma:`,
{tabla:{cab:['Cuerpo','C aproximado'],filas:[['Placa plana, de frente','1,2'],['Ciclista erguido','1,1'],['Esfera lisa','0,47'],['Coche moderno','0,25 a 0,35'],['Gota o perfil afilado','0,04']]}},
'Lo que más frena no es el choque del aire delante, sino la estela de remolinos que queda detrás, con poca presión. Por eso importa tanto la forma de la **cola**. Un cuerpo afilado por detrás deja que el aire se cierre sin formar remolinos.']},
{t:'Volar',p:[
'Saca la mano por la ventanilla de un coche, plana y un poco inclinada. Sube. Desvía el aire hacia abajo y recibe el empuje contrario. Un ala hace lo mismo con mucha menos resistencia.',
{nota:'Una explicación muy repetida dice que el aire de arriba recorre más camino y corre para llegar a la vez que el de abajo. Es falsa. Los dos trozos de aire **no** se juntan detrás del ala: el de arriba llega antes. Y un avión puede volar boca abajo.'},
'Cuanto más se inclina el ala, más sustentación hay, hasta unos quince grados. A partir de ahí el aire se despega de la parte de arriba y la sustentación cae de golpe. Es la **entrada en pérdida**.']}],
intermedio:[
{t:'Las dos fuerzas de un ala',p:[
r`La sustentación se escribe igual, con el área del ala en planta: $L=\tfrac12\varrho v^2C_LA$. En vuelo horizontal iguala el peso, y de ahí sale la velocidad mínima:`,
{f:r`v_{\min}=\sqrt{\frac{2\,m\,g}{\varrho\,A\,C_{L,\max}}}`},
{figura:grafica({x:[-5,22],y:[-.4,1.8],ejeX:'ángulo del ala con el aire (°)',ejeY:'coeficiente de sustentación',titulo:'Coeficiente de sustentación de un perfil típico según su ángulo',series:[{puntos:[[-5,-.33],[-2,0],[0,.22],[4,.66],[8,1.1],[11,1.4],[13,1.54],[14.5,1.6],[16,1.55],[17.5,1.35],[19,1.12],[22,.95]],nombre:'perfil típico (esquema)'}],marcas:[{x:14.5,y:1.6}]}),pie:'Crece en línea recta hasta que el aire se despega. El punto marca la entrada en pérdida.'},
'Al despegar y aterrizar, los aviones extienden los flaps, que aumentan la curvatura y el área del ala y permiten volar despacio. El cociente entre sustentación y arrastre es la **finesa**. Un avión comercial tiene cerca de 18 y un buen velero, más de 50: puede planear cincuenta metros por cada metro que baja.']},
{t:'La capa límite',p:[
r`El aire que toca el ala está quieto respecto a ella. A poca distancia ya va a la velocidad de la corriente. En esa lámina, la **capa límite** de Prandtl, se concentra la viscosidad. Fuera de ella se pueden usar las ecuaciones sin rozamiento.`,
r`Si el aire tiene que avanzar hacia zonas de más presión, el de la capa límite, que va lento, puede detenerse y retroceder. El flujo se **desprende** y se forma la estela. Una capa límite turbulenta mezcla aire rápido con el lento y aguanta más. Ese es el secreto de los hoyuelos de las pelotas de golf: la hacen turbulenta, la estela se estrecha y el arrastre baja a la mitad.`]}],
carrera:[
{t:'Espesor de la capa límite',p:[
r`En una capa de espesor $\delta$, a una distancia $x$ del borde de una placa, la inercia, $\frac{U^2}{x}$, es comparable a la viscosidad, $\frac{\nu U}{\delta^2}$. Por tanto $\delta\sim\sqrt{\frac{\nu x}{U}}$. La solución exacta de Blasius da el número que falta:`,
{f:r`\delta_{99}\approx\frac{4,91\,x}{\sqrt{\mathrm{Re}_x}}\qquad\qquad C_f=\frac{1,328}{\sqrt{\mathrm{Re}_L}}`},
r`$\delta_{99}$ es donde se alcanza el $99\ud{\%}$ de la velocidad exterior, y $C_f$, el coeficiente de rozamiento de una cara entera. Con $\mathrm{Re}_x$ de unos $5\cdot10^5$ la capa se vuelve turbulenta: crece más deprisa y roza más.`,
r`A través de la capa límite la presión casi no cambia. La corriente exterior la impone. Por eso los cálculos sin viscosidad aciertan con la sustentación aunque fallen con la resistencia. Un fluido sin viscosidad daría resistencia **cero**, la paradoja de D’Alembert.`]},
{t:'Circulación y sustentación',p:[
r`La fuerza sobre un cuerpo en un flujo plano sin viscosidad es, por metro de envergadura,`,
{f:r`L'=\varrho\,U\,\Gamma\qquad\qquad\Gamma=\oint\vec v\cdot\dd\vec r`},
r`Es el **teorema de Kutta-Joukowski**. El valor de $\Gamma$ lo fija el borde de salida afilado: el aire tiene que abandonarlo con suavidad. Al arrancar, el ala suelta un remolino y se queda con una circulación opuesta. Para una placa delgada con ángulo pequeño sale $C_L=2\pi\alpha$, con $\alpha$ en radianes, unos $0,11$ por grado.`,
r`Una pelota que gira arrastra aire y tiene circulación. La fuerza lateral que aparece es el **efecto Magnus**, y curva los tiros en el fútbol, el tenis y el béisbol.`]},
{t:'El precio de tener puntas',p:[
r`En las puntas del ala, el aire de abajo pasa hacia arriba y forma dos remolinos. Inclinan la corriente y crean una resistencia **inducida**:`,
{f:r`C_D=C_{D0}+\frac{C_L^2}{\pi\,e\,\mathcal A}`},
r`$\mathcal A$ es el alargamiento, la envergadura al cuadrado entre el área, y $e\approx0,8$. Por eso los albatros y los veleros tienen alas largas y estrechas. Con la velocidad, la primera parte de la resistencia crece como $v^2$ y la inducida baja como $\frac1{v^2}$. La finesa es máxima cuando las dos son iguales, y vale $\tfrac12\sqrt{\frac{\pi e\mathcal A}{C_{D0}}}$.`]}]},
formulas:[
{n:'Fuerza de arrastre',f:r`F=\tfrac12\varrho v^2CA`,d:'$A$, área de frente en coches y pelotas, y área en planta en alas.'},
{n:'Sustentación',f:r`L=\tfrac12\varrho v^2C_LA`,d:r`$C_L$ crece con el ángulo hasta la entrada en pérdida.`},
{n:'Capa límite laminar',f:r`\delta_{99}\approx\frac{4,91\,x}{\sqrt{\mathrm{Re}_x}}`,d:r`Placa plana, $\mathrm{Re}_x=\frac{Ux}{\nu}$ menor que unos $5\cdot10^5$.`},
{n:'Teorema de Kutta-Joukowski',f:r`L'=\varrho U\Gamma`,d:'Fuerza por metro de envergadura.'},
{n:'Resistencia de un ala',f:r`C_D=C_{D0}+\frac{C_L^2}{\pi e\mathcal A}`,d:r`$\mathcal A=\frac{b^2}{A}$, con $b$ la envergadura.`}],
ejemplo:{t:'Una avioneta',p:[
r`Una avioneta de $1100\ud{kg}$ tiene $16\ud{m^2}$ de ala y $11\ud{m}$ de envergadura. $C_{D0}=0,030$ y $e=0,8$. Vuela a $55\ud{m/s}$ con $\varrho=1,2\ud{kg/m^3}$. Halla su coeficiente de sustentación, la resistencia y la potencia. ¿Cuál es su velocidad mínima si $C_{L,\max}=1,6$?`,
{pasos:[
['Presión dinámica',r`$\tfrac12\cdot1,2\cdot55^2=1815\ud{Pa}$.`],
['Sustentación igual a peso',r`$C_L=\frac{1100\cdot9,81}{1815\cdot16}=0,372$.`],
['Alargamiento',r`$\frac{11^2}{16}=7,56$.`],
['Resistencia',r`$C_D=0,030+\frac{0,372^2}{\pi\cdot0,8\cdot7,56}=0,0373$, y $F=1815\cdot16\cdot0,0373=1080\ud{N}$.`],
['Potencia',r`$1080\cdot55=59,5\ud{kW}$. La finesa es $\frac{0,372}{0,0373}=10$.`],
['Velocidad mínima',r`$\sqrt{\frac{2\cdot1100\cdot9,81}{1,2\cdot16\cdot1,6}}=26,5\ud{m/s}=95\ud{km/h}$.`]]}],
fin:['Si se para el motor a mil metros de altura, planeando con esa finesa llega a unos diez kilómetros. El motor debe dar más potencia que la calculada, porque la hélice no la aprovecha toda.'],
comprueba:[['1100[kg]*g/(0.5*1.2[kg/m^3]*(55[m/s])^2*16[m^2])',0.3716,''],['0.03+0.3716^2/(pi*0.8*7.5625)',0.03727,''],['0.5*1.2[kg/m^3]*(55[m/s])^2*16[m^2]*0.03727*55[m/s]',59.5,'kW'],['sqrt(2*1100[kg]*g/(1.2[kg/m^3]*16[m^2]*1.6))',26.5,'m/s'],['2*pi*pi/180',0.1097,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué fuerza hace el aire sobre un coche con $C=0,30$ y $2,2\ud{m^2}$ de frente a 30 m/s? $\varrho=1,2\ud{kg/m^3}$.`,calc:'0.5*1.2[kg/m^3]*(30[m/s])^2*0.3*2.2[m^2]',r:356,u:'N',pista:'Sustituye en la fórmula.',sol:r`$0,5\cdot1,2\cdot900\cdot0,30\cdot2,2=356\ud{N}$.`},
{nivel:'base',p:'Un ciclista aumenta su velocidad un 20 %. ¿Por cuánto se multiplica la potencia que gasta contra el aire?',calc:'1.2^3',r:1.728,u:'',pista:'Va con el cubo.',sol:r`$1,2^3=1,728$, un $73\ud{\%}$ más.`},
{nivel:'intermedio',p:r`Un paracaidista de 80 kg cae con $CA=0,70\ud{m^2}$. $\varrho=1,2\ud{kg/m^3}$. ¿Cuál es su velocidad límite en km/h?`,calc:'sqrt(2*80[kg]*g/(1.2[kg/m^3]*0.7[m^2]))',r:155.6,u:'km/h',pista:'Resistencia igual a peso.',sol:r`$\sqrt{\frac{2\cdot80\cdot9,81}{1,2\cdot0,70}}=43,2\ud{m/s}=155,6\ud{km/h}$.`},
{nivel:'intermedio',p:'Un avión de 60 t necesita 70 m/s para sostenerse. ¿Qué velocidad necesita con 75 t y la misma configuración?',calc:'70[m/s]*sqrt(75/60)',r:78.3,u:'m/s',pista:r`$v\propto\sqrt m$.`,sol:r`$70\sqrt{1,25}=78,3\ud{m/s}$.`},
{nivel:'carrera',p:r`¿Qué espesor tiene la capa límite laminar a 30 cm del borde de una placa, con aire a 10 m/s? $\nu=1,5\cdot10^{-5}\ud{m^2/s}$. En milímetros.`,calc:'4.91*0.3[m]/sqrt(10[m/s]*0.3[m]/(1.5e-5[m^2/s]))',r:3.29,u:'mm',pista:r`$\mathrm{Re}_x=200\,000$.`,sol:r`$\frac{4,91\cdot0,30}{\sqrt{200\,000}}=3,29\cdot10^{-3}\ud{m}=3,29\ud{mm}$.`},
{nivel:'carrera',p:r`Un planeador tiene $C_{D0}=0,010$, $e=0,9$ y alargamiento 25. ¿Cuál es su finesa máxima?`,calc:'0.5*sqrt(pi*0.9*25/0.01)',r:42,u:'',pista:r`$\tfrac12\sqrt{\pi e\mathcal A/C_{D0}}$.`,sol:r`$\tfrac12\sqrt{\frac{\pi\cdot0,9\cdot25}{0,010}}=42,0$.`}],
errores:[
['Explicar el vuelo con el mismo tiempo de recorrido','El aire de arriba no espera al de abajo: llega antes al borde de salida.'],
['Elegir entre Bernoulli y Newton','Son dos maneras de contar lo mismo. El ala desvía el aire y a la vez hay menos presión arriba.'],
['Fijarse solo en el morro','En un cuerpo romo, lo que más frena es la estela de detrás.']],
test:[
['base','¿Qué hace un ala con el aire?',['Lo comprime debajo sin moverlo','Lo desvía hacia abajo','Lo calienta'],1,'Y el aire la empuja hacia arriba.'],
['base','Un coche pasa de 60 a 120 km/h. ¿Cómo cambia la fuerza del aire?',['Se cuadruplica','Se duplica','No cambia'],0,'Va con el cuadrado de la velocidad.'],
['base','¿Qué frena más a un camión?',['Su color','La rugosidad de la pintura','La estela que deja detrás'],2,'Tiene poca presión.'],
['intermedio','¿Qué es la entrada en pérdida?',['Que el motor se para','Que el aire se despega del ala por exceso de ángulo','Que se acaba el combustible'],1,'La sustentación cae de golpe.'],
['intermedio','¿Para qué sirven los hoyuelos de una pelota de golf?',['Para que pese menos','Para agarrarla mejor','Para estrechar la estela'],2,'Hacen turbulenta la capa límite, que se despega más tarde.'],
['intermedio','¿Para qué se extienden los flaps?',['Para volar más despacio sin caer','Para ir más rápido','Para gastar menos en crucero'],0,'Aumentan la sustentación.'],
['carrera','¿Cómo crece el espesor de la capa límite laminar con la distancia?',['Con la raíz','En proporción','Con el cuadrado'],0,r`$\delta\propto\sqrt x$.`],
['carrera','¿Qué dice la paradoja de D’Alembert?',['Que el arrastre es infinito','Que sin viscosidad no habría arrastre','Que el ala no puede volar'],1,'Muestra que la capa límite es imprescindible.'],
['carrera','¿Por qué tienen los veleros alas largas y estrechas?',['Para pesar más','Para girar mejor','Para reducir la resistencia inducida'],2,r`Va con $\frac{1}{\mathcal A}$.`]],
resumen:[r`El arrastre es $\tfrac12\varrho v^2CA$, y su potencia va con $v^3$.`,'Un ala vuela porque desvía aire hacia abajo.','La viscosidad se concentra en la capa límite, y su desprendimiento forma la estela.',r`Sustentación y circulación van unidas: $L'=\varrho U\Gamma$.`],
fuentes:[['Wikipedia · Sustentación',wiki('Sustentaci%C3%B3n')],['NASA · Beginner’s Guide to Aeronautics: Drag Coefficient','https://www.nasa.gov/aeronautics/aeronautics-stem/bga/drag-coefficient'],['NASA Glenn · Boundary Layer','https://www.grc.nasa.gov/www/BGH/boundlay.html'],['Wikipedia · Efecto Magnus',wiki('Efecto_Magnus')]]
})
