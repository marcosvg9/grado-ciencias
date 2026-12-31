// Bloque Q05 · Estequiometría
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q05.01',{
minutos:45,
pregunta:'¿Cómo se cuentan moléculas si no se ven y hay trillones en una gota?',
clave:r`Pesándolas. En el banco no se cuentan monedas una a una: se pesa la bolsa. El **mol** es el puente entre los gramos de la balanza y el número de partículas: son $6,02214076\cdot10^{23}$. Y la masa de un mol, en gramos, coincide en número con la masa atómica de la tabla.`,
objetivos:['Definir el mol y usar la constante de Avogadro.','Calcular masas molares.','Pasar de gramos a moles y a partículas.','Conocer cómo se midió el número de Avogadro.'],
requiere:['Q01.02'],
abre:['Q04.07','Q05.02','Q05.03'],
matematicas:[
{t:'Notación científica',p:[
r`Al multiplicar, los exponentes se suman; al dividir, se restan: $\frac{3\cdot10^{23}}{6\cdot10^{-2}}=0,5\cdot10^{25}=5\cdot10^{24}$. Más ejemplos en [[F01.02]].`]},
{t:'Factores de conversión',p:[
r`Se multiplica por una fracción que vale uno, colocada para que se tache la unidad que sobra: $36\ud{g}\cdot\frac{1\ud{mol}}{18\ud{g}}=2\ud{mol}$. Si las unidades no se tachan, la fracción está al revés.`]}],
niveles:{
base:[
{t:'Una docena enorme',p:[
r`Una docena son doce cosas, sean huevos o camiones. Un **mol** son $6,022\cdot10^{23}$ cosas. Un mol de arroz cubriría la Tierra entera con una capa de decenas de metros. Un mol de agua, en cambio, son $18\ud{g}$: un trago. Las moléculas son así de pequeñas.`,
{f:r`n=\frac{m}{M}=\frac{N}{N_A},\qquad N_A=6,02214076\cdot10^{23}\ud{mol^{-1}}`},
r`$n$ es la **cantidad de sustancia**, en moles. $M$ es la **masa molar**, en g/mol.`]},
{t:'La masa molar',p:[
r`Un átomo de carbono pesa unas $12$ veces lo que uno de hidrógeno. Si se toman $12\ud{g}$ de carbono y $1$ de hidrógeno, hay el mismo número de átomos en los dos montones: un mol. Para una molécula se suman las masas de sus átomos.`,
{tabla:{cab:['Sustancia','Cuenta','Masa molar (g/mol)'],filas:[['O_{2}',r`$2\cdot16,00$`,'32,00'],['H_{2}O',r`$2\cdot1,008+16,00$`,'18,02'],['CO_{2}',r`$12,01+2\cdot16,00$`,'44,01'],['Ca(OH)_{2}',r`$40,08+2(16,00+1,008)$`,'74,10'],['Glucosa, C_{6}H_{12}O_{6}',r`$6\cdot12,01+12\cdot1,008+6\cdot16,00$`,'180,16']]}},
r`Los subíndices de un paréntesis multiplican todo lo que hay dentro. Conviene decir siempre moles **de qué**. En un mol de O_{2} hay dos moles de átomos de oxígeno.`,
r`Para no perderse, un truco es estimar antes de calcular. Si la masa es mayor que la masa molar, hay más de un mol. Si es menor, menos. Con $5\ud{g}$ de agua tiene que salir algo así como un cuarto de mol, nunca $90$.`]}],
intermedio:[
{t:'La triple conversión',p:[
{pasos:[
['Gramos a moles','Se divide entre la masa molar.'],
['Moles a partículas','Se multiplica por la constante de Avogadro.'],
['Moléculas a átomos','Se multiplica por el subíndice.']]},
r`En una cucharada de azúcar ($12\ud{g}$ de sacarosa, $342,3\ud{g/mol}$) hay $0,0351\ud{mol}$, o $2,1\cdot10^{22}$ moléculas. Cada una tiene $45$ átomos: en total, casi $10^{24}$.`,
r`La masa molar también sirve para pesar una sola molécula. Una de agua tiene $\frac{18,02}{6,022\cdot10^{23}}=2,99\cdot10^{-23}\ud{g}$.`]},
{t:'Masa atómica media',p:[
r`El cloro tiene dos isótopos, ^{35}Cl y ^{37}Cl, en proporción de tres a uno. La tabla da la media ponderada, $35,45$ ([[Q01.02]]). Ningún átomo de cloro pesa eso. Pero en una muestra que se puede pesar hay tantos que la media es lo único que se nota.`,
r`Se usan dos nombres para el mismo número. La **masa molecular** se refiere a una molécula y va en unidades de masa atómica, u. La **masa molar** se refiere a un mol y va en g/mol.`]}],
carrera:[
{t:'La definición de 2019',p:[
r`Hasta 2019, un mol era la cantidad de átomos que hay en $12\ud{g}$ exactos de ^{12}C, y $N_A$ se medía. Ahora es al contrario: se ha fijado $N_A=6,02214076\cdot10^{23}\ud{mol^{-1}}$, sin incertidumbre, y un mol es ese número de entidades ([[F01.10]]).`,
r`La consecuencia es sutil. La masa molar del ^{12}C ya no es exactamente $12\ud{g/mol}$. Difiere en menos de una parte en mil millones, y es algo que se mide. En el laboratorio no cambia nada.`,
r`Para fijar el valor se fabricó una esfera de silicio de casi un kilo con un $99,99\ud{\%}$ de ^{28}Si. Se midieron su volumen por interferometría y el lado de su celda por rayos X. Dividir uno entre otro cuenta los átomos ([[Q04.05]]). Las dos vías, la esfera y la balanza de Kibble, coincidieron en unas pocas partes en cien millones.`]},
{t:'Cuatro caminos hasta el mismo número',p:[
{tabla:{cab:['Método','Idea'],filas:[['Loschmidt (1865)','El tamaño de las moléculas a partir de la viscosidad de los gases'],['Perrin (1908)','Granos de resina en agua se reparten con la altura como el aire de la atmósfera'],['Electrólisis','La carga de un mol de electrones entre la de un electrón'],['Rayos X (desde 1931)','Contar celdas en un cristal']]}},
r`Perrin comparó trece métodos independientes. Que todos dieran valores próximos a $6\cdot10^{23}$ convenció a los últimos escépticos de que los átomos existen. Recibió el Nobel de Física en 1926.`,
r`Uno se puede hacer en clase. Una gota de ácido oleico se extiende en agua hasta formar una capa de una molécula. Con el volumen y el área se obtiene la altura de la molécula, y si se supone una forma, su volumen. El resultado suele acertar el orden de magnitud.`]},
{t:'¿Cuántas cifras tiene una masa atómica?',p:[
r`La masa del ^{19}F se conoce con diez cifras, porque el flúor solo tiene un isótopo natural. La del plomo, con cuatro: sus isótopos vienen en parte de la desintegración del uranio y el torio, y la proporción cambia de una mina a otra. En doce o más elementos la IUPAC da un **intervalo** en lugar de un valor. El del carbono es de $12,0096$ a $12,0116$. Los alimentos, los combustibles y los fósiles se distinguen entre sí por esas diferencias.`]}]},
formulas:[
{n:'Cantidad de sustancia',f:r`n=\frac mM`,d:r`$m$ en gramos y $M$ en g/mol.`},
{n:'Número de partículas',f:r`N=n\,N_A`,d:r`$N_A=6,022\cdot10^{23}\ud{mol^{-1}}$.`},
{n:'Masa molar de un compuesto',f:r`M=\sum_i a_iM_i`,d:r`$a_i$ es el número de átomos de cada elemento en la fórmula.`}],
ejemplo:{t:'Átomos de hierro en un clavo',p:[
r`Un clavo tiene $4,20\ud{g}$ de hierro ($55,85\ud{g/mol}$). ¿Cuántos átomos hay? Si se pusieran en fila, a $248\ud{pm}$ uno de otro, ¿qué longitud tendría?`,
{pasos:[
['Moles',r`$\frac{4,20}{55,85}=0,0752\ud{mol}$.`],
['Átomos',r`$0,0752\cdot6,022\cdot10^{23}=4,53\cdot10^{22}$.`],
['Longitud',r`$4,53\cdot10^{22}\cdot2,48\cdot10^{-10}=1,12\cdot10^{13}\ud{m}$.`]]}],
fin:[r`Son $75$ veces la distancia al Sol. La fila llegaría más allá de Plutón.`],
comprueba:[['4.20[g]/55.85[g/mol]*6.022e23[1/mol]',4.53e22,''],['4.53e22*248[pm]',1.12e13,'m']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos moles hay en $90\ud{g}$ de agua ($18,02\ud{g/mol}$)?`,calc:'90[g]/18.02[g/mol]',r:4.99,u:'mol',pista:'Divide entre la masa molar.',sol:r`$\frac{90}{18,02}=4,99\ud{mol}$.`},
{nivel:'base',p:'Calcula la masa molar del carbonato de sodio, Na_{2}CO_{3}. (Na 22,99; C 12,01; O 16,00.)',calc:'2*22.99[g/mol]+12.01[g/mol]+3*16.00[g/mol]',r:105.99,u:'g/mol',pista:'Suma según los subíndices.',sol:r`$45,98+12,01+48,00=105,99\ud{g/mol}$.`},
{nivel:'intermedio',p:r`¿Cuántas moléculas de ibuprofeno ($206,3\ud{g/mol}$) hay en una pastilla de $400\ud{mg}$? Da el resultado en unidades de $10^{21}$.`,calc:'400[mg]/206.3[g/mol]*6.022e23[1/mol]/1e21',r:1.17,u:'',pista:'De gramos a moles y a moléculas.',sol:r`$\frac{0,400}{206,3}=1,939\cdot10^{-3}\ud{mol}$, que son $1,17\cdot10^{21}$ moléculas.`},
{nivel:'intermedio',p:r`¿Cuántos moles de átomos de oxígeno hay en $25,0\ud{g}$ de Al_{2}(SO_{4})_{3} ($342,15\ud{g/mol}$)?`,calc:'25.0[g]/342.15[g/mol]*12',r:.877,u:'mol',pista:'Doce oxígenos por fórmula.',sol:r`$0,0731\cdot12=0,877\ud{mol}$.`},
{nivel:'carrera',p:r`El silicio tiene una celda cúbica de $543,10\ud{pm}$ con $8$ átomos, densidad $2,3290\ud{g/cm^3}$ y masa molar $28,085$. ¿Qué constante de Avogadro resulta, en unidades de $10^{23}\ud{mol^{-1}}$?`,calc:'8*28.085[g/mol]/(2.3290[g/cm^3]*(543.10[pm])^3)/1e23[1/mol]',r:6.022,u:'',pista:r`$N_A=\frac{ZM}{\rho a^3}$.`,sol:r`$\frac{224,68}{2,3290\cdot1,6019\cdot10^{-22}}=6,022\cdot10^{23}$.`},
{nivel:'carrera',p:r`Una gota con $1,5\cdot10^{-5}\ud{cm^3}$ de ácido oleico se extiende en un círculo de $10\ud{cm}$ de radio. ¿Qué altura tiene la capa, en nm?`,calc:'1.5e-5[cm^3]/(pi*(10[cm])^2)',r:.477,u:'nm',pista:'Volumen entre área.',sol:r`$\frac{1,5\cdot10^{-5}}{314}=4,77\cdot10^{-8}\ud{cm}=0,477\ud{nm}$. La molécula mide unos $2\ud{nm}$ de largo: la capa del experimento no estaba del todo apretada o las colas iban inclinadas.`}],
errores:[
['Confundir moles de moléculas con moles de átomos','Un mol de O_{2} tiene dos moles de átomos. Hay que decir de qué.'],
['Creer que un mol pesa siempre lo mismo','Tiene siempre las mismas partículas. La masa depende de cuáles sean.'],
['Multiplicar por M para pasar de gramos a moles','Se divide. Las unidades lo dicen: g entre g/mol da mol.']],
test:[
['base','¿Qué tienen en común un mol de hierro y uno de oxígeno?',['El número de entidades','La masa','El volumen que ocupan'],0,'La constante de Avogadro.'],
['base','La masa molar del CO_{2} es de 44 g/mol. ¿Cuánto pesan 0,5 mol?',['44 g','88 g','22 g'],2,'La mitad.'],
['base','¿Cuántos moles de átomos hay en un mol de H_{2}O?',['Uno','Tres','Dieciocho'],1,'Dos de hidrógeno y uno de oxígeno.'],
['intermedio','¿Dónde hay más moléculas?',['En 10 g de H_{2}','En 10 g de O_{2}','En 10 g de CO_{2}'],0,'A menor masa molar, más moles.'],
['intermedio','¿Por qué ningún átomo de cloro pesa 35,45 u?',['Porque la tabla está desactualizada','Porque el cloro forma moléculas de dos átomos','Porque es la media de sus isótopos'],2,'Pesan casi 35 o casi 37.'],
['intermedio','La masa de una molécula, en gramos, se calcula…',[r`multiplicando $M$ por $N_A$`,r`dividiendo $M$ entre $N_A$`,r`dividiendo $N_A$ entre $M$`],1,'La masa de un mol repartida entre sus moléculas.'],
['carrera','Desde 2019, la constante de Avogadro…',['se mide con mayor exactitud','tiene un valor fijado por definición','es igual al número de átomos en 12 g de cualquier isótopo'],1,'Lo que se mide ahora es la masa molar del carbono 12.'],
['carrera','¿Qué aportó Perrin?',['La definición legal del mol en el Sistema Internacional','La primera tabla de masas atómicas','La coincidencia de métodos independientes'],2,'Convenció de que los átomos eran reales.'],
['carrera','¿Por qué se conoce peor la masa atómica del plomo que la del flúor?',['Porque sus isótopos varían según el origen','Porque es más pesado y rompe las balanzas','Porque es tóxico'],0,'El flúor solo tiene un isótopo estable.']],
resumen:['Un mol son 6,022·10²³ entidades.','La masa molar en g/mol es numéricamente la masa atómica o molecular.','Gramos, moles y partículas se conectan dividiendo entre M y multiplicando por la constante de Avogadro.','La constante es exacta desde 2019.'],
fuentes:[['OpenStax · Química 2ed, 3.1 La fórmula de masa y el concepto de mol',OS+'3-1-la-formula-de-masa-y-el-concepto-de-mol'],['Wikipedia · Mol',wiki('Mol')],['Wikipedia · Constante de Avogadro',wiki('Constante de Avogadro')]]
})

ampliar('Q05.02',{
minutos:45,
pregunta:'Si te dan un polvo blanco y una balanza, ¿cómo averiguas su fórmula?',
clave:r`Midiendo cuánto hay de cada elemento. Del **porcentaje en masa** se pasa a moles, y de la proporción entre moles sale la **fórmula empírica**, la más sencilla. Para llegar a la **molecular** hace falta un dato más: la masa molar.`,
objetivos:['Calcular la composición centesimal de un compuesto.','Deducir la fórmula empírica a partir de porcentajes.','Pasar a la fórmula molecular.','Interpretar un análisis por combustión y calcular insaturaciones.'],
requiere:['Q05.01'],
abre:['Q05.03','Q11.11'],
matematicas:[
{t:'De decimales a enteros',p:[
r`Se divide todo entre el número más pequeño. Si salen $1$, $1,5$ y $1$, se multiplica por $2$. Los decimales reveladores son: $,5$ (por $2$), $,33$ y $,67$ (por $3$), $,25$ y $,75$ (por $4$). Un $1,02$ se redondea; un $1,33$, no.`]}],
niveles:{
base:[
{t:'De la fórmula al porcentaje',p:[
{f:r`\%\,\mathrm{X}=\frac{a_X\,M_X}{M}\cdot100`},
r`En el agua, $\frac{2\cdot1,008}{18,02}=11,2\ud{\%}$ de hidrógeno y el resto, oxígeno. Todas las muestras de agua pura dan lo mismo: es la **ley de las proporciones definidas**, de Proust, formulada en Segovia y Madrid entre 1794 y 1804.`,
r`Es útil para comparar. ¿Qué abono da más nitrógeno por kilo? La urea, CO(NH_{2})_{2}, tiene un $46,6\ud{\%}$. El nitrato de amonio, un $35,0$. El sulfato, un $21,2$.`,
r`También se usa al revés. Si una mena de hierro es Fe_{2}O_{3} puro, de cada tonelada se pueden sacar como mucho $699\ud{kg}$ de metal. El resto es oxígeno. Y si una etiqueta de sal dice $390\ud{mg}$ de sodio por gramo, la cuenta $\frac{22,99}{58,44}=39,3\ud{\%}$ confirma que se trata de NaCl.`]},
{t:'Del porcentaje a la fórmula',p:[
{pasos:[
['Suponer 100 g','Así los porcentajes son gramos.'],
['Pasar a moles','Cada elemento, entre su masa atómica.'],
['Dividir entre el menor','Se obtiene la proporción.'],
['Llegar a enteros','Multiplicando por 2, 3 o 4 si hace falta.']]},
r`Un compuesto tiene $40,0\ud{\%}$ de C, $6,7$ de H y $53,3$ de O. Moles: $3,33$; $6,65$ y $3,33$. Proporción $1:2:1$. Fórmula empírica: CH_{2}O.`,
r`Tienen esa misma fórmula empírica el formaldehído (CH_{2}O, $30\ud{g/mol}$), el ácido acético (C_{2}H_{4}O_{2}, $60$) y la glucosa (C_{6}H_{12}O_{6}, $180$). La masa molar decide.`,
r`Y ni siquiera la fórmula molecular lo cuenta todo. La glucosa y la fructosa comparten C_{6}H_{12}O_{6} y son azúcares distintos: cambia qué átomo está unido a cuál. Se llaman **isómeros**.`]}],
intermedio:[
{t:'De la empírica a la molecular',p:[
{f:r`k=\frac{M}{M_{\text{empírica}}},\qquad \text{fórmula molecular}=k\times\text{empírica}`},
r`$k$ tiene que salir entero, o casi. La masa molar se obtiene de la densidad del gas ([[Q04.02]]), de la congelación de una disolución ([[Q04.09]]) o de un espectro de masas ([[Q11.07]]). En los sólidos iónicos no hay moléculas y basta la empírica.`,
r`Un ejemplo: un gas con un $85,6\ud{\%}$ de carbono y un $14,4$ de hidrógeno da moles $7,13$ y $14,3$, es decir, CH_{2}, de $14,03\ud{g/mol}$. Su densidad a $25$ °C y $1\ud{bar}$ es de $1,70\ud{g/L}$, así que $M=\frac{1,70\cdot8,314\cdot298}{100}=42,1\ud{g/mol}$. Entonces $k=3$ y la fórmula es C_{3}H_{6}: propeno o ciclopropano.`]},
{t:'Análisis por combustión',p:[
r`Se quema una muestra en oxígeno. Todo su carbono acaba en CO_{2} y todo su hidrógeno, en H_{2}O. Se pesan los dos. El oxígeno de la muestra se obtiene por diferencia, porque también lo aporta el gas.`,
{f:r`m_C=m_{\mathrm{CO_2}}\cdot\frac{12,01}{44,01},\qquad m_H=m_{\mathrm{H_2O}}\cdot\frac{2,016}{18,02}`},
r`Es un método de Liebig, de 1831, y con aparatos automáticos se sigue usando. Si hay nitrógeno, se convierte en N_{2} y se mide aparte. El azufre sale como SO_{2} y los halógenos se valoran con plata. Las revistas de química pedían durante décadas que los porcentajes medidos no se apartaran más de $0,4$ unidades de los calculados para dar por puro un compuesto nuevo.`]}],
carrera:[
{t:'Insaturaciones',p:[
r`La fórmula molecular da ya una pista de la estructura. El número de anillos más enlaces $\pi$ es`,
{f:r`I=\frac{2C+2+N-H-X}{2}`},
r`con $X$ los halógenos. El oxígeno no cuenta. Cada anillo o enlace doble resta dos hidrógenos a los que tendría un alcano. En el benceno, C_{6}H_{6}, $I=\frac{14-6}{2}=4$: tres dobles y un anillo. Si sale un número con medio, la fórmula está mal o es un radical o un ion.`,
r`De aquí sale también la **regla del nitrógeno**: una molécula orgánica con un número impar de nitrógenos tiene masa molecular nominal impar. En espectrometría de masas se usa a diario.`,
r`Un ejemplo de su utilidad: un compuesto C_{4}H_{8}O tiene una insaturación. Puede ser una cetona, un aldehído, un alcohol con un doble enlace o un anillo con oxígeno, como el disolvente THF. No puede ser un éter de cadena abierta y sencilla, que tendría diez hidrógenos. Una resta ha eliminado familias enteras antes de tocar un aparato.`]},
{t:'Masa exacta',p:[
r`CO, N_{2} y C_{2}H_{4} pesan $28$ si se redondea. Pero las masas de los isótopos no son enteras: $27,9949$, $28,0061$ y $28,0313$. Un espectrómetro de alta resolución los distingue. Con un error de unas pocas partes por millón, casi siempre queda una sola fórmula posible en moléculas de hasta $500\ud{u}$. Hoy es la vía habitual, y el análisis elemental se reserva para demostrar que la muestra es **pura**.`]},
{t:'Fórmulas que no son enteras',p:[
r`Proust ganó su discusión con Berthollet, que defendía composiciones variables. Pero Berthollet también tenía algo de razón. El óxido de hierro(II) es en realidad Fe_{0,95}O: faltan cationes en la red, y algunos hierros son $+3$ para compensar la carga. Los superconductores de alta temperatura, como YBa_{2}Cu_{3}O_{7−δ}, cambian de propiedades al variar $\delta$ unas centésimas. Se llaman compuestos **no estequiométricos** o bertólidos.`,
r`Otra ampliación son los **hidratos**. El CuSO_{4}·5H_{2}O azul se vuelve blanco al calentarlo. La termogravimetría registra la masa mientras sube la temperatura, y cada escalón corresponde a un número de aguas perdidas. El sulfato de cobre las pierde en tres pasos: dos, dos y una.`]}]},
formulas:[
{n:'Composición centesimal',f:r`\%\,\mathrm{X}=\frac{a_XM_X}{M}\cdot100`,d:'Los porcentajes de todos los elementos suman 100.'},
{n:'Factor molecular',f:r`k=\frac{M}{M_{\text{empírica}}}`,d:'Número entero por el que se multiplican los subíndices.'},
{n:'Carbono en una combustión',f:r`m_C=0,2729\,m_{\mathrm{CO_2}}`,d:r`Para el hidrógeno, $m_H=0,1119\,m_{\mathrm{H_2O}}$.`},
{n:'Grado de insaturación',f:r`I=\frac{2C+2+N-H-X}{2}`,d:'Anillos más enlaces π.'}],
ejemplo:{t:'Un compuesto con olor a limón',p:[
r`Se queman $0,1000\ud{g}$ de un líquido con C e H, y quizá O. Se recogen $0,3230\ud{g}$ de CO_{2} y $0,1058\ud{g}$ de H_{2}O. Su masa molar es de $136\ud{g/mol}$. ¿Qué fórmula tiene?`,
{pasos:[
['Carbono',r`$0,3230\cdot0,2729=0,08815\ud{g}$, que son $7,340\cdot10^{-3}\ud{mol}$.`],
['Hidrógeno',r`$0,1058\cdot0,1119=0,01184\ud{g}$, o $1,174\cdot10^{-2}\ud{mol}$.`],
['Oxígeno',r`$0,1000-0,0882-0,0118=0,0000$: no tiene.`],
['Proporción',r`$\frac{1,174}{0,7340}=1,60=\frac85$: C_{5}H_{8}, de $68,1\ud{g/mol}$.`],
['Molecular',r`$\frac{136}{68,1}=2$: C_{10}H_{16}.`]]}],
fin:[r`Es el limoneno. Insaturaciones: $\frac{22-16}{2}=3$, dos dobles enlaces y un anillo.`],
comprueba:[['0.3230[g]*12.01/44.01/12.01[g/mol]',.00734,'mol'],['0.1058[g]*2.016/18.02/1.008[g/mol]',.01174,'mol'],['0.01174/0.00734',1.6,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué porcentaje de calcio tiene el CaCO_{3} ($100,09\ud{g/mol}$; Ca $40,08$)?`,calc:'100*40.08/100.09',r:40.04,u:'',pista:'Masa de calcio entre masa total.',sol:r`$\frac{40,08}{100,09}\cdot100=40,04\ud{\%}$.`},
{nivel:'base',p:r`Un pienso necesita $5,0\ud{g}$ de nitrógeno. ¿Cuántos gramos de urea, con un $46,6\ud{\%}$ de N, lo aportan?`,calc:'5.0[g]/0.466',r:10.7,u:'g',pista:'Divide entre el tanto por uno.',sol:r`$\frac{5,0}{0,466}=10,7\ud{g}$.`},
{nivel:'intermedio',p:'Un óxido de hierro tiene un 72,36 % de Fe y un 27,64 % de O. ¿Cuántos oxígenos hay por cada 3 hierros?',calc:'3*(27.64/16.00)/(72.36/55.85)',r:4,u:'',pista:'Pasa a moles y divide.',sol:r`$\frac{1,7275}{1,2956}=1,333$, por tres, $4$: Fe_{3}O_{4}, la magnetita.`},
{nivel:'intermedio',p:r`Al calentar $2,500\ud{g}$ de CuSO_{4}·xH_{2}O quedan $1,598\ud{g}$ de sal anhidra ($159,6\ud{g/mol}$). ¿Cuánto vale $x$?`,calc:'((2.500-1.598)/18.02)/(1.598/159.6)',r:5,u:'',pista:'Moles de agua entre moles de sal.',sol:r`$\frac{0,05006}{0,010013}=5$.`},
{nivel:'carrera',p:'¿Cuántas insaturaciones tiene la cafeína, C_{8}H_{10}N_{4}O_{2}?',calc:'(2*8+2+4-10)/2',r:6,u:'',pista:r`$\frac{2C+2+N-H}{2}$.`,sol:r`$\frac{16+2+4-10}{2}=6$: dos anillos y cuatro dobles enlaces.`},
{nivel:'carrera',p:'En el Fe_{0,95}O, ¿qué fracción de los hierros es Fe^{3+}?',calc:'(2-2*0.95)/0.95',r:.105,u:'',pista:r`Si hay $y$ de Fe^{3+}: $2(0,95-y)+3y=2$.`,sol:r`$y=2-1,90=0,10$, y $\frac{0,10}{0,95}=0,105$.`}],
errores:[
['Dividir porcentajes sin pasar a moles','La proporción de la fórmula es de átomos, no de gramos.'],
['Redondear 1,5 a 2 o 1,33 a 1','Hay que multiplicar todos por 2 o por 3.'],
['Dar la fórmula empírica como si fuera la molecular','CH_{2}O puede ser desde el formaldehído hasta la glucosa.']],
test:[
['base','¿Cuál es la fórmula empírica del C_{6}H_{6}?',['C_{3}H_{3}','CH','C_{6}H_{6}'],1,'La proporción más simple es 1:1.'],
['base','Dos muestras puras de agua, una de lluvia y otra de laboratorio, tienen…',['la misma proporción de hidrógeno y oxígeno','más oxígeno la de lluvia','proporciones que dependen del recipiente'],0,'Ley de Proust.'],
['base','¿Qué falta para pasar de la empírica a la molecular?',['El color y el punto de fusión','La densidad del sólido','La masa molar'],2,r`Con ella se halla $k$.`],
['intermedio','En un análisis por combustión, el oxígeno de la muestra se obtiene…',['pesando el O_{2} que sobra','por diferencia de masas','del agua recogida'],1,'El de los productos viene en parte del gas.'],
['intermedio','Una proporción 1 : 1,33 corresponde a…',['3 : 4','1 : 1','2 : 3'],0,'Se multiplica por tres.'],
['intermedio','¿Qué abono tiene más nitrógeno por kilo?',['Sulfato de amonio','Nitrato de potasio','Urea'],2,'46,6 %.'],
['carrera','Un compuesto C_{4}H_{8} tiene…',['cuatro insaturaciones','una insaturación','ninguna'],1,'Un doble enlace o un anillo.'],
['carrera','¿Qué separa al CO del N_{2} en un espectrómetro de alta resolución?',['Su masa exacta','Su carga eléctrica en estado neutro','Su número de electrones'],0,'27,9949 frente a 28,0061.'],
['carrera','El Fe_{0,95}O es…',['un error de medida','una mezcla de dos metales','un compuesto no estequiométrico'],2,'Faltan cationes en la red.']],
resumen:['La composición centesimal se calcula con las masas atómicas y la fórmula.','Al revés, de porcentajes a moles y a enteros: fórmula empírica.','La masa molar lleva a la molecular.','La fórmula molecular da el número de anillos y dobles enlaces.'],
fuentes:[['OpenStax · Química 2ed, 3.2 Determinación de fórmulas empíricas y moleculares',OS+'3-2-determinacion-de-formulas-empiricas-y-moleculares'],['Wikipedia · Composición centesimal',wiki('Composición centesimal')],['Wikipedia · Análisis elemental',wiki('Análisis elemental')]]
})

