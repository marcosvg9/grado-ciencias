// Bloque Q06 · Química física
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q06.01',{
minutos:50,
pregunta:'¿De dónde sale el calor de una llama?',
clave:r`Romper enlaces cuesta energía y formarlos la devuelve. Si los enlaces nuevos son más fuertes que los viejos, sobra energía y sale en forma de calor. La **entalpía** lleva esa cuenta a presión constante. Como solo depende del principio y del final, se puede calcular el calor de una reacción que nadie ha hecho sumando otras que sí se han medido.`,
objetivos:['Interpretar el signo de la entalpía de reacción.','Calcularla con entalpías de formación y con la ley de Hess.','Medirla con un calorímetro.','Corregirla con la temperatura.'],
requiere:['Q05.04','Q03.01','F07.05'],
abre:['Q06.02','Q08.07','Q13.05'],
matematicas:[
{t:'Sumar ecuaciones como si fueran cuentas',p:[
r`Una reacción se puede multiplicar por un número o darle la vuelta. Su $\Delta H$ se multiplica por lo mismo o cambia de signo. Si al sumar dos reacciones una sustancia está a los dos lados, se tacha.`]},
{t:'Productos menos reactivos',p:[
r`$\sum\nu H(\text{prod})-\sum\nu H(\text{react})$: cada valor va multiplicado por su coeficiente. Con reactivos de $-75$ y productos de $-394$ y $2\cdot(-286)$: $-966-(-75)=-891$. El fallo habitual es perder el signo al restar un negativo.`]}],
niveles:{
base:[
{t:'Exotérmica y endotérmica',p:[
r`Al encender el gas de la cocina se calienta la sartén: la reacción **cede** calor. Es **exotérmica** y $\Delta H<0$. Al disolver nitrato de amonio en agua, la bolsa de frío de un botiquín baja a $0$ °C: **absorbe** calor. Es **endotérmica** y $\Delta H>0$. El signo se pone mirando desde la reacción, no desde quien se calienta.`,
{f:r`CH_4+2O_2\to CO_2+2H_2O(l)\qquad\Delta H^\circ=-890\ud{kJ/mol}`},
r`El valor corresponde a la ecuación tal como está escrita: por cada mol de metano. También hay que decir el estado: si el agua sale como vapor son $-802$, porque la diferencia se queda en evaporarla. Por eso existen las calderas de **condensación**.`]},
{t:'Medir con un vaso de corcho blanco',p:[
r`Un vaso aislante con un termómetro ya es un **calorímetro**. Se mezclan $50\ud{mL}$ de HCl y $50$ de NaOH, los dos $1,0\ud{M}$, y la temperatura sube $6,7$ °C:`,
{f:r`q=mc\,\Delta T=100\ud{g}\cdot4,18\ud{J/(g\,K)}\cdot6,7\ud{K}=2800\ud{J}`},
r`Son $0,050\ud{mol}$ de agua formada: $\Delta H=-56\ud{kJ/mol}$. Cualquier ácido fuerte con cualquier base fuerte da lo mismo, porque la reacción es siempre H^{+} con OH^{−}.`]}],
intermedio:[
{t:'La ley de Hess',p:[
r`Germain Hess vio en 1840 que el calor total no depende de los pasos intermedios. Sirve para medir lo que no se puede medir. ¿Cuánto calor da quemar carbono hasta CO? En el laboratorio siempre sale también algo de CO_{2}. Pero sí se miden bien estas dos:`,
{lista:[r`C + O_{2} → CO_{2}, $-393,5\ud{kJ}$.`,r`CO + ½ O_{2} → CO_{2}, $-283,0\ud{kJ}$.`]},
r`Se da la vuelta a la segunda y se suman: C + ½ O_{2} → CO, con $-393,5+283,0=-110,5\ud{kJ/mol}$. Es como calcular la altura de un tejado subiendo a la torre y bajando desde ella.`]},
{t:'Entalpías de formación',p:[
r`En lugar de guardar millones de reacciones se guarda una por sustancia: la que la forma a partir de sus elementos en su forma más estable, a $1\ud{bar}$. Para los propios elementos vale cero por definición.`,
{tabla:{cab:['Sustancia','ΔH_f° (kJ/mol)','Sustancia','ΔH_f° (kJ/mol)'],filas:[['CO_{2}(g)','−393,5','CH_{4}(g)','−74,6'],['H_{2}O(l)','−285,8','C_{3}H_{8}(g)','−103,8'],['H_{2}O(g)','−241,8','C_{2}H_{2}(g)','+227,4'],['CO(g)','−110,5','NH_{3}(g)','−45,9']]}},
{f:r`\Delta H^\circ=\sum\nu\,\Delta H_f^\circ(\text{prod})-\sum\nu\,\Delta H_f^\circ(\text{react})`},
r`El acetileno tiene un valor positivo: está cargado de energía respecto a sus elementos. Por eso su llama es tan caliente y puede explotar solo, sin oxígeno, si se comprime.`]},
{t:'Una estimación con enlaces',p:[
r`Con energías de enlace medias ([[Q03.03]]) se calcula $\Delta H\approx\sum E(\text{rotos})-\sum E(\text{formados})$. Es aproximada y solo vale para gases, pero explica la causa: en las combustiones se rompen enlaces O=O, bastante flojos ($498\ud{kJ/mol}$), y se forman C=O ($799$) y O–H ($463$), muy fuertes. La energía no «está guardada» en el enlace C–H del combustible, como se oye a menudo.`]}],
carrera:[
{t:'ΔH y ΔU',p:[
r`En una **bomba calorimétrica** el volumen no cambia y lo que se mide es $\Delta U$. Como $H=U+pV$ ([[F07.05]]), y para gases ideales $pV=nRT$:`,
{f:r`\Delta H=\Delta U+\Delta n_{gas}\,RT`},
r`$\Delta n_{gas}$ cuenta solo moles de gas. Para el metano con agua líquida, $1-3=-2$, y la corrección es $-5,0\ud{kJ/mol}$: un $0,6\ud{\%}$. Pequeña, pero mucho mayor que el error de una buena bomba, que ronda el $0,02\ud{\%}$.`]},
{t:'La ley de Kirchhoff',p:[
r`Las tablas dan valores a $25$ °C y las reacciones se hacen a cualquier temperatura. Se diseña un camino: enfriar los reactivos hasta $25$, reaccionar y calentar los productos.`,
{f:r`\Delta H(T_2)=\Delta H(T_1)+\int_{T_1}^{T_2}\Delta C_p\,\dd T,\qquad\Delta C_p=\sum\nu C_p(\text{prod})-\sum\nu C_p(\text{react})`},
r`En la síntesis de amoniaco, $\Delta C_p=2\cdot35,1-29,1-3\cdot28,8=-45,3\ud{J/(mol\,K)}$. Entre $25$ y $450$ °C la entalpía pasa de $-92$ a unos $-111\ud{kJ}$ suponiendo $\Delta C_p$ constante. Con las capacidades reales, que cambian con $T$, sale cerca de $-108$. Si hay un cambio de estado por el camino, se suma su entalpía.`]},
{t:'Temperatura de llama',p:[
r`Si todo el calor se queda en los productos, la temperatura sube hasta la **temperatura adiabática de llama**. El metano con el aire justo da $CO_2+2H_2O+7,52N_2$, con una capacidad media de unos $0,415\ud{kJ/K}$ a alta temperatura: $\Delta T\approx\frac{802}{0,415}=1930\ud{K}$. El valor aceptado ronda los $1950$ °C. Con oxígeno puro no hay que calentar nitrógeno y pasa de $2700$, donde ya frena la **disociación** del CO_{2} y del agua. Es la razón por la que se suelda con oxígeno.`,
r`Con aire en exceso la llama se enfría. Las turbinas lo aprovechan para no fundir los álabes y para formar menos óxidos de nitrógeno ([[Q13.09]]).`]}]},
formulas:[
{n:'Calorimetría',f:r`q=mc\,\Delta T`,d:'Calor que gana el agua, igual al que cede la reacción.'},
{n:'Con entalpías de formación',f:r`\Delta H^\circ=\sum\nu\Delta H_f^\circ(\text{prod})-\sum\nu\Delta H_f^\circ(\text{react})`,d:'En kJ por mol de reacción escrita.'},
{n:'Entre bomba y vaso abierto',f:r`\Delta H=\Delta U+\Delta n_{gas}RT`,d:r`$\Delta n_{gas}$: moles de gas finales menos iniciales.`},
{n:'Kirchhoff',f:r`\Delta H(T_2)=\Delta H(T_1)+\Delta C_p(T_2-T_1)`,d:r`Con $\Delta C_p$ constante y sin cambios de estado.`}],
ejemplo:{t:'Una bombona de propano',p:[
r`Calcula la entalpía de combustión del propano con agua líquida y el calor que da una bombona con $11,0\ud{kg}$ ($M=44,10$).`,
{pasos:[
['Ecuación',r`C_{3}H_{8} + 5 O_{2} → 3 CO_{2} + 4 H_{2}O.`],
['Productos',r`$3\cdot(-393,5)+4\cdot(-285,8)=-2323,7$.`],
['Restar reactivos',r`$-2323,7-(-103,8)=-2219,9\ud{kJ/mol}$. El oxígeno cuenta cero.`],
['Bombona',r`$\frac{11000}{44,10}=249,4\ud{mol}$, y $249,4\cdot2,220=554\ud{MJ}$.`]]}],
fin:[r`Son $154\ud{kWh}$. Una ducha de $40\ud{L}$ calentada $25$ grados pide $4,2\ud{MJ}$: la bombona da para unas $130$ con todo el calor aprovechado. En la práctica, menos.`],
comprueba:[['3*(-393.5)+4*(-285.8)+103.8',-2219.9,''],['11.0[kg]/44.10[g/mol]*2219.9[kJ/mol]',554,'MJ']]},
ejercicios:[
{nivel:'base',p:r`Una reacción calienta $200\ud{g}$ de agua $12,0$ °C. ¿Cuánto calor cede? ($c=4,18\ud{J/(g\,K)}$.)`,calc:'200[g]*4.18[J/g/K]*12.0[K]',r:10.03,u:'kJ',pista:r`$q=mc\Delta T$.`,sol:r`$200\cdot4,18\cdot12,0=10\,032\ud{J}=10,03\ud{kJ}$.`},
{nivel:'base',p:r`Quemar $1\ud{mol}$ de metano da $890\ud{kJ}$. ¿Cuánto da $1,00\ud{kg}$? ($16,04\ud{g/mol}$.)`,calc:'1.00[kg]/16.04[g/mol]*890[kJ/mol]',r:55.5,u:'MJ',pista:'Pasa a moles.',sol:r`$62,34\cdot0,890=55,5\ud{MJ}$.`},
{nivel:'intermedio',p:r`Calcula $\Delta H^\circ$, en kJ, de C_{2}H_{2} + $\frac52$ O_{2} → $2$ CO_{2} + H_{2}O(l).`,calc:'2*(-393.5)-285.8-227.4',r:-1300.2,u:'',pista:'Resta la formación del acetileno, que es positiva.',sol:r`$-787,0-285,8-227,4=-1300,2\ud{kJ}$.`},
{nivel:'intermedio',p:r`Con S + O_{2} → SO_{2} ($-296,8\ud{kJ}$) y $2$ SO_{2} + O_{2} → $2$ SO_{3} ($-197,8$), ¿qué entalpía de formación tiene el SO_{3} gas, en kJ/mol?`,calc:'-296.8-197.8/2',r:-395.7,u:'',pista:'Usa la mitad de la segunda.',sol:r`$-296,8-98,9=-395,7\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`En una bomba, quemar ácido benzoico (C_{7}H_{6}O_{2}(s) + $7,5$ O_{2} → $7$ CO_{2} + $3$ H_{2}O(l)) da $\Delta U=-3226,0\ud{kJ/mol}$ a $298\ud{K}$. ¿Cuánto vale $\Delta H$, en kJ/mol? Da el resultado con un decimal.`,calc:'-3226.0-0.5*8.314e-3*298',r:-3227.2,u:'',tol:.0002,pista:r`$\Delta n_{gas}=7-7,5$.`,sol:r`$-3226,0-0,5\cdot2,478=-3227,2\ud{kJ/mol}$. Es la sustancia con la que se calibran las bombas.`},
{nivel:'carrera',p:r`Para H_{2} + ½ O_{2} → H_{2}O(g), $\Delta H=-241,8\ud{kJ/mol}$ a $298\ud{K}$. Con $C_p$ de $28,8$, $29,4$ y $33,6\ud{J/(mol\,K)}$, ¿cuánto vale a $398\ud{K}$, en kJ/mol?`,calc:'-241.8+(33.6-28.8-29.4/2)*100/1000',r:-242.8,u:'',tol:.001,pista:r`$\Delta C_p=33,6-28,8-14,7$.`,sol:r`$\Delta C_p=-9,9$, que en $100\ud{K}$ son $-0,99\ud{kJ}$: $-242,8\ud{kJ/mol}$.`}],
errores:[
['Decir que los enlaces guardan energía que se libera al romperlos','Romper siempre cuesta. Lo que da energía es formar otros más fuertes.'],
['Olvidar el estado del agua','Entre líquido y vapor hay 44 kJ por mol.'],
['Sumar las entalpías sin multiplicar por los coeficientes','Las tablas dan valores por mol de sustancia.']],
test:[
['base','En una reacción exotérmica…',[r`$\Delta H<0$`,r`$\Delta H>0$`,r`$\Delta H=0$`],0,'El sistema pierde energía.'],
['base','Una bolsa de frío instantáneo funciona gracias a…',['una combustión lenta','una disolución exotérmica','una disolución endotérmica'],2,'Toma calor del entorno.'],
['base','¿Por qué da lo mismo neutralizar HCl que HNO_{3} con NaOH?',['Porque tienen la misma masa molar','Porque reaccionan solo H^{+} y OH^{−}','Porque los dos son gases disueltos en agua'],1,'Los demás iones son espectadores.'],
['intermedio','La ley de Hess funciona porque la entalpía…',['es una función de estado','siempre es negativa','no cambia con la temperatura de la reacción'],0,'Solo importan el principio y el final.'],
['intermedio','¿Cuánto vale la entalpía de formación del O_{2} gas?',['498 kJ/mol','Depende de la reacción','Cero'],2,'Es el elemento en su forma estable.'],
['intermedio','Si se invierte una reacción, su ΔH…',['se queda igual','cambia de signo','se divide entre dos'],1,'Lo que cedía al ir lo absorbe al volver.'],
['carrera','¿Qué se mide directamente en una bomba calorimétrica?',[r`$\Delta H$`,r`$\Delta G$`,r`$\Delta U$`],2,'El volumen es constante y no hay trabajo.'],
['carrera',r`Si $\Delta C_p<0$ en una reacción exotérmica, al subir $T$…`,['se vuelve más exotérmica','se vuelve menos exotérmica','no cambia hasta que hay un cambio de estado'],0,r`Se suma un término negativo.`],
['carrera','¿Por qué da más temperatura la llama con oxígeno puro?',['Porque la reacción libera más calor por mol','Porque no hay nitrógeno que calentar','Porque el oxígeno puro arde'],1,'El mismo calor se reparte entre menos gas.']],
resumen:['El calor a presión constante es la variación de entalpía.','Los pasos se suman: ley de Hess.','Con entalpías de formación basta un dato por sustancia.','A otra temperatura se corrige con las capacidades caloríficas.'],
fuentes:[['OpenStax · Química 2ed, 5.3 Entalpía',OS+'5-3-entalpia'],['OpenStax · Química 2ed, 5.2 Calorimetría',OS+'5-2-calorimetria'],['Wikipedia · Ley de Hess',wiki('Ley de Hess')],['Wikipedia · Entalpía de formación',wiki('Entalpía de formación')]]
})

ampliar('Q06.02',{
minutos:50,
pregunta:'¿Por qué se funde el hielo si para eso tiene que absorber calor?',
clave:r`Porque lo que manda no es bajar de energía, sino que aumente la entropía **total**, la del sistema más la del entorno. La energía de **Gibbs** resume las dos cosas en un número: si a $T$ y $p$ constantes una reacción tiene $\Delta G<0$, puede avanzar por sí sola. Que lo haga deprisa es otra cuestión.`,
objetivos:['Predecir el signo de la entropía de una reacción.','Calcular ΔG y la temperatura de cambio.','Distinguir espontáneo de rápido.','Relacionar ΔG con el trabajo útil y con el acoplamiento.'],
requiere:['Q06.01','F07.09'],
abre:['Q06.03','Q07.03','Q08.05','Q12.02'],
matematicas:[
{t:'Una resta que cambia de signo',p:[
r`$\Delta G=\Delta H-T\Delta S$ es una recta en $T$: ordenada $\Delta H$ y pendiente $-\Delta S$. Corta el cero en $T=\frac{\Delta H}{\Delta S}$. Solo hay corte con $T>0$ si los dos tienen el mismo signo.`]},
{t:'Julios y kilojulios',p:[
r`Las tablas dan $\Delta H$ en kJ y $S$ en J/K. Antes de restar se divide $T\Delta S$ entre $1000$. Es el error más repetido de todo el tema.`]}],
niveles:{
base:[
{t:'Dos tendencias que compiten',p:[
r`Las cosas tienden a perder energía: una pelota rueda cuesta abajo. Pero también tienden a repartirse: el olor del café llena la casa y no vuelve a la taza. La **entropía** $S$ mide de cuántas formas se pueden repartir la materia y la energía ([[F07.09]]).`,
{lista:['Un gas tiene mucha más que un líquido, y un líquido más que un sólido.','Aumenta al subir la temperatura.','Aumenta al mezclar y, casi siempre, al disolver un sólido.','En una reacción, lo que decide suele ser el número de moles de **gas**.']},
r`Si de tres moles de gas se pasa a uno, la entropía baja. Si de un sólido sale un gas, sube.`]},
{t:'El balance',p:[
{f:r`\Delta G=\Delta H-T\,\Delta S`},
{tabla:{cab:['ΔH','ΔS','¿Espontánea?','Ejemplo'],filas:[['−','+','Siempre','Quemar propano'],['−','−','Solo en frío','Congelar agua'],['+','+','Solo en caliente','Fundir hielo, cocer caliza'],['+','−','Nunca por sí sola','Fabricar glucosa con CO_{2} y agua']]}},
r`El hielo absorbe $6,01\ud{kJ/mol}$ y gana $22,0\ud{J/(mol\,K)}$. Se iguala: $T=\frac{6010}{22,0}=273\ud{K}$. Por encima gana la entropía y se funde. Por debajo, al revés.`]}],
intermedio:[
{t:'De las tablas a ΔG',p:[
r`La entropía sí tiene un cero natural: un cristal perfecto en el cero absoluto (tercer principio). Por eso las tablas dan $S^\circ$ y no variaciones, y los elementos no valen cero. Para la síntesis del amoniaco, N_{2} + 3 H_{2} → 2 NH_{3}:`,
{f:r`\Delta S^\circ=2\cdot192,8-191,6-3\cdot130,7=-198,1\ud{J/K}`},
{f:r`\Delta G^\circ=-91,8-298\cdot(-0,1981)=-32,8\ud{kJ}`},
r`Es favorable a $25$ °C. Deja de serlo por encima de $\frac{91800}{198,1}=463\ud{K}$, unos $190$ °C. Pero en frío la reacción no avanza de lo lenta que es. Ese conflicto entre termodinámica y cinética se resolvió con presión y con un catalizador ([[Q13.08]]).`]},
{t:'Espontáneo no es rápido',p:[
r`El diamante se convierte en grafito con $\Delta G^\circ=-2,9\ud{kJ/mol}$ a $25$ °C. Nadie ha visto estropearse un anillo por eso. Una mezcla de H_{2} y O_{2} tiene $-237\ud{kJ/mol}$ y puede esperar años sin hacer nada, hasta que salta una chispa. $\Delta G$ dice **si** puede ocurrir. Del **cuándo** se ocupan la velocidad y la energía de activación ([[Q06.05]]).`,
r`Y al revés: un $\Delta G$ positivo no lo arregla ningún catalizador.`]},
{t:'Las cuatro situaciones',p:[
{figura:grafica({x:[0,1000],y:[-150,150],ejeX:'temperatura (K)',ejeY:'ΔG (kJ/mol)',titulo:'ΔG frente a T según los signos',series:[{f:T=>-60-.08*T,nombre:'ΔH<0, ΔS>0'},{f:T=>-60+.12*T,nombre:'ΔH<0, ΔS<0'},{f:T=>80-.16*T,nombre:'ΔH>0, ΔS>0'},{f:T=>60+.08*T,nombre:'ΔH>0, ΔS<0'}],marcas:[{x:500,y:0,texto:'ΔG = 0'}]}),pie:'Rectas inventadas con ΔH y ΔS constantes. Por debajo de cero, la reacción puede avanzar.'},
r`Dos de ellas no cruzan nunca. En las otras dos, la temperatura decide.`]}],
carrera:[
{t:'De dónde sale el criterio',p:[
r`A presión constante, el entorno recibe un calor $-\Delta H$ y su entropía cambia en $-\frac{\Delta H}{T}$. El segundo principio pide que el total aumente:`,
{f:r`\Delta S_{total}=\Delta S-\frac{\Delta H}{T}>0\;\Rightarrow\;\Delta H-T\Delta S<0`},
r`Así que $\Delta G=-T\Delta S_{total}$. No hay dos fuerzas distintas: el término $\Delta H$ es la entropía del entorno disfrazada. A volumen constante hace el mismo papel la energía de **Helmholtz**, $A=U-TS$.`]},
{t:'El trabajo que se puede sacar',p:[
r`$-\Delta G$ es el máximo **trabajo útil**, distinto del de expansión, que puede dar un proceso a $T$ y $p$ constantes. Con H_{2} y O_{2}, $\Delta H=-286$ y $\Delta G=-237\ud{kJ/mol}$. Una pila de combustible ideal convertiría en electricidad $\frac{237}{286}=83\ud{\%}$ y cedería el resto como calor. No la limita el rendimiento de Carnot, porque no es una máquina térmica ([[Q08.07]]).`,
r`Es un tope. Solo se alcanza yendo infinitamente despacio.`]},
{t:'Empujar lo que no quiere ir',p:[
r`Una reacción con $\Delta G>0$ avanza si se **acopla** a otra más favorable y comparten un intermedio. Reducir el óxido de cobre a cobre es desfavorable solo, pero con carbono sale. En la célula, unir glucosa y fosfato cuesta $+13,8\ud{kJ/mol}$; el ATP da $-30,5$ y el conjunto, $-16,7$ ([[Q12.02]]). Sin ese intermedio común no hay acoplamiento: dos reacciones que ocurren a la vez en el mismo vaso no se ayudan solo por estar cerca.`,
r`Los metalúrgicos lo ven en los **diagramas de Ellingham**, que dibujan $\Delta G^\circ$ de formación de los óxidos frente a $T$. Casi todas las rectas suben, porque se consume O_{2} gas. La del CO baja, porque $2C+O_2\to2CO$ gana un mol de gas. Al cruzarse con la de un metal, el carbono ya puede quitarle el oxígeno. Con el hierro pasa hacia $700$ °C; con el aluminio, por encima de $2000$, y por eso se obtiene con electricidad ([[Q08.06]]).`]}]},
formulas:[
{n:'Energía de Gibbs',f:r`\Delta G=\Delta H-T\Delta S`,d:'Menor que cero: el proceso puede avanzar a T y p constantes.'},
{n:'Entropía de reacción',f:r`\Delta S^\circ=\sum\nu S^\circ(\text{prod})-\sum\nu S^\circ(\text{react})`,d:r`En $\ud{J/(mol\,K)}$. Los elementos no valen cero.`},
{n:'Temperatura de cambio',f:r`T=\frac{\Delta H}{\Delta S}`,d:'Con los dos del mismo signo y casi constantes.'},
{n:'Entropía de un cambio de estado',f:r`\Delta S=\frac{\Delta H_{cambio}}{T_{cambio}}`,d:'A la temperatura de equilibrio.'}],
ejemplo:{t:'¿A qué temperatura se cuece la caliza?',p:[
r`Para CaCO_{3} → CaO + CO_{2}: $\Delta H^\circ=179,2\ud{kJ/mol}$, y las entropías son $91,7$, $38,1$ y $213,8\ud{J/(mol\,K)}$. Calcula $\Delta G^\circ$ a $298\ud{K}$ y la temperatura a la que se anula.`,
{pasos:[
['Entropía',r`$38,1+213,8-91,7=160,2\ud{J/(mol\,K)}$. Positiva: aparece un gas.`],
['A 298 K',r`$179,2-298\cdot0,1602=131,5\ud{kJ/mol}$. No ocurre.`],
['Temperatura',r`$\frac{179\,200}{160,2}=1119\ud{K}$, unos $845$ °C.`]]}],
fin:[r`Los hornos de cal trabajan a unos $900$ °C o más. La cuenta supone que $\Delta H$ y $\Delta S$ no cambian con la temperatura, y aun así acierta bastante. A menos temperatura la caliza también se descompone un poco, hasta que el CO_{2} alcanza la presión de equilibrio ([[Q07.03]]).`],
comprueba:[['179.2-298*(38.1+213.8-91.7)/1000',131.5,''],['179.2[kJ/mol]/160.2[J/mol/K]',1119,'K']]},
ejercicios:[
{nivel:'base',p:r`El etanol hierve absorbiendo $38,6\ud{kJ/mol}$ y su entropía sube $110\ud{J/(mol\,K)}$. ¿A qué temperatura hierve?`,calc:'38.6[kJ/mol]/110[J/mol/K]',r:351,u:'K',pista:r`$T=\frac{\Delta H}{\Delta S}$.`,sol:r`$\frac{38\,600}{110}=351\ud{K}$, unos $78$ °C.`},
{nivel:'base',p:r`Una reacción tiene $\Delta H=-50,0\ud{kJ/mol}$ y $\Delta S=-100\ud{J/(mol\,K)}$. ¿Cuánto vale $\Delta G$ a $300\ud{K}$?`,calc:'-50.0[kJ/mol]+300[K]*100[J/mol/K]',r:-20,u:'kJ/mol',pista:'Pasa a kJ antes de restar.',sol:r`$-50,0+30,0=-20\ud{kJ/mol}$: espontánea.`},
{nivel:'intermedio',p:r`Calcula $\Delta S^\circ$, en J/K, de $2$ SO_{2} + O_{2} → $2$ SO_{3}, con $S^\circ$ de $248,2$, $205,2$ y $256,8$.`,calc:'2*256.8-2*248.2-205.2',r:-188,u:'',pista:'Productos menos reactivos con coeficientes.',sol:r`$513,6-496,4-205,2=-188\ud{J/K}$: hay un mol menos de gas.`},
{nivel:'intermedio',p:r`Con $\Delta H^\circ=-197,8\ud{kJ}$ y el dato anterior, ¿hasta qué temperatura es favorable en condiciones estándar?`,calc:'197.8[kJ/mol]/188[J/mol/K]',r:1052,u:'K',pista:'Iguala ΔG a cero.',sol:r`$\frac{197\,800}{188}=1052\ud{K}$, unos $780$ °C.`},
{nivel:'carrera',p:r`La oxidación de la glucosa da $\Delta G=-2870\ud{kJ/mol}$. Si la célula fabrica $30$ ATP a $30,5\ud{kJ/mol}$, ¿qué porcentaje aprovecha?`,calc:'100*30*30.5/2870',r:31.9,u:'',pista:'Trabajo útil entre máximo.',sol:r`$\frac{915}{2870}=31,9\ud{\%}$, con valores estándar. En la célula real es mayor.`},
{nivel:'carrera',p:r`Diamante → grafito: $\Delta H=-1,9\ud{kJ/mol}$ y $\Delta S=3,3\ud{J/(mol\,K)}$. ¿Cuánto aumenta la entropía total por mol a $298\ud{K}$?`,calc:'3.3[J/mol/K]+1.9[kJ/mol]/298[K]',r:9.68,u:'J/mol/K',pista:r`$\Delta S-\frac{\Delta H}{T}$.`,sol:r`$3,3+6,38=9,68\ud{J/(mol\,K)}$. Positiva: el diamante no es eterno, solo muy lento.`}],
errores:[
['Restar kJ y J sin convertir',r`$T\Delta S$ sale mil veces mayor y domina siempre.`],
['Creer que espontáneo significa inmediato','Puede tardar millones de años.'],
['Decir que un proceso que ordena viola el segundo principio','El congelador ordena el agua y desordena más la cocina.']],
test:[
['base','¿Cuál tiene más entropía por mol?',['El hielo','El vapor de agua','El agua líquida'],1,'Las moléculas de gas tienen muchísimos sitios posibles.'],
['base','Una reacción exotérmica que aumenta la entropía es espontánea…',['a cualquier temperatura','solo en caliente','solo en frío'],0,'Los dos términos ayudan.'],
['base',r`Si $\Delta G=0$, el sistema está…`,['a punto de explotar','a cero kelvin','en equilibrio'],2,'No hay tendencia neta.'],
['intermedio','Al pasar de 4 moles de gas a 2, la entropía…',['aumenta','disminuye','no cambia si la presión es constante'],1,'Menos moléculas de gas.'],
['intermedio','Un catalizador puede conseguir que una reacción con ΔG>0…',['ocurra','se vuelva exotérmica','nada de eso'],2,'Solo cambia la velocidad.'],
['intermedio','¿Cuánto vale la entropía estándar del H_{2} a 298 K?',['Un valor positivo','Cero','Un valor negativo por ser un elemento'],0,'El cero está en el cero absoluto.'],
['carrera',r`$\Delta G$ negativo equivale a…`,['menos entropía del entorno','una energía interna mínima en el sistema','más entropía total'],2,r`$\Delta G=-T\Delta S_{total}$.`],
['carrera','Para acoplar dos reacciones hace falta…',['un intermedio común','que ocurran a la vez en el mismo recipiente','que las dos sean exotérmicas'],0,'Si no, cada una va por su lado.'],
['carrera','En un diagrama de Ellingham, la recta del CO baja porque…',['es un compuesto muy estable','aumentan los moles de gas','el carbono es un sólido negro'],1,'La entropía de reacción es positiva.']],
resumen:['Decide la entropía total; ΔG la calcula mirando solo el sistema.','Si ΔH y ΔS tienen el mismo signo, hay una temperatura de cambio.','Favorable no quiere decir rápido.','−ΔG es el máximo trabajo útil y permite acoplar reacciones.'],
fuentes:[['OpenStax · Química 2ed, 16.4 Energía libre',OS+'16-4-energia-libre'],['OpenStax · Química 2ed, 16.2 Entropía',OS+'16-2-entropia'],['Wikipedia · Energía de Gibbs',wiki('Energía de Gibbs')]]
})

ampliar('Q06.03',{
minutos:55,
pregunta:'¿Qué empuja a una sustancia a reaccionar, disolverse o evaporarse?',
clave:r`Su **potencial químico**, la energía de Gibbs que aporta cada mol. Igual que el calor va de lo caliente a lo frío, la materia va de donde su potencial es alto a donde es bajo. En una mezcla depende de la concentración, y cuando las moléculas se estorban o se atraen hay que cambiar la concentración por una «concentración efectiva»: la **actividad**.`,
objetivos:['Definir el potencial químico y usarlo como criterio.','Escribir cómo depende de la presión y la concentración.','Elegir el estado estándar de cada sustancia.','Calcular coeficientes de actividad iónicos.'],
requiere:['Q06.02','Q04.09'],
abre:['Q07.03','Q08.05','Q13.07'],
matematicas:[
{t:'El logaritmo neperiano',p:[
r`$\ln x$ responde a: ¿a qué hay que elevar $e=2,718$ para obtener $x$? Vale $0$ si $x=1$, es negativo por debajo y positivo por encima. Multiplicar por diez suma siempre $2,303$. Lo de dentro no puede llevar unidades: por eso se divide entre un valor de referencia.`]},
{t:'Derivada parcial',p:[
r`$\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_j}$ se lee: cuánto cambia $G$ al añadir un poco de la sustancia $i$ sin tocar lo demás, dividido entre lo añadido. Es lo que aporta el último mol.`]}],
niveles:{
base:[
{t:'Cuesta abajo',p:[
r`Un terrón de azúcar en el café se reparte solo. El azúcar está «más apretado» en el terrón y tiene un **potencial químico** $\mu$ mayor que disuelto en poca cantidad. Pasa de donde $\mu$ es alto a donde es bajo hasta que se igualan. Si el café ya está saturado, $\mu$ vale lo mismo en los dos sitios y el terrón se queda en el fondo.`,
{tabla:{cab:['Diferencia de…','Mueve…','Hasta igualar…'],filas:[['Temperatura','Calor','Las temperaturas'],['Presión','Volumen, un émbolo','Las presiones'],['Potencial químico','Materia','Los potenciales']]}},
r`Con esta idea se entienden a la vez la evaporación, la ósmosis y las reacciones. En la ósmosis, por ejemplo, la sal rebaja el potencial del agua salada y el agua pura pasa hacia ella. Solo una presión añadida, la **osmótica**, sube ese potencial lo bastante para igualar los dos lados ([[Q04.09]]).`]},
{t:'Más concentrado, más potencial',p:[
{f:r`\mu=\mu^\circ+RT\ln a`},
r`$\mu^\circ$ es el valor en unas condiciones de referencia, el **estado estándar**. La actividad $a$ es un número sin unidades. De entrada se toma así:`,
{lista:[r`Gas: $a=\frac{p}{1\ud{bar}}$.`,r`Soluto: $a=\frac{c}{1\ud{mol/L}}$.`,r`Sólido o líquido puros: $a=1$.`,r`Disolvente: $a\approx x$, casi $1$ si está muy diluido.`]},
r`Por eso los sólidos puros «no aparecen» en las constantes de equilibrio: añadir más tiza al fondo no cambia lo apretada que está la tiza.`]}],
intermedio:[
{t:'El equilibrio entre fases',p:[
r`El agua y su vapor están en equilibrio si $\mu_{l}=\mu_{v}$. A presión alta, el vapor tiene más potencial y se condensa. A presión baja, el líquido se evapora. La humedad relativa es justo la actividad del agua del aire: con un $50\ud{\%}$, el agua líquida pierde $RT\ln0,5=-1,7\ud{kJ/mol}$ al evaporarse, y la ropa se seca.`,
r`En los alimentos, la **actividad del agua** dice cuánta está disponible para los microbios. La leche tiene $0,99$. La miel, $0,6$: contiene un $18\ud{\%}$ de agua, pero tan sujeta al azúcar que casi ninguna bacteria puede crecer.`]},
{t:'Energía de Gibbs de mezcla',p:[
r`Al mezclar dos gases ideales, cada uno baja de presión $p$ a $x_ip$ y su potencial cae $RT\ln x_i$, que es negativo:`,
{f:r`\Delta G_{mezcla}=nRT(x_1\ln x_1+x_2\ln x_2)`},
r`Para un mol de aire a partir de N_{2} ($0,79$) y O_{2} ($0,21$): $2479\cdot(-0,186-0,328)=-1270\ud{J}$. No hay calor de por medio: es solo entropía. Y es también el trabajo mínimo para volver a separarlos ([[Q13.07]]).`]},
{t:'Un ion no está solo',p:[
r`En agua salada, cada ion positivo se rodea de una nube algo negativa que lo estabiliza. Su potencial baja y se comporta como si hubiera menos. Se corrige con el **coeficiente de actividad**: $a=\gamma c$. En NaCl $0,1\ud{M}$, $\gamma=0,78$. Por eso un pH-metro, que nota actividades, no da exactamente $1,00$ en HCl $0,1\ud{M}$, sino $1,1$.`]}],
carrera:[
{t:'Definición y relación con la presión',p:[
{f:r`\mu_i=\left(\frac{\partial G}{\partial n_i}\right)_{T,p,n_{j\ne i}},\qquad\dd G=-S\,\dd T+V\,\dd p+\sum_i\mu_i\,\dd n_i`},
r`Para un gas ideal puro, $\left(\frac{\partial\mu}{\partial p}\right)_T=V_m=\frac{RT}{p}$, y al integrar aparece el logaritmo. Para un gas real se define la **fugacidad** $f=\phi p$, de modo que la fórmula mantenga su forma. El coeficiente se saca del factor de compresibilidad ([[Q04.03]]): $\ln\phi=\int_0^p\frac{Z-1}{p}\,\dd p$. En la síntesis de amoniaco a $200\ud{bar}$ no se puede ignorar.`,
r`A $T$ y $p$ constantes, los potenciales de una mezcla no son independientes: $\sum n_i\,\dd\mu_i=0$, la ecuación de **Gibbs-Duhem**. Con ella basta medir la presión de vapor del agua para conocer la actividad del azúcar, que no se evapora.`]},
{t:'Debye y Hückel',p:[
r`En 1923 calcularon esa nube iónica con electrostática y la distribución de Boltzmann. Todo depende de la **fuerza iónica**, $I=\frac12\sum c_iz_i^2$. La **ley límite**, para agua a $25$ °C y $\log_{10}$:`,
{f:r`\log_{10}\gamma_\pm=-0,509\,|z_+z_-|\sqrt I`},
r`Sirve hasta unos $0,01\ud{M}$. Un poco más allá funciona la versión ampliada, que tiene en cuenta el tamaño $d$ de los iones, en nm: $\log_{10}\gamma=-\frac{0,509z^2\sqrt I}{1+3,29\,d\sqrt I}$.`,
{figura:grafica({x:[0,.5],y:[.3,1],ejeX:'√I (I en mol/L)',ejeY:'coeficiente γ±',titulo:'Coeficientes de actividad iónicos medios',series:[{f:s=>10**(-.509*s),nombre:'1:1, ley límite',raya:true},{f:s=>10**(-.509*s/(1+3.29*.4*s)),nombre:'1:1, ampliada'},{f:s=>10**(-2.036*s),nombre:'2:2, ley límite',raya:true},{f:s=>10**(-2.036*s/(1+3.29*.4*s)),nombre:'2:2, ampliada'}]}),pie:'Con d = 0,4 nm. Las cargas dobles se apartan mucho antes de lo ideal.'},
r`En salmueras muy concentradas $\gamma$ vuelve a subir y puede pasar de $1$: buena parte del agua está ocupada rodeando iones y queda menos libre. Ahí se usan ecuaciones con parámetros medidos, como las de **Pitzer**.`]},
{t:'El estado estándar es un acuerdo',p:[
r`Para el soluto se elige $1\ud{mol/L}$ (o por kilo) comportándose **como si** estuviera infinitamente diluido. Es un estado imaginario, pero cómodo. En bioquímica se fija el pH en $7$, porque a $[H^+]=1\ud{M}$ ninguna enzima vive: es $\Delta G^{\circ\prime}$ ([[Q12.02]]). Cambiar el convenio cambia $\mu^\circ$ y $a$, pero no $\mu$. Un número de tabla sin su estado estándar no significa nada.`]}]},
formulas:[
{n:'Potencial químico',f:r`\mu=\mu^\circ+RT\ln a`,d:r`$a$: actividad, sin unidades. A $25$ °C, $RT=2,479\ud{kJ/mol}$.`},
{n:'Fuerza iónica',f:r`I=\frac12\sum c_iz_i^2`,d:'En mol/L. Suma todos los iones, también los espectadores.'},
{n:'Ley límite',f:r`\log_{10}\gamma_\pm=-0,509|z_+z_-|\sqrt I`,d:r`Agua a $25$ °C e $I<0,01\ud{M}$.`},
{n:'Mezcla ideal',f:r`\Delta G=nRT\sum x_i\ln x_i`,d:'Siempre negativa.'}],
ejemplo:{t:'La sal que ayuda a disolver',p:[
r`Calcula el coeficiente medio de los iones del CaSO_{4} en una disolución que también lleva NaCl $0,0050\ud{M}$ y tiene CaSO_{4} $0,0010\ud{M}$.`,
{pasos:[
['Fuerza iónica del NaCl',r`$\frac12(0,0050+0,0050)=0,0050$.`],
['Del sulfato de calcio',r`$\frac12(0,0010\cdot4+0,0010\cdot4)=0,0040$.`],
['Exponente',r`$-0,509\cdot4\cdot\sqrt{0,0090}=-0,193$.`],
['Coeficiente',r`$\gamma=10^{-0,193}=0,641$.`]]}],
fin:[r`Los iones actúan como si hubiera un $36\ud{\%}$ menos. Por eso una sal poco soluble se disuelve **más** si se añade otra sal sin iones comunes ([[Q07.10]]).`],
comprueba:[['0.5*(0.005*2+0.001*4*2)',.009,''],['exp(-ln(10)*0.509*4*sqrt(0.0090))',.641,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuánto baja el potencial de un gas ideal al pasar de $10$ a $1\ud{bar}$ a $298\ud{K}$?`,calc:'8.314[J/mol/K]*298[K]*ln(10)',r:5.705,u:'kJ/mol',pista:r`$RT\ln\frac{p_1}{p_2}$.`,sol:r`$2,478\cdot2,303=5,705\ud{kJ/mol}$.`},
{nivel:'base',p:r`Calcula la fuerza iónica de CaCl_{2} $0,020\ud{M}$, en mol/L.`,calc:'0.5*(0.020*4+0.040*1)',r:.06,u:'',pista:'El calcio cuenta por cuatro y hay dos cloruros.',sol:r`$\frac12(0,080+0,040)=0,06\ud{mol/L}$.`},
{nivel:'intermedio',p:r`¿Qué $\Delta G$ tiene mezclar $1,00\ud{mol}$ de He y $1,00$ de Ar, ideales, a $300\ud{K}$?`,calc:'2[mol]*8.314[J/mol/K]*300[K]*ln(0.5)',r:-3.458,u:'kJ',pista:r`Son dos moles con $x=0,5$.`,sol:r`$2\cdot2494\cdot(-0,693)=-3458\ud{J}=-3,458\ud{kJ}$.`},
{nivel:'intermedio',p:r`El aire tiene una humedad del $30\ud{\%}$ a $298\ud{K}$. ¿Cuánto vale $\Delta G$ de evaporar un mol de agua?`,calc:'8.314[J/mol/K]*298[K]*ln(0.30)',r:-2.983,u:'kJ/mol',pista:'La actividad del vapor es la humedad relativa.',sol:r`$2,478\cdot(-1,204)=-2,983\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`Según la ley límite, ¿cuánto vale $\gamma_\pm$ en KCl $0,0040\ud{M}$?`,calc:'exp(-ln(10)*0.509*sqrt(0.0040))',r:.929,u:'',pista:r`$I=0,0040$.`,sol:r`$\log\gamma=-0,0322$, y $\gamma=0,929$.`},
{nivel:'carrera',p:r`Un gas tiene $Z=1-0,0010\,p$, con $p$ en bar. ¿Cuánto vale su fugacidad a $100\ud{bar}$, en bar?`,calc:'100*exp(-0.0010*100)',r:90.5,u:'',pista:r`$\ln\phi=\int_0^p\frac{Z-1}{p}\dd p=-0,0010p$.`,sol:r`$\phi=e^{-0,10}=0,905$ y $f=90,5\ud{bar}$.`}],
errores:[
['Meter unidades dentro del logaritmo','La actividad es un cociente con el valor estándar.'],
['Contar solo los iones que interesan en la fuerza iónica','Cuentan todos: los espectadores también apantallan.'],
['Usar la ley límite en agua de mar',r`Con $I=0,7\ud{M}$ da valores absurdos.`]],
test:[
['base','La materia tiende a ir hacia donde su potencial químico es…',['menor','mayor','cero'],0,'Como el calor hacia lo frío.'],
['base','¿Qué actividad tiene un sólido puro?',['Depende de los gramos','Cero','Uno'],2,'Es su propio estado estándar.'],
['base','En una disolución saturada, el soluto tiene…',['más potencial disuelto que sólido','el mismo potencial en los dos sitios','un potencial nulo'],1,'Está en equilibrio.'],
['intermedio','La miel se conserva porque…',['su actividad de agua es baja','no contiene agua','es una base fuerte'],0,'El azúcar retiene el agua.'],
['intermedio','Mezclar dos gases ideales es espontáneo por…',['el calor que se desprende','la atracción entre moléculas distintas','el aumento de entropía'],2,'La entalpía de mezcla es cero.'],
['intermedio',r`Que $\gamma=0,78$ significa que el ion…`,['está disociado al 78 %','actúa como si hubiera menos','pierde parte de su carga'],1,'La nube de iones contrarios lo estabiliza.'],
['carrera','¿Cuál se desvía antes de lo ideal al concentrar?',['NaCl','Sacarosa','MgSO_{4}'],2,r`Las cargas entran como $|z_+z_-|=4$.`],
['carrera','La ecuación de Gibbs-Duhem permite…',['conocer la actividad del soluto midiendo el disolvente','calcular la velocidad de disolución','saltarse el estado estándar en las tablas'],0,'Los potenciales de una mezcla están ligados.'],
['carrera','La fugacidad sustituye a la presión para que…',['las unidades cuadren','la fórmula ideal sirva para gases reales','el gas se comporte como un sólido'],1,r`$\mu=\mu^\circ+RT\ln f$, con $f$ entre $1\ud{bar}$.`]],
resumen:['La materia va hacia donde su potencial químico es menor.','El potencial crece con el logaritmo de la actividad.','La actividad es la concentración corregida, dividida entre el estándar.','En iones, la corrección depende de la fuerza iónica y de las cargas.'],
fuentes:[['Wikipedia · Potencial químico',wiki('Potencial químico')],['Wikipedia · Actividad (química)',wiki('Actividad (química)')],['Wikipedia · Ecuación de Debye-Hückel',wiki('Ecuación de Debye-Hückel')],['OpenStax · Química 2ed, 16.4 Energía libre',OS+'16-4-energia-libre']]
})

ampliar('Q06.04',{
minutos:50,
pregunta:'¿Cómo se mide lo deprisa que va una reacción, y por qué suele frenarse?',
clave:r`Mirando cómo cambia una concentración con el tiempo. La velocidad suele depender de cuánto reactivo queda, y por eso la reacción empieza fuerte y se apaga. El **orden** dice de qué manera depende, y no se puede leer en la ecuación ajustada: hay que hacer el experimento.`,
objetivos:['Definir la velocidad y la ley de velocidad.','Hallar el orden con velocidades iniciales.','Usar las leyes integradas y la vida media.','Reducir una ley complicada a una sencilla.'],
requiere:['Q05.03'],
abre:['Q06.05','Q06.06','Q12.03','Q13.06'],
matematicas:[
{t:'Velocidad como pendiente',p:[
r`Si en $10\ud{s}$ la concentración baja de $0,50$ a $0,40\ud{M}$, la velocidad media es $\frac{0,10}{10}=0,010\ud{M/s}$. En un instante, es la pendiente de la curva: $-\frac{\dd[A]}{\dd t}$. El menos la hace positiva.`]},
{t:'Exponencial decreciente',p:[
r`Si algo pierde siempre la misma **fracción** en cada unidad de tiempo, sigue $e^{-kt}$. Para despejar el tiempo se toman logaritmos: $\ln\frac{A_0}{A}=kt$. La mitad se alcanza cuando $kt=\ln2=0,693$.`]}],
niveles:{
base:[
{t:'Cuándo mirar',p:[
r`Los órdenes se ven mejor con un ejemplo cotidiano. Una bañera que se vacía por un desagüe empieza fuerte y acaba con un hilillo, porque el chorro depende del agua que queda. Una bomba de achique saca los mismos litros por minuto hasta el final. La mayoría de las reacciones se parecen a la bañera. Algunas, limitadas por una superficie o una enzima que ya no dan más de sí, se parecen a la bomba. Por eso no basta con decir «tarda una hora»: hay que decir en llegar a dónde, y empezando desde cuánto.`]},
{t:'Medir una velocidad',p:[
r`Un clavo tarda años en oxidarse y un airbag se infla en $30$ milésimas. Para comparar se mide cuánto cambia la concentración por segundo. En $2N_2O_5\to4NO_2+O_2$ aparecen cuatro NO_{2} mientras desaparecen dos N_{2}O_{5}. Para que haya **una** sola velocidad se divide entre los coeficientes:`,
{f:r`v=-\frac12\frac{\Delta[N_2O_5]}{\Delta t}=\frac14\frac{\Delta[NO_2]}{\Delta t}=\frac{\Delta[O_2]}{\Delta t}`},
r`Se sigue lo que sea cómodo: el color, la presión de un gas, la conductividad, el pH. Lo importante es que cambie en proporción a lo que se quiere medir.`]},
{t:'De qué depende',p:[
{lista:['**Concentración**: más moléculas, más choques.','**Temperatura**: suele notarse mucho ([[Q06.05]]).','**Superficie**: el serrín arde mejor que un tronco. El polvo de harina en un silo puede explotar.','**Catalizador**: abre un camino más fácil ([[Q06.07]]).']},
r`La dependencia con la concentración se escribe en la **ley de velocidad**: $v=k[A]^m[B]^n$. Los exponentes son los **órdenes** y $k$, la constante, solo cambia con la temperatura y el catalizador.`]}],
intermedio:[
{t:'Hallar el orden',p:[
r`Se repite el experimento cambiando una sola concentración y se mide la velocidad al principio:`,
{tabla:{cab:['[NO] (M)','[Cl_{2}] (M)','v (M/s)'],filas:[['0,010','0,010','1,2 · 10⁻⁴'],['0,020','0,010','4,8 · 10⁻⁴'],['0,010','0,020','2,4 · 10⁻⁴']]}},
r`Al duplicar NO, la velocidad se multiplica por $4=2^2$: orden $2$. Al duplicar Cl_{2}, por $2$: orden $1$. Entonces $v=k[NO]^2[Cl_2]$, y $k=\frac{1,2\cdot10^{-4}}{0,010^2\cdot0,010}=120\ud{M^{-2}\,s^{-1}}$. Aquí los órdenes coinciden con los coeficientes. Con el N_{2}O_{5} no: el coeficiente es $2$ y el orden, $1$.`]},
{t:'Leyes integradas',p:[
{tabla:{cab:['Orden','Concentración','Sale recta al dibujar','Vida media'],filas:[['0',r`$[A]_0-kt$`,r`$[A]$ frente a $t$`,r`$\frac{[A]_0}{2k}$, se acorta`],['1',r`$[A]_0e^{-kt}$`,r`$\ln[A]$ frente a $t$`,r`$\frac{\ln2}{k}$, constante`],['2',r`$\frac{[A]_0}{1+kt[A]_0}$`,r`$\frac1{[A]}$ frente a $t$`,r`$\frac{1}{k[A]_0}$, se alarga`]]}},
{figura:grafica({x:[0,10],y:[0,1],ejeX:'tiempo (min)',ejeY:'[A] (mol/L)',titulo:'Tres órdenes con la misma velocidad inicial',series:[{puntos:[[0,1],[5,0],[10,0]],nombre:'orden 0'},{f:t=>Math.exp(-.2*t),nombre:'orden 1'},{f:t=>1/(1+.2*t),nombre:'orden 2'}]}),pie:'Las tres empiezan a 0,2 M/min. La de orden 2 se arrastra al final porque necesita que se encuentren dos moléculas escasas.'},
r`El alcohol en sangre baja casi en orden cero: la enzima trabaja a tope y elimina unos $0,15\ud{g/L}$ cada hora, haya lo que haya. La mayoría de los fármacos siguen orden uno: cada vida media queda la mitad.`]}],
carrera:[
{t:'Pseudoorden',p:[
r`Con $v=k[A][B]$ y $B$ en gran exceso, $[B]$ apenas cambia y se guarda dentro de la constante: $v=k'[A]$ con $k'=k[B]_0$. Se dice que es de **pseudoprimer orden**. Repitiendo con varias $[B]_0$ y dibujando $k'$ frente a $[B]_0$, la pendiente es $k$. Si la recta no pasa por el origen, el corte es otra reacción que no necesita $B$.`]},
{t:'Reversible y en serie',p:[
r`Si $A\rightleftharpoons B$ con constantes $k_1$ y $k_{-1}$, el sistema tiende al equilibrio con la **suma** de las dos: $[A]-[A]_{eq}=([A]_0-[A]_{eq})e^{-(k_1+k_{-1})t}$. En los métodos de **relajación** se da un salto brusco de temperatura y se mide cómo se recupera. Manfred Eigen midió así el encuentro de H^{+} y OH^{−}: $1,4\cdot10^{11}\ud{M^{-1}\,s^{-1}}$, el choque más rápido conocido en agua.`,
r`En serie, $A\to B\to C$, el intermedio sube y luego baja. Su máximo llega en $t=\frac{\ln(k_1/k_2)}{k_1-k_2}$. Es el momento de parar si lo que se quiere es $B$: igual que al tostar pan ([[Q13.06]]).`]},
{t:'Medir lo muy rápido',p:[
{tabla:{cab:['Técnica','Alcanza','Cómo'],filas:[['Mezclar y mirar','segundos','Espectrofotómetro normal'],['Flujo detenido','1 ms','Dos chorros que se mezclan y se paran de golpe'],['Relajación','1 µs a 1 ns','Salto de temperatura o de presión'],['Láser de bombeo y sonda','10 fs','Un pulso arranca y otro mira']]}},
r`La última mide cómo se rompe un enlace mientras vibra. Le valió a Ahmed Zewail el Nobel de 1999.`]},
{t:'Leyes que no son potencias',p:[
r`Muchas leyes no tienen un orden fijo. La formación de HBr gas, estudiada por Bodenstein en 1906, sigue $v=\frac{k[H_2][Br_2]^{1/2}}{1+k'[HBr]/[Br_2]}$: el propio producto la frena. Las enzimas y las superficies dan otra forma, $v=\frac{a[S]}{b+[S]}$, de orden uno con poco reactivo y cero con mucho. Una ley así es una pista: detrás hay varios pasos ([[Q06.06]]).`]},
{t:'Ajustar bien los datos',p:[
r`Dibujar rectas es cómodo, pero deforma los errores: al tomar logaritmos, los puntos finales, casi cero, se llenan de ruido. Hoy se ajusta directamente la curva por mínimos cuadrados no lineales y se miran los residuos. Además hay que seguir la reacción al menos hasta tres vidas medias. Con un $20\ud{\%}$ de avance, los tres órdenes se parecen tanto que es fácil equivocarse.`]}]},
formulas:[
{n:'Ley de velocidad',f:r`v=k[A]^m[B]^n`,d:'Los órdenes se miden. No son los coeficientes.'},
{n:'Orden uno',f:r`[A]=[A]_0e^{-kt},\quad t_{1/2}=\frac{\ln2}{k}`,d:r`$k$ en $\ud{s^{-1}}$.`},
{n:'Orden dos',f:r`\frac{1}{[A]}=\frac{1}{[A]_0}+kt`,d:r`$k$ en $\ud{L/(mol\,s)}$, con $v=k[A]^2$.`},
{n:'Orden cero',f:r`[A]=[A]_0-kt`,d:'Hasta que se agota.'}],
ejemplo:{t:'Cuánto dura un medicamento',p:[
r`Un antibiótico disuelto se degrada con orden uno. A los $6,0$ días queda el $80,0\ud{\%}$. ¿Cuál es su vida media y cuándo baja del $90\ud{\%}$, que es el límite legal habitual?`,
{pasos:[
['Constante',r`$k=\frac{\ln(1/0,800)}{6,0}=0,0372\ud{d^{-1}}$.`],
['Vida media',r`$\frac{0,693}{0,0372}=18,6\ud{d}$.`],
['Caducidad',r`$t=\frac{\ln(1/0,90)}{0,0372}=2,83\ud{d}$.`]]}],
fin:[r`Caduca mucho antes de perder la mitad. En la nevera la constante es varias veces menor, y por eso el prospecto pide guardarlo en frío.`],
comprueba:[['ln(1/0.800)/6.0[d]',.0372,'1/d'],['6.0[d]*ln(2)/ln(1/0.800)',18.6,'d'],['6.0[d]*ln(1/0.90)/ln(1/0.800)',2.83,'d']]},
ejercicios:[
{nivel:'base',p:r`En $N_2+3H_2\to2NH_3$ el NH_{3} aparece a $0,040\ud{M/s}$. ¿A qué ritmo desaparece el H_{2}, en M/s?`,calc:'0.040*3/2',r:.06,u:'',pista:'Tres por cada dos.',sol:r`$0,040\cdot\frac32=0,06\ud{M/s}$.`},
{nivel:'base',p:r`Un fármaco de orden uno tiene una vida media de $4,0\ud{h}$. ¿Qué porcentaje queda a las $12\ud{h}$?`,calc:'100/2^3',r:12.5,u:'',pista:'Son tres vidas medias.',sol:r`$100\to50\to25\to12,5\ud{\%}$.`},
{nivel:'intermedio',p:r`Al triplicar $[A]$, la velocidad se multiplica por $9$. Con $[A]=0,20\ud{M}$, $v=0,0060\ud{M/s}$. ¿Cuánto vale $k$, en L/(mol·s)?`,calc:'0.0060/0.20^2',r:.15,u:'',pista:'Orden dos.',sol:r`$\frac{0,0060}{0,040}=0,15\ud{L/(mol\,s)}$.`},
{nivel:'intermedio',p:r`Una reacción de orden dos con $k=0,50\ud{L/(mol\,s)}$ empieza en $0,10\ud{M}$. ¿Qué concentración queda a los $60\ud{s}$, en mol/L?`,calc:'1/(1/0.10+0.50*60)',r:.025,u:'',pista:r`$\frac1{[A]}=\frac1{[A]_0}+kt$.`,sol:r`$10+30=40$, y $\frac1{40}=0,025\ud{mol/L}$.`},
{nivel:'carrera',p:r`En $A\to B\to C$ con $k_1=0,30$ y $k_2=0,10\ud{min^{-1}}$, ¿cuándo hay más $B$?`,calc:'ln(0.30/0.10)/(0.30-0.10)*1[min]',r:5.49,u:'min',pista:r`$\frac{\ln(k_1/k_2)}{k_1-k_2}$.`,sol:r`$\frac{1,0986}{0,20}=5,49\ud{min}$.`},
{nivel:'carrera',p:r`Con $[B]_0=0,50\ud{M}$ se mide $k'=0,012\ud{s^{-1}}$ y con $1,00\ud{M}$, $0,020$. ¿Cuánto vale la constante del camino sin $B$, en s⁻¹?`,calc:'0.012-0.50*(0.020-0.012)/0.50',r:.004,u:'',pista:'Es el corte de la recta con el eje.',sol:r`Pendiente $0,016$. Corte: $0,012-0,008=0,004\ud{s^{-1}}$.`}],
errores:[
['Sacar los órdenes de los coeficientes','Solo vale para pasos elementales. En general se mide.'],
['Llamar velocidad a la constante','La constante no cambia al gastarse el reactivo; la velocidad, sí.'],
['Pensar que tras dos vidas medias no queda nada','Queda la cuarta parte.']],
test:[
['base','¿Por qué suelen frenarse las reacciones?',['Porque baja la constante','Porque el recipiente se enfría siempre','Porque queda menos reactivo'],2,'La velocidad depende de la concentración.'],
['base','El serrín arde más deprisa que un tronco por…',['su mayor superficie','su composición distinta','su menor masa molar'],0,'Hay más contacto con el aire.'],
['base','¿De qué depende la constante de velocidad?',['De la concentración inicial','De la temperatura','Del tiempo transcurrido'],1,'Y del catalizador.'],
['intermedio','Si al duplicar [A] la velocidad no cambia, el orden en A es…',['uno','menos uno','cero'],2,r`$2^0=1$.`],
['intermedio','Una vida media que no depende de la cantidad inicial indica orden…',['uno','dos','cero'],0,'Cada intervalo se pierde la misma fracción.'],
['intermedio',r`Si $\frac{1}{[A]}$ frente a $t$ es una recta, el orden es…`,['cero','dos','uno'],1,'La pendiente es la constante.'],
['carrera','Una reacción de pseudoprimer orden se consigue…',['poniendo B en gran exceso','bajando mucho la temperatura','igualando las concentraciones de A y B'],0,'[B] apenas cambia.'],
['carrera','En una reacción reversible, el acercamiento al equilibrio va con…',[r`$k_1-k_{-1}$`,r`$\frac{k_1}{k_{-1}}$`,r`$k_1+k_{-1}$`],2,'Los dos sentidos contribuyen.'],
['carrera','¿Por qué hay que seguir la reacción varias vidas medias?',['Para que se enfríe la muestra','Para distinguir un orden de otro','Porque la constante tarda en estabilizarse en su valor'],1,'Al principio las curvas casi coinciden.']],
resumen:['La velocidad es la pendiente de la concentración entre su coeficiente.','El orden se mide, por ejemplo con velocidades iniciales.','Orden uno: vida media constante.','Un exceso de un reactivo simplifica la ley.'],
fuentes:[['OpenStax · Química 2ed, 12.3 Leyes de velocidad',OS+'12-3-leyes-de-velocidad'],['OpenStax · Química 2ed, 12.4 Leyes de tasas integradas',OS+'12-4-leyes-de-tasas-integradas'],['Wikipedia · Cinética química',wiki('Cinética química')]]
})

