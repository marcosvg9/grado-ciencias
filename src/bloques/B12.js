// Bloque B12 · Neurociencia
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B12.01',{
minutos:50,
pregunta:'¿Qué tiene una neurona que no tenga cualquier otra célula?',
clave:r`Una forma hecha para recibir por un lado y transmitir por otro, y una membrana excitable capaz de generar señales eléctricas que viajan sin perder amplitud. Todo lo demás lo comparte con las demás células. Y no está sola: por cada neurona hay aproximadamente una célula glial, que no transmite impulsos pero sin la cual el sistema nervioso no funciona.`,
objetivos:['Describir las partes de una neurona y su función.','Clasificar los tipos de neurona y de glía.','Explicar la mielina y su efecto en la velocidad.','Calcular velocidades, números y tiempos de conducción.'],
requiere:['B03.01','B11.01'],
abre:['B12.02','B12.05'],
matematicas:[
{t:'Llegar a tiempo',p:[
r`El tiempo que tarda una señal es $t=\frac{d}{v}$. Con $60\ud{m/s}$, recorrer un metro lleva $17\ud{ms}$.`]},
{nivel:'intermedio',t:'Velocidad y diámetro',p:[
r`En fibras mielínicas, la velocidad en metros por segundo es del orden de seis veces el diámetro en micrómetros.`]}],
niveles:{
base:[
{t:'Las partes',p:[
{tabla:{cab:['Parte','Qué hace'],filas:[['Dendritas','Reciben señales de otras neuronas'],['Soma','Integra y mantiene la célula'],['Cono axónico','Decide si se dispara el impulso'],['Axón','Conduce el impulso, a veces más de un metro'],['Terminales','Liberan neurotransmisor sobre la siguiente célula']]}},
{figura:esquema({alto:200,titulo:'Una neurona, de la entrada a la salida',piezas:[
['circulo',110,100,30,{relleno:'#dde6f5'}],['texto',110,150,'soma'],
['linea',110,100,60,60],['linea',110,100,55,105],['linea',110,100,70,145],['texto',50,40,'dendritas'],
['linea',140,100,400,100],['texto',250,85,'axón'],
['circulo',200,100,9,{relleno:'#aac'}],['circulo',250,100,9,{relleno:'#aac'}],['circulo',300,100,9,{relleno:'#aac'}],['texto',250,125,'vainas de mielina'],
['linea',400,100,430,80],['linea',400,100,430,120],['texto',455,100,'terminales']]}),pie:'La señal va siempre en el mismo sentido: de las dendritas al terminal.'},
'El tamaño es extremo: el soma mide entre 10 y 30 μm, y el axón de una motoneurona que va a tu pie mide un metro. Si el soma fuera una pelota de tenis, el axón mediría varios kilómetros.']},
{t:'La glía',p:[
{tabla:{cab:['Célula','Dónde','Qué hace'],filas:[['Astrocito','Sistema nervioso central','Sostiene, controla el entorno químico, forma la barrera hematoencefálica'],['Oligodendrocito','Central','Mieliniza varios axones a la vez'],['Célula de Schwann','Periférico','Mieliniza un solo axón y ayuda a regenerarlo'],['Microglía','Central','Es la defensa inmunitaria y poda sinapsis'],['Ependimaria','Ventrículos','Produce y mueve el líquido cefalorraquídeo']]}},
'Durante décadas se repitió que hay diez células gliales por neurona. Los recuentos cuidadosos de Suzana Herculano-Houzel dan una proporción cercana a uno a uno en el cerebro humano, con grandes diferencias entre regiones: en el cerebelo hay muchas más neuronas que glía.']}],
intermedio:[
{t:'Tipos de neurona',p:[
{tabla:{cab:['Criterio','Tipos'],filas:[['Por función','Sensitiva, motora, interneurona'],['Por forma','Multipolar, bipolar, unipolar'],['Por efecto','Excitadora, casi siempre con glutamato; inhibidora, con GABA o glicina'],['Por alcance','De proyección, con axones largos; locales, dentro de un circuito']]}},
'La mayoría de las neuronas del cerebro son interneuronas: no reciben del exterior ni mandan al músculo, sino que conectan otras neuronas. Ahí está casi todo el procesamiento.',
'El cerebro humano tiene unos 86 000 millones de neuronas, de las cuales 69 000 millones están en el cerebelo, que ocupa apenas el 10 % del volumen. La corteza tiene unos 16 000 millones, y esa cifra es la que mejor se correlaciona con las capacidades cognitivas entre especies.']},
{t:'La mielina',p:[
'La mielina es una envoltura de membrana enrollada muchas veces alrededor del axón, con interrupciones regulares, los nódulos de Ranvier. Aísla eléctricamente el axón y obliga al impulso a saltar de nódulo en nódulo, lo que se llama conducción saltatoria.',
{tabla:{cab:['Tipo de fibra','Diámetro','Velocidad','Para qué'],filas:[['Aα mielínica','13 a 20 μm','80 a 120 m/s','Motoneuronas, propiocepción'],['Aδ mielínica fina','1 a 5 μm','5 a 30 m/s','Dolor rápido, frío'],['C amielínica','0,2 a 1,5 μm','0,5 a 2 m/s','Dolor lento, temperatura, vísceras']]}},
'Por eso el dolor llega en dos tiempos: primero el pinchazo agudo y preciso por las fibras Aδ, y un segundo después el dolor sordo y difuso por las fibras C.']}],
carrera:[
{t:'Por qué la mielina acelera tanto',p:[
r`Un axón es un cable malo: su interior conduce peor que un metal y su membrana deja escapar corriente. La señal pasiva se atenúa con la distancia según una longitud característica`,
{f:r`\lambda=\sqrt{\frac{r_m}{r_i}}`},
r`Aumentar la resistencia de la membrana, que es lo que hace la mielina, alarga esa distancia; reducir la capacidad, que también hace, acelera la carga. El resultado es que el impulso se regenera solo en los nódulos y salta entre ellos.`,
r`Sin mielina, alcanzar $100\ud{m/s}$ exigiría axones de casi un milímetro de diámetro, como el axón gigante del calamar, que llega a $1\ud{mm}$ y conduce a unos $25\ud{m/s}$. Con mielina basta con $15\ud{μm}$. El ahorro de espacio es de varios órdenes de magnitud, y es lo que permite un cerebro con millones de fibras en cada haz.`]},
{t:'Cuando la mielina falla',p:[
r`En la esclerosis múltiple, el sistema inmunitario ataca la mielina del sistema nervioso central. La conducción se enlentece o se bloquea, y los síntomas dependen de qué haces estén afectados. En el síndrome de Guillain-Barré ocurre algo parecido en el sistema periférico, a menudo tras una infección.`,
r`La regeneración también depende de la glía: un axón periférico cortado puede volver a crecer a razón de un milímetro al día guiado por las células de Schwann, pero en el sistema central los oligodendrocitos y la cicatriz glial lo impiden. Por eso una sección medular no se recupera y un nervio de la mano sí, al menos en parte.`]},
{t:'El cerebro como órgano caro',p:[
{tabla:{cab:['Dato','Valor'],filas:[['Masa del encéfalo','Alrededor del 2 % del cuerpo'],['Consumo de energía','Alrededor del 20 % del basal'],['Consumo de oxígeno','Unos 50 mL por minuto'],['Tolerancia a la falta de oxígeno','Pérdida de conciencia en unos 10 s'],['Neuronas','Unos 86 000 millones'],['Sinapsis','Del orden de 10¹⁴']]}},
r`La mayor parte de ese gasto se va en bombear iones para restaurar los gradientes tras cada impulso ([[B12.02]]). Es el precio de usar electricidad en un medio salino: la señal es rápida, pero cada disparo hay que pagarlo.`,
r`Ese coste explica por qué el cerebro codifica de forma dispersa, con pocas neuronas activas a la vez, y por qué no puede permitirse que todas disparen mucho: sería energéticamente insostenible.`]}]},
formulas:[
{n:'Tiempo de conducción',f:r`t=\frac dv`,d:'Distancia entre velocidad.'},
{n:'Velocidad estimada',f:r`v\approx6\,d_{μm}`,d:'En fibras mielínicas, en m/s.'},
{n:'Constante de longitud',f:r`\lambda=\sqrt{\frac{r_m}{r_i}}`,d:'Cuánto llega una señal pasiva.'},
{n:'Regeneración periférica',f:r`d=1\ud{mm}\cdot t`,d:'Un milímetro al día, con t en días.'}],
ejemplo:{t:'Dos dolores, dos tiempos',p:[
r`Te pinchas en el pie, a $1,2\ud{m}$ del cerebro. Las fibras Aδ conducen a $20\ud{m/s}$ y las C a $1\ud{m/s}$. ¿Cuánto tarda cada señal?`,
{pasos:[
['Fibras Aδ',r`$\frac{1,2}{20}=0,06\ud{s}$.`],
['Fibras C',r`$\frac{1,2}{1}=1,2\ud{s}$.`],
['Diferencia',r`$1,14\ud{s}$: el tiempo que pasa entre el pinchazo y el dolor sordo.`],
['Comprobación','Cuanto más lejos el estímulo, mayor el desfase. En la cara casi no se nota.']]}],
fin:['Ese experimento lo puedes hacer tú: el doble dolor se percibe claramente en el pie y apenas en la mano, justo como predice la diferencia de distancias.'],
comprueba:[['1.2[m]/(20[m/s])',0.06,'s'],['1.2[m]/(1[m/s])',1.2,'s'],['1.2[m]/(1[m/s])-1.2[m]/(20[m/s])',1.14,'s']]},
ejercicios:[
{nivel:'base',p:'Una fibra conduce a 80 m/s. ¿Cuántos milisegundos tarda en recorrer 1,5 m?',calc:'1.5[m]/(80[m/s])',r:18.8,u:'ms',pista:r`$t=\frac dv$.`,sol:r`$18,8\ud{ms}$.`},
{nivel:'base',p:'Si el cerebro tiene 86 000 millones de neuronas y 69 000 están en el cerebelo, ¿cuántos miles de millones quedan fuera?',calc:'86-69',r:17,u:'',pista:'Resta.',sol:r`$17$ mil millones, de los cuales unos 16 están en la corteza.`},
{nivel:'intermedio',p:'Una fibra mielínica mide 12 μm de diámetro. ¿A cuántos m/s conduce, aproximadamente?',calc:'6*12',r:72,u:'',pista:'Seis veces el diámetro en μm.',sol:r`Unos $72\ud{m/s}$.`},
{nivel:'intermedio',p:'Un nervio de la mano se regenera a 1 mm al día y hay que cubrir 18 cm. ¿Cuántos días tarda?',calc:'18[cm]/(1[mm])',r:180,u:'',pista:'Pasa a las mismas unidades.',sol:r`$180$ días, unos seis meses.`},
{nivel:'carrera',p:'El encéfalo pesa 1,4 kg y consume el 20 % de 1600 kcal. ¿Cuántas kcal por kg y día son?',calc:'1600*0.2/1.4',r:229,u:'',pista:'Divide entre la masa.',sol:r`$229\ud{kcal}$ por kilo y día, unas quince veces más que el promedio del cuerpo.`},
{nivel:'carrera',p:'Un axón de calamar de 1 mm conduce a 25 m/s. ¿Cuántas veces más grueso es que una fibra mielínica de 15 μm que conduce a 90?',calc:'1[mm]/(15[μm])',r:66.7,u:'',pista:'Divide los diámetros.',sol:r`$66,7$ veces más grueso, y aun así conduce menos de un tercio de rápido.`}],
errores:[
['Creer que hay diez células gliales por neurona','Los recuentos modernos dan una proporción cercana a uno a uno.'],
['Pensar que la mielina cubre todo el axón','Deja huecos, los nódulos, y ahí se regenera el impulso.'],
['Suponer que el tamaño del cerebro mide la inteligencia','Correlaciona mejor el número de neuronas corticales.']],
test:[
['base','¿Por dónde recibe señales una neurona?',['Por las dendritas y el soma','Por los terminales del axón','Por el cono axónico exclusivamente'],0,'La señal va en un solo sentido.'],
['base','¿Qué hace un astrocito?',['Conduce impulsos a gran velocidad entre regiones distantes','Sostiene, controla el entorno químico y forma la barrera','Produce los neurotransmisores de todas las sinapsis'],1,'Es la glía más abundante del cerebro.'],
['base','¿Qué es un nódulo de Ranvier?',['Un punto de unión entre dos neuronas distintas','Una célula glial propia del sistema nervioso periférico','Un hueco entre vainas de mielina donde se regenera el impulso'],2,'Permite la conducción saltatoria.'],
['intermedio','¿Qué neurotransmisor usan casi todas las neuronas excitadoras del cerebro?',['El glutamato','El GABA','La acetilcolina'],0,'Las inhibidoras usan GABA o glicina.'],
['intermedio','¿Por qué el dolor llega en dos tiempos?',['Porque el cerebro procesa dos veces la misma señal','Porque las fibras Aδ conducen mucho más rápido que las C','Porque hay dos vías distintas en la médula con el mismo retraso'],1,'Primero agudo, luego sordo.'],
['intermedio','¿Dónde está la mayoría de las neuronas del cerebro humano?',['En la corteza cerebral, que es la parte más extensa','Repartidas por igual entre corteza y tronco del encéfalo','En el cerebelo, que tiene unos 69 000 millones'],2,'Y ocupa solo el 10 % del volumen.'],
['carrera','¿Por qué la mielina permite axones finos y rápidos?',['Sube la resistencia de la membrana y baja su capacidad','Aumenta varias veces el diámetro efectivo del axón y su carga','Reduce la concentración de sodio dentro del axón'],0,'Sin ella harían falta axones de un milímetro.'],
['carrera','¿Por qué no se regenera la médula espinal?',['Porque sus axones carecen por completo de la maquinaria de crecimiento','Porque los oligodendrocitos y la cicatriz glial lo impiden','Porque no tiene células gliales de ningún tipo'],1,'En el periférico sí se regenera.'],
['carrera','¿En qué se va la mayor parte de la energía del cerebro?',['En fabricar neurotransmisores nuevos cada día','En mantener la temperatura del tejido nervioso','En bombear iones para restaurar los gradientes'],2,'Un 20 % del metabolismo basal.']],
resumen:['La neurona recibe por las dendritas y transmite por el axón.','La glía sostiene, aísla, defiende y regula el entorno.','La mielina multiplica la velocidad sin engordar el axón.','El cerebro es caro: la mayor parte del gasto es bombear iones.'],
fuentes:[BIO('35.1','Neurons and Glial Cells','35-1-neurons-and-glial-cells'),ANA('12.2','Nervous Tissue','12-2-nervous-tissue')]
})