ampliar('Q05.03',{
minutos:45,
pregunta:'¿Por qué hay que ajustar una ecuación química y qué está prohibido tocar?',
clave:r`Porque en una reacción los átomos no aparecen ni desaparecen: solo cambian de pareja. Una ecuación bien escrita tiene los mismos átomos de cada elemento, y la misma carga, a los dos lados. Se ajusta con los **coeficientes** de delante. Los subíndices no se tocan, porque cambiarían la sustancia.`,
objetivos:['Leer y escribir ecuaciones químicas.','Ajustar por tanteo y con un sistema de ecuaciones.','Clasificar reacciones.','Escribir ecuaciones iónicas netas.'],
requiere:['Q02.08','Q05.02'],
abre:['Q05.04','Q05.07','Q05.08','Q08.02'],
matematicas:[
{t:'Mínimo común múltiplo',p:[
r`Si a un lado los oxígenos van de dos en dos y al otro de tres en tres, el primer número que vale para los dos es $6$. De ahí salen coeficientes $3$ y $2$.`]},
{nivel:'carrera',t:'Rango de una matriz',p:[
r`Es el número de filas independientes, las que no se obtienen combinando las otras. Un sistema homogéneo con $n$ incógnitas y rango $k$ tiene $n-k$ soluciones independientes.`]}],
niveles:{
base:[
{t:'Qué dice una ecuación',p:[
{f:r`\mathrm{CH_4(g)+2\,O_2(g)\rightarrow CO_2(g)+2\,H_2O(l)}`},
r`A la izquierda, los **reactivos**. A la derecha, los **productos**. Los números de delante son los coeficientes, y el $1$ no se escribe. Entre paréntesis va el estado: (s) sólido, (l) líquido, (g) gas y (ac) disuelto en agua.`,
r`Se lee de dos maneras. Una molécula de metano reacciona con dos de oxígeno. O un **mol** de metano con dos moles de oxígeno. La masa se conserva: $16+64=44+36$. Los moles no tienen por qué: aquí hay tres y tres, pero en N_{2} + $3$ H_{2} dando $2$ NH_{3} se pasa de cuatro a dos.`]},
{t:'Ajustar por tanteo',p:[
r`Ejemplo: propano con oxígeno, C_{3}H_{8} + O_{2} dando CO_{2} + H_{2}O.`,
{pasos:[
['Empieza por lo que sale en una sola fórmula a cada lado',r`Tres C: $3$ CO_{2}. Ocho H: $4$ H_{2}O.`],
['Deja para el final los elementos sueltos',r`A la derecha hay $3\cdot2+4=10$ O: $5$ O_{2}.`],
['Comprueba',r`C: 3 y 3. H: 8 y 8. O: 10 y 10.`],
['Quita fracciones si las hay',r`Multiplicando todo por $2$.`]]},
r`Los grupos que no se rompen, como SO_{4}^{2−} o NO_{3}^{−}, se cuentan enteros. Es más rápido.`,
r`Antes de ajustar hay que tener bien las fórmulas. Si la del hidróxido de calcio se escribe CaOH, no habrá manera de que cuadre, y la tentación será cambiar un subíndice en otro sitio. Cuando una ecuación se resiste, lo primero es repasar las fórmulas ([[Q02.08]]).`]}],
intermedio:[
{t:'Clases de reacciones',p:[
{tabla:{cab:['Tipo','Qué ocurre','Ejemplo'],filas:[['Síntesis','Dos sustancias dan una','N_{2} + 3 H_{2} → 2 NH_{3}'],['Descomposición','Una da varias','CaCO_{3} → CaO + CO_{2}'],['Combustión','Con O_{2}, desprende calor y luz','CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O'],['Precipitación','Aparece un sólido insoluble','Ag^{+} + Cl^{−} → AgCl'],['Ácido-base','Pasa un H^{+}','HCl + NaOH → NaCl + H_{2}O'],['Redox','Pasan electrones','Zn + Cu^{2+} → Zn^{2+} + Cu']]}},
r`Las categorías se solapan: toda combustión es redox. Las tres últimas dicen **qué se transfiere** y son las más útiles.`]},
{t:'La ecuación iónica neta',p:[
r`Al mezclar disoluciones de AgNO_{3} y NaCl aparece un sólido blanco. En el agua no hay AgNO_{3}, sino sus iones. Los que están igual antes y después, Na^{+} y NO_{3}^{−}, son **espectadores**. Si se quitan:`,
{f:r`\mathrm{Ag^+(ac)+Cl^-(ac)\rightarrow AgCl(s)}`},
r`Esta ecuación vale para cualquier sal de plata soluble con cualquier cloruro soluble. Se separan en iones solo los electrolitos fuertes disueltos. Los sólidos, los gases, el agua y los ácidos débiles se dejan enteros.`,
r`En las ecuaciones iónicas hay que ajustar también la **carga**. Zn + Ag^{+} dando Zn^{2+} + Ag tiene los átomos bien y está mal: hacen falta dos Ag^{+}.`]}],
carrera:[
{t:'Ajustar con álgebra',p:[
r`Se pone una incógnita por sustancia y una ecuación por elemento, más una por la carga. Para FeS_{2} + O_{2} dando Fe_{2}O_{3} + SO_{2}, con coeficientes $a$, $b$, $c$, $d$:`,
{f:r`\begin{cases}\text{Fe: }a=2c\\\text{S: }2a=d\\\text{O: }2b=3c+2d\end{cases}`},
r`Tres ecuaciones y cuatro incógnitas: se elige $c=2$. Entonces $a=4$, $d=8$ y $b=\frac{6+16}{2}=11$. Queda $4$ FeS_{2} + $11$ O_{2} dando $2$ Fe_{2}O_{3} + $8$ SO_{2}.`,
r`Con la **matriz atómica** (filas, elementos; columnas, sustancias) el problema es hallar su núcleo. El número de reacciones independientes en un sistema de $S$ sustancias es $S$ menos el rango de la matriz. Se usa para saber cuántos avances hay que seguir en un reactor.`]},
{t:'Cuando hay más de una solución',p:[
r`El agua oxigenada con permanganato en medio ácido se puede ajustar de infinitas maneras. Una es $2,5,6\rightarrow2,5,8$ y otra, $2,7,6\rightarrow2,6,10$. Pasa porque hay dos reacciones independientes: la oxidación del H_{2}O_{2} y su descomposición sola. El álgebra dice qué es **posible**. Cuál ocurre, y en qué proporción, lo dice el experimento o el reparto de electrones ([[Q08.02]]).`,
r`Tampoco se deduce el mecanismo. La combustión del metano pasa por decenas de pasos con radicales ([[Q06.06]]), y ninguno de ellos es el choque de tres moléculas que sugiere la ecuación.`]},
{t:'El grado de avance',p:[
r`Una forma compacta de seguir una reacción es dar a cada sustancia un número $\nu_i$, negativo para los reactivos y positivo para los productos. Entonces todas las cantidades dependen de una sola variable, el **avance** $\xi$:`,
{f:r`n_i=n_{i,0}+\nu_i\,\xi`},
r`Con $\nu=(-1,-3,+2)$ para el amoniaco, si han reaccionado $2\ud{mol}$ de avance se han gastado $2$ de N_{2} y $6$ de H_{2}, y se han formado $4$ de NH_{3}. El equilibrio, la velocidad y la termodinámica se escriben con $\xi$ ([[Q07.03]]).`]}]},
formulas:[
{n:'Conservación de los átomos',f:r`\sum_{\text{reactivos}}\nu\,a_X=\sum_{\text{productos}}\nu\,a_X`,d:'Una igualdad por cada elemento.'},
{n:'Conservación de la carga',f:r`\sum_{\text{reactivos}}\nu\,z=\sum_{\text{productos}}\nu\,z`,d:'Obligatoria en las ecuaciones iónicas.'},
{n:'Grado de avance',f:r`n_i=n_{i,0}+\nu_i\,\xi`,d:r`$\nu_i<0$ en los reactivos. $\xi$ se mide en moles.`}],
ejemplo:{t:'Ajustar la combustión de la gasolina',p:[
r`Ajusta la combustión completa del octano, C_{8}H_{18}, y comprueba que la masa se conserva.`,
{pasos:[
['Carbono',r`$8$ CO_{2}.`],
['Hidrógeno',r`$9$ H_{2}O.`],
['Oxígeno',r`$16+9=25$ átomos: $\frac{25}{2}$ O_{2}.`],
['Enteros',r`Por dos: $2$ C_{8}H_{18} + $25$ O_{2} dando $16$ CO_{2} + $18$ H_{2}O.`]]}],
fin:[r`Masas: $2\cdot114,2+25\cdot32,00=1028,4$ y $16\cdot44,01+18\cdot18,02=1028,5\ud{g}$. Por cada gramo de gasolina salen $3,1\ud{g}$ de CO_{2}: el oxígeno se lo añade el aire.`],
comprueba:[['(2*8+9)/2*2',25,''],['16*44.01/(2*114.23)',3.08,'']]},
ejercicios:[
{nivel:'base',p:'Al ajustar Al + O_{2} dando Al_{2}O_{3} con enteros mínimos, ¿qué coeficiente lleva el Al?',calc:'2*2',r:4,u:'',pista:'Iguala primero los oxígenos: 6.',sol:r`$4$ Al + $3$ O_{2} dando $2$ Al_{2}O_{3}.`},
{nivel:'base',p:'¿Cuántos moles de O_{2} gasta la combustión completa de un mol de etanol, C_{2}H_{6}O?',calc:'(2*2+3-1)/2',r:3,u:'',pista:'La molécula ya trae un oxígeno.',sol:r`$\frac{4+3-1}{2}=3$: C_{2}H_{6}O + $3$ O_{2} dando $2$ CO_{2} + $3$ H_{2}O.`},
{nivel:'intermedio',p:'Ajusta Ca_{3}(PO_{4})_{2} + H_{2}SO_{4} dando CaSO_{4} + H_{3}PO_{4}. ¿Cuánto suman todos los coeficientes?',calc:'1+3+3+2',r:9,u:'',pista:'Cuenta fosfatos y sulfatos enteros.',sol:r`$1$, $3$, $3$ y $2$: suman $9$.`},
{nivel:'intermedio',p:'En Al + H^{+} dando Al^{3+} + H_{2}, con enteros mínimos, ¿qué coeficiente lleva el H^{+}?',calc:'2*3',r:6,u:'',pista:'Iguala la carga.',sol:r`$2$ Al + $6$ H^{+} dando $2$ Al^{3+} + $3$ H_{2}. Carga: $+6$ a cada lado.`},
{nivel:'carrera',p:'En un reactor hay CO, H_{2}O, CO_{2}, H_{2} y CH_{4}. La matriz atómica tiene rango 3. ¿Cuántas reacciones independientes hay?',calc:'5-3',r:2,u:'',pista:'Sustancias menos rango.',sol:r`$5-3=2$. Por ejemplo, CO + H_{2}O dando CO_{2} + H_{2}, y CO + $3$ H_{2} dando CH_{4} + H_{2}O.`},
{nivel:'carrera',p:r`Se parte de $2,0\ud{mol}$ de N_{2} y $5,0$ de H_{2}. ¿Cuál es el avance máximo de N_{2} + $3$ H_{2} dando $2$ NH_{3}, en mol?`,calc:'5.0[mol]/3',r:1.67,u:'mol',pista:r`Ningún $n_i$ puede ser negativo.`,sol:r`El N_{2} permite $2,0$ y el H_{2}, $\frac{5,0}{3}=1,67\ud{mol}$. Manda el menor.`}],
errores:[
['Cambiar un subíndice para ajustar','H_{2}O_{2} no es «agua con más oxígeno»: es otra sustancia.'],
['Olvidar la carga en las ecuaciones iónicas','Átomos y carga se conservan a la vez.'],
['Leer la ecuación como el mecanismo','Solo da el balance de principio a fin.']],
test:[
['base','¿Qué se puede cambiar al ajustar?',['Los subíndices de las fórmulas','Los coeficientes','Los símbolos de los elementos'],1,'Los subíndices definen la sustancia.'],
['base','¿Qué se conserva siempre en una reacción?',['El volumen','El número de moléculas','El número de átomos de cada elemento'],2,'Y, por tanto, la masa.'],
['base','¿Qué significa (ac)?',['Disuelto en agua','Ácido','Activado'],0,'De «acuoso».'],
['intermedio','¿Qué es un ion espectador?',['El que no cambia en la reacción','El que forma el precipitado','El que tiene mayor carga de todos'],0,'Está igual a los dos lados.'],
['intermedio','¿Qué especie se deja entera en una ecuación iónica?',['HCl disuelto','NaOH disuelto','Agua líquida'],2,'Es un electrolito débil.'],
['intermedio','La reacción CaCO_{3} → CaO + CO_{2} es…',['una síntesis','una descomposición','una combustión lenta'],1,'Una sustancia da dos.'],
['carrera','¿Qué indica que una ecuación se pueda ajustar de infinitas maneras?',['Que falta un elemento','Que hay más de una reacción independiente','Que la reacción es imposible en la práctica'],1,'El núcleo de la matriz tiene dimensión mayor que uno.'],
['carrera',r`En $n_i=n_{i,0}+\nu_i\xi$, el número $\nu_i$ de un reactivo es…`,['negativo','positivo','cero'],0,'Se gasta.'],
['carrera','De la ecuación ajustada se puede deducir…',['el orden de los pasos','la velocidad de la reacción a cualquier temperatura','la proporción entre lo que se gasta y lo que se forma'],2,'Nada más.']],
resumen:['Ajustar es igualar átomos y carga cambiando solo los coeficientes.','La ecuación se lee en moléculas o en moles.','La ecuación iónica neta deja solo lo que cambia.','El avance describe toda la reacción con una sola variable.'],
fuentes:[['OpenStax · Química 2ed, 4.1 Escritura y balance de ecuaciones químicas',OS+'4-1-escritura-y-balance-de-ecuaciones-quimicas'],['OpenStax · Química 2ed, 4.2 Clasificación de las reacciones químicas',OS+'4-2-clasificacion-de-las-reacciones-quimicas'],['Wikipedia · Ecuación química',wiki('Ecuación química')]]
})