ampliar('Q06.05',{
minutos:50,
pregunta:'¿Por qué la comida aguanta días en la nevera y horas en la encimera?',
clave:r`Porque las reacciones que la estropean tienen que superar una barrera, la **energía de activación**. A cada temperatura solo una fracción pequeña de las moléculas lleva energía suficiente. Un poco más de temperatura aumenta mucho esa fracción. La ecuación de **Arrhenius** lo pone en números y permite predecir una velocidad que no se ha medido.`,
objetivos:['Explicar qué es la energía de activación.','Usar la ecuación de Arrhenius con dos temperaturas.','Obtener los parámetros con una gráfica.','Reconocer cuándo deja de cumplirse.'],
requiere:['Q06.04','F08.02'],
abre:['Q06.07','Q06.08','Q13.06'],
matematicas:[
{t:'Exponencial de un inverso',p:[
r`$e^{-E/RT}$ vale casi $0$ si $E$ es mucho mayor que $RT$ y tiende a $1$ si $T$ es enorme. Con $E=50\ud{kJ/mol}$ y $T=300\ud{K}$: $\frac{50\,000}{2494}=20,0$ y $e^{-20}=2\cdot10^{-9}$. Una de cada $500$ millones.`]},
{t:'De curva a recta',p:[
r`Si $k=Ae^{-E/RT}$, entonces $\ln k=\ln A-\frac{E}{R}\cdot\frac1T$. Al dibujar $\ln k$ frente a $\frac1T$ sale una recta de pendiente $-\frac ER$. Ojo: hacia la derecha hace más frío.`]}],
niveles:{
base:[
{t:'La barrera',p:[
r`Una cerilla no arde sola en la caja. Hay que rascarla: el calor del roce da el primer empujón. Después, el calor de la propia llama se lo da a la madera que viene detrás. Ese empujón mínimo es la **energía de activación**, $E_a$. Se necesita porque antes de formar enlaces nuevos hay que estirar los viejos.`,
{figura:esquema({alto:220,titulo:'Perfil de energía',piezas:[
['linea',50,195,530,195,{color:'var(--tinta)'}],['linea',50,195,50,15,{color:'var(--tinta)'}],
['trazo','M70 120 L140 120 C200 120 210 35 265 35 C325 35 335 165 395 165 L480 165',{color:'var(--c1)'}],
['linea',140,120,300,120,{color:'var(--c2)',raya:true}],['flecha',265,118,265,40,'',{color:'var(--c2)'}],['texto',285,85,'Eₐ',{color:'var(--c2)'}],
['linea',395,120,480,120,{color:'var(--c3)',raya:true}],['flecha',440,120,440,161,'',{color:'var(--c3)'}],['texto',462,144,'ΔH',{color:'var(--c3)'}],
['texto',105,108,'reactivos'],['texto',440,184,'productos'],['texto',290,212,'avance de la reacción']]}),pie:'La altura de la barrera decide la velocidad. La diferencia entre los extremos, el calor.'},
r`En la figura los productos quedan más abajo que los reactivos: la reacción es exotérmica. Si se recorre de derecha a izquierda, la barrera es más alta, y por eso la vuelta es más lenta.`,
r`$E_a$ y $\Delta H$ no tienen relación directa. Una reacción puede dar muchísimo calor y ser lentísima.`]},
{t:'Más temperatura, más choques eficaces',p:[
r`Al calentar $10$ grados cerca de la temperatura ambiente, las moléculas chocan solo un $2\ud{\%}$ más a menudo. Y sin embargo la reacción suele ir de dos a tres veces más rápido. Lo que crece no es el número de choques, sino la parte de ellos que supera la barrera. Una olla a presión cuece a $120$ °C en vez de a $100$ y tarda la tercera parte. El frío hace lo contrario: ni la nevera ni el congelador matan las bacterias, solo las ralentizan, y al descongelar siguen donde estaban.`]}],
intermedio:[
{t:'La ecuación de Arrhenius',p:[
{f:r`k=A\,e^{-E_a/RT}`},
r`$A$, el **factor preexponencial**, reúne la frecuencia de los choques y la orientación correcta. Tiene las mismas unidades que $k$. Con dos temperaturas, $A$ se va al dividir:`,
{f:r`\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right)`},
{tabla:{cab:['Eₐ (kJ/mol)','De 5 a 25 °C','De 25 a 35 °C','De 25 a 100 °C'],filas:[['20','× 1,8','× 1,3','× 5,1'],['50','× 4,3','× 1,9','× 58'],['100','× 18','× 3,7','× 3300']]}},
r`Cuanto mayor es la barrera, más sensible es la reacción a la temperatura. La famosa regla de «se duplica cada diez grados» corresponde a unos $53\ud{kJ/mol}$ y solo cerca de $25$ °C. No es una ley.`]},
{t:'Sacarla de una gráfica',p:[
{figura:grafica({x:[3.05,3.45],y:[-11,-5],ejeX:'1000/T (1/K)',ejeY:'ln k',titulo:'Gráfica de Arrhenius',series:[{f:x=>29-11.6*x+.0,color:'var(--c1)'}],marcas:[{x:3.10,y:29-11.6*3.10},{x:3.19,y:29-11.6*3.19},{x:3.30,y:29-11.6*3.30},{x:3.41,y:29-11.6*3.41}]}),pie:'Pendiente de −11 600 K: energía de activación de 96 kJ/mol.'},
r`Conviene medir en cuatro o cinco temperaturas repartidas en al menos $30$ grados. Un error de medio grado entre dos puntos separados $10$ grados cambia $E_a$ en un $5\ud{\%}$.`]}],
carrera:[
{t:'Teoría de colisiones',p:[
r`Para dos gases, el número de choques por segundo se calcula con la teoría cinética ([[F08.01]]). La parte que supera $E_a$ es $e^{-E_a/RT}$. Queda:`,
{f:r`k=P\,\sigma\sqrt{\frac{8k_BT}{\pi\mu}}\,N_A\,e^{-E_a/RT}`},
r`$\sigma$ es la sección de choque y $\mu$, la masa reducida. Sin $P$, el factor preexponencial sale cerca de $10^{11}\ud{L/(mol\,s)}$. Lo medido puede ser cien mil veces menor. $P$, el **factor estérico**, recoge que las moléculas tienen que llegar bien orientadas. Para dos átomos es casi $1$; para dos moléculas grandes, $10^{-5}$. En algunas pasa de $1$: el potasio atrapa al bromo a distancia lanzándole un electrón, como con un **arpón**.`]},
{t:'Qué significa de verdad Eₐ',p:[
r`Se define a partir de los datos: $E_a=RT^2\frac{\dd\ln k}{\dd T}$. Tolman demostró que es la diferencia entre la energía media de las moléculas que **reaccionan** y la media de todas. Por eso puede cambiar algo con la temperatura. En intervalos grandes se usa $k=AT^ne^{-E/RT}$, como en los modelos de combustión.`,
r`En una reacción de varios pasos, la energía aparente mezcla varias. Puede hasta ser **negativa**: la oxidación de NO con O_{2} va más despacio en caliente, porque un paso previo exotérmico se deshace ([[Q06.06]]).`]},
{t:'Cuando la recta se dobla',p:[
{lista:['**Enzimas**: por encima de unos 40 o 50 °C se despliegan y la velocidad cae ([[Q12.03]]).','**Difusión**: si la reacción es tan rápida que espera a que se encuentren las moléculas, manda la viscosidad del líquido, con 10 o 20 kJ/mol.','**Efecto túnel**: a temperaturas muy bajas, el hidrógeno atraviesa la barrera en vez de saltarla. La recta se aplana. Cambiar H por D frena la reacción mucho más de lo normal.','**Cambio de mecanismo**: dos rectas con distinta pendiente. Domina en caliente la de barrera más alta.']}]},
{t:'Predecir caducidades',p:[
r`En un ensayo **acelerado** se guarda un medicamento a $40$, $50$ y $60$ °C durante semanas y se extrapola a $25$. Ahorra años, pero arriesga: si a $60$ °C aparece otra reacción, la extrapolación engaña. Por eso las agencias exigen confirmar con datos reales a la temperatura de almacenamiento. El mismo cálculo se usa para la vida de una batería o de un aislante eléctrico.`]}]},
formulas:[
{n:'Arrhenius',f:r`k=A\,e^{-E_a/RT}`,d:r`$R=8,314\ud{J/(mol\,K)}$, con $E_a$ en J/mol y $T$ en kelvin.`},
{n:'Dos temperaturas',f:r`\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right)`,d:r`Sirve también para tiempos: $\frac{k_2}{k_1}=\frac{t_1}{t_2}$.`},
{n:'Directa e inversa',f:r`\Delta H=E_{a,dir}-E_{a,inv}`,d:'En un paso elemental.'}],
ejemplo:{t:'La leche fuera de la nevera',p:[
r`La leche pasteurizada se agria en $4,0\ud{h}$ a $28$ °C y en $48\ud{h}$ a $5$ °C. ¿Qué energía de activación tiene el proceso? ¿Cuánto aguantaría a $15$ °C?`,
{pasos:[
['Cociente de velocidades',r`$\frac{48}{4,0}=12$, y $\ln12=2,485$.`],
['Inversos',r`$\frac1{278,15}-\frac1{301,15}=2,746\cdot10^{-4}\ud{K^{-1}}$.`],
['Energía',r`$E_a=\frac{8,314\cdot2,485}{2,746\cdot10^{-4}}=75,2\ud{kJ/mol}$.`],
['A 15 °C',r`$\ln\frac{t}{4,0}=9049\cdot(\frac{1}{288,15}-\frac1{301,15})=1,356$, y $t=15,5\ud{h}$.`]]}],
fin:[r`No es una reacción, sino bacterias que crecen, pero su metabolismo sigue bastante bien la misma ley en este intervalo. A más de $40$ °C dejaría de cumplirse porque empiezan a morir.`],
comprueba:[['8.314[J/mol/K]*ln(12)/(1/278.15[K]-1/301.15[K])',75.2,'kJ/mol'],['4.0*exp(ln(12)*(1/288.15-1/301.15)/(1/278.15-1/301.15))',15.5,'']]},
ejercicios:[
{nivel:'base',p:r`Una reacción directa tiene $E_a=85\ud{kJ/mol}$ y $\Delta H=-40\ud{kJ/mol}$. ¿Qué energía de activación tiene la inversa?`,calc:'85[kJ/mol]+40[kJ/mol]',r:125,u:'kJ/mol',pista:'Desde los productos hay que subir más.',sol:r`$85+40=125\ud{kJ/mol}$.`},
{nivel:'base',p:r`Si una reacción se duplica cada $10$ °C, ¿cuántas veces más rápida es a $55$ que a $25$ °C?`,calc:'2^3',r:8,u:'',pista:'Tres saltos.',sol:r`$2^3=8$ veces.`},
{nivel:'intermedio',p:r`Con $E_a=60\ud{kJ/mol}$, ¿por cuánto se multiplica $k$ al pasar de $20$ a $40$ °C?`,calc:'exp(60000/8.314*(1/293.15-1/313.15))',r:4.82,u:'',pista:'Usa kelvin.',sol:r`$\frac{60\,000}{8,314}\cdot2,179\cdot10^{-4}=1,572$, y $e^{1,572}=4,82$.`},
{nivel:'intermedio',p:r`Una gráfica de $\ln k$ frente a $\frac1T$ tiene pendiente $-7200\ud{K}$. ¿Cuánto vale $E_a$?`,calc:'7200[K]*8.314[J/mol/K]',r:59.9,u:'kJ/mol',pista:r`Pendiente $=-\frac{E_a}{R}$.`,sol:r`$7200\cdot8,314=59\,860\ud{J/mol}=59,9\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`Un catalizador baja $E_a$ de $75$ a $50\ud{kJ/mol}$ a $298\ud{K}$ sin cambiar $A$. ¿Por cuánto se multiplica la velocidad?`,calc:'exp(25000/(8.314*298))',r:24100,u:'',pista:r`$e^{\Delta E/RT}$.`,sol:r`$e^{10,09}=24\,100$, unas veinticuatro mil veces.`},
{nivel:'carrera',p:r`Dos reacciones paralelas tienen el mismo $A$ y energías de $70$ y $80\ud{kJ/mol}$. ¿Qué relación hay entre sus velocidades a $500\ud{K}$?`,calc:'exp(10000/(8.314*500))',r:11.1,u:'',pista:'Solo importa la diferencia.',sol:r`$e^{2,406}=11,1$. A $300\ud{K}$ sería $55$: el frío hace más **selectiva** la reacción.`}],
errores:[
['Usar grados Celsius en la fórmula','El cociente sale disparatado. Siempre kelvin.'],
['Creer que mucha energía de activación significa mucho calor de reacción','Son cosas independientes.'],
['Tomar la regla de los diez grados como ley','Depende de la barrera y de la temperatura de partida.']],
test:[
['base','La energía de activación es…',['el calor que desprende la reacción','la energía mínima para que un choque sea eficaz','la energía de los productos'],1,'Es la altura de la barrera.'],
['base','Al subir 10 °C, lo que más crece es…',['la masa de las moléculas','el número total de choques entre ellas','la fracción de choques con energía suficiente'],2,'Los choques aumentan solo un 2 %.'],
['base','Una reacción muy exotérmica…',['puede ser muy lenta','es siempre rápida','no tiene energía de activación'],0,'El calor no dice nada de la barrera.'],
['intermedio','¿Qué reacción nota más un cambio de temperatura?',['La de menor energía de activación','La que tiene más entalpía','La de mayor energía de activación'],2,'La exponencial cambia más.'],
['intermedio',r`En una gráfica de $\ln k$ frente a $1/T$, la pendiente da…`,[r`$-E_a/R$`,r`$\Delta H$`,r`$\ln A$`],0,r`El corte es $\ln A$.`],
['intermedio','¿Qué unidades tiene A?',['Ninguna','Las de la constante de velocidad','Las de la energía'],1,'La exponencial no tiene unidades.'],
['carrera','Un factor estérico de 10⁻⁵ indica que…',['la orientación importa mucho','la barrera es altísima','casi no hay choques entre las moléculas del gas'],0,'Pocos choques llegan bien colocados.'],
['carrera','Una energía de activación aparente negativa es posible si…',['la reacción es endotérmica','se usa un catalizador muy bueno','hay un equilibrio previo exotérmico'],2,'Al calentar, el intermedio se deshace.'],
['carrera','El efecto túnel se nota sobre todo con…',['átomos pesados en caliente','hidrógeno a baja temperatura','moléculas grandes en disolución'],1,'Cuanto más ligera la partícula, más probable.']],
resumen:['Solo reaccionan los choques con energía y orientación suficientes.','La constante crece de forma exponencial con la temperatura.','La pendiente de ln k frente a 1/T da la energía de activación.','Extrapolar es arriesgado si cambia el mecanismo.'],
fuentes:[['OpenStax · Química 2ed, 12.5 Teoría de colisiones',OS+'12-5-teoria-de-colisiones'],['Wikipedia · Ecuación de Arrhenius',wiki('Ecuación de Arrhenius')],['Wikipedia · Energía de activación',wiki('Energía de activación')]]
})

ampliar('Q06.06',{
minutos:55,
pregunta:'¿Qué pasa realmente entre los reactivos y los productos?',
clave:r`Casi nunca ocurre todo de una vez. Que choquen tres o cuatro moléculas a la vez y bien colocadas es rarísimo. La reacción va por **pasos elementales** sencillos y pasa por **intermedios** que se forman y se gastan. El paso más lento marca el ritmo. Un mecanismo es una hipótesis: puede descartarse con datos, pero nunca demostrarse del todo.`,
objetivos:['Distinguir paso elemental, intermedio y estado de transición.','Deducir la ley de velocidad con el paso lento.','Aplicar el preequilibrio y el estado estacionario.','Entender las reacciones en cadena.'],
requiere:['Q06.04','Q06.05'],
abre:['Q06.07','Q06.10','Q10.10','Q12.03','Q13.09'],
matematicas:[
{t:'Despejar una concentración',p:[
r`Si algo se forma a ritmo $k_1[A]$ y desaparece a ritmo $k_2[I]+k_3[I]$, y las dos cosas se igualan, $k_1[A]=(k_2+k_3)[I]$. Entonces $[I]=\frac{k_1[A]}{k_2+k_3}$. Es una regla de tres con letras.`]},
{t:'Quedarse con el término grande',p:[
r`En $\frac{ab}{c+d}$, si $c$ es cien veces mayor que $d$, se puede escribir $\frac{ab}{c}$ con un error del $1\ud{\%}$. Mirar los casos extremos es la mejor forma de entender una fórmula larga.`]}],
niveles:{
base:[
{t:'Pasos elementales',p:[
r`Un **paso elemental** ocurre tal como se escribe: esas moléculas chocan y salen esas otras. En ellos, y solo en ellos, el orden sí es el coeficiente.`,
{tabla:{cab:['Paso','Moléculas que chocan','Velocidad'],filas:[['A → productos','Una: se rompe o se reordena','k[A]'],['A + B → productos','Dos: lo más común','k[A][B]'],['A + B + M → productos + M','Tres: raro, en gases','k[A][B][M]']]}},
r`El ozono de la estratosfera se destruye así, en dos pasos: Cl + O_{3} → ClO + O_{2} y ClO + O → Cl + O_{2}. Al sumarlos queda O_{3} + O → $2$ O_{2}. El **ClO** se forma y se gasta: es un **intermedio**. El **Cl** entra y vuelve a salir: es un **catalizador**. Un solo átomo destruye miles de moléculas de ozono ([[Q13.09]]).`]},
{t:'El cuello de botella',p:[
r`En una mudanza con una cadena de personas, las cajas llegan al ritmo de la más lenta. Con las reacciones ocurre lo mismo: el paso con menor velocidad es el **determinante**. Para la reacción NO_{2} + CO → NO + CO_{2}, por debajo de $225$ °C se mide $v=k[NO_2]^2$. El CO no aparece. La explicación es que hay dos pasos:`,
{lista:['Lento: NO_{2} + NO_{2} → NO_{3} + NO.','Rápido: NO_{3} + CO → NO_{2} + CO_{2}.']},
r`El CO llega cuando lo difícil ya está hecho. Poner más no acelera nada. Es una lección práctica: en una fábrica, invertir en el paso que no limita es tirar el dinero. Primero hay que averiguar dónde está el atasco.`]}],
intermedio:[
{t:'Las dos condiciones',p:[
r`Un mecanismo propuesto tiene que cumplir dos cosas: que sus pasos **sumen** la ecuación global y que su ley de velocidad **coincida** con la medida. Si falla una, se descarta. Si cumple las dos, sigue vivo, pero puede haber otro que también las cumpla. Para decidir se buscan los intermedios con espectroscopía, se marcan átomos con isótopos ([[Q05.09]]) o se cambia el disolvente.`]},
{t:'Un equilibrio rápido delante',p:[
r`Para $2NO+O_2\to2NO_2$ se mide $v=k[NO]^2[O_2]$. Tres moléculas chocando a la vez no convence. Otra opción es:`,
{lista:[r`Rápido y reversible: $2NO\rightleftharpoons N_2O_2$, con $K=\frac{[N_2O_2]}{[NO]^2}$.`,r`Lento: N_{2}O_{2} + O_{2} → $2$ NO_{2}, con $v=k_2[N_2O_2][O_2]$.`]},
r`Un intermedio no se puede dejar en la ley, porque no se controla. Se despeja con el equilibrio: $v=k_2K[NO]^2[O_2]$. Cuadra. Y explica algo muy raro: la reacción va más **despacio** al calentar. El equilibrio previo es exotérmico, y en caliente hay menos N_{2}O_{2}. La energía aparente es $E_{a,2}+\Delta H_1<0$.`]}],
carrera:[
{t:'El estado estacionario',p:[
r`Cuando no hay un paso claramente más lento se supone que el intermedio es tan reactivo que siempre hay muy poco y su cantidad casi no cambia: $\frac{\dd[I]}{\dd t}\approx0$. Para $A\rightleftharpoons I$ ($k_1$, $k_{-1}$) e $I+B\to P$ ($k_2$):`,
{f:r`[I]=\frac{k_1[A]}{k_{-1}+k_2[B]}\;\Rightarrow\;v=\frac{k_1k_2[A][B]}{k_{-1}+k_2[B]}`},
{lista:[r`Si $k_{-1}\gg k_2[B]$: $v=\frac{k_1k_2}{k_{-1}}[A][B]$, el preequilibrio.`,r`Si $k_2[B]\gg k_{-1}$: $v=k_1[A]$, limita el primer paso.`]},
{figura:grafica({x:[0,10],y:[0,1.05],ejeX:'[B] (en unidades de k₋₁/k₂)',ejeY:'v / k₁[A]',titulo:'De orden uno a orden cero en B',series:[{f:b=>b/(1+b)}],marcas:[{x:1,y:.5,texto:'mitad de camino'}]}),pie:'El orden en B cambia de uno a cero al aumentar su concentración.'},
r`La sustitución S_{N}1 en química orgánica y las enzimas tienen exactamente esta forma ([[Q10.10]], [[Q12.03]]).`]},
{t:'Lindemann: descomponerse a solas',p:[
r`¿Cómo puede romperse sola una molécula si necesita energía y nadie se la da? Lindemann propuso en 1921 que la recibe en un choque: $A+M\rightleftharpoons A^*+M$ y $A^*\to P$. Resulta $k_{ap}=\frac{k_1k_2[M]}{k_{-1}[M]+k_2}$. A presión alta, orden uno. A presión baja faltan choques y pasa a orden dos. Se comprobó con el ciclopropano, y la versión moderna, la teoría **RRKM**, cuenta además en cuántas vibraciones se reparte la energía.`]},
{t:'Reacciones en cadena',p:[
r`Un radical reacciona y deja otro radical, que sigue. En H_{2} + Br_{2}:`,
{tabla:{cab:['Etapa','Paso','Radicales'],filas:[['Iniciación','Br_{2} → 2 Br·','Aparecen'],['Propagación','Br· + H_{2} → HBr + H·','Se mantienen'],['Propagación','H· + Br_{2} → HBr + Br·','Se mantienen'],['Inhibición','H· + HBr → H_{2} + Br·','Se mantienen'],['Terminación','2 Br· → Br_{2}','Desaparecen']]}},
r`El estado estacionario para los radicales da la ley de Bodenstein ([[Q06.04]]). Por cada radical inicial se forman muchas moléculas de producto. Con hidrógeno y oxígeno hay además pasos de **ramificación**, como H· + O_{2} → OH· + O:, donde de un radical salen dos. Si se producen más deprisa de lo que se pierden en las paredes, la mezcla **explota**. Por eso hay presiones a las que explota y otras, por encima y por debajo, a las que no.`,
r`Los antioxidantes de los alimentos y del plástico hacen lo contrario: atrapan radicales y cortan la cadena ([[Q10.12]]).`]}]},
formulas:[
{n:'Preequilibrio',f:r`v=k_2K_1[A][B]`,d:r`Con $E_{ap}=E_{a,2}+\Delta H_1$.`},
{n:'Estado estacionario',f:r`\frac{\dd[I]}{\dd t}\approx0`,d:'Para intermedios muy reactivos, tras un breve arranque.'},
{n:'Un intermedio reversible',f:r`v=\frac{k_1k_2[A][B]}{k_{-1}+k_2[B]}`,d:'Reúne los dos casos límite.'},
{n:'Longitud de cadena',f:r`\nu=\frac{v_{\text{propagación}}}{v_{\text{iniciación}}}`,d:'Moléculas de producto por cada radical inicial.'}],
ejemplo:{t:'¿Sirve la aproximación?',p:[
r`Un intermedio se forma con $k_1=0,020\ud{s^{-1}}$, vuelve atrás con $k_{-1}=5,0\ud{s^{-1}}$ y reacciona con $B$ ($k_2=100\ud{L/(mol\,s)}$). Con $[A]=0,10$ y $[B]=0,20\ud{M}$, calcula la velocidad exacta y las dos aproximadas.`,
{pasos:[
['Comparar',r`$k_2[B]=20\ud{s^{-1}}$ frente a $k_{-1}=5,0$. Limita sobre todo el primer paso.`],
['Estado estacionario',r`$v=\frac{0,020\cdot0,10\cdot20}{5,0+20}=1,60\cdot10^{-3}\ud{M/s}$.`],
['Suponiendo que limita el primero',r`$v=0,020\cdot0,10=2,0\cdot10^{-3}$: un $25\ud{\%}$ de más.`],
['Suponiendo preequilibrio',r`$\frac{0,020\cdot100}{5,0}\cdot0,10\cdot0,20=8,0\cdot10^{-3}$: cinco veces de más.`]]}],
fin:[r`Hay $\frac{0,0020}{25}=8\cdot10^{-5}\ud{M}$ de intermedio, un $0,08\ud{\%}$ de lo que hay de $A$. La hipótesis de que es escaso se cumple.`],
comprueba:[['0.020*0.10*100*0.20/(5.0+100*0.20)',.0016,''],['0.020*100/5.0*0.10*0.20',.008,'']]},
ejercicios:[
{nivel:'base',p:r`Un paso elemental $2A+B\to C$ tiene $k=3,0\ud{L^2/(mol^2\,s)}$. Con $[A]=0,20$ y $[B]=0,50\ud{M}$, ¿cuánto vale $v$, en M/s?`,calc:'3.0*0.20^2*0.50',r:.06,u:'',pista:'En un paso elemental, orden y coeficiente coinciden.',sol:r`$3,0\cdot0,040\cdot0,50=0,06\ud{M/s}$.`},
{nivel:'base',p:r`Una cadena tiene pasos que tardan $2$, $45$ y $3\ud{ms}$ por molécula, uno detrás de otro. ¿Qué porcentaje del tiempo se va en el paso lento?`,calc:'100*45/(2+45+3)',r:90,u:'',pista:'Suma los tiempos.',sol:r`$\frac{45}{50}=90\ud{\%}$. Acelerar los otros apenas ayuda.`},
{nivel:'intermedio',p:r`En un preequilibrio, $K=0,040\ud{L/mol}$ y $k_2=25\ud{L/(mol\,s)}$. ¿Qué constante observada, en L²/(mol²·s), se mide?`,calc:'0.040*25',r:1,u:'',pista:r`$k=k_2K$.`,sol:r`$25\cdot0,040=1\ud{L^2/(mol^2\,s)}$.`},
{nivel:'intermedio',p:r`El paso lento tiene $E_a=30\ud{kJ/mol}$ y el equilibrio previo, $\Delta H=-37$. ¿Qué energía aparente resulta?`,calc:'30[kJ/mol]-37[kJ/mol]',r:-7,u:'kJ/mol',pista:'Se suman.',sol:r`$30-37=-7\ud{kJ/mol}$: va más lenta en caliente.`},
{nivel:'carrera',p:r`Con $k_{-1}=8,0\ud{s^{-1}}$ y $k_2=40\ud{L/(mol\,s)}$, ¿qué $[B]$ hace que la velocidad sea el $90\ud{\%}$ de la máxima, en mol/L?`,calc:'9*8.0/40',r:1.8,u:'',pista:r`$\frac{k_2[B]}{k_{-1}+k_2[B]}=0,90$.`,sol:r`$k_2[B]=9k_{-1}=72$, y $[B]=1,8\ud{mol/L}$.`},
{nivel:'carrera',p:r`En Lindemann, $k_1=2,0\ud{L/(mol\,s)}$, $k_{-1}=1,0\cdot10^{6}$ y $k_2=5,0\cdot10^{3}\ud{s^{-1}}$. ¿Cuánto vale $k_{ap}$ con $[M]=0,0050\ud{M}$, en s⁻¹?`,calc:'2.0*5.0e3*0.0050/(1.0e6*0.0050+5.0e3)',r:.005,u:'',pista:'Sustituye.',sol:r`$\frac{50}{5000+5000}=0,005\ud{s^{-1}}$, la mitad del valor a presión alta.`}],
errores:[
['Confundir intermedio con estado de transición','El intermedio está en un valle y puede detectarse. El otro está en la cima y dura lo que una vibración.'],
['Dejar un intermedio en la ley de velocidad final','Hay que expresarlo con sustancias que se puedan medir.'],
['Decir que un mecanismo está demostrado porque cuadra','Otros pueden dar la misma ley.']],
test:[
['base','Una sustancia que se forma y se gasta dentro del mecanismo es…',['un intermedio','un catalizador','un producto'],0,'No sale en la ecuación global.'],
['base','La velocidad global la marca…',['el primer paso siempre','el último','el paso más lento'],2,'Es el cuello de botella.'],
['base','¿En qué caso el orden es igual al coeficiente?',['En todas las reacciones','En los pasos elementales','En las exotérmicas'],1,'Porque describen el choque.'],
['intermedio','Los pasos de un mecanismo deben sumar…',['la ley de velocidad','la energía de activación','la ecuación global'],2,'Es la primera condición.'],
['intermedio','Si el CO no aparece en la ley de velocidad, seguramente…',['reacciona después del paso lento','no reacciona nunca','es el catalizador de la reacción'],0,'Entra cuando ya no importa.'],
['intermedio','¿Qué puede hacer un dato experimental con un mecanismo?',['Demostrarlo','Descartarlo','Ajustarlo por tanteo'],1,'Que cuadre no lo prueba.'],
['carrera','El estado estacionario supone que la concentración del intermedio…',['es exactamente cero','crece de forma constante','apenas cambia'],2,'Se forma y se gasta al mismo ritmo.'],
['carrera','Según Lindemann, a presión muy baja una descomposición es de orden…',['cero','dos','uno'],1,'Limitan los choques que activan.'],
['carrera','¿Qué provoca la explosión del hidrógeno con el oxígeno?',['Los pasos de ramificación','Los pasos de terminación','La gran masa del oxígeno'],0,'De un radical salen dos.']],
resumen:['Las reacciones avanzan por pasos elementales sencillos.','El paso lento decide la ley de velocidad.','El preequilibrio y el estado estacionario eliminan los intermedios.','En las cadenas, cada radical deja otro que sigue.'],
fuentes:[['OpenStax · Química 2ed, 12.6 Mecanismos de reacción',OS+'12-6-mecanismos-de-reaccion'],['Wikipedia · Mecanismo de reacción',wiki('Mecanismo de reacción')],['Wikipedia · Cinética química',wiki('Cinética química')]]
})

ampliar('Q06.07',{
minutos:50,
pregunta:'¿Cómo puede algo acelerar una reacción sin gastarse?',
clave:r`Ofreciendo **otro camino** con una barrera más baja. El catalizador participa de verdad: forma enlaces con los reactivos y luego los suelta, así que al final vuelve a estar como al principio. Adelanta la llegada al equilibrio, pero no lo mueve. Nueve de cada diez productos químicos pasan por alguno.`,
objetivos:['Explicar qué hace y qué no hace un catalizador.','Comparar catálisis homogénea, heterogénea y enzimática.','Calcular números y frecuencias de recambio.','Entender el principio de Sabatier y la desactivación.'],
requiere:['Q06.05','Q06.06'],
abre:['Q06.09','Q09.12','Q12.03','Q13.08'],
matematicas:[
{t:'Cuentas por segundo',p:[
r`Si $0,010\ud{mol}$ de catalizador fabrican $50\ud{mol}$ en $2$ horas, cada uno ha hecho $5000$ ciclos en $7200\ud{s}$: $0,69$ por segundo. Es como contar cuántos cafés hace cada camarero por minuto.`]}],
niveles:{
base:[
{t:'Un atajo',p:[
r`Para cruzar una sierra se puede subir al puerto o usar un túnel. Los pueblos están a la misma altura en los dos casos, pero por el túnel se llega antes y pasan más coches. El catalizador es el túnel.`,
{figura:esquema({alto:225,titulo:'Con y sin catalizador',piezas:[
['linea',50,195,530,195,{color:'var(--tinta)'}],['linea',50,195,50,15,{color:'var(--tinta)'}],
['trazo','M70 130 L130 130 C200 130 215 35 275 35 C335 35 345 165 410 165 L490 165',{color:'var(--c1)'}],
['trazo','M130 130 C160 130 170 88 200 88 C230 88 235 116 265 116 C295 116 300 92 325 92 C360 92 365 165 410 165',{color:'var(--c2)',raya:true}],
['texto',395,50,'sin catalizador',{color:'var(--c1)'}],['texto',265,142,'con catalizador',{color:'var(--c2)'}],['texto',95,118,'reactivos'],['texto',455,154,'productos'],['texto',290,214,'avance de la reacción']]}),pie:'El camino nuevo suele tener más pasos, con barreras pequeñas y algún intermedio. Los extremos no se mueven.'},
r`El agua oxigenada dura meses en el bote. Sobre una herida burbujea al instante: la **catalasa** de la sangre la descompone en agua y oxígeno. Un trocito de MnO_{2} hace lo mismo, y se puede recuperar y usar otra vez.`]},
{t:'Lo que no puede hacer',p:[
{lista:[r`No cambia $\Delta H$ ni $\Delta G$: los extremos son los mismos.`,'No mueve el equilibrio: acelera igual la ida y la vuelta.','No consigue que ocurra algo desfavorable.']},
r`Lo que sí puede es elegir **cuál** de varios productos se forma, si baja más una barrera que otra. Esa **selectividad** suele importar más que la rapidez. Del etanol sale etileno sobre alúmina y acetaldehído sobre cobre. Menos subproductos significa menos separación, menos energía y menos residuos ([[Q05.10]]).`]}],
intermedio:[
{t:'Tres familias',p:[
{tabla:{cab:['Tipo','Ejemplo','Ventaja','Inconveniente'],filas:[['Homogénea: misma fase','H^{+} en la esterificación, complejos de rodio','Todos los centros iguales, muy selectiva','Cuesta separarlo del producto'],['Heterogénea: superficie sólida','Hierro en el amoniaco, platino en el coche','Se separa sola y aguanta calor','Los centros son distintos y difíciles de estudiar'],['Enzimática','Catalasa, lactasa','Rapidísima y selectiva a 37 °C','Se estropea con calor, pH o disolventes']]}},
r`En el **catalizador del coche**, unos gramos de Pt, Pd y Rh repartidos en partículas de nanómetros sobre un panal de cerámica convierten CO, NO y gasolina sin quemar en CO_{2}, N_{2} y agua. No funciona hasta unos $250$ °C: por eso los primeros minutos de un trayecto son los que más contaminan.`]},
{t:'Contar ciclos',p:[
{f:r`TON=\frac{n_{\text{producto}}}{n_{\text{centros activos}}},\qquad TOF=\frac{TON}{t}`},
r`El **número de recambio** (TON) dice cuánto trabaja antes de morir. La **frecuencia** (TOF), a qué ritmo. Un catalizador industrial bueno da de $0,01$ a $100$ ciclos por segundo durante años. La catalasa llega a millones por segundo.`]},
{t:'Autocatálisis',p:[
r`A veces el catalizador es un **producto**. El permanganato con ácido oxálico tarda en decolorarse al principio y después se acelera, porque el Mn^{2+} que se forma cataliza la reacción. Algo parecido pasa con un rumor o una epidemia: cuantos más lo tienen, más deprisa se extiende. La concentración dibuja una S: despacio, deprisa y otra vez despacio cuando se acaba el reactivo.`]}],
carrera:[
{t:'Catálisis ácida y básica',p:[
r`Un H^{+} pegado al oxígeno de un carbonilo hace al carbono más positivo y más fácil de atacar ([[Q10.07]]). Hay dos variantes. En la **específica**, el protón se pone en un equilibrio previo y la velocidad solo depende del pH. En la **general**, el protón pasa en el propio paso lento, y cuenta cada ácido presente, también el del tampón: $k_{ap}=k_0+k_H[H^+]+\sum k_{HA}[HA]$. Se distinguen cambiando la concentración del tampón a pH fijo.`]},
{t:'El principio de Sabatier',p:[
r`El reactivo tiene que unirse al catalizador, pero no demasiado. Si se une poco, no se activa. Si se une mucho, no se suelta y bloquea el centro. Lo mejor está en medio. Al dibujar la actividad frente a la energía de adsorción sale un **volcán**: en la síntesis de amoniaco, el rutenio y el hierro están cerca de la cima; el molibdeno agarra demasiado el nitrógeno y el cobalto, poco.`,
{figura:grafica({x:[-3,3],y:[-6,1],ejeX:'fuerza de unión relativa (débil → fuerte)',ejeY:'actividad (escala log)',titulo:'Curva de volcán',series:[{puntos:[[-3,-5.4],[0,0],[3,-5.4]]}],marcas:[{x:0,y:0,texto:'óptimo'},{x:-1.6,y:-2.9,color:'var(--c2)'},{x:1.6,y:-2.9,color:'var(--c2)'}]}),pie:'Esquema cualitativo. A la izquierda el reactivo no se activa; a la derecha no se suelta. Las energías de adsorción se calculan hoy con ordenador (ver Q06.11).'},
r`La regla viene de que las energías de los distintos intermedios suben y bajan juntas. Cuando se consigue romper esa ligadura, como hacen las enzimas con su bolsillo tridimensional, se puede superar la cima.`]},
{t:'Difusión en los poros',p:[
r`Los catalizadores son granos porosos con cientos de metros cuadrados por gramo. Si la reacción es muy rápida, el reactivo se gasta antes de llegar al centro del grano y el interior no trabaja. El **módulo de Thiele** compara reacción y difusión, $\phi=L\sqrt{k/D}$, y la **eficacia** de una lámina es $\eta=\frac{\tanh\phi}{\phi}$. Con $\phi=5$, solo se aprovecha un $20\ud{\%}$. Una señal delatora es que la energía de activación medida baja a la mitad.`]},
{t:'Cómo muere un catalizador',p:[
{lista:['**Veneno**: el azufre o el plomo se pegan para siempre. Por eso la gasolina ya no lleva plomo.','**Coque**: carbón que tapa los poros. Se quema y se recupera; en el craqueo, cada pocos segundos.','**Sinterización**: con calor, las partículas se funden entre sí y pierden superficie.','**Lixiviación**: el metal se disuelve y se va con el producto.']},
r`Un **promotor** hace lo contrario: un poco de potasio en el hierro multiplica la actividad en la síntesis de amoniaco.`]}]},
formulas:[
{n:'Efecto de bajar la barrera',f:r`\frac{k_{cat}}{k}=e^{(E_a-E_{a,cat})/RT}`,d:r`Con el mismo factor $A$.`},
{n:'Número de recambio',f:r`TON=\frac{n_{producto}}{n_{centros}}`,d:'Ciclos por centro activo. Sin unidades.'},
{n:'Frecuencia de recambio',f:r`TOF=\frac{TON}{t}`,d:r`En $\ud{s^{-1}}$ o $\ud{h^{-1}}$.`},
{n:'Eficacia de una lámina porosa',f:r`\eta=\frac{\tanh\phi}{\phi},\quad\phi=L\sqrt{\frac kD}`,d:r`$L$: medio espesor. Reacción de orden uno.`}],
ejemplo:{t:'Comparar dos catalizadores del agua oxigenada',p:[
r`Sin catalizador, $E_a=75\ud{kJ/mol}$. Con yoduro, $56$. Con catalasa, $23$. Si $A$ fuera igual, ¿cuánto se acelera la reacción a $298\ud{K}$?`,
{pasos:[
['RT',r`$8,314\cdot298=2478\ud{J/mol}$.`],
['Yoduro',r`$e^{19\,000/2478}=e^{7,67}=2140$ veces.`],
['Catalasa',r`$e^{52\,000/2478}=e^{20,98}=1,3\cdot10^{9}$ veces.`]]}],
fin:[r`Son estimaciones: en la realidad $A$ también cambia, y mucho. Pero el orden de magnitud explica que un trozo de patata cruda, que contiene catalasa, haga espuma en agua oxigenada en segundos.`],
comprueba:[['exp(19000/(8.314*298))',2140,''],['exp(52000/(8.314*298))',1.304e9,'']]},
ejercicios:[
{nivel:'base',p:r`Con $0,0020\ud{mol}$ de catalizador se obtienen $30\ud{mol}$ de producto. ¿Cuánto vale el TON?`,calc:'30/0.0020',r:15000,u:'',pista:'Producto entre catalizador.',sol:r`$\frac{30}{0,0020}=15000$ ciclos.`},
{nivel:'base',p:r`Si esos $15\,000$ ciclos se hacen en $5,0\ud{h}$, ¿cuál es la frecuencia en ciclos por segundo?`,calc:'15000/(5.0[h])',r:.833,u:'1/s',pista:'Pasa a segundos.',sol:r`$\frac{15\,000}{18\,000}=0,833\ud{s^{-1}}$.`},
{nivel:'intermedio',p:r`Un catalizador acelera $500$ veces una reacción a $350\ud{K}$. ¿Cuánto ha bajado la barrera, con igual $A$?`,calc:'8.314[J/mol/K]*350[K]*ln(500)',r:18.08,u:'kJ/mol',pista:r`$\Delta E=RT\ln500$.`,sol:r`$2910\cdot6,215=18,08\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`Un catalizador baja la barrera directa de $120$ a $80\ud{kJ/mol}$. Si $\Delta H=-50$, ¿qué barrera tiene ahora la inversa?`,calc:'80[kJ/mol]+50[kJ/mol]',r:130,u:'kJ/mol',pista:'Los extremos no cambian.',sol:r`$80+50=130\ud{kJ/mol}$. Antes era $170$: baja lo mismo.`},
{nivel:'carrera',p:r`Una lámina porosa de medio espesor $1,0\ud{mm}$ tiene $k=0,040\ud{s^{-1}}$ y $D=1,0\cdot10^{-9}\ud{m^2/s}$. ¿Cuánto vale el módulo de Thiele?`,calc:'1.0[mm]*sqrt(0.040[1/s]/1.0e-9[m^2/s])',r:6.32,u:'',pista:r`$\phi=L\sqrt{k/D}$.`,sol:r`$10^{-3}\cdot\sqrt{4,0\cdot10^{7}}=6,32$. La eficacia es de un $16\ud{\%}$: conviene un grano más fino.`},
{nivel:'carrera',p:r`Un metal repartido en esferas de $2,0\ud{nm}$ se sinteriza hasta $8,0\ud{nm}$ conservando la masa. ¿Qué porcentaje de la superficie queda?`,calc:'100*2.0/8.0',r:25,u:'',pista:r`Superficie por masa: $\frac{6}{\rho d}$.`,sol:r`Es inversa al diámetro: $\frac{2,0}{8,0}=25\ud{\%}$.`}],
errores:[
['Decir que el catalizador no participa','Participa y se regenera. Por eso puede envenenarse.'],
['Creer que aumenta el rendimiento de equilibrio','Solo hace que se llegue antes.'],
['Dar un TON contando todo el metal','En una partícula, los átomos del interior no trabajan.']],
test:[
['base','Un catalizador acelera la reacción porque…',['da energía a las moléculas','abre un camino con menor barrera','sube la temperatura'],1,'El calor de reacción no cambia.'],
['base','Al acabar la reacción, el catalizador…',['se ha gastado','se ha convertido en producto','vuelve a estar como al principio'],2,'Se regenera en cada ciclo.'],
['base','¿Qué no cambia nunca un catalizador?',['El equilibrio','La velocidad','El camino de reacción'],0,'Acelera los dos sentidos por igual.'],
['intermedio','El hierro sólido en la síntesis de NH_{3} es un catalizador…',['homogéneo','enzimático','heterogéneo'],2,'Está en otra fase que los gases.'],
['intermedio','¿Por qué contamina más el coche recién arrancado?',['Porque el catalizador está frío','Porque el motor gasta menos combustible','Porque el platino se evapora'],0,'Hasta unos 250 °C apenas trabaja.'],
['intermedio','En una reacción autocatalítica, la velocidad…',['es constante','sube al principio y luego baja','baja desde el primer momento'],1,'Un producto actúa de catalizador.'],
['carrera','Según Sabatier, la unión al catalizador debe ser…',['intermedia','lo más fuerte posible','casi nula para que el producto salga bien'],0,'Es la cima del volcán.'],
['carrera','Un módulo de Thiele grande indica que…',['el catalizador está envenenado','la reacción es de orden cero','el interior del grano casi no trabaja'],2,'El reactivo se gasta antes de llegar.'],
['carrera','La sinterización reduce la actividad porque…',['añade azufre a la superficie','disminuye la superficie del metal','disuelve el metal en el producto'],1,'Las partículas se juntan y crecen.']],
resumen:['El catalizador abre un camino de menor barrera y se regenera.','No cambia el equilibrio ni el calor de reacción.','TON mide cuánto trabaja; TOF, a qué ritmo.','La unión ideal al reactivo es intermedia.'],
fuentes:[['OpenStax · Química 2ed, 12.7 Catálisis',OS+'12-7-catalisis'],['Wikipedia · Catálisis',wiki('Catálisis')],['Wikipedia · Energía de activación',wiki('Energía de activación')]]
})