ampliar('B12.02',{
minutos:50,
pregunta:'¿Por qué hay setenta milivoltios entre el interior y el exterior de una neurona?',
clave:r`Porque la membrana deja pasar el potasio mucho mejor que el sodio, y hay más potasio dentro que fuera. El potasio tiende a salir, se lleva carga positiva y deja el interior negativo, hasta que el campo eléctrico que se crea frena su salida. El equilibrio entre difusión y campo eléctrico fija el voltaje, y una bomba que gasta ATP mantiene los gradientes.`,
objetivos:['Explicar el origen del potencial de reposo.','Aplicar la ecuación de Nernst y la de Goldman.','Describir el papel de la bomba de sodio y potasio.','Calcular potenciales de equilibrio y costes energéticos.'],
requiere:['B12.01','B03.02'],
abre:['B12.03'],
matematicas:[
{t:'La ecuación de Nernst',p:[
r`El voltaje que equilibra un gradiente de concentración es $E=\frac{RT}{zF}\ln\frac{C_{fuera}}{C_{dentro}}$, que a $37\ud{°C}$ y para un ion de carga $+1$ se reduce a $61\log_{10}$ del cociente, en milivoltios.`]},
{nivel:'intermedio',t:'Mezclar varios iones',p:[
r`Si varios iones pasan, el potencial es la media ponderada por las permeabilidades, y eso es la ecuación de Goldman.`]}],
niveles:{
base:[
{t:'Dentro y fuera',p:[
{tabla:{cab:['Ion','Dentro','Fuera','Potencial de equilibrio'],filas:[['Potasio','140 mM','5 mM','−88 mV'],['Sodio','15 mM','145 mM','+60 mV'],['Cloro','10 mM','110 mM','−63 mV'],['Calcio','0,0001 mM','2 mM','+130 mV']]}},
'El potencial de reposo, de unos −70 mV, está cerca del de equilibrio del potasio y lejos del de sodio. Eso dice inmediatamente quién manda en reposo: el potasio.',
'El signo significa que el interior es negativo respecto al exterior. Los 70 mV repartidos en una membrana de 5 nm dan un campo eléctrico de 14 millones de voltios por metro, comparable al de una tormenta.']},
{t:'La bomba',p:[
{pasos:[
['Qué hace','Saca tres sodios y mete dos potasios por cada ATP.'],
['Por qué hace falta','Cada impulso deja entrar algo de sodio y salir algo de potasio.'],
['Cuánto cuesta','Del orden del 20 % del metabolismo basal del cuerpo, y más en el cerebro.'],
['Efecto directo','Como saca más carga positiva de la que mete, aporta unos pocos milivoltios negativos.']]},
'La bomba no crea el potencial: lo mantiene indirectamente, sosteniendo los gradientes. Si se bloquea con ouabaína, el potencial no desaparece de golpe, sino que se degrada en minutos conforme los gradientes se igualan.']}],
intermedio:[
{t:'Nernst en la práctica',p:[
{f:r`E=\frac{61}{z}\log_{10}\frac{C_{fuera}}{C_{dentro}}\ \ud{mV}`},
'Para el potasio, con 5 fuera y 140 dentro, sale −88 mV. Para el sodio, con 145 y 15, sale +60 mV. Cada ion tiene su propio voltaje de equilibrio y tira de la membrana hacia él con una fuerza proporcional a su permeabilidad.',
{figura:grafica({x:[1,20],y:[-110,-40],ejeX:'potasio extracelular (mM)',ejeY:'potencial de equilibrio del potasio (mV)',titulo:'El potasio de fuera manda en el reposo',series:[{f:k=>61*Math.log10(k/140)}],marcas:[{x:5,y:-88,texto:'normal'}]}),pie:'Por eso una subida del potasio en sangre despolariza las células y puede parar el corazón: es una urgencia médica real.'}]},
{t:'Goldman: la mezcla',p:[
{f:r`V_m=61\log_{10}\frac{P_K[K]_f+P_{Na}[Na]_f+P_{Cl}[Cl]_d}{P_K[K]_d+P_{Na}[Na]_d+P_{Cl}[Cl]_f}`},
'Fíjate en que el cloro aparece invertido, porque su carga es negativa. Con permeabilidades relativas de 1 para el potasio, 0,04 para el sodio y 0,45 para el cloro sale un valor cercano a −70 mV.',
'La clave está en las permeabilidades: cambiarlas cambia el voltaje. Todo lo que hace una neurona al señalizar es abrir y cerrar canales, es decir, cambiar permeabilidades.']}],
carrera:[
{t:'Cuánta carga hace falta',p:[
r`La membrana es un condensador de unos $1\ud{μF/cm^2}$. Cargarla a $70\ud{mV}$ exige $Q=CV=7\times10^{-8}\ud{C/cm^2}$, que equivale a unos $7\times10^{-13}\ud{mol}$ de iones por centímetro cuadrado.`,
{f:r`Q=CV`},
r`Eso es una cantidad ridícula comparada con los iones disponibles: menos de una millonésima del potasio interno. Por eso las concentraciones apenas cambian durante un impulso, y sin embargo el voltaje cambia por completo. La electricidad de la célula ocurre en una capa finísima junto a la membrana.`]},
{t:'El coste de estar listo',p:[
r`Una neurona en reposo ya gasta, porque hay fugas continuas de sodio hacia dentro y de potasio hacia fuera, y la bomba tiene que compensarlas. Se estima que en la corteza humana la mitad del gasto es mantener el reposo y restaurar los potenciales tras cada disparo.`,
{f:r`P=\frac{n_{ATP}\cdot30\ud{kJ/mol}}{t}`},
r`Ese coste pone un límite a la tasa de disparo media: las estimaciones dan entre $0,1$ y $5$ impulsos por segundo de media en la corteza, muy por debajo de lo que las neuronas pueden hacer en ráfagas. El cerebro está diseñado para ser silencioso la mayor parte del tiempo.`]},
{t:'Cuando cambian las concentraciones',p:[
{tabla:{cab:['Situación','Qué pasa'],filas:[['Potasio alto en sangre','La membrana se despolariza: debilidad y arritmias graves'],['Potasio bajo','Se hiperpolariza: debilidad, calambres'],['Calcio bajo','La membrana se vuelve más excitable: tetania'],['Sodio bajo','Sobre todo problemas osmóticos en el cerebro']]}},
r`La hiperpotasemia es una de las urgencias médicas con tratamiento más directo, y se entiende por completo con Nernst. La inyección letal usa cloruro de potasio precisamente por este mecanismo.`,
r`Es un buen ejemplo de por qué la fisiología celular importa en clínica: una sola ecuación de dos términos predice el efecto de un análisis de sangre sobre el corazón.`]}]},
formulas:[
{n:'Nernst',f:r`E=\frac{61}{z}\log_{10}\frac{C_f}{C_d}`,d:'En mV, a 37 °C.'},
{n:'Goldman',f:r`V_m=61\log_{10}\frac{\sum P_i C_{i,f}}{\sum P_i C_{i,d}}`,d:'Media ponderada por permeabilidades.'},
{n:'Carga de la membrana',f:r`Q=CV`,d:r`Con $C\approx1\ud{μF/cm^2}$.`},
{n:'Fuerza impulsora',f:r`F=V_m-E_{ion}`,d:'Cuánto empuja al ion en cada momento.'}],
ejemplo:{t:'Potasio alto',p:[
r`Una persona pasa de $5$ a $8\ud{mM}$ de potasio en sangre, con $140\ud{mM}$ dentro. ¿Cómo cambia el potencial de equilibrio del potasio?`,
{pasos:[
['Normal',r`$61\log_{10}\frac{5}{140}=-88\ud{mV}$.`],
['Con 8',r`$61\log_{10}\frac{8}{140}=-75,8\ud{mV}$.`],
['Cambio',r`$+12,2\ud{mV}$: la membrana se despolariza.`],
['Consecuencia','Los canales de sodio se inactivan parcialmente y el corazón conduce peor: de ahí las arritmias.']]}],
fin:['Con 10 mM el equilibrio sube a −69,9 mV, ya por encima del reposo típico, y el riesgo de parada es alto. La relación es logarítmica, así que los primeros milimoles son los que más pesan.'],
comprueba:[['61*ln(5/140)/ln(10)',-88.3,''],['61*ln(8/140)/ln(10)',-75.8,''],['61*ln(8/140)/ln(10)-61*ln(5/140)/ln(10)',12.4,'']]},
ejercicios:[
{nivel:'base',p:'Con 145 mM de sodio fuera y 15 dentro, ¿cuántos mV vale su potencial de equilibrio?',calc:'61*ln(145/15)/ln(10)',r:60.1,u:'',pista:'Aplica Nernst con z = 1.',sol:r`$+60,1\ud{mV}$: el sodio tira de la membrana hacia valores positivos.`},
{nivel:'base',p:'¿Cuántos voltios por metro son 70 mV repartidos en 5 nm?',calc:'70[mV]/(5e-9[m])',r:14,u:'MV/m',pista:'Divide el voltaje entre el grosor.',sol:r`$14\ud{MV/m}$, es decir $1,4\times10^7\ud{V/m}$: el campo de una tormenta.`},
{nivel:'intermedio',p:'Con 110 mM de cloro fuera y 10 dentro, ¿cuántos mV vale su equilibrio? Recuerda que su carga es −1.',calc:'61*ln(110/10)/ln(10)/(-1)',r:-63.5,u:'',pista:'Divide entre z, que vale −1.',sol:r`$-63,5\ud{mV}$, cerca del reposo: el cloro estabiliza.`},
{nivel:'intermedio',p:'Si la membrana está a −70 mV y el equilibrio del sodio es +60, ¿cuántos mV de fuerza impulsora tiene el sodio?',calc:'-70-60',r:-130,u:'',pista:r`$V_m-E_{ion}$.`,sol:r`$-130\ud{mV}$: una fuerza enorme empujando sodio hacia dentro.`},
{nivel:'carrera',p:'¿Cuántos coulombs por cm² hacen falta para cargar la membrana a 70 mV con 1 μF/cm²?',calc:'1e-6[F]*70[mV]',r:70,u:'nC',pista:r`$Q=CV$.`,sol:r`$70\ud{nC}$ por centímetro cuadrado, es decir $7\times10^{-8}\ud{C}$: poquísimos iones.`},
{nivel:'carrera',p:'Con el potasio a 2,5 mM y 140 dentro, ¿cuántos mV vale su equilibrio?',calc:'61*ln(2.5/140)/ln(10)',r:-106.7,u:'',pista:'Aplica Nernst.',sol:r`$-106,7\ud{mV}$: la membrana se hiperpolariza y cuesta más dispararla.`}],
errores:[
['Creer que la bomba genera el potencial de reposo','Lo mantiene sosteniendo los gradientes; el voltaje lo fija la permeabilidad.'],
['Pensar que un impulso cambia las concentraciones','Mueve una millonésima de los iones disponibles.'],
['Olvidar el signo del cloro en Nernst','Su carga es negativa y el cociente se invierte.']],
test:[
['base','¿Qué ion manda en el potencial de reposo?',['El potasio, porque la membrana lo deja pasar mejor','El sodio, porque es el ion más abundante en el exterior celular','El calcio, por su gradiente enorme'],0,'El reposo está cerca de su equilibrio.'],
['base','¿Qué hace la bomba de sodio y potasio?',['Mete tres sodios y saca dos potasios con cada ATP','Saca tres sodios y mete dos potasios con cada ATP','Intercambia sodio por calcio sin gastar energía'],1,'Sostiene los gradientes.'],
['base','¿Qué significa un potencial de −70 mV?',['Que no hay carga neta a ningún lado de la membrana','Que el exterior es negativo respecto al interior','Que el interior es negativo respecto al exterior'],2,'El campo resultante es enorme.'],
['intermedio','¿Qué calcula la ecuación de Nernst?',['El voltaje que equilibra el gradiente de un solo ion','El potencial de reposo real con todos los iones','La corriente total que atraviesa la membrana en cada segundo'],0,'Para varios iones se usa Goldman.'],
['intermedio','¿Qué le pasa a la membrana si sube el potasio en sangre?',['Se hiperpolariza y se vuelve inexcitable de inmediato','Se despolariza, y puede provocar arritmias graves','No cambia, porque la bomba lo compensa al instante'],1,'Es una urgencia médica.'],
['intermedio','¿Qué cambia una neurona para señalizar?',['Las concentraciones de iones a uno y otro lado de la membrana','El grosor de la membrana en cada zona','Las permeabilidades, abriendo y cerrando canales'],2,'El voltaje sigue a la permeabilidad.'],
['carrera','¿Cuántos iones hacen falta para cargar la membrana?',['Menos de una millonésima de los disponibles','Alrededor de la mitad de todo el potasio interno de la célula','Todo el sodio que hay fuera de la célula'],0,'Por eso las concentraciones no cambian.'],
['carrera','¿Qué fracción del gasto cortical se va en el potencial y los disparos?',['Menos de la décima parte del total','Alrededor de la mitad','Prácticamente todo el gasto del cerebro'],1,'De ahí el coste de disparar.'],
['carrera','¿Por qué la corteza dispara poco de media?',['Porque sus neuronas son mucho más lentas que las de otros animales','Porque la mielina impide frecuencias altas','Porque cada disparo cuesta energía y el presupuesto es limitado'],2,'Codificación dispersa.']],
resumen:['El reposo nace de la permeabilidad alta al potasio y su gradiente.','Nernst da el equilibrio de un ion y Goldman la mezcla.','La bomba mantiene los gradientes y cuesta mucha energía.','Mover poquísimos iones basta para cambiar el voltaje por completo.'],
fuentes:[ANA('12.4','The Action Potential','12-4-the-action-potential'),BIO('35.2','How Neurons Communicate','35-2-how-neurons-communicate')]
})

ampliar('B12.03',{
minutos:55,
pregunta:'¿Por qué un impulso nervioso no se apaga al recorrer un metro?',
clave:r`Porque no se propaga, se regenera. Cada tramo de membrana que se despolariza abre sus canales de sodio, dispara un impulso nuevo idéntico y despolariza al vecino. Es más parecido a una mecha encendida que a una señal que viaja por un cable: la amplitud no depende de la distancia, ni de la fuerza del estímulo. O se dispara entero, o no se dispara.`,
objetivos:['Describir las fases del potencial de acción y sus canales.','Explicar el umbral, el todo o nada y los periodos refractarios.','Relacionar propagación, mielina y velocidad.','Calcular frecuencias máximas, velocidades y corrientes.'],
requiere:['B12.02'],
abre:['B12.04','B12.08'],
matematicas:[
{t:'Frecuencia máxima',p:[
r`Si el periodo refractario absoluto dura $1\ud{ms}$, no se pueden dar más de $1000$ impulsos por segundo. En la práctica el límite está bastante más abajo.`]},
{nivel:'intermedio',t:'Corriente por un canal',p:[
r`$I=g(V_m-E_{ion})$: la corriente es la conductancia por la fuerza impulsora, que es la distancia al potencial de equilibrio de ese ion.`]}],
niveles:{
base:[
{t:'Las fases',p:[
{pasos:[
['Reposo','La membrana está a −70 mV y los canales dependientes de voltaje, cerrados.'],
['Umbral','Una despolarización llega a unos −55 mV y abre canales de sodio.'],
['Ascenso','Entra sodio, se despolariza más, se abren más canales: realimentación positiva hasta +30 mV.'],
['Descenso','Los canales de sodio se inactivan y se abren los de potasio, que sale.'],
['Hiperpolarización','Los de potasio tardan en cerrarse y la membrana baja de −70 un instante.'],
['Vuelta','Los canales se recuperan y la membrana queda lista.']]},
{figura:grafica({x:[0,6],y:[-90,45],ejeX:'tiempo (ms)',ejeY:'potencial de membrana (mV)',titulo:'Un potencial de acción',series:[{f:t=>t<1?-70:t<1.6?-70+170*(t-1)/0.6:t<2.8?30-110*(t-1.6)/1.2:t<4?-80+10*(t-2.8)/1.2:-70},{f:()=>-55,nombre:'umbral',raya:true}]}),pie:'Todo el episodio dura del orden de dos milisegundos. La forma es siempre la misma: por eso la información está en cuándo y cuántos, no en el tamaño.'}]},
{t:'Todo o nada',p:[
'Un estímulo por debajo del umbral no produce nada; uno por encima produce un potencial de acción completo. Uno diez veces mayor produce exactamente el mismo potencial de acción. Lo que cambia con la intensidad del estímulo es la frecuencia de disparo y cuántas neuronas se activan.',
'Por eso la intensidad de una sensación no se codifica en el tamaño de la señal, sino en la frecuencia. Un pellizco suave da diez impulsos por segundo y uno fuerte, cien.',
{tabla:{cab:['Periodo','Cuánto dura','Qué significa'],filas:[['Refractario absoluto','1 a 2 ms','No hay forma de disparar otra vez'],['Refractario relativo','Unos pocos ms','Hace falta un estímulo mayor de lo normal']]}},
'El periodo refractario tiene dos consecuencias importantes: limita la frecuencia máxima y hace que el impulso viaje en un solo sentido, porque la zona que acaba de disparar no puede volver a hacerlo.']}],
intermedio:[
{t:'Los canales',p:[
{tabla:{cab:['Canal','Cuándo se abre','Qué hace'],filas:[['Sodio dependiente de voltaje','Deprisa, al llegar al umbral','Ascenso; se inactiva solo en un milisegundo'],['Potasio dependiente de voltaje','Con retraso','Descenso e hiperpolarización'],['Fuga de potasio','Siempre abierto','Mantiene el reposo'],['Calcio dependiente de voltaje','En el terminal','Dispara la liberación de neurotransmisor']]}},
'El canal de sodio tiene tres estados, no dos: cerrado pero disponible, abierto e inactivado. La inactivación es lo que termina el ascenso y lo que produce el periodo refractario, y es una pieza esencial que a menudo se pasa por alto.',
'Muchos venenos actúan justo aquí. La tetrodotoxina del pez globo bloquea el canal de sodio y paraliza; los anestésicos locales como la lidocaína hacen lo mismo de forma reversible y selectiva en las fibras del dolor, que son finas y disparan mucho.']},
{t:'Propagarse',p:[
'La corriente que entra en un punto despolariza el tramo vecino hasta el umbral, y allí se dispara otro potencial idéntico. El de atrás no se reaviva porque está en periodo refractario, así que el impulso avanza en un solo sentido.',
'En una fibra amielínica eso ocurre en cada punto, y es lento. En una mielínica solo ocurre en los nódulos, y el impulso salta: conducción saltatoria, entre diez y cien veces más rápida con el mismo diámetro.',
'Si se estimula un axón por el medio, el impulso viaja en las dos direcciones. Que normalmente vaya en una sola no es una propiedad del axón, sino de dónde se origina la señal.']}],
carrera:[
{t:'Hodgkin y Huxley',p:[
r`En 1952, Alan Hodgkin y Andrew Huxley midieron las corrientes del axón gigante del calamar con la técnica de fijación de voltaje y escribieron un modelo con cuatro ecuaciones y una conductancia para cada ion:`,
{f:r`C\frac{dV}{dt}=-\bar g_{Na}m^3h(V-E_{Na})-\bar g_Kn^4(V-E_K)-g_L(V-E_L)+I`},
r`Los exponentes no eran adornos: predijeron que el canal de sodio tiene tres compuertas de activación y una de inactivación, y que el de potasio tiene cuatro subunidades. Décadas después, la biología molecular confirmó esa estructura. Es uno de los casos más claros de un modelo matemático que adivina una estructura física.`,
r`El modelo reproduce el umbral, el todo o nada, los refractarios y la velocidad de conducción sin que ninguno se haya metido a mano: todos salen de las ecuaciones. Nobel en 1963.`]},
{t:'Variantes del disparo',p:[
{tabla:{cab:['Patrón','Dónde'],filas:[['Disparo regular','Muchas neuronas corticales'],['Ráfagas','Tálamo, hipocampo'],['Adaptación','La frecuencia cae aunque el estímulo siga'],['Marcapasos','Disparo espontáneo sin entrada, como en el nódulo sinusal']]}},
r`La adaptación es un filtro: las neuronas informan sobre todo de los cambios, no de los estados constantes. Por eso dejas de notar la ropa que llevas puesta, y por eso casi todos los sistemas sensoriales responden a derivadas más que a valores ([[B12.06]]).`]},
{t:'Enfermedades de los canales',p:[
{tabla:{cab:['Canalopatía','Qué canal','Qué produce'],filas:[['Síndrome de QT largo','Potasio cardiaco','Arritmias y muerte súbita'],['Parálisis periódica','Sodio o calcio del músculo','Crisis de debilidad'],['Algunas epilepsias','Sodio neuronal','Descargas sincronizadas'],['Fibrosis quística','Cloro','Secreciones espesas']]}},
r`Muchos fármacos habituales son moduladores de canales: los antiepilépticos clásicos bloquean canales de sodio, varios antiarrítmicos también, y los anestésicos locales son el caso más puro.`,
r`Un detalle clínico elegante: la lidocaína bloquea preferentemente canales que se están abriendo mucho, así que actúa más sobre las fibras que disparan más, que son justo las del dolor. La selectividad viene de la fisiología, no de la química.`]}]},
formulas:[
{n:'Frecuencia máxima',f:r`f_{max}=\frac{1}{t_{ref}}`,d:'Límite impuesto por el refractario absoluto.'},
{n:'Corriente iónica',f:r`I=g(V_m-E_{ion})`,d:'Conductancia por fuerza impulsora.'},
{n:'Modelo de Hodgkin y Huxley',f:r`C\frac{dV}{dt}=-\sum g_i(V-E_i)+I`,d:'Suma de corrientes más la inyectada.'},
{n:'Velocidad saltatoria',f:r`v=\frac{L_n}{t_n}`,d:'Distancia entre nódulos L dividida por el retraso en cada uno.'}],
ejemplo:{t:'Cuántos impulsos caben',p:[
r`Una neurona tiene un refractario absoluto de $1,2\ud{ms}$ y uno relativo de $3\ud{ms}$ más. ¿Cuál es su frecuencia máxima absoluta y cuál la sostenible con un estímulo normal?`,
{pasos:[
['Máxima',r`$\frac{1}{1,2\times10^{-3}}=833\ud{Hz}$.`],
['Sostenible',r`$\frac{1}{4,2\times10^{-3}}=238\ud{Hz}$.`],
['Comparación','Casi cuatro veces menos: el refractario relativo es el que manda en la práctica.'],
['Realidad','Las tasas reales en corteza rara vez pasan de 50 Hz de forma sostenida, por el coste energético.']]}],
fin:['Por eso la información no puede ir solo en la frecuencia de una neurona: el sistema usa poblaciones enteras y el momento exacto de cada impulso.'],
comprueba:[['1/(1.2e-3[s])',833,'Hz'],['1/(4.2e-3[s])',238,'Hz'],['833/238',3.5,'']]},
ejercicios:[
{nivel:'base',p:'Con un refractario absoluto de 2 ms, ¿cuántos impulsos por segundo como máximo?',calc:'1/(2e-3[s])',r:500,u:'Hz',pista:'Es el inverso del periodo.',sol:r`$500\ud{Hz}$.`},
{nivel:'base',p:'Un potencial de acción va de −70 a +30 mV. ¿Cuántos mV cambia?',calc:'30-(-70)',r:100,u:'',pista:'Resta.',sol:r`$100\ud{mV}$ en menos de un milisegundo.`},
{nivel:'intermedio',p:'Con una conductancia de 20 nS y una fuerza impulsora de 130 mV, ¿cuántos nA de corriente pasan?',calc:'20e-9[A/V]*130[mV]',r:2.6,u:'nA',pista:r`$I=g\Delta V$.`,sol:r`$2,6\ud{nA}$.`},
{nivel:'intermedio',p:'Los nódulos están cada 1,5 mm y el retraso en cada uno es de 20 μs. ¿A cuántos m/s conduce?',calc:'1.5[mm]/(20e-6[s])',r:75,u:'m/s',pista:'Distancia entre tiempo.',sol:r`$75\ud{m/s}$, propio de una fibra motora gruesa.`},
{nivel:'carrera',p:'Si una fibra amielínica conduce a 1 m/s y la misma con mielina a 70, ¿cuántas veces más rápida es?',calc:'70/1',r:70,u:'',pista:'Divide.',sol:r`$70$ veces, sin cambiar el diámetro.`},
{nivel:'carrera',p:'Una neurona dispara a 40 Hz durante 250 ms. ¿Cuántos impulsos son?',calc:'40[Hz]*250e-3[s]',r:10,u:'',pista:'Frecuencia por tiempo.',sol:r`$10$ impulsos, una respuesta típica a un estímulo breve.`}],
errores:[
['Creer que un estímulo más fuerte da un impulso mayor','El impulso es siempre igual: cambia la frecuencia.'],
['Pensar que el canal de sodio solo está abierto o cerrado','Tiene un tercer estado, inactivado, que causa el refractario.'],
['Suponer que la señal se debilita al viajar','Se regenera en cada tramo o en cada nódulo.']],
test:[
['base','¿Qué ocurre al llegar al umbral?',['Se abren canales de sodio y empieza una realimentación positiva','Se abren los canales de potasio y la membrana entera se hiperpolariza','La bomba de sodio y potasio se detiene por completo'],0,'Hasta unos +30 mV.'],
['base','¿Qué significa todo o nada?',['Que la neurona solo dispara si recibe muchas entradas a la vez','Que el impulso es siempre igual, dispare por lo que dispare','Que un estímulo más fuerte da un impulso mayor'],1,'Lo que cambia es la frecuencia.'],
['base','¿Qué hace el periodo refractario?',['Aumenta la velocidad de conducción del impulso','Permite que el impulso vuelva hacia atrás si hace falta','Limita la frecuencia y fuerza un solo sentido de avance'],2,'Dura uno o dos milisegundos.'],
['intermedio','¿Qué termina el ascenso del potencial de acción?',['La inactivación de los canales de sodio','El cierre de los canales de fuga de potasio','La entrada masiva de calcio en el axón'],0,'Es un tercer estado del canal.'],
['intermedio','¿Por qué la lidocaína actúa sobre todo en las fibras del dolor?',['Porque solo esas fibras tienen canales de sodio','Porque bloquea preferentemente canales que se abren mucho','Porque las fibras del dolor carecen siempre de cualquier mielina'],1,'La selectividad viene de la fisiología.'],
['intermedio','¿Qué pasa si se estimula un axón por el medio?',['El impulso se apaga sin llegar a ningún extremo','Solo avanza hacia los terminales, nunca hacia el soma','El impulso viaja en las dos direcciones a la vez'],2,'El sentido único depende de dónde nace.'],
['carrera','¿Qué predijeron los exponentes del modelo de Hodgkin y Huxley?',['El número de compuertas y subunidades de los canales','La velocidad de conducción del axón gigante','El coste energético que tiene cada potencial de acción disparado'],0,'Confirmado décadas después.'],
['carrera','¿Qué es la adaptación del disparo?',['Un aumento progresivo de la frecuencia a medida que pasa el tiempo','Una caída de la frecuencia aunque el estímulo se mantenga','La capacidad de disparar sin ninguna entrada'],1,'Informa de cambios, no de estados.'],
['carrera','¿Qué es una canalopatía?',['Una infección que destruye los canales iónicos','Un bloqueo permanente y total de la bomba de sodio y potasio','Una enfermedad causada por un canal iónico defectuoso'],2,'El QT largo es un ejemplo.']],
resumen:['El potencial de acción se regenera en cada tramo, sin perder amplitud.','El sodio lo sube y el potasio lo baja, con la inactivación como clave.','El refractario limita la frecuencia y fija el sentido.','El modelo de Hodgkin y Huxley explica todo eso con cuatro ecuaciones.'],
fuentes:[ANA('12.4','The Action Potential','12-4-the-action-potential'),BIO('35.2','How Neurons Communicate','35-2-how-neurons-communicate')]
})