ampliar('Q05.04',{
minutos:50,
pregunta:'¿Cuánto CO_{2} sale del tubo de escape por cada litro de gasolina?',
clave:r`Unos $2,3\ud{kg}$, más de lo que pesa la gasolina. Se calcula con un camino que sirve para casi todo: pasar lo que se conoce a **moles**, usar la proporción de la ecuación ajustada y pasar los moles a la unidad que se pide. Gramos, litros de gas o mililitros de disolución solo cambian la entrada y la salida.`,
objetivos:['Resolver problemas de masa a masa.','Incluir gases y disoluciones.','Calcular el calor de una reacción por cantidad.','Planificar un cálculo con varios datos.'],
requiere:['Q04.02','Q04.07','Q05.03'],
abre:['Q05.05','Q05.09','Q06.01'],
matematicas:[
{t:'Una cadena de fracciones',p:[
r`Un cálculo de varios pasos se puede escribir en una línea. Cada fracción vale uno y tacha una unidad: $10\ud{g\,A}\cdot\frac{1\ud{mol\,A}}{50\ud{g\,A}}\cdot\frac{3\ud{mol\,B}}{2\ud{mol\,A}}\cdot\frac{40\ud{g\,B}}{1\ud{mol\,B}}=12\ud{g\,B}$. Se redondea solo al final.`]}],
niveles:{
base:[
{t:'El camino de siempre',p:[
{figura:esquema({alto:190,titulo:'Camino de un cálculo estequiométrico, siempre a través de los moles',piezas:[['trazo','M20 20h130v40h-130zM20 75h130v40h-130zM20 130h130v40h-130z',{color:'var(--c1)'}],['trazo','M410 20h130v40h-130zM410 75h130v40h-130zM410 130h130v40h-130z',{color:'var(--c1)'}],['trazo','M200 75h65v40h-65zM295 75h65v40h-65z',{color:'var(--c2)',relleno:'var(--c2)'}],['texto',85,45,'gramos de A'],['texto',85,100,'gas: pV/RT'],['texto',85,155,'disolución: cV'],['texto',475,45,'gramos de B'],['texto',475,100,'gas: nRT/p'],['texto',475,155,'disolución: n/c'],['texto',232,100,'mol A'],['texto',327,100,'mol B'],['flecha',152,42,197,82,''],['flecha',152,95,197,95,''],['flecha',152,148,197,108,''],['flecha',267,95,293,95,''],['flecha',362,82,407,42,''],['flecha',362,95,407,95,''],['flecha',362,108,407,148,'']]}),pie:'La flecha del centro usa los coeficientes de la ecuación ajustada. Las otras, la masa molar, la ley de los gases o la concentración.'},
{pasos:[['Ajusta la ecuación','Sin eso, todo lo demás estará mal.'],['Pasa el dato a moles','De A.'],['Aplica la proporción','Moles de B = moles de A × (coeficiente de B / coeficiente de A).'],['Pasa a lo que piden','Gramos, litros, moléculas…']]},
r`Los coeficientes relacionan **moles**, nunca gramos.`,
r`Se puede comparar con una receta. Si para una tortilla hacen falta tres huevos y dos patatas, la proporción es entre unidades, no entre kilos. El mol es la unidad de la receta química, y la balanza solo sabe de gramos. Por eso hay que traducir al entrar y al salir.`]},
{t:'Masa a masa',p:[
r`¿Cuánta cal viva, CaO, se obtiene de $500\ud{kg}$ de caliza, CaCO_{3}? La reacción es CaCO_{3} dando CaO + CO_{2}.`,
{f:r`500\ud{kg}\cdot\frac{1\ud{kmol}}{100,09\ud{kg}}\cdot\frac{1}{1}\cdot\frac{56,08\ud{kg}}{1\ud{kmol}}=280\ud{kg}`},
r`Los otros $220\ud{kg}$ son CO_{2}. Fabricar cemento emite CO_{2} aunque el horno se caliente con energía limpia: sale de la propia piedra ([[Q13.02]]).`,
r`Al acabar conviene preguntarse si el resultado tiene sentido. La cal pesa menos que la caliza, porque ha perdido un gas: $280$ frente a $500$, bien. Si hubiera salido más, estaría invertida la fracción. Este repaso de cinco segundos caza la mitad de los fallos.`]}],
intermedio:[
{t:'Con gases y disoluciones',p:[
r`Para un gas, $n=\frac{pV}{RT}$. Si las dos sustancias son gases a la misma presión y temperatura, la proporción de volúmenes es directamente la de los coeficientes: $2\ud{L}$ de H_{2} con $1\ud{L}$ de O_{2}.`,
r`Para una disolución, $n=cV$. Conviene trabajar en milimoles: $\mathrm{mol/L}\cdot\mathrm{mL}=\mathrm{mmol}$. ¿Qué volumen de HCl $2,00\ud{M}$ disuelve $3,27\ud{g}$ de cinc? Zn + $2$ HCl dando ZnCl_{2} + H_{2}. Son $50,0\ud{mmol}$ de cinc, $100\ud{mmol}$ de HCl y $50,0\ud{mL}$. De paso, como hay un H_{2} por cada cinc, salen $50,0\ud{mmol}$ de H_{2}: a $25$ °C y $1\ud{bar}$, $1,24\ud{L}$.`]},
{t:'Con energía',p:[
r`El calor también es proporcional a los moles. Si CH_{4} + $2$ O_{2} da $-890\ud{kJ}$, eso corresponde a **un** mol de metano. Quemar $2\ud{mol}$ da el doble. Una ducha de $50\ud{L}$ que pasa de $15$ a $38$ °C necesita $4800\ud{kJ}$, o $5,4\ud{mol}$ de metano: $86\ud{g}$, sin contar pérdidas.`,
r`Al revés, medir el calor permite contar moles. En una valoración termométrica se añade un reactivo gota a gota y se vigila el termómetro. Mientras hay reacción, la temperatura sube. Cuando se acaba lo que había en el vaso, deja de subir. El quiebro de la recta señala el punto final, sin indicadores de color y aunque la disolución esté turbia.`]}],
carrera:[
{t:'Tablas de avance',p:[
r`En sistemas con varias sustancias se organiza todo en una tabla. Para N_{2} + $3$ H_{2} dando $2$ NH_{3}, con $1,0$ y $3,0\ud{mol}$ al empezar:`,
{tabla:{cab:['','N_{2}','H_{2}','NH_{3}','Total'],filas:[['Inicio','1,0','3,0','0','4,0'],['Cambio',r`$-\xi$`,r`$-3\xi$`,r`$+2\xi$`,r`$-2\xi$`],['Final',r`$1,0-\xi$`,r`$3,0-3\xi$`,r`$2\xi$`,r`$4,0-2\xi$`]]}},
r`Si el recipiente es rígido y se mantiene la temperatura, la presión total es proporcional a los moles. Midiendo que baja de $100$ a $80\ud{bar}$ se deduce $\frac{4-2\xi}{4}=0,80$, y $\xi=0,40\ud{mol}$. Se sigue una reacción con un manómetro, sin abrir el reactor.`]},
{t:'¿Cuántas cifras tiene el resultado?',p:[
r`Las masas molares y los coeficientes casi nunca limitan. Limita la peor de las medidas. Una bureta de $50\ud{mL}$ tiene un error de $0,05\ud{mL}$: un $0,2\ud{\%}$ en un gasto de $25$. Si además la concentración lleva un $0,1\ud{\%}$ y la pesada un $0,01\ud{\%}$, se combinan en cuadratura ([[F01.05]]): $\sqrt{0,2^2+0,1^2+0,01^2}=0,22\ud{\%}$. Mejorar la balanza no serviría de nada.`]},
{t:'De la receta a la planta',p:[
r`En una fábrica se trabaja con caudales. Una planta que produce $1000\ud{t}$ de amoniaco al día necesita $\frac{1000}{17,03}\cdot\frac32\cdot2,016=178\ud{t}$ de hidrógeno. Obtenido del metano, eso emite cerca de $1,6$ toneladas de CO_{2} por tonelada de amoniaco entre la reacción y el combustible ([[Q13.08]]). La estequiometría marca el mínimo que no se puede bajar con ingeniería, solo cambiando de reacción. Con hidrógeno sacado del agua mediante electricidad renovable ese CO_{2} desaparece ([[Q08.06]]).`,
r`Con el mismo método se calcula la **demanda teórica de oxígeno** de un vertido: el O_{2} necesario para convertir toda su materia orgánica en CO_{2} y agua. Un gramo de glucosa pide $1,07\ud{g}$ de O_{2}. Un litro de leche derramado en un río deja sin oxígeno a unos diez mil litros de agua ([[Q13.10]]).`]}]},
formulas:[
{n:'Relación entre moles',f:r`n_B=n_A\,\frac{\nu_B}{\nu_A}`,d:'Con los coeficientes de la ecuación ajustada.'},
{n:'Moles según el dato',f:r`n=\frac mM=\frac{pV}{RT}=c\,V`,d:'Sólido o líquido puro, gas y disolución.'},
{n:'Masa de B a partir de A',f:r`m_B=m_A\,\frac{\nu_B\,M_B}{\nu_A\,M_A}`,d:'Todo en un paso.'},
{n:'Calor de una cantidad',f:r`q=\frac{n_A}{\nu_A}\,\Delta H`,d:r`$\Delta H$ se refiere a la ecuación tal como está escrita.`}],
ejemplo:{t:'El CO_{2} de un litro de gasolina',p:[
r`Toma la gasolina como octano, C_{8}H_{18} ($114,2\ud{g/mol}$), con densidad $0,745\ud{g/mL}$. ¿Qué masa de CO_{2} da un litro? ¿Y qué volumen a $25$ °C y $1\ud{bar}$?`,
{pasos:[
['Masa y moles de octano',r`$745\ud{g}$ y $\frac{745}{114,2}=6,52\ud{mol}$.`],
['Proporción',r`$8$ CO_{2} por octano: $52,2\ud{mol}$.`],
['Masa',r`$52,2\cdot44,01=2297\ud{g}$.`],
['Volumen',r`$\frac{52,2\cdot8,314\cdot298}{10^5}=1,29\ud{m^3}$.`]]}],
fin:[r`$2,3\ud{kg}$ por litro. Un coche que gasta $6\ud{L}$ cada $100\ud{km}$ emite unos $138\ud{g}$ por kilómetro.`],
comprueba:[['745[g]/114.2[g/mol]*8*44.01[g/mol]',2297,'g'],['745[g]/114.2[g/mol]*8*8.314[J/mol/K]*298[K]/1[bar]',1.29,'m^3']]},
ejercicios:[
{nivel:'base',p:r`Con $2$ H_{2} + O_{2} dando $2$ H_{2}O, ¿cuántos moles de agua salen de $3,0\ud{mol}$ de O_{2}?`,calc:'3.0[mol]*2',r:6,u:'mol',pista:'Dos moles de agua por cada uno de oxígeno.',sol:r`$3,0\cdot\frac21=6\ud{mol}$.`},
{nivel:'base',p:r`¿Cuántos gramos de MgO ($40,30\ud{g/mol}$) se forman al quemar $4,86\ud{g}$ de Mg ($24,31$)?`,calc:'4.86[g]/24.31[g/mol]*40.30[g/mol]',r:8.06,u:'g',pista:'Un mol de Mg da un mol de MgO.',sol:r`$\frac{4,86}{24,31}=0,200\ud{mol}$, y $0,200\cdot40,30=8,06\ud{g}$.`},
{nivel:'intermedio',p:r`El airbag usa $2$ NaN_{3} dando $2$ Na + $3$ N_{2}. ¿Cuántos gramos de NaN_{3} ($65,01\ud{g/mol}$) llenan $60\ud{L}$ a $1,2\ud{bar}$ y $300\ud{K}$?`,calc:'1.2[bar]*60[L]/(8.314[J/mol/K]*300[K])*2/3*65.01[g/mol]',r:125,u:'g',pista:'Calcula antes los moles de nitrógeno.',sol:r`$n=\frac{1,2\cdot10^5\cdot0,060}{2494}=2,89\ud{mol}$ de N_{2}; $\frac23\cdot2,89\cdot65,01=125\ud{g}$.`},
{nivel:'intermedio',p:r`¿Qué volumen de H_{2}SO_{4} $0,150\ud{M}$ neutraliza $25,0\ud{mL}$ de NaOH $0,240\ud{M}$?`,calc:'25.0[mL]*0.240[M]/2/0.150[M]',r:20,u:'mL',pista:'Cada ácido neutraliza dos bases.',sol:r`$6,00\ud{mmol}$ de NaOH piden $3,00$ de ácido: $\frac{3,00}{0,150}=20,0\ud{mL}$.`},
{nivel:'carrera',p:r`En un recipiente rígido, $2$ N_{2}O_{5}(g) da $4$ NO_{2}(g) + O_{2}(g). Se parte de N_{2}O_{5} puro a $50,0\ud{kPa}$ y la presión total sube a $80,0\ud{kPa}$. ¿Qué porcentaje se ha descompuesto?`,calc:'100*(80.0-50.0)/1.5/50.0',r:40,u:'',pista:r`Por cada mol de N_{2}O_{5} gastado, los moles aumentan $1,5$.`,sol:r`$\Delta p=1,5x$, y $x=\frac{30,0}{1,5}=20,0\ud{kPa}$. $\frac{20,0}{50,0}=40\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántos gramos de O_{2} pide la oxidación completa de $1,00\ud{g}$ de etanol ($46,07\ud{g/mol}$)?`,calc:'1.00[g]/46.07[g/mol]*3*32.00[g/mol]',r:2.08,u:'g',pista:'Tres moles de oxígeno por mol.',sol:r`$\frac{1,00}{46,07}\cdot3\cdot32,00=2,08\ud{g}$.`}],
errores:[
['Usar los coeficientes con gramos',r`$2$ H_{2} + O_{2} no significa dos gramos con uno, sino $4\ud{g}$ con $32$.`],
['Aplicar 22,4 L/mol a cualquier gas en cualquier condición','Solo vale a 0 °C y 1 atm. En los demás casos, la ecuación de los gases.'],
['Redondear en cada paso','El error se acumula. Se guarda todo y se redondea al final.']],
test:[
['base','¿Qué relacionan los coeficientes de una ecuación?',['Gramos','Moles','Densidades'],1,'También moléculas.'],
['base','¿Cuál es el primer paso?',['Ajustar la ecuación','Pasar a gramos','Sumar las masas molares de todo'],0,'De ella salen las proporciones.'],
['base','Con N_{2} + 3 H_{2} → 2 NH_{3}, 6 mol de H_{2} dan…',['6 mol de NH_{3}','2 mol de NH_{3}','4 mol de NH_{3}'],2,r`$6\cdot\frac23$.`],
['intermedio','Los litros se comparan directamente con los coeficientes si…',['son gases a igual presión y temperatura','son disoluciones del mismo color y olor','son líquidos puros'],0,'Hipótesis de Avogadro.'],
['intermedio','25 mL de una disolución 0,2 M contienen…',['5 mol','5 mmol','0,5 mmol'],1,'mol/L por mL da mmol.'],
['intermedio','Al quemar la mitad de combustible se desprende…',['el mismo calor','el doble de calor','la mitad de calor'],2,'Es proporcional a los moles.'],
['carrera','¿Cómo se sigue con un manómetro la síntesis de amoniaco?',['Midiendo el color del gas','Por la bajada de la presión total','Por el aumento de masa del reactor'],1,'De cuatro moles se pasa a dos.'],
['carrera','Si la bureta aporta un 0,2 % de error y la balanza un 0,01 %, conviene…',['mejorar la medida de volumen','comprar una balanza mejor','repetir los cálculos con más decimales'],0,'Domina el mayor.'],
['carrera','¿Qué mide la demanda teórica de oxígeno?',['El oxígeno disuelto en el agua limpia','El oxígeno que producen las algas de un río','El oxígeno necesario para oxidar un vertido'],2,'Se calcula con la ecuación de oxidación completa.']],
resumen:['Todo pasa por los moles.','La proporción sale de la ecuación ajustada.','Según el dato, los moles son m/M, pV/RT o cV.','La tabla de avance ordena los problemas con varias sustancias.'],
fuentes:[['OpenStax · Química 2ed, 4.3 Estequiometría de la reacción',OS+'4-3-estequiometria-de-la-reaccion'],['OpenStax · Química 2ed, 9.3 Estequiometría de sustancias gaseosas',OS+'9-3-estequiometria-de-sustancias-gaseosas-mezclas-y-reacciones'],['Wikipedia · Estequiometría',wiki('Estequiometría')]]
})

