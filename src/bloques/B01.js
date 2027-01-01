// Bloque B01 · Biomoléculas
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const MIC=(n,t,s)=>[`OpenStax · Microbiology, ${n} ${t} (en inglés)`,'https://openstax.org/books/microbiology/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]

ampliar('B01.01',{
minutos:60,
pregunta:'¿Por qué se busca agua cuando se busca vida en otros planetas?',
clave:r`Porque casi toda la química de los seres vivos ocurre disuelta en ella. El agua es una molécula **polar** que forma **enlaces de hidrógeno**. De ahí salen sus propiedades: disuelve sales y azúcares, amortigua los cambios de temperatura y sube por los troncos. Las **sales minerales** disueltas fijan el pH, el reparto del agua y la carga de las membranas.`,
objetivos:['Explicar las propiedades del agua a partir de su estructura.','Calcular el pH y la capacidad de un tampón.','Predecir hacia dónde va el agua por ósmosis y con qué presión.','Relacionar el efecto hidrófobo con la entropía del agua.'],
requiere:[],
abre:['B01.02','B01.04','B01.09','B03.03'],
matematicas:[
{t:'El logaritmo decimal',p:[
r`$\log x$ es el exponente al que hay que elevar 10 para obtener $x$. Como $10^{-7}$ tiene exponente $-7$, $\log10^{-7}=-7$. Sirve para manejar cantidades que cambian en muchos órdenes de magnitud: cada vez que $x$ se multiplica por 10, su logaritmo sube 1.`]},
{nivel:'intermedio',t:'Dos reglas de los logaritmos',p:[
r`$\log(ab)=\log a+\log b$ y $\log\frac ab=\log a-\log b$. Con ellas, una constante de equilibrio, que es un cociente, se convierte en una suma. Si $\frac ab=1$, el logaritmo vale cero.`]}],
niveles:{
base:[
{t:'Una molécula con dos lados',p:[
r`El oxígeno atrae los electrones con más fuerza que el hidrógeno. En la molécula de agua, con forma de V y un ángulo de $104,5^\circ$, el lado del oxígeno queda algo negativo y el de los hidrógenos, algo positivo. Es un **dipolo**.`,
'El lado positivo de una molécula se acerca al negativo de otra y se forma un **enlace de hidrógeno**. Es unas veinte veces más débil que el enlace que une los átomos dentro de la molécula, y se rompe y se rehace billones de veces por segundo. Pero hay muchísimos.',
{tabla:{cab:['Propiedad','Causa','Consecuencia para los seres vivos'],filas:[['Calor específico alto','Hay que aflojar enlaces de hidrógeno','La temperatura del cuerpo y del mar cambia despacio'],['Calor de vaporización alto','Hay que romperlos todos','Sudar enfría con poca agua'],['Cohesión y tensión superficial','Las moléculas tiran unas de otras','La savia sube como un hilo continuo'],['El hielo flota','La red ordenada ocupa más','Los lagos se hielan por arriba y hay vida debajo'],['Buen disolvente de lo polar','Rodea iones y moléculas con carga','Transporte en la sangre y la savia']]}}]},
{t:'Ácidos, bases y pH',p:[
r`Una pequeñísima parte del agua está separada en iones $\mathrm{H^+}$ y $\mathrm{OH^-}$. En el agua pura a 25 °C hay $10^{-7}$ moles por litro de cada uno. El **pH** mide la concentración de $\mathrm{H^+}$:`,
{f:r`\mathrm{pH}=-\log[\mathrm{H^+}]`},
r`Por debajo de 7 la disolución es ácida y por encima, básica. Un punto de pH es un factor 10. El estómago, a pH 2, tiene unas 250 000 veces más $\mathrm{H^+}$ que la sangre, a 7,4.`]},
{t:'Las sales minerales',p:[
'Unas forman estructuras sólidas: el fosfato de calcio de los huesos o el carbonato de las conchas. Otras están disueltas como iones.',
{lista:['**Sodio** y **cloruro**: abundan fuera de las células y retienen el agua del plasma.','**Potasio**: abunda dentro. Su diferencia con el exterior crea el potencial de membrana ([[B12.02]]).','**Calcio**: contracción, coagulación y señales.','**Magnesio**: acompaña al ATP y está en el centro de la clorofila.','**Hierro**: transporta oxígeno en la hemoglobina.']}]}],
intermedio:[
{t:'Disoluciones tampón',p:[
r`Las enzimas fallan si el pH cambia mucho. Lo evitan los **tampones**: un ácido débil HA y su base conjugada $\mathrm{A^-}$ en cantidades parecidas. Si llegan $\mathrm{H^+}$, los captura $\mathrm{A^-}$. Si faltan, los suelta HA. Con la constante de acidez $K_a$ se obtiene la ecuación de Henderson y Hasselbalch:`,
{f:r`\mathrm{pH}=\mathrm pK_a+\log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`},
{figura:grafica({x:[4,10],y:[0,100],ejeX:'pH',ejeY:'forma básica (%)',titulo:'Porcentaje de fosfato en forma básica según el pH, con pKa 7,2',series:[{f:x=>100/(1+10**(7.2-x)),nombre:'$\\mathrm{HPO_4^{2-}}$, en % del total'}],marcas:[{x:7.2,y:50,texto:'pH = pKa'}]}),pie:'El tampón de fosfato funciona bien donde la curva es empinada, entre 6,2 y 8,2.'},
r`Un tampón es útil a menos de un punto de su $\mathrm pK_a$. El de fosfato, con 7,2, trabaja dentro de las células. El de la sangre es el de bicarbonato.`]},
{t:'Ósmosis',p:[
'Si una membrana deja pasar el agua y no los solutos, el agua va hacia donde hay más partículas disueltas. Lo que cuenta es el número de partículas y no su tamaño. Un mol de NaCl da dos moles de iones, y se dice que su **osmolaridad** es el doble de su concentración.',
{f:r`\pi=i\,c\,R\,T`},
{tabla:{cab:['Medio','Respecto a la célula','Célula animal','Célula vegetal'],filas:[['Hipotónico','Menos solutos','Se hincha y puede estallar','Se hincha hasta que la pared la frena: turgencia'],['Isotónico','Igual','No cambia','Queda fláccida'],['Hipertónico','Más solutos','Se arruga','La membrana se separa de la pared: plasmólisis']]}},
'El suero fisiológico lleva 9 gramos de NaCl por litro, unos 300 miliosmoles, lo mismo que el plasma.']}],
carrera:[
{t:'El tampón abierto de la sangre',p:[
r`El par $\mathrm{CO_2/HCO_3^-}$ tiene un $\mathrm pK_a$ aparente de 6,1, a más de un punto del pH de la sangre. En un recipiente cerrado sería mal tampón. Funciona porque está **abierto**: los pulmones fijan la presión de $\mathrm{CO_2}$ y los riñones, el bicarbonato.`,
{f:r`\mathrm{pH}=6,1+\log\frac{[\mathrm{HCO_3^-}]}{0,03\;p_{\mathrm{CO_2}}}`},
r`Aquí el bicarbonato va en mmol/L y la presión, en mmHg. Con 24 y 40 sale 7,40. Si entra ácido, el bicarbonato lo neutraliza y el $\mathrm{CO_2}$ que se forma se espira, en lugar de acumularse. Si se respira poco, sube $p_{\mathrm{CO_2}}$ y baja el pH: **acidosis respiratoria** ([[B11.05]]).`]},
{t:'El efecto hidrófobo es cosa del agua',p:[
r`El aceite y el agua no se mezclan, pero no porque se repelan. Alrededor de una cadena apolar el agua forma una capa en la que cada molécula tiene menos orientaciones posibles si quiere conservar sus enlaces de hidrógeno. A 25 °C el coste es sobre todo de **entropía**. Al juntarse las cadenas, parte de esa agua queda libre.`,
r`La energía libre de transferir un grupo $\mathrm{-CH_2-}$ del agua a un medio apolar es de unos $-3\ud{kJ/mol}$, y es proporcional a la superficie que se esconde. Es la fuerza principal que cierra las membranas ([[B01.03]]) y pliega las proteínas ([[B01.05]]). Con la temperatura crece hasta cierto punto, porque su parte de entropía pesa más. Por eso algunas proteínas se despliegan también en frío.`]},
{t:'El agua dentro de la célula',p:[
r`Dentro de una célula, las macromoléculas ocupan entre el 20 y el 30 % del volumen. Ese **apiñamiento** reduce el sitio disponible y favorece las formas compactas y la unión entre moléculas. La primera capa de agua que rodea una proteína se mueve unas pocas veces más despacio que el resto, y algunas moléculas quedan fijas en huecos y participan en la catálisis.`,
r`Los protones se desplazan por el agua mucho más deprisa que cualquier otro ion. No viaja el mismo protón: salta de una molécula a la siguiente por la red de enlaces de hidrógeno, el **mecanismo de Grotthuss**. Las proteínas lo aprovechan con hileras de agua en sus canales de protones.`]}]},
formulas:[
{n:'pH',f:r`\mathrm{pH}=-\log[\mathrm{H^+}]`,d:'Concentración en mol/L. En rigor se usa la actividad. A 25 °C el agua pura tiene pH 7, y a 37 °C, 6,8.'},
{n:'Henderson-Hasselbalch',f:r`\mathrm{pH}=\mathrm pK_a+\log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`,d:r`Vale si las dos formas abundan mucho más que los $\mathrm{H^+}$ libres.`},
{n:'Presión osmótica',f:r`\pi=icRT`,d:r`En pascales, con $c$ en $\mathrm{mol/m^3}$ y $T$ en kelvin. $i$ es el número de partículas por fórmula. Para disoluciones diluidas.`},
{n:'Calor para calentar',f:r`Q=m\,c_e\,\Delta T`,d:r`$c_e=4180\ud{J/(kg\,K)}$ para el agua líquida.`}],
ejemplo:{t:'Un tampón que recibe ácido',p:[
'A 100 mL de tampón de fosfato 50 mM a pH 7,2, igual a su pKa, se le añade 1 mL de HCl 1 M. ¿Qué pH queda? ¿Y si fuera agua pura?',
{pasos:[
['Cantidades al principio',r`Hay $0,1\cdot50=5\ud{mmol}$ de fosfato. A pH igual al $\mathrm pK_a$, la mitad de cada forma: $2,5\ud{mmol}$ de $\mathrm{HPO_4^{2-}}$ y $2,5$ de $\mathrm{H_2PO_4^-}$.`],
['Lo que hace el ácido',r`Llega $1\ud{mmol}$ de $\mathrm{H^+}$. La base baja a $1,5$ y el ácido sube a $3,5\ud{mmol}$.`],
['pH del tampón',r`$7,2+\log\frac{1,5}{3,5}=6,83$.`],
['En agua pura',r`$1\ud{mmol}$ en $101\ud{mL}$ son $9,9\ud{mM}$, y el pH es $2,0$.`]]}],
fin:['Comprobación: el pH ha bajado 0,37 con tampón y 5 sin él. El cociente usa cantidades en lugar de concentraciones porque las dos formas están en el mismo volumen.'],
comprueba:[['7.2+ln(1.5/3.5)/ln(10)',6.83,''],['1[mmol]/(101[mL])',9.9,'mM'],['-ln(9.9e-3)/ln(10)',2.004,''],['6.1+ln(24/(0.03*40))/ln(10)',7.4,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuánto calor, en kilojulios, hace falta para calentar 2 kg de agua de 20 a 37 °C? Usa $c_e=4180\ud{J/(kg\,K)}$.`,calc:'2[kg]*4180[J/kg/K]*17[K]',r:142,u:'kJ',pista:'Masa por calor específico por diferencia de temperatura.',sol:r`$2\cdot4180\cdot17=142\,120\ud{J}\approx142\ud{kJ}$.`},
{nivel:'base',p:r`Una disolución tiene $[\mathrm{H^+}]=2,5\cdot10^{-4}\ud{mol/L}$. ¿Cuál es su pH?`,calc:'-ln(2.5e-4)/ln(10)',r:3.6,u:'',pista:'Cambia de signo el logaritmo decimal.',sol:r`$-\log(2,5\cdot10^{-4})=3,6$. Es ácida, como un zumo de naranja.`},
{nivel:'intermedio',p:'¿Qué osmolaridad tiene un suero con 9 g/L de NaCl (58,44 g/mol)? Dala en milimoles de partículas por litro.',calc:'2*9[g/L]/(58.44[g/mol])',r:308,u:'mM',pista:'Cada NaCl da dos iones.',sol:r`$\frac{9}{58,44}=0,154\ud{M}$. Por dos, $0,308\ud{M}=308\ud{mM}$.`},
{nivel:'intermedio',p:'Al evaporarse a la temperatura de la piel, cada kilogramo de sudor se lleva unos 2420 kJ. ¿Cuántos kilojulios elimina medio litro?',calc:'0.5[kg]*2420[kJ/kg]',r:1210,u:'kJ',pista:'Medio litro de sudor pesa medio kilo.',sol:r`$0,5\cdot2420=1210\ud{kJ}$. Sin evaporación, ese calor subiría unos 5 °C la temperatura de una persona de 70 kg.`},
{nivel:'carrera',p:r`Una persona tiene 15 mmol/L de bicarbonato y $p_{\mathrm{CO_2}}=30\ud{mmHg}$. ¿Qué pH tiene su sangre?`,calc:'6.1+ln(15/(0.03*30))/ln(10)',r:7.32,u:'',tol:.002,pista:r`Usa la ecuación del tampón abierto, con $\mathrm pK_a=6,1$.`,sol:r`$6,1+\log\frac{15}{0,9}=6,1+1,22=7,32$. El bicarbonato está bajo y la persona respira más para compensar: es una acidosis metabólica.`},
{nivel:'carrera',p:r`¿Qué presión osmótica, en kilopascales, tendría una disolución ideal con 310 mol de partículas por metro cúbico a 37 °C (310 K)? $R=8,314\ud{J/(mol\,K)}$.`,calc:'310[mol/m^3]*8.314[J/mol/K]*310[K]',r:799,u:'kPa',pista:r`La cifra de partículas ya incluye $i$.`,sol:r`$310\cdot8,314\cdot310=799\,000\ud{Pa}=799\ud{kPa}$, casi ocho atmósferas. Por eso un glóbulo rojo estalla en agua pura.`}],
errores:[
['Creer que el enlace de hidrógeno es el que une H y O dentro de la molécula','Ese es covalente. El de hidrógeno une moléculas distintas, o partes distintas de una molécula grande.'],
['Decir que el pH 5 es un poco más ácido que el 6','Tiene diez veces más iones hidrógeno.'],
['Pensar que en la ósmosis se mueven los solutos','Se mueve el agua. Los solutos no pueden atravesar la membrana.']],
test:[
['base','¿Qué hace que el agua sea polar?',['Que tiene tres átomos','Que el oxígeno atrae más los electrones','Que conduce la electricidad cuando lleva sales'],1,'Además, la forma en V impide que los dos dipolos se cancelen.'],
['base','¿Por qué sudar enfría?',['Porque el sudor sale frío','Porque el agua tapa los poros y corta el paso del calor','Porque evaporar agua consume mucho calor'],2,'El calor sale de la piel.'],
['base','Una disolución pasa de pH 8 a pH 6. ¿Cuánto cambia su concentración de iones hidrógeno?',['Se multiplica por 100','Se multiplica por 2','Se divide entre 100'],0,'Son dos puntos, dos factores de diez.'],
['intermedio',r`¿Cuándo resiste mejor un tampón los cambios de pH?`,[r`A pH 7`,r`A pH igual a su $\mathrm pK_a$`,'Cuando solo queda la forma ácida'],1,'Ahí tiene la misma cantidad de las dos formas.'],
['intermedio','Pones un glóbulo rojo en agua destilada. ¿Qué ocurre?',['Se arruga','No cambia','Se hincha y estalla'],2,'El medio es hipotónico y no hay pared que lo proteja.'],
['intermedio','¿Qué tiene más presión osmótica, a igual concentración molar?',['El cloruro de calcio','La glucosa','El cloruro de sodio'],0,r`$\mathrm{CaCl_2}$ da tres partículas por fórmula.`],
['carrera','¿Por qué el bicarbonato regula bien el pH de la sangre?',['Porque su pKa es 7,4','Porque es muy concentrado en la sangre','Porque el sistema está abierto al aire'],2,'Los pulmones retiran el dióxido de carbono que se forma.'],
['carrera','A 25 °C, ¿qué favorece que dos cadenas apolares se junten en agua?',['El aumento de entropía del agua','Una fuerte atracción entre ellas','La carga de las cadenas'],0,'Se libera agua que estaba ordenada a su alrededor.'],
['carrera','Una persona contiene la respiración. ¿Qué le pasa a su sangre?',['Se vuelve más básica','Se vuelve más ácida','Pierde bicarbonato'],1,r`Sube $p_{\mathrm{CO_2}}$ y baja el pH.`]],
resumen:['El agua es polar y forma enlaces de hidrógeno. De ahí salen sus propiedades térmicas y su poder disolvente.','El pH es una escala logarítmica. Un tampón lo mantiene estable cerca de su pKa.','El agua pasa por ósmosis hacia donde hay más partículas disueltas.','El efecto hidrófobo, que ordena membranas y proteínas, se debe sobre todo a la entropía del agua.'],
fuentes:[BIO('2.2','Water','2-2-water'),ANA('26.4','Acid-Base Balance','26-4-acid-base-balance'),wiki('Molécula de agua','Mol%C3%A9cula_de_agua'),wiki('Ósmosis','%C3%93smosis')]
})

ampliar('B01.02',{
minutos:60,
pregunta:'La patata y el algodón están hechos de glucosa. ¿Por qué solo te puedes comer una?',
clave:r`Porque importa **cómo** se unen las piezas. En el almidón de la patata, las glucosas se enganchan con enlaces $\alpha$, que tus enzimas cortan. En la celulosa del algodón son enlaces $\beta$, que forman fibras rectas que no podemos digerir. Los **glúcidos** dan energía, forman estructuras y sirven de señal en la superficie de las células.`,
objetivos:['Clasificar los glúcidos por su tamaño y sus grupos funcionales.','Distinguir los enlaces alfa y beta y sus consecuencias.','Contar estereoisómeros e interpretar el cierre en anillo.','Explicar por qué las células guardan glucosa en forma de polímero.'],
requiere:['B01.01'],
abre:['B01.03','B01.07','B03.06','B11.07'],
matematicas:[
{t:'Contar combinaciones',p:[
r`Si hay que tomar varias decisiones independientes, el número total de resultados es el producto de las opciones de cada una. Con dos opciones y cuatro decisiones hay $2\cdot2\cdot2\cdot2=2^4=16$ resultados.`]},
{nivel:'intermedio',t:'Media ponderada',p:[
r`Si una mezcla tiene una fracción $x$ de una forma que vale $a$ y el resto, $1-x$, de otra que vale $b$, el valor de la mezcla es $m=xa+(1-x)b$. Al despejar, $x=\frac{m-b}{a-b}$.`]}],
niveles:{
base:[
{t:'Piezas pequeñas: los azúcares',p:[
'Los glúcidos tienen carbono, hidrógeno y oxígeno. Los más simples son los **monosacáridos**, con entre tres y siete carbonos. Son dulces y se disuelven bien, porque tienen muchos grupos –OH que forman enlaces de hidrógeno con el agua.',
{tabla:{cab:['Monosacárido','Carbonos','Dónde está'],filas:[['Glucosa','6','Sangre, miel. Es el combustible de casi todas las células'],['Fructosa','6','Fruta y miel'],['Galactosa','6','Parte del azúcar de la leche'],['Ribosa','5','ARN y ATP'],['Desoxirribosa','5','ADN']]}},
'Dos monosacáridos unidos forman un **disacárido**. La sacarosa del azúcar de mesa es glucosa con fructosa. La lactosa de la leche, glucosa con galactosa. Al unirse sueltan una molécula de agua, y al digerirlos se vuelve a gastar.']},
{t:'Cadenas largas: los polisacáridos',p:[
{tabla:{cab:['Polisacárido','Enlace','Función'],filas:[['Almidón','Alfa','Reserva de las plantas'],['Glucógeno','Alfa, muy ramificado','Reserva de los animales, en el hígado y el músculo'],['Celulosa','Beta','Pared de las células vegetales'],['Quitina','Beta, con nitrógeno','Esqueleto de insectos y pared de hongos']]}},
'El almidón y la celulosa solo se distinguen en la orientación de un enlace. Las vacas y las termitas aprovechan la celulosa gracias a los microbios de su tubo digestivo. Para nosotros es **fibra**, que no alimenta pero ayuda al tránsito intestinal.',
r`Un gramo de glúcidos digeribles da unos $17\ud{kJ}$, o 4 kilocalorías.`]}],
intermedio:[
{t:'Aldosas, cetosas y formas espejo',p:[
r`Un monosacárido es una cadena con un –OH en cada carbono menos en uno, que lleva un doble enlace con el oxígeno. Si ese carbono está en el extremo es una **aldosa**, como la glucosa. Si está en medio, una **cetosa**, como la fructosa.`,
r`Un carbono unido a cuatro grupos distintos es **asimétrico** y tiene dos disposiciones posibles, que son imágenes en el espejo. Con $n$ de ellos hay hasta $2^n$ estereoisómeros. La serie D o L la decide el carbono asimétrico más alejado del grupo carbonilo. En los seres vivos casi todos los azúcares son D.`,
r`La glucosa y la galactosa solo se diferencian en la posición de un –OH, en el carbono 4. Se llaman **epímeros**. Para una enzima son moléculas distintas.`]},
{t:'El anillo y el carbono anomérico',p:[
r`En agua, más del 99 % de la glucosa está cerrada en un anillo de seis átomos. El carbono 1 pasa a ser asimétrico y aparecen dos formas: $\alpha$, con su –OH hacia abajo en la representación habitual, y $\beta$, hacia arriba. Se convierten una en otra pasando por la cadena abierta. Es la **mutarrotación**.`,
{f:r`\alpha\text{-glucosa}\;(36\,\%)\rightleftharpoons\text{abierta}\rightleftharpoons\beta\text{-glucosa}\;(64\,\%)`},
r`El **enlace glucosídico** une ese carbono 1 con un –OH de otro azúcar y lo fija en una de las dos formas. Se nombra con la forma y los carbonos: el almidón tiene enlaces $\alpha(1\to4)$ y, en las ramas, $\alpha(1\to6)$. La celulosa, $\beta(1\to4)$.`,
'Con enlaces beta cada glucosa está girada media vuelta respecto a la anterior. La cadena sale recta, y muchas cadenas paralelas se unen con enlaces de hidrógeno en microfibrillas tan resistentes a la tracción como el acero, a igual peso. Con enlaces alfa la cadena se curva en hélice y queda accesible a las enzimas.']}],
carrera:[
{t:'Por qué guardar polímeros',p:[
r`La presión osmótica depende del número de partículas ([[B01.01]]). Un hepatocito puede tener glucógeno equivalente a una concentración de $0,4\ud{M}$ de glucosa. Si estuviera suelta, añadiría $1\ud{MPa}$ de presión osmótica y la célula estallaría. En forma de glucógeno, la concentración de partículas es de unos $0,01\ud{\mu M}$.`,
r`La ramificación, cada 8 a 12 glucosas, da muchos extremos. La enzima que libera glucosa trabaja por los extremos no reductores, así que muchas ramas significan movilizar muy deprisa. Con más ramas aún no cabrían las enzimas. El tamaño real, unas 55 000 glucosas en doce capas, está cerca del óptimo entre densidad y acceso.`]},
{t:'El código de los azúcares',p:[
r`Dos aminoácidos iguales se unen de una sola forma. Dos glucosas, de once, porque pueden usar varios –OH y las dos orientaciones. Con pocas piezas hay una variedad enorme, y las células la usan como etiqueta. Los **glucolípidos** y las **glucoproteínas** forman en la cara externa de la membrana una capa llamada glucocálix.`,
{lista:['Los grupos sanguíneos A y B se distinguen en un solo azúcar: N-acetilgalactosamina en A y galactosa en B. En el grupo O falta.','Las **lectinas** son proteínas que reconocen azúcares. Las selectinas frenan a los leucocitos sobre la pared del vaso inflamado ([[B07.02]]).','La hemaglutinina de la gripe se une al ácido siálico. El enlace que prefiere, 2,6 en humanos y 2,3 en aves, es una de las barreras entre especies.']}]},
{t:'Glucosaminoglucanos y peptidoglucano',p:[
r`La matriz entre las células animales tiene cadenas largas de disacáridos con carga negativa, como el ácido hialurónico o el condroitín sulfato. Las cargas atraen cationes y estos, agua. En el cartílago, el conjunto actúa como un cojín a presión que resiste la compresión, sujeto por el colágeno, que resiste la tracción.`,
r`La pared de las bacterias es una malla de **peptidoglucano**: cadenas $\beta(1\to4)$ unidas por péptidos cortos. La lisozima de las lágrimas corta las cadenas y la penicilina impide que se cierren los puentes ([[B06.10]]). Como los animales no tenemos esa molécula, es una buena diana.`]}]},
formulas:[
{n:'Fórmula general de un monosacárido',f:r`(\mathrm{CH_2O})_n`,d:r`$n$ entre 3 y 7. La desoxirribosa y los azúcares modificados no la cumplen.`},
{n:'Unión de monosacáridos',f:r`\mathrm{C_6H_{12}O_6}+\mathrm{C_6H_{12}O_6}\rightleftharpoons\mathrm{C_{12}H_{22}O_{11}}+\mathrm{H_2O}`,d:r`Hacia la derecha es una condensación y necesita energía. Hacia la izquierda, una hidrólisis.`},
{n:'Número máximo de estereoisómeros',f:r`N=2^{n}`,d:r`$n$ es el número de carbonos asimétricos. Puede haber menos si la molécula tiene simetría interna.`},
{n:'Masa de una cadena',f:r`M=n\cdot162,14+18,02\ud{g/mol}`,d:r`Para $n$ glucosas unidas: cada una pierde un agua, $180,16-18,02$, y los extremos suman una.`}],
ejemplo:{t:'El muro del maratón',p:[
r`Una corredora de 60 kg lleva 400 g de glucógeno muscular y 100 g en el hígado. Correr gasta unos $4,2\ud{kJ}$ por kilogramo y kilómetro. Si solo quemara glucosa, a $2805\ud{kJ/mol}$, ¿cuántos kilómetros aguantaría?`,
{pasos:[
['Moles de glucosa',r`Cada unidad del polímero pesa $162,14\ud{g/mol}$: $\frac{500}{162,14}=3,08\ud{mol}$.`],
['Energía disponible',r`$3,08\cdot2805=8650\ud{kJ}$.`],
['Gasto por kilómetro',r`$4,2\cdot60=252\ud{kJ}$.`],
['Distancia',r`$\frac{8650}{252}=34\ud{km}$.`]]}],
fin:['Es cerca del kilómetro 30 al 35 donde muchos corredores «chocan con el muro». En la práctica también se quema grasa, que alarga las reservas, y el glucógeno de los músculos que no trabajan no se puede aprovechar.'],
comprueba:[['500[g]/(162.14[g/mol])',3.084,'mol'],['500[g]/(162.14[g/mol])*2805[kJ/mol]',8650,'kJ'],['500[g]/(162.14[g/mol])*2805[kJ/mol]/(4.2[kJ/kg/km]*60[kg])',34.3,'km'],['400[mol/m^3]*8.314[J/mol/K]*310[K]',1.03,'MPa']]},
ejercicios:[
{nivel:'base',p:'¿Cuánta energía dan 50 g de glúcidos digeribles, a 17 kJ por gramo?',calc:'50[g]*17[kJ/g]',r:850,u:'kJ',pista:'Multiplica.',sol:r`$50\cdot17=850\ud{kJ}$, unas 200 kilocalorías.`},
{nivel:'base',p:'La glucosa pesa 180,16 g/mol y el agua, 18,02. ¿Cuánto pesa la maltosa, formada por dos glucosas?',calc:'2*180.16[g/mol]-18.02[g/mol]',r:342.3,u:'g/mol',pista:'Al unirse pierden una molécula de agua.',sol:r`$2\cdot180,16-18,02=342,3\ud{g/mol}$.`},
{nivel:'intermedio',p:'La glucosa abierta tiene cuatro carbonos asimétricos. ¿Cuántos estereoisómeros tiene una aldosa de seis carbonos?',calc:'2^4',r:16,u:'',pista:'Dos disposiciones por cada uno.',sol:r`$2^4=16$: ocho de la serie D y ocho de la L.`},
{nivel:'intermedio',p:'Un análisis da 90 mg de glucosa por decilitro de sangre. ¿Cuántos milimoles por litro son? (180,16 g/mol)',calc:'90[mg/dL]/(180.16[g/mol])',r:5,u:'mM',pista:'90 mg/dL son 0,9 g/L.',sol:r`$\frac{0,9}{180,16}=0,0050\ud{mol/L}=5\ud{mM}$.`},
{nivel:'carrera',p:r`La forma $\alpha$ de la glucosa gira la luz polarizada $112,2^\circ$ y la $\beta$, $18,7^\circ$. En equilibrio la disolución gira $52,7^\circ$. ¿Qué porcentaje hay de forma $\beta$?`,calc:'(112.2-52.7)/(112.2-18.7)',r:63.6,u:'%',pista:'El giro de la mezcla es la media ponderada.',sol:r`$x_\beta=\frac{112,2-52,7}{112,2-18,7}=\frac{59,5}{93,5}=63,6\ud{\%}$. Es más estable porque todos sus grupos voluminosos quedan hacia fuera del anillo.`},
{nivel:'carrera',p:r`Un glucógeno de 55 000 glucosas, ¿qué masa molar tiene en miles de kilogramos por mol (es decir, en millones de dalton)? Desprecia los extremos y usa 162,14 g/mol.`,calc:'55000*162.14[g/mol]/(1000[kg/mol])',r:8.92,u:'',pista:'Masa de una unidad por número de unidades.',sol:r`$55\,000\cdot162,14=8,92\cdot10^6\ud{g/mol}$, es decir, 8,92 millones de dalton.`}],
errores:[
['Decir que la fibra no se digiere porque no tiene energía','Tiene la misma que el almidón. Nos falta la enzima que corta sus enlaces.'],
['Confundir D y L con el sentido en que gira la luz','D y L indican la disposición de un carbono. La D-fructosa gira la luz hacia la izquierda.'],
['Sumar las masas de dos azúcares para tener la del disacárido','Hay que restar una molécula de agua por cada enlace.']],
test:[
['base','¿Qué polisacárido guarda glucosa en el hígado?',['La celulosa','El glucógeno','El almidón'],1,'El almidón es la reserva de las plantas.'],
['base','¿De qué está hecho el azúcar de mesa?',['De glucosa y fructosa','De dos glucosas','De glucosa y galactosa'],0,'Es la sacarosa.'],
['base','¿Por qué no podemos digerir la celulosa?',['Porque no tiene energía','Porque el estómago la destruye antes de absorberla','Porque no tenemos la enzima que corta sus enlaces'],2,'Los enlaces beta necesitan celulasa.'],
['intermedio','¿Qué son la glucosa y la galactosa entre sí?',['Imágenes en el espejo','Epímeros','Una aldosa y una cetosa'],1,'Se distinguen en un solo carbono, el 4.'],
['intermedio',r`¿Qué enlace hay en los puntos de ramificación del glucógeno?`,[r`$\beta(1\to4)$`,r`$\alpha(1\to4)$`,r`$\alpha(1\to6)$`],2,r`El tramo lineal tiene enlaces $\alpha(1\to4)$.`],
['intermedio','¿Qué cambia entre la glucosa alfa y la beta?',['La posición del –OH del carbono 1','El número de carbonos','La serie, D o L'],0,'Es el carbono anomérico.'],
['carrera','¿Qué ventaja osmótica tiene guardar glucosa como glucógeno?',['Atrae menos calor','Hay muchas menos partículas','Pesa menos'],1,'La presión osmótica depende del número de partículas.'],
['carrera','¿En qué se diferencian los grupos sanguíneos A y B?',['En una proteína del plasma','En el hierro de la hemoglobina','En un azúcar de la superficie'],2,'Uno lleva N-acetilgalactosamina y el otro, galactosa.'],
['carrera','¿Por qué el cartílago resiste la compresión?',['Sus azúcares con carga retienen agua','Contiene celulosa','Está mineralizado, como el hueso compacto'],0,'Las cargas negativas atraen cationes y, con ellos, agua.']],
resumen:['Los glúcidos van de los monosacáridos, como la glucosa, a polímeros de miles de unidades.','El enlace alfa da reservas digeribles, y el beta, fibras resistentes.','La glucosa se cierra en un anillo con dos formas, alfa y beta, que se convierten una en otra.','Guardar glucosa como polímero evita problemas de presión osmótica.','Los azúcares de la superficie sirven para reconocer células.'],
fuentes:[BIO('3.2','Carbohydrates','3-2-carbohydrates'),MIC('7.2','Carbohydrates','7-2-carbohydrates'),wiki('Glúcido','Gl%C3%BAcido'),wiki('Polisacárido','Polisac%C3%A1rido')]
})

ampliar('B01.03',{
minutos:60,
pregunta:'¿Por qué un camello guarda grasa en la joroba y no agua?',
clave:r`Porque la grasa es la forma más ligera de llevar energía: más del doble por gramo que los glúcidos, y sin agua pegada. Los **lípidos** no se definen por su forma sino por una propiedad: no se disuelven en agua. Unos son reserva, otros forman las **membranas** de todas las células y otros son hormonas y vitaminas.`,
objetivos:['Reconocer los tipos principales de lípidos y su función.','Relacionar las insaturaciones con el punto de fusión.','Predecir si un lípido forma micelas o bicapas.','Calcular cuántos lípidos hay en una membrana.'],
requiere:['B01.01','B01.02'],
abre:['B01.09','B03.03','B11.02'],
matematicas:[
{t:'Superficie de una esfera',p:[
r`Una esfera de diámetro $d$ tiene una superficie $\pi d^2$ y un volumen $\frac{\pi d^3}{6}$. Si el diámetro se duplica, la superficie se multiplica por 4 y el volumen, por 8. Una célula tiene más o menos superficie por unidad de volumen según su tamaño.`]}],
niveles:{
base:[
{t:'Ácidos grasos y grasas',p:[
'Un **ácido graso** es una cadena larga de carbonos, casi siempre un número par entre 14 y 22, con un grupo ácido en un extremo. La cadena no se mezcla con el agua. Tres ácidos grasos unidos a una molécula de **glicerol** forman un **triglicérido**: las grasas y los aceites.',
{lista:['**Saturado**: sin dobles enlaces. La cadena es recta, se empaqueta bien y la grasa es sólida, como la mantequilla.','**Insaturado**: con uno o más dobles enlaces. Cada uno tuerce la cadena, se empaqueta mal y la grasa es líquida, como el aceite de oliva.']},
r`Un gramo de grasa da unos $37\ud{kJ}$, frente a los 17 de los glúcidos. El glucógeno, además, se guarda con dos o tres veces su peso en agua. Llevar las reservas de una persona en forma de glucógeno supondría decenas de kilos más.`]},
{t:'Los lípidos de las membranas',p:[
'Un **fosfolípido** tiene dos colas apolares y una cabeza con fosfato, que sí se lleva bien con el agua. Se llama **anfipático** por tener las dos partes. En agua, las colas se esconden unas junto a otras y las cabezas miran fuera. El resultado es una **bicapa**, la base de todas las membranas.',
'El **colesterol** es un esteroide, con cuatro anillos. Está en las membranas animales y de él salen las sales biliares, la vitamina D y hormonas como el cortisol, la testosterona y los estrógenos.',
'Otros lípidos son las ceras, que impermeabilizan hojas y plumas, y los carotenoides, que dan color a la zanahoria y de los que sale la vitamina A.']}],
intermedio:[
{t:'Longitud, dobles enlaces y fusión',p:[
r`Se escriben con dos números, carbonos y dobles enlaces. El ácido oleico es 18:1.`,
{tabla:{cab:['Ácido graso','Símbolo','Punto de fusión'],filas:[['Palmítico','16:0','63 °C'],['Esteárico','18:0','70 °C'],['Oleico','18:1 cis','13 °C'],['Linoleico (omega-6)','18:2 cis','−5 °C'],['Linolénico (omega-3)','18:3 cis','−11 °C']]}},
r`Más carbonos significan más contactos y mayor punto de fusión. Los dobles enlaces naturales son casi todos *cis*, con un codo de unos $30^\circ$. Los *trans*, que aparecen al hidrogenar aceites de forma parcial, son rectos y se comportan como saturados. Aumentan el riesgo cardiovascular.`,
'Omega-3 y omega-6 indican la distancia del primer doble enlace al extremo metilo de la cadena. No podemos fabricarlos, porque nos faltan las enzimas que ponen dobles enlaces más allá del carbono 9. Por eso son **esenciales**.']},
{t:'La saponificación',p:[
r`Con una base fuerte, un triglicérido se rompe en glicerol y tres sales de ácido graso, que son jabón:`,
{f:r`\text{triglicérido}+3\,\mathrm{KOH}\to\text{glicerol}+3\,\text{jabón}`},
r`El jabón tiene una sola cola y forma **micelas**, bolitas con las colas dentro, donde se disuelve la suciedad grasa. Los miligramos de KOH que consume un gramo de grasa se llaman índice de saponificación. Cuanto más cortas son las cadenas, mayor es, porque hay más moléculas por gramo.`,
'Los esteroides y los terpenos no tienen enlaces éster con ácidos grasos y no se saponifican. Esa diferencia clasifica los lípidos en dos grandes grupos.']}],
carrera:[
{t:'La forma manda: el parámetro de empaquetamiento',p:[
r`Que un anfipático forme micelas o bicapas depende de su geometría. Se compara el volumen de las colas, $v$, con el área que ocupa la cabeza, $a_0$, y la longitud máxima de la cola, $l_c$:`,
{f:r`p=\frac{v}{a_0\,l_c}`},
{tabla:{cab:['Valor de p','Forma de la molécula','Estructura'],filas:[['Menor que 1/3','Cono','Micela esférica'],['De 1/3 a 1/2','Cono truncado','Micela cilíndrica'],['De 1/2 a 1','Casi un cilindro','Bicapa y vesículas'],['Mayor que 1','Cono invertido','Fases invertidas']]}},
r`Para una cola saturada de $n$ carbonos, Tanford propuso $l_c=0,154+0,1265n$ nanómetros y $v=0,0274+0,0269n$ nanómetros cúbicos. Con dos colas, $v$ se duplica y $l_c$ no. Por eso los fosfolípidos forman bicapas y los detergentes, micelas. Los lípidos cónicos, como la fosfatidiletanolamina, ayudan a curvar la membrana cuando se fusionan vesículas.`]},
{t:'Cooperatividad y concentración crítica',p:[
r`Las micelas aparecen de golpe al superar la **concentración micelar crítica** (CMC). Por debajo, las moléculas van sueltas. Por encima, todo lo que se añade va a las micelas. Con el detergente SDS en agua es de unos $8\ud{mM}$. En un fosfolípido de dos colas de 16 carbonos ronda los $10^{-10}\ud{M}$: a efectos prácticos, ninguna molécula deja la membrana.`,
r`La relación entre las dos cifras sale del efecto hidrófobo. Cada $\mathrm{CH_2}$ que se añade baja la energía libre unos $3\ud{kJ/mol}$, y la CMC depende de forma exponencial de ella. Por eso basta alargar la cola para que la CMC caiga varios órdenes de magnitud.`]},
{t:'Lípidos que avisan',p:[
r`Una membrana es también un almacén de señales. La fosfolipasa C corta un lípido minoritario, el PIP₂, y da dos mensajeros: IP₃, que libera calcio, y diacilglicerol, que activa una cinasa ([[B03.09]]). Del ácido araquidónico, 20:4, salen las prostaglandinas y los leucotrienos, que median en la inflamación. El ibuprofeno y la aspirina bloquean la ciclooxigenasa, la primera enzima de una de esas rutas.`,
r`Las dos caras de la membrana tienen lípidos distintos. La fosfatidilserina está casi toda dentro. Cuando aparece fuera, marca a la célula para que la retiren los fagocitos ([[B03.10]]).`]}]},
formulas:[
{n:'Hidrógenos de un ácido graso',f:r`\mathrm{C}_n\mathrm{H}_{2n-2d}\mathrm{O_2}`,d:r`$n$ carbonos y $d$ dobles enlaces entre carbonos.`},
{n:'Índice de saponificación',f:r`I_s=\frac{3\cdot56\,110}{M}`,d:r`Miligramos de KOH por gramo de grasa. $M$ es la masa molar del triglicérido, en g/mol.`},
{n:'Parámetro de empaquetamiento',f:r`p=\frac{v}{a_0l_c}`,d:r`Sin unidades. $v$ es el volumen de las colas, $a_0$ el área por cabeza y $l_c$ la longitud máxima de la cola.`},
{n:'Lípidos de una bicapa',f:r`N=\frac{2A}{a_0}`,d:r`$A$ es la superficie de la membrana. El 2 cuenta las dos capas. Hay que descontar lo que ocupan las proteínas.`}],
ejemplo:{t:'Los lípidos que envuelven una célula',p:[
r`Una célula esférica de $20\ud{\mu m}$ de diámetro tiene una membrana lisa. Si cada fosfolípido ocupa $0,65\ud{nm^2}$ y pesa $750\ud{g/mol}$, ¿cuántos hay y cuánto pesan? No tengas en cuenta las proteínas.`,
{pasos:[
['Superficie',r`$\pi d^2=\pi\cdot20^2=1257\ud{\mu m^2}$.`],
['En nanómetros cuadrados',r`$1\ud{\mu m^2}=10^6\ud{nm^2}$, así que son $1,257\cdot10^9\ud{nm^2}$.`],
['Número de lípidos',r`Hay dos capas: $\frac{2\cdot1,257\cdot10^9}{0,65}=3,9\cdot10^9$.`],
['Masa',r`$\frac{3,9\cdot10^9}{6,022\cdot10^{23}}\cdot750=4,8\cdot10^{-12}\ud{g}$, unos $5\ud{pg}$.`]]}],
fin:['Comprobación: la célula entera pesa unos 4000 pg. Su membrana externa es alrededor de una milésima parte. Las membranas internas suman varias veces más superficie. Gorter y Grendel hicieron la cuenta al revés en 1925: extrajeron los lípidos de glóbulos rojos, midieron cuánto ocupaban en una sola capa y obtuvieron el doble de la superficie de las células. Así propusieron la bicapa.'],
comprueba:[['pi*(20[μm])^2',1257,'μm^2'],['2*pi*(20[μm])^2/(0.65[nm^2])/1e9',3.87,''],['2*pi*(20[μm])^2/(0.65[nm^2])/(6.022e23[mol^-1])*750[g/mol]',4.82,'pg']]},
ejercicios:[
{nivel:'base',p:'¿Cuánta energía dan 20 g de aceite, a 37 kJ por gramo?',calc:'20[g]*37[kJ/g]',r:740,u:'kJ',pista:'Masa por energía de cada gramo.',sol:r`$20\cdot37=740\ud{kJ}$, unas 180 kilocalorías en dos cucharadas.`},
{nivel:'base',p:'¿Cuántos gramos de glúcidos (17 kJ/g) dan la misma energía que 10 g de grasa (37 kJ/g)?',calc:'10[g]*37[kJ/g]/(17[kJ/g])',r:21.8,u:'g',pista:'Calcula la energía de la grasa y divide.',sol:r`$\frac{370}{17}=21,8\ud{g}$, más del doble.`},
{nivel:'intermedio',p:'El ácido linolénico es 18:3. ¿Cuántos átomos de hidrógeno tiene?',calc:'2*18-2*3',r:30,u:'',pista:'Cada doble enlace quita dos hidrógenos al ácido saturado.',sol:r`$2\cdot18-2\cdot3=30$. Su fórmula es $\mathrm{C_{18}H_{30}O_2}$.`},
{nivel:'intermedio',p:'La tripalmitina pesa 807,3 g/mol. ¿Cuántos miligramos de KOH (56,11 g/mol) hacen falta para saponificar un gramo?',calc:'3*56.11[g/mol]/(807.3[g/mol])',r:208.5,u:'mg/g',pista:'Tres moles de KOH por mol de triglicérido.',sol:r`$\frac{3\cdot56,11}{807,3}=0,2085$ gramos de KOH por gramo, es decir, $208,5\ud{mg/g}$.`},
{nivel:'carrera',p:r`¿Cuánto mide, según Tanford, la cola extendida de un ácido graso con 16 carbonos? Usa $l_c=0,154+0,1265n$, en nanómetros.`,calc:'0.154[nm]+0.1265[nm]*16',r:2.18,u:'nm',pista:r`Sustituye $n=16$.`,sol:r`$0,154+0,1265\cdot16=2,18\ud{nm}$. En una bicapa fluida las colas están dobladas y cada capa mide algo menos, unos 1,5 nm.`},
{nivel:'carrera',p:r`Un detergente tiene una cola de 12 carbonos y su cabeza ocupa $0,62\ud{nm^2}$. Con $v=0,0274+0,0269n$ (en $\mathrm{nm^3}$) y $l_c=0,154+0,1265n$ (en nm), ¿cuánto vale su parámetro de empaquetamiento?`,calc:'(0.0274+0.0269*12)/(0.62*(0.154+0.1265*12))',r:.338,u:'',pista:'Calcula primero el volumen y la longitud.',sol:r`$v=0,350$ y $l_c=1,672$. $p=\frac{0,350}{0,62\cdot1,672}=0,338$, muy cerca de $\tfrac13$: micelas pequeñas y casi esféricas.`}],
errores:[
['Decir que todos los lípidos son grasas','Las grasas son un tipo. El colesterol, las ceras y los fosfolípidos son lípidos y no son triglicéridos.'],
['Pensar que el colesterol es siempre malo','Es imprescindible en las membranas y el cuerpo lo fabrica. El problema es su acumulación en las arterias.'],
['Creer que los lípidos de una membrana están unidos entre sí','Los mantiene juntos el efecto hidrófobo. No hay enlaces covalentes entre ellos y se mueven en su capa.']],
test:[
['base','¿Qué tienen en común todos los lípidos?',['Tienen siempre ácidos grasos','Dan 37 kJ por gramo','No se disuelven bien en agua'],2,'Es lo que los define.'],
['base','¿Por qué el aceite de oliva es líquido?',['Porque tiene agua','Porque tiene dobles enlaces','Porque sus cadenas son saturadas'],1,'Los codos impiden que las cadenas se empaqueten.'],
['base','¿Cómo se colocan los fosfolípidos en agua?',['En doble capa, con las colas dentro','En doble capa, con las cabezas dentro','Disueltos uno a uno'],0,'Las colas evitan el agua.'],
['intermedio','¿Cuál funde a mayor temperatura?',['18:2','18:0','18:1'],1,'Es saturado y se empaqueta mejor.'],
['intermedio','¿Qué da un triglicérido con potasa?',['Colesterol y agua','Tres fosfolípidos','Glicerol y jabón'],2,'Es la saponificación.'],
['intermedio','¿Por qué el ácido linoleico es esencial?',['No sabemos poner ese doble enlace','Se destruye al cocinar','Es el único que da energía'],0,'Hay que tomarlo con la dieta.'],
['carrera',r`Un lípido tiene $p=0,8$. ¿Qué forma?`,['Micelas esféricas','Bicapas','Fases invertidas'],1,'Es casi un cilindro.'],
['carrera','¿Qué pasa al añadir más detergente por encima de la CMC?',['Suben las moléculas sueltas','Precipita','Suben las micelas'],2,'La concentración de moléculas sueltas queda casi fija.'],
['carrera','¿Qué indica la fosfatidilserina en la cara externa?',['Que la célula debe retirarse','Que la célula se divide','Que faltan ácidos grasos en la dieta'],0,'Es una señal para los fagocitos.']],
resumen:['Los lípidos se reúnen por ser insolubles en agua, no por compartir una estructura.','Los triglicéridos guardan más del doble de energía por gramo que los glúcidos.','Los dobles enlaces cis bajan el punto de fusión.','Los fosfolípidos forman bicapas porque son casi cilíndricos.','Algunos lípidos son señales u hormonas.'],
fuentes:[BIO('3.3','Lipids','3-3-lipids'),MIC('7.3','Lipids','7-3-lipids'),wiki('Lípido','L%C3%ADpido'),wiki('Fosfolípido','Fosfol%C3%ADpido')]
})

ampliar('B01.04',{
minutos:60,
pregunta:'¿Cómo pueden salir de solo veinte piezas la seda, los anticuerpos y la insulina?',
clave:r`Porque importa el orden. Una **proteína** es una cadena de **aminoácidos**, y con veinte tipos y cientos de posiciones las combinaciones son casi infinitas. Los veinte comparten el mismo esqueleto y se distinguen en su **cadena lateral**, que puede ser ácida, básica, polar o apolar.`,
objetivos:['Describir un aminoácido y clasificar sus cadenas laterales.','Formar un enlace peptídico y contar residuos y masas.','Calcular la carga y el punto isoeléctrico de un péptido.','Medir la concentración de una proteína con luz ultravioleta.'],
requiere:['B01.01'],
abre:['B01.05','B01.06','B02.06'],
matematicas:[
{t:'Potencias grandes',p:[
r`Con 20 opciones en cada puesto, una cadena de $n$ puestos tiene $20^n$ secuencias. Para pasar a potencias de 10: $20^n=10^{n\log20}=10^{1,30n}$. Con $n=100$ son $10^{130}$, más que los átomos del universo observable, que son unos $10^{80}$.`]},
{nivel:'intermedio',t:'De una ecuación con logaritmo a una fracción',p:[
r`De $\mathrm{pH}-\mathrm pK_a=\log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}$ sale que la fracción que conserva el protón es $\frac{1}{1+10^{\mathrm{pH}-\mathrm pK_a}}$. Si el pH está dos puntos por encima, queda un 1 %. Si está dos por debajo, un 99 %.`]}],
niveles:{
base:[
{t:'La pieza: el aminoácido',p:[
'Un aminoácido tiene un carbono central unido a cuatro cosas: un grupo **amino**, un grupo **ácido**, un hidrógeno y una **cadena lateral**, que se escribe R y es la que cambia.',
{figura:esquema({alto:230,titulo:'Estructura general de un aminoácido',piezas:[['linea',280,120,170,120],['linea',280,120,390,120],['linea',280,120,280,55],['linea',280,120,280,185],['circulo',280,120,24,{relleno:'var(--c1)'}],['texto',280,126,'C'],['texto',130,126,'**H₂N**'],['texto',130,150,'grupo amino'],['texto',440,126,'**COOH**'],['texto',440,150,'grupo ácido'],['texto',280,45,'**H**'],['texto',280,208,'**R** · cadena lateral',{color:'var(--c2)'}]]}),pie:'Al pH de la célula el grupo amino gana un protón y el ácido lo pierde. La molécula tiene las dos cargas a la vez.'},
{tabla:{cab:['Tipo de cadena lateral','Ejemplos','Dónde suele quedar'],filas:[['Apolar','Valina, leucina, fenilalanina','Dentro de la proteína'],['Polar sin carga','Serina, treonina, asparagina','Fuera'],['Ácida, negativa','Aspartato, glutamato','Fuera'],['Básica, positiva','Lisina, arginina','Fuera'],['Especiales','Glicina, prolina, cisteína','En giros y puentes']]}},
'Nueve de los veinte son **esenciales** para una persona adulta: no los fabricamos y hay que comerlos. Las legumbres y los cereales se complementan, porque a cada grupo le falta uno que tiene el otro.']},
{t:'La cadena',p:[
'El grupo ácido de un aminoácido se une al amino del siguiente y se suelta agua. Es el **enlace peptídico**. Una cadena corta es un péptido y una larga, plegada y con función, una proteína. Cada aminoácido dentro de la cadena se llama **residuo**.',
r`Un residuo pesa de media $110$ dalton. Una proteína de 300 residuos pesa unos $33$ kilodalton. La cadena tiene sentido: se escribe del extremo amino (N) al ácido (C), el mismo orden en que se fabrica.`,
'Las proteínas hacen casi todo el trabajo de la célula: aceleran reacciones, transportan, sostienen, mueven, defienden y transmiten señales.']}],
intermedio:[
{t:'Carga y punto isoeléctrico',p:[
r`Un aminoácido libre tiene al menos dos grupos que ceden protones: el ácido, con $\mathrm pK_a$ cerca de 2, y el amino, cerca de 9,5. A pH 7 está en forma de **zwitterión**, con una carga positiva y otra negativa. Algunas cadenas laterales añaden la suya.`,
{tabla:{cab:['Cadena lateral','pKa del aminoácido libre','Carga a pH 7'],filas:[['Aspartato','3,65','−1'],['Glutamato','4,25','−1'],['Histidina','6,00','Casi 0'],['Cisteína','8,18','Casi 0'],['Tirosina','10,07','0'],['Lisina','10,53','+1'],['Arginina','12,48','+1']]}},
r`El **punto isoeléctrico**, pI, es el pH en que la carga neta es cero. Se calcula con los dos $\mathrm pK_a$ que rodean la forma neutra:`,
{f:r`\mathrm{pI}=\frac{\mathrm pK_1+\mathrm pK_2}{2}`},
'En su pI una proteína no se mueve en un campo eléctrico y es menos soluble, porque sus moléculas no se repelen. La caseína de la leche cuaja al acidificarla hasta pH 4,6 por esa razón.']},
{t:'Un enlace plano',p:[
r`El enlace peptídico tiene un 40 % de carácter doble por resonancia. No gira, y los seis átomos que lo rodean están en un plano. Casi siempre los dos carbonos centrales quedan en lados opuestos, en posición *trans*. La prolina es la excepción más frecuente: un 5 % o más de sus enlaces son *cis*.`,
r`La cadena solo puede girar por los otros dos enlaces de cada residuo, con ángulos llamados $\phi$ y $\psi$. De esa limitación salen las estructuras regulares de [[B01.05]].`,
r`Dos cisteínas pueden oxidarse y unirse con un **puente disulfuro**, un enlace covalente que sujeta las proteínas que trabajan fuera de la célula, como los anticuerpos o la insulina.`]}],
carrera:[
{t:'El entorno cambia los pKa',p:[
r`Los valores de la tabla son para aminoácidos en agua. Dentro de una proteína pueden desplazarse varias unidades. Un aspartato enterrado en una zona apolar no quiere tener carga, y su $\mathrm pK_a$ sube. Si tiene al lado una lisina, baja. En la lisozima, el glutamato 35 tiene 6,2 en lugar de 4,25, y eso le permite ceder un protón durante la catálisis.`,
r`La histidina es especial porque su $\mathrm pK_a$ está cerca del pH fisiológico. Pequeños cambios de entorno la cargan o la descargan, y por eso aparece en tantos centros activos y en la respuesta de la hemoglobina al pH.`]},
{t:'Medir la concentración con luz',p:[
r`El triptófano, la tirosina y, en menor medida, los puentes disulfuro absorben a $280\ud{nm}$. Se puede estimar la absortividad molar a partir de la secuencia:`,
{f:r`\varepsilon_{280}\approx5500\,n_W+1490\,n_Y+125\,n_{SS}`},
r`en $\mathrm{M^{-1}\,cm^{-1}}$. Con la ley de Lambert y Beer, $A=\varepsilon cl$, se obtiene la concentración sin gastar la muestra ([[Q11.04]]). Falla si hay ácidos nucleicos, que absorben a $260\ud{nm}$, o si la proteína no tiene triptófano ni tirosina. A $214\ud{nm}$ absorbe el propio enlace peptídico.`]},
{t:'Separar proteínas',p:[
{tabla:{cab:['Propiedad','Técnica'],filas:[['Tamaño','Cromatografía de exclusión. Las grandes salen antes'],['Carga','Intercambio iónico'],['Afinidad por una molécula','Cromatografía de afinidad, con etiquetas como la de histidinas'],['Masa, desplegada','Electroforesis SDS-PAGE'],['Punto isoeléctrico','Isoelectroenfoque'],['Masa exacta y secuencia','Espectrometría de masas']]}},
r`En la SDS-PAGE, el detergente despliega la cadena y la cubre de carga negativa, unas 1,4 g de SDS por gramo de proteína. Todas quedan con la misma carga por unidad de masa y la distancia que recorren depende solo del tamaño: es aproximadamente lineal con el logaritmo de la masa.`,
'Hay más de veinte aminoácidos en las proteínas. La selenocisteína y la pirrolisina se incorporan durante la traducción, y muchos otros aparecen por modificación posterior ([[B02.07]]).']}]},
formulas:[
{n:'Formación del enlace peptídico',f:r`\mathrm{R_1{-}COOH}+\mathrm{H_2N{-}R_2}\to\mathrm{R_1{-}CO{-}NH{-}R_2}+\mathrm{H_2O}`,d:'En la célula necesita energía: la aporta el ribosoma a partir de ARN de transferencia cargado.'},
{n:'Masa aproximada',f:r`M\approx110\,n\ud{g/mol}`,d:r`$n$ es el número de residuos. $1000\ud{g/mol}$ equivalen a un kilodalton.`},
{n:'Punto isoeléctrico',f:r`\mathrm{pI}=\tfrac12(\mathrm pK_1+\mathrm pK_2)`,d:r`Con los dos $\mathrm pK_a$ a cada lado de la forma neutra. En un aminoácido ácido son los dos más bajos y en uno básico, los dos más altos.`},
{n:'Fracción con protón',f:r`f=\frac{1}{1+10^{\mathrm{pH}-\mathrm pK_a}}`,d:r`Un grupo ácido tiene carga $-(1-f)$. Uno básico, $+f$.`}],
ejemplo:{t:'El punto isoeléctrico del ácido glutámico',p:[
r`Sus $\mathrm pK_a$ son 2,19 (grupo ácido principal), 4,25 (cadena lateral) y 9,67 (amino). ¿Cuál es su pI? ¿Qué carga neta tiene a pH 7?`,
{pasos:[
['Recorrer las formas','Con mucho ácido, los tres grupos tienen su protón y la carga es +1. Al subir el pH pierde protones en orden y pasa por 0, −1 y −2.'],
['Localizar la neutra',r`La forma con carga cero existe entre 2,19 y 4,25.`],
['Punto isoeléctrico',r`$\mathrm{pI}=\frac{2,19+4,25}{2}=3,22$.`],
['Carga a pH 7',r`Los dos grupos ácidos aportan casi $-1$ cada uno y el amino, casi $+1$. La suma es $-1,00$.`]]}],
fin:[r`Comprobación: a pH 7 está muy por encima de su pI, así que tiene que ser negativo. Promediar 2,19 y 9,67, como en la glicina, daría 5,93, un pH en el que en realidad la cadena lateral ya ha perdido su protón.`],
comprueba:[['(2.19+4.25)/2',3.22,''],['1/(1+10^(7-9.67))-1/(1+10^(4.25-7))-1/(1+10^(2.19-7))',-1,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos enlaces peptídicos hay en una cadena de 120 aminoácidos?',calc:'120-1',r:119,u:'',pista:'Piensa en los eslabones de una cadena abierta.',sol:'Uno menos que aminoácidos: 119.'},
{nivel:'base',p:'¿Qué masa aproximada tiene una proteína de 300 residuos, en kilogramos por mol (o kilodalton)?',calc:'300*110[g/mol]',r:33,u:'kg/mol',pista:'Cada residuo pesa unos 110 g/mol.',sol:r`$300\cdot110=33\,000\ud{g/mol}=33\ud{kg/mol}$, es decir, 33 kDa.`},
{nivel:'intermedio',p:r`Los $\mathrm pK_a$ de la glicina son 2,34 y 9,60. ¿Cuál es su punto isoeléctrico?`,calc:'(2.34+9.60)/2',r:5.97,u:'',pista:'Solo tiene dos grupos.',sol:r`$\frac{2,34+9,60}{2}=5,97$.`},
{nivel:'intermedio',p:'¿Cuántos tripéptidos distintos se pueden formar con los veinte aminoácidos?',calc:'20^3',r:8000,u:'',pista:'Veinte opciones en cada una de las tres posiciones.',sol:r`$20^3=8000$. El orden cuenta: Ala-Gly-Ser no es Ser-Gly-Ala.`},
{nivel:'carrera',p:r`Una proteína tiene 2 triptófanos y 6 tirosinas y ningún puente disulfuro. En una cubeta de 1 cm da $A_{280}=0,50$. ¿Cuál es su concentración, en micromoles por litro?`,calc:'0.5/(19940[M^-1*cm^-1]*1[cm])',r:25.1,u:'μM',pista:r`Calcula primero $\varepsilon$ y usa $A=\varepsilon cl$.`,sol:r`$\varepsilon=5500\cdot2+1490\cdot6=19\,940\ud{M^{-1}\,cm^{-1}}$. $c=\frac{0,50}{19\,940}=2,51\cdot10^{-5}\ud{M}=25,1\ud{\mu M}$.`},
{nivel:'carrera',p:r`¿Qué porcentaje de una histidina con $\mathrm pK_a=6,0$ tiene carga positiva a pH 7,4?`,calc:'1/(1+10^(7.4-6.0))',r:3.83,u:'%',pista:'Usa la fracción con protón.',sol:r`$\frac{1}{1+10^{1,4}}=\frac{1}{26,1}=3,83\ud{\%}$. A pH 6,8 sería ya el 14 %.`}],
errores:[
['Promediar siempre los dos extremos para calcular el pI','Hay que usar los dos pKa que rodean la forma neutra. Con cadena lateral ácida o básica cambian.'],
['Decir que a pH 7 un aminoácido no tiene carga','Tiene carga neta cero, pero lleva una positiva y otra negativa.'],
['Pensar que el enlace peptídico gira','Es plano y rígido. Giran los enlaces vecinos.']],
test:[
['base','¿Qué distingue a unos aminoácidos de otros?',['El grupo amino','La cadena lateral','El número de grupos ácidos'],1,'El resto del esqueleto es común.'],
['base','¿Qué se libera al formar un enlace peptídico?',['Oxígeno','Dióxido de carbono','Agua'],2,'Es una condensación.'],
['base','¿Qué es un aminoácido esencial?',['El que hay que tomar con la dieta','El que tienen todas las proteínas','El que da más energía'],0,'El cuerpo no lo puede fabricar.'],
['intermedio','Una proteína tiene pI 9. ¿Qué carga neta tiene a pH 7?',['Negativa','Positiva','Cero'],1,'Por debajo de su pI conserva más protones.'],
['intermedio','¿Por qué el enlace peptídico es plano?',['Por los puentes disulfuro','Por la cadena lateral','Por su carácter parcial de doble enlace'],2,'La resonancia impide el giro.'],
['intermedio','¿Qué aminoácido forma puentes disulfuro?',['Cisteína','Metionina','Serina'],0,'La metionina tiene azufre, pero no un grupo –SH.'],
['carrera','Un glutamato queda enterrado en una zona apolar. ¿Qué le pasa a su pKa?',['Baja','Sube','No cambia'],1,'Cuesta más tener carga, así que retiene el protón.'],
['carrera','¿Qué separa la SDS-PAGE?',['Las proteínas por su carga','Las proteínas por su forma','Las cadenas por su tamaño'],2,'El detergente iguala la carga por unidad de masa y despliega la cadena.'],
['carrera','Una muestra de proteína está contaminada con ADN. ¿Qué error da medir a 280 nm?',['Una concentración demasiado alta','Una concentración demasiado baja','Ninguno'],0,'Los ácidos nucleicos también absorben algo a esa longitud de onda.']],
resumen:['Los veinte aminoácidos comparten esqueleto y se distinguen en la cadena lateral.','El enlace peptídico es plano y libera agua al formarse.','El punto isoeléctrico es el pH de carga neta cero.','La secuencia de aminoácidos determina lo que hará la proteína.'],
fuentes:[BIO('3.4','Proteins','3-4-proteins'),MIC('7.4','Proteins','7-4-proteins'),wiki('Aminoácido','Amino%C3%A1cido')]
})

ampliar('B01.05',{
minutos:60,
pregunta:'Al freír un huevo, la clara se vuelve blanca y ya no hay vuelta atrás. ¿Qué se ha roto?',
clave:r`La forma de las proteínas, no su cadena. Una proteína funciona porque está **plegada** de una manera concreta. El calor deshace los enlaces débiles que la sujetan y las cadenas sueltas se enredan unas con otras. La forma se describe en cuatro niveles: **primaria**, **secundaria**, **terciaria** y **cuaternaria**.`,
objetivos:['Describir los cuatro niveles de estructura.','Calcular dimensiones de hélices alfa y láminas beta.','Explicar qué fuerzas estabilizan una proteína y por qué se desnaturaliza.','Estimar la fracción plegada a partir de la energía libre.'],
requiere:['B01.04','B01.01'],
abre:['B01.06','B01.09','B02.07'],
matematicas:[
{t:'Paso de una hélice',p:[
r`Una hélice queda descrita por lo que avanza en cada pieza y las piezas que hay por vuelta. El **paso** es el producto de las dos. Una escalera de caracol con 18 escalones por vuelta y 17 cm por escalón sube $18\cdot17=306\ud{cm}$ por vuelta.`]},
{nivel:'carrera',t:'De energía a proporción',p:[
r`Si dos estados se diferencian en una energía libre $\Delta G$, sus cantidades en equilibrio están en la proporción $K=e^{-\Delta G/RT}$. A 25 °C, $RT=2,48\ud{kJ/mol}$, y cada $5,7\ud{kJ/mol}$ cambian la proporción por diez. Las cantidades salen de una energía a través de una exponencial, así que diferencias pequeñas tienen efectos grandes.`]}],
niveles:{
base:[
{t:'Cuatro niveles',p:[
{tabla:{cab:['Nivel','Qué describe','Qué lo sujeta'],filas:[['Primario','El orden de los aminoácidos','Enlaces peptídicos'],['Secundario','Tramos regulares: hélices y láminas','Enlaces de hidrógeno entre partes del esqueleto'],['Terciario','La forma completa de una cadena','Efecto hidrófobo, enlaces de hidrógeno, cargas y puentes disulfuro'],['Cuaternario','Varias cadenas juntas','Los mismos enlaces débiles, entre cadenas']]}},
'La **hélice alfa** parece un muelle. La **lámina beta**, una tela plisada hecha de tramos extendidos. El pelo es rico en hélices y por eso se estira. La seda, en láminas, y es fuerte y poco elástica.',
'La hemoglobina tiene estructura cuaternaria: cuatro cadenas que colaboran. La mioglobina del músculo es una sola cadena y se queda en el nivel terciario.']},
{t:'Desnaturalizar',p:[
'Cada proteína tiene unas condiciones en las que mantiene su forma. El calor, los ácidos, el alcohol o batir con fuerza la despliegan: se **desnaturaliza** y deja de funcionar. La secuencia sigue intacta.',
'La clara a punto de nieve, el yogur, el ceviche o la permanente del pelo son desnaturalizaciones. A veces es reversible, si se devuelve a sus condiciones. En el huevo no, porque las cadenas desplegadas se han enredado.',
'Basta un cambio en la cadena para alterar la forma. En la **anemia falciforme**, un solo aminoácido distinto de los 146 de la cadena beta hace que las hemoglobinas se peguen en fibras y deformen el glóbulo rojo.']}],
intermedio:[
{t:'La hélice y la lámina en números',p:[
r`En la hélice alfa, el oxígeno del residuo $i$ forma un enlace de hidrógeno con el nitrógeno del residuo $i+4$. Es dextrógira, con $3,6$ residuos por vuelta. Cada residuo avanza $0,15\ud{nm}$ y el paso es de $0,54\ud{nm}$. Las cadenas laterales quedan hacia fuera.`,
r`En la lámina beta cada residuo avanza unos $0,34\ud{nm}$. Los enlaces de hidrógeno van entre tramos vecinos, que pueden ir en el mismo sentido (paralela) o en el contrario (antiparalela, algo más estable). Las cadenas laterales alternan arriba y abajo.`,
r`Para atravesar la parte apolar de una membrana, de unos $3\ud{nm}$, hacen falta $\frac{3}{0,15}=20$ residuos en hélice. Los programas que buscan proteínas de membrana en un genoma localizan tramos de unos 20 aminoácidos apolares seguidos.`,
'La prolina rompe las hélices, porque no puede dar el enlace de hidrógeno y su anillo estorba. La glicina es tan flexible que tampoco las favorece. Las dos abundan en los giros.']},
{t:'El experimento de Anfinsen',p:[
'La ribonucleasa es una enzima con cuatro puentes disulfuro. Christian Anfinsen la desplegó con urea y un reductor. Perdió toda su actividad. Al retirar los dos, recuperó la forma, los mismos cuatro puentes de los 105 emparejamientos posibles y la actividad.',
{nota:'La secuencia contiene la información necesaria para el plegamiento. En sus condiciones, la forma nativa es la de menor energía libre.'},
'Es un principio, con matices. En la célula muchas proteínas necesitan ayudantes, las **chaperonas**, que evitan que se peguen antes de terminar ([[B02.07]]). Y algunas secuencias tienen más de una forma estable, como los priones.']}],
carrera:[
{t:'El mapa de Ramachandran',p:[
r`Con el enlace peptídico plano, la forma del esqueleto queda fijada por dos ángulos por residuo, $\phi$ y $\psi$. La mayoría de los pares son imposibles porque unos átomos chocarían con otros. El mapa de los permitidos tiene pocas zonas: la hélice alfa dextrógira cerca de $(-60^\circ,-45^\circ)$ y la lámina beta cerca de $(-120^\circ,+130^\circ)$.`,
r`La glicina, sin cadena lateral, puede estar casi en cualquier sitio. La prolina tiene $\phi$ fijo cerca de $-65^\circ$. Cuando se resuelve una estructura, los residuos fuera de las zonas permitidas suelen delatar un error.`]},
{t:'Una estabilidad escasa',p:[
r`Plegarse junta términos enormes que casi se cancelan. La cadena pierde libertad, lo que cuesta cientos de kilojulios por mol. El efecto hidrófobo y los contactos internos ganan otros tantos. El saldo suele estar entre $20$ y $60\ud{kJ/mol}$, lo que valen unos pocos enlaces de hidrógeno.`,
{f:r`\Delta G(T)=\Delta H-T\Delta S,\qquad T_m=\frac{\Delta H}{\Delta S}`},
r`En la temperatura de fusión $T_m$ la mitad de las moléculas está desplegada. La transición es brusca, como un cambio de estado, porque la proteína se deshace entera: cuando falla una parte, arrastra al resto. En un tratamiento más fino hay que incluir el cambio de capacidad calorífica, y aparece una segunda temperatura, por debajo de cero en muchos casos, en la que la proteína se despliega por frío.`]},
{t:'Dominios, desorden y predicción',p:[
r`Las cadenas largas se pliegan por partes, los **dominios**, de 50 a 250 residuos. Son piezas que la evolución recombina: hay unos pocos miles de tipos de plegamiento para millones de secuencias.`,
'Cerca de un tercio de las proteínas humanas tiene tramos largos **intrínsecamente desordenados**, sin forma fija. Muchos se pliegan al unirse a su compañero, o sirven de bisagra. La idea de que cada proteína tiene una sola forma es una simplificación.',
r`Desde 2020, programas de aprendizaje automático como AlphaFold predicen muchas estructuras con una precisión cercana a la experimental a partir de la secuencia y de sus parientes. Resuelven qué forma tiene la proteína. No explican por qué camino llega a ella ni cómo cambia de forma al trabajar, y las zonas desordenadas salen con baja confianza. Sus creadores compartieron el Nobel de Química de 2024 con David Baker, que diseña proteínas nuevas.`]}]},
formulas:[
{n:'Longitud de una hélice alfa',f:r`L=0,15\,n\ud{nm}`,d:r`$n$ residuos. El paso es $3,6\cdot0,15=0,54\ud{nm}$.`},
{n:'Longitud de una hebra beta',f:r`L=0,34\,n\ud{nm}`,d:'Valor de una hebra antiparalela. Las paralelas miden algo menos, 0,32 nm por residuo.'},
{n:'Equilibrio de desplegamiento',f:r`K=\frac{[D]}{[N]}=e^{-\Delta G/RT}`,d:r`$\Delta G$ es la energía libre de desplegar, positiva si la proteína es estable. $R=8,314\ud{J/(mol\,K)}$.`},
{n:'Temperatura de fusión',f:r`T_m=\frac{\Delta H}{\Delta S}`,d:r`En kelvin. Supone que $\Delta H$ y $\Delta S$ no cambian con la temperatura.`}],
ejemplo:{t:'La paradoja de Levinthal',p:[
r`Una proteína de 100 residuos podría adoptar unas 3 formas en cada residuo. Si probara una nueva cada $10^{-13}\ud{s}$, ¿cuánto tardaría en recorrerlas todas?`,
{pasos:[
['Número de formas',r`$3^{100}=5\cdot10^{47}$.`],
['Tiempo total',r`$5\cdot10^{47}\cdot10^{-13}=5\cdot10^{34}\ud{s}$.`],
['En años',r`Un año tiene $3,16\cdot10^7\ud{s}$: unos $1,6\cdot10^{27}$ años.`],
['Comparar',r`El universo tiene $1,4\cdot10^{10}$ años. Las proteínas pequeñas se pliegan en milisegundos.`]]}],
fin:['La conclusión no es que el plegamiento sea imposible, sino que no busca al azar. La energía baja por muchos caminos a la vez, como en un embudo: los contactos locales favorables se forman pronto y recortan las opciones que quedan.'],
comprueba:[['3^100/(1e13[s^-1])/(1e34[s])',5.15,''],['3^100/(1e13[s^-1])/(365.25[d])/1e27',1.63,''],['3[nm]/(0.15[nm])',20,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuánto mide una hélice alfa de 30 residuos, si cada uno avanza 0,15 nm?',calc:'30*0.15[nm]',r:4.5,u:'nm',pista:'Residuos por avance.',sol:r`$30\cdot0,15=4,5\ud{nm}$.`},
{nivel:'base',p:'¿Cuántas vueltas da una hélice alfa de 36 residuos, con 3,6 residuos por vuelta?',calc:'36/3.6',r:10,u:'',pista:'Divide.',sol:r`$\frac{36}{3,6}=10$ vueltas.`},
{nivel:'intermedio',p:'Un tramo de 24 residuos pasa de hélice alfa (0,15 nm por residuo) a hebra beta (0,34 nm). ¿Cuánto se alarga?',calc:'24*(0.34[nm]-0.15[nm])',r:4.56,u:'nm',pista:'Resta los dos avances.',sol:r`$24\cdot(0,34-0,15)=4,56\ud{nm}$. Es lo que ocurre al estirar un pelo mojado: más del doble de su longitud.`},
{nivel:'intermedio',p:'¿De cuántas formas se pueden emparejar 8 cisteínas en 4 puentes disulfuro?',calc:'7*5*3*1',r:105,u:'',pista:'La primera puede elegir entre 7. La siguiente que quede libre, entre 5.',sol:r`$7\cdot5\cdot3\cdot1=105$. Al azar, la ribonucleasa acertaría menos del 1 % de las veces.`},
{nivel:'carrera',p:r`Una mutante tiene una energía libre de desplegamiento de solo $10\ud{kJ/mol}$ a 298 K. ¿Qué porcentaje de las moléculas está desplegado?`,calc:'K=exp(-10[kJ/mol]/(8.314[J/mol/K]*298[K])); K/(1+K)',r:1.74,u:'%',pista:r`Calcula $K$ y después $\frac{K}{1+K}$.`,sol:r`$K=e^{-10\,000/(8,314\cdot298)}=0,0177$. La fracción es $\frac{0,0177}{1,0177}=1,74\ud{\%}$. Parece poco, pero las proteasas de la célula van destruyendo esa parte.`},
{nivel:'carrera',p:r`Al desplegarse, una proteína tiene $\Delta H=400\ud{kJ/mol}$ y $\Delta S=1,20\ud{kJ/(mol\,K)}$. ¿A qué temperatura, en kelvin, está desplegada la mitad?`,calc:'400[kJ/mol]/(1.2[kJ/mol/K])',r:333,u:'K',pista:r`En ese punto $\Delta G=0$.`,sol:r`$T_m=\frac{400}{1,20}=333\ud{K}$, unos 60 °C.`}],
errores:[
['Decir que al desnaturalizar se rompe la cadena','La secuencia no cambia. Se pierden los niveles secundario, terciario y cuaternario.'],
['Pensar que todas las proteínas tienen estructura cuaternaria','Solo las formadas por más de una cadena.'],
['Creer que las proteínas son muy estables porque tienen muchos enlaces','La diferencia entre plegada y desplegada equivale a unos pocos enlaces débiles.']],
test:[
['base','¿Qué es la estructura primaria?',['La forma en hélice','La unión de varias cadenas','El orden de los aminoácidos'],2,'De ella dependen las demás.'],
['base','¿Qué le pasa a la clara de huevo al calentarla?',['Sus proteínas se despliegan','Sus aminoácidos se queman','Sus proteínas se dividen en aminoácidos'],0,'Después se enredan unas con otras.'],
['base','¿Qué proteína tiene estructura cuaternaria?',['La mioglobina','La hemoglobina','Las dos'],1,'Tiene cuatro cadenas.'],
['intermedio','¿Entre qué residuos se forma el enlace de hidrógeno de la hélice alfa?',['i e i+1','i e i+4','i e i+10'],1,r`El oxígeno de $i$ con el nitrógeno de $i+4$.`],
['intermedio','¿Qué demostró Anfinsen con la ribonucleasa?',['Que la secuencia determina la forma','Que siempre hacen falta chaperonas','Que el calor es irreversible'],0,'Recuperó la actividad al retirar la urea y el reductor.'],
['intermedio','¿Qué aminoácido suele interrumpir una hélice alfa?',['Alanina','Leucina','Prolina'],2,'No puede dar su enlace de hidrógeno y el anillo estorba.'],
['carrera',r`¿Por qué hay tan pocas zonas permitidas en el mapa de $\phi$ y $\psi$?`,['Por la carga de los residuos','Por choques entre átomos','Por los puentes disulfuro'],1,'La glicina tiene más libertad porque carece de cadena lateral.'],
['carrera','¿Qué orden de magnitud tiene la estabilidad de una proteína?',['Unos 2000 kJ/mol','Unos 400 kJ/mol','Unos 40 kJ/mol'],2,'Es la pequeña diferencia de términos muy grandes.'],
['carrera','¿Cómo se resuelve la paradoja de Levinthal?',['El plegamiento no es una búsqueda al azar','Las proteínas tardan años','Cada residuo solo puede tener una forma posible'],0,'La energía guía la cadena, como un embudo.']],
resumen:['La estructura de una proteína se describe en cuatro niveles, de la secuencia a la unión de cadenas.','La hélice alfa y la lámina beta se sostienen con enlaces de hidrógeno del esqueleto.','La secuencia determina la forma, y el efecto hidrófobo es el principal impulso.','La estabilidad es pequeña, y por eso el calor o un cambio de pH las despliega.'],
fuentes:[BIO('3.4','Proteins','3-4-proteins'),MIC('7.4','Proteins','7-4-proteins'),wiki('Estructura de las proteínas','Estructura_de_las_prote%C3%ADnas')]
})

ampliar('B01.06',{
minutos:60,
pregunta:'¿Por qué el azúcar aguanta años en el armario y en tu cuerpo se quema en minutos?',
clave:r`Porque en el cuerpo hay **enzimas**. Son catalizadores, casi siempre proteínas, que bajan la barrera de energía de una reacción concreta y la aceleran millones de veces sin gastarse. No cambian el equilibrio, solo lo que se tarda en llegar. Muchas necesitan una pieza auxiliar, y de ahí salen las **vitaminas**.`,
objetivos:['Explicar qué hace y qué no hace una enzima.','Relacionar la velocidad con la concentración de sustrato.','Distinguir tipos de inhibición y de regulación.','Conocer las vitaminas y la coenzima de la que forman parte.'],
requiere:['B01.04','B01.05'],
abre:['B01.09','B03.06','B13.08','B15.06'],
matematicas:[
{t:'Una curva que se satura',p:[
r`La función $y=\frac{x}{k+x}$ empieza creciendo casi en línea recta y después se aplana y se acerca a 1 sin llegar. Cuando $x=k$ vale exactamente $\tfrac12$. Con $x=9k$ vale $0,9$. Aparece siempre que hay un número limitado de sitios que se van ocupando.`]},
{nivel:'carrera',t:'La exponencial de una energía',p:[
r`La velocidad de una reacción depende de $e^{-\Delta G^\ddagger/RT}$. Si la barrera baja una cantidad $\Delta\Delta G$, la velocidad se multiplica por $e^{\Delta\Delta G/RT}$. Para despejar la energía se toma el logaritmo neperiano: $\Delta\Delta G=RT\ln(\text{factor})$.`]}],
niveles:{
base:[
{t:'Llaves, cerraduras y guantes',p:[
'La molécula sobre la que actúa una enzima se llama **sustrato**, y se une a un hueco, el **centro activo**. Suele estar formado por unos pocos aminoácidos que en la cadena están lejos y que el plegamiento ha reunido. Por eso, si la enzima pierde su forma, deja de funcionar.',
'La forma del hueco explica que cada enzima sirva para una reacción. No es una cerradura rígida: se amolda al sustrato como un guante a la mano. Se llama **ajuste inducido**.',
{lista:['Una enzima no se gasta: la misma molécula repite la reacción miles de veces.','No hace posible una reacción imposible. Acelera las que ya podían ocurrir.','Acelera por igual la ida y la vuelta.']},
'Su nombre suele acabar en -asa: la lactasa corta la lactosa y la lipasa, los lípidos.']},
{t:'Las condiciones importan',p:[
'Al subir la temperatura, la reacción se acelera, hasta que la enzima se despliega. En las humanas el óptimo está cerca de 37 °C. Las de bacterias de fuentes termales trabajan a más de 80. Con el pH ocurre algo parecido: la pepsina del estómago prefiere pH 2 y la tripsina del intestino, 8.',
'Algunas enzimas necesitan un ion metálico o una molécula orgánica, la **coenzima**. Muchas **vitaminas** son piezas de coenzimas. Se necesitan en miligramos, porque se reutilizan, pero no las fabricamos en cantidad suficiente.',
{tabla:{cab:['Vitamina','Para qué','Si falta'],filas:[['C','Fabricar colágeno','Escorbuto'],['D','Absorber calcio','Raquitismo'],['A','Visión y piel','Ceguera nocturna'],['K','Coagulación','Hemorragias'],['B₁ (tiamina)','Metabolismo de la glucosa','Beriberi'],['B₁₂','Fabricar ADN','Anemia y daño nervioso']]}},
'Las A, D, E y K se disuelven en grasa y se acumulan, así que un exceso de A o D es tóxico. Las del grupo B y la C se disuelven en agua y el exceso se elimina mejor.']}],
intermedio:[
{t:'Velocidad y concentración',p:[
r`Con poca cantidad de sustrato, la velocidad crece con él. Con mucha, todas las enzimas están ocupadas y se llega a una velocidad máxima. Es la ecuación de **Michaelis y Menten**:`,
{f:r`v=\frac{V_{\max}\,[S]}{K_m+[S]}`},
{figura:grafica({x:[0,10],y:[0,110],ejeX:'[S] (mM)',ejeY:'v (% de la máxima)',titulo:'Velocidad de una enzima según la concentración de sustrato',series:[{f:x=>100*x/(1+x),nombre:'sin inhibidor, $K_m=1$ mM'},{f:x=>100*x/(3+x),nombre:'inhibidor competitivo',raya:true},{f:x=>50*x/(1+x),nombre:'inhibidor no competitivo'}],marcas:[{x:1,y:50}]}),pie:'El competitivo se vence con más sustrato. El no competitivo baja la velocidad máxima.'},
r`$K_m$ es la concentración con la que la velocidad es la mitad de la máxima. Una $K_m$ baja indica que a la enzima le basta poco sustrato. La deducción y los métodos para medirla están en [[Q12.06]].`]},
{t:'Frenar una enzima',p:[
{lista:['**Inhibición competitiva**: una molécula parecida al sustrato ocupa el centro activo. Las estatinas compiten así con el sustrato de la enzima que fabrica colesterol.','**No competitiva**: se une en otro sitio y estropea la catálisis.','**Irreversible**: se une con un enlace covalente. La aspirina modifica una serina de la ciclooxigenasa y la inutiliza para siempre.']},
'La célula regula sus enzimas de tres maneras. Con **alosterismo**: una molécula se une a un sitio regulador y cambia la forma. Con **modificación covalente**, como añadir un fosfato. Y con **proteólisis**: las enzimas digestivas se fabrican inactivas y se cortan al llegar al intestino.',
'En muchas rutas, el producto final inhibe la primera enzima propia de la ruta. Es la **retroalimentación negativa**, que evita fabricar de más.']}],
carrera:[
{t:'Estabilizar el estado de transición',p:[
r`Para que el sustrato pase a producto tiene que atravesar una forma tensa e inestable, el **estado de transición**. La enzima se une a ella mucho mejor que al sustrato, y esa diferencia es la que baja la barrera:`,
{f:r`\frac{k_{\text{cat}}}{k_{\text{no cat}}}=e^{\Delta\Delta G^\ddagger/RT}`},
r`Si el sustrato quedara unido con demasiada fuerza, caería en un pozo y la barrera desde él sería igual de alta. Por eso las moléculas que imitan el estado de transición son inhibidores potentísimos. Varios fármacos contra la gripe y el VIH se diseñaron así.`,
r`Los recursos que usan las enzimas son cuatro: acercar y orientar los reactivos, ceder y tomar protones, formar un enlace covalente pasajero y usar metales. La aceleración típica va de $10^6$ a $10^{12}$, y en algún caso pasa de $10^{17}$. La química detallada está en [[Q12.05]].`]},
{t:'El límite: la difusión',p:[
r`Con poco sustrato la velocidad es $\frac{k_{\text{cat}}}{K_m}[E][S]$. El cociente $k_{\text{cat}}/K_m$ se llama **eficiencia catalítica** y no puede superar el ritmo con que enzima y sustrato se encuentran al difundir, entre $10^8$ y $10^9\ud{M^{-1}\,s^{-1}}$. La triosa fosfato isomerasa, la acetilcolinesterasa y la catalasa están en ese límite. Se las llama enzimas perfectas.`,
r`La mayoría no lo está. La mediana de las medidas ronda $10^5\ud{M^{-1}\,s^{-1}}$ y $k_{\text{cat}}$ está cerca de $10\ud{s^{-1}}$. La selección natural solo mejora una enzima mientras eso suponga una ventaja para el organismo.`]},
{t:'Cooperatividad y ARN catalítico',p:[
r`Las enzimas alostéricas suelen tener varias subunidades y su curva no es una hipérbola, sino una S. Cuando una subunidad se une al sustrato facilita que lo hagan las demás. La ventaja es la sensibilidad: con $K_m$ y curva simple, pasar del 10 al 90 % de la velocidad pide multiplicar el sustrato por 81. Con un coeficiente de Hill de 4, solo por 3.`,
r`No todas las enzimas son proteínas. Hay ARN que cataliza, las **ribozimas**, como el centro del ribosoma que une los aminoácidos ([[B02.06]]). Es uno de los argumentos a favor de un mundo de ARN anterior al actual ([[B01.10]]).`]}]},
formulas:[
{n:'Michaelis-Menten',f:r`v=\frac{V_{\max}[S]}{K_m+[S]}`,d:r`$K_m$ y $[S]$ en las mismas unidades. Vale al principio de la reacción y con mucho más sustrato que enzima.`},
{n:'Velocidad máxima',f:r`V_{\max}=k_{\text{cat}}\,[E]_{\text{total}}`,d:r`$k_{\text{cat}}$ es el número de recambio, en $\mathrm{s^{-1}}$: reacciones por segundo de cada centro activo saturado.`},
{n:'Km aparente con inhibidor competitivo',f:r`K_m'=K_m\left(1+\frac{[I]}{K_i}\right)`,d:r`$K_i$ es la constante de disociación del inhibidor. $V_{\max}$ no cambia.`},
{n:'Factor de aceleración',f:r`\frac{k_{\text{cat}}}{k_{\text{no cat}}}=e^{\Delta\Delta G^\ddagger/RT}`,d:r`$\Delta\Delta G^\ddagger$ es lo que baja la barrera, en J/mol.`}],
ejemplo:{t:'El dióxido de carbono tiene prisa',p:[
r`La sangre pasa unos $0,75\ud{s}$ por un capilar. Sin enzima, el $\mathrm{CO_2}$ se hidrata con una constante de unos $0,04\ud{s^{-1}}$ a 25 °C. La anhidrasa carbónica tiene $k_{\text{cat}}=10^6\ud{s^{-1}}$ y $K_m=12\ud{mM}$. Si hay $20\ud{\mu M}$ de enzima en el glóbulo rojo, ¿cuánto se acelera?`,
{pasos:[
['Tiempo sin enzima',r`El tiempo característico es el inverso: $\frac{1}{0,04}=25\ud{s}$. La sangre ya se habría ido.`],
['Constante con enzima',r`El $\mathrm{CO_2}$, a $1,2\ud{mM}$, está muy por debajo de $K_m$. La constante es $\frac{k_{\text{cat}}[E]}{K_m}=\frac{10^6\cdot20\cdot10^{-6}}{12\cdot10^{-3}}=1670\ud{s^{-1}}$.`],
['Tiempo con enzima',r`$\frac{1}{1670}=0,6\ud{ms}$.`],
['Aceleración',r`$\frac{1670}{0,04}\approx42\,000$ veces, con esa cantidad de enzima.`]]}],
fin:['Comprobación: el tiempo con enzima es unas mil veces menor que el de paso por el capilar, así que sobra margen. Para que fallase habría que inhibir más del 99 % de la enzima.'],
comprueba:[['1e6[s^-1]*20[μM]/(12[mM])',1667,'s^-1'],['12[mM]/(1e6[s^-1]*20[μM])',.6,'ms'],['1/(0.04[s^-1])',25,'s']]},
ejercicios:[
{nivel:'base',p:'Una dieta necesita 80 mg de vitamina C al día y la naranja tiene unos 50 mg por cada 100 g. ¿Cuántos gramos de naranja la cubren?',calc:'80[mg]/(50[mg]/(100[g]))',r:160,u:'g',pista:'Es una regla de tres.',sol:r`$\frac{80}{50}\cdot100=160\ud{g}$, una naranja mediana.`},
{nivel:'base',p:'Una molécula de enzima transforma 500 moléculas de sustrato por segundo. ¿Cuántas transforma en un minuto?',calc:'500*60',r:30000,u:'',pista:'Sesenta segundos.',sol:r`$500\cdot60=30\,000$ moléculas, y la enzima sigue igual que al principio.`},
{nivel:'intermedio',p:r`¿Qué porcentaje de la velocidad máxima alcanza una enzima si $[S]=4K_m$?`,calc:'4/(1+4)',r:80,u:'%',pista:r`Divide arriba y abajo entre $K_m$.`,sol:r`$\frac{4K_m}{K_m+4K_m}=\frac45=80\ud{\%}$.`},
{nivel:'intermedio',p:r`Una muestra con 2 nmol de enzima tiene $V_{\max}=120\ud{\mu mol/min}$. ¿Cuál es su número de recambio, en $\mathrm{s^{-1}}$?`,calc:'120[μmol/min]/(2[nmol])',r:1000,u:'s^-1',pista:'Pasa los minutos a segundos y todo a las mismas unidades de cantidad.',sol:r`$120\ud{\mu mol/min}=2000\ud{nmol/s}$. $\frac{2000}{2}=1000\ud{s^{-1}}$.`},
{nivel:'carrera',p:r`Una enzima acelera su reacción un millón de veces a 298 K. ¿Cuánto baja la barrera de energía libre, en kJ/mol?`,calc:'8.314[J/mol/K]*298[K]*ln(1e6)',r:34.2,u:'kJ/mol',pista:r`$\Delta\Delta G=RT\ln(\text{factor})$.`,sol:r`$8,314\cdot298\cdot\ln10^6=34\,200\ud{J/mol}=34,2\ud{kJ/mol}$, lo que valen unos pocos enlaces de hidrógeno.`},
{nivel:'carrera',p:r`Una enzima tiene $K_m=0,20\ud{mM}$. Se añade un inhibidor competitivo a $30\ud{\mu M}$, con $K_i=10\ud{\mu M}$. ¿Qué $K_m$ aparente se mide, en mM?`,calc:'0.2[mM]*(1+30/10)',r:.8,u:'mM',pista:r`Multiplica por $1+\frac{[I]}{K_i}$.`,sol:r`$0,20\cdot(1+3)=0,8\ud{mM}$. Hace falta cuatro veces más sustrato para llegar a la misma velocidad.`}],
errores:[
['Decir que una enzima desplaza el equilibrio','Acelera la ida y la vuelta en la misma proporción. El equilibrio lo fija la energía libre.'],
['Pensar que más temperatura siempre acelera','Por encima del óptimo la enzima se desnaturaliza y la velocidad cae.'],
['Creer que cuantas más vitaminas, mejor','Solo se necesita lo que se gasta. El exceso de A y D se acumula y es tóxico.']],
test:[
['base','¿Qué hace una enzima?',['Baja la barrera de energía','Aporta energía','Cambia el equilibrio de la reacción'],0,'Así la reacción va más deprisa.'],
['base','¿Qué enfermedad aparece si falta vitamina C?',['Raquitismo','Beriberi','Escorbuto'],2,'Falla la síntesis de colágeno.'],
['base','Una enzima pierde su forma. ¿Qué ocurre?',['Trabaja más deprisa','Deja de actuar','Cambia de sustrato'],1,'Se deshace el centro activo.'],
['intermedio',r`¿Qué es $K_m$?`,['La velocidad máxima','El sustrato que da media velocidad máxima','El tiempo de reacción'],1,'Se mide en unidades de concentración.'],
['intermedio','¿Qué inhibición se supera añadiendo mucho sustrato?',['La irreversible','La no competitiva','La competitiva'],2,'El sustrato desplaza al inhibidor del centro activo.'],
['intermedio','¿Por qué la pepsina se fabrica inactiva?',['Para no digerir la célula que la hace','Para ahorrar aminoácidos durante el ayuno','Porque necesita oxígeno'],0,'Se activa al cortarse en el medio ácido del estómago.'],
['carrera','¿A qué se une con más fuerza el centro activo?',['Al producto','Al estado de transición','Al sustrato'],1,'Esa diferencia es la que baja la barrera.'],
['carrera',r`¿Qué limita el valor máximo de $k_{\text{cat}}/K_m$?`,['La temperatura del cuerpo','El tamaño de la enzima','La difusión'],2,'No puede ser más rápida que los encuentros.'],
['carrera','¿Qué ventaja tiene la cooperatividad?',['Respuesta más brusca al sustrato','Mayor velocidad máxima de la reacción','Menor gasto de energía'],0,'La curva en S pasa de poca a mucha actividad en un margen estrecho.']],
resumen:['Una enzima baja la barrera de energía y no cambia el equilibrio.','La velocidad se satura: a concentración igual a la constante de Michaelis es la mitad de la máxima.','Los inhibidores competitivos se vencen con sustrato y los demás no.','Muchas vitaminas son piezas de coenzimas y por eso bastan miligramos.'],
fuentes:[BIO('6.5','Enzymes','6-5-enzymes'),MIC('8.1','Energy, Matter, and Enzymes','8-1-energy-matter-and-enzymes'),wiki('Enzima','Enzima'),wiki('Vitamina','Vitamina')]
})

ampliar('B01.07',{
minutos:55,
pregunta:'¿Qué tienen en común el ADN, la energía que mueve tus músculos y el café?',
clave:r`Los **nucleótidos** y sus parientes. Un nucleótido es una base nitrogenada, un azúcar de cinco carbonos y uno o más fosfatos. En cadena forman el ADN y el ARN. Suelto, el **ATP** es la moneda de energía de la célula. La cafeína se parece a una de sus bases y engaña a los receptores que detectan el cansancio.`,
objetivos:['Reconocer las partes de un nucleótido y nombrar los principales.','Distinguir ADN y ARN.','Calcular la energía de la hidrólisis del ATP en la célula.','Cuantificar ácidos nucleicos con luz ultravioleta.'],
requiere:['B01.02','B01.04'],
abre:['B01.08','B01.10','B02.01'],
matematicas:[
{t:'Prefijos muy pequeños',p:[
r`Micro es $10^{-6}$, nano $10^{-9}$ y pico $10^{-12}$. Un microgramo tiene mil nanogramos y un millón de picogramos. En biología molecular casi todo se mide en estas unidades, y el error más común es saltarse uno de los factores de mil.`]},
{nivel:'carrera',t:'El término del logaritmo en la energía libre',p:[
r`$\Delta G=\Delta G^{\circ\prime}+RT\ln Q$. El valor con el superíndice es el de las condiciones estándar, con todo a $1\ud{M}$ y pH 7. $Q$ es el cociente entre productos y reactivos, en mol/L. Si hay menos productos que en el estándar, $Q<1$, el logaritmo es negativo y la reacción libera más energía.`]}],
niveles:{
base:[
{t:'Tres piezas',p:[
{lista:['Una **base nitrogenada**. Las púricas, adenina (A) y guanina (G), tienen dos anillos. Las pirimidínicas, citosina (C), timina (T) y uracilo (U), uno.','Un **azúcar**: desoxirribosa en el ADN y ribosa en el ARN.','Uno, dos o tres **fosfatos**, con carga negativa.']},
'La base con el azúcar, sin fosfato, se llama **nucleósido**. Al unir nucleótidos, el fosfato de uno se engancha al azúcar del siguiente. El esqueleto es una fila de azúcares y fosfatos, y las bases quedan a un lado, como las letras de un texto.',
{tabla:{cab:['','ADN','ARN'],filas:[['Azúcar','Desoxirribosa','Ribosa'],['Bases','A, G, C, T','A, G, C, U'],['Cadenas','Casi siempre dos','Casi siempre una'],['Duración','Muy estable','Se degrada pronto'],['Función','Guardar la información','Copiarla, llevarla, regular y catalizar']]}}]},
{t:'El ATP',p:[
'El **ATP** es un nucleótido con adenina, ribosa y tres fosfatos. Al soltar el último libera energía, que la célula acopla a tareas que la necesitan: contraer un músculo, bombear iones o fabricar proteínas. Luego se recarga con la energía de los alimentos o de la luz.',
'No es un almacén. Si dejaras de fabricarlo, el que tienes duraría unos segundos. Una persona recicla cada día una cantidad de ATP parecida a su propio peso, aunque en cada momento solo tenga unas decenas o cien gramos.',
r`La **adenosina** se acumula en el cerebro cuando gasta mucho ATP y da sueño. La cafeína ocupa sus receptores sin activarlos.`]}],
intermedio:[
{t:'Direcciones: 5′ y 3′',p:[
r`Los carbonos del azúcar se numeran con una prima, para distinguirlos de los de la base. La base está en el 1′. En el 2′ la ribosa tiene un –OH y la desoxirribosa, solo un hidrógeno. El **enlace fosfodiéster** une el 3′ de un azúcar con el 5′ del siguiente. Por eso una cadena tiene dos extremos distintos, y la secuencia se escribe de 5′ a 3′, el sentido en que se fabrica.`,
r`El –OH del 2′ hace al ARN más frágil. En medio básico, ese oxígeno ataca al fosfato vecino y corta la cadena. El ADN no lo tiene y aguanta miles de años en condiciones favorables.`,
r`El ADN usa timina en lugar de uracilo por una razón de seguridad. La citosina pierde a veces su grupo amino y se convierte en uracilo. Como el uracilo no es una letra normal del ADN, la célula reconoce el error y lo repara ([[B02.03]]).`]},
{t:'Las reglas de Chargaff',p:[
r`Erwin Chargaff midió las bases del ADN de muchas especies. La cantidad total cambiaba de una a otra, pero siempre había tanta A como T y tanta G como C:`,
{f:r`\%A=\%T,\qquad\%G=\%C,\qquad\%A+\%G=50\,\%`},
r`Es consecuencia de que las bases van emparejadas en las dos cadenas ([[B01.08]]). El contenido en G+C varía entre un 20 y un 75 % según la bacteria. En los humanos es del 41 %. En un ARN o un virus de cadena sencilla la regla no se cumple.`]},
{t:'Otros nucleótidos con oficio',p:[
{tabla:{cab:['Nucleótido','Papel'],filas:[['GTP','Síntesis de proteínas y señales'],['AMP cíclico','Mensajero dentro de la célula'],['NAD⁺ y FAD','Transportan electrones en el metabolismo'],['Coenzima A','Transporta grupos acilo'],['UDP-glucosa','Glucosa activada para fabricar glucógeno']]}},
'En varios de ellos la parte de adenosina no participa en la reacción. Sirve de asa para que las enzimas los reconozcan.']}],
carrera:[
{t:'Cuánta energía da el ATP de verdad',p:[
r`En condiciones estándar, la hidrólisis de ATP a ADP y fosfato libera $\Delta G^{\circ\prime}=-30,5\ud{kJ/mol}$. En la célula hay mucho más ATP que ADP, y el valor real es`,
{f:r`\Delta G=\Delta G^{\circ\prime}+RT\ln\frac{[\mathrm{ADP}][\mathrm{P_i}]}{[\mathrm{ATP}]}`},
r`y ronda los $-50\ud{kJ/mol}$. La energía no está «en el enlace», que cuesta romper como cualquier otro. Está en la diferencia: los productos son más estables, porque se separan cargas negativas, el fosfato libre tiene más formas resonantes y se hidratan mejor. Y, sobre todo, en que la célula mantiene la reacción a unos ocho órdenes de magnitud del equilibrio.`,
r`El ATP es a la vez inestable en términos de energía y lento en reaccionar sin enzima. Esa combinación permite que la célula decida dónde se gasta ([[Q12.07]]).`]},
{t:'Fabricar nucleótidos y fármacos',p:[
r`Las células los fabrican desde cero o reciclan bases. La ribonucleótido reductasa convierte ribonucleótidos en desoxirribonucleótidos, y es un punto de control antes de copiar el ADN. Las células que se dividen mucho dependen de ella, y por eso es una diana en cáncer.`,
{lista:['El **metotrexato** bloquea la regeneración del folato que hace falta para fabricar timina.','El **5-fluorouracilo** bloquea directamente la enzima que la produce.','El **aciclovir** y la **zidovudina** son nucleósidos sin 3′-OH: se incorporan a la cadena nueva de un virus y la cortan.','El **alopurinol** frena la degradación de las purinas a ácido úrico, que causa la gota.']}]},
{t:'Medir ácidos nucleicos',p:[
r`Las bases absorben luz ultravioleta, con un máximo cerca de $260\ud{nm}$. Una absorbancia de 1 en una cubeta de $1\ud{cm}$ corresponde a $50\ud{\mu g/mL}$ de ADN de doble cadena, a $40$ de ARN y a unos $33$ de ADN de cadena sencilla. La doble cadena absorbe menos porque las bases apiladas se hacen sombra electrónica: es el **efecto hipocrómico**.`,
r`El cociente $A_{260}/A_{280}$ indica la pureza. En ADN limpio está cerca de $1,8$ y en ARN, de $2,0$. Si es menor, suele haber proteína o fenol.`]}]},
formulas:[
{n:'Reglas de Chargaff',f:r`\%A=\%T,\qquad\%G=\%C`,d:'Solo para ADN de doble cadena.'},
{n:'Hidrólisis del ATP',f:r`\mathrm{ATP}+\mathrm{H_2O}\to\mathrm{ADP}+\mathrm{P_i}`,d:r`$\Delta G^{\circ\prime}=-30,5\ud{kJ/mol}$. En la célula, unos $-50$.`},
{n:'Energía libre real',f:r`\Delta G=\Delta G^{\circ\prime}+RT\ln\frac{[\mathrm{ADP}][\mathrm{P_i}]}{[\mathrm{ATP}]}`,d:'Concentraciones en mol/L.'},
{n:'Concentración de ADN',f:r`c=50\ud{\mu g/mL}\cdot A_{260}\cdot\text{dilución}`,d:'Doble cadena y cubeta de 1 cm. Fiable con absorbancias entre 0,1 y 1.'}],
ejemplo:{t:'¿Cuántas células había en la muestra?',p:[
r`Se extrae ADN humano en $100\ud{\mu L}$. Diluido 50 veces da $A_{260}=0,35$ y $A_{280}=0,19$. ¿Es puro? ¿De cuántas células viene? Un par de bases pesa unos $650\ud{g/mol}$ y una célula diploide tiene $6,2\cdot10^9$ pares.`,
{pasos:[
['Pureza',r`$\frac{0,35}{0,19}=1,84$. Es bueno.`],
['Concentración',r`$50\cdot0,35\cdot50=875\ud{\mu g/mL}$.`],
['Cantidad total',r`$875\ud{\mu g/mL}\cdot0,1\ud{mL}=87,5\ud{\mu g}$.`],
['ADN de una célula',r`$\frac{6,2\cdot10^9\cdot650}{6,022\cdot10^{23}}=6,7\cdot10^{-12}\ud{g}=6,7\ud{pg}$.`],
['Células',r`$\frac{87,5\cdot10^{-6}}{6,7\cdot10^{-12}}=1,3\cdot10^7$, unos trece millones.`]]}],
fin:['Comprobación: un mililitro de sangre tiene de 4 a 10 millones de leucocitos, las únicas células de la sangre con núcleo. La muestra equivale a unos dos mililitros de sangre, una cantidad razonable.'],
comprueba:[['50[μg/mL]*0.35*50*0.1[mL]',87.5,'μg'],['6.2e9*650[g/mol]/(6.022e23[mol^-1])',6.69,'pg'],['87.5[μg]/(6.69[pg])/1e7',1.31,''],['0.35/0.19',1.84,'']]},
ejercicios:[
{nivel:'base',p:'Un ADN de doble cadena tiene un 30 % de adenina. ¿Qué porcentaje tiene de guanina?',calc:'(1-2*0.3)/2',r:20,u:'%',pista:'La timina es igual a la adenina. Reparte lo que queda.',sol:r`A y T suman 60 %. Queda un 40 %, y la mitad es guanina: $20\ud{\%}$.`},
{nivel:'base',p:'Los pares de bases están separados 0,34 nm. ¿Cuántos metros mide un genoma humano de 3100 millones de pares?',calc:'3.1e9*0.34[nm]',r:1.05,u:'m',pista:'Un metro tiene mil millones de nanómetros.',sol:r`$3,1\cdot10^9\cdot0,34\cdot10^{-9}=1,05\ud{m}$. Una célula tiene dos copias, unos dos metros.`},
{nivel:'intermedio',p:'¿Cuántos picomoles hay en 1 μg de un plásmido de 3000 pares de bases? (650 g/mol por par)',calc:'1[μg]/(3000*650[g/mol])',r:.513,u:'pmol',pista:'Calcula la masa molar del plásmido.',sol:r`$M=1,95\cdot10^6\ud{g/mol}$. $\frac{10^{-6}}{1,95\cdot10^6}=5,13\cdot10^{-13}\ud{mol}=0,513\ud{pmol}$.`},
{nivel:'intermedio',p:'Una muestra de ADN diluida 20 veces da una absorbancia de 0,60 a 260 nm. ¿Qué concentración tiene sin diluir, en μg/mL?',calc:'50[μg/mL]*0.6*20',r:600,u:'μg/mL',pista:'Una absorbancia de 1 son 50 μg/mL.',sol:r`$50\cdot0,60\cdot20=600\ud{\mu g/mL}$.`},
{nivel:'carrera',p:r`En una célula a 310 K hay 5 mM de ATP, 0,5 mM de ADP y 5 mM de fosfato. ¿Cuánto vale $\Delta G$ de la hidrólisis, en kJ/mol?`,calc:'-30.5[kJ/mol]+8.314[J/mol/K]*310[K]*ln(5e-4)',r:-50.1,u:'kJ/mol',pista:'Pon las concentraciones en mol/L antes de calcular el cociente.',sol:r`$Q=\frac{0,5\cdot10^{-3}\cdot5\cdot10^{-3}}{5\cdot10^{-3}}=5\cdot10^{-4}$. $-30,5+2,577\cdot(-7,60)=-50,1\ud{kJ/mol}$.`},
{nivel:'carrera',p:'Una persona gasta 8400 kJ al día y un 40 % pasa por el ATP, a 50 kJ/mol. ¿Cuántos kilogramos de ATP (507 g/mol) recicla?',calc:'8400[kJ]*0.4/(50[kJ/mol])*507[g/mol]',r:34.1,u:'kg',pista:'Calcula los moles y después la masa.',sol:r`$\frac{8400\cdot0,4}{50}=67,2\ud{mol}$, que pesan $67,2\cdot0,507=34,1\ud{kg}$. Con ejercicio intenso se supera el propio peso.`}],
errores:[
['Decir que la energía del ATP sale de romper un enlace','Romper enlaces siempre cuesta energía. Se libera porque los productos son más estables y están lejos del equilibrio.'],
['Aplicar las reglas de Chargaff al ARN','Solo valen si cada base tiene su pareja en otra cadena.'],
['Confundir nucleósido y nucleótido','El nucleótido lleva fosfato. El nucleósido, no.']],
test:[
['base','¿Qué base está en el ARN y no en el ADN?',['Timina','Uracilo','Citosina'],1,'Ocupa el lugar de la timina.'],
['base','¿Qué partes tiene un nucleótido?',['Base, azúcar y fosfato','Base, lípido y fosfato','Aminoácido, azúcar y fosfato'],0,'Sin el fosfato sería un nucleósido.'],
['base','¿Para qué usa la célula el ATP?',['Para guardar energía durante semanas o años','Para almacenar genes','Para llevar energía de un proceso a otro'],2,'Se gasta y se recarga sin parar.'],
['intermedio','¿Por qué el ARN es menos estable que el ADN?',['Porque es más corto','Porque tiene un –OH en el 2′','Porque tiene uracilo'],1,'Ese grupo puede atacar al enlace fosfodiéster.'],
['intermedio','¿Qué une el enlace fosfodiéster?',['El 3′ de un azúcar y el 5′ del siguiente','Dos bases enfrentadas','El 1′ del azúcar y la base'],0,'Forma el esqueleto de la cadena.'],
['intermedio','Un ácido nucleico tiene 30 % de A, 20 % de T, 25 % de G y 25 % de C. ¿Qué es?',['ADN de doble cadena','ARN','ADN de cadena sencilla'],2,'Tiene timina, pero A y T no coinciden.'],
['carrera',r`¿Por qué $\Delta G$ del ATP es más negativo en la célula que en el estándar?`,['Porque hay mucho ATP y poco ADP','Porque hay más enzimas que lo rompen','Porque el pH es 7'],0,'La célula mantiene la reacción lejos del equilibrio.'],
['carrera','¿Cómo frena el aciclovir a un virus?',['Rompe la cápside que lo protege','Impide su entrada','Corta el crecimiento de su ADN'],2,'Le falta el 3′-OH que necesita el siguiente nucleótido.'],
['carrera',r`Una muestra de ADN tiene $A_{260}/A_{280}=1,4$. ¿Qué sospechas?`,['Que contiene ARN','Que contiene proteína','Que es muy pura'],1,'Las proteínas absorben a 280 nm y bajan el cociente.']],
resumen:['Un nucleótido es base, azúcar y fosfato.','El ADN lleva desoxirribosa y timina, y el ARN, ribosa y uracilo.','En el ADN de doble cadena hay tanta A como T y tanta G como C.','El ATP transporta energía y libera unos 50 kJ/mol en las condiciones de la célula.'],
fuentes:[BIO('3.5','Nucleic Acids','3-5-nucleic-acids'),BIO('6.4','ATP: Adenosine Triphosphate','6-4-atp-adenosine-triphosphate'),wiki('Nucleótido','Nucle%C3%B3tido')]
})

ampliar('B01.08',{
minutos:60,
pregunta:'¿Cómo cabe un hilo de dos metros en un núcleo de seis milésimas de milímetro?',
clave:r`Porque es finísimo: dos nanómetros de grosor. El **ADN** es una doble hélice de dos cadenas que van en sentidos opuestos, unidas por parejas de bases: A con T y G con C. Cada cadena contiene la información para rehacer la otra. El **ARN**, de una sola cadena, se pliega sobre sí mismo y adopta formas tan variadas como las proteínas.`,
objetivos:['Describir la doble hélice con sus medidas.','Escribir la cadena complementaria de una secuencia.','Estimar la temperatura de fusión de un ADN.','Explicar el superenrollamiento con el número de enlace.'],
requiere:['B01.07'],
abre:['B01.09','B02.02','B03.04','B15.02'],
matematicas:[
{t:'Longitud por pieza',p:[
r`La hélice avanza $0,34\ud{nm}$ por par de bases y da una vuelta cada $10,5$. La longitud es el número de pares por $0,34$ y el número de vueltas, el de pares entre $10,5$. Son dos proporciones directas.`]},
{nivel:'carrera',t:'Contar vueltas en un lazo cerrado',p:[
r`Si dos cuerdas enrolladas se cierran cada una sobre sí misma, el número de veces que una rodea a la otra ya no puede cambiar sin cortar. Es una propiedad **topológica**: puedes deformar el lazo y repartir las vueltas de otra manera, pero la suma se mantiene.`]}],
niveles:{
base:[
{t:'La escalera de caracol',p:[
'En 1953, James Watson y Francis Crick propusieron la doble hélice con las reglas de Chargaff y las imágenes de rayos X de Rosalind Franklin, Raymond Gosling y Maurice Wilkins. Los pasamanos son azúcares y fosfatos. Los peldaños, parejas de bases.',
{lista:['**A con T**, con dos enlaces de hidrógeno.','**G con C**, con tres.','Las dos cadenas son **antiparalelas**: una va de 5′ a 3′ y la otra, al revés.','La hélice mide 2 nm de ancho y da una vuelta cada 10,5 pares, unos 3,6 nm.']},
'Siempre se empareja una base grande con una pequeña, y así la anchura es la misma en toda la molécula. Las parejas permiten copiar: si separas las cadenas, cada una dice cómo tiene que ser la que falta.']},
{t:'Escribir la cadena complementaria',p:[
'Dada 5′-ATGCCA-3′, se busca la pareja de cada base: 3′-TACGGT-5′. Por convenio se escribe de 5′ a 3′, así que se lee al revés: 5′-TGGCAT-3′.',
{figura:esquema({alto:190,titulo:'Dos cadenas de ADN antiparalelas con seis pares de bases',piezas:[...'ATGCCA'.split('').flatMap((b,i)=>{const x=130+i*60,c={A:'T',T:'A',G:'C',C:'G'}[b];return [['linea',x,70,x,120,{raya:true}],['circulo',x,58,16,{relleno:'var(--c1)'}],['texto',x,63,b],['circulo',x,132,16,{relleno:'var(--c2)'}],['texto',x,137,c]]}),['texto',85,63,'5′'],['texto',480,63,'3′'],['texto',85,137,'3′'],['texto',480,137,'5′'],['flecha',230,25,330,25,'',{}],['flecha',330,170,230,170,'',{color:'var(--c2)'}]]}),pie:'Las flechas indican el sentido de 5′ a 3′ de cada cadena.'},
'En el ARN la A se empareja con U. Los principales tipos de ARN son el **mensajero**, que lleva la copia de un gen, el **ribosómico**, que forma los ribosomas, y el de **transferencia**, que trae los aminoácidos.']}],
intermedio:[
{t:'Qué mantiene unida la hélice',p:[
r`Los enlaces de hidrógeno dan la **especificidad**: solo encajan las parejas correctas. Pero buena parte de la estabilidad viene del **apilamiento** de las bases, planas, unas sobre otras, que excluye el agua y las acerca. En contra actúan los fosfatos, todos negativos, que se repelen. Por eso la sal estabiliza la hélice: los cationes apantallan esa repulsión.`,
r`La hélice tiene un **surco mayor** y otro **menor**, porque los azúcares no están justo enfrente. En el mayor quedan a la vista grupos distintos para cada pareja, y ahí leen la secuencia muchas proteínas sin separar las cadenas ([[B02.09]]).`,
{tabla:{cab:['Forma','Giro','Pares por vuelta','Cuándo aparece'],filas:[['B','A la derecha','10,5','La normal en la célula'],['A','A la derecha','11','ARN de doble cadena y ADN deshidratado'],['Z','A la izquierda','12','Tramos con G y C alternadas']]}}]},
{t:'Fundir el ADN',p:[
r`Al calentar, las cadenas se separan. En la **temperatura de fusión** $T_m$, la mitad está separada. Se sigue midiendo la absorbancia a $260\ud{nm}$, que sube cerca de un 40 %. Es más alta con más G+C, cadenas más largas y más sal. Para fragmentos cortos, de menos de unos 20 nucleótidos, hay una regla rápida:`,
{f:r`T_m\approx2\,(A+T)+4\,(G+C)`},
r`en grados Celsius, contando las bases de una cadena. Para fragmentos largos se usa`,
{f:r`T_m\approx81,5+16,6\log[\mathrm{Na^+}]+0,41\,(\%GC)-\frac{675}{N}`},
'Al enfriar despacio, las cadenas vuelven a encontrar a su pareja: **hibridan**. En esto se basan la PCR, las sondas y los chips de ADN ([[B02.11]]).']}],
carrera:[
{t:'Superenrollamiento',p:[
r`En un ADN circular cerrado, el **número de enlace** $Lk$ es las veces que una cadena rodea a la otra. Se reparte entre el giro de la hélice, $Tw$, y los cruces del eje consigo mismo, $Wr$:`,
{f:r`Lk=Tw+Wr`},
r`Relajado vale $Lk_0=\frac{N}{10,5}$. En las células suele haber menos, y la diferencia relativa, $\sigma=\frac{Lk-Lk_0}{Lk_0}$, ronda $-0,06$. Ese **superenrollamiento negativo** compacta la molécula y facilita abrirla, porque separar las cadenas en una zona alivia la tensión.`,
r`Solo cortando se cambia $Lk$. Lo hacen las **topoisomerasas**: las de tipo I cortan una cadena y lo cambian de uno en uno. Las de tipo II cortan las dos, pasan otro tramo por el hueco y lo cambian de dos en dos. La girasa bacteriana introduce vueltas negativas con ATP, y las quinolonas, unos antibióticos, la bloquean. En los eucariotas, el enrollamiento alrededor de las histonas cumple esa función.`]},
{t:'Termodinámica de vecinos',p:[
r`La estabilidad de un dúplex corto se predice sumando la contribución de cada par de escalones vecinos, que incluye el apilamiento. Con las sumas $\Delta H$ y $\Delta S$, y dos cadenas distintas en igual cantidad,`,
{f:r`T_m=\frac{\Delta H}{\Delta S+R\ln(C_T/4)}`},
r`donde $C_T$ es la concentración total de cadenas. La temperatura de fusión de un dúplex corto depende de cuánto ADN hay, porque para formarse tienen que encontrarse dos moléculas. Es el método que usan los programas que diseñan cebadores.`]},
{t:'El ARN se pliega',p:[
r`Una cadena de ARN se empareja consigo misma en **horquillas**, con pares normales y también G·U. Las horquillas se apoyan unas en otras y forman estructuras terciarias, casi siempre con ayuda de iones $\mathrm{Mg^{2+}}$. El ARN de transferencia tiene forma de L. El ribosómico contiene miles de nucleótidos con una forma tan precisa como la de una enzima.`,
'Las secuencias ricas en G pueden formar cuádruplex, con cuatro guaninas en un plano alrededor de un ion potasio. Aparecen en los telómeros y en los promotores de algunos genes. Su importancia en la célula se sigue estudiando.']}]},
formulas:[
{n:'Longitud de un ADN',f:r`L=0,34\,N\ud{nm}`,d:r`Forma B, con $N$ pares de bases.`},
{n:'Fusión de fragmentos cortos',f:r`T_m\approx2(A+T)+4(G+C)`,d:'En °C, para menos de unos 20 nucleótidos y sal cercana a 1 M. Es una estimación.'},
{n:'Fusión de fragmentos largos',f:r`T_m\approx81,5+16,6\log[\mathrm{Na^+}]+0,41(\%GC)-\frac{675}{N}`,d:r`En °C. $[\mathrm{Na^+}]$ en mol/L y $N$ en pares de bases.`},
{n:'Número de enlace',f:r`Lk=Tw+Wr,\qquad\sigma=\frac{Lk-Lk_0}{Lk_0}`,d:r`ADN circular cerrado. $Lk$ es siempre un número entero.`}],
ejemplo:{t:'La girasa y un plásmido',p:[
r`Un plásmido de 4200 pares de bases está relajado. La girasa quita 24 vueltas. ¿Cuánto vale $\sigma$? Si la tensión se usara entera para abrir la hélice, ¿cuántos pares se separarían? ¿Cuántos ATP gasta, a dos por ciclo?`,
{pasos:[
['Enlace relajado',r`$Lk_0=\frac{4200}{10,5}=400$.`],
['Enlace final',r`$Lk=400-24=376$.`],
['Densidad de superenrollamiento',r`$\sigma=\frac{-24}{400}=-0,06$.`],
['Pares abiertos',r`Cada vuelta perdida equivale a $10,5$ pares sin enrollar: $24\cdot10,5=252$.`],
['Gasto',r`Cada ciclo cambia $Lk$ en 2. Son 12 ciclos y 24 ATP.`]]}],
fin:['Comprobación: es el valor típico de una bacteria. En la realidad la mayor parte de la tensión se queda en forma de cruces y la hélice sigue cerrada, pero abrir los 10 o 15 pares que necesita la ARN polimerasa sale barato.'],
comprueba:[['4200/10.5',400,''],['-24/400',-.06,''],['24*10.5',252,''],['81.5+16.6*ln(0.1)/ln(10)+0.41*50-675/500',84.05,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas vueltas da un ADN de 10 500 pares de bases, a 10,5 pares por vuelta?',calc:'10500/10.5',r:1000,u:'',pista:'Divide.',sol:r`$\frac{10\,500}{10,5}=1000$ vueltas.`},
{nivel:'base',p:'Un ADN tiene 40 pares A-T y 60 pares G-C. ¿Cuántos enlaces de hidrógeno mantienen unidas las cadenas?',calc:'40*2+60*3',r:260,u:'',pista:'Dos por cada A-T y tres por cada G-C.',sol:r`$40\cdot2+60\cdot3=260$.`},
{nivel:'intermedio',p:'Un cebador de 20 nucleótidos tiene 12 entre G y C. ¿Qué temperatura de fusión da la regla rápida, en °C?',calc:'2*8+4*12',r:64,u:'',pista:'Los otros 8 son A o T.',sol:r`$2\cdot8+4\cdot12=64$ °C.`},
{nivel:'intermedio',p:'Estima en °C la temperatura de fusión de un fragmento de 500 pares con un 50 % de G+C en sal 0,1 M.',calc:'81.5+16.6*ln(0.1)/ln(10)+0.41*50-675/500',r:84,u:'',pista:r`$\log0,1=-1$.`,sol:r`$81,5-16,6+20,5-1,35=84$ °C, redondeando.`},
{nivel:'carrera',p:r`Un plásmido de 5250 pares de bases tiene $Lk=470$. ¿Cuánto vale $\sigma$?`,calc:'(470-5250/10.5)/(5250/10.5)',r:-.06,u:'',pista:r`$Lk_0=\frac{N}{10,5}$.`,sol:r`$Lk_0=500$. $\sigma=\frac{470-500}{500}=-0,06$.`},
{nivel:'carrera',p:r`Un dúplex tiene $\Delta H=-300\ud{kJ/mol}$ y $\Delta S=-0,85\ud{kJ/(mol\,K)}$. Con una concentración total de cadenas de $1\ud{\mu M}$, ¿cuál es su $T_m$, en kelvin?`,calc:'-300[kJ/mol]/(-0.85[kJ/mol/K]+8.314[J/mol/K]*ln(1e-6/4))',r:307,u:'K',tol:.003,pista:r`$R\ln(C_T/4)$ también es negativo.`,sol:r`$R\ln(2,5\cdot10^{-7})=-0,126\ud{kJ/(mol\,K)}$. $T_m=\frac{-300}{-0,85-0,126}=307\ud{K}$, unos 34 °C.`}],
errores:[
['Escribir la cadena complementaria sin invertirla','Hay que leerla también de 5′ a 3′. La complementaria de 5′-ATG-3′ es 5′-CAT-3′.'],
['Pensar que solo los enlaces de hidrógeno sujetan la hélice','El apilamiento de las bases aporta buena parte de la estabilidad.'],
['Creer que la forma B es la única','Hay formas A y Z, y el ARN de doble cadena está en forma A.']],
test:[
['base','¿Cuál es la cadena complementaria de 5′-GATC-3′, escrita de 5′ a 3′?',['5′-CTAG-3′','5′-GATC-3′','5′-GTAC-3′'],1,'Es un palíndromo: se lee igual en las dos cadenas.'],
['base','¿Qué pareja es más difícil de separar?',['A con T','Las dos igual','G con C'],2,'Tiene tres enlaces de hidrógeno y se apila mejor.'],
['base','¿Qué significa que las cadenas son antiparalelas?',['Que van en sentidos opuestos','Que no se tocan','Que tienen distinta longitud'],0,'Una va de 5′ a 3′ y la otra de 3′ a 5′.'],
['intermedio','Al añadir sal a una disolución de ADN, ¿qué le pasa a su temperatura de fusión?',['Baja','Sube','No cambia'],1,'Los cationes reducen la repulsión entre fosfatos.'],
['intermedio','¿Por dónde leen la secuencia muchas proteínas reguladoras?',['Por el esqueleto de fosfatos','Por los extremos','Por el surco mayor'],2,'Ahí cada pareja muestra grupos distintos.'],
['intermedio','¿Cómo se nota que un ADN se funde?',['Aumenta la absorbancia a 260 nm','Se vuelve azul','Precipita al fondo de la cubeta'],0,'Las bases dejan de estar apiladas y absorben más.'],
['carrera','¿Qué hace falta para cambiar el número de enlace de un plásmido?',['Calentarlo','Cortar al menos una cadena','Estirarlo'],1,'Es una propiedad topológica.'],
['carrera','¿En cuánto cambia el número de enlace una topoisomerasa II en cada ciclo?',['En 1','En 10,5','En 2'],2,'Corta las dos cadenas y pasa otro tramo por el hueco.'],
['carrera',r`¿Por qué la $T_m$ de un dúplex corto depende de su concentración?`,['Porque se tienen que encontrar dos moléculas','Porque absorbe más luz cuando está concentrado','Porque cambia el pH'],0,'Es un equilibrio bimolecular.']],
resumen:['El ADN es una doble hélice antiparalela con parejas A-T y G-C.','Mide 0,34 nm por par y da una vuelta cada 10,5.','El calor separa las cadenas, y cuesta más con mucho G+C y mucha sal.','El ADN circular guarda tensión en forma de superenrollamiento, que controlan las topoisomerasas.','El ARN se pliega sobre sí mismo y puede catalizar.'],
fuentes:[BIO('14.2','DNA Structure and Sequencing','14-2-dna-structure-and-sequencing'),MIC('10.2','Structure and Function of DNA','10-2-structure-and-function-of-dna'),MIC('10.3','Structure and Function of RNA','10-3-structure-and-function-of-rna'),wiki('Ácido desoxirribonucleico','%C3%81cido_desoxirribonucleico')]
})

ampliar('B01.09',{
minutos:60,
pregunta:'¿Cómo encuentra un anticuerpo su virus entre millones de moléculas distintas?',
clave:r`Probando y soltando. Choca con todo, pero solo se queda donde muchas **interacciones débiles** encajan a la vez. Cada una por separado se rompe enseguida. Juntas dan uniones firmes, específicas y reversibles. Su fuerza se mide con la **constante de disociación**, $K_d$.`,
objetivos:['Enumerar las interacciones débiles y su energía.','Calcular la ocupación de un receptor a partir de su constante de disociación.','Relacionar la constante de disociación con la energía libre y con los tiempos de unión.','Corregir la ocupación cuando el ligando se agota.'],
requiere:['B01.01','B01.05'],
abre:['B02.09','B03.09','B07.04','B13.08'],
matematicas:[
{t:'Fracción de sitios ocupados',p:[
r`Si de 20 sillas hay 15 ocupadas, la fracción es $\theta=\frac{15}{20}=0,75$. En una población de receptores, $\theta$ también es la probabilidad de que uno cualquiera esté ocupado en un momento dado.`]},
{nivel:'carrera',t:'La ecuación de segundo grado',p:[
r`Las soluciones de $x^2-bx+c=0$ son $x=\frac{b\pm\sqrt{b^2-4c}}{2}$. Cuando $x$ es una cantidad de complejo formado, solo sirve la solución con signo menos, porque no puede haber más complejo que moléculas de partida.`]}],
niveles:{
base:[
{t:'Muchas manos pequeñas',p:[
{tabla:{cab:['Interacción','Entre qué','Energía aproximada en agua'],filas:[['Enlace covalente (para comparar)','Átomos que comparten electrones','200 a 500 kJ/mol'],['Iónica o puente salino','Cargas opuestas','5 a 20 kJ/mol'],['Enlace de hidrógeno','H unido a N u O, con otro N u O','2 a 20 kJ/mol'],['Van der Waals','Cualquier par de átomos que se toquen','1 a 4 kJ/mol'],['Efecto hidrófobo','Partes apolares que esconden su superficie','Unos 3 kJ/mol por cada carbono']]}},
r`A la temperatura del cuerpo, la agitación térmica vale unos $2,6\ud{kJ/mol}$. Una sola interacción débil se rompe sin parar. Diez a la vez, no. Es como un velcro: cada gancho es débil y el conjunto sujeta.`]},
{t:'Encajar para reconocer',p:[
'Para que todas las interacciones se formen a la vez, las dos superficies tienen que ser **complementarias** en forma, en carga y en zonas apolares. Un hueco mal colocado o dos cargas iguales enfrentadas bastan para impedirlo. De ahí viene la especificidad de enzimas, anticuerpos y receptores.',
'Que sean débiles es una ventaja. Permiten soltar. Una hormona tiene que irse de su receptor para que la señal termine, y la hemoglobina tiene que dejar el oxígeno en los tejidos.',
r`Cuanto menor es la **constante de disociación** $K_d$, más fuerte es la unión. Es la concentración de ligando con la que la mitad de los sitios está ocupada.`]}],
intermedio:[
{t:'La curva de unión',p:[
r`Para un sitio, $P+L\rightleftharpoons PL$ y`,
{f:r`K_d=\frac{[P][L]}{[PL]},\qquad\theta=\frac{[L]}{K_d+[L]}`},
{figura:grafica({x:[-2,2],y:[0,100],ejeX:'log([L]/Kd)',ejeY:'ocupación (%)',titulo:'Porcentaje de sitios ocupados según la concentración de ligando en escala logarítmica',series:[{f:x=>100*10**x/(1+10**x),nombre:'un sitio'}],marcas:[{x:0,y:50,texto:'[L] = Kd'}]}),pie:'Para pasar del 9 al 91 % de ocupación hay que multiplicar el ligando por cien.'},
{tabla:{cab:['Unión','Kd típica'],filas:[['Enzima con su sustrato','De 1 μM a 10 mM'],['Hormona y receptor','De 0,1 a 10 nM'],['Anticuerpo y antígeno','De 0,01 a 100 nM'],['Biotina y estreptavidina','Unos 0,00001 nM']]}},
r`La estructura matemática es la de Michaelis y Menten ([[B01.06]]), porque las dos describen sitios que se saturan.`]},
{t:'De la afinidad a la energía',p:[
{f:r`\Delta G^\circ=RT\ln K_d`},
r`con $K_d$ en mol/L. A 25 °C, cada factor 10 en la afinidad vale $5,7\ud{kJ/mol}$. Es decir, un solo enlace de hidrógeno bien colocado puede multiplicar la afinidad por diez. Y una mutación que lo quite puede estropear la unión.`,
r`Las interacciones suman energías, y las energías que se suman multiplican afinidades. Por eso, si un anticuerpo se agarra con sus dos brazos a la misma superficie, la unión total, llamada **avidez**, es mucho mayor que la de cada brazo.`]}],
carrera:[
{t:'Cargas en agua con sal',p:[
r`La energía entre dos cargas, por mol, es`,
{f:r`E=\frac{138,9\;z_1z_2}{\varepsilon_r\,r}\ud{kJ/mol}`},
r`con $r$ en nanómetros. En agua, $\varepsilon_r\approx80$ y la energía es pequeña. Dentro de una proteína es de 4 a 10 y la misma pareja se atrae mucho más. Pero para enterrar las cargas hay que quitarles el agua, y ese coste suele compensar la ganancia.`,
r`Los iones de la disolución apantallan las cargas. Su efecto se nota hasta la **longitud de Debye**, $\frac{0,304}{\sqrt I}\ud{nm}$ para sales monovalentes a 25 °C, con la fuerza iónica $I$ en mol/L. En la célula, con $I\approx0,15$, son $0,8\ud{nm}$. Por eso subir la sal suelta las proteínas que se unen al ADN por sus cargas.`]},
{t:'La unión tiene dos tiempos',p:[
r`$K_d$ es el cociente de dos constantes de velocidad:`,
{f:r`K_d=\frac{k_{\text{off}}}{k_{\text{on}}},\qquad t_{1/2}=\frac{\ln2}{k_{\text{off}}}`},
r`$k_{\text{on}}$ está limitada por la difusión y suele estar entre $10^5$ y $10^7\ud{M^{-1}\,s^{-1}}$ en las proteínas. Las diferencias de afinidad se deben casi siempre a $k_{\text{off}}$: las uniones fuertes son las que tardan en soltarse. En un fármaco, el **tiempo de residencia** puede importar más que $K_d$, porque sigue unido cuando ya se ha eliminado de la sangre.`]},
{t:'Cuando el ligando se agota',p:[
r`La fórmula $\theta=\frac{[L]}{K_d+[L]}$ usa el ligando **libre**. Si hay mucho más ligando que receptor, el libre es casi el total. Si no, hay que descontar lo que se ha unido y sale una ecuación de segundo grado:`,
{f:r`[PL]=\frac{(P_t+L_t+K_d)-\sqrt{(P_t+L_t+K_d)^2-4P_tL_t}}{2}`},
r`Es un error frecuente al medir uniones muy fuertes. Si $P_t$ es mucho mayor que $K_d$, la curva se convierte en dos rectas y lo que se mide es cuántos sitios hay, y no la afinidad.`,
r`La forma también puede cambiar al unirse. En el **ajuste inducido**, el ligando llega y la proteína se adapta. En la **selección conformacional**, la proteína ya visita a ratos la forma adecuada y el ligando la atrapa. En muchos casos ocurren las dos cosas.`]}]},
formulas:[
{n:'Ocupación de un sitio',f:r`\theta=\frac{[L]}{K_d+[L]}`,d:r`$[L]$ es el ligando libre, en las mismas unidades que $K_d$. Sitios iguales e independientes.`},
{n:'Energía libre de unión',f:r`\Delta G^\circ=RT\ln K_d`,d:r`$K_d$ en mol/L. Negativa si $K_d<1\ud{M}$.`},
{n:'Vida media del complejo',f:r`t_{1/2}=\frac{\ln2}{k_{\text{off}}}`,d:r`$k_{\text{off}}$ en $\mathrm{s^{-1}}$. No depende de la concentración.`},
{n:'Energía entre dos cargas',f:r`E=\frac{138,9\,z_1z_2}{\varepsilon_r r}\ud{kJ/mol}`,d:r`$r$ en nanómetros. $\varepsilon_r$ es la permitividad relativa del medio.`}],
ejemplo:{t:'¿Cuánto fármaco está unido?',p:[
r`Un ensayo tiene $5\ud{nM}$ de receptor y $10\ud{nM}$ de fármaco, con $K_d=2\ud{nM}$. ¿Qué fracción del receptor está ocupada?`,
{pasos:[
['Estimación rápida',r`Con el fármaco total: $\frac{10}{2+10}=83\ud{\%}$.`],
['¿Vale?',r`Si se ocuparan 4 nM de receptor, el fármaco libre bajaría a 6. No es despreciable y hay que usar la ecuación completa.`],
['Suma',r`$P_t+L_t+K_d=5+10+2=17\ud{nM}$.`],
['Complejo',r`$\frac{17-\sqrt{17^2-4\cdot5\cdot10}}{2}=\frac{17-9,43}{2}=3,78\ud{nM}$.`],
['Ocupación',r`$\frac{3,78}{5}=76\ud{\%}$.`]]}],
fin:[r`Comprobación con el fármaco libre: $10-3,78=6,22\ud{nM}$, y $\frac{6,22}{2+6,22}=76\ud{\%}$. Coincide.`],
comprueba:[['(17-sqrt(17^2-4*5*10))/2',3.78,''],['(17-sqrt(17^2-4*5*10))/2/5',75.7,'%'],['10/12',83.3,'%'],['6.22/(2+6.22)',75.7,'%']]},
ejercicios:[
{nivel:'base',p:'Un enlace covalente O–H cuesta unos 460 kJ/mol y un enlace de hidrógeno en el agua, unos 20. ¿Cuántas veces más fuerte es el primero?',calc:'460/20',r:23,u:'',pista:'Es un cociente.',sol:r`$\frac{460}{20}=23$ veces.`},
{nivel:'base',p:r`Un receptor tiene $K_d=10\ud{nM}$ y hay $30\ud{nM}$ de hormona libre. ¿Qué porcentaje de receptores está ocupado?`,calc:'30/(10+30)',r:75,u:'%',pista:r`$\frac{[L]}{K_d+[L]}$.`,sol:r`$\frac{30}{40}=75\ud{\%}$.`},
{nivel:'intermedio',p:r`Un anticuerpo tiene $K_d=1\ud{nM}$ a 298 K. ¿Cuánto vale su energía libre de unión, en kJ/mol?`,calc:'8.314[J/mol/K]*298[K]*ln(1e-9)',r:-51.3,u:'kJ/mol',pista:'Usa la constante en mol/L.',sol:r`$8,314\cdot298\cdot\ln10^{-9}=-51\,300\ud{J/mol}=-51,3\ud{kJ/mol}$.`},
{nivel:'intermedio',p:'Al añadir un enlace de hidrógeno que aporta 6,0 kJ/mol, ¿por cuánto se multiplica la afinidad a 298 K?',calc:'exp(6[kJ/mol]/(8.314[J/mol/K]*298[K]))',r:11.3,u:'',pista:r`El factor es $e^{E/RT}$.`,sol:r`$e^{6000/2478}=e^{2,42}=11,3$.`},
{nivel:'carrera',p:r`¿Qué energía de atracción, en valor absoluto, tienen dos cargas opuestas de 1 a $0,30\ud{nm}$ en un medio con $\varepsilon_r=4$? Da el resultado en kJ/mol.`,calc:'138.9[kJ/mol]*1[nm]/(4*0.3[nm])',r:116,u:'kJ/mol',pista:'Aplica la fórmula de la energía entre cargas.',sol:r`$\frac{138,9}{4\cdot0,30}=116\ud{kJ/mol}$. En agua, con $\varepsilon_r=80$, serían solo 5,8.`},
{nivel:'carrera',p:r`Un anticuerpo tiene $K_d=1\ud{nM}$ y $k_{\text{on}}=10^6\ud{M^{-1}\,s^{-1}}$. ¿Cuántos segundos tarda en soltarse la mitad de los complejos?`,calc:'ln(2)/(1[nM]*1e6[M^-1*s^-1])',r:693,u:'s',pista:r`$k_{\text{off}}=K_dk_{\text{on}}$.`,sol:r`$k_{\text{off}}=10^{-9}\cdot10^6=10^{-3}\ud{s^{-1}}$. $t_{1/2}=\frac{0,693}{10^{-3}}=693\ud{s}$, casi doce minutos.`}],
errores:[
['Pensar que una constante de disociación alta es una unión fuerte','Es al revés. Cuanto menor es, menos ligando hace falta para ocupar los sitios.'],
['Usar la concentración total cuando hay poco ligando','La fórmula pide el ligando libre.'],
['Creer que lo débil es inútil','Lo débil es lo que permite unir y soltar, que es como funcionan las señales.']],
test:[
['base','¿Qué da especificidad a la unión entre dos moléculas?',['Que sean grandes','Que sus superficies se complementen','Que se unan con enlaces covalentes'],1,'Así se forman muchas interacciones débiles a la vez.'],
['base',r`¿Qué ligando se une con más fuerza?`,[r`El de $K_d=1\ud{nM}$`,r`El de $K_d=1\ud{\mu M}$`,r`El de $K_d=1\ud{mM}$`],0,'Menor constante, mayor afinidad.'],
['base','¿Por qué conviene que una hormona se suelte de su receptor?',['Para que se destruya','Para ahorrar receptores','Para que la señal termine'],2,'Las uniones débiles son reversibles.'],
['intermedio',r`Con $[L]=9K_d$, ¿qué ocupación hay?`,['90 %','99 %','81 %'],0,r`$\frac{9}{10}$.`],
['intermedio','Una mutación empeora la afinidad 100 veces a 25 °C. ¿Cuánta energía de unión se ha perdido?',['Unos 100 kJ/mol','Unos 11 kJ/mol','Unos 2 kJ/mol'],1,r`Son dos factores de diez, a $5,7$ cada uno.`],
['intermedio','¿Qué es la avidez?',['La afinidad de un solo sitio','La velocidad con que se une el primer sitio libre','La fuerza de unión con varios sitios a la vez'],2,'Un anticuerpo con dos brazos unidos tarda mucho más en soltarse.'],
['carrera','¿Qué efecto tiene subir la sal en una unión basada en cargas?',['La debilita','La refuerza','Ninguno'],0,'Los iones apantallan las cargas.'],
['carrera','Dos fármacos tienen la misma afinidad y uno se une diez veces más despacio. ¿Qué más le ocurre?',['Se une a más sitios','Se suelta diez veces más despacio','Se suelta diez veces más deprisa'],1,'El cociente de las dos constantes es el mismo.'],
['carrera',r`Mides una unión con mucho más receptor que $K_d$. ¿Qué obtienes en realidad?`,['La afinidad exacta','La velocidad de unión','El número de sitios'],2,'Casi todo el ligando se une hasta que se acaban los sitios.']],
resumen:['Las interacciones débiles son reversibles y, cuando se suman, específicas.','La constante de disociación es la concentración libre que ocupa la mitad de los sitios.','Cada factor de diez en afinidad vale 5,7 kJ/mol a 25 °C.','Las uniones fuertes suelen serlo porque tardan en soltarse.'],
fuentes:[BIO('2.1','Atoms, Isotopes, Ions, and Molecules','2-1-atoms-isotopes-ions-and-molecules-the-building-blocks'),BIO('9.1','Signaling Molecules and Cellular Receptors','9-1-signaling-molecules-and-cellular-receptors'),ANA('2.2','Chemical Bonds','2-2-chemical-bonds')]
})

ampliar('B01.10',{
minutos:60,
pregunta:'¿Cómo se pasó de una charca con sales a la primera célula?',
clave:r`No se sabe con detalle, y hay que decirlo así. Sí se sabe que las piezas de la vida se forman solas en condiciones naturales, que el ARN puede guardar información y catalizar a la vez, y que las membranas se cierran sin ayuda. Lo que falta es cómo se juntó todo en un sistema capaz de **copiarse y evolucionar**.`,
objetivos:['Situar el origen de la vida en el tiempo.','Describir qué mostró el experimento de Miller y Urey.','Explicar la hipótesis del mundo de ARN y sus problemas.','Calcular rendimientos, equilibrios y el umbral de error.'],
requiere:['B01.07','B01.08','B01.03'],
abre:['B05.09','B06.01'],
matematicas:[
{t:'Potencias de cuatro',p:[
r`Un ARN de $n$ bases tiene $4^n$ secuencias posibles. Como $4^5=1024\approx10^3$, cada cinco bases multiplican por mil las posibilidades. Con 25 bases son ya $10^{15}$.`]},
{nivel:'intermedio',t:'Rendimientos en cadena',p:[
r`Si cada paso sale bien con un rendimiento $p$, después de $n$ pasos queda $p^n$. Con un 90 % por paso y 20 pasos queda $0,9^{20}=12\ud{\%}$. Los procesos largos exigen pasos muy buenos.`]}],
niveles:{
base:[
{t:'Lo que dicen las rocas',p:[
r`La Tierra tiene $4540$ millones de años. Hay agua líquida desde hace unos $4400$, según unos cristales de circón. Los **estromatolitos** de Australia, capas de roca formadas por microbios, tienen unos $3480$. Hay señales químicas más antiguas, pero se discuten.`,
'La vida apareció, por tanto, en los primeros mil millones de años. Todos los seres vivos conocidos comparten el código genético, los mismos veinte aminoácidos y el ATP. Lo más sencillo es que desciendan de un antepasado común, al que se llama **LUCA**. No fue el primer ser vivo, sino el último que tenemos todos en común.',
'Francesco Redi y, sobre todo, Louis Pasteur demostraron que hoy los seres vivos no aparecen de la nada. No es una contradicción: en la Tierra primitiva no había oxígeno que destruyera las moléculas ni otros seres que se las comieran, y hubo millones de años.']},
{t:'El experimento de Miller y Urey',p:[
'En 1953, Stanley Miller puso en un circuito cerrado agua hirviendo, metano, amoniaco e hidrógeno, y saltaron chispas durante una semana. El agua se volvió parda y contenía varios **aminoácidos**. Harold Urey dirigía el trabajo.',
'Hoy se piensa que la atmósfera tenía sobre todo dióxido de carbono y nitrógeno, con los que se obtiene menos. Pero la idea central se mantiene: las piezas de la vida se forman con química corriente. Además, llegan del espacio. En el meteorito de Murchison, caído en 1969, hay decenas de aminoácidos, y se han encontrado bases nitrogenadas en muestras del asteroide Ryugu traídas a la Tierra.']}],
intermedio:[
{t:'El huevo y la gallina',p:[
'El ADN necesita proteínas para copiarse. Las proteínas necesitan ADN para fabricarse. ¿Qué fue antes? Una salida es que ninguna de las dos. El **ARN** guarda información, como el ADN, y cataliza, como las proteínas. La hipótesis del **mundo de ARN** propone una etapa en que hacía las dos cosas.',
{lista:['El centro del ribosoma que une aminoácidos es ARN.','Muchas coenzimas, como el ATP o el NAD⁺, contienen un ribonucleótido, quizá un resto de aquella etapa.','La célula fabrica los desoxirribonucleótidos a partir de los ribonucleótidos.','En el laboratorio se han seleccionado ribozimas que copian otros ARN.']},
'También tiene problemas. La ribosa es inestable y los nucleótidos son difíciles de formar sin enzimas. En 2009 se encontró una ruta que evita fabricar la ribosa por separado y llega a los nucleótidos de pirimidina a partir de moléculas sencillas.']},
{t:'Dónde: dos escenarios',p:[
{tabla:{cab:['','Charcas en tierra','Fuentes hidrotermales submarinas'],filas:[['A favor','Los ciclos de secado concentran y unen piezas. Hay luz ultravioleta para activar reacciones','Energía química constante y gradientes de protones naturales, parecidos a los de las células'],['En contra','Había poca tierra emergida','El agua diluye y rompe polímeros'],['Moléculas de partida','Cianuro y derivados','Hidrógeno y dióxido de carbono']]}},
'No hay consenso. Las dos propuestas pueden tener parte de razón, y se comprueban con experimentos por etapas.']}],
carrera:[
{t:'El problema del agua',p:[
r`Unir dos aminoácidos en agua cuesta unos $+10\ud{kJ/mol}$. La constante de equilibrio es pequeña, $K=e^{-\Delta G/RT}\approx0,018\ud{M^{-1}}$, y cada unión añade otro factor igual. Los polímeros largos no aparecen por equilibrio en un caldo diluido. Hace falta quitar agua (secar), activar las piezas con energía química o fijarlas en superficies minerales.`,
r`Otro problema es la **homoquiralidad**. La química corriente da mezclas iguales de formas izquierda y derecha, y la vida usa aminoácidos L y azúcares D. Las cadenas con mezcla se pliegan mal. Se conocen reacciones que amplifican un pequeño exceso inicial, pero no se sabe cuál actuó.`]},
{t:'El umbral de error',p:[
r`Copiar mal pone un límite a la información que se puede mantener. Si cada base se copia con una probabilidad de error $u$ y la secuencia buena se multiplica $s$ veces más deprisa que las demás, solo se conserva si`,
{f:r`L<\frac{\ln s}{u}`},
r`Es el resultado de Manfred Eigen. Con $u=0,01$, muy optimista para una copia sin enzimas, y $s=10$, el límite son 230 bases. Para copiar mejor hace falta una ribozima mayor, y para mantenerla hace falta copiar mejor. Es la **paradoja de Eigen**. Los compartimentos ayudan a salir de ella, porque dan ventaja a los grupos de moléculas que cooperan.`]},
{t:'Protocélulas',p:[
r`Los ácidos grasos sencillos forman vesículas solos, crecen al absorber otros y se dividen al agitarlos. Dejan pasar nucleótidos, cosa que no hacen los fosfolípidos actuales. Si dentro hay ARN, su presión osmótica hace que la vesícula crezca a costa de las vacías. Eso ya es una forma elemental de competencia: el contenido influye en el éxito del envoltorio.`,
r`Los estudios de genomas atribuyen a LUCA unos cientos de familias de genes, y quizá más. Un trabajo de 2024 lo sitúa hacia hace $4200$ millones de años y lo describe como un organismo anaerobio que obtenía carbono del $\mathrm{CO_2}$ con hidrógeno. Los márgenes son amplios y dependen del modelo. Lo que indican es que LUCA ya era complejo, y que hubo mucha evolución antes de él.`]}]},
formulas:[
{n:'Número de secuencias de ARN',f:r`N=4^{n}`,d:r`$n$ es la longitud en bases.`},
{n:'Rendimiento total',f:r`R=p^{\,n}`,d:r`$p$ es el rendimiento de cada paso, en tanto por uno, y $n$ el número de pasos.`},
{n:'Umbral de error de Eigen',f:r`L_{\max}\approx\frac{\ln s}{u}`,d:r`$u$ es el error por base y copia, y $s$ la ventaja de la secuencia maestra. Aproximación para $u$ pequeño.`},
{n:'Equilibrio de polimerización',f:r`[\text{polímero}_n]=K^{\,n-1}[\text{monómero}]^n`,d:r`$K$ en $\mathrm{M^{-1}}$, igual en cada unión. Con $K[\text{monómero}]<1$ los polímeros largos son rarísimos.`}],
ejemplo:{t:'¿Un caldo con péptidos?',p:[
r`Imagina un océano con $0,1\ud{M}$ de aminoácidos, mucho más de lo razonable. Unir dos cuesta $+10\ud{kJ/mol}$ a 298 K. ¿Cuántos decapéptidos habría en equilibrio?`,
{pasos:[
['Constante de cada unión',r`$K=e^{-10\,000/(8,314\cdot298)}=0,0177\ud{M^{-1}}$.`],
['Dipéptidos',r`$0,0177\cdot0,1^2=1,8\cdot10^{-4}\ud{M}$. Hay algunos.`],
['Decapéptidos',r`Nueve uniones: $0,0177^9\cdot0,1^{10}=1,7\cdot10^{-26}\ud{M}$.`],
['En moléculas',r`Por $6,022\cdot10^{23}$ son $0,010$ moléculas por litro: una cada cien litros.`]]}],
fin:['La conclusión es que el equilibrio en agua no basta. Al secar una charca, el agua desaparece y el equilibrio se desplaza hacia los péptidos. Por eso muchos experimentos actuales alternan ciclos húmedos y secos.'],
comprueba:[['exp(-10[kJ/mol]/(8.314[J/mol/K]*298[K]))',.01766,''],['0.01766*0.1^2/1e-4',1.77,''],['0.01766^9*0.1^10*6.022e23',.0101,'']]},
ejercicios:[
{nivel:'base',p:'La Tierra tiene 4540 millones de años y los estromatolitos más antiguos aceptados, 3480. ¿Cuántos millones de años pasaron?',calc:'4540-3480',r:1060,u:'',pista:'Resta.',sol:r`$4540-3480=1060$ millones de años como máximo hasta que hubo comunidades de microbios.`},
{nivel:'base',p:'¿Cuántas secuencias distintas puede tener un ARN de 6 bases?',calc:'4^6',r:4096,u:'',pista:'Cuatro opciones en cada puesto.',sol:r`$4^6=4096$.`},
{nivel:'intermedio',p:'Una ruta química tiene 10 pasos y cada uno rinde un 80 %. ¿Qué porcentaje llega al final?',calc:'0.8^10',r:10.7,u:'%',pista:'Multiplica el rendimiento por sí mismo diez veces.',sol:r`$0,8^{10}=0,107=10,7\ud{\%}$.`},
{nivel:'intermedio',p:'¿Cuántos kilogramos pesaría una molécula de cada uno de los ARN posibles de 40 bases, a 330 g/mol por base?',calc:'4^40/(6.022e23[mol^-1])*40*330[g/mol]',r:26.5,u:'kg',pista:'Calcula cuántas secuencias hay y pásalas a moles.',sol:r`$4^{40}=1,21\cdot10^{24}$, que son $2,01\ud{mol}$. Por $13\,200\ud{g/mol}$ salen $26,5\ud{kg}$. Con 60 bases harían falta decenas de billones de kilos: la naturaleza nunca ha probado todas las secuencias.`},
{nivel:'carrera',p:r`Con un error de copia $u=0,01$ por base y una ventaja $s=10$, ¿qué longitud máxima se puede mantener?`,calc:'ln(10)/0.01',r:230,u:'',pista:'Aplica el umbral de Eigen.',sol:r`$\frac{\ln10}{0,01}=230$ bases.`},
{nivel:'carrera',p:r`¿Qué error máximo por base permite mantener un genoma de 10 000 bases con la misma ventaja, $s=10$? Expresa el resultado en errores por millón de bases.`,calc:'ln(10)/10000*1e6',r:230,u:'',pista:r`Despeja $u$.`,sol:r`$u=\frac{2,303}{10\,000}=2,3\cdot10^{-4}$, es decir, unos 230 por millón. Los virus de ARN están cerca de ese valor, y por eso casi todos tienen genomas de ese tamaño.`}],
errores:[
['Decir que Miller creó vida','Obtuvo aminoácidos, que son piezas. De ahí a un sistema que se copie hay muchos pasos.'],
['Confundir LUCA con el primer ser vivo','LUCA es el antepasado común más reciente. Hubo vida antes y a la vez.'],
['Explicar el origen con la selección natural desde el principio','La selección necesita algo que se copie con variaciones. Antes solo hay química.']],
test:[
['base','¿Qué obtuvo Miller en su experimento?',['Células','ADN','Aminoácidos'],2,'Con gases, agua y chispas.'],
['base','¿Qué es LUCA?',['El último antepasado común de los seres vivos actuales','El primer ser vivo que apareció sobre la Tierra primitiva','Un fósil de Australia'],0,'Tenía ya una maquinaria compleja.'],
['base','¿Qué son los estromatolitos?',['Meteoritos con carbono','Rocas en capas formadas por microbios','Volcanes submarinos que expulsan minerales'],1,'Los más antiguos aceptados tienen unos 3480 millones de años.'],
['intermedio','¿Qué hace del ARN un buen candidato a primera molécula?',['Es más estable que el ADN','Tiene más bases','Guarda información y cataliza'],2,'Resuelve el problema de quién fue antes, el ADN o las proteínas.'],
['intermedio','¿Qué prueba actual apoya el mundo de ARN?',['El centro catalítico del ribosoma es ARN','Las proteínas contienen restos de ribosa','El ADN tiene uracilo'],0,'Une los aminoácidos sin que lo haga una proteína.'],
['intermedio','¿Qué ofrecen las charcas que se secan?',['Protección frente a la luz','Reacciones de condensación favorecidas','Presión alta'],1,'Al quitar agua se unen piezas.'],
['carrera','¿Qué dice la paradoja de Eigen?',['Que el ARN no puede catalizar','Que las primeras proteínas no podían plegarse sin chaperonas de ARN','Que para copiar mejor hace falta más información de la que se puede copiar'],2,'La longitud máxima depende del error de copia.'],
['carrera','¿Por qué el equilibrio no da péptidos largos en agua?',['Porque unir aminoácidos cuesta energía libre','Porque falta oxígeno','Porque los aminoácidos no se disuelven bien en agua'],0,'Cada unión añade un factor pequeño.'],
['carrera','¿Por qué los ácidos grasos sirven mejor que los fosfolípidos en una protocélula?',['Son más rígidos','Dejan pasar nucleótidos','No forman vesículas'],1,'Sin proteínas de transporte, la membrana tiene que ser permeable.']],
resumen:['La vida apareció en los primeros mil millones de años de la Tierra.','Las piezas de las biomoléculas se forman con química natural, también en el espacio.','La hipótesis del mundo de ARN evita el círculo entre ADN y proteínas, pero tiene huecos.','El agua, la mezcla de formas espejo y los errores de copia son los grandes obstáculos.','Es un problema abierto y se investiga con experimentos.'],
fuentes:[MIC('3.1','Spontaneous Generation','3-1-spontaneous-generation'),BIO('22.1','Prokaryotic Diversity','22-1-prokaryotic-diversity'),wiki('Abiogénesis','Abiog%C3%A9nesis'),wiki('Hipótesis del mundo de ARN','Hip%C3%B3tesis_del_mundo_de_ARN')]
})