ampliar('B12.04',{
minutos:55,
pregunta:'¿Por qué hay un hueco entre dos neuronas si la señal es eléctrica?',
clave:r`Porque el hueco permite hacer cosas que un cable no permite: amplificar, invertir el signo, sumar entradas, cambiar con el uso. En la **sinapsis química** el impulso eléctrico se convierte en una sustancia y vuelve a convertirse en señal eléctrica al otro lado. Ese rodeo cuesta medio milisegundo y compra toda la plasticidad del sistema nervioso.`,
objetivos:['Describir la transmisión sináptica paso a paso.','Distinguir sinapsis excitadoras e inhibidoras y la integración.','Enumerar los neurotransmisores principales y sus sistemas.','Calcular sumación, retardos y efectos de fármacos.'],
requiere:['B12.03'],
abre:['B12.09','B12.10'],
matematicas:[
{t:'Sumar entradas',p:[
r`Si cada entrada excitadora aporta $0,5\ud{mV}$ y hacen falta $15$ para llegar al umbral, se necesitan $30$ entradas casi a la vez.`]},
{nivel:'intermedio',t:'Desvanecerse con el tiempo',p:[
r`Un potencial sináptico decae como $e^{-t/\tau}$, con $\tau$ de unos $20\ud{ms}$. Dos entradas separadas más que eso apenas se suman.`]}],
niveles:{
base:[
{t:'De eléctrico a químico y vuelta',p:[
{pasos:[
['Llega el impulso','El potencial de acción alcanza el terminal.'],
['Entra calcio','Se abren canales de calcio dependientes de voltaje.'],
['Fusión','Las vesículas con neurotransmisor se fusionan con la membrana y vacían su contenido.'],
['Difusión','El neurotransmisor cruza la hendidura, de unos 20 nm, en microsegundos.'],
['Receptores','Se une a receptores de la neurona siguiente y abre o modula canales.'],
['Final','El transmisor se recaptura, se degrada o se difunde: la señal termina.']]},
'Todo el proceso tarda entre 0,5 y 2 ms, el retardo sináptico. Es lento comparado con la conducción axónica, y por eso los reflejos con pocas sinapsis son mucho más rápidos que los circuitos complejos.',
'Existen también sinapsis eléctricas, con canales que unen los citoplasmas. Son casi instantáneas y bidireccionales, y aparecen donde hace falta sincronía, como en algunas interneuronas o en el músculo cardiaco.']},
{t:'Sumar y restar',p:[
{tabla:{cab:['Tipo','Qué hace','Transmisor típico'],filas:[['Excitadora','Despolariza y acerca al umbral','Glutamato'],['Inhibidora','Hiperpolariza o estabiliza','GABA, glicina'],['Moduladora','Cambia la ganancia de todo un circuito','Dopamina, serotonina, acetilcolina']]}},
'Una neurona puede recibir miles de sinapsis, y ninguna por sí sola la hace disparar. El cono axónico suma todo lo que llega, y si el resultado pasa del umbral, dispara.',
{tabla:{cab:['Tipo de sumación','Cómo'],filas:[['Temporal','Entradas seguidas de la misma sinapsis, antes de que decaiga la anterior'],['Espacial','Entradas simultáneas de sinapsis distintas']]}}]}],
intermedio:[
{t:'Los grandes sistemas',p:[
{tabla:{cab:['Transmisor','De dónde','De qué se encarga','Qué pasa si falla'],filas:[['Glutamato','Por todas partes','Excitación, aprendizaje','Excitotoxicidad en el ictus'],['GABA','Interneuronas','Inhibición, control de la ganancia','Epilepsia, ansiedad'],['Dopamina','Mesencéfalo','Movimiento, motivación, recompensa','Parkinson, adicción'],['Serotonina','Núcleos del rafe','Ánimo, sueño, apetito','Depresión y ansiedad, de forma indirecta'],['Acetilcolina','Núcleos basales y unión neuromuscular','Atención, memoria, contracción','Alzheimer, miastenia'],['Noradrenalina','Locus coeruleus','Alerta, respuesta al estrés','Trastornos de la atención']]}},
'Los sistemas moduladores tienen pocas neuronas y muchísimos terminales: el locus coeruleus tiene unas 15 000 neuronas por lado y llega a casi toda la corteza. No transmiten información detallada, sino que ajustan el estado del cerebro entero.',
'Conviene desconfiar de las frases del tipo la serotonina es la hormona de la felicidad o la dopamina es el placer. La dopamina señala sobre todo el error de predicción de recompensa, es decir, lo inesperado de lo bueno, y tiene un papel central en el movimiento.']},
{t:'Dónde actúan los fármacos y las drogas',p:[
{tabla:{cab:['Sustancia','Dónde actúa'],filas:[['Antidepresivos ISRS','Bloquean la recaptura de serotonina'],['Benzodiacepinas','Potencian el receptor de GABA'],['Cocaína y anfetaminas','Aumentan la dopamina en la sinapsis'],['Opioides','Receptores de opioides, que frenan la liberación'],['Nicotina','Receptor de acetilcolina nicotínico'],['Curare','Bloquea el receptor nicotínico del músculo'],['Organofosforados','Bloquean la enzima que degrada la acetilcolina']]}},
'Casi toda la farmacología del sistema nervioso es farmacología de la sinapsis. Fíjate en que hay solo unos pocos puntos de ataque: síntesis, liberación, receptor, recaptura y degradación.']}],
carrera:[
{t:'Liberación cuantizada',p:[
r`Bernard Katz descubrió en los años cincuenta que, en reposo, la placa motora muestra pequeñas despolarizaciones espontáneas todas del mismo tamaño, de unos $0,4\ud{mV}$, y que la respuesta a un impulso es siempre un múltiplo entero de esa unidad.`,
{f:r`m=n\,p`},
r`La conclusión fue que el transmisor se libera en paquetes, y cada paquete es una vesícula con unas $5000$ moléculas. El número medio de vesículas liberadas es el producto del número de sitios por la probabilidad de liberación, y esa probabilidad es lo que muchos fármacos y formas de plasticidad cambian. Nobel en 1970.`]},
{t:'Plasticidad a corto plazo',p:[
{tabla:{cab:['Fenómeno','Qué pasa'],filas:[['Facilitación','Dos impulsos seguidos: el segundo libera más, por calcio residual'],['Depresión','Con trenes largos se agotan las vesículas listas'],['Potenciación postetánica','Tras una ráfaga, la liberación queda aumentada segundos o minutos']]}},
r`Una sinapsis no es un cable con un peso fijo: su ganancia cambia en milisegundos según la historia reciente. Eso permite que un mismo circuito filtre frecuencias altas o bajas según la sinapsis, sin cambiar nada más.`,
{f:r`V(t)=V_0e^{-t/\tau}`},
r`La constante de tiempo de la membrana, de unos $10$ a $30\ud{ms}$, fija la ventana de sumación temporal: es el tiempo durante el cual la neurona recuerda una entrada.`]},
{t:'Inhibición: el control de la ganancia',p:[
r`Solo una de cada cinco neuronas corticales es inhibidora, y sin embargo son imprescindibles. Sin inhibición el circuito entra en realimentación positiva y descarga de forma sincronizada: eso es una crisis epiléptica.`,
r`La inhibición hace más que apagar. La inhibición lateral afila los contrastes en los sistemas sensoriales; la inhibición por retroalimentación limita la ganancia; la inhibición temporal selecciona ventanas y crea ritmos. Los ritmos gamma de la corteza, de $30$ a $80\ud{Hz}$, nacen de la interacción entre neuronas excitadoras e interneuronas rápidas.`,
r`Conviene recordarlo al pensar en el cerebro: casi todo el trabajo fino no lo hace quien enciende, sino quien apaga en el momento justo.`]}]},
formulas:[
{n:'Entradas necesarias',f:r`n=\frac{\Delta V_{umbral}}{\Delta V_{sinapsis}}`,d:'Cuántas sinapsis hacen falta.'},
{n:'Decaimiento de la señal',f:r`V(t)=V_0e^{-t/\tau}`,d:r`Con $\tau$ de 10 a 30 ms.`},
{n:'Liberación cuantizada',f:r`m=n\,p`,d:'Sitios por probabilidad de liberación.'},
{n:'Retardo total',f:r`t=\frac{d}{v}+n_s t_s`,d:'Conducción más retardo de cada sinapsis.'}],
ejemplo:{t:'¿Se dispara o no?',p:[
r`Una neurona está a $-70\ud{mV}$ y su umbral es $-55$. Cada sinapsis excitadora aporta $0,6\ud{mV}$ y cada inhibidora resta $0,4$. Llegan $40$ excitadoras y $15$ inhibidoras a la vez. ¿Dispara?`,
{pasos:[
['Excitación',r`$40\cdot0,6=24\ud{mV}$.`],
['Inhibición',r`$15\cdot0,4=6\ud{mV}$.`],
['Neto',r`$24-6=18\ud{mV}$, y hacen falta $15$.`],
['Resultado','Sí dispara, con margen. Bastaría con ocho entradas inhibidoras más para impedirlo.']]}],
fin:['Ese cálculo es una caricatura, porque la suma real no es lineal y depende de dónde esté cada sinapsis en el árbol dendrítico, pero da la idea correcta: disparar es una votación, no una orden.'],
comprueba:[['40*0.6',24,''],['15*0.4',6,''],['40*0.6-15*0.4',18,'']]},
ejercicios:[
{nivel:'base',p:'Si cada sinapsis aporta 0,5 mV y hay que subir 15, ¿cuántas hacen falta?',calc:'15/0.5',r:30,u:'',pista:'Divide.',sol:r`$30$ sinapsis casi a la vez.`},
{nivel:'base',p:'Una vesícula lleva 5000 moléculas y se liberan 60. ¿Cuántas moléculas salen?',calc:'5000*60',r:300000,u:'',pista:'Multiplica.',sol:r`$300\,000$ moléculas en menos de un milisegundo.`},
{nivel:'intermedio',p:'Con τ de 20 ms, ¿qué porcentaje de un potencial sináptico queda a los 30 ms?',calc:'exp(-30/20)',r:22.3,u:'%',pista:r`$e^{-t/\tau}$.`,sol:r`$22,3\ud{\%}$: la ventana de sumación es estrecha.`},
{nivel:'intermedio',p:'Un reflejo recorre 1,6 m a 60 m/s y pasa por 2 sinapsis de 1 ms. ¿Cuántos ms tarda en total?',calc:'1.6[m]/(60[m/s])+2*1[ms]',r:28.7,u:'ms',pista:'Suma conducción y retardos.',sol:r`$28,7\ud{ms}$: las sinapsis pesan poco aquí, pero en un circuito de veinte pasos serían la mitad del tiempo.`},
{nivel:'carrera',p:'Con 200 sitios de liberación y una probabilidad de 0,3, ¿cuántas vesículas se liberan de media?',calc:'200*0.3',r:60,u:'',pista:r`$m=np$.`,sol:r`$60$ vesículas.`},
{nivel:'carrera',p:'Si una de cada cinco neuronas corticales es inhibidora y hay 16 000 millones, ¿cuántos miles de millones son inhibidoras?',calc:'16/5',r:3.2,u:'',pista:'Divide.',sol:r`$3,2$ mil millones, y sin ellas el circuito convulsionaría.`}],
errores:[
['Creer que una sinapsis basta para disparar una neurona','Hacen falta decenas a la vez, salvo en casos especiales como la placa motora.'],
['Pensar que la dopamina es simplemente el placer','Señala el error de predicción de recompensa y controla el movimiento.'],
['Ver la inhibición como un simple apagado','Afila contrastes, fija ventanas temporales y genera ritmos.']],
test:[
['base','¿Qué dispara la liberación del neurotransmisor?',['La entrada de calcio en el terminal','La salida de potasio del terminal','La llegada de glutamato desde la otra neurona'],0,'Por canales dependientes de voltaje.'],
['base','¿Cuánto dura el retardo sináptico?',['Del orden de un microsegundo','Entre medio y dos milisegundos','Alrededor de cien milisegundos'],1,'Por eso importa el número de sinapsis.'],
['base','¿Qué hace una sinapsis inhibidora?',['Impide que la neurona fabrique neurotransmisores','Destruye el impulso que llega por el axón','Hiperpolariza o estabiliza, alejando del umbral'],2,'Suele usar GABA o glicina.'],
['intermedio','¿Qué es la sumación temporal?',['Entradas seguidas que se suman antes de que decaiga la anterior','Entradas simultáneas de sinapsis distintas','La suma de toda la excitación y la inhibición en el cono axónico'],0,'La ventana la fija τ.'],
['intermedio','¿Qué caracteriza a los sistemas moduladores?',['Que transmiten información sensorial con muchísimo detalle','Que tienen pocas neuronas y terminales por todo el cerebro','Que solo actúan durante el sueño profundo'],1,'Ajustan el estado global.'],
['intermedio','¿Dónde actúan las benzodiacepinas?',['Bloquean la recaptura de serotonina en la sinapsis','Aumentan la dopamina disponible en el espacio sináptico','Potencian el receptor de GABA'],2,'Por eso sedan y reducen la ansiedad.'],
['carrera','¿Qué demostró Katz con las despolarizaciones espontáneas?',['Que el transmisor se libera en paquetes del mismo tamaño','Que la sinapsis puede funcionar sin nada de calcio en el medio','Que el receptor tiene cuatro subunidades'],0,'Cada paquete es una vesícula.'],
['carrera','¿Qué es la facilitación sináptica?',['Una pérdida de vesículas disponibles tras un tren largo de impulsos repetidos','Un aumento de la liberación en el segundo impulso, por calcio residual','Un cambio permanente en el número de receptores'],1,'Es plasticidad de milisegundos.'],
['carrera','¿Qué pasa sin inhibición suficiente en la corteza?',['El cerebro entero se vuelve mucho más eficiente en lo energético','Las neuronas dejan de responder a los estímulos','El circuito descarga de forma sincronizada: una crisis'],2,'La inhibición controla la ganancia.']],
resumen:['La sinapsis química convierte señal eléctrica en química y vuelta.','La neurona suma miles de entradas y dispara si pasa el umbral.','Unos pocos sistemas moduladores ajustan el estado de todo el cerebro.','La liberación es cuantizada y su probabilidad cambia con el uso.'],
fuentes:[ANA('12.5','Communication Between Neurons','12-5-communication-between-neurons'),BIO('35.2','How Neurons Communicate','35-2-how-neurons-communicate')]
})