ampliar('Q05.05',{
minutos:40,
pregunta:'Con 10 panes, 7 lonchas de jamón y 8 de queso, ¿cuántos bocadillos mixtos salen?',
clave:r`Salen siete, si cada bocadillo lleva un pan, una loncha de jamón y una de queso. Decide lo que **antes se acaba**, no lo que hay en menor cantidad en general. En una reacción es el **reactivo limitante**, y todo se calcula a partir de él. Lo que sobra es el reactivo en exceso.`,
objetivos:['Identificar el reactivo limitante.','Calcular el producto y lo que sobra.','Seguir la composición con una tabla.','Justificar cuándo conviene un exceso.'],
requiere:['Q05.04'],
abre:['Q05.06','Q05.07'],
matematicas:[
{t:'El menor de varios cocientes',p:[
r`Se comparan $\frac{n_A}{\nu_A}$, $\frac{n_B}{\nu_B}$… El menor manda. Se escribe $\xi_{\text{máx}}=\min\left(\frac{n_A}{\nu_A},\frac{n_B}{\nu_B}\right)$. Con $6$ y $8$ moles y coeficientes $3$ y $2$: $\min(2,4)=2$. Limita el primero, aunque haya menos diferencia de la que parece.`]}],
niveles:{
base:[
{t:'Quién se acaba antes',p:[
r`Para $2$ H_{2} + O_{2} dando $2$ H_{2}O se mezclan $5\ud{mol}$ de H_{2} y $3$ de O_{2}. Cada cantidad se divide entre su coeficiente:`,
{tabla:{cab:['Reactivo','Moles','Coeficiente','Cociente'],filas:[['H_{2}','5','2','2,5'],['O_{2}','3','1','3']]}},
r`El menor es el del hidrógeno, y por eso **limita**, aunque haya más moles de él. Se forman $5\ud{mol}$ de agua, se gastan $2,5$ de O_{2} y sobran $0,5$.`,
{nota:'No se comparan gramos ni moles sin más. Siempre moles entre coeficiente.'}]},
{t:'Cómo se resuelve',p:[
{pasos:[['Ajustar','La ecuación.'],['Pasar a moles','Los dos reactivos, no solo uno.'],['Dividir entre el coeficiente','Y quedarse con el menor.'],['Calcular el producto','Con el limitante.'],['Calcular lo que sobra','Lo que había menos lo que se ha gastado del otro.']]},
r`¿Cómo se sabe que un problema es de este tipo? Porque da la cantidad de **dos** reactivos. Si solo da uno, se supone que del otro hay de sobra.`,
r`En una fogata limita la leña y el aire sobra. En un motor mal ajustado, o en una estufa con la habitación cerrada, puede limitar el oxígeno. Entonces parte del carbono se queda en CO, un gas sin olor que mata.`]}],
intermedio:[
{t:'La curva que se dobla',p:[
r`Se ponen $0,100\ud{mol}$ de Mg y se añade HCl poco a poco: Mg + $2$ HCl dando MgCl_{2} + H_{2}. Al principio limita el ácido y el gas crece en línea recta. Desde $0,200\ud{mol}$ de HCl limita el magnesio y ya no sale más.`,
{figura:grafica({x:[0,.4],y:[0,.14],ejeX:'HCl añadido (mol)',ejeY:'H_{2} formado (mol)',titulo:'Hidrógeno formado según el ácido añadido a 0,1 mol de magnesio',series:[{f:x=>Math.min(x/2,.1)}],marcas:[{x:.2,y:.1,texto:'punto estequiométrico'}]}),pie:'El quiebro marca la proporción exacta de la ecuación.'},
r`El quiebro sirve para **descubrir** la proporción cuando no se conoce la ecuación. Es el método de las variaciones continuas, o de Job: se mezclan $A$ y $B$ con moles totales fijos y se busca dónde se forma más producto. Si es con $\frac14$ de $A$ y $\frac34$ de $B$, el producto es $AB_3$.`]},
{t:'¿Qué queda en el vaso?',p:[
r`Al terminar hay producto, reactivo en exceso y ninguna cantidad del limitante. Si hay iones, se cuenta cada uno. Con $100\ud{mL}$ de AgNO_{3} $0,10\ud{M}$ y $100$ de NaCl $0,15\ud{M}$ se forman $10\ud{mmol}$ de AgCl. Quedan en disolución $5\ud{mmol}$ de Cl^{−}, $15$ de Na^{+} y $10$ de NO_{3}^{−}, en $200\ud{mL}$. Las cargas cuadran: $15=5+10$. Comprobarlo es la forma más rápida de detectar un ion olvidado.`]}],
carrera:[
{t:'Por qué se pone de más',p:[
{lista:['**Para acabar la reacción**: si es de equilibrio, el exceso de uno arrastra al otro ([[Q07.02]]).','**Para ir más deprisa**: la velocidad depende de la concentración ([[Q06.04]]).','**Para proteger lo caro**: se pone en exceso lo barato y fácil de separar.','**Por seguridad**: las calderas queman con un 10 o 20 % más de aire para que no salga CO.']},
r`El **porcentaje de exceso** se calcula respecto de lo necesario: $\frac{n-n_{est}}{n_{est}}\cdot100$. En los motores se usa $\lambda$, el aire real entre el estequiométrico. El catalizador de un coche de gasolina necesita $\lambda$ entre $0,99$ y $1,01$. Con más aire no reduce los NOx, y con menos no oxida el CO. Una sonda mide el oxígeno del escape y corrige la mezcla varias veces por segundo.`]},
{t:'Fracción convertida y selectividad',p:[
r`En ingeniería se habla de la **conversión** del limitante, $X=\frac{n_0-n}{n_0}$. Con exceso de $B$, la conversión de $B$ es siempre menor. En un reactor real, $X$ rara vez llega a uno. Lo que no reacciona se separa y se recircula ([[Q13.05]]).`,
r`En las reacciones por etapas, el limitante decide el producto principal. Metano con mucho cloro da CCl_{4}. Con mucho metano y poco cloro, CH_{3}Cl. En las síntesis de polímeros por condensación, un exceso del $1\ud{\%}$ de uno de los dos monómeros basta para que las cadenas queden cortas. La ecuación de Carothers lo cuantifica ([[Q10.12]]).`]},
{t:'Limitante en la naturaleza',p:[
r`Liebig aplicó la idea a los cultivos en 1840: el crecimiento lo fija el nutriente más escaso respecto a lo que la planta necesita. En el mar abierto, el plancton contiene $106$ carbonos por cada $16$ nitrógenos y un fósforo, la **proporción de Redfield**. Si en el agua hay menos de $16$ nitrógenos por fósforo, limita el nitrógeno. En amplias zonas del océano Austral, sin embargo, falta **hierro**, del que se necesitan cantidades mínimas.`]}]},
formulas:[
{n:'Reactivo limitante',f:r`\xi_{\text{máx}}=\min_i\left(\frac{n_i}{\nu_i}\right)`,d:'El menor cociente entre moles y coeficiente.'},
{n:'Producto máximo',f:r`n_P=\nu_P\,\xi_{\text{máx}}`,d:'Siempre a partir del limitante.'},
{n:'Lo que sobra',f:r`n_B^{\text{final}}=n_B-\nu_B\,\xi_{\text{máx}}`,d:'Cero para el limitante.'},
{n:'Porcentaje de exceso',f:r`\%=100\,\frac{n-n_{est}}{n_{est}}`,d:'Respecto a lo que pide la ecuación.'}],
ejemplo:{t:'Soldar raíles con aluminio',p:[
r`En la reacción termita, Fe_{2}O_{3} + $2$ Al da Al_{2}O_{3} + $2$ Fe. Se mezclan $500\ud{g}$ de Fe_{2}O_{3} ($159,7$) con $200\ud{g}$ de Al ($26,98$). ¿Cuánto hierro se forma y qué sobra?`,
{pasos:[
['Moles',r`$\frac{500}{159,7}=3,131$ y $\frac{200}{26,98}=7,413$.`],
['Cocientes',r`$\frac{3,131}{1}=3,131$ y $\frac{7,413}{2}=3,706$. Limita el óxido.`],
['Hierro',r`$2\cdot3,131\cdot55,85=350\ud{g}$.`],
['Sobra aluminio',r`$7,413-6,262=1,151\ud{mol}=31,1\ud{g}$.`]]}],
fin:[r`Comprobación: productos $350+3,131\cdot101,96=669\ud{g}$, más $31$ de aluminio, $700\ud{g}$. La masa cuadra. El hierro sale fundido a más de $2000$ °C.`],
comprueba:[['500[g]/159.7[g/mol]*2*55.85[g/mol]',350,'g'],['200[g]-500[g]/159.7[g/mol]*2*26.98[g/mol]',31.1,'g']]},
ejercicios:[
{nivel:'base',p:r`Para $4$ Al + $3$ O_{2} dando $2$ Al_{2}O_{3} hay $2,0\ud{mol}$ de Al y $1,2$ de O_{2}. ¿Cuántos moles de óxido se forman?`,calc:'1.2[mol]/3*2',r:.8,u:'mol',pista:r`Compara $\frac{2,0}{4}$ y $\frac{1,2}{3}$.`,sol:r`$0,50$ y $0,40$: limita el oxígeno. $0,40\cdot2=0,8\ud{mol}$.`},
{nivel:'base',p:'En ese caso, ¿cuántos moles de aluminio sobran?',calc:'2.0[mol]-4*0.4[mol]',r:.4,u:'mol',pista:'Se gastan cuatro por avance.',sol:r`$2,0-1,6=0,4\ud{mol}$.`},
{nivel:'intermedio',p:r`Se mezclan $50,0\ud{mL}$ de Pb(NO_{3})_{2} $0,100\ud{M}$ con $50,0\ud{mL}$ de KI $0,150\ud{M}$. ¿Qué masa de PbI_{2} ($461,0\ud{g/mol}$) precipita?`,calc:'50.0[mL]*0.150[M]/2*461.0[g/mol]',r:1.73,u:'g',pista:'Dos yoduros por plomo.',sol:r`$5,00\ud{mmol}$ de Pb^{2+} y $7,50$ de I^{−}. Limita el yoduro: $3,75\ud{mmol}$, que son $1,73\ud{g}$.`},
{nivel:'intermedio',p:r`Una caldera quema metano, CH_{4} + $2$ O_{2}, con un $15\ud{\%}$ de aire en exceso. ¿Cuántos moles de aire ($21\ud{\%}$ de O_{2}) entran por mol de metano?`,calc:'2*1.15/0.21',r:10.95,u:'',pista:'Primero el oxígeno, después el aire.',sol:r`$2\cdot1,15=2,30$ de O_{2}, y $\frac{2,30}{0,21}=10,95\ud{mol}$ de aire.`},
{nivel:'carrera',p:r`Un agua tiene $4,8\ud{\mu mol/L}$ de nitrato y $0,60$ de fosfato. Con la proporción de Redfield ($106$ C, $16$ N, $1$ P), ¿cuántos $\mathrm{\mu mol/L}$ de carbono puede fijar el plancton?`,calc:'4.8/16*106',r:31.8,u:'',pista:r`$\frac{4,8}{16}=0,30$ y $\frac{0,60}{1}=0,60$.`,sol:r`Limita el nitrógeno: $0,30\cdot106=31,8\ud{\mu mol/L}$.`},
{nivel:'carrera',p:r`En la síntesis de amoniaco entran $1,0\ud{mol}$ de N_{2} y $4,0$ de H_{2}. Reacciona el $20\ud{\%}$ del limitante. ¿Cuál es la fracción molar de NH_{3} a la salida?`,calc:'0.4/(5.0-0.4)',r:.087,u:'',pista:'Limita el N_{2}. El avance es 0,20.',sol:r`NH_{3}: $0,40$. Total: $5,0-0,40=4,6$. $\frac{0,40}{4,6}=0,087$.`}],
errores:[
['Elegir como limitante el que tiene menos gramos o menos moles','Hay que dividir los moles entre el coeficiente.'],
['Sumar los productos calculados con cada reactivo','Solo vale el del limitante.'],
['Restar gramos de gramos de otra sustancia','El exceso se calcula en moles del mismo reactivo.']],
test:[
['base','El reactivo limitante es…',['el que se agota primero','el más barato','el que está en mayor cantidad'],0,'Decide cuánto producto sale.'],
['base','Con 2 A + B → C, hay 4 mol de A y 3 de B. Limita…',['B','A','ninguno, porque hay de los dos'],1,r`$\frac42=2$ frente a $3$.`],
['base','Al acabar la reacción, del limitante queda…',['la mitad','lo mismo que del otro','nada'],2,'Si la reacción es completa.'],
['intermedio','Añadir más reactivo en exceso…',['aumenta siempre el producto','no aumenta el producto máximo','cambia la ecuación ajustada'],1,'Lo fija el limitante.'],
['intermedio','El método de Job sirve para…',['pesar gases','secar un precipitado','averiguar la proporción de una reacción'],2,'Se busca dónde es máximo el producto.'],
['intermedio','¿Por qué las calderas usan aire en exceso?',['Para que no se forme CO','Para que la llama esté más fría y dure más','Para gastar menos metano'],0,'Así no limita el oxígeno.'],
['carrera',r`Con $\lambda=1,05$, el catalizador de un coche…`,['reduce mal los NOx','no puede oxidar el CO','funciona mejor que nunca'],0,'Hay demasiado oxígeno.'],
['carrera','La proporción de Redfield es…',['16 C : 106 N : 1 P','106 C : 16 N : 1 P','1 C : 16 N : 106 P'],1,'La composición media del plancton.'],
['carrera','En una policondensación, un pequeño exceso de un monómero…',['no se nota en absoluto','acelera la reacción sin cambiar el producto','deja las cadenas cortas'],2,'Los extremos acaban siendo todos iguales.']],
resumen:['Limita el reactivo con menor cociente entre moles y coeficiente.','El producto y lo que sobra se calculan con él.','La gráfica de producto frente a reactivo se dobla en la proporción exacta.','Poner exceso de uno acelera, completa o protege.'],
fuentes:[['OpenStax · Química 2ed, 4.4 Rendimiento de la reacción',OS+'4-4-rendimiento-de-la-reaccion'],['Wikipedia · Reactivo limitante',wiki('Reactivo limitante')],['Wikipedia · Estequiometría',wiki('Estequiometría')]]
})