ampliar('Q06.08',{
minutos:55,
pregunta:'¿Se puede calcular una velocidad sin mezclar nada en el laboratorio?',
clave:r`Casi. La teoría del **estado de transición** mira la cima de la barrera, donde los enlaces viejos están a medio romper y los nuevos a medio formar. Supone que esa configuración está en equilibrio con los reactivos y cuenta cuántas cruzan por segundo. Resultado: la velocidad depende de una energía de **Gibbs** de activación, con su parte de entalpía y su parte de entropía.`,
objetivos:['Describir el complejo activado y la coordenada de reacción.','Usar la ecuación de Eyring.','Interpretar la entropía de activación.','Predecir efectos isotópicos y de estructura.'],
requiere:['Q06.02','Q06.05','Q06.06'],
abre:['Q06.11','Q10.10','Q12.03'],
matematicas:[
{t:'Punto de silla',p:[
r`En una silla de montar, a lo largo del caballo se está en el punto más **bajo**, y a lo ancho, en el más **alto**. Un puerto de montaña es igual: es lo más alto del camino y lo más bajo de la cresta. Matemáticamente, las primeras derivadas son cero y las segundas tienen un signo distinto en una sola dirección.`]},
{t:'Partir una exponencial',p:[
r`$e^{-(H-TS)/RT}=e^{S/R}\cdot e^{-H/RT}$, porque sumar en el exponente es multiplicar. La primera parte no depende de la temperatura; la segunda, sí.`]}],
niveles:{
base:[
{t:'El puerto de montaña',p:[
r`Entre dos valles hay muchas rutas. La que usa casi todo el mundo pasa por el puerto más bajo. En una reacción, los valles son los reactivos y los productos, y el paisaje es la energía para cada posición de los átomos. El punto más alto del mejor camino es el **estado de transición**, que se marca con una doble cruz: $\ddagger$.`,
r`Ahí nada es estable. En la reacción OH^{−} + CH_{3}Br → CH_{3}OH + Br^{−}, el carbono tiene a la vez un enlace a medio hacer con el O y otro a medio deshacer con el Br, en lados opuestos, y los tres H quedan en un plano, como un paraguas en el instante en que el viento le da la vuelta. Dura unos $10^{-13}\ud{s}$, lo que una vibración. No se puede guardar en un frasco.`]},
{t:'No es un intermedio',p:[
{tabla:{cab:['','Estado de transición','Intermedio'],filas:[['Dónde está','En una cima','En un valle, aunque sea alto'],['Enlaces','A medias','Completos'],['Vida','Una vibración','De nanosegundos a horas'],['¿Se detecta?','Solo de forma indirecta o con láseres de femtosegundos','Sí, con espectroscopía']]}},
r`Una reacción de dos pasos tiene dos cimas y un valle entre ellas. Decide la cima **más alta** contando desde los reactivos.`]},
{t:'El postulado de Hammond',p:[
r`Si un paso es muy exotérmico, su cima llega pronto y se parece a los reactivos. Si es endotérmico, llega tarde y se parece a los productos. Es útil porque no podemos ver la cima, pero sí conocemos los extremos: lo que estabilice a un producto parecido a ella hará más rápida la reacción.`]}],
intermedio:[
{t:'La ecuación de Eyring',p:[
r`Henry Eyring, y a la vez Meredith Evans y Michael Polanyi, llegaron en 1935 a esto:`,
{f:r`k=\frac{k_BT}{h}\,e^{-\Delta G^\ddagger/RT}`},
r`$\frac{k_BT}{h}$ vale $6,2\cdot10^{12}\ud{s^{-1}}$ a $25$ °C: es el ritmo máximo, si no hubiera barrera. Todo lo demás está en $\Delta G^\ddagger$. Esta tabla da una intuición valiosa:`,
{tabla:{cab:['ΔG‡ (kJ/mol)','Vida media a 25 °C','Se nota como…'],filas:[['40','1,1 µs','Instantánea'],['70','0,21 s','Un parpadeo'],['87','3 min','Hacer un café'],['100','10 h','Una noche'],['120','4 años','Un producto estable en el estante']]}},
r`Cada $5,7\ud{kJ/mol}$ de más a temperatura ambiente la hacen **diez veces** más lenta. Es menos que un enlace de hidrógeno.`]},
{t:'Entalpía y entropía de activación',p:[
r`$\Delta G^\ddagger=\Delta H^\ddagger-T\Delta S^\ddagger$. Al dibujar $\ln\frac kT$ frente a $\frac1T$, la pendiente es $-\frac{\Delta H^\ddagger}{R}$ y el corte, $23,76+\frac{\Delta S^\ddagger}{R}$. En disolución, $E_a=\Delta H^\ddagger+RT$, apenas $2,5\ud{kJ/mol}$ de diferencia.`,
r`La **entropía de activación** cuenta cómo de ordenada es la cima:`,
{lista:['Muy negativa (−100 J/(mol·K)): dos moléculas se unen y pierden libertad. Típica de S_{N}2 o Diels-Alder.','Cerca de cero o positiva: una molécula se está partiendo. Típica de S_{N}1.']},
r`Es una pista barata del mecanismo: basta medir a varias temperaturas.`]}],
carrera:[
{t:'De dónde sale',p:[
r`Se supone un equilibrio entre reactivos y complejo activado, $K^\ddagger=\frac{[X^\ddagger]}{[A][B]}$. En la cima, una de las vibraciones ya no es vibración, sino el movimiento hacia los productos, con frecuencia $\nu$. Su función de partición es $\frac{k_BT}{h\nu}$ ([[F08.05]]), y al multiplicar por el ritmo de paso, $\nu$, desaparece. Queda $\frac{k_BT}{h}$, igual para todas las reacciones. Con funciones de partición:`,
{f:r`k=\kappa\,\frac{k_BT}{h}\,\frac{q^\ddagger}{q_Aq_B}\,e^{-\Delta E_0/RT}`},
r`Con las geometrías y las frecuencias calculadas por ordenador ([[Q06.11]]) se obtiene $k$ sin experimento. Un error de $4\ud{kJ/mol}$ en la barrera ya supone un factor $5$: ese es el listón que intenta alcanzar la química cuántica.`]},
{t:'Dónde falla',p:[
{lista:['**Se vuelve atrás**: algunas moléculas cruzan la cima y rebotan. El coeficiente de transmisión κ baja de 1.','**Túnel**: el hidrógeno cruza por debajo. κ sube por encima de 1.','**Sin equilibrio**: si la reacción es tan rápida que gasta las moléculas energéticas antes de reponerlas.','**Sin barrera**: al juntarse dos radicales no hay cima clara. Se busca el cuello de botella de entropía (teoría variacional).']}]},
{t:'El efecto isotópico',p:[
r`Un enlace C–D vibra más despacio que uno C–H y parte de una energía de punto cero más baja ([[Q11.05]]). Si ese enlace se rompe en el paso lento, el deuterado tiene más barrera. La diferencia ronda $\frac12hc(\tilde\nu_H-\tilde\nu_D)N_A$. Con $2900$ y $2130\ud{cm^{-1}}$ salen $4,6\ud{kJ/mol}$ y un cociente $\frac{k_H}{k_D}=6,4$ a $25$ °C.`,
r`Si al cambiar H por D no pasa nada, ese enlace no se rompe en el paso lento. Es una de las pruebas más limpias que existen. Hay ya un medicamento, la deutetrabenazina, aprobado en 2017, que lleva deuterio para que el hígado tarde más en eliminarlo.`]},
{t:'Relaciones lineales de energía libre',p:[
r`Hammett descubrió en 1937 que el efecto de un sustituyente del benceno en una reacción se traslada a otras: $\log_{10}\frac{k}{k_0}=\rho\sigma$. $\sigma$ describe al sustituyente, y $\rho$, lo sensible que es la reacción. Si $\rho>0$, en la cima se acumula carga negativa. Si $\rho<0$, positiva. Con un puñado de medidas se sabe qué cargas aparecen en algo que dura $10^{-13}\ud{s}$.`]}]},
formulas:[
{n:'Eyring',f:r`k=\frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}`,d:r`En $\ud{s^{-1}}$ para orden uno. Con dos moléculas, estado estándar $1\ud{mol/L}$.`},
{n:'Barrera a partir de k',f:r`\Delta G^\ddagger=RT\ln\frac{k_BT}{hk}`,d:'La cuenta más usada.'},
{n:'Relación con Arrhenius',f:r`E_a=\Delta H^\ddagger+RT`,d:'En disolución y en reacciones de una molécula.'},
{n:'Hammett',f:r`\log_{10}\frac{k}{k_0}=\rho\sigma`,d:r`$\sigma$: sustituyente. $\rho$: reacción.`}],
ejemplo:{t:'Pasar de una vida media a una barrera',p:[
r`Un compuesto se transforma con una vida media de $2,0\ud{h}$ a $37$ °C. ¿Qué $\Delta G^\ddagger$ tiene? Si $\Delta H^\ddagger=95,0\ud{kJ/mol}$, ¿cuánto vale $\Delta S^\ddagger$?`,
{pasos:[
['Constante',r`$k=\frac{0,693}{7200}=9,63\cdot10^{-5}\ud{s^{-1}}$.`],
['Ritmo máximo',r`$\frac{k_BT}{h}=6,46\cdot10^{12}\ud{s^{-1}}$ a $310,15\ud{K}$.`],
['Barrera',r`$2,579\cdot\ln(6,71\cdot10^{16})=2,579\cdot38,75=99,9\ud{kJ/mol}$.`],
['Entropía',r`$\frac{95,0-99,9}{310,15}=-15,9\ud{J/(mol\,K)}$.`]]}],
fin:[r`Casi nula: apunta a una reorganización de una sola molécula con un estado algo más rígido, no al encuentro de dos.`],
comprueba:[['8.314[J/mol/K]*310.15[K]*ln(1.380649e-23[J/K]*310.15[K]*7200[s]/(6.62607e-34[J*s]*ln(2)))',99.93,'kJ/mol'],['(95.0-99.93)*1000/310.15',-15.9,'']]},
ejercicios:[
{nivel:'base',p:r`Un perfil tiene reactivos en $0$, una cima en $60$, un intermedio en $35$ y otra cima en $75\ud{kJ/mol}$. ¿Qué barrera efectiva decide la velocidad?`,calc:'75[kJ/mol]-0[kJ/mol]',r:75,u:'kJ/mol',pista:'La cima más alta desde los reactivos.',sol:r`$75\ud{kJ/mol}$, aunque el segundo paso por separado solo suba $40$.`},
{nivel:'base',p:r`Con el dato de que $5,7\ud{kJ/mol}$ multiplican la velocidad por diez, ¿cuántos kJ/mol hacen falta para multiplicarla por mil?`,calc:'5.7*3',r:17.1,u:'',pista:'Mil son tres dieces.',sol:r`$3\cdot5,7=17,1\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`Calcula $\frac{k_BT}{h}$ a $400\ud{K}$ en $\ud{s^{-1}}$ y divídelo entre $10^{12}$.`,calc:'1.380649e-23*400/6.62607e-34/1e12',r:8.33,u:'',pista:r`$k_B=1,381\cdot10^{-23}$, $h=6,626\cdot10^{-34}$.`,sol:r`$8,33\cdot10^{12}\ud{s^{-1}}$: $8,33$.`},
{nivel:'intermedio',p:r`¿Qué constante, en s⁻¹, tiene una reacción con $\Delta G^\ddagger=90,0\ud{kJ/mol}$ a $298\ud{K}$? Da el resultado multiplicado por $1000$.`,calc:'1000*1.380649e-23*298/6.62607e-34*exp(-90000/(8.314*298))',r:1.04,u:'',pista:'Sustituye en Eyring.',sol:r`$6,21\cdot10^{12}\cdot e^{-36,33}=1,04\cdot10^{-3}\ud{s^{-1}}$. Vida media de unos $11$ minutos.`},
{nivel:'carrera',p:r`Con $\Delta H^\ddagger=60,0\ud{kJ/mol}$ y $\Delta S^\ddagger=-120\ud{J/(mol\,K)}$, ¿cuánto vale $\Delta G^\ddagger$ a $350\ud{K}$?`,calc:'60.0[kJ/mol]+350[K]*120[J/mol/K]',r:102,u:'kJ/mol',pista:'Resta una entropía negativa.',sol:r`$60,0+42,0=102\ud{kJ/mol}$. La entropía pone casi la mitad.`},
{nivel:'carrera',p:r`Una reacción con $\rho=-4,5$ recibe un metoxilo con $\sigma^+=-0,78$. ¿Por cuánto se multiplica la velocidad?`,calc:'exp(ln(10)*4.5*0.78)',r:3240,u:'',pista:r`$10^{\rho\sigma}$.`,sol:r`$10^{3,51}=3240$ veces. En la cima hay carga positiva y el metoxilo la reparte.`}],
errores:[
['Hablar del estado de transición como de una molécula','No es una especie que se pueda aislar.'],
['Comparar barreras a distinta temperatura','La energía de Gibbs de activación cambia con T por el término de entropía.'],
['Fijarse solo en la primera cima','Decide la más alta respecto al punto de partida.']],
test:[
['base','El estado de transición está…',['en un valle entre dos pasos','en la cima del camino de reacción','en los productos'],1,'Es el punto más alto de la ruta más baja.'],
['base','¿Qué tiene un intermedio que no tiene el estado de transición?',['Un tiempo de vida medible','Más energía que los reactivos','Átomos de los dos reactivos'],0,'Está en un mínimo.'],
['base','Según Hammond, en un paso muy exotérmico la cima se parece a…',['los productos','un sólido cristalino','los reactivos'],2,'Llega pronto.'],
['intermedio',r`Con $\Delta G^\ddagger=120\ud{kJ/mol}$ a 25 °C, un compuesto…`,['desaparece en segundos','aguanta años','hierve'],1,'Vida media de unos cuatro años.'],
['intermedio','Una entropía de activación muy negativa sugiere que…',['una molécula se parte en dos','la reacción es explosiva','dos moléculas se unen en la cima'],2,'Se pierde libertad de movimiento.'],
['intermedio',r`$\frac{k_BT}{h}$ representa…`,['el ritmo sin barrera','la energía de la cima','el número de moléculas'],0,'Unos 6·10¹² pasos por segundo a 25 °C.'],
['carrera',r`Si $k_H/k_D=6$, el enlace C–H…`,['no interviene en absoluto','es más débil en el producto','se rompe en el paso lento'],2,'Es un efecto isotópico primario.'],
['carrera',r`Un $\rho$ de Hammett positivo indica que en la cima hay…`,['más carga negativa','más carga positiva','un radical'],0,'La ayudan los grupos que retiran electrones.'],
['carrera','El coeficiente de transmisión puede pasar de uno por…',['los rebotes en la cima','el efecto túnel','un error al medir la temperatura'],1,'Se cruza sin llegar arriba.']],
resumen:['La cima del mejor camino es el estado de transición.','Eyring une velocidad y energía de Gibbs de activación.','La entropía de activación delata si se juntan o se separan moléculas.','Isótopos y sustituyentes permiten retratar algo que nadie ha visto quieto.'],
fuentes:[['Wikipedia · Teoría del estado de transición',wiki('Teoría del estado de transición')],['Wikipedia · Ecuación de Eyring',wiki('Ecuación de Eyring')],['OpenStax · Química 2ed, 12.5 Teoría de colisiones',OS+'12-5-teoria-de-colisiones']]
})

ampliar('Q06.09',{
minutos:50,
pregunta:'¿Cómo limpia el agua un filtro de carbón activo?',
clave:r`Atrapando moléculas en su **superficie**. Un gramo de carbón activo tiene por dentro unos mil metros cuadrados, como cuatro pistas de tenis. Eso es **adsorción**, con d: quedarse pegado por fuera. La cantidad que se pega depende de la presión o de la concentración, y llega un momento en que ya no quedan sitios libres.`,
objetivos:['Diferenciar adsorción física y química.','Usar las isotermas de Langmuir y Freundlich.','Medir una superficie con BET.','Escribir la velocidad de una reacción en superficie.'],
requiere:['Q06.07','Q03.10'],
abre:['Q11.03','Q13.04','Q13.07'],
matematicas:[
{t:'Una curva que se satura',p:[
r`$y=\frac{x}{1+x}$ empieza como $y\approx x$ y acaba acercándose a $1$. En $x=1$ vale la mitad. Con $x=9$, el $90\ud{\%}$; para el $99$ hace falta $x=99$. El último tramo es el más caro.`]},
{t:'Convertirla en recta',p:[
r`Si $q=\frac{q_mKp}{1+Kp}$, al dividir $p$ entre $q$ sale $\frac pq=\frac{1}{q_mK}+\frac{p}{q_m}$. Al dibujar $\frac pq$ frente a $p$, la pendiente es $\frac1{q_m}$.`]}],
niveles:{
base:[
{t:'La superficie es distinta',p:[
r`Un átomo del interior de un sólido está rodeado por todas partes. Uno de la superficie tiene enlaces sin usar. Por eso las superficies son más reactivas y atraen lo que pasa cerca. Partir un cubo de $1\ud{cm}$ en cubitos de $10\ud{nm}$ multiplica su superficie de $6\ud{cm^2}$ a $600\ud{m^2}$ con la misma masa.`,
r`No hay que confundir **ab**sorción, entrar en el volumen como el agua en una esponja, con **ad**sorción, quedarse en la superficie. Las bolsitas de gel de sílice de las cajas de zapatos **adsorben** la humedad. En urgencias se da carbón activo tras algunas intoxicaciones para que retenga la sustancia en el estómago. No sirve con alcohol ni con ácidos, que se quedan poco pegados.`]},
{t:'Pegarse flojo o fuerte',p:[
{tabla:{cab:['','Física','Química'],filas:[['Fuerza','Van der Waals','Enlace de verdad'],['Energía','5 a 40 kJ/mol','80 a 400 kJ/mol'],['Capas','Varias','Una sola'],['¿Se elige?','Se pega casi todo','Solo ciertos gases en ciertos sólidos'],['¿Se revierte?','Con un poco de vacío o calor','Difícil']]}},
r`El carbón activo trabaja con la primera. Se regenera calentándolo. El monóxido de carbono sobre platino, con la segunda. La adsorción siempre es exotérmica en la práctica: el gas pierde libertad, $\Delta S<0$, y solo sale a cuenta si $\Delta H<0$. Por eso se adsorbe mejor en **frío**.`]}],
intermedio:[
{t:'Langmuir: sitios de aparcamiento',p:[
r`Irving Langmuir supuso en 1918 una superficie con sitios iguales, donde cabe una molécula por sitio y no se molestan entre ellas. Es un aparcamiento: con pocos coches todos encuentran plaza enseguida, y cuando está casi lleno hay que dar muchas vueltas para ocupar la última. En equilibrio, llegan tantas como se van. La fracción ocupada $\theta$ cumple $k_ap(1-\theta)=k_d\theta$:`,
{f:r`\theta=\frac{Kp}{1+Kp}`},
{figura:grafica({x:[0,10],y:[0,1],ejeX:'presión (bar)',ejeY:'fracción ocupada',titulo:'Isotermas de Langmuir',series:[{f:p=>3*p/(1+3*p),nombre:'K = 3, frío'},{f:p=>.6*p/(1+.6*p),nombre:'K = 0,6'},{f:p=>.15*p/(1+.15*p),nombre:'K = 0,15, caliente'}],marcas:[{x:1.667,y:.5,texto:'p = 1/K'}]}),pie:'Al calentar baja K y se suelta el gas. Así se regeneran los filtros.'},
r`Si compiten dos gases, $\theta_A=\frac{K_Ap_A}{1+K_Ap_A+K_Bp_B}$. El CO se une a la hemoglobina unas $230$ veces más fuerte que el O_{2}: basta un $0,1\ud{\%}$ en el aire para quedarse con la mitad de los sitios.`]},
{t:'Freundlich: superficies reales',p:[
r`En un suelo o un carbón, los sitios no son iguales: primero se llenan los mejores. Funciona mejor una fórmula empírica, $q=K_Fc^{1/n}$, con $n$ entre $1$ y $10$. No se satura, así que falla con mucha concentración. Se usa para diseñar filtros de agua y para saber si un pesticida se quedará en la tierra o llegará al pozo ([[Q13.10]]).`]}],
carrera:[
{t:'BET: medir metros cuadrados',p:[
r`Para saber la superficie de un polvo se cuentan las moléculas que lo cubren. Se enfría a $77\ud{K}$ y se añade nitrógeno. Forma varias capas, y Brunauer, Emmett y Teller extendieron Langmuir a ese caso, con $x=\frac{p}{p_0}$:`,
{f:r`\frac{x}{v(1-x)}=\frac{1}{v_mC}+\frac{C-1}{v_mC}\,x`},
r`De la recta, entre $x=0,05$ y $0,30$, se saca $v_m$, el volumen de una sola capa. Cada N_{2} ocupa $0,162\ud{nm^2}$. Para materiales con poros más pequeños que $2\ud{nm}$, el modelo de capas no describe lo que pasa, que es un llenado. El número sirve para comparar, pero no es una superficie literal. Los sólidos **MOF** anuncian más de $7000\ud{m^2/g}$.`]},
{t:'Velocidad en una superficie',p:[
{tabla:{cab:['Mecanismo','Quién reacciona','Velocidad'],filas:[['Una molécula','A adsorbida',r`$k\theta_A$`],['Langmuir-Hinshelwood','A y B, las dos adsorbidas',r`$k\theta_A\theta_B$`],['Eley-Rideal','A adsorbida con B del gas',r`$k\theta_Ap_B$`]]}},
r`En el segundo caso, si sube mucho la presión de A, ocupa los sitios de B y la velocidad **baja**. Ocurre al oxidar CO sobre platino: con demasiado CO, la superficie se atasca. Es el motivo de que el catalizador del coche no arranque hasta que el calor despega parte del CO. Gerhard Ertl aclaró estos pasos uno a uno y recibió el Nobel en 2007.`]},
{t:'Calor isostérico',p:[
r`A un recubrimiento fijo, la presión necesaria cambia con la temperatura como en Clausius-Clapeyron ([[Q04.04]]): $\ln\frac{p_2}{p_1}=\frac{q_{st}}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)$. Si $q_{st}$ va bajando al llenarse, los sitios no son iguales o las moléculas se repelen. Para almacenar hidrógeno en un depósito se buscan unos $15$ a $20\ud{kJ/mol}$: suficiente para retenerlo y no tanto que cueste sacarlo.`]},
{t:'Ver la superficie',p:[
{lista:['**XPS**: rayos X que arrancan electrones. Dice qué elementos hay en los primeros nanómetros y con qué carga.','**LEED**: difracción de electrones lentos. Da el dibujo de los átomos de fuera.','**STM y AFM**: una punta recorre la superficie y la «palpa» átomo a átomo.','**Desorción programada**: se calienta poco a poco y se mira a qué temperatura se suelta cada cosa.']},
r`Casi todas exigen un vacío enorme. A $10^{-6}\ud{mbar}$, el gas residual cubre una superficie limpia en unos **segundos**. Hay que bajar a $10^{-10}$ para tener horas. El precio es que se estudia un cristal perfecto y vacío, y los catalizadores reales trabajan llenos de defectos y a muchos bares. Las técnicas más recientes intentan cerrar esa distancia mirando la superficie mientras funciona.`]}]},
formulas:[
{n:'Langmuir',f:r`\theta=\frac{Kp}{1+Kp},\qquad q=q_m\theta`,d:'Una capa, sitios iguales. En disolución, c en lugar de p.'},
{n:'Freundlich',f:r`q=K_Fc^{1/n}`,d:'Empírica, para sitios desiguales.'},
{n:'Superficie específica',f:r`S=\frac{n_mN_A\sigma}{m}`,d:r`$n_m$: moles de una capa. $\sigma=0,162\ud{nm^2}$ para N_{2}.`},
{n:'Dos gases que compiten',f:r`\theta_A=\frac{K_Ap_A}{1+K_Ap_A+K_Bp_B}`,d:'El que más se une desplaza al otro.'}],
ejemplo:{t:'La superficie de un carbón activo',p:[
r`Una capa completa de N_{2} sobre $0,100\ud{g}$ de carbón ocupa $24,0\ud{cm^3}$ medidos a $0$ °C y $1\ud{atm}$. ¿Qué superficie tiene por gramo?`,
{pasos:[
['Moles',r`$\frac{0,0240}{22,414}=1,071\cdot10^{-3}\ud{mol}$.`],
['Moléculas',r`$1,071\cdot10^{-3}\cdot6,022\cdot10^{23}=6,45\cdot10^{20}$.`],
['Área',r`$6,45\cdot10^{20}\cdot0,162\cdot10^{-18}=104,5\ud{m^2}$.`],
['Por gramo',r`$\frac{104,5}{0,100}=1045\ud{m^2/g}$.`]]}],
fin:[r`Si fuera una bola maciza de $0,1\ud{g}$, su superficie sería de poco más de $1\ud{cm^2}$. Casi todo está en poros de pocos nanómetros.`],
comprueba:[['24.0e-6[m^3]/22.414e-3[m^3/mol]*6.02214e23[1/mol]*0.162e-18[m^2]/0.100[g]',1045,'m^2/g']]},
ejercicios:[
{nivel:'base',p:r`Un cubo de $1,0\ud{cm}$ se parte en cubitos de $0,10\ud{mm}$. ¿Qué superficie total tienen?`,calc:'6*(1.0[cm])^3/0.10[mm]',r:600,u:'cm^2',pista:r`Superficie total: $6\frac{V}{a}$.`,sol:r`$6\cdot\frac{1,0}{0,010}=600\ud{cm^2}$, cien veces más.`},
{nivel:'base',p:r`Con $K=0,50\ud{bar^{-1}}$ y $p=6,0\ud{bar}$, ¿qué porcentaje de sitios está ocupado?`,calc:'100*0.50*6.0/(1+0.50*6.0)',r:75,u:'',pista:'Langmuir.',sol:r`$\frac{3,0}{4,0}=75\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Qué presión hace falta para llegar al $95\ud{\%}$ con $K=0,50\ud{bar^{-1}}$?`,calc:'0.95/0.05/(0.50[1/bar])',r:38,u:'bar',pista:r`$Kp=\frac{\theta}{1-\theta}$.`,sol:r`$Kp=19$ y $p=38\ud{bar}$.`},
{nivel:'intermedio',p:r`Un carbón sigue $q=25\,c^{0,40}$, con $q$ en mg/g y $c$ en mg/L. ¿Cuántos gramos hacen falta para bajar $1000\ud{L}$ de $10$ a $1,0\ud{mg/L}$, en equilibrio con el agua final?`,calc:'1000*(10-1.0)/25*1.0[g]',r:360,u:'g',pista:r`Con $c=1,0$, $q=25\ud{mg/g}$.`,sol:r`Hay que retirar $9000\ud{mg}$: $\frac{9000}{25}=360\ud{g}$.`},
{nivel:'carrera',p:r`Dos gases tienen $K_A=2,0$ y $K_B=20\ud{bar^{-1}}$, los dos a $0,50\ud{bar}$. ¿Qué porcentaje de sitios ocupa A?`,calc:'100*2.0*0.50/(1+2.0*0.50+20*0.50)',r:8.33,u:'',pista:'Usa la fórmula de competencia.',sol:r`$\frac{1,0}{1+1,0+10}=8,33\ud{\%}$. Solo, ocuparía el $50$.`},
{nivel:'carrera',p:r`Para el mismo recubrimiento hacen falta $1,0\ud{bar}$ a $273\ud{K}$ y $2,4$ a $298\ud{K}$. ¿Qué calor isostérico tiene?`,calc:'8.314[J/mol/K]*ln(2.4)/(1/273[K]-1/298[K])',r:23.7,u:'kJ/mol',pista:'Como Clausius-Clapeyron.',sol:r`$\frac{8,314\cdot0,8755}{3,073\cdot10^{-4}}=23,7\ud{kJ/mol}$: adsorción física.`}],
errores:[
['Escribir absorción por adsorción','La primera es en el volumen; la segunda, en la superficie.'],
['Creer que calentar ayuda a adsorber','Es exotérmica: al calentar se suelta. Puede ir más rápido, pero se retiene menos.'],
['Tomar la superficie BET de un sólido microporoso al pie de la letra','Es un índice para comparar.']],
test:[
['base','El carbón activo retiene mucho porque tiene…',['una superficie interna enorme','un pH muy alto','una temperatura baja'],0,'Unos mil metros cuadrados por gramo.'],
['base','La adsorción física se debe a…',['enlaces covalentes con el sólido','reacciones nucleares','fuerzas de Van der Waals'],2,'Es débil y reversible.'],
['base','Para regenerar un filtro de carbón se…',['enfría','calienta','comprime'],1,'Con calor se suelta lo adsorbido.'],
['intermedio',r`En Langmuir, cuando $p=1/K$ la ocupación es…`,['la mitad','completa','la décima parte'],0,r`$\frac{1}{1+1}$.`],
['intermedio','¿Qué no supone el modelo de Langmuir?',['Sitios iguales','Una molécula por sitio','Varias capas de gas una encima de otra'],2,'Eso lo añade BET.'],
['intermedio','El CO es peligroso porque…',['reacciona con el oxígeno del aire','gana la competición por los sitios de la hemoglobina','es más pesado que el aire'],1,'Se une unas 230 veces más fuerte.'],
['carrera','En Langmuir-Hinshelwood, demasiado A…',['frena la reacción','la acelera siempre','no tiene efecto'],0,'Ocupa los sitios que necesita B.'],
['carrera','El método BET usa normalmente…',['hidrógeno a 300 K','CO a presión alta','nitrógeno a 77 K'],2,'Cerca de su punto de ebullición.'],
['carrera','¿Por qué se estudian superficies en ultravacío?',['Para que no se oxiden los tornillos','Para que no se ensucien en segundos','Para que los electrones pesen menos'],1,'El gas residual las cubre enseguida.']],
resumen:['Adsorber es quedarse en la superficie; hace falta mucha superficie.','La física es débil y en varias capas; la química, fuerte y en una.','Langmuir se satura; Freundlich describe sitios desiguales.','En superficies, demasiado de un reactivo puede frenar la reacción.'],
fuentes:[['Wikipedia · Adsorción',wiki('Adsorción')],['Wikipedia · Ecuación de Langmuir',wiki('Ecuación de Langmuir')],['Wikipedia · Teoría BET',wiki('Teoría BET')]]
})

ampliar('Q06.10',{
minutos:55,
pregunta:'¿Por qué unas reacciones necesitan luz y no les basta con calor?',
clave:r`Un fotón visible lleva tanta energía como el calor de un horno a decenas de miles de grados, pero se la da a **una sola** molécula y a un solo electrón. La molécula excitada es otra: tiene otra forma, otra acidez y otra reactividad. A partir de ahí hay una carrera entre emitir luz, calentarse o reaccionar, y gana el camino más rápido.`,
objetivos:['Calcular la energía de un mol de fotones.','Leer un diagrama de Jablonski.','Definir y combinar rendimientos cuánticos.','Aplicar Stern-Volmer y conocer usos reales.'],
requiere:['Q01.04','Q03.07','Q06.06'],
abre:['Q11.04','Q12.08','Q13.09'],
matematicas:[
{t:'Reparto entre caminos que compiten',p:[
r`Si un estado puede irse por tres caminos con constantes $k_1$, $k_2$ y $k_3$, la parte que va por el primero es $\frac{k_1}{k_1+k_2+k_3}$. Y vive de media $\frac{1}{k_1+k_2+k_3}$. Como tres grifos vaciando un depósito.`]}],
niveles:{
base:[
{t:'Lo que trae un fotón',p:[
{f:r`E=\frac{N_Ahc}{\lambda}=\frac{119\,600\ud{kJ\,nm/mol}}{\lambda}`},
{tabla:{cab:['Luz','λ (nm)','Energía (kJ/mol)','Puede…'],filas:[['Infrarroja','1000','120','Calentar'],['Roja','700','171','Mover la fotosíntesis'],['Azul','450','266','Endurecer un empaste dental'],['Ultravioleta B','300','399','Romper enlaces C–C: quemar la piel']]}},
r`A $25$ °C, la energía térmica media es de $2,5\ud{kJ/mol}$. Para que la luz haga algo tiene que ser **absorbida**: si atraviesa la muestra, no pasa nada. Y cada fotón afecta a una molécula. Por eso una luz roja muy intensa puede no hacer lo que consigue una azul muy tenue.`,
r`También explica las botellas oscuras. El vidrio marrón de la cerveza o de algunos medicamentos detiene la luz azul y ultravioleta. En una botella transparente al sol, esa luz rompe compuestos del lúpulo y en minutos aparece un olor a mofeta. No es el calor: pasa igual en la nevera de un bar con un fluorescente dentro.`]},
{t:'Ejemplos cercanos',p:[
r`Hay reacciones con luz por todas partes, y casi todas empiezan igual: un electrón sube, un enlace se debilita y la molécula aprovecha ese instante para cambiar.`,
{lista:['La **vista** empieza cuando un fotón endereza un doble enlace del retinal, en una billonésima parte de segundo.','La **fotosíntesis** usa luz para sacar electrones del agua ([[Q12.08]]).','La piel fabrica **vitamina D** rompiendo un anillo con UV-B.','Las **cremas solares** absorben el ultravioleta y lo convierten en calor sin romperse.','La ropa **pierde color** al sol: los tintes reaccionan con oxígeno excitado, y por eso conviene tenderla del revés.']}]}],
intermedio:[
{t:'El diagrama de Jablonski',p:[
r`Lo normal es que los electrones de una molécula vayan emparejados: es un estado **singlete**, S_{0}. Al absorber luz pasa a S_{1}, también con espines opuestos. Si un espín se da la vuelta, el estado es **triplete**, T_{1}.`,
{figura:esquema({alto:285,titulo:'Diagrama de Jablonski',piezas:[
['linea',40,250,360,250,{color:'var(--tinta)',grosor:3}],['texto',22,255,'S_{0}'],
['linea',40,100,250,100,{color:'var(--tinta)',grosor:3}],['texto',22,105,'S_{1}'],['linea',40,85,250,85],['linea',40,70,250,70],
['linea',400,150,530,150,{color:'var(--tinta)',grosor:3}],['texto',546,155,'T_{1}'],['linea',400,135,530,135],['linea',400,120,530,120],
['flecha',80,248,80,72,'',{color:'var(--c4)'}],['texto',118,200,'absorción',{color:'var(--c4)'}],
['flecha',130,72,130,98,'',{color:'var(--tinta)'}],['texto',150,56,'relajación (ps)'],
['flecha',220,102,220,248,'',{color:'var(--c1)'}],['texto',285,175,'fluorescencia (ns)',{color:'var(--c1)'}],
['flecha',252,100,398,122,'',{color:'var(--c2)'}],['texto',330,92,'cruce entre sistemas',{color:'var(--c2)'}],
['flecha',440,152,350,246,'',{color:'var(--c3)'}],['texto',478,215,'fosforescencia (ms a h)',{color:'var(--c3)'}]]}),pie:'Las líneas finas son niveles de vibración. Lo que se pierde por el camino acaba en calor.'},
{lista:['La **fluorescencia** sale siempre desde el nivel más bajo de S_{1} (regla de Kasha) y con menos energía que la absorbida: más hacia el rojo. Un rotulador amarillo absorbe azul y emite verde.','La **fosforescencia** obliga a un cambio de espín, casi prohibido. Por eso es lenta: las estrellas del techo de una habitación infantil brillan durante horas.']}]},
{t:'Rendimiento cuántico',p:[
{f:r`\Phi=\frac{\text{moléculas que hacen algo}}{\text{fotones absorbidos}}`},
r`Entre todos los caminos suman $1$. La fluoresceína tiene $0,92$: casi todo es luz. El ADN, $0,0001$: convierte el ultravioleta en calor en menos de una billonésima de segundo y así se protege. Un rendimiento bajo no es malo por sí mismo: depende de lo que se busque. Si el producto es un radical que pone en marcha una cadena, $\Phi$ de productos puede llegar a un millón. Es el caso del H_{2} con Cl_{2}, que explota con un flash.`]}],
carrera:[
{t:'Tiempos de vida y Stern-Volmer',p:[
r`$\tau=\frac{1}{k_f+k_{nr}}$ y $\Phi_f=k_f\tau$. Si se añade una sustancia $Q$ que apaga la emisión al chocar:`,
{f:r`\frac{I_0}{I}=1+k_q\tau_0[Q]`},
r`Con un tiempo de vida conocido se obtiene $k_q$. Si sale cerca de $10^{10}\ud{L/(mol\,s)}$, cada choque apaga: es el límite de la difusión. Los sensores de oxígeno disuelto funcionan así, con un complejo de rutenio que brilla menos cuanto más O_{2} hay.`]},
{t:'Pasarse la energía',p:[
r`Una molécula excitada puede ceder su energía a otra cercana sin emitir un fotón. En el mecanismo de **Förster** (FRET), $E=\frac{1}{1+(r/R_0)^6}$, con $R_0$ de $3$ a $6\ud{nm}$. La sexta potencia lo convierte en una regla molecular: se marcan dos puntos de una proteína y se sabe si se acercan. El de **Dexter** intercambia electrones, necesita contacto y sirve para llegar a tripletes que no se alcanzan bien con luz directa.`,
r`Así se produce el **oxígeno singlete**, muy oxidante, a partir de un colorante. La terapia fotodinámica lo usa para matar células de un tumor donde se ilumina, y solo ahí.`]},
{t:'Reacciones que en la oscuridad no van',p:[
r`Los orbitales del estado excitado tienen otra simetría. Dos alquenos no se unen en un anillo de cuatro con calor, y sí con luz. No es cuestión de energía, porque el calor también podría darla, sino de que las partes positivas y negativas de los orbitales encajen: lo explican las reglas de **Woodward y Hoffmann** ([[Q10.11]]). Dos timinas vecinas del ADN hacen exactamente eso con el UV-B, y si la reparación falla queda una mutación. La **catálisis fotorredox** usa luz visible para que un complejo ceda o robe electrones en condiciones suaves.`]},
{t:'Medir la luz',p:[
r`Un **actinómetro** es una reacción de rendimiento conocido. El ferrioxalato de potasio pasa a Fe^{2+} con $\Phi=1,25$ a $254\ud{nm}$. Contando el hierro formado se sabe cuántos fotones entraron. Un error habitual es dividir entre los fotones que salen de la lámpara y no entre los **absorbidos**: hay que descontar los que atraviesan la muestra: se absorbe la fracción $1-10^{-A}$ ([[Q11.04]]). Con una absorbancia de $0,30$, la mitad pasa de largo. También se usan **fotodiodos** calibrados, más cómodos, que se comparan de vez en cuando con el actinómetro químico para saber que no han envejecido.`]}]},
formulas:[
{n:'Energía de un mol de fotones',f:r`E=\frac{N_Ahc}{\lambda}`,d:r`Con $\lambda$ en nm: $\frac{119\,600}{\lambda}\ud{kJ/mol}$.`},
{n:'Rendimiento cuántico',f:r`\Phi_i=\frac{k_i}{\sum k}`,d:'Desde un mismo estado excitado.'},
{n:'Stern-Volmer',f:r`\frac{I_0}{I}=\frac{\tau_0}{\tau}=1+k_q\tau_0[Q]`,d:'Para apagado por choques.'},
{n:'FRET',f:r`E=\frac{1}{1+(r/R_0)^6}`,d:r`A $r=R_0$, la mitad.`}],
ejemplo:{t:'Un LED para endurecer resina',p:[
r`Un LED de $450\ud{nm}$ entrega $1,2\ud{W}$ a una resina que absorbe el $60\ud{\%}$. El iniciador da radicales con $\Phi=0,30$. ¿Cuántos micromoles de iniciador se rompen en $20\ud{s}$?`,
{pasos:[
['Energía por mol',r`$\frac{119\,627}{450}=265,8\ud{kJ/mol}$.`],
['Fotones que llegan',r`$\frac{1,2\cdot20}{265\,800}=90,3\ud{μmol}$.`],
['Absorbidos',r`$0,60\cdot90,3=54,2\ud{μmol}$.`],
['Iniciador roto',r`$0,30\cdot54,2=16,3\ud{μmol}$.`]]}],
fin:[r`Cada radical une después cientos o miles de monómeros. Por eso el dentista endurece un empaste en $20$ segundos con una luz que apenas calienta.`],
comprueba:[['1.2[W]*20[s]*450[nm]/(6.02214e23[1/mol]*6.62607e-34[J*s]*2.99792e8[m/s])*0.60*0.30',16.25e-6,'mol']]},
ejercicios:[
{nivel:'base',p:r`¿Qué energía tiene un mol de fotones de $550\ud{nm}$?`,calc:'119627/550*1[kJ/mol]',r:217.5,u:'kJ/mol',pista:r`$\frac{119\,627}{\lambda}$.`,sol:r`$\frac{119\,627}{550}=217,5\ud{kJ/mol}$.`},
{nivel:'base',p:r`El enlace O=O del ozono se rompe con unos $390\ud{kJ/mol}$ para dar oxígeno excitado. ¿Qué longitud de onda máxima sirve?`,calc:'119627/390*1[nm]',r:307,u:'nm',pista:'Despeja λ.',sol:r`$\frac{119\,627}{390}=307\ud{nm}$: ultravioleta B.`},
{nivel:'intermedio',p:r`Un colorante tiene $k_f=2,0\cdot10^{8}$ y $k_{nr}=3,0\cdot10^{8}\ud{s^{-1}}$. ¿Cuánto vale su rendimiento de fluorescencia?`,calc:'2.0/(2.0+3.0)',r:.4,u:'',pista:'Su parte del total.',sol:r`$\frac{2,0}{5,0}=0,4$.`},
{nivel:'intermedio',p:r`¿Y su tiempo de vida?`,calc:'1/(5.0e8[1/s])',r:2,u:'ns',pista:'Inverso de la suma.',sol:r`$\frac{1}{5,0\cdot10^{8}}=2\ud{ns}$.`},
{nivel:'carrera',p:r`Una emisión cae a la tercera parte con $[Q]=0,020\ud{M}$ y $\tau_0=10\ud{ns}$. ¿Cuánto vale $k_q$, en L/(mol·s), dividido entre $10^{9}$?`,calc:'(3-1)/(10e-9*0.020)/1e9',r:10,u:'',pista:r`$\frac{I_0}{I}-1=k_q\tau_0[Q]$.`,sol:r`$\frac{2}{2,0\cdot10^{-10}}=1,0\cdot10^{10}$: $10$. Está en el límite de la difusión.`},
{nivel:'carrera',p:r`Con $R_0=5,0\ud{nm}$ se mide un $20\ud{\%}$ de transferencia FRET. ¿A qué distancia están los marcadores?`,calc:'5.0[nm]*exp(ln(1/0.20-1)/6)',r:6.3,u:'nm',pista:r`$\left(\frac{r}{R_0}\right)^6=\frac1E-1$.`,sol:r`$5,0\cdot4^{1/6}=5,0\cdot1,26=6,3\ud{nm}$.`}],
errores:[
['Pensar que más intensidad compensa una longitud de onda larga','Con luz normal, cada molécula absorbe un fotón. O basta su energía o no.'],
['Confundir fluorescencia con reflejo','El color emitido no está en la luz que llega: sale con menos energía.'],
['Calcular el rendimiento con los fotones que llegan','Se divide entre los absorbidos.']],
test:[
['base','¿Qué luz lleva más energía por fotón?',['La roja','La infrarroja','La ultravioleta'],2,'A menor longitud de onda, más energía.'],
['base','Para que la luz provoque una reacción tiene que…',['ser absorbida','reflejarse','atravesar la muestra'],0,'Si no se absorbe, no deja energía.'],
['base','La luz de un rotulador fluorescente tiene, respecto a la absorbida, …',['más energía','menos energía','la misma siempre'],1,'Parte se pierde en calor.'],
['intermedio','La fosforescencia es lenta porque…',['la molécula pesa mucho','hace falta otro fotón','exige cambiar un espín'],2,'De triplete a singlete.'],
['intermedio','Los rendimientos cuánticos de todos los caminos suman…',['uno','cien moléculas','depende de la intensidad de la lámpara'],0,'Cada fotón absorbido va a algún sitio.'],
['intermedio','Un rendimiento de productos de 10⁵ indica…',['un error de medida','una reacción en cadena','fosforescencia'],1,'Un fotón arranca muchas reacciones.'],
['carrera','FRET sirve de regla molecular porque depende de…',[r`$r^{-6}$`,r`$r^{2}$`,r`$e^{r}$, que crece sin parar`],0,'Es muy sensible cerca de la distancia característica.'],
['carrera','En Stern-Volmer, la pendiente es…',[r`$\Phi/\tau$`,r`$k_f$`,r`$k_q\tau_0$`],2,'Más vida, más ocasiones de chocar.'],
['carrera','El ADN resiste al ultravioleta porque su estado excitado…',['no absorbe esa luz','se relaja a calor muy deprisa','emite toda la luz'],1,'En menos de un picosegundo.']],
resumen:['Cada fotón absorbido excita una molécula.','El estado excitado se va por luz, calor, triplete o reacción.','El rendimiento cuántico es la parte de cada camino.','Apagado y FRET convierten la luz en un instrumento de medida.'],
fuentes:[['Wikipedia · Fotoquímica',wiki('Fotoquímica')],['Wikipedia · Diagrama de Jablonski',wiki('Diagrama de Jablonski')],['Wikipedia · Rendimiento cuántico',wiki('Rendimiento cuántico')],['Wikipedia · Fluorescencia',wiki('Fluorescencia')]]
})

ampliar('Q06.11',{
minutos:60,
pregunta:'¿Cómo se diseña una molécula en un ordenador antes de fabricarla?',
clave:r`Resolviendo de forma aproximada la ecuación de Schrödinger para sus electrones. No hay solución exacta con más de uno, así que todo consiste en elegir una aproximación que se pueda pagar. De la energía salen la forma, las vibraciones, los colores y las barreras. El resultado siempre tiene un error, y saber **cuánto** es parte del trabajo.`,
objetivos:['Explicar las aproximaciones básicas.','Comparar campos de fuerza, Hartree-Fock, DFT y métodos correlacionados.','Elegir base y método según el problema.','Reconocer resultados poco fiables.'],
requiere:['Q01.05','Q03.07','Q06.08'],
abre:['Q12.11','Q13.01'],
matematicas:[
{t:'El principio variacional',p:[
r`Se prueba una función con números ajustables y se calcula su energía. Siempre sale **igual o mayor** que la verdadera. Así que basta con mover los números para bajarla todo lo posible. Es como buscar el fondo de un valle a ciegas: si se baja, se mejora.`]},
{t:'Crecer con una potencia',p:[
r`Si el coste es proporcional a $N^4$, doblar la molécula lo multiplica por $2^4=16$. Con $N^7$, por $128$. Con $N$, por $2$.`]}],
niveles:{
base:[
{t:'Dos formas de imaginar una molécula',p:[
r`**Bolas y muelles**. Cada átomo es una bola y cada enlace, un muelle con su longitud y su dureza. Se añaden cargas y fuerzas de Van der Waals. Es un **campo de fuerza**: rapidísimo, maneja un millón de átomos y sirve para ver moverse una proteína. No sabe nada de electrones, así que no puede romper un enlace.`,
r`**Electrones y núcleos**. Se calcula dónde están los electrones. Es mucho más caro, pero de ahí sale todo: colores, reacciones, imanes. Lo hacen los métodos de la **química cuántica**.`]},
{t:'Qué se obtiene',p:[
{lista:['La **geometría**: se mueven los átomos hasta que ninguna fuerza tira de ellos.','Las **vibraciones**, que se comparan con el infrarrojo medido ([[Q11.05]]).','La **energía de una reacción** y la altura de su barrera.','El **color** y los desplazamientos de RMN.','Cómo encaja un fármaco en una proteína.']},
r`Un portátil calcula hoy la forma del agua en un segundo y la de la aspirina en unos minutos. Aun así, el ordenador contesta siempre, también cuando la pregunta está mal hecha. Por eso se empieza por comprobar el método con una molécula parecida cuyo dato se conozca.`]}],
intermedio:[
{t:'Las aproximaciones',p:[
{pasos:[
['Born-Oppenheimer','El protón pesa 1836 veces más que el electrón. Se dejan los núcleos quietos y se resuelven los electrones para esa posición.'],
['Orbitales','La función de todos los electrones se construye con funciones de uno solo, combinadas en un determinante de Slater, que cambia de signo al intercambiar dos (Pauli).'],
['Base','Cada orbital es una suma de funciones conocidas, casi siempre gaussianas porque se integran fácil.']]},
r`Bases como **6-31G(d)** o **def2-TZVP** dicen cuántas funciones se usan y si se dejan deformar (*polarización*). Una base pequeña es un dibujo con cuatro lápices. Con más colores mejora, pero nunca pasa del límite del método.`]},
{t:'Hartree-Fock',p:[
r`Cada electrón se mueve en el campo **medio** de los demás. Como ese campo depende de los propios orbitales, se repite hasta que no cambia: es el ciclo **autoconsistente** (SCF). Recoge el $99\ud{\%}$ de la energía total. Parece mucho, pero lo que interesa en química son diferencias muy pequeñas. El $1\ud{\%}$ que falta, la **correlación**, viene de que los electrones se esquivan. En el agua son $970\ud{kJ/mol}$, más que un enlace. Hartree-Fock ni siquiera predice que la molécula F_{2} sea estable.`]}],
carrera:[
{t:'La densidad en vez de la función de onda',p:[
r`Hohenberg y Kohn demostraron en 1964 que la energía del estado fundamental depende solo de la **densidad** electrónica $\rho(\mathbf r)$: tres coordenadas en lugar de $3N$. Kohn y Sham la escribieron así:`,
{f:r`E[\rho]=T_s[\rho]+V_{ne}[\rho]+J[\rho]+E_{xc}[\rho]`},
r`Todo se sabe calcular salvo $E_{xc}$, el **intercambio y correlación**. El teorema dice que existe, no cuál es. Cada propuesta es un **funcional**:`,
{tabla:{cab:['Escalón','Usa','Ejemplos'],filas:[['LDA','La densidad','SVWN'],['GGA','Y su pendiente','PBE, BLYP'],['Meta-GGA','Y la energía cinética local','TPSS, r²SCAN'],['Híbrido','Y una parte de intercambio de Hartree-Fock','B3LYP, PBE0'],['Doble híbrido','Y correlación de perturbaciones','B2PLYP']]}},
r`Por el coste de Hartree-Fock se consigue casi siempre un error de $10$ a $20\ud{kJ/mol}$, y con los mejores, de menos de $10$. Fue el motivo del Nobel de Walter Kohn en 1998, compartido con John Pople.`]},
{t:'Métodos que mejoran paso a paso',p:[
{tabla:{cab:['Método','Coste','Error típico (kJ/mol)','Tamaño razonable'],filas:[['Campo de fuerza','N a N log N','No aplicable','10⁶ átomos'],['DFT','N³ a N⁴','10 a 20','cientos'],['MP2','N⁵','10 a 25','un centenar'],['CCSD(T)','N⁷','4','unas decenas']]}},
r`**CCSD(T)** con una base grande es la referencia. Sus versiones **locales**, como DLPNO, aprovechan que los electrones lejanos no se notan, y llegan a cientos de átomos. El objetivo de $4\ud{kJ/mol}$ se llama **precisión química**. En la DFT no hay una escalera segura: subir de escalón no garantiza mejorar en un caso concreto.`]},
{t:'Dónde hay que desconfiar',p:[
{lista:['**Dispersión**: los funcionales sencillos no ven las fuerzas de London. Se añade una corrección (D3 o D4). Sin ella, el grafito se desharía.','**Electrón consigo mismo**: la DFT tiende a repartir demasiado la carga y a rebajar las barreras.','**Varios determinantes**: en enlaces a medio romper, dirradicales y muchos metales de transición, una sola configuración no basta. Se usa CASSCF.','**Disolvente**: el cálculo es en el vacío si no se dice otra cosa. Un ion en agua cambia en cientos de kJ/mol.','**Conformaciones**: una molécula flexible tiene muchas formas. Calcular solo una puede dar cualquier cosa.']}]},
{t:'Combinar y aprender',p:[
r`Los métodos **QM/MM** tratan con electrones solo el centro activo de una enzima y con muelles el resto. Les dieron el Nobel a Karplus, Levitt y Warshel en 2013. Los **potenciales aprendidos** por redes neuronales, entrenados con miles de cálculos DFT, dan casi su precisión a una fracción del coste, mientras no se salgan de lo que han visto. Los programas de estructura de proteínas ([[Q12.11]]) siguen otro camino: aprenden de estructuras medidas.`,
r`Una regla sana es publicar siempre método, funcional, base, modelo de disolvente y coordenadas. Sin eso nadie puede repetir el cálculo.`]}]},
formulas:[
{n:'Principio variacional',f:r`\frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}\ge E_0`,d:'Cualquier función de prueba da una energía por encima de la real.'},
{n:'Energía de correlación',f:r`E_{corr}=E_{exacta}-E_{HF}`,d:'Siempre negativa, con base completa y sin relatividad.'},
{n:'Kohn-Sham',f:r`E=T_s+V_{ne}+J+E_{xc}`,d:r`Solo $E_{xc}$ se aproxima.`},
{n:'Coste',f:r`t_2=t_1\left(\frac{N_2}{N_1}\right)^m`,d:r`$m=3$ o $4$ en DFT y $7$ en CCSD(T).`}],
ejemplo:{t:'De hartrees a una reacción',p:[
r`Un cálculo da, en hartrees ($1\ud{E_h}=2625,5\ud{kJ/mol}$), $-1,1745$ para H_{2} y $-0,5000$ para cada H. Con Hartree-Fock, H_{2} da $-1,1336$. Calcula la energía del enlace con los dos y la de correlación.`,
{pasos:[
['Referencia',r`$2\cdot(-0,5000)-(-1,1745)=0,1745\ud{E_h}=458,1\ud{kJ/mol}$.`],
['Hartree-Fock',r`$0,1336\ud{E_h}=350,8\ud{kJ/mol}$.`],
['Correlación',r`$-1,1745+1,1336=-0,0409\ud{E_h}=-107,4\ud{kJ/mol}$.`]]}],
fin:[r`El valor medido, $432\ud{kJ/mol}$, parte del nivel más bajo de vibración, $26$ por encima del fondo del pozo: $458-26=432$. Hartree-Fock se queda muy corto, aunque la energía total solo falle un $3,5\ud{\%}$.`],
comprueba:[['(1.1745-1)*2625.5',458.1,''],['(1.1336-1)*2625.5',350.8,''],['(1.1336-1.1745)*2625.5',-107.4,'']]},
ejercicios:[
{nivel:'base',p:r`Un muelle de campo de fuerza tiene $E=\frac12k(r-r_0)^2$ con $k=260\,000\ud{kJ/(mol\,nm^2)}$. ¿Cuánto cuesta estirarlo $0,010\ud{nm}$, en kJ/mol?`,calc:'0.5*260000*0.010^2',r:13,u:'',pista:'Sustituye.',sol:r`$\frac12\cdot260\,000\cdot10^{-4}=13\ud{kJ/mol}$.`},
{nivel:'base',p:r`Un cálculo de coste $N^4$ tarda $3,0\ud{min}$ con $10$ átomos. ¿Cuánto tarda con $30$?`,calc:'3.0[min]*3^4',r:243,u:'min',pista:r`Multiplica por $3^4$.`,sol:r`$3,0\cdot81=243\ud{min}$, unas cuatro horas.`},
{nivel:'intermedio',p:r`Reactivos: $-232,3120\ud{E_h}$. Productos: $-232,3345$. ¿Cuánto vale $\Delta E$, en kJ/mol?`,calc:'(232.3120-232.3345)*2625.5',r:-59.1,u:'',pista:'Resta antes de convertir.',sol:r`$-0,0225\cdot2625,5=-59,1\ud{kJ/mol}$. Es una diferencia del $0,01\ud{\%}$ del total.`},
{nivel:'intermedio',p:r`Dos conformaciones se llevan $4,0\ud{kJ/mol}$. ¿Qué porcentaje hay de la estable a $298\ud{K}$?`,calc:'100/(1+exp(-4000/(8.314*298)))',r:83.4,u:'',pista:'Factor de Boltzmann.',sol:r`$\frac{1}{1+e^{-1,614}}=83,4\ud{\%}$. Con ese error de cálculo ya no se sabe cuál gana.`},
{nivel:'carrera',p:r`CCSD(T) tarda $2,0\ud{h}$ con el benceno. ¿Cuántos días tardaría con una molécula tres veces mayor, si escala con $N^7$?`,calc:'2.0[h]*3^7',r:182.25,u:'d',pista:r`$3^7=2187$.`,sol:r`$4374\ud{h}=182,25\ud{d}$: medio año. De ahí el interés de los métodos locales.`},
{nivel:'carrera',p:r`Un funcional subestima la barrera en $15\ud{kJ/mol}$. ¿Por cuánto se equivoca en la velocidad a $298\ud{K}$?`,calc:'exp(15000/(8.314*298))',r:426,u:'',pista:'Eyring.',sol:r`$e^{6,054}=426$ veces más rápida de lo real.`}],
errores:[
['Creer que el ordenador da el valor exacto','Da el valor exacto de un modelo aproximado.'],
['Comparar energías totales de dos métodos o dos bases','Solo se restan energías calculadas de la misma forma.'],
['Quedarse con la primera geometría','Puede ser un mínimo local o ni siquiera un mínimo: hay que mirar las frecuencias.']],
test:[
['base','Un campo de fuerza no puede…',['describir una proteína grande','calcular distancias','romper un enlace normal'],2,'Los muelles no tienen electrones.'],
['base','¿Qué busca una optimización de geometría?',['El mínimo de energía','La máxima simetría','El color de la molécula'],0,'Donde las fuerzas son cero.'],
['base','Antes de fiarse de un método conviene…',['usar la molécula más grande posible','probarlo con un caso conocido','repetirlo dos veces igual'],1,'Repetirlo daría lo mismo.'],
['intermedio','La aproximación de Born-Oppenheimer se basa en que…',['los núcleos son mucho más pesados','los electrones no se repelen','la temperatura es cero'],0,'Los electrones se adaptan al instante.'],
['intermedio','¿Qué le falta a Hartree-Fock?',['El principio de exclusión de Pauli','La repulsión media','La correlación electrónica'],2,'Los electrones se esquivan uno a uno.'],
['intermedio','Una base más grande…',['cambia el método','describe mejor los orbitales','abarata el cálculo'],1,'Se acerca al límite del método elegido.'],
['carrera','En la DFT, lo que se aproxima es…',['el intercambio y correlación','la atracción con los núcleos','la densidad medida'],0,'El funcional exacto no se conoce.'],
['carrera','Para un enlace a medio romper suele hacer falta…',['un campo de fuerza','un método de varios determinantes','una base más pequeña'],1,'Una sola configuración no lo describe.'],
['carrera','El coste de CCSD(T) al duplicar el tamaño crece unas…',['4 veces','16 veces','128 veces'],2,r`$2^7$.`]],
resumen:['Los campos de fuerza son rápidos y no ven electrones.','Hartree-Fock promedia; la correlación es lo que falta.','La DFT trabaja con la densidad y depende del funcional elegido.','Un error pequeño en energía es grande en velocidad: hay que validar.'],
fuentes:[['Wikipedia · Química computacional',wiki('Química computacional')],['Wikipedia · Método de Hartree-Fock',wiki('Método de Hartree-Fock')],['Wikipedia · Teoría del funcional de la densidad',wiki('Teoría del funcional de la densidad')]]
})