ampliar('B12.05',{
minutos:55,
pregunta:'¿Dónde está cada cosa en un cerebro?',
clave:r`Repartida, pero no al azar. Hay regiones con funciones bastante definidas y conexiones muy regulares entre ellas, y a la vez casi ninguna función depende de una sola zona. La anatomía del sistema nervioso se entiende mejor como una jerarquía de bucles: médula, tronco, diencéfalo, ganglios basales, cerebelo y corteza, cada nivel capaz de hacer cosas por su cuenta y todos conectados.`,
objetivos:['Describir la organización central y periférica.','Situar las grandes regiones y sus funciones.','Explicar el sistema autónomo y sus dos ramas.','Calcular superficies, tiempos de circuito y proporciones.'],
requiere:['B12.01','B11.01'],
abre:['B12.06','B12.08'],
matematicas:[
{t:'Plegar para caber',p:[
r`La corteza humana tiene unos $2200\ud{cm^2}$ de superficie en un cráneo cuya superficie interior es de unos $700$. El plegamiento multiplica por tres.`]},
{nivel:'intermedio',t:'Sumar retardos',p:[
r`Un circuito de $n$ sinapsis añade $n$ veces el retardo sináptico al tiempo de conducción.`]}],
niveles:{
base:[
{t:'El mapa grande',p:[
{tabla:{cab:['Parte','Qué hace'],filas:[['Médula espinal','Conduce, y ejecuta reflejos por su cuenta'],['Bulbo y protuberancia','Respiración, ritmo cardiaco, vigilia'],['Mesencéfalo','Reflejos visuales y auditivos, dopamina'],['Cerebelo','Coordinación, ajuste fino, aprendizaje motor'],['Tálamo','Estación de paso de casi toda la información hacia la corteza'],['Hipotálamo','Homeostasis, hormonas, hambre, sed, temperatura'],['Ganglios basales','Selección e inicio del movimiento, hábitos'],['Sistema límbico','Emoción y memoria: amígdala, hipocampo'],['Corteza','Percepción, movimiento voluntario, lenguaje, planificación']]}},
'Una regla útil: cuanto más abajo, más automático y más antiguo; cuanto más arriba, más flexible y más reciente. Pero abajo no significa simple: el tronco del encéfalo mantiene vivo a un cuerpo entero.']},
{t:'Los lóbulos',p:[
{figura:esquema({alto:220,titulo:'Lóbulos de la corteza, vistos desde la izquierda',piezas:[
['trazo','M60 150c0 -80 90 -120 180 -120c110 0 200 50 200 120c0 25 -20 40 -60 40H110c-30 0 -50 -15 -50 -40z',{relleno:'#eef2fa'}],
['linea',200,32,175,190],['linea',175,190,178,190],['linea',300,36,330,190],
['texto',130,100,'frontal'],['texto',250,80,'parietal'],['texto',390,95,'occipital'],['texto',250,172,'temporal'],
['linea',120,160,330,150],
['texto',250,210,'la cisura central separa el frontal del parietal']]}),pie:'Delante de la cisura central está la corteza motora; justo detrás, la somatosensorial. El lóbulo occipital es visual y el temporal, auditivo y de memoria.'},
'Los dos hemisferios están unidos por el cuerpo calloso, con unos 200 millones de fibras. Cada uno controla y recibe del lado contrario del cuerpo, con algunas excepciones.']}],
intermedio:[
{t:'El sistema autónomo',p:[
{tabla:{cab:['','Simpático','Parasimpático'],filas:[['Para qué','Luchar o huir','Descansar y digerir'],['Origen','Médula torácica y lumbar','Tronco del encéfalo y médula sacra'],['Corazón','Acelera','Frena'],['Bronquios','Dilata','Contrae'],['Digestión','Frena','Activa'],['Pupila','Dilata','Contrae'],['Transmisor final','Noradrenalina, salvo en las glándulas sudoríparas','Acetilcolina']]}},
'No son un interruptor de encendido y apagado, sino dos mandos que actúan a la vez con pesos distintos. En reposo domina el parasimpático, sobre todo por el nervio vago, y el corazón late a 70 en vez de a sus 100 intrínsecos.',
'La variabilidad de la frecuencia cardiaca, que miden muchos relojes, refleja en buena parte ese tira y afloja, y es un indicador razonable del tono vagal, aunque se interpreta a menudo con más confianza de la que merece.']},
{t:'Proteger y alimentar al cerebro',p:[
{tabla:{cab:['Protección','Qué hace'],filas:[['Cráneo','Barrera mecánica'],['Meninges','Tres capas, con el líquido entre dos de ellas'],['Líquido cefalorraquídeo','Unos 150 mL, que se renuevan tres o cuatro veces al día'],['Barrera hematoencefálica','Impide el paso de casi todo lo que viaja en sangre']]}},
'El cerebro flota en líquido, y eso reduce su peso efectivo de 1400 a unos 50 gramos. Sin esa flotación se aplastaría bajo su propio peso.',
'La barrera hematoencefálica es el gran problema de la farmacología del sistema nervioso: deja pasar moléculas pequeñas y liposolubles y bloquea casi todo lo demás, lo que incluye a la mayoría de los fármacos biológicos modernos.']}],
carrera:[
{t:'Mapas ordenados',p:[
r`La corteza sensorial y la motora están organizadas en mapas: regiones vecinas del cuerpo se representan en zonas vecinas del córtex. El mapa no es proporcional al tamaño, sino a la densidad de receptores o al control fino, y de ahí el homúnculo deformado con manos y labios enormes.`,
r`Lo mismo ocurre en la corteza visual, con un mapa de la retina, y en la auditiva, con un mapa de frecuencias. Ese principio, la organización topográfica, se repite tantas veces que parece una solución general del sistema nervioso.`,
{f:r`A_{corteza}\propto\rho_{receptores}`},
r`Los mapas no son fijos: si se amputa un dedo, la zona que lo representaba empieza a responder a los dedos vecinos en semanas. Esa plasticidad explica en parte el miembro fantasma.`]},
{t:'Jerarquía de bucles',p:[
{tabla:{cab:['Bucle','Qué aporta'],filas:[['Médula','Reflejos y generadores de patrones: un gato descerebrado puede caminar en cinta'],['Tronco','Postura, equilibrio, funciones vitales'],['Ganglios basales','Selección de qué acción iniciar y cuál suprimir'],['Cerebelo','Predicción y corrección del error motor'],['Corteza','Planificación, flexibilidad, contexto']]}},
r`Cada nivel puede funcionar sin los de arriba, de forma más rígida. Por eso las lesiones no producen la pérdida de una función, sino la aparición de la conducta del nivel inferior liberado de control, que es una idea de John Hughlings Jackson del siglo XIX y sigue siendo útil.`]},
{t:'Cuidado con la frenología moderna',p:[
r`Es tentador asignar una función a cada región, y los mapas de colores de la resonancia funcional invitan a ello. Pero casi ninguna función cognitiva vive en un solo sitio: el lenguaje, la memoria o la atención dependen de redes distribuidas, y una misma región participa en muchas tareas.`,
r`La localización fuerte funciona bien en las cortezas primarias, sensoriales y motora, y se vuelve cada vez más débil conforme se asciende hacia las cortezas de asociación.`,
r`También conviene desconfiar de las historias sobre hemisferio izquierdo racional y derecho creativo. Hay asimetrías reales y bien documentadas, sobre todo en lenguaje, pero no se parecen a esa caricatura.`]}]},
formulas:[
{n:'Plegamiento cortical',f:r`f=\frac{A_{corteza}}{A_{craneo}}`,d:'En torno a tres en el humano.'},
{n:'Peso efectivo flotando',f:r`P'=P-\rho V g`,d:'El empuje del líquido descarga el cerebro.'},
{n:'Tiempo de un circuito',f:r`t=\frac dv+n_s t_s`,d:'Conducción más sinapsis.'},
{n:'Superficie de mapa',f:r`A\propto\rho_{receptores}`,d:'El mapa pondera densidad, no tamaño.'}],
ejemplo:{t:'Por qué flota el cerebro',p:[
r`El encéfalo tiene una masa de $1400\ud{g}$ y una densidad de $1,04\ud{g/cm^3}$, y flota en líquido de densidad $1,007$. ¿Cuánto pesa dentro del cráneo?`,
{pasos:[
['Volumen',r`$\frac{1400}{1,04}=1346\ud{cm^3}$.`],
['Empuje',r`$1346\cdot1,007=1355\ud{g}$ de líquido desplazado.`],
['Peso efectivo',r`$1400-1355=45\ud{g}$.`],
['Lectura','Flota casi por completo. Por eso un golpe brusco lo mueve dentro del cráneo, y de ahí las contusiones por contragolpe.']]}],
fin:['La misma física explica por qué una conmoción cerebral puede ocurrir sin fractura: el daño viene del movimiento relativo del cerebro dentro de su baño, no del hueso.'],
comprueba:[['1400/1.04',1346,''],['1400/1.04*1.007',1355,''],['1400-1400/1.04*1.007',44.4,'']]},
ejercicios:[
{nivel:'base',p:'Si la corteza tiene 2200 cm² y el cráneo 700 de superficie interior, ¿cuántas veces se multiplica al plegarse?',calc:'2200/700',r:3.14,u:'',pista:'Divide.',sol:r`$3,14$ veces.`},
{nivel:'base',p:'Si hay 150 mL de líquido cefalorraquídeo y se renuevan 3,5 veces al día, ¿cuántos mL se producen al día?',calc:'150*3.5',r:525,u:'',pista:'Multiplica.',sol:r`$525\ud{mL}$ diarios.`},
{nivel:'intermedio',p:'Un reflejo medular recorre 1,4 m a 70 m/s y pasa por 1 sinapsis de 0,8 ms. ¿Cuántos ms tarda?',calc:'1.4[m]/(70[m/s])+0.8[ms]',r:20.8,u:'ms',pista:'Suma conducción y sinapsis.',sol:r`$20,8\ud{ms}$: por eso el reflejo rotuliano es tan rápido.`},
{nivel:'intermedio',p:'El corazón late a 70 por el vago y su ritmo intrínseco es 100. ¿Qué porcentaje lo frena el parasimpático?',calc:'1-70/100',r:30,u:'%',pista:'Compara los dos ritmos.',sol:r`Un $30\ud{\%}$: en reposo domina el vago.`},
{nivel:'carrera',p:'El cuerpo calloso tiene 200 millones de fibras y el nervio óptico 1,2 millones. ¿Cuántas veces más tiene?',calc:'200/1.2',r:167,u:'',pista:'Divide.',sol:r`$167$ veces más: los hemisferios se hablan mucho más de lo que miran.`},
{nivel:'carrera',p:'Un circuito cortical de 8 sinapsis a 1 ms cada una, con 0,3 m de axones a 5 m/s. ¿Cuántos ms tarda?',calc:'0.3[m]/(5[m/s])+8*1[ms]',r:68,u:'ms',pista:'Conducción más retardos.',sol:r`$68\ud{ms}$, del orden del tiempo de una decisión perceptiva sencilla.`}],
errores:[
['Creer que cada función vive en una región','Casi todas dependen de redes distribuidas.'],
['Pensar que el simpático y el parasimpático se alternan','Actúan a la vez con pesos distintos.'],
['Suponer que los mapas corticales son fijos','Se reorganizan en semanas tras perder una entrada.']],
test:[
['base','¿Qué hace el tálamo?',['Es la estación de paso de casi toda la información hacia la corteza','Coordina los movimientos finos y el equilibrio','Regula el hambre, la sed, el sueño y la temperatura del cuerpo'],0,'Casi nada llega a la corteza sin pasar por él.'],
['base','¿Qué separa la cisura central?',['El hemisferio izquierdo del derecho','El lóbulo frontal del parietal','El cerebelo del tronco del encéfalo'],1,'Motora delante, somatosensorial detrás.'],
['base','¿Qué hace el hipotálamo?',['Ejecuta los reflejos medulares más rápidos','Procesa toda la información visual que llega desde la retina','Regula la homeostasis, las hormonas, el hambre y la temperatura'],2,'Es pequeño y manda mucho.'],
['intermedio','¿Qué rama domina en reposo?',['El parasimpático, sobre todo por el nervio vago','El simpático, que es el que mantiene el tono de los vasos','Ninguno: en reposo los dos están apagados'],0,'Baja el ritmo de 100 a 70.'],
['intermedio','¿Qué deja pasar la barrera hematoencefálica?',['Casi cualquier fármaco que circule por la sangre','Sobre todo moléculas pequeñas y liposolubles','Solo lo que transportan los astrocitos activamente'],1,'Es el gran problema de la farmacología.'],
['intermedio','¿Por qué flota el cerebro en líquido?',['Para mantener constante su temperatura interna','Para alimentarlo, ya que no recibe por sí solo sangre suficiente','Porque así su peso efectivo baja de 1400 a unos 50 gramos'],2,'Si no, se aplastaría.'],
['carrera','¿A qué es proporcional el área de un mapa cortical?',['A la densidad de receptores o al control fino','Al tamaño físico que tiene esa parte del cuerpo','Al número de músculos de esa región'],0,'De ahí el homúnculo deformado.'],
['carrera','¿Qué idea de Hughlings Jackson sigue siendo útil?',['Que cada función tiene su región exclusiva en la corteza','Que una lesión libera la conducta del nivel inferior','Que el cerebelo controla toda la conducta voluntaria'],1,'Los niveles se inhiben entre sí.'],
['carrera','¿Dónde funciona mejor la localización de funciones?',['En las cortezas de asociación situadas más adelante','En el sistema límbico y los ganglios basales','En las cortezas primarias, sensoriales y motora'],2,'Se debilita al ascender.']],
resumen:['El sistema nervioso es una jerarquía de bucles, no una pirámide simple.','La corteza se pliega para caber y está organizada en mapas.','El autónomo tiene dos ramas que actúan a la vez.','El cerebro flota, está aislado por una barrera y se reorganiza con el uso.'],
fuentes:[ANA('13.2','The Central Nervous System','13-2-the-central-nervous-system'),BIO('35.3','The Central Nervous System','35-3-the-central-nervous-system'),BIO('35.4','The Peripheral Nervous System','35-4-the-peripheral-nervous-system')]
})