ampliar('Q05.06',{
minutos:40,
pregunta:'Si la receta dice que salen 10 g y pesas 7, ¿dónde están los otros 3?',
clave:r`Repartidos entre reacciones que no se completan, productos que no querías y lo que se queda en el filtro. El **rendimiento** compara lo obtenido con lo máximo posible. La **pureza** dice qué parte de lo que pesas es de verdad tu producto. Hay que mirar las dos.`,
objetivos:['Calcular el rendimiento de una reacción.','Incluir la pureza de reactivos y productos.','Encadenar rendimientos de varios pasos.','Distinguir conversión, selectividad y rendimiento.'],
requiere:['Q05.05'],
abre:['Q05.09','Q05.10'],
matematicas:[
{t:'Porcentajes encadenados',p:[
r`Los porcentajes sucesivos se multiplican en tanto por uno. Un $80\ud{\%}$ de un $90\ud{\%}$ es $0,8\cdot0,9=0,72$. Para saber cuánto hay que poner al principio se **divide**: si hacen falta $72$, se parte de $\frac{72}{0,72}=100$.`]}],
niveles:{
base:[
{t:'Rendimiento',p:[
{f:r`R=\frac{\text{masa obtenida}}{\text{masa teórica}}\cdot100`},
r`La masa **teórica** es la que se calcula con el limitante ([[Q05.05]]). La obtenida se pesa. Si la teoría da $10\ud{g}$ y se pesan $7$, el rendimiento es del $70\ud{\%}$.`,
{lista:['**Reacción incompleta**: es un equilibrio o le falta tiempo.','**Reacciones secundarias**: parte del reactivo da otra cosa.','**Pérdidas al manipular**: al filtrar, lavar, trasvasar o destilar.']},
r`En una síntesis orgánica, un $90\ud{\%}$ es excelente y un $50$, aceptable. En la industria del ácido sulfúrico se supera el $99,5$. Un rendimiento mayor que $100$ no existe: el producto está húmedo o impuro.`,
r`El rendimiento se puede calcular en gramos o en moles, y sale lo mismo si se trata de la misma sustancia. Lo que no se puede es dividir los gramos de producto entre los gramos de reactivo: son sustancias distintas, con masas molares distintas.`]},
{t:'Pureza',p:[
{f:r`P=\frac{\text{masa de sustancia pura}}{\text{masa de la muestra}}\cdot100`},
r`Una caliza del $85\ud{\%}$ tiene $85\ud{g}$ de CaCO_{3} por cada $100$. Antes de calcular nada, se multiplica por $0,85$. El resto, arcilla y arena, no reacciona.`,
r`Los reactivos se venden por grados. Uno técnico puede llevar un $5\ud{\%}$ de impurezas; uno para análisis, menos del $0,1$. El silicio de los chips tiene menos de un átomo extraño por cada mil millones.`,
r`¿Dónde se aplica cada corrección? La pureza del reactivo, al principio, antes de pasar a moles. El rendimiento, al final, sobre la masa teórica. Si se pide cuánto reactivo comprar, se recorre el camino al revés y se divide en los dos sitios. Por ejemplo, para fabricar $1\ud{t}$ de cal con un rendimiento del $95\ud{\%}$ y caliza del $85\ud{\%}$ hacen falta $\frac{1}{0,95}\cdot\frac{100,09}{56,08}\cdot\frac{1}{0,85}=2,2\ud{t}$ de piedra.`]}],
intermedio:[
{t:'Varios pasos seguidos',p:[
{f:r`R_{total}=R_1\cdot R_2\cdots R_n`},
{tabla:{cab:['Rendimiento por paso','5 pasos','10 pasos','20 pasos'],filas:[['95 %','77 %','60 %','36 %'],['90 %','59 %','35 %','12 %'],['70 %','17 %','2,8 %','0,08 %']]}},
r`Una síntesis larga es una sangría. Por eso los químicos buscan rutas cortas o **convergentes**: se preparan dos mitades por separado y se unen al final. Diez pasos en fila al $90\ud{\%}$ dan un $35$. Dos ramas de cinco con una unión dan $0,9^6=53\ud{\%}$ contado desde cada extremo.`,
r`La síntesis automática de ADN añade las bases de una en una. Con un $99\ud{\%}$ por paso, una cadena de cien sale entera solo el $37\ud{\%}$ de las veces. Hace falta un $99,5$ para llegar al $61$.`]},
{t:'Medir el rendimiento sin aislar el producto',p:[
r`Se añade a la mezcla final una cantidad conocida de otra sustancia, el **patrón interno**, y se comparan sus señales por cromatografía o RMN ([[Q11.08]]). Así se separa lo que ha dado la reacción de lo que se pierde al purificar. Las publicaciones serias dicen cuál de los dos rendimientos dan.`]}],
carrera:[
{t:'Conversión, selectividad y rendimiento',p:[
r`Si $A$ da el producto $P$ y también un subproducto $S$:`,
{tabla:{cab:['Magnitud','Definición','Pregunta que responde'],filas:[['Conversión, X','A gastado / A inicial','¿Cuánto ha reaccionado?'],['Selectividad, S','A convertido en P / A gastado','¿Ha ido a donde quería?'],['Rendimiento, R','A convertido en P / A inicial','¿Cuánto he sacado en total?']]}},
{f:r`R=X\cdot S`},
r`Las dos suelen tirar en sentidos contrarios. Al oxidar etileno a óxido de etileno se trabaja con una conversión baja, cerca del $10\ud{\%}$ por pasada, para mantener una selectividad de alrededor del $90$. Lo que no reacciona se recircula. Si se apurase la conversión, el producto se quemaría hasta CO_{2}.`]},
{t:'El óptimo de dos etapas',p:[
r`Si $A$ pasa a $B$ con constante $k_1$ y $B$ se estropea hacia $C$ con $k_2$, la cantidad de $B$ sube y luego baja ([[Q06.06]]). El máximo está en`,
{f:r`t_{\text{máx}}=\frac{\ln(k_1/k_2)}{k_1-k_2},\qquad \frac{[B]_{\text{máx}}}{[A]_0}=\left(\frac{k_1}{k_2}\right)^{\frac{k_2}{k_2-k_1}}`},
r`Con $k_1=10k_2$ se llega al $77\ud{\%}$. Con $k_1=k_2$, al $37$. Dejar la reacción más tiempo empeora el resultado. Tostar pan es el caso doméstico.`]},
{t:'La pureza en la que se confía',p:[
r`Decir «$99\ud{\%}$ puro» exige decir **cómo** se ha medido. Una cromatografía con detector ultravioleta no ve el agua ni las sales, y puede dar un $99$ de algo que solo es un $90$. La forma más rigurosa es el balance de masa: $100$ menos el agua, menos los disolventes, menos las cenizas, menos las impurezas orgánicas. En los medicamentos, cada impureza por encima del $0,1\ud{\%}$, más o menos, debe identificarse.`,
r`Los minerales tienen su propia palabra, la **ley**. Una mina de cobre actual trabaja con leyes del $0,5\ud{\%}$, y una de oro, con pocos gramos por tonelada ([[Q02.10]]).`]}]},
formulas:[
{n:'Rendimiento',f:r`R=\frac{m_{\text{obtenida}}}{m_{\text{teórica}}}\cdot100`,d:'También en moles. Nunca mayor que 100.'},
{n:'Pureza',f:r`P=\frac{m_{\text{pura}}}{m_{\text{muestra}}}\cdot100`,d:'Se aplica antes de pasar a moles.'},
{n:'Rendimiento global',f:r`R_{total}=\prod_iR_i`,d:'En tanto por uno.'},
{n:'Conversión y selectividad',f:r`R=X\cdot S`,d:'En una sola pasada por el reactor.'}],
ejemplo:{t:'La síntesis de la aspirina',p:[
r`Se hacen reaccionar $5,00\ud{g}$ de ácido salicílico del $98\ud{\%}$ ($138,1\ud{g/mol}$) con anhídrido acético en exceso. Un mol da un mol de aspirina ($180,2$). Se obtienen $5,10\ud{g}$ de producto con una pureza del $96\ud{\%}$. ¿Cuál es el rendimiento?`,
{pasos:[
['Reactivo puro',r`$5,00\cdot0,98=4,90\ud{g}$, o $0,03548\ud{mol}$.`],
['Masa teórica',r`$0,03548\cdot180,2=6,39\ud{g}$.`],
['Producto puro',r`$5,10\cdot0,96=4,90\ud{g}$.`],
['Rendimiento',r`$\frac{4,90}{6,39}=76,6\ud{\%}$.`]]}],
fin:[r`Sin corregir las purezas saldría $\frac{5,10}{6,52}=78,2\ud{\%}$. Se parece por casualidad: las dos correcciones se compensan en parte.`],
comprueba:[['5.00[g]*0.98/138.1[g/mol]*180.2[g/mol]',6.39,'g'],['5.10*0.96/(5.00*0.98/138.1*180.2)*100',76.6,'']]},
ejercicios:[
{nivel:'base',p:r`Un cálculo da $24,0\ud{g}$ de producto y se obtienen $18,6$. ¿Qué rendimiento hay, en %?`,calc:'100*18.6[g]/24.0[g]',r:77.5,u:'',pista:'Obtenido entre teórico.',sol:r`$\frac{18,6}{24,0}=77,5\ud{\%}$.`},
{nivel:'base',p:r`¿Cuántos gramos de NaOH puro hay en $30\ud{g}$ de lentejas de sosa del $97\ud{\%}$?`,calc:'30[g]*0.97',r:29.1,u:'g',pista:'Multiplica por la pureza.',sol:r`$30\cdot0,97=29,1\ud{g}$.`},
{nivel:'intermedio',p:r`Una muestra de $2,50\ud{g}$ de caliza se trata con ácido y desprende $0,528\ud{L}$ de CO_{2} a $25$ °C y $1,00\ud{bar}$. ¿Qué porcentaje de CaCO_{3} ($100,09$) tiene?`,calc:'100*1.00[bar]*0.528[L]/(8.314[J/mol/K]*298.15[K])*100.09[g/mol]/2.50[g]',r:85.3,u:'',pista:'Un mol de gas por mol de carbonato.',sol:r`$n=0,02130\ud{mol}$, que son $2,132\ud{g}$. $\frac{2,132}{2,50}=85,3\ud{\%}$.`},
{nivel:'intermedio',p:r`Una síntesis tiene cuatro pasos con rendimientos del $92$, $85$, $78$ y $90\ud{\%}$. ¿Cuál es el global, en %?`,calc:'100*0.92*0.85*0.78*0.90',r:54.9,u:'',pista:'Multiplica.',sol:r`$0,92\cdot0,85\cdot0,78\cdot0,90=0,549$: $54,9\ud{\%}$.`},
{nivel:'carrera',p:r`En un reactor, la conversión por pasada es del $25\ud{\%}$ y la selectividad, del $88\ud{\%}$. ¿Cuántos moles de reactivo hay que alimentar para obtener $10\ud{mol}$ de producto en una pasada? Un mol da uno.`,calc:'10[mol]/(0.25*0.88)',r:45.5,u:'mol',pista:r`$R=XS$.`,sol:r`$R=0,22$ y $\frac{10}{0,22}=45,5\ud{mol}$. Recirculando lo que sobra bastarían $\frac{10}{0,88}=11,4$.`},
{nivel:'carrera',p:r`Para $A\to B\to C$ con $k_1=5k_2$, ¿qué porcentaje máximo de $B$ se puede obtener?`,calc:'100*5^(1/(1-5))',r:66.9,u:'',pista:r`$\left(\frac{k_1}{k_2}\right)^{k_2/(k_2-k_1)}$.`,sol:r`$5^{-1/4}=0,669$: $66,9\ud{\%}$.`}],
errores:[
['Calcular el rendimiento con el reactivo en exceso','La masa teórica sale siempre del limitante.'],
['Celebrar un rendimiento del 104 %','Es disolvente sin secar o una impureza.'],
['Multiplicar cuando hay que dividir','Para obtener una cantidad dada hace falta poner más, no menos.']],
test:[
['base','¿Qué es la masa teórica?',['La que se pesa al final de la síntesis','La máxima que permite el limitante','La suma de los reactivos'],1,'Se calcula con la ecuación.'],
['base','Un mineral con un 60 % de pureza…',['tiene 60 g de compuesto por cada 100 g','reacciona el 60 % de las veces','pesa un 60 % menos de lo normal'],0,'El resto es ganga.'],
['base','Un rendimiento del 110 % indica…',['una reacción muy buena','un catalizador muy eficaz','producto húmedo o impuro'],2,'No se puede superar el 100.'],
['intermedio','Dos pasos al 50 % dan un global del…',['100 %','25 %','50 %, la media'],1,r`$0,5\cdot0,5$.`],
['intermedio','Una ruta convergente…',['junta al final dos piezas preparadas aparte','hace todos los pasos en el mismo matraz','es la que tiene más pasos en línea'],0,'Reduce el número de pasos en fila.'],
['intermedio','¿Para qué se añade un patrón interno?',['Para acelerar la reacción','Para que el producto cristalice mejor al enfriar','Para medir el rendimiento sin aislar'],2,'Se comparan las señales.'],
['carrera','Si X = 0,4 y S = 0,9, el rendimiento es…',['0,36','0,5','1,3'],0,'Se multiplican.'],
['carrera',r`En $A\to B\to C$, alargar la reacción…`,['aumenta siempre la cantidad de B','no cambia nada','acaba reduciendo la cantidad de B'],2,'B se transforma en C.'],
['carrera','Una cromatografía con detector ultravioleta da un 99 % de pureza. ¿Es fiable?',['Sí, siempre','No del todo: no ve el agua ni las sales','No, porque el ultravioleta destruye la muestra'],1,'Hace falta el balance de masa.']],
resumen:['Rendimiento: lo obtenido entre lo máximo posible según el limitante.','Pureza: lo que hay de sustancia en la muestra. Se corrige antes de calcular.','Los rendimientos de pasos sucesivos se multiplican.','Conversión alta y selectividad alta no siempre van juntas.'],
fuentes:[['OpenStax · Química 2ed, 4.4 Rendimiento de la reacción',OS+'4-4-rendimiento-de-la-reaccion'],['Wikipedia · Rendimiento químico',wiki('Rendimiento químico')],['Wikipedia · Reactivo limitante',wiki('Reactivo limitante')]]
})

ampliar('Q05.07',{
minutos:45,
pregunta:'¿Cómo se quita el plomo o el fosfato que va disuelto en el agua, si no se puede filtrar?',
clave:r`Convirtiéndolo en un sólido. Si en la misma disolución coinciden dos iones que forman una sal **insoluble**, precipitan, y entonces sí se filtran. Para predecirlo basta un puñado de reglas de solubilidad y pensar en **iones**, no en fórmulas.`,
objetivos:['Aplicar las reglas de solubilidad.','Escribir la ecuación iónica de una precipitación.','Calcular la masa de precipitado y lo que queda en disolución.','Diseñar una separación por precipitación.'],
requiere:['Q04.08','Q05.03','Q05.05'],
abre:['Q07.10','Q11.03'],
matematicas:[
{t:'Mezclar diluye',p:[
r`Al juntar dos disoluciones, cada ion se reparte en el volumen total. Si $50\ud{mL}$ con $0,10\ud{M}$ se mezclan con otros $50$, la concentración pasa a $0,050\ud{M}$ antes de que ocurra nada. En milimoles no hay que preocuparse: son los mismos.`]}],
niveles:{
base:[
{t:'Qué se disuelve y qué no',p:[
{tabla:{cab:['Se disuelven casi siempre','Excepciones'],filas:[['Sales de Na^{+}, K^{+} y NH_{4}^{+}','Casi ninguna'],['Nitratos y acetatos','Casi ninguna'],['Cloruros, bromuros y yoduros','Con Ag^{+}, Pb^{2+} y Hg_{2}^{2+}'],['Sulfatos','Con Ba^{2+}, Sr^{2+}, Pb^{2+}. El de Ca^{2+}, poco']]}},
{tabla:{cab:['Casi nunca se disuelven','Excepciones'],filas:[['Carbonatos y fosfatos','Los de Na^{+}, K^{+} y NH_{4}^{+}'],['Hidróxidos','Los de Na^{+} y K^{+}. El de Ba^{2+}; los de Ca^{2+} y Sr^{2+}, algo'],['Sulfuros','Los de alcalinos, alcalinotérreos y NH_{4}^{+}']]}},
r`«Insoluble» quiere decir muy poco soluble, por debajo de una centésima de mol por litro, más o menos. Cero no es nunca.`]},
{t:'Predecir una reacción',p:[
{pasos:[
['Escribe los iones de cada disolución','Na_{2}CO_{3}: Na^{+} y CO_{3}^{2−}. CaCl_{2}: Ca^{2+} y Cl^{−}.'],
['Cruza las parejas nuevas','CaCO_{3} y NaCl.'],
['Consulta la tabla','CaCO_{3} es insoluble: precipita. NaCl no.'],
['Escribe la ecuación neta',r`Ca^{2+} + CO_{3}^{2−} dando CaCO_{3}(s).`]]},
r`Si ninguna pareja nueva es insoluble, no hay reacción: solo una mezcla de iones. Juntar disoluciones de KNO_{3} y NaCl no hace nada. Al evaporar el agua aparecerían cristales de las cuatro sales posibles, mezclados.`,
r`La cal del grifo es esta misma reacción. Al calentar agua con Ca^{2+} y HCO_{3}^{−} se va CO_{2} y precipita CaCO_{3}. El vinagre lo disuelve de nuevo.`]}],
intermedio:[
{t:'Cuánto precipita',p:[
r`Se mezclan $100\ud{mL}$ de BaCl_{2} $0,050\ud{M}$ y $150\ud{mL}$ de Na_{2}SO_{4} $0,040\ud{M}$. Hay $5,0\ud{mmol}$ de Ba^{2+} y $6,0$ de SO_{4}^{2−}. Limita el bario. Precipitan $5,0\ud{mmol}$ de BaSO_{4}, $1,17\ud{g}$. En los $250\ud{mL}$ quedan $1,0\ud{mmol}$ de sulfato ($0,0040\ud{M}$), $10$ de Cl^{−} y $12$ de Na^{+}.`,
r`Para comprobarlo se suman cargas en lo que queda: positivas, $12$; negativas, $2\cdot1,0+10=12$. Cuadran. Es un repaso que no cuesta nada y descubre casi todos los errores.`,
r`El BaSO_{4} es tan insoluble que se bebe como contraste para radiografías del estómago, aunque el ion bario sea tóxico. Se disuelve menos de $3\ud{mg}$ por litro.`]},
{t:'Usos',p:[
{lista:['**Aguas residuales**: el fosfato se retira con sales de hierro o de aluminio, y los metales pesados, subiendo el pH para que caigan como hidróxidos.','**Análisis cualitativo**: el orden en que precipitan los cationes permite identificarlos. HCl separa Ag^{+}, Pb^{2+} y Hg_{2}^{2+}; el sulfuro en medio ácido, el cobre y el cadmio; en básico, el hierro y el cinc.','**Gravimetría**: pesar el precipitado para saber cuánto ion había ([[Q11.03]]).','**Materiales**: muchos pigmentos y polvos para cerámicas se obtienen así.']},
r`El color ayuda a reconocerlos: AgCl, blanco; AgI, amarillo; PbI_{2}, amarillo intenso; Cu(OH)_{2}, azul; Fe(OH)_{3}, pardo. También cuenta cómo se comporta después: el AgCl se redisuelve en amoniaco y el AgI, no.`]}],
carrera:[
{t:'La regla y su número',p:[
r`Las reglas resumen valores del **producto de solubilidad** ([[Q07.10]]). Un sólido $M_aX_b$ precipita si el producto de las concentraciones, elevadas a sus coeficientes, supera $K_{ps}$. Para el AgCl, $1,8\cdot10^{-10}$. Con $10^{-3}\ud{M}$ de cada ion, el producto es $10^{-6}$: precipita. Con $10^{-6}$ de cada uno, $10^{-12}$: no, aunque la regla diga «insoluble».`,
r`¿Por qué unas sales sí y otras no? Compiten la energía de red y la de hidratación, las dos grandes y parecidas. Hay una pauta: si los dos iones tienen tamaños muy distintos, la sal suele ser soluble; si se parecen, menos. El LiF y el CsI son poco solubles para su familia, y el LiI y el CsF, muchísimo. Con carga doble en los dos, la red gana casi siempre. La entropía también cuenta: los iones pequeños y muy cargados ordenan tanta agua que disolverse la reduce.`]},
{t:'Cómo se forma un precipitado',p:[
r`Hay dos procesos en competencia, la **nucleación** y el crecimiento. Von Weimarn observó que el tamaño depende de la sobresaturación relativa, $\frac{Q-S}{S}$, con $Q$ la concentración al mezclar y $S$ la solubilidad. Si es muy alta, nacen miles de cristales a la vez y quedan diminutos, incluso coloidales: atraviesan el filtro.`,
r`Para obtener cristales grandes y limpios se mezcla despacio, en caliente, diluido y agitando. Después se deja reposar en contacto con el líquido, la **digestión**: los pequeños se disuelven y los grandes crecen ([[Q04.04]], efecto Kelvin). Otra técnica es generar el reactivo dentro de la disolución. Al calentar urea se libera amoniaco poco a poco y el pH sube por igual en todo el vaso.`]},
{t:'Impurezas que se cuelan',p:[
r`La **coprecipitación** arrastra iones que deberían quedarse disueltos. Pueden pegarse a la superficie, quedar atrapados en huecos o entrar en la red si tienen tamaño y carga parecidos, como Pb^{2+} en BaSO_{4}. Lavar arregla lo primero. Para lo demás hay que redisolver y precipitar otra vez.`,
r`Un defecto se convierte en virtud si se busca. Marie y Pierre Curie siguieron el radio porque precipitaba con el bario, y luego lo separaron cristalizando cloruros miles de veces: el de radio es algo menos soluble. Hoy se usa hidróxido de hierro para arrastrar arsénico del agua de bebida.`]}]},
formulas:[
{n:'Ecuación iónica neta',f:r`a\,\mathrm{M}^{m+}+b\,\mathrm{X}^{x-}\rightarrow\mathrm{M}_a\mathrm{X}_b\mathrm{(s)}`,d:r`Con $a\,m=b\,x$.`},
{n:'Condición de precipitación',f:r`[\mathrm{M}]^a[\mathrm{X}]^b>K_{ps}`,d:'Con las concentraciones ya diluidas por la mezcla.'},
{n:'Concentración tras mezclar',f:r`c=\frac{c_1V_1}{V_1+V_2}`,d:'Antes de tener en cuenta la reacción.'},
{n:'Sobresaturación relativa',f:r`\frac{Q-S}{S}`,d:'Cuanto mayor, más pequeños salen los cristales.'}],
ejemplo:{t:'¿Cuánta plata hay en la moneda?',p:[
r`Una moneda de $3,000\ud{g}$ se disuelve en ácido nítrico y se añade NaCl en exceso. Se recogen $3,667\ud{g}$ de AgCl seco ($143,32\ud{g/mol}$). ¿Qué porcentaje de plata ($107,87$) tiene?`,
{pasos:[
['Moles de AgCl',r`$\frac{3,667}{143,32}=0,02559$.`],
['Masa de plata',r`$0,02559\cdot107,87=2,760\ud{g}$.`],
['Porcentaje',r`$\frac{2,760}{3,000}=92,0\ud{\%}$.`]]}],
fin:[r`Cerca de la plata de ley, $92,5\ud{\%}$. El resto suele ser cobre, que se queda disuelto y tiñe el líquido de azul.`],
comprueba:[['3.667[g]/143.32[g/mol]*107.87[g/mol]',2.760,'g'],['100*2.760/3.000',92,'']]},
ejercicios:[
{nivel:'base',p:r`Se mezclan $20\ud{mL}$ de AgNO_{3} $0,10\ud{M}$ con $30\ud{mL}$ de KCl $0,10\ud{M}$. ¿Cuántos milimoles de AgCl precipitan?`,calc:'20[mL]*0.10[M]/1e-3[mol]',r:2,u:'',pista:'Limita el que tenga menos milimoles.',sol:r`$2,0\ud{mmol}$ de Ag^{+} y $3,0$ de Cl^{−}: precipitan $2\ud{mmol}$.`},
{nivel:'base',p:'En esa mezcla, ¿qué concentración de cloruro queda, en mol/L?',calc:'(30[mL]*0.10[M]-20[mL]*0.10[M])/50[mL]',r:.02,u:'M',pista:'Sobra 1 mmol en 50 mL.',sol:r`$\frac{1,0}{50}=0,020\ud{M}$, es decir, $0,02$.`},
{nivel:'intermedio',p:r`¿Qué masa de Na_{2}CO_{3} ($105,99$) hace falta para precipitar todo el calcio de $200\ud{L}$ de agua con $120\ud{mg/L}$ de Ca^{2+} ($40,08$)?`,calc:'200[L]*120[mg/L]/40.08[g/mol]*105.99[g/mol]',r:63.5,u:'g',pista:'Uno a uno.',sol:r`$\frac{24,0}{40,08}=0,599\ud{mol}$, y $0,599\cdot105,99=63,5\ud{g}$.`},
{nivel:'intermedio',p:r`Se mezclan volúmenes iguales de Pb(NO_{3})_{2} $0,020\ud{M}$ y Na_{2}SO_{4} $0,030\ud{M}$. ¿Qué concentración de sulfato queda, en mol/L?`,calc:'(0.030[M]-0.020[M])/2',r:.005,u:'M',pista:'Al mezclar, cada concentración se reduce a la mitad.',sol:r`$\frac{0,030-0,020}{2}=0,005\ud{M}$.`},
{nivel:'carrera',p:r`En agua con $1,0\cdot10^{-4}\ud{M}$ de Pb^{2+}, ¿qué concentración de sulfato, en mol/L, hace empezar la precipitación de PbSO_{4} ($K_{ps}=2,5\cdot10^{-8}$)? Da el resultado en unidades de $10^{-4}$.`,calc:'2.5e-8/1.0e-4/1e-4',r:2.5,u:'',pista:r`$[\mathrm{SO_4^{2-}}]=\frac{K_{ps}}{[\mathrm{Pb^{2+}}]}$.`,sol:r`$\frac{2,5\cdot10^{-8}}{1,0\cdot10^{-4}}=2,5\cdot10^{-4}\ud{M}$.`},
{nivel:'carrera',p:r`Una mezcla de NaCl ($58,44$) y KCl ($74,55$) pesa $1,000\ud{g}$ y da $2,200\ud{g}$ de AgCl ($143,32$). ¿Qué porcentaje de NaCl contiene?`,calc:'100*(2.200/143.32-1/74.55)/(1/58.44-1/74.55)',r:52.3,u:'',pista:r`$\frac{x}{58,44}+\frac{1-x}{74,55}=\frac{2,200}{143,32}$.`,sol:r`$0,015350=0,013414+0,003698x$, y $x=0,523$: $52,3\ud{\%}$.`}],
errores:[
['Buscar qué «fórmulas» reaccionan','Reaccionan iones. El origen da igual.'],
['Olvidar que la mezcla diluye','Se trabaja en milimoles o se divide entre el volumen total.'],
['Creer que insoluble es cero','Siempre queda algo. En tóxicos como el plomo, ese algo importa.']],
test:[
['base','¿Qué sal es insoluble?',['NaNO_{3}','AgCl','K_{2}SO_{4}'],1,'Cloruro de plata, blanco.'],
['base','Al mezclar KNO_{3} y NaCl en agua…',['no reaccionan','precipita KCl','se desprende gas'],0,'Todas las combinaciones son solubles.'],
['base','¿Qué ion precipita el Ba^{2+}?',['Cl^{−}','NO_{3}^{−}','SO_{4}^{2−}'],2,'El BaSO_{4} es muy poco soluble.'],
['intermedio','Para retirar metales pesados de un agua se suele…',['acidificar hasta pH 2','subir el pH','añadir nitrato de sodio'],1,'Caen como hidróxidos.'],
['intermedio','Los iones espectadores…',['quedan en disolución','forman el precipitado','se evaporan con el agua al filtrar'],0,'No participan.'],
['intermedio','¿Qué quita la cal del grifo?',['La sal','El agua caliente','El vinagre'],2,'El ácido disuelve el carbonato y sale CO_{2}.'],
['carrera','¿Cómo se obtienen cristales grandes?',['Mezclando de golpe disoluciones concentradas','Mezclando despacio, en caliente y diluido','Enfriando con nitrógeno líquido'],1,'Así la sobresaturación es baja.'],
['carrera','¿Qué pasa en la digestión de un precipitado?',['Los cristales pequeños alimentan a los grandes','El sólido se oxida con el aire','Se disuelve del todo'],0,'Los pequeños son algo más solubles.'],
['carrera','El Pb^{2+} acompaña al BaSO_{4} porque…',['es más ligero','reacciona con el papel de filtro y se queda en él','entra en su red cristalina'],2,'Tamaño y carga parecidos: coprecipitación.']],
resumen:['Precipita la pareja de iones que forma una sal insoluble.','La ecuación neta solo lleva los iones que reaccionan.','La masa se calcula con el ion limitante, en milimoles.','Una precipitación lenta da cristales más grandes y puros.'],
fuentes:[['OpenStax · Química 2ed, 4.2 Clasificación de las reacciones químicas',OS+'4-2-clasificacion-de-las-reacciones-quimicas'],['OpenStax · Química 2ed, 15.1 Precipitación y disolución',OS+'15-1-precipitacion-y-disolucion'],['Wikipedia · Precipitado',wiki('Precipitado')]]
})