ampliar('B12.06',{
minutos:55,
pregunta:'¿Cómo se convierte una onda de luz o de presión en una sensación?',
clave:r`Con células que abren o cierran canales al recibir energía, y con un montón de procesamiento después. Ningún sentido transmite una copia del mundo: todos extraen diferencias, bordes y cambios, y descartan casi todo lo demás. La visión y la audición son los dos casos mejor entendidos, y los dos usan el mismo truco: descomponer la señal en partes y volver a montarla en el cerebro.`,
objetivos:['Explicar la transducción visual y auditiva.','Describir el camino de la señal hasta la corteza.','Entender los campos receptivos y el procesamiento por canales.','Calcular agudeza, frecuencias, intensidades y umbrales.'],
requiere:['B12.05','B12.04'],
abre:['B12.07','B12.09'],
matematicas:[
{t:'Decibelios',p:[
r`La intensidad del sonido se mide en escala logarítmica: $dB=10\log_{10}\frac{I}{I_0}$, con $I_0=10^{-12}\ud{W/m^2}$. Cada $10\ud{dB}$ es diez veces más intensidad.`]},
{nivel:'intermedio',t:'Agudeza visual',p:[
r`Un minuto de arco, la resolución normal, corresponde a $\tan(1/60°)$, es decir, a $0,3\ud{mm}$ a un metro de distancia.`]}],
niveles:{
base:[
{t:'El ojo',p:[
{pasos:[
['Óptica','La córnea aporta dos tercios del enfoque y el cristalino ajusta el resto.'],
['Retina','La luz atraviesa varias capas y llega a los fotorreceptores, que están al fondo.'],
['Transducción','Un fotón cambia la forma del retinal, eso activa una cascada y la célula se hiperpolariza.'],
['Procesamiento','Células bipolares, horizontales y amacrinas extraen contrastes.'],
['Salida','Las células ganglionares disparan por el nervio óptico.']]},
{tabla:{cab:['','Bastones','Conos'],filas:[['Cuántos','Unos 120 millones','Unos 6 millones'],['Sensibilidad','Altísima: un fotón basta','Menor'],['Color','No','Sí, tres tipos'],['Dónde','Periferia','Concentrados en la fóvea'],['Resolución','Baja, convergen muchos','Alta, casi uno a uno']]}},
'Por eso de noche ves mejor por el rabillo del ojo, y de día lees con el centro. Y por eso en la oscuridad no hay color: los conos no llegan a activarse.']},
{t:'El oído',p:[
{pasos:[
['Oído externo','Recoge y canaliza el sonido al tímpano.'],
['Oído medio','Tres huesecillos amplifican la presión unas veinte veces para pasar del aire al líquido.'],
['Cóclea','Una membrana vibra en un punto distinto según la frecuencia.'],
['Células ciliadas','Sus cilios se doblan, abren canales y despolarizan.'],
['Nervio auditivo','Lleva al tronco y de ahí a la corteza auditiva.']]},
'La cóclea hace un análisis de frecuencias mecánico: los agudos mueven la base y los graves el ápice. Esa tonotopía se mantiene hasta la corteza.',
'Las células ciliadas no se regeneran en mamíferos. Por eso la pérdida auditiva por ruido es permanente, y por eso los pájaros, que sí las regeneran, son un modelo muy estudiado.']}],
intermedio:[
{t:'Campos receptivos',p:[
'Una célula ganglionar de la retina no responde a la luz, sino al contraste: tiene un centro y una periferia con efectos opuestos. Una luz uniforme no la activa; un borde, sí.',
{figura:esquema({alto:180,titulo:'Campo receptivo de centro y periferia',piezas:[
['circulo',140,90,62,{relleno:'#dfe6f2'}],['circulo',140,90,26,{relleno:'#fff'}],['texto',140,95,'+'],['texto',140,35,'−'],
['texto',140,170,'centro encendido'],
['circulo',360,90,62,{relleno:'#fff'}],['circulo',360,90,26,{relleno:'#dfe6f2'}],['texto',360,95,'−'],['texto',360,35,'+'],
['texto',360,170,'centro apagado']]}),pie:'Con esta organización, el sistema visual gasta su ancho de banda en informar de los bordes, no de las zonas uniformes.'},
'Hubel y Wiesel encontraron en los años sesenta que en la corteza visual hay células que responden a barras con una orientación concreta, y otras que además exigen movimiento o una dirección. Por ese trabajo recibieron el Nobel en 1981.',
'Esa jerarquía, de puntos a bordes a formas, inspiró directamente las redes neuronales convolucionales que hoy se usan en visión por ordenador.']},
{t:'Canales paralelos',p:[
{tabla:{cab:['Vía','Qué lleva'],filas:[['Magnocelular','Movimiento y contraste grueso, rápida'],['Parvocelular','Detalle fino y color rojo-verde'],['Koniocelular','Color azul-amarillo'],['Dorsal, hacia el parietal','Dónde está y cómo actuar sobre ello'],['Ventral, hacia el temporal','Qué es el objeto']]}},
'El cerebro no manda una imagen, sino varios mapas parciales que se procesan a la vez y nunca se vuelven a unir en una sola imagen. La sensación de ver una escena completa y continua es una construcción, y los experimentos de ceguera al cambio lo demuestran con claridad.',
'El punto ciego es otro ejemplo: hay un agujero de unos cinco grados en cada ojo donde sale el nervio óptico, y no lo notas porque el sistema lo rellena con lo que hay alrededor.']}],
carrera:[
{t:'Los números del ojo',p:[
{f:r`\theta=\frac{1}{60}\ud{°}=2,9\times10^{-4}\ud{rad}`},
r`La agudeza normal de $20/20$ equivale a resolver un minuto de arco, lo que a $6\ud{m}$ son $1,75\ud{mm}$. Esa cifra coincide casi exactamente con el espaciado de los conos en la fóvea, de unos $2,5\ud{μm}$: el ojo está ajustado al límite de su propio muestreo.`,
r`El rango de intensidades que maneja la visión abarca unos diez órdenes de magnitud, de la luz de las estrellas al mediodía. Ninguna célula tiene ese rango, así que el sistema se adapta: cambia de bastones a conos, ajusta la pupila y reajusta la ganancia de la retina en segundos y minutos.`,
{f:r`dB=10\log_{10}\frac{I}{I_0}`},
r`El oído hace algo parecido: su rango útil va de $0$ a $120\ud{dB}$, doce órdenes de magnitud en intensidad. Ambos sistemas responden aproximadamente al logaritmo del estímulo, que es la ley de Weber y Fechner ([[B12.07]]).`]},
{t:'El oído como amplificador activo',p:[
r`La cóclea no es un micrófono pasivo. Las células ciliadas externas se acortan y alargan al ritmo del sonido y amplifican la vibración de la membrana hasta cien veces en los sonidos débiles, con una compresión que se apaga en los fuertes.`,
r`Una consecuencia comprobable: un oído sano emite sonidos. Esas otoemisiones acústicas se miden con un micrófono en el conducto y se usan para el cribado auditivo de los recién nacidos en toda España.`,
r`La pérdida por ruido empieza por ahí, por las células ciliadas externas, y se nota primero en los $4\ud{kHz}$ y en entender el habla con ruido de fondo, antes de que el audiograma de tonos puros se altere mucho.`]},
{t:'Ver con el cerebro',p:[
r`Solo una pequeña parte de las conexiones que llegan a la corteza visual primaria vienen del ojo: la mayoría vienen de otras áreas corticales y del propio tálamo en sentido descendente. La percepción es tanto predicción como recepción.`,
r`Eso explica las ilusiones visuales, que no son fallos sino el resultado de aplicar supuestos razonables a una imagen preparada para romperlos, y explica que el reconocimiento sea rápido y robusto pese a la mala calidad de la entrada.`,
r`También explica por qué los implantes cocleares funcionan tan bien y los visuales tan mal: sustituir una entrada con un código tonotópico sencillo es factible; sustituir un millón de fibras con un mapa espacial, mucho menos.`]}]},
formulas:[
{n:'Decibelios',f:r`dB=10\log_{10}\frac{I}{I_0}`,d:r`Con $I_0=10^{-12}\ud{W/m^2}$.`},
{n:'Agudeza',f:r`x=d\tan\theta`,d:'Tamaño mínimo resoluble a una distancia.'},
{n:'Amplificación del oído medio',f:r`G=\frac{A_t}{A_v}\cdot r`,d:'Áreas del tímpano y de la ventana oval, por la palanca: unas 20 veces en presión.'},
{n:'Convergencia retiniana',f:r`c=\frac{n_{receptores}}{n_{ganglionares}}`,d:'Alta en periferia, cercana a uno en la fóvea.'}],
ejemplo:{t:'Cuánto distingue un ojo normal',p:[
r`Una agudeza de $20/20$ resuelve un minuto de arco. ¿Qué tamaño tiene el detalle más pequeño que distingues a $6\ud{m}$? ¿Y cuántas veces más intenso es un sonido de $90\ud{dB}$ que uno de $60$?`,
{pasos:[
['Ángulo',r`$\frac{1}{60}$ de grado, es decir, $2,9\times10^{-4}\ud{rad}$.`],
['Tamaño',r`$6\cdot2,9\times10^{-4}=1,75\ud{mm}$.`],
['Sonido',r`$10^{(90-60)/10}=10^3$.`],
['Lectura','Mil veces más intensidad, y sin embargo se percibe como unas ocho veces más fuerte: la percepción comprime.']]}],
fin:['Esa compresión es lo que permite usar el mismo sistema para oír una hoja caer y soportar una conversación a gritos.'],
comprueba:[['6[m]*1/60*3.1416/180',1.75e-3,'m'],['10^((90-60)/10)',1000,''],['2^((90-60)/10)',8,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas veces más intenso es un sonido de 80 dB que uno de 50?',calc:'10^((80-50)/10)',r:1000,u:'',pista:'Cada 10 dB es un factor diez.',sol:r`$1000$ veces.`},
{nivel:'base',p:'Si hay 120 millones de bastones y 6 de conos, ¿cuántas veces más bastones hay?',calc:'120/6',r:20,u:'',pista:'Divide.',sol:r`$20$ veces más.`},
{nivel:'intermedio',p:'¿Qué tamaño en mm resuelve un ojo normal a 40 cm, con un minuto de arco?',calc:'40[cm]*1/60*3.1416/180',r:0.116,u:'mm',pista:'Pasa el ángulo a radianes.',sol:r`$0,116\ud{mm}$, el grosor de un pelo fino.`},
{nivel:'intermedio',p:'Con 120 millones de receptores y 1,2 millones de fibras, ¿cuál es la convergencia media?',calc:'120/1.2',r:100,u:'',pista:'Divide receptores entre fibras.',sol:r`$100$ receptores por fibra de media, aunque en la fóvea es casi uno a uno.`},
{nivel:'carrera',p:'Si el oído medio amplifica la presión 20 veces, ¿cuántos dB gana?',calc:'20*ln(20)/ln(10)',r:26,u:'',pista:'En presión, son 20 log.',sol:r`$26\ud{dB}$, justo lo que se pierde al pasar del aire al líquido.`},
{nivel:'carrera',p:'El punto ciego ocupa unos 5 grados. ¿Cuántos cm son a 50 cm de distancia?',calc:'50[cm]*5*3.1416/180',r:4.36,u:'cm',pista:'Pasa los grados a radianes.',sol:r`$4,36\ud{cm}$: un agujero grande que no percibes nunca.`}],
errores:[
['Creer que la retina manda una imagen al cerebro','Manda contrastes, bordes y cambios por canales paralelos.'],
['Pensar que los fotorreceptores se despolarizan con la luz','Se hiperpolarizan: en la oscuridad están activos.'],
['Suponer que la cóclea es un micrófono pasivo','Amplifica activamente y hasta emite sonido.']],
test:[
['base','¿Qué diferencia a los bastones de los conos?',['Son más sensibles, no dan color y están en la periferia','Son bastante menos sensibles y se concentran en la fóvea','Detectan color y tienen mayor resolución'],0,'De noche no hay color.'],
['base','¿Qué hace el oído medio?',['Separa las frecuencias del sonido entrante','Amplifica la presión para pasar del aire al líquido','Convierte la vibración del aire en impulsos nerviosos'],1,'Con tres huesecillos.'],
['base','¿Dónde se separan las frecuencias del sonido?',['En la corteza auditiva primaria, dentro del lóbulo temporal','En el nervio auditivo, fibra por fibra','En la cóclea, según el punto de la membrana que vibra'],2,'Agudos en la base, graves en el ápice.'],
['intermedio','¿A qué responde una célula ganglionar de la retina?',['Al contraste entre centro y periferia de su campo','A la intensidad absoluta de la luz que recibe en su centro','Solo al color de la zona que observa'],0,'Una luz uniforme no la activa.'],
['intermedio','¿Qué descubrieron Hubel y Wiesel?',['Que la retina de los primates tiene tres tipos distintos de conos','Que hay células corticales que responden a barras con una orientación','Que el punto ciego se rellena con el entorno'],1,'Inspiró las redes convolucionales.'],
['intermedio','¿Por qué es permanente la pérdida auditiva por ruido?',['Porque el tímpano se endurece con los años','Porque los huesecillos acaban soldándose con el ruido intenso','Porque las células ciliadas de los mamíferos no se regeneran'],2,'Los pájaros sí las regeneran.'],
['carrera','¿Qué relación hay entre la agudeza y los conos de la fóvea?',['La resolución coincide con el espaciado entre conos','La agudeza depende solo del tamaño de la pupila','Los conos están bastante más juntos de lo que haría falta'],0,'El ojo está ajustado a su muestreo.'],
['carrera','¿Qué son las otoemisiones acústicas?',['Ruidos que produce el oído medio al moverse','Sonidos que emite un oído sano y que se usan en el cribado neonatal','Ecos del sonido exterior que llegan al tímpano desde fuera del oído'],1,'Prueban que la cóclea es activa.'],
['carrera','¿De dónde viene la mayoría de las conexiones de la corteza visual primaria?',['Directamente del nervio óptico y de la propia retina, sin pasos','Del cerebelo y los ganglios basales','De otras áreas corticales y del tálamo, en sentido descendente'],2,'Ver es también predecir.']],
resumen:['Cada sentido transduce energía en señal eléctrica y extrae diferencias.','La retina informa de contrastes, no de niveles de luz.','La cóclea separa frecuencias y las amplifica activamente.','La percepción combina la entrada con predicciones del propio cerebro.'],
fuentes:[BIO('36.5','Vision','36-5-vision'),BIO('36.4','Hearing and Vestibular Sensation','36-4-hearing-and-vestibular-sensation'),ANA('14.1','Sensory Perception','14-1-sensory-perception')]
})

ampliar('B12.07',{
minutos:50,
pregunta:'¿Por qué duele más una quemadura pequeña que un golpe grande?',
clave:r`Porque el dolor no mide el daño: lo estima. Es una señal de alarma construida por el cerebro a partir de la información de unos receptores, del contexto, de la atención y de la expectativa, y puede amplificarse o apagarse por el camino. Los sentidos químicos, olfato y gusto, son el extremo opuesto: detectan moléculas concretas con una precisión extraordinaria y apenas procesan nada antes de llegar al cerebro.`,
objetivos:['Clasificar los receptores somatosensoriales.','Explicar la vía del dolor y su modulación.','Describir olfato y gusto y su codificación.','Aplicar la ley de Weber y Fechner a umbrales y discriminación.'],
requiere:['B12.06'],
abre:['B13.05'],
matematicas:[
{t:'La ley de Weber',p:[
r`El cambio más pequeño que se nota es proporcional al estímulo: $\frac{\Delta I}{I}=k$. Con $k=0,02$, sobre $100\ud{g}$ se notan $2$, y sobre $1000$, $20$.`]},
{nivel:'intermedio',t:'La de Fechner y la de Stevens',p:[
r`Integrando Weber sale $S=k\ln I$, la ley de Fechner. Stevens propuso después una potencia, $S=kI^a$, que ajusta mejor: con $a=3,5$ para una descarga eléctrica y $a=0,33$ para el brillo.`]}],
niveles:{
base:[
{t:'Los receptores de la piel',p:[
{tabla:{cab:['Receptor','A qué responde','Adaptación'],filas:[['Meissner','Tacto ligero y vibración lenta','Rápida'],['Merkel','Presión sostenida y textura fina','Lenta'],['Pacini','Vibración rápida','Muy rápida'],['Ruffini','Estiramiento de la piel','Lenta'],['Terminaciones libres','Dolor y temperatura','Variable']]}},
'La sensibilidad no es igual en todas partes: en la yema del dedo se distinguen dos puntos separados 2 mm, y en la espalda hacen falta 40. Esa diferencia se refleja en el tamaño del mapa cortical de cada zona.',
'La adaptación rápida explica que dejes de notar la ropa: esos receptores informan de cambios, no de estados.']},
{t:'Dolor',p:[
{tabla:{cab:['','Dolor rápido','Dolor lento'],filas:[['Fibras','Aδ mielínicas','C amielínicas'],['Velocidad','5 a 30 m/s','0,5 a 2 m/s'],['Cómo es','Agudo, punzante, bien localizado','Sordo, quemante, difuso'],['Para qué','Retirada inmediata','Proteger la zona mientras cura']]}},
'El dolor tiene receptores propios, los nociceptores, que responden a daño mecánico, calor por encima de unos 43 °C, frío extremo y sustancias liberadas por el tejido dañado.',
'La capsaicina del picante activa el mismo receptor que el calor, el TRPV1. Por eso el picante se siente como quemazón: no es una metáfora, es el mismo canal.']}],
intermedio:[
{t:'Modular el dolor',p:[
{pasos:[
['Puerta medular','Las fibras del tacto inhiben a las del dolor en la médula. Por eso frotarse alivia.'],
['Vías descendentes','Desde el tronco bajan señales que reducen la transmisión, con opioides propios.'],
['Atención y contexto','Un soldado herido en combate puede no sentir dolor hasta estar a salvo.'],
['Sensibilización','Tras una lesión, el sistema baja el umbral y amplifica: el dolor crónico puede sostenerse solo.']]},
'La teoría de la puerta, de Melzack y Wall en 1965, cambió la forma de entender el dolor y está detrás de tratamientos como la estimulación eléctrica transcutánea.',
'El efecto placebo en dolor es real y medible, y parte de él se bloquea con naloxona, lo que demuestra que pasa por los opioides propios del cerebro. Eso no convierte al placebo en tratamiento, pero sí en un fenómeno fisiológico que hay que controlar en los ensayos.']},
{t:'Oler y gustar',p:[
{tabla:{cab:['','Olfato','Gusto'],filas:[['Receptores','Unos 400 tipos distintos','Cinco tipos: dulce, salado, ácido, amargo, umami'],['Dónde','Epitelio olfativo, arriba en la nariz','Papilas de la lengua y el paladar'],['Código','Combinatorio: cada olor activa un patrón','Por líneas separadas'],['Camino','Directo al bulbo olfativo y al sistema límbico','Al tronco y de ahí al tálamo'],['Regeneración','Las neuronas se renuevan cada pocas semanas','Las células se renuevan cada diez días']]}},
'Con 400 tipos de receptor y un código combinatorio se pueden distinguir muchísimos olores: un trabajo de 2014 estimó más de un billón, con una metodología discutida, pero el orden de magnitud es enorme en cualquier caso.',
'Casi todo lo que llamamos sabor es olfato retronasal. Por eso la comida no sabe a nada con la nariz taponada, y por eso la pérdida de olfato, frecuente tras algunas infecciones víricas, se vive como pérdida de sabor.']}],
carrera:[
{t:'Cuánto hace falta para notar un cambio',p:[
{f:r`\frac{\Delta I}{I}=k,\qquad S=k\ln I,\qquad S=kI^a`},
{tabla:{cab:['Modalidad','Fracción de Weber','Exponente de Stevens'],filas:[['Brillo','0,08','0,33'],['Sonoridad','0,05','0,6'],['Peso levantado','0,02','1,45'],['Descarga eléctrica','0,01','3,5']]}},
r`Los exponentes por debajo de uno comprimen, y los mayores que uno expanden. Tiene sentido funcional: el brillo abarca diez órdenes de magnitud y hay que comprimirlo; una descarga eléctrica conviene percibirla como creciendo deprisa, porque el margen entre molesta y peligrosa es estrecho.`,
r`Estas leyes son psicofísica, es decir, relaciones medidas entre estímulo y sensación, y fueron de las primeras medidas cuantitativas en psicología, con Gustav Fechner en 1860.`]},
{t:'El dolor que no mide daño',p:[
{tabla:{cab:['Fenómeno','Qué muestra'],filas:[['Miembro fantasma','Duele un miembro que no existe'],['Dolor crónico sin lesión','El sistema se sensibiliza y se mantiene solo'],['Analgesia por estrés','Una herida grave puede no doler al principio'],['Hiperalgesia','Tras una quemadura, un roce suave duele'],['Insensibilidad congénita','Mutaciones en un canal de sodio: no hay dolor y la vida es peligrosa']]}},
r`El caso de la insensibilidad congénita al dolor, por mutaciones en el canal Nav1.7, llevó a buscar analgésicos que lo bloqueen. Funciona en teoría y ha sido muy difícil en la práctica, porque hay que bloquearlo sin tocar los otros canales de sodio.`,
r`La conclusión clínica es que tratar el dolor crónico como si fuera una señal proporcional al daño lleva a tratamientos que no funcionan, y en parte a la crisis de los opioides.`]},
{t:'Olfato: un Nobel y un gen de cada veinte',p:[
r`Linda Buck y Richard Axel descubrieron en 1991 la familia de receptores olfativos, la mayor del genoma: unos 400 funcionales en humanos y más de mil en ratón, con cientos de pseudogenes en nuestro caso. Es casi el $2\ud{\%}$ del genoma dedicado a oler. Nobel en 2004.`,
r`Cada neurona olfativa expresa un solo receptor, y todas las que expresan el mismo convergen en el mismo glomérulo del bulbo. El resultado es un mapa de olores en el bulbo, otra vez organización topográfica.`,
r`El olfato es el único sentido que no pasa primero por el tálamo, y conecta directamente con amígdala e hipocampo. Esa anatomía encaja bien con la fuerza emocional y autobiográfica de los recuerdos que evocan los olores.`]}]},
formulas:[
{n:'Ley de Weber',f:r`\frac{\Delta I}{I}=k`,d:'Umbral diferencial proporcional.'},
{n:'Ley de Fechner',f:r`S=k\ln I`,d:'Sensación logarítmica.'},
{n:'Ley de Stevens',f:r`S=kI^a`,d:'Ajusta mejor, con exponente por modalidad.'},
{n:'Umbral de dos puntos',f:r`d_{min}`,d:'2 mm en la yema, 40 en la espalda.'}],
ejemplo:{t:'Notar un cambio de peso',p:[
r`La fracción de Weber para el peso es $0,02$. Llevas una mochila de $8\ud{kg}$. ¿Cuánto hay que añadir para que lo notes? ¿Y si lleva $20\ud{kg}$?`,
{pasos:[
['Con 8 kg',r`$8\cdot0,02=0,16\ud{kg}$.`],
['Con 20 kg',r`$20\cdot0,02=0,4\ud{kg}$.`],
['Relación',r`El umbral crece en proporción: lo que se percibe es el cambio relativo.`],
['Con Stevens',r`Con $a=1,45$, duplicar el peso se percibe como $2^{1,45}=2,7$ veces más pesado: el peso es una modalidad que expande.`]]}],
fin:['Por eso cargar la mochila poco a poco funciona: cada añadido cae por debajo del umbral y no se nota, aunque el total sí acabe pesando.'],
comprueba:[['8*0.02',0.16,''],['20*0.02',0.4,''],['2^1.45',2.73,'']]},
ejercicios:[
{nivel:'base',p:'Con una fracción de Weber de 0,05, ¿cuántos gramos hay que añadir a 400 para notarlo?',calc:'400*0.05',r:20,u:'',pista:'Multiplica por la fracción.',sol:r`$20\ud{g}$.`},
{nivel:'base',p:'¿Cuántas veces mejor distingue dos puntos la yema del dedo que la espalda, con 2 y 40 mm?',calc:'40/2',r:20,u:'',pista:'Divide.',sol:r`$20$ veces mejor.`},
{nivel:'intermedio',p:'El dolor rápido va a 20 m/s y el lento a 1. Desde el pie, a 1,5 m, ¿cuántos segundos de diferencia hay?',calc:'1.5[m]/(1[m/s])-1.5[m]/(20[m/s])',r:1.43,u:'s',pista:'Resta los dos tiempos.',sol:r`$1,43\ud{s}$.`},
{nivel:'intermedio',p:'Con el exponente de Stevens 0,33, ¿cuántas veces más brillante se percibe una luz ocho veces más intensa?',calc:'8^0.33',r:1.98,u:'',pista:r`$S=kI^a$.`,sol:r`$1,98$ veces, o sea unas dos: el brillo se comprime muchísimo.`},
{nivel:'carrera',p:'Con 400 receptores olfativos y suponiendo que cada olor activa o no a cada uno, ¿cuántos patrones binarios habría como máximo, en potencias de diez?',calc:'400*ln(2)/ln(10)',r:120,u:'',pista:'Calcula el logaritmo decimal de 2 elevado a 400.',sol:r`$10^{120}$ patrones posibles: el límite real lo pone la discriminación, no la combinatoria.`},
{nivel:'carrera',p:'Con el exponente 3,5 de la descarga eléctrica, ¿cuántas veces más intensa se percibe al doblar la corriente?',calc:'2^3.5',r:11.3,u:'',pista:'Aplica la potencia.',sol:r`$11,3$ veces: por eso el margen entre molesto y peligroso se percibe tan estrecho.`}],
errores:[
['Creer que el dolor es proporcional al daño','Es una estimación del cerebro, modulable por contexto y atención.'],
['Pensar que el sabor está en la lengua','Casi todo lo que llamamos sabor es olfato retronasal.'],
['Suponer que cada olor tiene su receptor','El código es combinatorio: un patrón de muchos receptores.']],
test:[
['base','¿Qué receptor informa de la presión sostenida y la textura fina?',['El de Merkel, de adaptación lenta','El de Pacini, de adaptación muy rápida','El de Meissner, de adaptación rápida'],0,'Los rápidos informan de cambios.'],
['base','¿Qué activa la capsaicina del picante?',['Los receptores del gusto amargo repartidos por la lengua','El mismo receptor que detecta el calor, el TRPV1','Las fibras del tacto ligero de la boca'],1,'Por eso se siente como quemazón.'],
['base','¿Cuántos sabores básicos se distinguen?',['Más de cuatrocientos, igual que los olores','Tres: dulce, salado y amargo','Cinco: dulce, salado, ácido, amargo y umami'],2,'El resto es olfato.'],
['intermedio','¿Qué dice la teoría de la puerta?',['Que las fibras del tacto inhiben a las del dolor en la médula','Que el dolor solo pasa si hay daño tisular real','Que el cerebro no puede modular en absoluto la señal de dolor'],0,'Por eso frotarse alivia.'],
['intermedio','¿Qué demuestra que la naloxona bloquea parte del efecto placebo en dolor?',['Que el placebo es simple sugestión, sin ninguna base física real','Que el placebo actúa a través de los opioides propios del cerebro','Que el dolor no se puede medir de forma objetiva'],1,'Es un fenómeno fisiológico.'],
['intermedio','¿Por qué la comida no sabe con la nariz taponada?',['Porque la lengua necesita humedad del aire para funcionar','Porque el frío de la congestión insensibiliza del todo las papilas','Porque falta el olfato retronasal, que aporta casi todo el sabor'],2,'El gusto solo da cinco dimensiones.'],
['carrera','¿Qué significa un exponente de Stevens menor que uno?',['Que la sensación comprime el rango del estímulo','Que la sensación crece más deprisa que el estímulo','Que no hay relación entre estímulo y sensación'],0,'El brillo tiene 0,33.'],
['carrera','¿Qué muestra la insensibilidad congénita al dolor?',['Que el dolor es siempre proporcional a la lesión','Que un solo canal de sodio puede abolir el dolor, y que vivir sin él es peligroso','Que los nociceptores no hacen ninguna falta para sobrevivir en el mundo real'],1,'Es el canal Nav1.7.'],
['carrera','¿Qué tiene de especial la vía del olfato?',['Que es la única que no pasa por el tálamo antes de la corteza','Que sus receptores no se renuevan nunca a lo largo de la vida','Que cada neurona expresa los cuatrocientos receptores a la vez'],0,'Conecta directo con amígdala e hipocampo.']],
resumen:['La piel tiene receptores especializados y adaptaciones distintas.','El dolor se transmite por dos vías y se modula en varios niveles.','El olfato usa un código combinatorio de cientos de receptores.','Weber, Fechner y Stevens describen cómo la sensación sigue al estímulo.'],
fuentes:[BIO('36.2','Somatosensation','36-2-somatosensation'),BIO('36.3','Taste and Smell','36-3-taste-and-smell'),ANA('14.1','Sensory Perception','14-1-sensory-perception')]
})

ampliar('B12.08',{
minutos:50,
pregunta:'¿Quién decide mover un dedo, y cuándo?',
clave:r`Varios sistemas a la vez, y la decisión no ocurre en un punto. La corteza motora manda la orden, los ganglios basales seleccionan qué acción se permite y cuál se frena, el cerebelo corrige el error en tiempo real y la médula ejecuta con sus propios circuitos. Un movimiento suave es el resultado de un bucle de predicción y corrección que se repite decenas de veces por segundo.`,
objetivos:['Describir la jerarquía del control motor.','Explicar los reflejos y los generadores de patrones.','Distinguir los papeles de cerebelo y ganglios basales.','Calcular tiempos de reacción, retardos y ganancias.'],
requiere:['B12.05','B11.03'],
abre:['B12.09'],
matematicas:[
{t:'Sumar retardos',p:[
r`Un tiempo de reacción visual simple, de unos $200\ud{ms}$, se reparte entre retina, procesamiento, decisión, conducción y músculo. Sensorial, decisión y motor; la conducción es la parte pequeña.`]},
{nivel:'intermedio',t:'Velocidad y precisión',p:[
r`La ley de Fitts dice que el tiempo para alcanzar un objetivo es $T=a+b\log_2\left(\frac{2D}{W}\right)$: cuanto más lejos y más pequeño, más tiempo.`]}],
niveles:{
base:[
{t:'Del plan al músculo',p:[
{pasos:[
['Corteza prefrontal y premotora','Decide qué hacer y prepara la secuencia.'],
['Ganglios basales','Dejan pasar la acción elegida y frenan las demás.'],
['Corteza motora primaria','Manda la orden, con un mapa del cuerpo.'],
['Tronco y médula','Ajustan la postura y ejecutan.'],
['Cerebelo','Compara lo previsto con lo ocurrido y corrige.'],
['Músculo','Se contrae y manda de vuelta información sobre longitud y tensión.']]},
'La vía principal, el tracto corticoespinal, cruza al otro lado en el bulbo. Por eso un ictus en el hemisferio izquierdo paraliza el lado derecho.']},
{t:'Reflejos',p:[
{tabla:{cab:['Reflejo','Qué hace','Sinapsis'],filas:[['Miotático o rotuliano','Corrige un estiramiento inesperado','Una sola'],['De retirada','Aparta del daño','Varias'],['Extensor cruzado','Sostiene el peso en la otra pierna','Varias'],['Tendinoso','Protege de tensiones excesivas','Dos']]}},
'El reflejo rotuliano es el circuito más corto del cuerpo: el huso muscular detecta el estiramiento, la señal entra en la médula y sale directa a la motoneurona. Unos 30 ms en total.',
'Los médicos lo exploran porque su presencia, ausencia o exageración informa de dónde está una lesión: exagerado apunta arriba, en el sistema central; ausente apunta abajo, en el nervio o la raíz.']}],
intermedio:[
{t:'Caminar sin pensar',p:[
'La médula contiene generadores centrales de patrones, circuitos capaces de producir por sí solos la alternancia rítmica de la marcha. Un gato con la médula seccionada puede caminar sobre una cinta si se le sostiene el peso.',
'Eso no significa que la corteza sobre: hace falta para iniciar, para adaptarse al terreno, para esquivar. Pero el ritmo básico no baja del cerebro, sube de la médula.',
'En la rehabilitación de lesiones medulares incompletas se aprovecha esa idea con entrenamiento en cinta con soporte de peso y, en los últimos años, con estimulación eléctrica epidural, que ha permitido a algunas personas recuperar pasos.']},
{t:'Dos sistemas de ajuste',p:[
{tabla:{cab:['','Cerebelo','Ganglios basales'],filas:[['Qué hace','Corrige el error y ajusta el tiempo','Selecciona qué acción se ejecuta'],['Señal que usa','Diferencia entre lo previsto y lo real','Recompensa, por dopamina'],['Si falla','Movimientos torpes, temblor al actuar, mala coordinación','Parkinson: rigidez y lentitud; Huntington: movimientos involuntarios'],['Aprendizaje','Motor, implícito','De hábitos y de recompensa']]}},
'En el parkinson mueren las neuronas dopaminérgicas de la sustancia negra, que alimentan a los ganglios basales. Los síntomas aparecen cuando ya se ha perdido más de la mitad, y por eso el diagnóstico siempre llega tarde.',
'El tratamiento con levodopa funciona porque la dopamina no cruza la barrera hematoencefálica pero su precursor sí. Es uno de los tratamientos más eficaces de la neurología, y aun así no detiene la enfermedad.']}],
carrera:[
{t:'Por qué hace falta predecir',p:[
r`El bucle de retroalimentación es demasiado lento para controlar un movimiento rápido: entre que el músculo se mueve y la corrección llega pasan más de $100\ud{ms}$, tiempo en el que un brazo ya ha recorrido su trayectoria.`,
{f:r`T=a+b\log_2\frac{2D}{W}`},
r`La solución es un modelo interno: el cerebelo predice qué va a pasar y corrige por adelantado. Esa predicción explica también por qué no puedes hacerte cosquillas a ti mismo: la señal esperada se resta, y lo que queda es poco.`,
r`La ley de Fitts cuantifica el compromiso entre velocidad y precisión, y se cumple en tareas tan distintas como pulsar un botón o mover un ratón. Se usa en el diseño de interfaces: por eso los botones importantes van grandes y cerca.`]},
{t:'Aprender un movimiento',p:[
{tabla:{cab:['Fase','Qué cambia'],filas:[['Cognitiva','Mucha corteza prefrontal, mucho error, atención plena'],['Asociativa','Menos error, movimientos más suaves'],['Autónoma','Ganglios basales y cerebelo, poca atención, resistente al tiempo']]}},
r`Por eso montar en bicicleta no se olvida: la memoria procedimental se guarda en circuitos distintos de los de la memoria de hechos, y sobrevive a lesiones del hipocampo ([[B12.09]]).`,
r`La práctica distribuida en el tiempo supera a la masiva, y la práctica variable supera a la repetición idéntica. Los dos resultados son sólidos y contraintuitivos: aprender peor durante el entrenamiento suele significar recordar mejor después.`]},
{t:'¿Quién decide?',p:[
r`Benjamin Libet midió en los años ochenta que la actividad cerebral que precede a un movimiento voluntario empieza cientos de milisegundos antes de que la persona diga haber decidido. El experimento se ha repetido y discutido muchísimo.`,
r`Las interpretaciones deterministas fuertes se han debilitado: parte de esa actividad previa parece ruido que acumula, el momento de la decisión es difícil de informar con precisión y la tarea es muy artificial. Lo que queda en pie es más modesto: gran parte de la preparación de una acción ocurre antes de que seamos conscientes de ella.`,
r`Es un buen ejemplo de un resultado experimental real cuyas conclusiones filosóficas se han exagerado en la divulgación, y conviene conocer las dos cosas.`]}]},
formulas:[
{n:'Ley de Fitts',f:r`T=a+b\log_2\frac{2D}{W}`,d:'Velocidad contra precisión.'},
{n:'Tiempo de reacción',f:r`T=t_s+t_d+t_m`,d:'Sensorial, decisión y motor; la conducción es la parte pequeña.'},
{n:'Error de predicción',f:r`e=x_{real}-x_{previsto}`,d:'Lo que usa el cerebelo para aprender.'},
{n:'Reflejo monosináptico',f:r`t=\frac{2d}{v}+t_s`,d:'Ida y vuelta más una sinapsis.'}],
ejemplo:{t:'Por qué el reflejo gana a la reacción',p:[
r`Compara el reflejo rotuliano, con $1,8\ud{m}$ de recorrido total a $70\ud{m/s}$ y una sinapsis de $1\ud{ms}$, con un tiempo de reacción visual de $220\ud{ms}$.`,
{pasos:[
['Conducción',r`$\frac{1,8}{70}=25,7\ud{ms}$.`],
['Con la sinapsis',r`$26,7\ud{ms}$.`],
['Comparación',r`$\frac{220}{26,7}=8,2$ veces más rápido el reflejo.`],
['Por qué','El reflejo no pasa por el cerebro: se resuelve en la médula, con una sola sinapsis.']]}],
fin:['Esa diferencia es la razón de que los reflejos existan: cuando hay que corregir en decenas de milisegundos, no da tiempo a consultar arriba.'],
comprueba:[['1.8[m]/(70[m/s])',25.7,'ms'],['1.8[m]/(70[m/s])+1[ms]',26.7,'ms'],['220/26.7',8.24,'']]},
ejercicios:[
{nivel:'base',p:'Si el reflejo tarda 30 ms y la reacción voluntaria 250, ¿cuántas veces más rápido es el reflejo?',calc:'250/30',r:8.33,u:'',pista:'Divide.',sol:r`$8,33$ veces.`},
{nivel:'base',p:'Un ictus en el hemisferio izquierdo afecta al lado derecho. ¿Qué porcentaje de las fibras corticoespinales cruza, aproximadamente, si cruzan 9 de cada 10?',calc:'9/10',r:90,u:'%',pista:'Calcula la fracción.',sol:r`El $90\ud{\%}$ cruza en el bulbo.`},
{nivel:'intermedio',p:'Con a = 0,1 s, b = 0,1 s, D = 30 cm y W = 2 cm, ¿cuántos segundos predice la ley de Fitts?',calc:'0.1+0.1*ln(2*30/2)/ln(2)',r:0.591,u:'',pista:'Usa logaritmo en base dos.',sol:r`$0,591\ud{s}$, casi seis décimas.`},
{nivel:'intermedio',p:'Si los síntomas del parkinson aparecen al perder el 60 % de las neuronas y quedaban 400 000, ¿cuántas quedan?',calc:'400000*0.4',r:160000,u:'',pista:'Queda el 40 %.',sol:r`$160\,000$: la reserva del sistema es grande, y por eso el diagnóstico llega tarde.`},
{nivel:'carrera',p:'Con la ley de Fitts, ¿cuánto tiempo extra en segundos cuesta un objetivo de 1 cm frente a uno de 4, con a y b de 0,1 y la misma distancia?',calc:'0.1*ln(4)/ln(2)',r:0.2,u:'',pista:'La diferencia solo depende del cociente de anchuras.',sol:r`$0,2\ud{s}$ más: cuadruplicar el tamaño ahorra dos bits de dificultad.`},
{nivel:'carrera',p:'Si la corrección por retroalimentación tarda 120 ms y el brazo se mueve a 2 m/s, ¿cuántos cm ha recorrido antes de que llegue?',calc:'2[m/s]*120[ms]',r:24,u:'cm',pista:'Velocidad por tiempo.',sol:r`$24\ud{cm}$: demasiado, y por eso hace falta predecir.`}],
errores:[
['Creer que la corteza dirige cada detalle del movimiento','La médula genera ritmos y el cerebelo corrige sin consultar arriba.'],
['Pensar que el cerebelo inicia movimientos','Los corrige y los ajusta en el tiempo; iniciar es de los ganglios basales y la corteza.'],
['Tomar el experimento de Libet como prueba de que no hay decisión','El resultado es real, pero sus conclusiones filosóficas se han exagerado.']],
test:[
['base','¿Dónde cruza la vía motora principal al otro lado?',['En el bulbo raquídeo','En la médula, a la altura de cada músculo','No cruza en ningún punto del recorrido'],0,'Por eso el ictus izquierdo paraliza la derecha.'],
['base','¿Cuántas sinapsis tiene el reflejo rotuliano?',['Cuatro o cinco, según el músculo','Una sola','Ninguna, porque es puramente muscular'],1,'Unos 30 ms en total.'],
['base','¿Qué hace el cerebelo?',['Selecciona qué acción se ejecuta y cuál se frena','Inicia todos los movimientos voluntarios del cuerpo','Compara lo previsto con lo ocurrido y corrige'],2,'Si falla hay torpeza y temblor al actuar.'],
['intermedio','¿Qué es un generador central de patrones?',['Un circuito medular que produce por sí solo un ritmo como la marcha','Un área de la corteza que planifica secuencias motoras complejas','Un conjunto de receptores que detecta el movimiento'],0,'Un gato seccionado camina en cinta.'],
['intermedio','¿Qué ocurre en el parkinson?',['Se degenera la corteza motora primaria de los dos hemisferios','Mueren las neuronas dopaminérgicas de la sustancia negra','Se pierden las motoneuronas de la médula espinal'],1,'Los síntomas llegan tras perder más de la mitad.'],
['intermedio','¿Por qué se usa levodopa y no dopamina?',['Porque la dopamina resulta tóxica por vía oral sea cual sea la dosis','Porque la levodopa dura más tiempo en el intestino','Porque la dopamina no cruza la barrera hematoencefálica y su precursor sí'],2,'Es muy eficaz, pero no detiene la enfermedad.'],
['carrera','¿Por qué hace falta un modelo interno?',['Porque la retroalimentación llega demasiado tarde para corregir','Porque la médula espinal no tiene circuitos propios de ningún tipo','Porque los músculos no informan de su longitud'],0,'Explica lo de las cosquillas.'],
['carrera','¿Qué dice la ley de Fitts?',['Que la fuerza de un movimiento crece con la distancia recorrida','Que el tiempo crece con el logaritmo de distancia entre anchura','Que la precisión no depende de la velocidad'],1,'Se usa en diseño de interfaces.'],
['carrera','¿Qué tipo de práctica funciona mejor a largo plazo?',['La masiva y repetida exactamente igual cada vez','La que minimiza los errores durante el entrenamiento','La distribuida en el tiempo y variable'],2,'Aprender peor al practicar suele dar mejor retención.']],
resumen:['El control motor reparte el trabajo entre corteza, ganglios, cerebelo y médula.','Los reflejos resuelven en decenas de milisegundos sin pasar por el cerebro.','El cerebelo predice y corrige; los ganglios basales seleccionan.','La velocidad y la precisión se compensan según la ley de Fitts.'],
fuentes:[ANA('14.3','Motor Responses','14-3-motor-responses'),BIO('35.3','The Central Nervous System','35-3-the-central-nervous-system')]
})

ampliar('B12.09',{
minutos:55,
pregunta:'¿Dónde está guardado lo que recuerdas de ayer?',
clave:r`En los pesos de las sinapsis, repartido por la corteza, y no en un archivo. Recordar no es leer un fichero: es reconstruir un patrón a partir de pistas, con la ayuda del hipocampo al principio y sin él al cabo de años. Por eso la memoria es potente y a la vez poco fiable: cada vez que recuerdas algo, lo vuelves a montar, y puedes montarlo distinto.`,
objetivos:['Distinguir los tipos de memoria y sus sistemas.','Explicar la potenciación a largo plazo como mecanismo celular.','Describir consolidación, reconsolidación y olvido.','Calcular curvas de olvido y espaciado óptimo del repaso.'],
requiere:['B12.04','B12.05'],
abre:['B12.10'],
matematicas:[
{t:'La curva del olvido',p:[
r`La retención cae deprisa y luego se aplana: $R=e^{-t/S}$, con $S$ la fuerza del recuerdo. Cada repaso aumenta $S$.`]},
{nivel:'intermedio',t:'Espaciar los repasos',p:[
r`Si cada repaso multiplica $S$ por un factor, los intervalos óptimos crecen de forma geométrica: 1 día, 3, 9, 27.`]}],
niveles:{
base:[
{t:'Memorias en plural',p:[
{tabla:{cab:['Tipo','Qué guarda','Dónde'],filas:[['De trabajo','Unos segundos, lo que manipulas ahora','Prefrontal y parietal'],['Episódica','Qué pasó, cuándo y dónde','Hipocampo, luego corteza'],['Semántica','Hechos y conceptos, sin su contexto','Corteza temporal'],['Procedimental','Cómo se hace algo','Ganglios basales, cerebelo'],['Emocional','Qué da miedo o qué apetece','Amígdala']]}},
'El caso de Henry Molaison, llamado H. M. durante décadas, lo demostró: tras extirparle ambos hipocampos en 1953 para tratar una epilepsia grave, no pudo formar recuerdos nuevos de hechos, pero sí aprendió habilidades motoras nuevas sin recordar haberlas practicado jamás.',
'Ese caso separó de golpe lo que se creía una sola memoria en varios sistemas independientes, y es probablemente el paciente más estudiado de la historia de la neurociencia.']},
{t:'La memoria de trabajo es pequeña',p:[
'Puedes mantener del orden de cuatro elementos a la vez, no siete como decía el artículo clásico de George Miller de 1956. Los trabajos posteriores con mejor control dan cifras cercanas a cuatro.',
'La forma de superar el límite es agrupar: un número de nueve cifras es imposible, pero 1992-04-17 son tres trozos con sentido. Eso es lo que hacen los expertos en cualquier campo, y explica por qué un ajedrecista recuerda una posición real de un vistazo y una aleatoria no.']}],
intermedio:[
{t:'La potenciación a largo plazo',p:[
{pasos:[
['Coincidencia','La neurona de delante dispara y la de detrás está despolarizada a la vez.'],
['El receptor NMDA','Solo deja pasar calcio si hay glutamato y despolarización: detecta la coincidencia.'],
['Entra calcio','Activa quinasas dentro de la espina dendrítica.'],
['Más receptores','Se insertan más receptores AMPA y la sinapsis se hace más fuerte.'],
['A largo plazo','Con estimulación repetida, se sintetizan proteínas y el cambio se estabiliza.']]},
'Donald Hebb lo predijo en 1949 sin datos celulares: las neuronas que disparan juntas se conectan. La potenciación a largo plazo, descubierta en el hipocampo en 1973, es el mecanismo que mejor encaja con esa idea.',
'También existe lo contrario, la depresión a largo plazo, que debilita sinapsis poco usadas. Hace falta: si todo se reforzara, el sistema saturaría.']},
{t:'Consolidar y reconstruir',p:[
{tabla:{cab:['Proceso','Qué es'],filas:[['Consolidación sináptica','Horas: el cambio se fija con síntesis de proteínas'],['Consolidación sistémica','Años: el recuerdo pasa a depender menos del hipocampo'],['Reconsolidación','Al recordar, la huella se vuelve frágil y hay que fijarla otra vez'],['Olvido','Pérdida de acceso, interferencia o decaimiento']]}},
'La reconsolidación tiene una consecuencia incómoda: recordar algo puede modificarlo. Elizabeth Loftus demostró que es fácil implantar recuerdos falsos detallados con sugerencias, y que los testigos oculares se equivocan mucho más de lo que creen.',
'Esto no es un detalle de laboratorio: las condenas erróneas revisadas con pruebas de ADN en Estados Unidos se basaron en identificaciones de testigos en más del 70 % de los casos.']}],
carrera:[
{t:'Olvidar y repasar',p:[
{f:r`R=e^{-t/S}`},
r`Hermann Ebbinghaus midió su propia curva de olvido en 1885 memorizando sílabas sin sentido, y encontró una caída rápida seguida de una cola larga. Su trabajo, hecho sobre una sola persona, se ha replicado con métodos modernos y se sostiene.`,
r`El resultado práctico más sólido de toda la psicología del aprendizaje son dos efectos: el **espaciado**, repartir el estudio en el tiempo en vez de concentrarlo, y el **efecto de prueba**, recuperar activamente en vez de releer. Los dos son grandes, robustos y sistemáticamente infrautilizados, porque releer da una sensación de fluidez que se confunde con aprendizaje.`,
{f:r`t_{n+1}=f\,t_n`},
r`Los sistemas de repaso espaciado calculan el siguiente intervalo en función de lo bien que has recuperado, con factores de $1,3$ a $2,5$. Es exactamente lo que hace el repaso de esta web ([[B03.10]]).`]},
{t:'Dormir para recordar',p:[
r`Durante el sueño de ondas lentas, el hipocampo reproduce a gran velocidad las secuencias de actividad del día y las transfiere a la corteza. Se ha registrado directamente en ratas: las mismas células de lugar que se activaron en un recorrido se reactivan dormidas, en el mismo orden y diez veces más deprisa.`,
r`Privar de sueño tras aprender empeora la retención, y una siesta la mejora. El efecto es moderado pero consistente, y es una de las razones fisiológicas más claras para no estudiar toda la noche.`]},
{t:'Memoria y espacio',p:[
r`El hipocampo tiene células de lugar, que disparan cuando el animal está en un punto concreto, y la corteza entorrinal tiene células de rejilla, que disparan en una trama hexagonal regular que cubre el espacio. John O'Keefe y el matrimonio Moser recibieron el Nobel en 2014 por ese descubrimiento.`,
r`Que el mismo órgano haga mapas del espacio y memoria de episodios no parece casualidad: un episodio ocurre en un lugar y en un momento, y las mismas herramientas sirven para situar ambos. Hay datos de que esas células también organizan espacios abstractos, como relaciones entre conceptos.`,
r`Los métodos mnemotécnicos de lugares, conocidos desde la antigüedad y usados por todos los campeones de memoria, explotan esa conexión: asociar lo que hay que recordar a un recorrido espacial conocido multiplica la retención.`]}]},
formulas:[
{n:'Curva de olvido',f:r`R=e^{-t/S}`,d:'S es la fuerza del recuerdo.'},
{n:'Intervalos crecientes',f:r`t_{n+1}=f\,t_n`,d:'Con f entre 1,3 y 2,5.'},
{n:'Capacidad de trabajo',f:r`C\approx4`,d:'Elementos, ampliables agrupando.'},
{n:'Repasos hasta una fecha',f:r`n=\frac{\ln(t_{final}/t_1)}{\ln f}`,d:'Cuántas sesiones caben.'}],
ejemplo:{t:'Planificar un repaso',p:[
r`Estudias algo hoy y quieres recordarlo dentro de $90$ días. Empiezas con un repaso al día siguiente y cada intervalo se multiplica por $2,2$. ¿Cuántos repasos hacen falta?`,
{pasos:[
['Intervalos',r`$1, 2,2, 4,8, 10,6, 23,4, 51,5$ días.`],
['Acumulado',r`La suma pasa de $90$ en el sexto.`],
['Cuenta',r`$n=\frac{\ln 90}{\ln 2,2}=5,7$, es decir, $6$ repasos.`],
['Comparación','Seis sesiones cortas repartidas baten con claridad a seis sesiones seguidas el día antes.']]}],
fin:['El espaciado funciona precisamente porque cuesta: recuperar algo medio olvidado fortalece más que repasarlo cuando aún está fresco.'],
comprueba:[['ln(90)/ln(2.2)',5.71,''],['2.2^5',51.5,''],['exp(-1)',36.8,'%']]},
ejercicios:[
{nivel:'base',p:'Si la memoria de trabajo guarda 4 elementos y agrupas de 3 en 3, ¿cuántos elementos sueltos manejas?',calc:'4*3',r:12,u:'',pista:'Multiplica.',sol:r`$12$ elementos, agrupados en cuatro trozos.`},
{nivel:'base',p:'Con intervalos que se multiplican por 2, empezando en 1 día, ¿a cuántos días cae el quinto repaso?',calc:'2^4',r:16,u:'',pista:'Es una progresión geométrica.',sol:r`A los $16$ días.`},
{nivel:'intermedio',p:'Con S = 5 días, ¿qué porcentaje se retiene a los 10 días?',calc:'exp(-10/5)',r:13.5,u:'%',pista:r`$R=e^{-t/S}$.`,sol:r`$13,5\ud{\%}$: sin repaso, la caída es brutal.`},
{nivel:'intermedio',p:'Si un repaso multiplica S por 3 y parte de 2 días, ¿cuántos días vale S tras tres repasos?',calc:'2*3^3',r:54,u:'',pista:'Multiplica tres veces.',sol:r`$54$ días: cada repaso compra mucho más tiempo que el anterior.`},
{nivel:'carrera',p:'Con f = 1,8 y un primer intervalo de 1 día, ¿cuántos repasos caben hasta el día 200?',calc:'ln(200)/ln(1.8)',r:9.01,u:'',pista:'Usa logaritmos.',sol:r`$9,01$, es decir unos $9$ repasos.`},
{nivel:'carrera',p:'Si el 70 % de unas condenas erróneas se basó en testigos y hubo 375 casos revisados, ¿cuántos son?',calc:'375*0.7',r:262,u:'',pista:'Calcula el porcentaje.',sol:r`$262$ casos, y es la causa individual más frecuente.`}],
errores:[
['Creer que la memoria es un archivo que se lee','Se reconstruye cada vez, y al reconstruirla puede cambiar.'],
['Pensar que la memoria de trabajo guarda siete elementos','Las medidas modernas dan alrededor de cuatro.'],
['Confiar en que releer es estudiar','Recuperar activamente y espaciar funcionan mucho mejor.']],
test:[
['base','¿Qué demostró el caso de H. M.?',['Que hay varios sistemas de memoria independientes','Que el hipocampo guarda los recuerdos para siempre','Que sin hipocampo no se puede aprender nada nuevo'],0,'Aprendía habilidades sin recordar haberlo hecho.'],
['base','¿Cuántos elementos caben en la memoria de trabajo?',['Unos veinte si se presta atención','Alrededor de cuatro','Exactamente siete, más o menos dos'],1,'Se amplía agrupando.'],
['base','¿Dónde se guarda saber montar en bicicleta?',['En el hipocampo, con los recuerdos de haberla aprendido','En la corteza temporal, junto a los hechos','En los ganglios basales y el cerebelo'],2,'Es memoria procedimental.'],
['intermedio','¿Qué detecta el receptor NMDA?',['La coincidencia entre glutamato y despolarización','La cantidad total de calcio intracelular','La frecuencia de disparo que tiene la neurona siguiente'],0,'Es el detector de Hebb.'],
['intermedio','¿Qué es la reconsolidación?',['El paso del recuerdo del hipocampo a la corteza con los años','Que al recordar algo la huella se vuelve frágil y hay que fijarla otra vez','La síntesis de proteínas que ocurre durante la primera hora después de aprender'],1,'Por eso recordar puede modificar.'],
['intermedio','¿Por qué hace falta la depresión a largo plazo?',['Porque el hipocampo necesita olvidar cada noche','Porque sin ella no se formaría ningún recuerdo nuevo','Porque si todo se reforzara, el sistema saturaría'],2,'Debilita sinapsis poco usadas.'],
['carrera','¿Cuáles son los dos efectos mejor establecidos del aprendizaje?',['El espaciado y la recuperación activa','La relectura y el subrayado','El estudio intensivo y la música de fondo'],0,'Grandes, robustos e infrautilizados.'],
['carrera','¿Qué ocurre en el hipocampo durante el sueño de ondas lentas?',['Se borran todos los recuerdos del día que no interesan','Se reproducen a gran velocidad las secuencias del día','Se detiene toda actividad hasta el despertar'],1,'Se ha registrado en células de lugar.'],
['carrera','¿Por qué funcionan las mnemotecnias de lugares?',['Porque el espacio es más fácil de ver que de oír','Porque obligan a repasar muchísimas veces cada elemento','Porque aprovechan los mapas espaciales del hipocampo'],2,'Células de lugar y de rejilla.']],
resumen:['Hay varios sistemas de memoria con anatomías distintas.','La potenciación a largo plazo refuerza sinapsis que coinciden.','Recordar reconstruye, y al reconstruir puede cambiar el recuerdo.','Espaciar y recuperar activamente son las dos técnicas que funcionan.'],
fuentes:[BIO('35.3','The Central Nervous System','35-3-the-central-nervous-system'),ANA('13.2','The Central Nervous System','13-2-the-central-nervous-system')]
})

ampliar('B12.10',{
minutos:50,
pregunta:'¿Para qué sirve pasar un tercio de la vida inconsciente?',
clave:r`No se sabe del todo, y eso ya es informativo: el sueño es universal en los animales con sistema nervioso y se conserva pese a su coste evidente, así que algo esencial hace. Las funciones mejor respaldadas son consolidar la memoria, limpiar residuos del cerebro y reajustar la fuerza de las sinapsis. Emoción y conducta comparten con el sueño varios de sus circuitos.`,
objetivos:['Describir las fases del sueño y sus ritmos.','Explicar los ritmos circadianos y su control.','Situar los circuitos de la emoción y la recompensa.','Calcular ciclos, deuda de sueño y desfases horarios.'],
requiere:['B12.05','B12.09'],
abre:['B13.06'],
matematicas:[
{t:'Contar ciclos',p:[
r`Un ciclo de sueño dura unos $90\ud{min}$, así que en $7,5\ud{h}$ caben cinco. Despertar al final de un ciclo cuesta menos que en mitad del sueño profundo.`]},
{nivel:'intermedio',t:'Ajustar el reloj',p:[
r`El reloj interno se desplaza como mucho una o dos horas al día, así que un viaje de seis husos tarda de tres a seis días en ajustarse.`]}],
niveles:{
base:[
{t:'Las fases',p:[
{tabla:{cab:['Fase','Qué pasa','Proporción'],filas:[['N1','Transición, minutos','5 %'],['N2','Sueño ligero, husos de sueño','45 a 55 %'],['N3','Sueño profundo, ondas lentas','15 a 25 %'],['REM','Movimientos oculares, sueños vívidos, músculos paralizados','20 a 25 %']]}},
{figura:grafica({x:[0,8],y:[0,5],ejeX:'horas de sueño',ejeY:'profundidad (4 es N3, 1 es REM)',titulo:'Un hipnograma típico',series:[{f:h=>h<0.3?4.5:4.2-2.6*Math.exp(-((h-1)**2)/0.6)-1.2*Math.exp(-((h-2.6)**2)/0.8)+0.9*Math.sin(h*2.2)*0.4}]}),pie:'El sueño profundo domina la primera mitad de la noche y el REM la segunda. Dormir cinco horas no quita un tercio del sueño: quita casi todo el REM.'},
'Durante el REM el cerebro consume casi tanto como despierto y los músculos están paralizados, salvo los oculares y el diafragma. Esa parálisis evita que representes lo que sueñas, y su fallo produce el trastorno de conducta del sueño REM.']},
{t:'El reloj interno',p:[
{pasos:[
['El marcapasos','El núcleo supraquiasmático del hipotálamo, con unas 20 000 neuronas.'],
['Su periodo','Algo más de 24 horas si no hay pistas externas.'],
['Lo que lo ajusta','Sobre todo la luz, detectada por células ganglionares con melanopsina.'],
['Su salida','Melatonina por la noche, cortisol al amanecer, temperatura corporal en ciclo.']]},
'La luz azul de la mañana adelanta el reloj y la de la noche lo retrasa. Por eso las pantallas a última hora dificultan dormir, aunque el efecto suele exagerarse: pesa más lo que haces con la pantalla que su luz.',
'Los cronotipos son reales y en parte genéticos: hay personas de mañana y de noche, con diferencias de varias horas, y cambian con la edad. Los adolescentes se retrasan de forma fisiológica, lo que choca de frente con los horarios escolares.']}],
intermedio:[
{t:'Para qué sirve dormir',p:[
{tabla:{cab:['Función','Evidencia'],filas:[['Consolidar la memoria','Reactivación del hipocampo, peor retención tras privación'],['Limpiar residuos','El espacio entre células aumenta y aumenta el lavado por líquido'],['Reajustar sinapsis','Hipótesis de la homeostasis sináptica: de día se refuerzan y de noche se reescalan'],['Ahorro de energía','Real pero modesto, no justifica el coste'],['Regular emociones','La privación aumenta la reactividad de la amígdala']]}},
'La falta crónica de sueño se asocia a peor rendimiento cognitivo, más accidentes, peor control de la glucosa y más riesgo cardiovascular. Los efectos a corto plazo están muy bien establecidos; las asociaciones a largo plazo, con observaciones, hay que leerlas con más cautela.',
'Conducir tras 17 a 19 horas despierto deteriora el rendimiento de forma comparable a una alcoholemia de 0,5 g/L, que es el límite legal en España.']},
{t:'Emoción',p:[
{tabla:{cab:['Estructura','Papel'],filas:[['Amígdala','Detecta lo relevante, sobre todo amenazas; condiciona el miedo'],['Ínsula','Estado interno del cuerpo, asco, interocepción'],['Corteza prefrontal ventromedial','Valor y regulación de la emoción'],['Estriado ventral','Recompensa y motivación, con dopamina'],['Hipotálamo','Respuesta corporal: pulso, hormonas']]}},
'La amígdala recibe una vía rápida y grosera desde el tálamo y otra lenta y detallada desde la corteza. Esa doble vía explica el salto antes de reconocer que la manguera no era una serpiente.',
'El caso de Phineas Gage, que en 1848 sobrevivió a una barra de hierro que le atravesó el lóbulo frontal y cambió de carácter, es el ejemplo clásico de que la regulación de la conducta depende de la corteza prefrontal. Conviene saber que el relato se ha exagerado mucho con el tiempo y que se recuperó más de lo que suele contarse.']}],
carrera:[
{t:'Dos procesos',p:[
r`El modelo de Borbély describe el sueño con dos procesos: uno homeostático, que acumula presión de sueño cuanto más tiempo llevas despierto, y otro circadiano, que marca las horas en que es fácil dormir. Dormir ocurre cuando los dos coinciden.`,
{f:r`P(t)=P_0e^{-t/\tau}\ \text{dormido},\qquad P(t)=P_{max}(1-e^{-t/\tau})\ \text{despierto}`},
r`El modelo explica la siesta de media tarde, el segundo aire de madrugada y por qué es tan difícil dormir a deshora aunque lleves muchas horas despierto: el proceso circadiano se opone.`,
r`La cafeína actúa justo en el proceso homeostático, bloqueando los receptores de adenosina, que es la molécula que acumula la presión de sueño. No elimina el cansancio: lo enmascara, y la adenosina sigue acumulándose.`]},
{t:'El desfase horario',p:[
{f:r`d=\frac{\Delta h}{v_{ajuste}}`},
r`El reloj se ajusta como mucho una hora al día hacia el este y hora y media hacia el oeste, porque alargar el día es más fácil que acortarlo, dado que el periodo interno pasa de 24 horas. Seis husos hacia el este son unos seis días.`,
r`El mismo problema tienen los turnos de noche, pero sin final: el trabajo a turnos rotatorios está clasificado por la Agencia Internacional para la Investigación del Cáncer como probable carcinógeno, con evidencia limitada en humanos y suficiente en animales.`]},
{t:'Recompensa y adicción',p:[
r`El circuito dopaminérgico mesolímbico no codifica placer, sino error de predicción de recompensa: dispara cuando algo es mejor de lo esperado y se calla cuando es exactamente lo previsto. Wolfram Schultz lo mostró en monos en los años noventa, y la señal coincide con la del aprendizaje por refuerzo de la inteligencia artificial.`,
r`Las drogas adictivas provocan una señal de dopamina que no se puede predecir ni saciar, y el sistema aprende a buscarlas con más fuerza de la que merecen. Con el tiempo, la motivación por la droga crece mientras el placer disminuye: querer y gustar se separan.`,
r`Ese marco explica por qué la adicción no es falta de voluntad ni simple búsqueda de placer, y por qué las recaídas se disparan con las señales asociadas al consumo, que son justo las que el sistema aprendió a predecir.`]}]},
formulas:[
{n:'Ciclos de sueño',f:r`n=\frac{t}{90\ud{min}}`,d:'Duración media de un ciclo.'},
{n:'Presión de sueño',f:r`P=P_{max}(1-e^{-t/\tau})`,d:'Se acumula despierto y se descarga durmiendo.'},
{n:'Ajuste horario',f:r`d=\frac{\Delta h}{v}`,d:'Una hora al día hacia el este.'},
{n:'Deuda acumulada',f:r`D=\sum(h_{necesarias}-h_{dormidas})`,d:'Suma de los déficits diarios.'}],
ejemplo:{t:'Cuánto REM pierdes durmiendo poco',p:[
r`Duermes $8\ud{h}$ habitualmente, con un $22\ud{\%}$ de REM concentrado en la segunda mitad. Si duermes solo $5\ud{h}$ y el REM de las primeras cinco horas es solo el $12\ud{\%}$, ¿cuánto REM pierdes?`,
{pasos:[
['Normal',r`$8\cdot0,22=1,76\ud{h}$ de REM.`],
['Con cinco horas',r`$5\cdot0,12=0,6\ud{h}$.`],
['Pérdida',r`$1,16\ud{h}$, el $66\ud{\%}$ del REM.`],
['Lectura','Recortar el 37 % del sueño elimina dos tercios del REM, porque se concentra al final.']]}],
fin:['Lo mismo pasa al revés con el sueño profundo si te acuestas tarde y madrugas igual: se salva el N3, que va primero, y se sacrifica el REM.'],
comprueba:[['8*0.22',1.76,''],['5*0.12',0.6,''],['1-0.6/1.76',65.9,'%']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos ciclos de 90 minutos caben en 7,5 horas?',calc:'7.5[h]/(90[min])',r:5,u:'',pista:'Divide.',sol:r`$5$ ciclos.`},
{nivel:'base',p:'Si duermes 6 h y necesitas 8, ¿cuántas horas de deuda acumulas en cinco días?',calc:'(8-6)*5',r:10,u:'',pista:'Multiplica el déficit por los días.',sol:r`$10$ horas de deuda.`},
{nivel:'intermedio',p:'Un vuelo cruza 9 husos hacia el este y el reloj se ajusta 1 hora al día. ¿Cuántos días tarda?',calc:'9/1',r:9,u:'',pista:'Divide el desfase por la velocidad.',sol:r`$9$ días, frente a $6$ si fuera hacia el oeste a hora y media por día.`},
{nivel:'intermedio',p:'Con 8 horas de sueño y un 23 % de REM, ¿cuántos minutos de REM hay?',calc:'8[h]*0.23',r:110,u:'min',pista:'Calcula el porcentaje y pasa a minutos.',sol:r`$110\ud{min}$, casi dos horas.`},
{nivel:'carrera',p:'Con τ de 18 h, ¿qué porcentaje de la presión máxima se acumula en 16 h despierto?',calc:'1-exp(-16/18)',r:58.9,u:'%',pista:r`$1-e^{-t/\tau}$.`,sol:r`$58,9\ud{\%}$.`},
{nivel:'carrera',p:'Si conducir tras 18 h despierto equivale a 0,05 g/dL y el límite español es 0,05, ¿cuántas veces el límite es?',calc:'0.05/0.05',r:1,u:'',pista:'Divide.',sol:r`$1$ vez el límite: exactamente el máximo legal, sin haber bebido nada.`}],
errores:[
['Creer que dormir poco solo quita horas de sueño','Quita sobre todo REM, que se concentra al final de la noche.'],
['Pensar que la cafeína elimina el cansancio','Bloquea la señal de adenosina: la presión de sueño sigue acumulándose.'],
['Suponer que la dopamina codifica placer','Codifica sobre todo error de predicción de recompensa.']],
test:[
['base','¿Qué ocurre durante el sueño REM?',['El cerebro consume casi como despierto y los músculos están paralizados','El cerebro se apaga casi por completo','Es, con diferencia, la fase de ondas más lentas de toda la noche'],0,'Es cuando se sueña más vívidamente.'],
['base','¿Dónde está el reloj interno?',['En la glándula pineal, que produce melatonina','En el núcleo supraquiasmático del hipotálamo','En el tronco del encéfalo, junto al centro respiratorio'],1,'Unas 20 000 neuronas.'],
['base','¿Qué ajusta el reloj interno cada día?',['La hora de las comidas del día, por encima de cualquier otra cosa','La temperatura ambiente de la habitación','Sobre todo la luz, detectada por células con melanopsina'],2,'La de la mañana adelanta.'],
['intermedio','¿Qué función del sueño está mejor respaldada?',['Consolidar la memoria y limpiar residuos','Ahorrar energía, que justifica por sí solo el coste','Reparar los músculos tras el ejercicio del día'],0,'Hay medidas directas de las dos.'],
['intermedio','¿Qué hace la vía rápida del tálamo a la amígdala?',['Da una respuesta detallada y precisa del estímulo','Permite reaccionar antes de reconocer qué era','Regula la emoción una vez reconocida la amenaza'],1,'De ahí el salto con la manguera.'],
['intermedio','¿Qué le pasa al sueño de los adolescentes?',['Necesitan menos horas que los adultos','Su proporción de sueño profundo desaparece','Su reloj se retrasa de forma fisiológica'],2,'Choca con los horarios escolares.'],
['carrera','¿Qué describe el modelo de dos procesos?',['Un proceso homeostático y otro circadiano que se combinan','Las dos fases del sueño, REM y no REM','La alternancia que hay entre el sueño ligero y el profundo'],0,'Explica la siesta y el segundo aire.'],
['carrera','¿Cómo actúa la cafeína?',['Aumentando la producción de dopamina en el estriado','Bloqueando los receptores de adenosina','Retrasando el reloj del núcleo supraquiasmático'],1,'Enmascara, no elimina.'],
['carrera','¿Qué codifica la señal dopaminérgica de recompensa?',['La cantidad de placer experimentada en cada momento','El esfuerzo necesario para obtener algo','El error de predicción: lo inesperado de lo bueno'],2,'Coincide con el aprendizaje por refuerzo.']],
resumen:['El sueño alterna fases, con profundo al principio y REM al final.','El reloj circadiano se ajusta sobre todo con la luz.','Dormir consolida memoria, limpia residuos y reajusta sinapsis.','La dopamina señala error de predicción, no placer.'],
fuentes:[ANA('13.2','The Central Nervous System','13-2-the-central-nervous-system'),BIO('35.3','The Central Nervous System','35-3-the-central-nervous-system')]
})

ampliar('B12.11',{
minutos:50,
pregunta:'¿Cómo se mira dentro de un cerebro que funciona?',
clave:r`Con una caja de herramientas donde cada una sacrifica algo. Unas ven muy bien dónde pero mal cuándo, otras al revés; unas miden actividad de verdad y otras una señal indirecta; unas solo observan y otras intervienen. Saber qué mide cada técnica y qué no es lo que separa leer un resultado de creerse un titular.`,
objetivos:['Comparar las técnicas por resolución espacial y temporal.','Distinguir observar de intervenir.','Interpretar con prudencia los resultados de neuroimagen.','Calcular resoluciones, tamaños de muestra y comparaciones múltiples.'],
requiere:['B12.05','B12.03'],
abre:['B16.05'],
matematicas:[
{t:'Comparaciones múltiples',p:[
r`Si haces $n$ pruebas con $\alpha=0,05$, la probabilidad de al menos un falso positivo es $1-(1-0,05)^n$. Con $n=100$ es casi segura.`]},
{nivel:'intermedio',t:'Corregir el umbral',p:[
r`La corrección de Bonferroni divide: $\alpha'=\frac{\alpha}{n}$. Con $30\,000$ vóxeles, el umbral pasa a ser $1,7\times10^{-6}$.`]}],
niveles:{
base:[
{t:'Las herramientas',p:[
{tabla:{cab:['Técnica','Qué mide','Dónde','Cuándo'],filas:[['Electroencefalografía','Actividad eléctrica desde el cuero cabelludo','Centímetros','Milisegundos'],['Magnetoencefalografía','Campos magnéticos de esa actividad','Menos de un centímetro','Milisegundos'],['Resonancia funcional','Flujo y oxigenación de la sangre','Milímetros','Segundos'],['Tomografía por emisión de positrones','Metabolismo o receptores, con trazador','Milímetros','Minutos'],['Registro con electrodos','Impulsos de neuronas concretas','Micrómetros','Milisegundos'],['Óptica con indicadores de calcio','Actividad de muchas neuronas a la vez','Micrómetros','Decenas de ms']]}},
'Ninguna lo tiene todo. La regla práctica es que cuanto mejor es la resolución espacial y temporal, más invasiva es la técnica: lo bueno se paga en acceso.']},
{t:'Observar e intervenir',p:[
{tabla:{cab:['Intervención','Qué hace'],filas:[['Lesión','Histórica y en animales: quitar y ver qué falta'],['Casos clínicos','Lesiones naturales, muy informativas y poco controladas'],['Estimulación magnética transcraneal','Interfiere o activa una zona unos milisegundos, sin abrir'],['Estimulación cerebral profunda','Electrodos implantados: se usa en parkinson'],['Optogenética','Canales sensibles a la luz en neuronas concretas: encender y apagar tipos celulares']]}},
'La diferencia es fundamental: observar da correlaciones y solo intervenir da causas. Una región que se activa en una tarea puede ser imprescindible, accesoria o incluso estar inhibiendo algo.',
'La optogenética, desarrollada a partir de 2005, cambió la neurociencia animal precisamente porque permite intervenir con precisión de tipo celular y de milisegundos.']}],
intermedio:[
{t:'Qué mide una resonancia funcional',p:[
'No mide actividad neuronal: mide el cambio en la proporción de hemoglobina con y sin oxígeno, que acompaña al aumento de flujo sanguíneo que sigue a la actividad. Esa respuesta tarda entre cuatro y seis segundos en alcanzar su máximo.',
{figura:grafica({x:[0,20],y:[-0.5,1.2],ejeX:'segundos desde el estímulo',ejeY:'señal relativa',titulo:'La respuesta hemodinámica es lenta',series:[{f:t=>t<0.5?0:1.1*Math.exp(-((t-5)**2)/6)-0.25*Math.exp(-((t-12)**2)/12)}]}),pie:'Un estímulo de milisegundos produce una señal que dura veinte segundos. Por eso la resonancia funcional no puede separar eventos muy seguidos.'},
'Además, el contraste es pequeño, del orden del 1 al 3 %, así que hace falta repetir mucho y promediar, y casi todo lo que se publica son diferencias entre condiciones, no actividad absoluta.']},
{t:'El salmón muerto',p:[
'En 2009, un grupo puso un salmón muerto en un escáner, le mostró fotografías de personas y analizó los datos sin corregir por comparaciones múltiples. Encontró activación significativa en el cerebro del salmón.',
'El trabajo, que ganó un premio IgNobel, no era una broma gratuita: señalaba un problema real de la literatura de la época, donde muchos estudios no corregían adecuadamente al hacer decenas de miles de pruebas, una por vóxel.',
'Desde entonces la práctica ha mejorado: corrección estadística obligatoria, preinscripción de análisis, muestras mayores y datos compartidos. Sigue habiendo problemas de potencia estadística, porque un escáner es caro y las muestras pequeñas dan efectos inflados.']}],
carrera:[
{t:'La estadística de la neuroimagen',p:[
{f:r`P(\text{algún falso positivo})=1-(1-\alpha)^n`},
r`Con $30\,000$ vóxeles y $\alpha=0,05$ sin corregir, el número esperado de falsos positivos es $1500$. Con Bonferroni el umbral baja tanto que casi nada sobrevive, así que se usan métodos intermedios, como la tasa de falso descubrimiento o la inferencia por agrupaciones.`,
{f:r`\alpha'=\frac{\alpha}{n}`},
r`El otro problema clásico es la doble inmersión: seleccionar los vóxeles por su correlación y luego medir esa misma correlación en los mismos datos. El resultado son correlaciones sospechosamente altas, el problema que se llamó de los vudú en neurociencia social en 2009.`,
r`Las buenas prácticas actuales son separar los datos de selección y de prueba, preinscribir el análisis y publicar los mapas completos, no solo los picos.`]},
{t:'Qué se puede y qué no se puede concluir',p:[
{tabla:{cab:['Afirmación','¿Sostenible?'],filas:[['Esta región se activa más en esta tarea','Sí, con buena estadística'],['Esta región es necesaria para la tarea','No, hace falta intervenir o lesionar'],['Esta región es la del amor o del miedo','No: las regiones participan en muchas funciones'],['El escáner detecta si miente','No en condiciones reales, pese a lo que venden algunas empresas'],['Se puede reconstruir lo que alguien ve','Parcialmente, con modelos entrenados en esa misma persona']]}},
r`La inferencia inversa es la falacia más común: ver activación en la ínsula y concluir que la persona sentía asco, cuando la ínsula se activa en muchísimas tareas distintas.`]},
{t:'Hacia dónde va',p:[
{tabla:{cab:['Avance','Qué permite'],filas:[['Microscopía de dos fotones','Ver miles de neuronas vivas en un animal despierto'],['Sondas de alta densidad','Registrar cientos de neuronas a la vez con una aguja fina'],['Conectómica','Reconstruir todas las sinapsis de un volumen de tejido'],['Interfaces cerebro-máquina','Mover un cursor o un brazo con la actividad de la corteza motora'],['Resonancia de campo ultraalto','Resolución submilimétrica, capas corticales']]}},
r`En 2024 se publicó el conectoma completo de la mosca adulta, con unas $140\,000$ neuronas y $50$ millones de conexiones. El del ratón, mil veces mayor, está en marcha, y el humano está fuera de alcance con la tecnología actual por varios órdenes de magnitud.`,
r`Tener el cableado no es tener la explicación, igual que tener el genoma no fue tener la biología. Pero es un punto de partida que no existía, y ya ha permitido predecir circuitos y conductas concretas en la mosca.`]}]},
formulas:[
{n:'Falsos positivos',f:r`P=1-(1-\alpha)^n`,d:'Al hacer n pruebas independientes.'},
{n:'Bonferroni',f:r`\alpha'=\frac{\alpha}{n}`,d:'Umbral corregido.'},
{n:'Esperados sin corregir',f:r`E=\alpha n`,d:'Número de falsos positivos.'},
{n:'Resolución de un vóxel',f:r`V=l^3`,d:'Con 3 mm de lado son 27 mm³.'}],
ejemplo:{t:'El salmón, en números',p:[
r`Un análisis tiene $32\,000$ vóxeles y usa $\alpha=0,05$ sin corregir. ¿Cuántos falsos positivos se esperan y qué umbral haría falta con Bonferroni?`,
{pasos:[
['Esperados',r`$32\,000\cdot0,05=1600$ vóxeles.`],
['Probabilidad de alguno',r`$1-(0,95)^{32\,000}$, indistinguible de $1$.`],
['Bonferroni',r`$\frac{0,05}{32\,000}=1,6\times10^{-6}$.`],
['Lectura','Con 1600 falsos positivos esperados, encontrar una mancha en un salmón muerto no es sorprendente: es lo previsible.']]}],
fin:['El mismo razonamiento se aplica a cualquier análisis masivo: genómica, cribados de fármacos o pruebas A/B. Cuantas más preguntas haces, más alto tiene que estar el listón.'],
comprueba:[['32000*0.05',1600,''],['0.05/32000',1.56e-6,''],['1-0.95^100',99.4,'%']]},
ejercicios:[
{nivel:'base',p:'Con 20 pruebas a α = 0,05, ¿cuántos falsos positivos se esperan de media?',calc:'20*0.05',r:1,u:'',pista:'Multiplica.',sol:r`$1$ falso positivo de media.`},
{nivel:'base',p:'Un vóxel mide 3 mm de lado. ¿Cuántos mm³ de volumen tiene?',calc:'3^3',r:27,u:'',pista:'Es un cubo.',sol:r`$27\ud{mm^3}$, que contienen del orden de un millón de neuronas.`},
{nivel:'intermedio',p:'Con 100 pruebas a α = 0,05, ¿qué probabilidad hay de al menos un falso positivo?',calc:'1-0.95^100',r:99.4,u:'%',pista:r`$1-(1-\alpha)^n$.`,sol:r`$99,4\ud{\%}$: prácticamente segura.`},
{nivel:'intermedio',p:'Con 50 000 vóxeles y α = 0,05 sin corregir, ¿cuántos falsos positivos se esperan?',calc:'50000*0.05',r:2500,u:'',pista:'Multiplica.',sol:r`$2500$ vóxeles, y el umbral de Bonferroni bajaría a $10^{-6}$.`},
{nivel:'carrera',p:'El conectoma de la mosca tiene 140 000 neuronas y el humano 86 000 millones. ¿Cuántas veces más grande es?',calc:'86e9/140000',r:614286,u:'',pista:'Divide.',sol:r`$614\,286$ veces, más de seiscientas mil: por eso está fuera de alcance hoy.`},
{nivel:'carrera',p:'Si la respuesta hemodinámica tarda 5 s en llegar al máximo y un potencial de acción dura 2 ms, ¿cuántas veces más lenta es?',calc:'5[s]/(2[ms])',r:2500,u:'',pista:'Divide los tiempos.',sol:r`$2500$ veces más lenta: la resonancia funcional no ve impulsos.`}],
errores:[
['Creer que la resonancia funcional mide actividad neuronal','Mide un cambio de oxigenación que la sigue con segundos de retraso.'],
['Concluir que una región es necesaria porque se activa','Para eso hace falta intervenir, no observar.'],
['Olvidar las comparaciones múltiples','Con decenas de miles de pruebas, los falsos positivos son inevitables.']],
test:[
['base','¿Qué técnica tiene mejor resolución temporal?',['La electroencefalografía, con milisegundos','La resonancia funcional, con segundos','La tomografía por emisión de positrones, con trazador'],0,'Pero su resolución espacial es mala.'],
['base','¿Qué mide la resonancia funcional?',['Los impulsos nerviosos de cada una de las neuronas por separado','El cambio de oxigenación de la sangre que sigue a la actividad','El consumo directo de glucosa de cada región'],1,'Con varios segundos de retraso.'],
['base','¿Qué permite la optogenética?',['Ver las conexiones de todo un cerebro en tres dimensiones','Medir campos magnéticos desde fuera del cráneo','Encender y apagar tipos concretos de neurona con luz'],2,'Cambió la neurociencia animal.'],
['intermedio','¿Por qué importa distinguir observar de intervenir?',['Porque observar da correlaciones y solo intervenir da causas','Porque observar es más caro que intervenir','Porque intervenir no se puede hacer nunca en seres humanos'],0,'Una región activa puede ser accesoria.'],
['intermedio','¿Qué demostró el experimento del salmón muerto?',['Que los peces tienen respuestas emocionales a las caras','Que sin corregir comparaciones múltiples aparecen falsos positivos','Que la resonancia funcional no sirve de nada en el tejido ya muerto'],1,'Ganó un IgNobel con un mensaje serio.'],
['intermedio','¿Qué tamaño tiene el contraste típico de la resonancia funcional?',['Alrededor del 50 % de la señal','Entre el 10 y el 20 %','Entre el 1 y el 3 %'],2,'Hay que promediar mucho.'],
['carrera','¿Qué es la inferencia inversa?',['Concluir el estado mental a partir de la región activada','Analizar todos los datos en orden temporal invertido','Estimular una región para deducir su función'],0,'La ínsula se activa en muchas tareas.'],
['carrera','¿Qué es la doble inmersión en el análisis?',['Usar dos técnicas bien distintas dentro del mismo experimento','Seleccionar vóxeles y medir su efecto en los mismos datos','Repetir el experimento en dos grupos independientes'],1,'Da correlaciones infladas.'],
['carrera','¿Qué se publicó en 2024 sobre conectomas?',['El conectoma completo del ratón adulto','El primer conectoma humano con resolución sináptica','El conectoma completo de la mosca adulta'],2,'Unas 140 000 neuronas.']],
resumen:['Cada técnica sacrifica resolución espacial, temporal o acceso.','La resonancia funcional mide oxigenación, no impulsos.','Solo intervenir permite concluir causalidad.','Con miles de pruebas hay que corregir o aparecen falsos positivos.'],
fuentes:[BIO('35.5','Nervous System Disorders','35-5-nervous-system-disorders'),ANA('12.1','Basic Structure and Function of the Nervous System','12-1-basic-structure-and-function-of-the-nervous-system')]
})