ampliar('Q05.08',{
minutos:45,
pregunta:'¿Cómo se sabe cuánto ácido tiene un vinagre sin más aparatos que un tubo con marcas?',
clave:r`Añadiéndole una base de concentración conocida hasta que se gasta todo el ácido. Un colorante, el **indicador**, avisa del momento. Con el volumen añadido y la ecuación se calcula la cantidad. Es una **valoración**, y sigue siendo de los métodos más exactos y baratos.`,
objetivos:['Escribir reacciones de neutralización.','Resolver una valoración, con y sin factor.','Valorar por retroceso.','Explicar por qué se usan patrones primarios.'],
requiere:['Q05.03','Q05.04'],
abre:['Q07.04','Q07.09','Q11.03'],
matematicas:[
{t:'Igualar equivalentes',p:[
r`Si un ácido da $a$ protones y una base acepta $b$, en el punto final $a\,c_AV_A=b\,c_BV_B$. Para H_{2}SO_{4} con NaOH: $2c_AV_A=c_BV_B$. Los volúmenes pueden ir en mililitros a los dos lados.`]}],
niveles:{
base:[
{t:'Neutralizar',p:[
r`Un **ácido** cede H^{+} y una **base** lo acepta ([[Q07.04]]). Si los dos son fuertes, la reacción de fondo es siempre la misma:`,
{f:r`\mathrm{H^+(ac)+OH^-(ac)\rightarrow H_2O(l)},\qquad\Delta H=-56\ud{kJ/mol}`},
{tabla:{cab:['Ácido','Protones','Base','Protones que acepta'],filas:[['HCl, HNO_{3}','1','NaOH, KOH, NH_{3}','1'],['H_{2}SO_{4}','2','Ca(OH)_{2}, Na_{2}CO_{3}','2'],['CH_{3}COOH','1','Al(OH)_{3}','3']]}},
r`En el acético, CH_{3}COOH, solo se cede el H unido al oxígeno. Los otros tres, unidos al carbono, no cuentan. Un antiácido es una base suave que neutraliza el HCl del estómago. Con carbonato se desprende CO_{2}: de ahí el eructo. Mezclar lejía con amoniaco o con ácidos no es neutralizar nada: salen gases tóxicos.`,
r`Al neutralizar cantidades iguales de ácido y base fuertes queda agua con una sal. Con HCl y NaOH, agua salada. Si uno de los dos es débil, la disolución final no queda en pH $7$ exacto ([[Q07.07]]).`]},
{t:'La valoración',p:[
{pasos:[
['Se mide el problema','Con una pipeta, por ejemplo 10,00 mL de vinagre, y se añade agua. El agua no cambia los moles.'],
['Se añade el indicador','Fenolftaleína: incolora en ácido y rosa en básico.'],
['Se llena la bureta','Con NaOH de concentración conocida.'],
['Se añade gota a gota','Hasta el primer rosa que no se borra.'],
['Se lee el volumen','A la altura de los ojos y con dos decimales.'],
['Se repite','Tres veces, y se hace la media.']]},
r`En el **punto de equivalencia** se ha añadido justo lo que pide la ecuación. El **punto final** es cuando cambia el color. Con un buen indicador casi coinciden.`]}],
intermedio:[
{t:'Las cuentas',p:[
r`Diez mililitros de vinagre gastan $16,7\ud{mL}$ de NaOH $0,500\ud{M}$. Son $8,35\ud{mmol}$ de base y otros tantos de acético: $0,835\ud{M}$. Por la masa molar, $60,05$, salen $50\ud{g/L}$: $5$ grados de acidez, como dice la etiqueta.`,
r`**Patrones.** La NaOH absorbe agua y CO_{2} del aire, así que no se puede pesar con exactitud. Se prepara aproximada y se valora contra un **patrón primario**: un sólido puro, estable y de masa molar alta. El habitual es el ftalato ácido de potasio ($204,22\ud{g/mol}$). Para ácidos, el carbonato de sodio seco.`]},
{t:'Valorar por retroceso',p:[
r`Si la muestra reacciona despacio o no se disuelve, se pone un exceso conocido de reactivo y se valora lo que **sobra**. Una cáscara de huevo de $0,500\ud{g}$ se trata con $50,0\ud{mL}$ de HCl $0,250\ud{M}$ ($12,5\ud{mmol}$). El sobrante gasta $29,8\ud{mL}$ de NaOH $0,100\ud{M}$ ($2,98\ud{mmol}$). Han reaccionado $9,52\ud{mmol}$ de HCl, que son $4,76$ de CaCO_{3}, o $0,476\ud{g}$: un $95\ud{\%}$.`]}],
carrera:[
{t:'Mezclas y dos indicadores',p:[
r`El carbonato acepta los protones en dos pasos: a HCO_{3}^{−}, cerca de pH $8,3$ (vira la fenolftaleína), y a CO_{2}, cerca de $4,4$ (vira el naranja de metilo). Con dos indicadores se analiza una mezcla. Si $V_1$ es el volumen de ácido hasta el primer viraje y $V_2$ el que hay que añadir desde ahí hasta el segundo:`,
{tabla:{cab:['Relación','Qué hay'],filas:[[r`$V_1=V_2$`,'Solo carbonato'],[r`$V_1>V_2$`,'Hidróxido y carbonato'],[r`$V_1<V_2$`,'Carbonato y bicarbonato'],[r`$V_1=0$`,'Solo bicarbonato'],[r`$V_2=0$`,'Solo hidróxido']]}},
r`Hidróxido y bicarbonato no pueden estar juntos: reaccionan entre sí. Es el método con el que se mide la **alcalinidad** de las aguas.`]},
{t:'El método Kjeldahl',p:[
r`Data de 1883 y sigue siendo el de referencia para la proteína de los alimentos. La muestra se digiere en sulfúrico caliente y su nitrógeno pasa a NH_{4}^{+}. Se añade base, se destila el NH_{3} sobre un ácido y se valora. La proteína se estima multiplicando el nitrógeno por $6,25$, porque las proteínas tienen cerca de un $16\ud{\%}$.`,
r`El punto débil es que mide nitrógeno, no proteína. En 2008, en China, se añadió melamina ($66,6\ud{\%}$ de N) a leche aguada para engañar al análisis. Enfermaron unos $300\,000$ niños. Una medida exacta de la magnitud equivocada no sirve.`]},
{t:'Hasta dónde se puede afinar',p:[
r`La incertidumbre combina las de la pesada, el matraz, la pipeta, la bureta y la decisión del color. En una valoración bien hecha es de una o dos milésimas en términos relativos. Gastar entre $20$ y $40\ud{mL}$ de una bureta de $50$ reduce el peso del error de lectura. Con $2\ud{mL}$, un error de $0,03$ ya es un $1,5\ud{\%}$.`,
r`La valoración coulombimétrica prescinde de disoluciones patrón. Genera el reactivo con una corriente eléctrica y cuenta la carga ([[Q08.06]]). Llega a unas pocas partes por cien mil, y con ella se certifican los propios patrones.`]}]},
formulas:[
{n:'Punto de equivalencia',f:r`a\,c_A\,V_A=b\,c_B\,V_B`,d:r`$a$: protones que da el ácido. $b$: los que acepta la base.`},
{n:'Valoración por retroceso',f:r`n_{\text{muestra}}=\frac{n_{\text{añadido}}-n_{\text{sobrante}}}{\nu}`,d:r`$\nu$: moles de reactivo por mol de muestra.`},
{n:'Proteína por Kjeldahl',f:r`\%\,\text{proteína}=6,25\cdot\%\,\mathrm{N}`,d:'Factor medio. En la leche se usa 6,38 y en el trigo, 5,70.'}],
ejemplo:{t:'Valorar la sosa y después un ácido',p:[
r`Se pesan $0,5106\ud{g}$ de ftalato ácido de potasio ($204,22\ud{g/mol}$), que gastan $24,65\ud{mL}$ de NaOH. Con esa sosa se valoran $25,00\ud{mL}$ de H_{2}SO_{4}, que gastan $31,20\ud{mL}$. Halla las dos concentraciones.`,
{pasos:[
['Moles de patrón',r`$\frac{0,5106}{204,22}=2,500\cdot10^{-3}$.`],
['NaOH',r`$\frac{2,500}{24,65}=0,1014\ud{M}$.`],
['Moles de base en la segunda',r`$31,20\cdot0,1014=3,164\ud{mmol}$.`],
['Sulfúrico',r`$\frac{3,164}{2\cdot25,00}=0,0633\ud{M}$.`]]}],
fin:[r`El ftalato cede un solo protón y el sulfúrico, dos. Olvidar ese $2$ duplicaría el resultado.`],
comprueba:[['0.5106[g]/204.22[g/mol]/24.65[mL]',.1014,'M'],['31.20[mL]*0.1014[M]/2/25.00[mL]',.0633,'M']]},
ejercicios:[
{nivel:'base',p:r`Se gastan $18,0\ud{mL}$ de NaOH $0,100\ud{M}$ al valorar $20,0\ud{mL}$ de HCl. ¿Qué concentración tiene el ácido?`,calc:'18.0[mL]*0.100[M]/20.0[mL]',r:.09,u:'M',pista:'Uno a uno.',sol:r`$\frac{18,0\cdot0,100}{20,0}=0,0900\ud{M}$, es decir, $0,09$.`},
{nivel:'base',p:r`¿Cuántos milimoles de HCl neutraliza una pastilla con $500\ud{mg}$ de CaCO_{3} ($100,1\ud{g/mol}$)?`,calc:'2*500[mg]/100.1[g/mol]/1e-3[mol]',r:9.99,u:'',pista:'Cada carbonato acepta dos protones.',sol:r`$2\cdot\frac{500}{100,1}=9,99\ud{mmol}$.`},
{nivel:'intermedio',p:r`Un zumo de limón gasta $22,4\ud{mL}$ de NaOH $0,500\ud{M}$ por cada $10,0\ud{mL}$. El ácido cítrico ($192,1\ud{g/mol}$) da tres protones. ¿Cuántos g/L contiene?`,calc:'22.4[mL]*0.500[M]/3/10.0[mL]*192.1[g/mol]',r:71.7,u:'g/L',pista:'Divide los moles de base entre tres.',sol:r`$\frac{11,2}{3}=3,73\ud{mmol}$ en $10,0\ud{mL}$: $0,373\ud{M}$, o $71,7\ud{g/L}$.`},
{nivel:'intermedio',p:r`Una muestra se trata con $40,0\ud{mL}$ de HCl $0,200\ud{M}$. Sobran $12,5\ud{mL}$ de NaOH $0,160\ud{M}$. ¿Cuántos miligramos de Mg(OH)_{2} ($58,32$) había?`,calc:'(40.0[mL]*0.200[M]-12.5[mL]*0.160[M])/2*58.32[g/mol]',r:175,u:'mg',pista:'Resta los milimoles y divide entre dos.',sol:r`$8,00-2,00=6,00\ud{mmol}$ de HCl, $3,00$ de hidróxido: $175\ud{mg}$.`},
{nivel:'carrera',p:r`Al valorar $25,0\ud{mL}$ de una mezcla de NaOH y Na_{2}CO_{3} con HCl $0,100\ud{M}$, se gastan $V_1=20,0$ y $V_2=6,0\ud{mL}$. ¿Qué concentración de NaOH hay?`,calc:'(20.0[mL]-6.0[mL])*0.100[M]/25.0[mL]',r:.056,u:'M',pista:r`$V_2$ mide el carbonato. El hidróxido gasta $V_1-V_2$.`,sol:r`$\frac{14,0\cdot0,100}{25,0}=0,056\ud{M}$. El carbonato, $0,024$.`},
{nivel:'carrera',p:r`Por Kjeldahl, $1,000\ud{g}$ de garbanzos da un NH_{3} que gasta $22,8\ud{mL}$ de ácido con $0,100\ud{M}$ de H^{+}. ¿Qué porcentaje de proteína tienen? (N: $14,01$.)`,calc:'100*6.25*22.8[mL]*0.100[M]*14.01[g/mol]/1.000[g]',r:20,u:'',pista:'Un protón por nitrógeno. Después, el factor 6,25.',sol:r`$2,28\ud{mmol}$ de N son $31,9\ud{mg}$, un $3,19\ud{\%}$. Por $6,25$ da $20,0\ud{\%}$ de proteína.`}],
errores:[
['Suponer siempre uno a uno','El sulfúrico da dos protones; el cítrico, tres.'],
['Creer que añadir agua al matraz cambia el resultado','Los moles de ácido son los mismos.'],
['Pasarse de rosa','La fenolftaleína debe quedar en un rosa muy pálido.']],
test:[
['base','En el punto de equivalencia…',['se ha añadido justo la base que pide la ecuación','hay el mismo volumen de ácido que de base','la disolución hierve'],0,'Los volúmenes no tienen por qué ser iguales.'],
['base','¿Para qué sirve el indicador?',['Para acelerar la reacción','Para neutralizar parte del ácido de la muestra','Para ver cuándo se ha gastado el ácido'],2,'Cambia de color con el pH.'],
['base','¿Qué se forma al reaccionar H^{+} con OH^{−}?',['Hidrógeno','Agua','Oxígeno'],1,'Y se desprende calor.'],
['intermedio','¿Por qué no sirve la NaOH como patrón primario?',['Porque es demasiado cara','Porque absorbe agua y CO_{2} del aire','Porque no se disuelve bien en agua fría'],1,'No se sabe cuánta se ha pesado.'],
['intermedio','¿Cuándo se valora por retroceso?',['Cuando la muestra reacciona despacio o no se disuelve','Cuando no se tiene bureta','Cuando el ácido es fuerte'],0,'Se mide el exceso de reactivo.'],
['intermedio','20 mL de H_{2}SO_{4} 0,1 M piden, de NaOH 0,1 M…',['10 mL','20 mL','40 mL'],2,'Dos protones por ácido.'],
['carrera',r`Con dos indicadores, $V_1=V_2$ indica…`,['solo carbonato','solo hidróxido','una mezcla de hidróxido y bicarbonato'],0,'Los dos pasos gastan lo mismo.'],
['carrera','¿Qué mide en realidad el método Kjeldahl?',['La proteína','La grasa','El nitrógeno'],2,'De ahí el fraude con la melamina.'],
['carrera','Para que el error de lectura pese poco conviene…',['gastar menos de 2 mL','gastar de 20 a 40 mL de una bureta de 50','usar un matraz más grande y añadir más agua'],1,'0,03 mL sobre 30 es un 0,1 %.']],
resumen:['La neutralización de ácido y base fuertes es siempre la unión de H⁺ con OH⁻.','En la equivalencia, protones cedidos y aceptados son iguales.','La concentración del valorante se fija con un patrón primario.','Si la reacción directa no va bien, se valora el exceso.'],
fuentes:[['OpenStax · Química 2ed, 4.5 Análisis químico cuantitativo',OS+'4-5-analisis-quimico-cuantitativo'],['Wikipedia · Valoración ácido-base',wiki('Valoración ácido-base')],['Wikipedia · Análisis volumétrico',wiki('Análisis volumétrico')]]
})

ampliar('Q05.09',{
minutos:50,
pregunta:'¿Cómo se averigua cuánto hay de cada cosa en una mezcla sin separarla?',
clave:r`Haciendo que reaccione y contando. Cada dato medido (una masa, un volumen de gas) da una **ecuación**. Con tantas ecuaciones como componentes, el sistema tiene solución. Y cuando una reacción alimenta a la siguiente, no hace falta calcular lo de en medio: se sigue un átomo desde el principio hasta el final.`,
objetivos:['Encadenar reacciones sin pasos innecesarios.','Seguir un elemento a lo largo de un proceso.','Resolver mezclas con sistemas de ecuaciones.','Interpretar una termogravimetría.'],
requiere:['Q05.04','Q05.06'],
abre:['Q11.03','Q13.05','Q13.08'],
matematicas:[
{t:'Dos ecuaciones con dos incógnitas',p:[
r`De $x+y=10$ se despeja $y=10-x$ y se sustituye en la otra. Con $2x+5y=32$: $2x+50-5x=32$, y $x=6$. Conviene que las incógnitas sean los **moles** o las **masas**, y no mezclarlas.`]},
{t:'Una media dice la proporción',p:[
r`Si una mezcla de dos cosas tiene una propiedad media $\bar p$, la fracción de la primera es $\frac{\bar p-p_2}{p_1-p_2}$. Con $p_1=2$, $p_2=5$ y $\bar p=3,2$ sale $\frac{-1,8}{-3}=0,6$.`]}],
niveles:{
base:[
{t:'Reacciones en cadena',p:[
r`El ácido sulfúrico se fabrica en tres etapas: S da SO_{2}, después SO_{3} y por último H_{2}SO_{4}. Se podrían encadenar tres cálculos. Es más corto fijarse en el azufre: cada átomo de S acaba en una molécula de H_{2}SO_{4}. Entonces $1\ud{mol}$ de S da $1\ud{mol}$ de ácido.`,
{f:r`1000\ud{kg\,S}\cdot\frac{98,08}{32,06}=3059\ud{kg\,H_2SO_4}`},
r`Si hay rendimientos por etapa, se multiplican ([[Q05.06]]). Este atajo, la **conservación de un elemento**, funciona siempre que todo ese elemento acabe en el producto que se pide.`]},
{t:'Una mezcla en la que solo reacciona uno',p:[
r`Se añade HCl a $5,00\ud{g}$ de una mezcla de Zn y Cu. El cobre no reacciona. Se recogen $0,0500\ud{mol}$ de H_{2}, que vienen de $0,0500\ud{mol}$ de Zn, es decir, $3,27\ud{g}$. El resto, $1,73\ud{g}$, es cobre: un $34,6\ud{\%}$.`,
r`Es el caso más sencillo. La reacción hace de pinza selectiva: ve uno de los componentes e ignora al otro. Antes de calcular hay que preguntarse siempre quién reacciona y quién no.`]}],
intermedio:[
{t:'Una mezcla en la que reaccionan los dos',p:[
r`Ahora $1,000\ud{g}$ de una mezcla de Mg y Al da $0,0500\ud{mol}$ de H_{2}. Se llama $x$ a la masa de Mg:`,
{f:r`\frac{x}{24,31}\cdot1+\frac{1,000-x}{26,98}\cdot\frac32=0,0500`},
r`El magnesio da un H_{2} por átomo y el aluminio, uno y medio. Se despeja $x=0,387\ud{g}$: un $38,7\ud{\%}$ de magnesio.`,
r`Vale la pena comprobar los extremos antes de resolver. Todo Mg daría $0,0411\ud{mol}$, y todo Al, $0,0556$. Lo medido está entre los dos, así que hay solución. Si no lo estuviera, el dato sería erróneo o habría otra cosa en la mezcla.`]},
{t:'Una curva que baja por escalones',p:[
r`En una **termogravimetría** se calienta la muestra y se registra su masa. El oxalato de calcio con una molécula de agua, CaC_{2}O_{4}·H_{2}O ($146,1\ud{g/mol}$), pierde tres gases seguidos:`,
{figura:grafica({x:[50,900],y:[30,105],ejeX:'temperatura (°C)',ejeY:'masa (%)',titulo:'Termogravimetría del oxalato de calcio monohidrato',series:[{f:T=>100-12.33/(1+Math.exp(-(T-170)/9))-19.17/(1+Math.exp(-(T-490)/9))-30.12/(1+Math.exp(-(T-745)/14))}],marcas:[{x:330,y:87.7,texto:'CaC_{2}O_{4}'},{x:600,y:68.5,texto:'CaCO_{3}'},{x:860,y:38.4,texto:'CaO'}]}),pie:'Curva idealizada con las pérdidas teóricas: 12,3 % de H_{2}O, 19,2 % de CO y 30,1 % de CO_{2}.'},
r`Cada escalón, multiplicado por la masa molar, dice qué se ha ido: $0,192\cdot146,1=28,0$, CO. Se usa para medir el agua de un fármaco o la cal de un cemento.`]}],
carrera:[
{t:'Balance de elementos',p:[
r`Cuando hay muchas sustancias y no se conocen todas las reacciones, se balancean los elementos. Se quema un gas desconocido con aire y se analiza el humo seco: $11,0\ud{\%}$ de CO_{2}, $2,0$ de O_{2} y $87,0$ de N_{2}. El nitrógeno no reacciona y sirve de testigo: por cada $87,0$ entraron $87,0\cdot\frac{21}{79}=23,1$ de O_{2}. En el humo solo se ven $13,0$. Los $10,1$ que faltan están en el agua, que son $20,2$ de H_{2}O y $40,4$ átomos de H. La relación H/C es $\frac{40,4}{11,0}=3,7$: casi metano puro.`,
r`Es el mismo razonamiento con el que un técnico ajusta una caldera a partir del análisis de la chimenea. Una sustancia que entra y sale sin cambiar se llama **inerte de referencia** ([[Q13.05]]).`]},
{t:'Análisis indirecto y sus riesgos',p:[
r`Al resolver sistemas con dos masas molares parecidas, los errores se disparan. En la mezcla de NaCl y KCl valorada como AgCl, un error del $0,1\ud{\%}$ en la pesada del precipitado cambia el resultado en $0,4$ puntos. El motivo está en el denominador: se divide entre la diferencia $\frac{1}{58,4}-\frac{1}{74,6}$, que es pequeña. Con masas molares aún más próximas el método no sirve, aunque las ecuaciones tengan solución.`,
r`En álgebra lineal se dice que la matriz está **mal condicionada**. Aparece también al medir dos colorantes con espectros muy parecidos ([[Q11.04]]). Lo que se hace es elegir otra propiedad que los distinga mejor o medir más datos que incógnitas y ajustar por mínimos cuadrados ([[F01.07]]).`]},
{t:'Isótopos para seguir átomos',p:[
r`En la hidrólisis de un éster, ¿qué enlace se rompe? Se usó agua con ^{18}O y se vio que el oxígeno marcado acababa en el ácido y no en el alcohol. La estequiometría normal no puede distinguirlo: los productos son los mismos. Marcar un átomo convierte una pregunta sobre el **mecanismo** en una de contar ([[Q10.10]]). Con ^{14}C, Calvin siguió el camino del carbono en la fotosíntesis.`]}]},
formulas:[
{n:'Conservación de un elemento',f:r`\sum_i a_{X,i}\,n_i=\text{constante}`,d:'Total de átomos de X, antes y después.'},
{n:'Mezcla de dos sustancias',f:r`\frac{x}{M_1}\nu_1+\frac{m-x}{M_2}\nu_2=n_{\text{medido}}`,d:r`$x$ es la masa de la primera y $m$, la total.`},
{n:'Escalón de termogravimetría',f:r`\Delta M=\frac{\Delta m\,\%}{100}\,M_0`,d:'Masa molar del gas perdido por mol de muestra inicial.'}],
ejemplo:{t:'Análisis de una mezcla de carbonatos',p:[
r`Al calentar $2,000\ud{g}$ de una mezcla de CaCO_{3} ($100,09$) y MgCO_{3} ($84,31$) hasta masa constante quedan $1,060\ud{g}$ de óxidos. ¿Qué porcentaje de CaCO_{3} contiene?`,
{pasos:[
['Moles de CO_{2} perdidos',r`$\frac{2,000-1,060}{44,01}=0,02136$.`],
['Ecuación',r`$\frac{x}{100,09}+\frac{2,000-x}{84,31}=0,02136$.`],
['Operar',r`$0,009991x+0,023722-0,011861x=0,02136$.`],
['Despejar',r`$x=\frac{0,002362}{0,001870}=1,263\ud{g}$, un $63\ud{\%}$.`]]}],
fin:[r`Extremos: todo CaCO_{3} perdería $0,879\ud{g}$ y todo MgCO_{3}, $1,044$. Los $0,940$ medidos están en medio. Es una dolomía con caliza.`],
comprueba:[['(2.000/84.31-(2.000-1.060)/44.01)/(1/84.31-1/100.09)',1.263,''],['2.000[g]/100.09[g/mol]*44.01[g/mol]',.879,'g']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos kilos de hierro ($55,85$) se pueden sacar de $1000\ud{kg}$ de Fe_{3}O_{4} ($231,5$)?`,calc:'1000[kg]*3*55.85/231.5',r:723.8,u:'kg',pista:'Sigue al hierro: tres átomos por fórmula.',sol:r`$1000\cdot\frac{167,55}{231,5}=723,8\ud{kg}$.`},
{nivel:'base',p:r`Una aleación de Al y Cu de $2,00\ud{g}$ da con HCl $0,0900\ud{mol}$ de H_{2} (solo reacciona el Al, $1,5$ H_{2} por átomo). ¿Qué porcentaje de aluminio tiene?`,calc:'100*0.0900[mol]/1.5*26.98[g/mol]/2.00[g]',r:80.9,u:'',pista:'Pasa del hidrógeno al aluminio.',sol:r`$0,0600\cdot26,98=1,619\ud{g}$, y $\frac{1,619}{2,00}=80,9\ud{\%}$.`},
{nivel:'intermedio',p:r`Al quemar $1,00\ud{L}$ de una mezcla de CH_{4} y C_{3}H_{8} se obtienen $1,60\ud{L}$ de CO_{2} en las mismas condiciones. ¿Qué porcentaje en volumen de propano hay?`,calc:'100*(1.60-1)/(3-1)',r:30,u:'',pista:r`$x+3y=1,60$ y $x+y=1$.`,sol:r`$2y=0,60$, y $y=0,30$: $30\ud{\%}$.`},
{nivel:'intermedio',p:r`Una muestra de NaHCO_{3} ($84,01$) con impurezas inertes pierde al calentarla un $32,0\ud{\%}$ de su masa. Pura perdería el $36,9$. ¿Qué pureza tiene, en %?`,calc:'100*32.0/36.9',r:86.7,u:'',pista:'Proporción directa.',sol:r`$\frac{32,0}{36,9}=86,7\ud{\%}$.`},
{nivel:'carrera',p:r`Un gas se quema con aire. El humo seco tiene $10,0\ud{\%}$ de CO_{2}, $3,0$ de O_{2} y $87,0$ de N_{2}. ¿Qué relación H/C tiene? Toma aire con $21$ de O_{2} y $79$ de N_{2}.`,calc:'4*(87.0*21/79-10.0-3.0)/10.0',r:4.05,u:'',pista:'El oxígeno que falta está en el agua. Cada O_{2} son cuatro H.',sol:r`$23,13-13,0=10,13$ de O_{2}: $40,5$ H por cada $10,0$ C, $4,05$. Metano.`},
{nivel:'carrera',p:r`Un oxalato hidratado, MC_{2}O_{4}·2H_{2}O, pierde un $20,02\ud{\%}$ de su masa en el primer escalón, que corresponde a las dos aguas. ¿Qué masa atómica tiene M, en g/mol? (C_{2}O_{4}: $88,02$.)`,calc:'2*18.02[g/mol]/0.2002-88.02[g/mol]-2*18.02[g/mol]',r:55.96,u:'g/mol',pista:'Calcula la masa molar total.',sol:r`$\frac{36,04}{0,2002}=180,0$, y $180,02-88,02-36,04=55,96\ud{g/mol}$: hierro ($55,85$).`}],
errores:[
['Calcular todos los productos intermedios','Casi siempre basta con seguir el elemento común.'],
['Llamar x a una masa en una ecuación y a unos moles en la otra','Hay que decidirlo al principio y mantenerlo.'],
['Dar por bueno un porcentaje negativo o mayor que 100','Es señal de que el dato no está entre los dos extremos posibles.']],
test:[
['base','¿Cuántos moles de H_{2}SO_{4} salen como máximo de 2 mol de S?',['1','2','4'],1,'Un azufre por molécula.'],
['base','Si solo reacciona uno de los componentes de la mezcla, el gas recogido mide…',['la cantidad de ese componente','la masa total de la mezcla','la cantidad del que no reacciona'],0,'El otro se halla por diferencia.'],
['base','Para averiguar dos cantidades desconocidas hacen falta…',['un solo dato','tres reacciones distintas','dos datos independientes'],2,'Dos ecuaciones.'],
['intermedio','Cada escalón de una termogravimetría indica…',['un cambio de color','la pérdida de un gas','la fusión de la muestra'],1,'La fusión no cambia la masa.'],
['intermedio','¿Para qué se calculan los casos extremos de una mezcla?',['Para saber si el dato es posible','Para ajustar la ecuación','Para obtener el rendimiento de cada etapa'],0,'Lo medido debe estar entre ellos.'],
['intermedio','En la mezcla de Mg y Al, por gramo da más H_{2}…',['el magnesio','los dos lo mismo','el aluminio'],2,'0,0556 frente a 0,0411 mol.'],
['carrera','En el análisis de un humo, el nitrógeno sirve…',['de combustible','de testigo del aire que entró','para calcular la temperatura de la llama'],1,'No reacciona y se conserva.'],
['carrera','Un análisis indirecto falla cuando…',['las dos masas molares son casi iguales','hay más de un gramo de muestra','las dos sustancias son muy distintas'],0,'Se divide entre una diferencia muy pequeña.'],
['carrera','¿Qué aporta marcar un átomo con ^{18}O?',['Que la reacción vaya más rápido','Un rendimiento mayor de producto puro','Saber qué enlace se rompe'],2,'Permite seguir su camino.']],
resumen:['En reacciones encadenadas se sigue el elemento que se conserva.','Cada medida da una ecuación; hacen falta tantas como incógnitas.','Los casos extremos dicen si un resultado es posible.','Los escalones de masa identifican lo que se pierde al calentar.'],
fuentes:[['OpenStax · Química 2ed, 4.5 Análisis químico cuantitativo',OS+'4-5-analisis-quimico-cuantitativo'],['OpenStax · Química 2ed, 4.3 Estequiometría de la reacción',OS+'4-3-estequiometria-de-la-reaccion'],['Wikipedia · Análisis termogravimétrico',wiki('Análisis termogravimétrico')]]
})

ampliar('Q05.10',{
minutos:45,
pregunta:'¿Puede una reacción con un rendimiento del 100 % ser un desperdicio?',
clave:r`Sí. El rendimiento solo mira el producto que se quería. No cuenta los subproductos, el disolvente ni las sales que acaban en la basura. La **economía atómica** mide qué parte de los átomos que entran sale en el producto. La química verde añade la energía, la toxicidad y el origen de las materias primas.`,
objetivos:['Calcular la economía atómica y el factor E.','Conocer los doce principios de la química verde.','Comparar dos rutas para el mismo producto.','Distinguir métricas de masa y de impacto.'],
requiere:['Q05.06'],
abre:['Q13.11'],
matematicas:[
{t:'Dos fracciones relacionadas',p:[
r`Si por cada kilo de producto hay $E$ kilos de residuo, la fracción útil es $\frac{1}{1+E}$. Con $E=4$, un $20\ud{\%}$. Con $E=0$, el $100$.`]}],
niveles:{
base:[
{t:'Contar átomos aprovechados',p:[
{f:r`EA=\frac{M_{\text{producto}}}{\sum M_{\text{reactivos}}}\cdot100`},
r`Con las masas multiplicadas por sus coeficientes. Compara dos formas de obtener óxido de etileno, C_{2}H_{4}O:`,
{tabla:{cab:['Ruta','Reacción','Economía atómica'],filas:[['Antigua, con cloro','C_{2}H_{4} + Cl_{2} + Ca(OH)_{2} → C_{2}H_{4}O + CaCl_{2} + H_{2}O','25 %'],['Actual, con plata como catalizador','C_{2}H_{4} + ½ O_{2} → C_{2}H_{4}O','100 %']]}},
r`En la primera, aun con rendimiento perfecto, por cada $44\ud{kg}$ de producto salen $111$ de CaCl_{2} y $18$ de agua. En la segunda, todo lo que entra se aprovecha.`,
r`Por tipo de reacción: las **adiciones** y las transposiciones tienen un $100\ud{\%}$. Las sustituciones y las eliminaciones siempre dejan algo fuera.`]},
{t:'Los doce principios',p:[
r`Los propusieron Paul Anastas y John Warner en 1998. Se pueden resumir así:`,
{lista:['Mejor evitar el residuo que tratarlo.','Aprovechar los átomos.','Usar y producir sustancias poco tóxicas, y diseñar productos seguros.','Prescindir de disolventes o elegirlos inocuos.','Gastar poca energía: trabajar cerca de la temperatura y presión ambiente.','Partir de materias primas renovables.','Evitar pasos de más y usar catalizadores en vez de reactivos en exceso.','Que el producto se degrade después de usarlo.','Vigilar el proceso en tiempo real y prevenir accidentes.']},
r`El catalizador aparece en casi todos: se gasta una vez y trabaja miles ([[Q06.07]]).`]}],
intermedio:[
{t:'El factor E',p:[
r`Roger Sheldon propuso medir lo que de verdad sale por la puerta de atrás:`,
{f:r`E=\frac{\text{masa de residuos}}{\text{masa de producto}}`},
{tabla:{cab:['Industria','Producción (t/año)','Factor E típico'],filas:[['Refino de petróleo','10⁶ a 10⁸','menos de 0,1'],['Química básica','10⁴ a 10⁶','1 a 5'],['Química fina','10² a 10⁴','5 a 50'],['Farmacéutica','10 a 10³','25 a 100']]}},
r`Sorprende: la farmacia genera cien kilos de residuo por kilo de medicamento. Son moléculas complicadas, con muchos pasos y mucha purificación. De toda esa masa, más de la mitad es **disolvente**. Reciclarlo o cambiarlo es lo que más mejora el número.`]},
{t:'Comparar rutas: el ibuprofeno',p:[
r`La síntesis original, de los años sesenta, tenía seis pasos y una economía atómica del $40\ud{\%}$. La que se puso en marcha en 1992 tiene tres pasos, todos catalíticos, y un $77\ud{\%}$. Si se recupera el ácido acético que sale de subproducto, llega al $99$. Con miles de toneladas al año, la diferencia son miles de toneladas de residuos.`,
r`Menos pasos suponen también menos energía, menos aislamientos y menos disolvente. La química verde suele salir más **barata**, y eso explica buena parte de su éxito.`]}],
carrera:[
{t:'Métricas que no engañan (tanto)',p:[
r`La **eficiencia de masa de la reacción** junta tres cosas: economía atómica, rendimiento $R$ y exceso de reactivos, con $SF$ la masa total de reactivos usada entre la estequiométrica:`,
{f:r`RME=EA\cdot R\cdot\frac{1}{SF}`},
r`Falta el disolvente. La **intensidad de masa del proceso**, $PMI=\frac{\text{masa total que entra}}{\text{masa de producto}}$, lo incluye todo, también el agua. Se cumple $PMI=E+1$ si las dos cuentan lo mismo. Al leer un factor E conviene preguntar si incluye el agua, porque hay autores que la dejan fuera.`,
r`Ninguna de estas cifras dice si el residuo es sal común o cianuro. Sheldon sugirió multiplicar por un coeficiente de peligrosidad $Q$, pero no hay acuerdo sobre sus valores. El **análisis de ciclo de vida** (normas ISO 14040 y 14044) va más allá: suma los impactos desde la mina hasta el vertedero, en toneladas de CO_{2}, acidificación, agua y toxicidad.`]},
{t:'Biocatálisis y otros caminos',p:[
{tabla:{cab:['Estrategia','Ejemplo','Qué ahorra'],filas:[['Enzimas modificadas','Sitagliptina, contra la diabetes','Rodio a presión alta y un 19 % de residuos'],['CO_{2} supercrítico','Descafeinar, limpieza en seco','Disolventes clorados'],['Sin disolvente','Molienda de sólidos con bolas','Casi todo el disolvente'],['Flujo continuo','Reactivos explosivos en tubos finos','Riesgo: nunca hay mucha cantidad'],['Catálisis por metales','Metátesis de olefinas, Nobel de 2005','Pasos y subproductos']]}}]},
{t:'Los límites y las trampas',p:[
r`Una etiqueta «verde» no garantiza nada. Un disolvente vegetal puede exigir más tierra y fertilizante de lo que ahorra. Un plástico biodegradable que solo se degrada a $60$ °C en una planta de compostaje no desaparece en el mar. Y si un producto más limpio se vuelve más barato y se consume el doble, el total empeora: es el **efecto rebote**, que Jevons describió con el carbón en 1865.`,
r`También hay sustituciones desafortunadas. Al retirar el bisfenol A de algunos plásticos se usó bisfenol S, muy parecido, que mostró una actividad hormonal del mismo orden en ensayos posteriores. Cambiar una molécula por su prima sin estudiarla traslada el problema. Por eso se intenta prever la toxicidad en la fase de diseño ([[Q13.11]]).`]}]},
formulas:[
{n:'Economía atómica',f:r`EA=\frac{\nu_PM_P}{\sum\nu_iM_i}\cdot100`,d:'Solo depende de la ecuación, no del experimento.'},
{n:'Factor E',f:r`E=\frac{m_{\text{residuos}}}{m_{\text{producto}}}`,d:'Lo ideal es cero.'},
{n:'Eficiencia de masa',f:r`RME=\frac{EA\cdot R}{SF}=\frac{m_{\text{producto}}}{m_{\text{reactivos}}}`,d:'En tanto por uno. No incluye el disolvente.'},
{n:'Intensidad de masa',f:r`PMI=\frac{m_{\text{total que entra}}}{m_{\text{producto}}}=E+1`,d:'Cuenta disolventes, agua y reactivos.'}],
ejemplo:{t:'Fabricar éster con y sin despilfarro',p:[
r`Acetato de etilo ($88,1$) a partir de ácido acético ($60,05$) y etanol ($46,07$), con agua ($18,02$) como subproducto. Se usan $60,0\ud{g}$ de ácido, $92,1$ de etanol y $300\ud{g}$ de disolvente, y salen $70,0\ud{g}$ de éster. Calcula la economía atómica, el rendimiento y el factor E sin reciclar nada.`,
{pasos:[
['Economía atómica',r`$\frac{88,1}{60,05+46,07}=83,0\ud{\%}$.`],
['Rendimiento',r`Limita el ácido, $0,999\ud{mol}$, que daría $88,0\ud{g}$: $\frac{70,0}{88,0}=79,5\ud{\%}$.`],
['Entrada total',r`$60,0+92,1+300=452,1\ud{g}$.`],
['Factor E',r`$\frac{452,1-70,0}{70,0}=5,46$.`]]}],
fin:[r`Con dos buenas cifras, aún salen cinco kilos y medio de residuo por kilo. Si se recicla el $90\ud{\%}$ del disolvente, $E$ baja a $\frac{112,1}{70,0}=1,60$. Ahí está la mejora, no en exprimir el rendimiento.`],
comprueba:[['100*88.1/(60.05+46.07)',83,''],['(452.1-70)/70',5.46,''],['(452.1-270-70)/70',1.6,'']]},
ejercicios:[
{nivel:'base',p:r`Calcula la economía atómica (%) de obtener hierro ($55,85$) según Fe_{2}O_{3} ($159,7$) + $3$ CO ($28,01$) dando $2$ Fe + $3$ CO_{2}.`,calc:'100*2*55.85/(159.7+3*28.01)',r:45.8,u:'',pista:'Producto útil entre suma de reactivos, con coeficientes.',sol:r`$\frac{111,7}{159,7+84,03}=45,8\ud{\%}$.`},
{nivel:'base',p:r`Un proceso genera $18\ud{kg}$ de residuos por cada $1,5\ud{kg}$ de producto. ¿Cuál es su factor E?`,calc:'18[kg]/1.5[kg]',r:12,u:'',pista:'Residuo entre producto.',sol:r`$\frac{18}{1,5}=12$.`},
{nivel:'intermedio',p:r`Compara: con economía atómica del $90\ud{\%}$ y rendimiento del $60$, ¿qué porcentaje de la masa de reactivos (en proporción exacta) acaba en el producto?`,calc:'90*0.60',r:54,u:'',pista:r`$RME=EA\cdot R$ con $SF=1$.`,sol:r`$0,90\cdot0,60=0,54$: $54\ud{\%}$. Otra ruta con $70$ y $95$ llegaría al $66,5$.`},
{nivel:'intermedio',p:r`Una fábrica hace $200\ud{t}$ al año de un fármaco con $E=60$. ¿Cuántas toneladas de residuos evita al bajar a $E=25$?`,calc:'200[t]*(60-25)',r:7000,u:'t',pista:'Multiplica por la diferencia.',sol:r`$200\cdot35=7000\ud{t}$ al año.`},
{nivel:'carrera',p:r`Un proceso usa por kilo de producto $3,2\ud{kg}$ de reactivos, $14$ de disolvente y $9$ de agua. ¿Cuánto vale $E$ contando el agua?`,calc:'3.2+14+9-1',r:25.2,u:'',pista:r`$E=PMI-1$.`,sol:r`$PMI=26,2$ y $E=25,2$. Sin el agua sería $16,2$: hay que decir siempre qué se ha contado.`},
{nivel:'carrera',p:r`Con $EA=0,77$, rendimiento $0,90$ y un exceso que hace $SF=1,20$, ¿cuánto vale la eficiencia de masa, en %?`,calc:'100*0.77*0.90/1.20',r:57.8,u:'',pista:r`$\frac{EA\cdot R}{SF}$.`,sol:r`$\frac{0,77\cdot0,90}{1,20}=0,5775$: $57,8\ud{\%}$.`}],
errores:[
['Confundir rendimiento y economía atómica','Una mide el experimento y la otra, la ecuación. Son independientes.'],
['Olvidar el disolvente','Suele ser la mayor parte del residuo.'],
['Dar por limpio lo que viene de una planta','Hay que mirar el ciclo completo: cultivo, transporte, energía y final.']],
test:[
['base','¿Qué tipo de reacción tiene siempre un 100 % de economía atómica?',['Una sustitución','Una eliminación con base','Una adición'],2,'Todos los átomos quedan en el producto.'],
['base','La economía atómica depende de…',['la ecuación ajustada','la temperatura del reactor','la habilidad de quien hace el experimento'],0,'Se calcula sin entrar en el laboratorio.'],
['base','¿Qué factor E es mejor?',['50','0,1','5'],1,'Menos residuo por kilo.'],
['intermedio','¿Qué industria tiene el factor E más alto?',['El refino de petróleo','La de fertilizantes','La farmacéutica'],2,'Muchos pasos y mucho disolvente.'],
['intermedio','¿Por qué conviene un catalizador frente a un reactivo en exceso?',['Porque se recupera y no se consume','Porque siempre es más barato por kilo','Porque aumenta la masa molar del producto'],0,'No aparece entre los residuos.'],
['intermedio','En la síntesis de un fármaco, el residuo es sobre todo…',['producto defectuoso','disolvente','catalizador gastado, que es muy pesado'],1,'Más de la mitad de la masa.'],
['carrera','¿Qué no dice el factor E?',['La peligrosidad del residuo','La masa del residuo','La relación entre residuo y producto'],0,'Un kilo de sal cuenta igual que uno de cianuro.'],
['carrera','El efecto rebote consiste en que…',['el residuo vuelve a la fábrica','la reacción se invierte al enfriar el reactor','al abaratarse, se consume más'],2,'Puede anular la mejora.'],
['carrera',r`Si $PMI=8$, entonces $E$ vale…`,['8','7','9'],1,'Todo lo que entra menos el producto.']],
resumen:['La economía atómica mide los átomos aprovechados según la ecuación.','El factor E mide los residuos reales por kilo de producto.','Menos pasos, catalizadores y menos disolvente reducen más que apurar el rendimiento.','Las métricas de masa no sustituyen al estudio de la toxicidad y del ciclo de vida.'],
fuentes:[['OpenStax · Química 2ed, 4.4 Rendimiento de la reacción',OS+'4-4-rendimiento-de-la-reaccion'],['Wikipedia · Economía atómica',wiki('Economía atómica')],['Wikipedia · Química sostenible',wiki('Química sostenible')],['Sheldon · The E factor 25 years on (Green Chemistry, 2017)','https://pubs.rsc.org/en/content/articlehtml/2017/gc/c6gc02157c'],['EPA · Basics of Green Chemistry','https://www.epa.gov/greenchemistry/basics-green-chemistry']]
})
