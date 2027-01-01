// Bloque Q08 · Redox y electroquímica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q08.01',{
minutos:45,
pregunta:'¿Qué tienen en común un clavo oxidado, una pila y respirar?',
clave:r`En los tres, unos átomos **pierden** electrones y otros los **ganan**. Perder es oxidarse; ganar, reducirse. Nunca ocurre lo uno sin lo otro, porque los electrones no se quedan sueltos. El **número de oxidación** es una contabilidad que permite ver quién ha dado y quién ha recibido, aunque los electrones solo se compartan.`,
objetivos:['Definir oxidación, reducción, oxidante y reductor.','Asignar números de oxidación.','Reconocer una reacción redox.','Entender los límites de esta contabilidad.'],
requiere:['Q02.06','Q05.03'],
abre:['Q08.02','Q09.01','Q12.09'],
matematicas:[
{t:'Una ecuación por fórmula',p:[
r`La suma de los números de oxidación, cada uno por sus átomos, es la carga. En MnO_{4}^{−}: $x+4\cdot(-2)=-1$, y $x=+7$. Si el resultado no es entero, hay átomos del mismo elemento en situaciones distintas y lo que sale es la **media**.`]}],
niveles:{
base:[
{t:'Dar y recibir electrones',p:[
r`Un trozo de cinc en una disolución azul de sulfato de cobre se cubre de un polvo rojizo y el azul desaparece. El cinc se ha disuelto y el cobre ha salido:`,
{f:r`Zn+Cu^{2+}\to Zn^{2+}+Cu`},
{lista:['Zn → Zn^{2+} + 2 e^{−}: el cinc pierde electrones, **se oxida**.','Cu^{2+} + 2 e^{−} → Cu: el cobre los gana, **se reduce**.']},
r`El que se oxida hace que el otro se reduzca: el cinc es el **reductor**. El Cu^{2+} es el **oxidante**. Los nombres se cruzan y confunden a todo el mundo al principio. Ayuda pensar en un prestamista: da dinero y por eso se queda con menos.`,
r`El nombre viene del oxígeno, que es un ladrón de electrones muy eficaz. Pero no hace falta oxígeno: el cloro también oxida.`]},
{t:'El número de oxidación',p:[
r`Es la carga que tendría un átomo si cada electrón compartido fuera entero para el más electronegativo ([[Q02.05]]). Reglas, por orden de prioridad:`,
{pasos:[
['Elemento solo','Cero: Fe, O_{2}, S_{8}.'],
['Ion de un átomo','Su carga: Na^{+} es +1.'],
['Flúor','−1 siempre.'],
['Hidrógeno','+1, salvo con metales (NaH), donde es −1.'],
['Oxígeno','−2, salvo en peróxidos (−1) y con flúor.'],
['Lo que falte','Se saca con la suma igual a la carga.']]},
r`Si en una reacción algún número **cambia**, es redox. Si no cambia ninguno, como en un ácido con una base o en una precipitación, no lo es.`]}],
intermedio:[
{t:'Reconocerlas de un vistazo',p:[
{tabla:{cab:['Reacción','Qué cambia','¿Redox?'],filas:[['CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O','C de −4 a +4; O de 0 a −2','Sí'],['CaCO_{3} → CaO + CO_{2}','Nada','No'],['2 H_{2}O_{2} → 2 H_{2}O + O_{2}','O de −1 a −2 y a 0','Sí'],['AgNO_{3} + NaCl → AgCl + NaNO_{3}','Nada','No'],['Cl_{2} + 2 OH^{−} → Cl^{−} + ClO^{−} + H_{2}O','Cl de 0 a −1 y a +1','Sí']]}},
r`En la tercera y la quinta el **mismo** elemento se oxida y se reduce: es una **dismutación**. Lo contrario, cuando dos estados distintos se juntan en uno intermedio, es una **comproporción**. Ocurre al mezclar lejía y salfumán: ClO^{−} y Cl^{−} dan Cl_{2}, un gas que quema los pulmones. Es una de las intoxicaciones caseras más frecuentes.`]},
{t:'Oxidantes y reductores corrientes',p:[
{tabla:{cab:['Oxidante','Pasa a','Dónde se ve'],filas:[['O_{2}','H_{2}O u O^{2−}','Combustión, respiración'],['KMnO_{4}','Mn^{2+} en ácido, MnO_{2} en neutro','Desinfección, valoraciones'],['K_{2}Cr_{2}O_{7}','Cr^{3+}','Laboratorio; tóxico'],['H_{2}O_{2}','H_{2}O','Blanquear, tintes de pelo'],['HNO_{3}','NO o NO_{2}','Disolver cobre']]}},
{tabla:{cab:['Reductor','Pasa a','Dónde se ve'],filas:[['C y CO','CO_{2}','Alto horno'],['H_{2}','H^{+} o H_{2}O','Margarinas, pilas de combustible'],['Na, Mg, Zn, Al','Sus iones','Pilas, metalurgia'],['Vitamina C','Su forma oxidada','Evita que el zumo se ponga marrón'],['Tiosulfato','S_{4}O_{6}^{2−}','Quitar cloro del agua del acuario']]}},
r`Una sustancia con un elemento en su número más **alto** solo puede ser oxidante (MnO_{4}^{−}). En el más **bajo**, solo reductora (S^{2−}). En medio, las dos cosas según con quién se junte: el H_{2}O_{2} oxida al yoduro y reduce al permanganato.`]}],
carrera:[
{t:'Medias que engañan',p:[
r`En Fe_{3}O_{4} sale $+\frac83$. No hay hierros con dos tercios de electrón: hay un Fe^{2+} por cada dos Fe^{3+}. En S_{4}O_{6}^{2−} la media es $+2,5$: dos azufres del centro a $0$ y dos de fuera a $+5$. Para ver el reparto real se dibuja la estructura de Lewis y se dan los electrones de cada enlace al más electronegativo. Si los dos átomos son iguales, mitad para cada uno.`,
r`En química orgánica es más útil contar así carbono a carbono: en el etanol, el CH_{3} es $-3$ y el CH_{2}OH, $-1$. Al pasar a ácido acético solo cambia el segundo, a $+3$. Son cuatro electrones ([[Q10.08]]).`]},
{t:'No es la carga de verdad',p:[
r`El manganeso del permanganato no lleva siete cargas positivas. Los cálculos y la espectroscopía de rayos X dan algo cercano a $+2$: los oxígenos ceden densidad. El número de oxidación es un **estado formal**. Y aun así es imprescindible, porque predice propiedades: cuántos electrones $d$ quedan, qué color y qué magnetismo habrá ([[Q09.10]]).`,
r`Hay casos discutidos. Con ligandos que aceptan electrones, como el NO o las ditiolenas, no está claro si el electrón es del metal o del ligando. Se llaman **ligandos no inocentes**. En la oxihemoglobina, las medidas encajan mejor con Fe^{3+} y O_{2}^{−} que con Fe^{2+} y O_{2}, y el debate duró décadas.`]},
{t:'Extremos',p:[
r`El récord positivo es $+9$, en el catión IrO_{4}^{+}, observado en fase gas en 2014. El xenón llega a $+8$. Por abajo, el oro forma Au^{−} en el CsAu, un sólido amarillo transparente que no es un metal, y el Fe(CO)_{4}^{2−} lleva hierro a $-2$.`]},
{t:'Mover electrones y mover átomos',p:[
r`Los electrones pueden pasar de dos formas. En la **esfera externa** saltan de una molécula a otra sin que se toquen los átomos centrales. Rudolph Marcus calculó la barrera: antes del salto hay que deformar las dos moléculas y el disolvente hasta que la energía sea la misma a los dos lados. De ahí sale una predicción sorprendente, comprobada en 1984: si la reacción es **demasiado** favorable, va más despacio.`,
{f:r`\Delta G^\ddagger=\frac{(\lambda+\Delta G^\circ)^2}{4\lambda}`},
r`$\lambda$ es la energía de reorganización. El mínimo está en $\Delta G^\circ=-\lambda$. En la **esfera interna**, un ligando hace de puente entre los dos metales. Henry Taube lo demostró con un cloruro que cambiaba de dueño a la vez que el electrón. En las enzimas, además, el electrón viaja a menudo con un protón ([[Q12.09]]).`]}]},
formulas:[
{n:'Suma de números de oxidación',f:r`\sum n_i\,NO_i=\text{carga}`,d:'Cero en una molécula neutra.'},
{n:'Balance de electrones',f:r`e^-_{\text{perdidos}}=e^-_{\text{ganados}}`,d:'En cualquier reacción redox.'},
{n:'Barrera de Marcus',f:r`\Delta G^\ddagger=\frac{(\lambda+\Delta G^\circ)^2}{4\lambda}`,d:'Transferencia de esfera externa.'}],
ejemplo:{t:'El alcoholímetro antiguo',p:[
r`Los primeros soplaban sobre cristales naranjas: $2$ Cr_{2}O_{7}^{2−} + $3$ C_{2}H_{5}OH + $16$ H^{+} → $4$ Cr^{3+} + $3$ CH_{3}COOH + $11$ H_{2}O. ¿Quién se oxida y cuántos electrones cambian de manos?`,
{pasos:[
['Cromo',r`En Cr_{2}O_{7}^{2−}: $2x-14=-2$, $x=+6$. Pasa a $+3$: se reduce.`],
['Electrones ganados',r`$4$ cromos por $3$: $12$.`],
['Carbono',r`Media en C_{2}H_{6}O: $2x+6-2=0$, $x=-2$. En C_{2}H_{4}O_{2}: $0$. Se oxida.`],
['Electrones perdidos',r`$3$ moléculas por $2$ carbonos por $2$: $12$. Coinciden.`]]}],
fin:[r`El naranja pasaba a verde, y la longitud de la parte verde daba la tasa. Los actuales usan una pila de combustible ([[Q08.07]]) o luz infrarroja.`],
comprueba:[['4*(6-3)',12,''],['3*2*(0-(-2))',12,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué número de oxidación tiene el nitrógeno en HNO_{3}?`,calc:'0-1+6',r:5,u:'',pista:r`$1+x-6=0$.`,sol:r`$x=+5$.`},
{nivel:'base',p:r`¿Y el azufre en el ion SO_{3}^{2−}?`,calc:'-2+6',r:4,u:'',pista:'La suma es −2.',sol:r`$x-6=-2$, $x=+4$.`},
{nivel:'intermedio',p:r`En Fe_{2}O_{3} + $3$ CO → $2$ Fe + $3$ CO_{2}, ¿cuántos electrones pasan en total por cada Fe_{2}O_{3}?`,calc:'2*3',r:6,u:'',pista:'Cada hierro baja de +3 a 0.',sol:r`$2\cdot3=6$. Por el otro lado, $3$ carbonos pasan de $+2$ a $+4$: también $6$.`},
{nivel:'intermedio',p:r`¿Qué número de oxidación medio tiene el carbono en la glucosa, C_{6}H_{12}O_{6}? Di cuántos electrones pierde la molécula al quemarse a CO_{2}.`,calc:'6*(4-0)',r:24,u:'',pista:'La media es cero.',sol:r`$6x+12-12=0$, $x=0$. Hasta $+4$, $6\cdot4=24$ electrones.`},
{nivel:'carrera',p:r`¿Qué número de oxidación medio tiene el hierro en Fe_{0,95}O?`,calc:'2/0.95',r:2.11,u:'',pista:'La carga la fijan los oxígenos.',sol:r`$\frac{2}{0,95}=2,11$: un $11\ud{\%}$ de los hierros son Fe^{3+}.`},
{nivel:'carrera',p:r`Según Marcus, con $\lambda=1,0\ud{eV}$ y $\Delta G^\circ=-0,40\ud{eV}$, ¿cuánto vale la barrera?`,calc:'(1.0-0.40)^2/(4*1.0)*1[eV]',r:.09,u:'eV',pista:'Sustituye.',sol:r`$\frac{0,36}{4,0}=0,09\ud{eV}$. Con $-1,6\ud{eV}$ saldría lo mismo: ya es la región invertida.`}],
errores:[
['Decir que el oxidante se oxida','Es al revés: el oxidante se reduce.'],
['Poner siempre −2 al oxígeno','En el agua oxigenada es −1, y en OF_{2}, +2.'],
['Confundir número de oxidación con carga real','Es un recuento formal.']],
test:[
['base','Oxidarse es…',['ganar electrones','ganar protones','perder electrones'],2,'Con oxígeno o sin él.'],
['base','En Zn + Cu^{2+} → Zn^{2+} + Cu, el oxidante es…',['el Cu^{2+}','el Zn','el Zn^{2+}'],0,'Gana electrones y se reduce.'],
['base','¿Qué número de oxidación tiene el O en el O_{2}?',['−2','0','+2'],1,'Es un elemento solo.'],
['intermedio','¿Cuál de estas es una reacción redox?',['HCl + NaOH → NaCl + H_{2}O','2 Na + Cl_{2} → 2 NaCl','CaCO_{3} → CaO + CO_{2}'],1,'El sodio y el cloro cambian de número.'],
['intermedio','En una dismutación…',['dos elementos se oxidan','no hay transferencia de electrones','el mismo elemento se oxida y se reduce'],2,'Como el oxígeno del H_{2}O_{2}.'],
['intermedio','El permanganato no puede ser reductor porque…',['su manganeso está en el número más alto','es un sólido morado','contiene oxígeno'],0,'No le quedan electrones que dar.'],
['carrera',r`Que en Fe_{3}O_{4} salga $+8/3$ indica…`,['que el hierro tiene carga fraccionaria','un error de las reglas','una mezcla de Fe^{2+} y Fe^{3+}'],2,'Es una media.'],
['carrera','La región invertida de Marcus significa que…',['la reacción va hacia atrás','más favorable puede ser más lento','el electrón cambia de signo'],1,r`Cuando $-\Delta G^\circ>\lambda$.`],
['carrera','En un mecanismo de esfera interna hay…',['un ligando que hace de puente','siempre una enzima','un electrón libre en el disolvente'],0,'Une los dos metales.']],
resumen:['Oxidarse es perder electrones; reducirse, ganarlos.','El oxidante se reduce y el reductor se oxida.','Si algún número de oxidación cambia, la reacción es redox.','El número de oxidación es un recuento, no una carga medida.'],
fuentes:[['OpenStax · Química 2ed, 17.1 Repaso de química redox',OS+'17-1-repaso-de-quimica-redox'],['OpenStax · Química 2ed, 4.2 Clasificación de las reacciones químicas',OS+'4-2-clasificacion-de-las-reacciones-quimicas'],['Wikipedia · Reducción-oxidación',wiki('Reducción-oxidación')]]
})

ampliar('Q08.02',{
minutos:45,
pregunta:'¿Cómo se ajusta una ecuación en la que se mueven electrones, oxígenos y cargas a la vez?',
clave:r`Partiéndola en dos. Una mitad para lo que se oxida y otra para lo que se reduce. En cada una se ajustan los átomos, se usan H_{2}O y H^{+} para los oxígenos y los hidrógenos, y se añaden electrones hasta que cuadra la carga. Después se igualan los electrones y se suman. Funciona siempre, sin tantear.`,
objetivos:['Ajustar por ion-electrón en medio ácido y básico.','Ajustar por cambio de número de oxidación.','Comprobar átomos y cargas.','Calcular con valoraciones redox.'],
requiere:['Q08.01','Q05.04'],
abre:['Q08.03','Q11.03'],
matematicas:[
{t:'Mínimo común múltiplo',p:[
r`Para igualar $5$ electrones con $2$ se multiplica la primera mitad por $2$ y la segunda por $5$: las dos mueven $10$. Con $6$ y $2$ basta multiplicar la segunda por $3$.`]}],
niveles:{
base:[
{t:'Medio ácido',p:[
r`Permanganato con hierro(II): MnO_{4}^{−} + Fe^{2+} → Mn^{2+} + Fe^{3+}.`,
{pasos:[
['Separar','MnO_{4}^{−} → Mn^{2+}, y Fe^{2+} → Fe^{3+}.'],
['Oxígenos con agua','MnO_{4}^{−} → Mn^{2+} + 4 H_{2}O.'],
['Hidrógenos con H^{+}','8 H^{+} + MnO_{4}^{−} → Mn^{2+} + 4 H_{2}O.'],
['Cargas con electrones','A la izquierda, +7; a la derecha, +2. Faltan 5 e^{−} a la izquierda.'],
['Igualar','La del hierro mueve 1 e^{−}: se multiplica por 5.'],
['Sumar','8 H^{+} + MnO_{4}^{−} + 5 Fe^{2+} → Mn^{2+} + 5 Fe^{3+} + 4 H_{2}O.']]},
r`Comprobación de cargas: $8-1+10=17$ a la izquierda y $2+15=17$ a la derecha. Si los átomos cuadran y la carga no, hay un error en los electrones. Nunca debe quedar un e^{−} en la ecuación final.`]},
{t:'Dónde van los electrones',p:[
r`En la reducción están a la **izquierda**: entran. En la oxidación, a la **derecha**: salen. Si aparecen los dos en el mismo lado, una de las mitades está al revés. Es el control más rápido que existe.`]}],
intermedio:[
{t:'Medio básico',p:[
r`En una disolución básica no hay H^{+} que poner. Se ajusta como si fuera ácida y al final se suman tantos OH^{−} como H^{+} hay, **a los dos lados**. H^{+} + OH^{−} se convierten en agua y se simplifica.`,
r`Ejemplo: el aluminio de un desatascador en NaOH, Al → Al(OH)_{4}^{−} con H_{2}.`,
{lista:['Oxidación: Al + 4 H_{2}O → Al(OH)_{4}^{−} + 4 H^{+} + 3 e^{−}.','Reducción: 2 H^{+} + 2 e^{−} → H_{2}.','Por 2 y por 3: 2 Al + 8 H_{2}O → 2 Al(OH)_{4}^{−} + 2 H^{+} + 3 H_{2}.','Sumar 2 OH^{−}: 2 Al + 2 OH^{−} + 6 H_{2}O → 2 Al(OH)_{4}^{−} + 3 H_{2}.']},
r`Por eso esos productos llevan virutas de aluminio: el calor y las burbujas de hidrógeno remueven el atasco. Y por eso hay que ventilar y no acercar una llama.`]},
{t:'El otro método: números de oxidación',p:[
r`Para combustiones y reacciones entre sólidos, donde no hay iones, es más corto igualar subidas y bajadas. NH_{3} + O_{2} → NO + H_{2}O: el N sube de $-3$ a $+2$, cinco. Cada O_{2} baja cuatro en total. Se cruzan: $4$ NH_{3} y $5$ O_{2}. El resto sale solo: $4$ NO + $6$ H_{2}O.`,
r`Los dos métodos dan el mismo resultado. El del ion-electrón tiene una ventaja: sus dos mitades son reales, son lo que ocurre en cada electrodo de una pila ([[Q08.03]]).`]}],
carrera:[
{t:'Valoraciones redox',p:[
r`Con la ecuación ajustada se hacen cuentas como en [[Q05.08]]. Se puede trabajar en **equivalentes**: moles de electrones. $c_1V_1n_1=c_2V_2n_2$, con $n$ los electrones de cada uno.`,
{tabla:{cab:['Método','Reactivo','Cómo se ve el final','Mide'],filas:[['Permanganimetría','KMnO_{4}','Su propio color violeta','Fe^{2+}, H_{2}O_{2}, oxalato'],['Yodometría','Na_{2}S_{2}O_{3} sobre el I_{2} liberado','Almidón: de azul a incoloro','Cloro, cobre, oxígeno disuelto'],['Dicromatometría','K_{2}Cr_{2}O_{7}','Indicador redox','Materia orgánica del agua (DQO)'],['Cerimetría','Ce^{4+}','Ferroína: de rojo a azul pálido','Hierro, fármacos']]}},
r`El dicromato es **patrón primario**: se pesa y ya está. El permanganato se descompone despacio y hay que normalizarlo con oxalato. El tiosulfato lo atacan las bacterias y el CO_{2}.`]},
{t:'Yodo: la valoración indirecta',p:[
r`Muchos oxidantes liberan yodo de un exceso de yoduro, y ese yodo se mide con tiosulfato: I_{2} + $2$ S_{2}O_{3}^{2−} → $2$ I^{−} + S_{4}O_{6}^{2−}. Así se mide el cloro de una lejía: ClO^{−} + $2$ I^{−} + $2$ H^{+} → I_{2} + Cl^{−} + H_{2}O. En total, **dos** tiosulfatos por cada hipoclorito. El método de **Winkler** hace lo mismo con el oxígeno disuelto en un río, pasando antes por manganeso: cuatro tiosulfatos por cada O_{2}.`,
r`El almidón se añade cuando el marrón ya casi ha desaparecido. Si se pone al principio atrapa el yodo y el final se retrasa.`]},
{t:'Cuando hay más de dos que cambian',p:[
r`En As_{2}S_{3} + HNO_{3} → H_{3}AsO_{4} + H_{2}SO_{4} + NO, se oxidan a la vez el arsénico ($+3$ a $+5$) y el azufre ($-2$ a $+6$). Van juntos en la misma semirreacción, porque su proporción la fija la fórmula: $2\cdot2+3\cdot8=28$ electrones. Cada nitrato toma $3$. Resultado: $3$ As_{2}S_{3} con $28$ HNO_{3}.`,
r`Si las dos oxidaciones no están atadas por una fórmula, la ecuación no tiene ajuste único. El H_{2}O_{2} con permanganato es famoso: cuadran $2:1$, $2:3$, $2:5$, $2:7$… pero todo el O_{2} medido viene del agua oxigenada, y solo $2:5$ respeta eso. Ajustar átomos no basta: hay que respetar **de dónde** sale cada uno, y eso lo dijo el marcado con ^{18}O.`]},
{t:'Con una matriz',p:[
r`Un programa escribe una fila por elemento y otra por la carga, y busca el espacio nulo ([[Q05.03]]). La dimensión dice cuántas reacciones independientes hay. Si es $1$, el ajuste es único. Si es $2$, como en el caso anterior, hay dos procesos mezclados.`]}]},
formulas:[
{n:'Mitad de reducción en ácido',f:r`\mathrm{Ox}+m\,H^++n\,e^-\to\mathrm{Red}+\tfrac m2H_2O`,d:'Forma más común, cuando sale oxígeno como agua.'},
{n:'Permanganato en ácido',f:r`MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O`,d:'Cinco electrones. En medio neutro son tres, hasta MnO_{2}.'},
{n:'Valoración redox',f:r`n_{e,1}\,c_1V_1=n_{e,2}\,c_2V_2`,d:r`$n_e$: electrones por molécula.`}],
ejemplo:{t:'El hierro de un suplemento',p:[
r`Una pastilla se disuelve en ácido y todo su hierro queda como Fe^{2+}. Gasta $11,6\ud{mL}$ de KMnO_{4} $0,0200\ud{M}$. ¿Cuántos mg de hierro ($55,85$) tiene?`,
{pasos:[
['Proporción','Un permanganato por cada cinco hierros.'],
['Permanganato',r`$11,6\cdot0,0200=0,232\ud{mmol}$.`],
['Hierro',r`$5\cdot0,232=1,16\ud{mmol}$.`],
['Masa',r`$1,16\cdot55,85=64,8\ud{mg}$.`]]}],
fin:[r`La caja dice $200\ud{mg}$ de sulfato ferroso seco, FeSO_{4}, que son $73,5\ud{mg}$ de hierro. Falta un $12\ud{\%}$: o está algo hidratado o parte ya era Fe^{3+}, que el permanganato no ve.`],
comprueba:[['5*11.6[mL]*0.0200[M]*55.85[g/mol]',64.8,'mg'],['200[mg]*55.85/151.91',73.5,'mg']]},
ejercicios:[
{nivel:'base',p:r`En NO_{3}^{−} + $4$ H^{+} + x e^{−} → NO + $2$ H_{2}O, ¿cuánto vale x?`,calc:'4-1',r:3,u:'',pista:'Iguala las cargas.',sol:r`$-1+4-x=0$: $x=3$.`},
{nivel:'base',p:r`Con esa mitad y Cu → Cu^{2+} + $2$ e^{−}, ¿cuántos electrones se mueven en la ecuación ajustada mínima?`,calc:'2*3',r:6,u:'',pista:'Mínimo común múltiplo de 3 y 2.',sol:r`$6$: $3$ Cu + $2$ NO_{3}^{−} + $8$ H^{+} → $3$ Cu^{2+} + $2$ NO + $4$ H_{2}O.`},
{nivel:'intermedio',p:r`Cr_{2}O_{7}^{2−} se reduce a $2$ Cr^{3+} en ácido. ¿Cuántos H^{+} necesita?`,calc:'7*2',r:14,u:'',pista:'Siete oxígenos forman siete aguas.',sol:r`$7\cdot2=14$, y $6$ electrones.`},
{nivel:'intermedio',p:r`$25,0\ud{mL}$ de H_{2}O_{2} gastan $20,0\ud{mL}$ de KMnO_{4} $0,0200\ud{M}$ ($5$ H_{2}O_{2} por $2$ MnO_{4}^{−}). ¿Qué concentración tiene?`,calc:'20.0[mL]*0.0200[M]*5/2/25.0[mL]',r:.04,u:'M',pista:'Multiplica por 5/2.',sol:r`$0,400\cdot2,5=1,00\ud{mmol}$ en $25,0\ud{mL}$: $0,04\ud{M}$.`},
{nivel:'carrera',p:r`$10,0\ud{mL}$ de lejía diluida gastan $15,0\ud{mL}$ de tiosulfato $0,100\ud{M}$. ¿Qué concentración de NaClO hay?`,calc:'15.0[mL]*0.100[M]/2/10.0[mL]',r:.075,u:'M',pista:'Dos tiosulfatos por hipoclorito.',sol:r`$\frac{1,50}{2}=0,750\ud{mmol}$, y $0,075\ud{M}$.`},
{nivel:'carrera',p:r`En el método de Winkler, $100\ud{mL}$ de agua de río gastan $4,80\ud{mL}$ de tiosulfato $0,0250\ud{M}$. ¿Cuántos mg/L de O_{2} hay?`,calc:'4.80[mL]*0.0250[M]/4*32.00[g/mol]/100[mL]',r:9.6,u:'mg/L',pista:'Cuatro tiosulfatos por O_{2}.',sol:r`$0,120\ud{mmol}$ entre cuatro son $0,0300$: $0,960\ud{mg}$ en $0,1\ud{L}$, $9,6\ud{mg/L}$. Agua bien oxigenada.`}],
errores:[
['Dejar electrones en la ecuación final','Si quedan, las mitades no están igualadas.'],
['Poner H^{+} en una disolución básica','Al final se pasan a agua con OH^{−}.'],
['Comprobar los átomos y no la carga','La mitad de los fallos solo se ven en la carga.']],
test:[
['base','En una semirreacción de reducción, los electrones están…',['a la derecha','no aparecen','a la izquierda'],2,'Entran.'],
['base','En medio ácido, los oxígenos se ajustan con…',['H_{2}O','O_{2}','OH^{−}'],0,'Y luego los hidrógenos con H^{+}.'],
['base','Antes de sumar las dos mitades hay que igualar…',['las masas','los electrones','los volúmenes'],1,'Los que salen son los que entran.'],
['intermedio','Para pasar a medio básico se añade…',['OH^{−} a los dos lados','H^{+} a la izquierda','agua a un solo lado'],0,'Se neutralizan los H^{+}.'],
['intermedio','El KMnO_{4} no necesita indicador porque…',['es un ácido fuerte','la reacción es lenta','su color violeta avisa del exceso'],2,'Una gota de más tiñe la disolución.'],
['intermedio','En medio neutro el permanganato acaba como…',['Mn^{2+}','MnO_{2}','Mn'],1,'Un sólido marrón: tres electrones.'],
['carrera','En la yodometría, el almidón se añade…',['al principio','cerca del final','después del final'],1,'Con mucho yodo quedaría atrapado.'],
['carrera','Si una ecuación redox admite varios ajustes, es que…',['falta un elemento','hay un error de cargas','hay dos procesos independientes mezclados'],2,'Hace falta saber de dónde viene cada producto.'],
['carrera','En As_{2}S_{3}, la oxidación de As y S va en una sola mitad porque…',['su proporción está fijada','tienen el mismo número','los dos son metales'],0,'La impone la fórmula.']],
resumen:['Se separan oxidación y reducción y se ajusta cada una.','Agua para el oxígeno, H^{+} para el hidrógeno, electrones para la carga.','En medio básico, los H^{+} se convierten en agua con OH^{−}.','Las valoraciones redox cuentan electrones.'],
fuentes:[['OpenStax · Química 2ed, 17.1 Repaso de química redox',OS+'17-1-repaso-de-quimica-redox'],['OpenStax · Química 2ed, 4.1 Escritura y balance de ecuaciones químicas',OS+'4-1-escritura-y-balance-de-ecuaciones-quimicas'],['Wikipedia · Reducción-oxidación',wiki('Reducción-oxidación')]]
})

ampliar('Q08.03',{
minutos:45,
pregunta:'¿Cómo se saca corriente de dos metales y un poco de sal?',
clave:r`Separando la oxidación de la reducción. Si el cinc y el cobre se tocan en la misma disolución, los electrones pasan directamente y solo se nota calor. Si cada mitad está en un vaso, los electrones tienen que dar la vuelta por un **cable**, y por el camino pueden encender algo. Hace falta además un puente de iones que cierre el circuito.`,
objetivos:['Describir las partes de una pila y su función.','Identificar ánodo, cátodo y sentido de los electrones.','Leer y escribir la notación de una pila.','Distinguir pilas de concentración y celdas reales.'],
requiere:['Q08.02','F11.05'],
abre:['Q08.04','Q08.07','Q08.08'],
matematicas:[
{t:'Voltios por culombios',p:[
r`Un voltio es un julio por culombio. Si una pila de $1,1\ud{V}$ mueve $100\ud{C}$, entrega como mucho $110\ud{J}$. Y un amperio es un culombio por segundo: con $0,10\ud{A}$, esos $100\ud{C}$ tardan $1000\ud{s}$.`]}],
niveles:{
base:[
{t:'La pila Daniell',p:[
r`Un vaso con una lámina de cinc en ZnSO_{4}. Otro con una de cobre en CuSO_{4}. Un cable entre las láminas y un **puente salino** entre los vasos. El voltímetro marca $1,10\ud{V}$.`,
{figura:esquema({alto:270,titulo:'Pila Daniell',piezas:[
['trazo','M60 120V240H230V120',{color:'var(--tinta)'}],['trazo','M330 120V240H500V120',{color:'var(--tinta)'}],
['trazo','M60 150H230V240H60Z',{relleno:'var(--borde)'}],['trazo','M330 150H500V240H330Z',{relleno:'var(--c1)'}],
['trazo','M95 80h22v125h-22z',{color:'var(--tinta)',relleno:'var(--borde)'}],['trazo','M443 80h22v125h-22z',{color:'var(--c2)',relleno:'var(--c2)'}],
['trazo','M190 200V105H370V200',{color:'var(--c3)',grosor:12}],['texto',280,95,'puente salino',{color:'var(--c3)'}],
['trazo','M106 80V35H240M320 35H454V80',{color:'var(--tinta)'}],['circulo',280,35,24,{color:'var(--tinta)'}],['texto',280,41,'1,10 V'],
['flecha',140,35,210,35,'',{color:'var(--c4)'}],['texto',175,22,'e⁻',{color:'var(--c4)'}],
['texto',80,65,'Zn (−)'],['texto',485,65,'Cu (+)'],['texto',150,262,'ánodo: se oxida'],['texto',418,262,'cátodo: se reduce'],['texto',155,228,'Zn²⁺'],['texto',400,228,'Cu²⁺']]}),pie:'Los electrones van por el cable del cinc al cobre. Los iones, por el puente.'},
{lista:['**Ánodo**: donde ocurre la oxidación. El cinc se disuelve y la lámina adelgaza. En una pila es el polo **negativo**.','**Cátodo**: donde ocurre la reducción. El cobre se deposita y la lámina engorda. Polo **positivo**.']},
r`Truco: ánodo y oxidación empiezan por vocal; cátodo y reducción, por consonante.`]},
{t:'Para qué sirve el puente',p:[
r`Si no lo hubiera, el vaso del cinc se llenaría de cargas positivas y el del cobre perdería las suyas. En una fracción de segundo la corriente se pararía. El puente, un tubo con KNO_{3} en gelatina, deja pasar iones: los negativos van hacia el ánodo y los positivos, hacia el cátodo. Los electrones **no** pasan por el agua. En la corriente total, el cable lleva electrones y el puente lleva iones.`,
r`Un limón con un clavo galvanizado y una moneda de cobre también funciona. El limón solo pone el medio ácido; la energía viene del cinc que se gasta. Alessandro Volta apiló en 1800 discos de cinc y de plata separados por cartón mojado en salmuera, y de ese montón le viene el nombre a la **pila**. Fue la primera fuente de corriente continua de la historia, y en seis semanas ya se usaba para partir el agua en hidrógeno y oxígeno.`]}],
intermedio:[
{t:'Escribirla en una línea',p:[
{f:r`Zn(s)\,|\,Zn^{2+}(1\ud{M})\,\|\,Cu^{2+}(1\ud{M})\,|\,Cu(s)`},
r`El ánodo a la izquierda, el cátodo a la derecha. Una barra separa dos fases; la doble, los dos compartimentos. Si no hay metal que haga de electrodo se pone uno inerte, platino o grafito: Pt | H_{2} | H^{+} || Fe^{3+}, Fe^{2+} | Pt.`]},
{t:'Un electrodo con gas',p:[
r`El hidrógeno puede ser media pila: se burbujea H_{2} sobre platino en una disolución de H^{+}. El platino no se gasta, solo ofrece una superficie donde se intercambian electrones. Es la referencia de todas las demás ([[Q08.04]]). Con el mismo truco se hace media pila con dos iones disueltos, como Fe^{3+} y Fe^{2+}: el platino recoge los electrones de uno y se los da al otro, sin aparecer en la reacción.`]},
{t:'Cuánto dura',p:[
r`Se para cuando se acaba uno de los reactivos o cuando se alcanza el equilibrio. La carga total se calcula como cualquier estequiometría, con el mol de electrones: $F=96\,485\ud{C/mol}$, la **constante de Faraday**. Con $6,54\ud{g}$ de cinc ($0,100\ud{mol}$) salen $0,200\ud{mol}$ de electrones, $19\,300\ud{C}$, que son $5,4\ud{A\,h}$. Una pila alcalina AA ronda los $2,5$.`]},
{t:'Medir sin estropear',p:[
r`La **fuerza electromotriz** es el voltaje cuando no circula corriente. Al pedirle corriente, parte se pierde dentro: $V=E-Ir$. Un voltímetro digital tiene una resistencia de $10\ud{M\Omega}$ y apenas altera nada. Una pila gastada puede marcar casi bien en vacío y hundirse al conectarla: por eso se prueba con carga. La potencia que entrega es máxima cuando el aparato tiene la misma resistencia que el interior de la pila, pero entonces la mitad de la energía se pierde en calentarla.`]}],
carrera:[
{t:'Dónde se genera el voltaje',p:[
r`En cada superficie entre metal y disolución. Al meter cinc en agua, unos pocos iones se marchan y dejan electrones en el metal. Se forma una **doble capa**: cargas del metal enfrentadas a iones a menos de un nanómetro. El campo eléctrico es inmenso, del orden de $10^{9}\ud{V/m}$. En el equilibrio, el **potencial electroquímico** de cada especie, $\tilde\mu_i=\mu_i+z_iF\phi$, es igual a los dos lados.`,
r`Solo se puede medir la **diferencia** entre dos electrodos, nunca el potencial absoluto de uno. Cualquier cable que se meta para medir es otra interfase más.`]},
{t:'El puente no es perfecto',p:[
r`Donde se tocan dos disoluciones distintas aparece un **potencial de unión líquida**, porque unos iones corren más que otros. Entre HCl $0,1$ y $0,01\ud{M}$ llega a $40\ud{mV}$. Con KCl concentrado baja a $1$ o $2$, porque K^{+} y Cl^{−} se mueven casi igual. Ese par de milivoltios limita la exactitud de cualquier pH-metro a unas $0,02$ unidades.`]},
{t:'Electrodos de referencia',p:[
r`El de hidrógeno es incómodo. En la práctica se usan electrodos con voltaje fijo y conocido:`,
{tabla:{cab:['Electrodo','Reacción','Potencial a 25 °C (V)'],filas:[['Ag/AgCl, KCl saturado','AgCl + e^{−} → Ag + Cl^{−}','+0,197'],['Calomelanos saturado','Hg_{2}Cl_{2} + 2 e^{−} → 2 Hg + 2 Cl^{−}','+0,241'],['Ferroceno/ferricinio','Fc^{+} + e^{−} → Fc','Referencia interna en disolventes orgánicos']]}},
r`Al leer un potencial publicado hay que mirar frente a qué se midió. Cambiar de uno a otro es sumar una constante.`]},
{t:'Pilas de concentración',p:[
r`Dos electrodos iguales en disoluciones de distinta concentración también dan voltaje: la naturaleza tiende a igualarlas. Cu | Cu^{2+} ($0,01\ud{M}$) || Cu^{2+} ($1\ud{M}$) | Cu da $0,059\ud{V}$. No hay reacción neta, solo dilución: la energía viene de la entropía de mezcla ([[Q06.03]]). Las neuronas funcionan con este principio, con K^{+} y Na^{+} a los dos lados de la membrana ([[B12.02]]), y hay plantas piloto que lo intentan donde un río llega al mar.`]}]},
formulas:[
{n:'Carga de un mol de electrones',f:r`Q=nF`,d:r`$F=96\,485\ud{C/mol}$.`},
{n:'Voltaje de la pila',f:r`E=E_{\text{cátodo}}-E_{\text{ánodo}}`,d:'Positivo si funciona sola.'},
{n:'Con corriente',f:r`V=E-Ir`,d:r`$r$: resistencia interna.`},
{n:'Duración',f:r`t=\frac{nF}{I}`,d:r`$n$: moles de electrones disponibles.`}],
ejemplo:{t:'Una pila casera para un LED',p:[
r`Tres pilas de limón en serie dan cada una $0,90\ud{V}$ en vacío y tienen $2000\ud{\Omega}$ de resistencia interna. Un LED rojo necesita $1,8\ud{V}$. ¿Qué corriente pasa? ¿Cuánto cinc ($65,4$) se gasta en $24\ud{h}$?`,
{pasos:[
['Voltaje sobrante',r`$3\cdot0,90-1,8=0,90\ud{V}$.`],
['Corriente',r`$\frac{0,90}{3\cdot2000}=0,15\ud{mA}$.`],
['Carga en un día',r`$1,5\cdot10^{-4}\cdot86\,400=13,0\ud{C}$.`],
['Cinc en cada limón',r`$\frac{13,0}{2\cdot96\,485}\cdot65,4=4,4\ud{mg}$.`]]}],
fin:[r`El LED luce muy tenue, pero luce. Lo que limita no es la energía del cinc, que sobra, sino la resistencia del limón.`],
comprueba:[['0.90[V]/6000[Ω]',.15,'mA'],['1.5e-4[A]*24[h]/(2*96485[C/mol])*65.4[g/mol]',4.39,'mg']]},
ejercicios:[
{nivel:'base',p:r`Una pila da $0,25\ud{A}$ durante $2,0\ud{h}$. ¿Cuántos culombios mueve?`,calc:'0.25[A]*2.0[h]',r:1800,u:'C',pista:r`$Q=It$.`,sol:r`$0,25\cdot7200=1800\ud{C}$.`},
{nivel:'base',p:r`¿Cuántos moles de electrones son $9650\ud{C}$?`,calc:'9650[C]/96485[C/mol]',r:.1,u:'mol',pista:r`Divide entre $F$.`,sol:r`$\frac{9650}{96\,485}=0,1\ud{mol}$.`},
{nivel:'intermedio',p:r`¿Cuánto engorda el cátodo de cobre ($63,55$) de una pila Daniell con $0,500\ud{A}$ en $3,00\ud{h}$?`,calc:'0.500[A]*3.00[h]/(2*96485[C/mol])*63.55[g/mol]',r:1.78,u:'g',pista:'Dos electrones por cobre.',sol:r`$5400\ud{C}$ son $0,0560\ud{mol}$ de e^{−} y $0,0280$ de Cu: $1,78\ud{g}$.`},
{nivel:'intermedio',p:r`Una pila de $1,50\ud{V}$ baja a $1,35$ al dar $0,50\ud{A}$. ¿Qué resistencia interna tiene?`,calc:'(1.50[V]-1.35[V])/0.50[A]',r:.3,u:'Ω',pista:r`$r=\frac{E-V}{I}$.`,sol:r`$\frac{0,15}{0,50}=0,3\ud{\Omega}$.`},
{nivel:'carrera',p:r`Un potencial se midió como $+0,350\ud{V}$ frente a Ag/AgCl saturado. ¿Cuánto es frente al de hidrógeno, en V?`,calc:'0.350[V]+0.197[V]',r:.547,u:'V',pista:'Suma el potencial de la referencia.',sol:r`$0,350+0,197=0,547\ud{V}$.`},
{nivel:'carrera',p:r`Una pila de concentración de plata tiene $0,0010\ud{M}$ y $0,10\ud{M}$ de Ag^{+} a $298\ud{K}$. ¿Qué voltaje da?`,calc:'8.314[J/mol/K]*298[K]/96485[C/mol]*ln(100)',r:.1183,u:'V',pista:r`$E=\frac{RT}{F}\ln\frac{c_2}{c_1}$.`,sol:r`$0,02568\cdot4,605=0,1183\ud{V}$.`}],
errores:[
['Decir que los electrones cruzan la disolución','Por el líquido van iones.'],
['Creer que el ánodo es siempre el positivo','En una pila es el negativo. En electrólisis, el positivo. Lo fijo es que ahí se oxida.'],
['Pensar que el limón da la energía','La da el metal que se oxida.']],
test:[
['base','En el ánodo ocurre siempre…',['la oxidación','la reducción','la neutralización'],0,'En pilas y en electrólisis.'],
['base','En la pila Daniell, los electrones van por el cable…',['del cobre al cinc','en los dos sentidos','del cinc al cobre'],2,'Del que se oxida al que se reduce.'],
['base','¿Para qué sirve el puente salino?',['Para dejar pasar electrones','Para compensar las cargas con iones','Para calentar la pila'],1,'Sin él la corriente se para.'],
['intermedio','En Zn | Zn^{2+} || Cu^{2+} | Cu, el cátodo es…',['el cinc','el puente','el cobre'],2,'Se escribe a la derecha.'],
['intermedio','El platino de un electrodo de gas…',['no se gasta','se oxida','se reduce'],0,'Solo ofrece una superficie.'],
['intermedio','La fuerza electromotriz se mide…',['con la pila en cortocircuito','sin que circule corriente','calentando la pila'],1,'Así no hay caída interna.'],
['carrera','¿Por qué se usa KCl en los puentes?',['Porque K^{+} y Cl^{−} se mueven casi igual','Porque es dulce','Porque reacciona con los electrodos'],0,'El potencial de unión es mínimo.'],
['carrera','El potencial absoluto de un solo electrodo…',['se mide con un voltímetro','es siempre cero','no se puede medir'],2,'Siempre se mide una diferencia.'],
['carrera','Una pila de concentración saca energía de…',['un metal que se gasta','la mezcla de las dos disoluciones','el calor del cable'],1,'Aumenta la entropía.']],
resumen:['Una pila separa la oxidación y la reducción.','Ánodo: oxidación. Cátodo: reducción.','Por el cable van electrones; por el puente, iones.','La carga disponible se calcula con moles de electrones y F.'],
fuentes:[['OpenStax · Química 2ed, 17.2 Celdas galvánicas',OS+'17-2-celdas-galvanicas'],['Wikipedia · Celda galvánica',wiki('Celda galvánica')],['Wikipedia · Pila Daniell',wiki('Pila Daniell')]]
})

ampliar('Q08.04',{
minutos:45,
pregunta:'¿Por qué el ácido disuelve el hierro y no el oro?',
clave:r`Porque cada sustancia tiene distintas ganas de quedarse con electrones, y esas ganas se pueden ordenar en una lista en voltios: los **potenciales estándar de reducción**. El de arriba se los quita al de abajo. Comparando dos números se sabe si una reacción ocurre, qué voltaje dará una pila y qué metal resiste a qué ácido.`,
objetivos:['Usar la tabla de potenciales estándar.','Predecir reacciones redox.','Relacionar E°, ΔG° y K.','Combinar semirreacciones correctamente.'],
requiere:['Q08.03','Q07.03'],
abre:['Q08.05','Q08.06','Q08.08','Q08.09'],
matematicas:[
{t:'Restar números con signo',p:[
r`$0,34-(-0,76)=1,10$. En una recta numérica es la distancia entre los dos. Si el resultado es negativo, la reacción va en el otro sentido.`]},
{t:'Promedios con peso',p:[
r`Si un tramo de $2$ escalones sube $0,4$ por escalón y otro de $1$ sube $1,0$, la media es $\frac{2\cdot0,4+1\cdot1,0}{3}=0,6$, y no $0,7$. Se promedia contando los escalones.`]}],
niveles:{
base:[
{t:'Una escala con un cero elegido',p:[
r`Solo se miden diferencias, así que hubo que poner un cero: el **electrodo estándar de hidrógeno**, $2H^++2e^-\to H_2$ a $1\ud{bar}$ y $1\ud{M}$. Como el nivel del mar para las montañas: no importa dónde esté el cero, porque solo se usan diferencias. Todo se escribe como **reducción**:`,
{tabla:{cab:['Semirreacción','E° (V)'],filas:[['F_{2} + 2 e^{−} → 2 F^{−}','+2,87'],['Au^{3+} + 3 e^{−} → Au','+1,50'],['Cl_{2} + 2 e^{−} → 2 Cl^{−}','+1,36'],['O_{2} + 4 H^{+} + 4 e^{−} → 2 H_{2}O','+1,23'],['Ag^{+} + e^{−} → Ag','+0,80'],['Fe^{3+} + e^{−} → Fe^{2+}','+0,77'],['Cu^{2+} + 2 e^{−} → Cu','+0,34'],['2 H^{+} + 2 e^{−} → H_{2}','0,00'],['Fe^{2+} + 2 e^{−} → Fe','−0,44'],['Zn^{2+} + 2 e^{−} → Zn','−0,76'],['Al^{3+} + 3 e^{−} → Al','−1,66'],['Li^{+} + e^{−} → Li','−3,04']]}},
r`Arriba a la izquierda, los mejores **oxidantes** (F_{2}). Abajo a la derecha, los mejores **reductores** (Li). Una forma cómoda de leerla: cualquier especie de la izquierda puede oxidar a cualquiera de la derecha que esté **más abajo** que ella. El Ag^{+} oxida al cobre, y el cobre no puede con el Zn^{2+}.`]},
{t:'Quién reacciona con quién',p:[
r`El de mayor $E^\circ$ se reduce; el de menor se oxida. El voltaje es la resta: $E^\circ=E^\circ_{\text{cát}}-E^\circ_{\text{án}}$. Para cinc y cobre, $0,34-(-0,76)=1,10\ud{V}$.`,
r`Los metales con $E^\circ$ **negativo** se disuelven en HCl y sueltan hidrógeno: Mg, Al, Zn, Fe. Los de signo **positivo**, no: Cu, Ag, Au. Por eso estos tres aparecen como metales en la naturaleza y fueron los primeros que usó la humanidad. El cobre sí se disuelve en ácido nítrico, porque allí el oxidante es el nitrato ($+0,96$).`]}],
intermedio:[
{t:'Dos reglas que se olvidan',p:[
{lista:[r`Al **multiplicar** una semirreacción, $E^\circ$ **no** cambia. Es energía por electrón, como el precio por kilo. Ag^{+} tiene $0,80\ud{V}$ tanto si va uno como si van dos.`,r`Al **restar** para una pila se usan los potenciales de reducción de los dos, tal como vienen en la tabla. No hay que cambiar signos y restar a la vez: sería hacerlo dos veces.`]}]},
{t:'Voltios, energía y constante',p:[
{f:r`\Delta G^\circ=-nFE^\circ=-RT\ln K`},
r`A $25$ °C, $\log_{10}K=\frac{nE^\circ}{0,0592}$. Con $1,10\ud{V}$ y dos electrones: $\Delta G^\circ=-212\ud{kJ/mol}$ y $K=10^{37}$. Basta una diferencia de $0,2\ud{V}$ con dos electrones para que la reacción sea prácticamente completa. Los tres datos dicen lo mismo, y el voltaje es con mucho el más fácil de medir: muchas energías de Gibbs de las tablas vienen de un voltímetro.`]},
{t:'Otra vez: termodinámica, no rapidez',p:[
r`El aluminio, con $-1,66\ud{V}$, debería deshacerse en agua. Lo protege una capa de óxido de pocos nanómetros ([[Q08.08]]). Al permanganato le pasa algo parecido: puede oxidar al agua, y sin embargo el frasco dura meses. El potencial dice qué **puede** pasar. Además, cada número de la tabla es para concentraciones $1\ud{M}$ y $25$ °C. Cuando la diferencia es de pocas centésimas, cambiar la concentración puede dar la vuelta a la reacción ([[Q08.05]]).`]}],
carrera:[
{t:'Combinar semirreacciones',p:[
r`Conociendo Fe^{3+}/Fe^{2+} ($+0,77$) y Fe^{2+}/Fe ($-0,44$), ¿cuánto vale Fe^{3+}/Fe? No se suman los voltajes, porque mueven distinto número de electrones. Se suman las **energías**, $nE^\circ$:`,
{f:r`E^\circ=\frac{1\cdot0,77+2\cdot(-0,44)}{3}=-0,04\ud{V}`},
r`Es un promedio con peso. Los diagramas de Latimer y Frost lo sistematizan ([[Q08.09]]). En una **pila**, en cambio, los electrones se igualan y se pueden restar directamente.`]},
{t:'De qué depende E°',p:[
r`Para un metal se puede hacer un ciclo: pasar los átomos a gas, arrancar los electrones y rodear el ion de agua.`,
{tabla:{cab:['Metal','Sublimar','Ionizar','Hidratar','E° (V)'],filas:[['Li','159','520','−520','−3,04'],['Na','107','496','−405','−2,71'],['K','89','419','−321','−2,93']]}},
r`En kJ/mol. El litio es el que más cuesta ionizar y, sin embargo, el más reductor en agua: su ion diminuto se hidrata mejor que ninguno. En otro disolvente el orden cambia. El cobre es noble, más que por otra cosa, porque sus átomos están muy unidos en el metal.`]},
{t:'El medio cambia el potencial',p:[
r`Un ligando que sujete mejor al estado alto lo estabiliza y **baja** el potencial. Para el hierro:`,
{tabla:{cab:['Par','E° (V)'],filas:[['Fe^{3+}/Fe^{2+} en agua','+0,77'],['Con cianuro, Fe(CN)_{6}^{3−/4−}','+0,36'],['Con fenantrolina','+1,11'],['En el citocromo c','+0,25']]}},
r`La naturaleza usa el mismo hierro a docenas de voltajes distintos solo con cambiarle los vecinos. Así construye la escalera de la respiración ([[Q12.09]]). El caso del oro es igual: nadie lo oxida en agua, pero con cianuro basta el aire, porque Au(CN)_{2}^{−} es muy estable. Así se extrae en las minas, con graves problemas de seguridad.`]},
{t:'Potencial formal',p:[
r`$E^\circ$ supone actividades uno. En la práctica se mide el **potencial formal** $E^{\circ\prime}$ en un medio concreto: $+0,70\ud{V}$ para el hierro en HCl $1\ud{M}$ y $+0,68$ en H_{2}SO_{4}. En bioquímica, $E^{\circ\prime}$ es a pH $7$: el oxígeno pasa de $+1,23$ a $+0,82$ y el hidrógeno, de $0$ a $-0,41$. La diferencia entre ellos sigue siendo $1,23$.`]}]},
formulas:[
{n:'Voltaje estándar',f:r`E^\circ=E^\circ_{\text{cátodo}}-E^\circ_{\text{ánodo}}`,d:'Con los dos como potenciales de reducción.'},
{n:'Energía de Gibbs',f:r`\Delta G^\circ=-nFE^\circ`,d:r`$n$: electrones de la ecuación ajustada.`},
{n:'Constante a 25 °C',f:r`\log_{10}K=\frac{nE^\circ}{0,0592}`,d:'Con E° en voltios.'},
{n:'Combinar mitades',f:r`E^\circ_3=\frac{n_1E^\circ_1+n_2E^\circ_2}{n_1+n_2}`,d:'Se suman energías, no voltajes.'}],
ejemplo:{t:'¿Se puede guardar sulfato de cobre en un bote de hierro?',p:[
r`Averigua si el hierro reacciona con Cu^{2+} $1\ud{M}$, el voltaje, $\Delta G^\circ$ y $K$.`,
{pasos:[
['Comparar',r`Cu^{2+}/Cu ($+0,34$) está por encima de Fe^{2+}/Fe ($-0,44$). El cobre se reduce y el hierro se oxida.`],
['Voltaje',r`$0,34-(-0,44)=0,78\ud{V}$.`],
['Energía',r`$-2\cdot96\,485\cdot0,78=-150,5\ud{kJ/mol}$.`],
['Constante',r`$\frac{2\cdot0,78}{0,0592}=26,4$: $K\approx10^{26}$.`]]}],
fin:[r`El bote se agujerearía mientras por dentro se cubre de cobre. En un bote de plata no pasaría nada. Con chatarra de hierro se recupera así el cobre de aguas de mina.`],
comprueba:[['-2*96485[C/mol]*0.78[V]',-150.5,'kJ/mol'],['2*0.78/0.0592',26.35,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué voltaje estándar da una pila de plata ($+0,80$) y cinc ($-0,76$)?`,calc:'0.80[V]+0.76[V]',r:1.56,u:'V',pista:'Mayor menos menor.',sol:r`$0,80-(-0,76)=1,56\ud{V}$.`},
{nivel:'base',p:r`¿Qué voltaje tendría que dar la reacción de cobre con H^{+} para disolverse en HCl?`,calc:'0-0.34',r:-.34,u:'',pista:'El cobre sería el ánodo.',sol:r`$0,00-0,34=-0,34\ud{V}$: negativo, no ocurre.`},
{nivel:'intermedio',p:r`Una reacción de $2$ electrones tiene $E^\circ=0,46\ud{V}$. ¿Cuánto vale $\Delta G^\circ$?`,calc:'-2*96485[C/mol]*0.46[V]',r:-88.8,u:'kJ/mol',pista:r`$-nFE^\circ$.`,sol:r`$-2\cdot96\,485\cdot0,46=-88\,800\ud{J/mol}=-88,8\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`¿Qué exponente de $10$ tiene la $K$ de $2$ Fe^{3+} + $2$ I^{−} → $2$ Fe^{2+} + I_{2}? (I_{2}/I^{−}: $+0,54\ud{V}$.)`,calc:'2*(0.77-0.54)/0.0592',r:7.77,u:'',pista:'Dos electrones.',sol:r`$\frac{2\cdot0,23}{0,0592}=7,77$.`},
{nivel:'carrera',p:r`Con Cu^{2+}/Cu^{+} ($+0,153$) y Cu^{+}/Cu ($+0,521$), ¿cuánto vale Cu^{2+}/Cu, en V?`,calc:'(0.153+0.521)/2',r:.337,u:'',pista:'Un electrón cada una.',sol:r`$\frac{0,153+0,521}{2}=0,337\ud{V}$.`},
{nivel:'carrera',p:r`¿Qué potencial mínimo tendría Ag^{+}/Ag si se calcula para AgCl + e^{−} → Ag + Cl^{−}, con $K_{ps}=1,8\cdot10^{-10}$? En V.`,calc:'0.7996+0.05916*ln(1.8e-10)/ln(10)',r:.223,u:'',pista:r`$E^\circ=0,7996+0,0592\log K_{ps}$.`,sol:r`$0,7996-0,577=0,223\ud{V}$. Coincide con el valor medido, y al revés sirve para obtener $K_{ps}$.`}],
errores:[
['Multiplicar E° por el coeficiente','Es energía por electrón y no cambia.'],
['Sumar potenciales de dos mitades para obtener otra mitad',r`Hay que pasar por $nE^\circ$.`],
['Cambiar el signo y además restar','Se elige un método: restar potenciales de reducción.']],
test:[
['base','El cero de la escala es el electrodo de…',['cobre','hidrógeno','oxígeno'],1,'Por convenio.'],
['base','Un potencial de reducción muy positivo indica…',['un buen oxidante','un buen reductor','un metal pesado'],0,'Se queda con los electrones.'],
['base','¿Qué metal no se disuelve en HCl?',['El cinc','El magnesio','La plata'],2,'Su potencial es positivo.'],
['intermedio',r`Si se duplica una semirreacción, $E^\circ$…`,['se duplica','se queda igual','se divide entre dos'],1,'Es una propiedad intensiva.'],
['intermedio',r`$E^\circ$ positivo para la reacción completa significa…`,[r`$\Delta G^\circ$ negativa`,r`$K<1$`,'que absorbe calor'],0,r`$\Delta G^\circ=-nFE^\circ$.`],
['intermedio','El cobre se disuelve en ácido nítrico porque…',['los H^{+} son más fuertes','el nítrico está caliente','el nitrato es mejor oxidante'],2,r`Tiene $+0,96\ud{V}$.`],
['carrera','El litio es tan reductor en agua por…',['su gran masa','la hidratación de su ion','su baja energía de ionización'],1,'Compensa de sobra lo que cuesta ionizarlo.'],
['carrera','El oro se oxida con aire en presencia de cianuro porque…',['el cianuro es un oxidante','sube la temperatura','el complejo estabiliza el Au^{+}'],2,'Su potencial baja mucho.'],
['carrera',r`Para hallar $E^\circ$ de Fe^{3+}/Fe se promedia…`,['contando los electrones de cada paso','los dos voltajes sin más','solo el paso lento'],0,r`Se suman $nE^\circ$.`]],
resumen:['Los potenciales ordenan a los oxidantes y los reductores.','El mayor se reduce; el menor se oxida.','E°, ΔG° y K son la misma información.','El potencial cambia con los ligandos y con el medio.'],
fuentes:[['OpenStax · Química 2ed, 17.3 Potenciales del electrodo y de la celda',OS+'17-3-potenciales-del-electrodo-y-de-la-celda'],['OpenStax · Química 2ed, 17.4 Potencial, energía libre y equilibrio',OS+'17-4-potencial-energia-libre-y-equilibrio'],['Wikipedia · Potencial normal de electrodo',wiki('Potencial normal de electrodo')],['Wikipedia · Electrodo estándar de hidrógeno',wiki('Electrodo estándar de hidrógeno')]]
})

ampliar('Q08.05',{
minutos:50,
pregunta:'¿Por qué el voltaje de una pila baja según se gasta?',
clave:r`Porque el voltaje mide lo lejos que está la reacción de su equilibrio. Al gastarse los reactivos y acumularse los productos, la distancia se acorta. La ecuación de **Nernst** lo cuenta: el voltaje estándar menos un término con el logaritmo de $Q$. Cuando $Q=K$, el voltaje es cero y la pila está muerta.`,
objetivos:['Aplicar la ecuación de Nernst a una pila y a una mitad.','Ver el efecto del pH en un potencial.','Obtener constantes de equilibrio con medidas de voltaje.','Entender los electrodos selectivos.'],
requiere:['Q08.04','Q06.03'],
abre:['Q08.09','Q08.10','Q11.10'],
matematicas:[
{t:'De neperiano a decimal',p:[
r`$\ln x=2,303\log_{10}x$. A $25$ °C, $\frac{RT}{F}=0,02569\ud{V}$, y multiplicado por $2,303$ da $0,05916$. Se escribe $0,0592$. A otra temperatura el número cambia en proporción a $T$: a $37$ °C, $0,0615$.`]}],
niveles:{
base:[
{t:'La ecuación',p:[
{f:r`E=E^\circ-\frac{0,0592}{n}\log_{10}Q\qquad(25\ \text{°C})`},
r`$Q$ se escribe como siempre: productos entre reactivos, sin sólidos ([[Q07.02]]). Para la pila Daniell, $Q=\frac{[Zn^{2+}]}{[Cu^{2+}]}$. Si hay más cobre que cinc, $Q<1$, el logaritmo es negativo y el voltaje **sube** sobre $1,10$.`,
{tabla:{cab:['[Zn^{2+}]/[Cu^{2+}]','E (V)'],filas:[['0,001','1,19'],['1','1,10'],['1000','1,01'],['10⁶','0,92'],['10³⁷','0']]}},
r`La pila casi no baja hasta que queda poquísimo cobre, y entonces se hunde. Es lo que se nota en una linterna: luce bien mucho tiempo y de pronto se apaga. También explica por qué un voltímetro es mal indicador de cuánto queda. Un móvil no se fía del voltaje para dar el porcentaje de batería: cuenta los culombios que entran y salen.`]},
{t:'Una comprobación rápida',p:[
r`Antes de sustituir conviene predecir el sentido. Si hay muchos reactivos, la reacción tiene más empuje y el voltaje debe salir **mayor** que $E^\circ$. Si hay muchos productos, menor. Cuando el resultado va al revés, casi siempre se ha escrito $Q$ invertido o se ha confundido el ánodo con el cátodo.`]},
{t:'Diez veces, un paso fijo',p:[
r`Cada vez que $Q$ se multiplica por diez, el voltaje baja $\frac{59}{n}\ud{mV}$. Con un electrón, $59$; con dos, $30$. El efecto de la concentración es pequeño, pero un voltímetro mide milivoltios sin esfuerzo. Así que el voltaje es una forma estupenda de **medir concentraciones**, incluso de cosas que apenas están.`]}],
intermedio:[
{t:'Nernst para media pila',p:[
r`Se puede aplicar a cada electrodo por separado, escrito como reducción:`,
{f:r`E=E^\circ-\frac{0,0592}{n}\log_{10}\frac{[\mathrm{Red}]}{[\mathrm{Ox}]}`},
r`Para Cu^{2+} $0,010\ud{M}$: $0,34-0,0296\cdot\log100=0,281\ud{V}$. El sólido no aparece porque su actividad es uno. Con menos iones que recoger, el cobre es menos oxidante. El voltaje de la pila es la resta de los dos.`]},
{t:'El pH cambia el poder oxidante',p:[
r`Si en la semirreacción hay H^{+}, el potencial depende del pH. Para el permanganato, con $8$ H^{+} y $5$ electrones, baja $0,0592\cdot\frac85=0,095\ud{V}$ por unidad de pH. De $+1,51$ a pH $0$ queda en $+0,85$ a pH $7$. Por eso se usa en ácido.`,
r`Para el hidrógeno: $E=-0,0592\,pH$. A pH $7$, $-0,41\ud{V}$. Y el oxígeno, $E=1,23-0,0592\,pH$. El agua es estable entre esas dos rectas: por encima se oxida a O_{2} y por debajo se reduce a H_{2} ([[Q08.09]]).`]},
{t:'El equilibrio, con un voltímetro',p:[
r`Se hace una pila en la que la reacción total sea la que interesa. Para AgCl ⇌ Ag^{+} + Cl^{−} se combinan Ag^{+}/Ag ($0,7996$) y AgCl/Ag ($0,2223$): $E^\circ=-0,5773\ud{V}$ y $\log K=-9,76$. Sale $K_{ps}=1,7\cdot10^{-10}$, un número imposible de obtener pesando. Lo mismo sirve para la constante de un complejo: se mide el potencial de la plata antes y después de añadir amoniaco, y la bajada dice cuánta plata libre queda. Con una plata mil millones de veces más diluida el voltaje solo cambia medio voltio, y eso lo mide cualquier aparato barato.`]}],
carrera:[
{t:'De dónde viene',p:[
r`Se parte de $\Delta G=\Delta G^\circ+RT\ln Q$ ([[Q07.03]]) y de que el trabajo eléctrico máximo es $-\Delta G=nFE$. Se divide entre $-nF$:`,
{f:r`E=E^\circ-\frac{RT}{nF}\ln Q`},
r`En rigor, $Q$ lleva actividades. En una disolución $0,1\ud{M}$ de un ion doble, usar concentraciones desvía unos $20\ud{mV}$. Midiendo a muchas concentraciones y extrapolando a cero se obtiene a la vez $E^\circ$ y el coeficiente de actividad. Así se comprobó la teoría de Debye y Hückel.`]},
{t:'Con la temperatura',p:[
r`De $\left(\frac{\partial\Delta G}{\partial T}\right)_p=-\Delta S$ sale $\frac{\dd E^\circ}{\dd T}=\frac{\Delta S^\circ}{nF}$. Basta medir el voltaje a tres temperaturas para conocer $\Delta S^\circ$ y luego $\Delta H^\circ$, sin calorímetro. Para la pila Daniell son solo $-0,1\ud{mV/K}$. Las pilas pierden mucho en frío, pero no por esto, sino porque los iones se mueven más despacio y sube la resistencia interna.`]},
{t:'Membranas selectivas',p:[
r`Si una membrana solo deja pasar un ion, entre sus caras aparece un potencial:`,
{f:r`E=\frac{RT}{zF}\ln\frac{a_{fuera}}{a_{dentro}}`},
r`El electrodo de **pH** lo hace con vidrio. El de fluoruro, con un cristal de LaF_{3}, y detecta $10^{-6}\ud{M}$ en el agua del grifo. En el hospital se miden así Na^{+}, K^{+} y Ca^{2+} en una gota de sangre. El problema son los iones parecidos, que se tienen en cuenta con la ecuación de **Nikolsky**: $a_i+\sum K_{ij}a_j^{z_i/z_j}$. Con una sensibilidad de $59\ud{mV}$ por década, un error de $1\ud{mV}$ es un $4\ud{\%}$ en la concentración, y el doble con un ion de dos cargas. Por eso se calibran cada pocas horas, con patrones que rodeen el valor esperado y a la misma temperatura que la muestra. Aun así son imbatibles por su comodidad: dan el resultado en segundos, sin reactivos y sin gastar la muestra.`]},
{t:'Una neurona en reposo',p:[
r`Dentro de la célula hay $140\ud{mM}$ de K^{+} y fuera, $4$. A $37$ °C, el potencial de Nernst del potasio es $61,5\cdot\log\frac{4}{140}=-95\ud{mV}$. El del sodio ($12$ dentro y $145$ fuera), $+67$. La membrana en reposo deja pasar sobre todo potasio y se queda en $-70$. Al abrirse los canales de sodio salta hacia $+40$: es el **potencial de acción** ([[B12.03]]).`,
r`No hay metales ni electrodos, pero la física es exactamente la misma que en la pila de concentración.`]}]},
formulas:[
{n:'Nernst',f:r`E=E^\circ-\frac{RT}{nF}\ln Q`,d:r`$\frac{RT}{F}=25,69\ud{mV}$ a $25$ °C.`},
{n:'A 25 °C',f:r`E=E^\circ-\frac{0,0592}{n}\log_{10}Q`,d:'En voltios.'},
{n:'Efecto del pH',f:r`E=E^\circ-0,0592\,\frac mn\,pH`,d:r`$m$ protones y $n$ electrones, con lo demás en estado estándar.`},
{n:'Entropía',f:r`\frac{\dd E^\circ}{\dd T}=\frac{\Delta S^\circ}{nF}`,d:'El voltaje como termómetro de la entropía.'}],
ejemplo:{t:'Una pila que no está en condiciones estándar',p:[
r`Calcula el voltaje a $25$ °C de Zn | Zn^{2+} ($0,50\ud{M}$) || Ag^{+} ($0,0010\ud{M}$) | Ag.`,
{pasos:[
['Reacción','Zn + 2 Ag^{+} → Zn^{2+} + 2 Ag, con dos electrones.'],
['Estándar',r`$0,80+0,76=1,56\ud{V}$.`],
['Q',r`$\frac{0,50}{0,0010^2}=5,0\cdot10^{5}$. La plata va al cuadrado.`],
['Nernst',r`$1,56-0,0296\cdot5,70=1,39\ud{V}$.`]]}],
fin:[r`Aunque haya mil veces menos plata, solo se pierden $0,17\ud{V}$. Para anular la pila, la plata tendría que bajar hasta $10^{-26}\ud{M}$.`],
comprueba:[['1.56-0.05916/2*ln(0.50/0.0010^2)/ln(10)',1.391,''],['0.05916/2*ln(5.0e5)/ln(10)',.1686,'']]},
ejercicios:[
{nivel:'base',p:r`Una pila de dos electrones tiene $E^\circ=1,10\ud{V}$ y $Q=100$. ¿Qué voltaje da a $25$ °C?`,calc:'1.10-0.0592/2*2',r:1.041,u:'',tol:.001,pista:r`$\log100=2$.`,sol:r`$1,10-0,0592=1,041\ud{V}$.`},
{nivel:'base',p:r`¿Cuántos milivoltios cambia un electrodo de K^{+} a $25$ °C si la concentración se multiplica por $10$?`,calc:'8.314*298.15/96485*ln(10)*1000',r:59.2,u:'',pista:'Un electrón.',sol:r`$59,2\ud{mV}$.`},
{nivel:'intermedio',p:r`¿Qué potencial tiene el oxígeno ($E^\circ=1,23\ud{V}$) a pH $7$ y $1\ud{bar}$, en V?`,calc:'1.23-0.0592*7',r:.816,u:'',pista:'Cuatro protones y cuatro electrones.',sol:r`$1,23-0,414=0,816\ud{V}$.`},
{nivel:'intermedio',p:r`Un electrodo de plata marca $0,500\ud{V}$ ($E^\circ=0,800$). ¿Qué $[Ag^+]$ hay, en mol/L, dividida entre $10^{-6}$?`,calc:'exp(ln(10)*(0.500-0.800)/0.05916)/1e-6',r:8.5,u:'',tol:.01,pista:r`$\log[Ag^+]=\frac{E-E^\circ}{0,0592}$.`,sol:r`$10^{-5,07}=8,5\cdot10^{-6}\ud{M}$: $8,5$.`},
{nivel:'carrera',p:r`Una pila de dos electrones tiene $\frac{\dd E}{\dd T}=-0,45\ud{mV/K}$. ¿Cuánto vale $\Delta S$?`,calc:'-2*96485[C/mol]*0.45e-3[V/K]',r:-86.8,u:'J/mol/K',pista:r`$\Delta S=nF\frac{\dd E}{\dd T}$.`,sol:r`$-192\,970\cdot4,5\cdot10^{-4}=-86,8\ud{J/(mol\,K)}$.`},
{nivel:'carrera',p:r`Una célula tiene $120\ud{mM}$ de K^{+} dentro y $5,0$ fuera, a $310\ud{K}$. ¿Qué potencial de Nernst le corresponde?`,calc:'8.314[J/mol/K]*310[K]/96485[C/mol]*ln(5.0/120)',r:-84.9,u:'mV',pista:'Fuera entre dentro.',sol:r`$26,71\cdot(-3,178)=-84,9\ud{mV}$.`}],
errores:[
['Usar 0,0592 a cualquier temperatura','Vale a 25 °C. Cambia en proporción a los kelvin.'],
['Olvidar los exponentes en Q','Cada concentración va elevada a su coeficiente.'],
['Creer que una pila se agota cuando se acaba el voltaje estándar','Se agota cuando Q llega a K.']],
test:[
['base','Al gastarse una pila, Q…',['aumenta','disminuye','no cambia'],0,'Hay más productos y menos reactivos.'],
['base','Si Q = 1, el voltaje es…',['cero','infinito','el estándar'],2,r`$\log1=0$.`],
['base','Una pila está agotada cuando…',['Q = 1','Q = K','se enfría'],1,'Está en equilibrio.'],
['intermedio','El permanganato oxida más en medio ácido porque…',['se disuelve mejor','los H^{+} son reactivos de su reducción','el ácido lo calienta'],1,'Su potencial sube con [H^{+}].'],
['intermedio','Aumentar [Cu^{2+}] en una pila Daniell…',['baja el voltaje','no hace nada','sube el voltaje'],2,'Es un reactivo.'],
['intermedio','Un voltímetro permite medir una Kps porque…',['detecta concentraciones muy bajas','calienta la muestra','disuelve el precipitado'],0,'El voltaje va con el logaritmo.'],
['carrera','Las pilas rinden mal en frío sobre todo porque…',['cambia la constante de Faraday','el voltaje estándar se hace negativo','los iones se mueven peor'],2,'Sube la resistencia interna.'],
['carrera','Un milivoltio de error en un electrodo de un ion con dos cargas supone…',['un 0,1 %','un 8 %','un 50 %'],1,'El doble que con una carga.'],
['carrera','El potencial de reposo de una neurona se parece al del potasio porque…',['la membrana deja pasar sobre todo K^{+}','no hay sodio','el potasio es un metal'],0,'Domina el ion más permeable.']],
resumen:['El voltaje depende de la distancia al equilibrio.','Cada factor diez en Q cambia 59/n milivoltios a 25 °C.','Si hay H^{+}, el potencial depende del pH.','Medir voltajes es medir concentraciones y constantes.'],
fuentes:[['OpenStax · Química 2ed, 17.4 Potencial, energía libre y equilibrio',OS+'17-4-potencial-energia-libre-y-equilibrio'],['Wikipedia · Ecuación de Nernst',wiki('Ecuación de Nernst')],['Wikipedia · Potencial de reducción',wiki('Potencial de reducción')]]
})

ampliar('Q08.06',{
minutos:50,
pregunta:'¿Cómo se obtiene aluminio, si ningún reductor corriente se lo quita al oxígeno?',
clave:r`Con electricidad. La **electrólisis** empuja una reacción en el sentido en que no iría sola, como una bomba que sube agua. Hace falta un voltaje mínimo para que empiece. A partir de ahí manda la **carga**: por cada mol de electrones que pasa se obtiene una cantidad fija de sustancia, sea cual sea el voltaje.`,
objetivos:['Explicar en qué se diferencian pila y electrólisis.','Usar las leyes de Faraday.','Predecir qué se forma en cada electrodo.','Calcular rendimiento y consumo de energía.'],
requiere:['Q08.04','Q05.04'],
abre:['Q08.07','Q08.10','Q09.02','Q11.10'],
matematicas:[
{t:'Una cadena de factores',p:[
r`Amperios por segundos dan culombios. Entre $96\,485$, moles de electrones. Entre los electrones de cada ion, moles de sustancia. Por la masa molar, gramos. Escrito con unidades, cada paso tacha la anterior.`]}],
niveles:{
base:[
{t:'Al revés que una pila',p:[
r`Se conecta una fuente y se fuerza a los electrones a entrar donde no quieren. Con sal común **fundida** a $800$ °C:`,
{lista:['**Cátodo**, polo negativo: Na^{+} + e^{−} → Na.','**Ánodo**, polo positivo: 2 Cl^{−} → Cl_{2} + 2 e^{−}.']},
{tabla:{cab:['','Pila','Electrólisis'],filas:[['La reacción','Va sola','Hay que forzarla'],['Energía','Da electricidad','La consume'],['Ánodo','Oxidación, polo −','Oxidación, polo +'],['Cátodo','Reducción, polo +','Reducción, polo −']]}},
r`Lo que no cambia es el nombre: en el ánodo siempre se oxida. Cargar un móvil es hacer una electrólisis: al enchufarlo, la reacción de la batería va hacia atrás.`]},
{t:'Las leyes de Faraday',p:[
r`Michael Faraday las midió en 1834, antes de que se conociera el electrón:`,
{f:r`m=\frac{I\,t}{F}\cdot\frac{M}{n}`},
r`$I$ es la corriente; $t$, el tiempo; $n$, los electrones por ion, y $F=96\,485\ud{C/mol}$. Con $2,00\ud{A}$ durante una hora sobre Cu^{2+}: $7200\ud{C}$, $0,0746\ud{mol}$ de electrones, $0,0373$ de cobre y $2,37\ud{g}$.`,
r`Con la misma carga sale la mitad de moles de un ion doble que de uno sencillo, y la tercera parte de uno triple. Fue una de las primeras pistas de que la electricidad viene en paquetes.`]}],
intermedio:[
{t:'Quién gana en agua',p:[
r`En una disolución compite el agua. En el cátodo se reduce lo que tenga el potencial **más alto**; en el ánodo se oxida lo que lo tenga **más bajo**.`,
{tabla:{cab:['Disolución','Cátodo','Ánodo'],filas:[['CuSO_{4}, electrodos inertes','Cu','O_{2}'],['NaCl diluida','H_{2}','O_{2}'],['NaCl concentrada','H_{2}','Cl_{2}'],['Na_{2}SO_{4}','H_{2}','O_{2}'],['CuSO_{4}, ánodo de cobre','Cu','El propio cobre se disuelve']]}},
r`Nunca se obtiene sodio de agua salada: el agua se reduce mucho antes. Y en la salmuera, los números dicen que debería salir O_{2} ($0,82\ud{V}$ a pH $7$) y no Cl_{2} ($1,36$), pero sale cloro. Formar O_{2} es lento y necesita un voltaje extra, la **sobretensión** ([[Q08.10]]). De ahí vive toda la industria del cloro y la sosa.`]},
{t:'Usos grandes',p:[
{lista:['**Aluminio** (Hall-Héroult): alúmina disuelta en criolita fundida a 960 °C. El ánodo de carbón se quema y da CO_{2}.','**Cobre puro**: el ánodo impuro se disuelve y el 99,99 % se deposita en el cátodo. En el barro del fondo quedan oro y plata.','**Cloro y sosa**: la membrana separa los dos productos.','**Baños de metal**: cromo, níquel, oro. La pieza es el cátodo.','**Hidrógeno verde**: agua y electricidad renovable.']}]},
{t:'Energía y rendimiento',p:[
r`La energía es $W=VIt=VQ$. Con el voltaje mínimo sería la de Gibbs; con el real, más. El **rendimiento de corriente** compara lo obtenido con lo que dice Faraday. Hacer un kilo de aluminio pide $2,98\ud{kA\,h}$ y unos $4,2\ud{V}$: $12,5\ud{kWh}$ en teoría y unos $13$ a $15$ en la fábrica. Reciclar una lata gasta el $5\ud{\%}$.`,
r`Con el hidrógeno pasa algo parecido. Por cada kilo hacen falta $26,6\ud{kA\,h}$, sea cual sea la celda. Lo único que se puede mejorar es el voltaje: cada décima de voltio que se ahorra son $2,7\ud{kWh}$ menos por kilo. Como la electricidad es más de la mitad del precio final, de ahí vienen tantos esfuerzos por encontrar mejores electrodos.`]}],
carrera:[
{t:'El voltaje real',p:[
{f:r`V=|E_{eq}|+\eta_a+|\eta_c|+IR`},
r`$\eta$ son las sobretensiones de cada electrodo, e $IR$, la caída en el líquido, la membrana y los cables. Para partir agua, $E_{eq}=1,23\ud{V}$. Un electrolizador alcalino trabaja a $1,9$. Casi todo el exceso está en el ánodo, porque formar O_{2} exige cuatro electrones y cuatro protones en varios pasos.`,
r`Hay otro número importante: $1,48\ud{V}$, el voltaje **termoneutro**, $\frac{\Delta H}{nF}$. Entre $1,23$ y $1,48$, la celda absorbe calor del ambiente; por encima, se calienta. Referido al poder calorífico superior, el rendimiento es $\frac{1,48}{V}$: a $1,9\ud{V}$, un $78\ud{\%}$. Un kilo de H_{2} cuesta unos $50\ud{kWh}$ y devuelve $39,4$.`]},
{t:'El coste climático del aluminio',p:[
r`$2Al_2O_3+3C\to4Al+3CO_2$. Del carbón salen $1,22\ud{t}$ de CO_{2} por tonelada de metal; en la práctica, unas $1,5$. Si la electricidad es de carbón se añaden más de $10$. Por eso las fundiciones se instalan donde hay saltos de agua, como Islandia o Canadá. Se prueban ánodos **inertes**, que darían O_{2} en vez de CO_{2}. Cuestan $1\ud{V}$ más, y encontrar un material que aguante criolita a $960$ °C ha llevado décadas.`]},
{t:'Coulombimetría: analizar con amperios',p:[
r`Si el rendimiento es del $100\ud{\%}$, contar electrones es contar moléculas. En la valoración de **Karl Fischer** se genera yodo por electrólisis, y cada yodo gasta un agua: $2\ud{mol}$ de electrones por mol de H_{2}O. Detecta $10\ud{\mu g}$ de agua en un aceite o un medicamento. No hace falta patrón: la constante de Faraday lo es. Con la misma idea se midió $F$ con seis cifras depositando plata.`]},
{t:'Fabricar moléculas con un enchufe',p:[
r`La **electrosíntesis** sustituye oxidantes tóxicos por electrones. El adiponitrilo, materia prima del nailon, se hace así desde los años sesenta: cientos de miles de toneladas al año. Hoy se busca reducir el CO_{2} a CO, etileno o metanol. Sobre cobre sale una mezcla de más de diez productos, y el rendimiento de cada uno depende de la cara del cristal, el pH y el voltaje. Cada electrón que se va a hacer H_{2} es un electrón perdido.`]}]},
formulas:[
{n:'Faraday',f:r`m=\frac{ItM}{nF}`,d:r`$n$: electrones por ion.`},
{n:'Gas obtenido',f:r`V=\frac{It}{nF}\cdot\frac{RT}{p}`,d:r`$n=2$ para H_{2} y Cl_{2}; $4$ para O_{2}.`},
{n:'Energía por kilo',f:r`w=\frac{nFV}{M}`,d:'Divide entre el rendimiento de corriente.'},
{n:'Voltaje de trabajo',f:r`V=|E_{eq}|+\eta_a+|\eta_c|+IR`,d:'Siempre mayor que el mínimo.'}],
ejemplo:{t:'Cromar una moto',p:[
r`Un parachoques de $0,30\ud{m^2}$ recibe $0,50\ud{\mu m}$ de cromo ($7,19\ud{g/cm^3}$, $52,00\ud{g/mol}$) desde Cr(VI), con $600\ud{A}$ y un rendimiento de corriente del $15\ud{\%}$. ¿Cuánto tarda?`,
{pasos:[
['Masa',r`$0,30\cdot5,0\cdot10^{-7}=1,5\cdot10^{-7}\ud{m^3}$, que son $1,08\ud{g}$.`],
['Electrones',r`$\frac{1,08}{52,00}\cdot6=0,124\ud{mol}$.`],
['Carga ideal y real',r`$12\,000\ud{C}$, y entre $0,15$, $80\,100\ud{C}$.`],
['Tiempo',r`$\frac{80\,100}{600}=133\ud{s}$.`]]}],
fin:[r`El $85\ud{\%}$ de la corriente se va en hacer hidrógeno, que arrastra una niebla de Cr(VI) cancerígeno. Por eso el baño de Cr(III) lo está sustituyendo.`],
comprueba:[['0.30[m^2]*0.50[μm]*7190[kg/m^3]',1.0785,'g'],['1.0785[g]/52.00[g/mol]*6*96485[C/mol]/0.15/600[A]',133.4,'s']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos moles de electrones son $5,00\ud{A}$ durante $1930\ud{s}$?`,calc:'5.00[A]*1930[s]/96485[C/mol]',r:.1,u:'mol',pista:r`$\frac{It}{F}$.`,sol:r`$\frac{9650}{96\,485}=0,1\ud{mol}$.`},
{nivel:'base',p:r`Con $0,30\ud{mol}$ de electrones, ¿cuántos gramos de aluminio ($26,98$) se obtienen?`,calc:'0.30/3*26.98',r:2.7,u:'',pista:'Tres por átomo.',sol:r`$0,10\cdot26,98=2,7\ud{g}$.`},
{nivel:'intermedio',p:r`¿Cuánto tarda en depositarse $1,00\ud{g}$ de plata ($107,87$) con $0,500\ud{A}$?`,calc:'1.00[g]/107.87[g/mol]*96485[C/mol]/0.500[A]',r:29.8,u:'min',pista:'Un electrón por ion.',sol:r`$894\ud{C}$ entre $0,500\ud{A}$ son $1789\ud{s}=29,8\ud{min}$.`},
{nivel:'intermedio',p:r`¿Qué volumen de H_{2} sale a $298\ud{K}$ y $1,00\ud{bar}$ con $10,0\ud{A}$ en una hora?`,calc:'10.0[A]*1[h]/(2*96485[C/mol])*8.314[J/mol/K]*298[K]/1.00[bar]',r:4.62,u:'L',pista:'Dos electrones por molécula.',sol:r`$0,1866\ud{mol}$ por $24,78\ud{L/mol}$: $4,62\ud{L}$.`},
{nivel:'carrera',p:r`¿Cuántos kWh por kilo gasta una celda de aluminio a $4,20\ud{V}$ con un $94\ud{\%}$ de rendimiento de corriente?`,calc:'3*96485[C/mol]*4.20[V]/26.98[g/mol]/0.94*1[kg]/3.6e6[J]',r:13.3,u:'',pista:r`$w=\frac{nFV}{M\eta}$.`,sol:r`$45,06\ud{MJ/kg}$ entre $0,94$ son $47,9$: $13,3\ud{kWh}$.`},
{nivel:'carrera',p:r`Un Karl Fischer gasta $0,536\ud{C}$ con una muestra. ¿Cuántos μg de agua tenía?`,calc:'0.536[C]/(2*96485[C/mol])*18.015[g/mol]',r:50,u:'μg',pista:'Dos electrones por molécula de agua.',sol:r`$2,78\cdot10^{-6}\ud{mol}$, que son $50\ud{\mu g}$.`}],
errores:[
['Pensar que más voltaje da más producto','Cuenta la carga. El voltaje influye porque cambia la corriente o lo que reacciona.'],
['Olvidar los electrones por ion','Un Al^{3+} cuesta el triple que un Ag^{+}.'],
['Creer que del agua salada sale sodio','Se reduce el agua y sale hidrógeno.']],
test:[
['base','En una electrólisis, el cátodo es el polo…',['positivo','negativo','que no reacciona'],1,'La fuente le mete electrones.'],
['base','La masa depositada depende de…',['la carga que pasa','el color del baño','el tamaño de la fuente de corriente'],0,'Primera ley de Faraday.'],
['base','Cargar una batería es…',['hacer que dé corriente','cambiarle el líquido','una electrólisis'],2,'Su reacción va hacia atrás.'],
['intermedio','En la salmuera concentrada, en el ánodo sale…',['cloro','oxígeno, siempre','sodio'],0,'El oxígeno necesita más sobretensión.'],
['intermedio','Al refinar cobre, el oro del ánodo impuro…',['se disuelve primero','se deposita en el cátodo','cae al fondo'],2,'Es demasiado noble para oxidarse allí.'],
['intermedio','¿Por qué se recicla aluminio?',['Porque es escaso en la corteza','Porque ahorra casi toda la energía','Porque el nuevo es peor'],1,'Cuesta un 5 % de hacerlo nuevo.'],
['carrera','Trabajar por encima del voltaje termoneutro hace que la celda…',['se enfríe','se caliente','se pare'],1,'Sobra energía.'],
['carrera','La coulombimetría no necesita patrón porque…',['mide la carga, y F es conocida','usa muy poca muestra','el yodo es un patrón primario'],0,'Cuenta electrones.'],
['carrera','En la reducción de CO_{2} en agua, la competencia principal es…',['la oxidación del cobre','la fusión del electrodo','la formación de H_{2}'],2,'Roba electrones.']],
resumen:['La electrólisis fuerza una reacción con energía eléctrica.','La cantidad formada es proporcional a la carga.','En agua compiten los iones y el propio disolvente.','El voltaje real supera al mínimo por sobretensiones y resistencias.'],
fuentes:[['OpenStax · Química 2ed, 17.7 Electrólisis',OS+'17-7-electrolisis'],['Wikipedia · Leyes de Faraday de la electrólisis',wiki('Leyes de Faraday de la electrólisis')],['Wikipedia · Proceso Hall-Héroult',wiki('Proceso Hall-Héroult')]]
})

ampliar('Q08.07',{
minutos:50,
pregunta:'¿Por qué el móvil lleva litio y el coche de gasolina, plomo?',
clave:r`Porque no hay batería mejor en todo. El litio es ligero y da mucho voltaje: guarda mucha energía por kilo. El plomo pesa, pero es barato, aguanta el frío y da de golpe los cientos de amperios del arranque. Elegir una batería es repartir puntos entre **energía, potencia, vida, seguridad y precio**.`,
objetivos:['Comparar pilas, baterías recargables y pilas de combustible.','Calcular capacidad y energía específica.','Explicar cómo funciona una de ion litio.','Entender por qué envejecen.'],
requiere:['Q08.03','Q08.06'],
abre:['Q13.04','Q13.11'],
matematicas:[
{t:'De amperios hora a vatios hora',p:[
r`Capacidad por voltaje: $3,0\ud{A\,h}\cdot3,7\ud{V}=11,1\ud{W\,h}$. Dividir entre la masa da la energía específica. $1\ud{A\,h}=3600\ud{C}$, y un mol de electrones son $26,8\ud{A\,h}$.`]}],
niveles:{
base:[
{t:'De usar y tirar, o recargar',p:[
r`Una **pila primaria** se gasta una vez. La **alcalina** tiene cinc en polvo y MnO_{2} en KOH: $1,5\ud{V}$. Las **secundarias** se recargan, porque al meter corriente los materiales vuelven a su sitio. Si al volver no quedan igual, la batería envejece.`,
{tabla:{cab:['Tipo','Voltaje (V)','W·h/kg','Ciclos','Uso'],filas:[['Alcalina','1,5','100 a 160','1','Mandos, juguetes'],['Plomo y ácido','2,0','30 a 45','200 a 500','Arranque de coches'],['Níquel-hidruro','1,2','60 a 100','500 a 1000','Recargables AA'],['Ion litio','3,2 a 3,8','150 a 280','1000 a 5000','Móviles, coches eléctricos']]}},
r`La gasolina da $12\,000\ud{W\,h/kg}$. Un motor de coche aprovecha una cuarta parte y uno eléctrico, casi todo, pero la distancia sigue siendo enorme. Por eso hay coches de batería y no aviones grandes.`]},
{t:'La del coche de siempre',p:[
r`Seis celdas de $2\ud{V}$ en serie, con ácido sulfúrico:`,
{f:r`Pb+PbO_2+2H_2SO_4\rightleftharpoons2PbSO_4+2H_2O`},
r`Al descargarse se gasta el ácido, y midiendo la densidad del líquido se sabe cuánto queda. Si se deja descargada semanas, el PbSO_{4} crece en cristales grandes que ya no reaccionan: se ha **sulfatado**. Es la más reciclada del mundo: en muchos países se recupera más del $95\ud{\%}$.`]}],
intermedio:[
{t:'El litio que va y viene',p:[
r`Aquí no se disuelve nada. Los iones Li^{+} entran y salen de dos materiales con huecos, como libros entre dos estanterías:`,
{figura:esquema({alto:215,titulo:'Batería de ion litio al descargarse',piezas:[
['trazo','M40 60h110v110h-110z',{color:'var(--tinta)'}],['trazo','M50 80h90M50 105h90M50 130h90M50 155h90',{color:'var(--tinta)',grosor:4}],
['trazo','M410 60h110v110h-110z',{color:'var(--c2)'}],['trazo','M420 80h90M420 105h90M420 130h90M420 155h90',{color:'var(--c2)',grosor:4}],
['trazo','M280 55V175',{color:'var(--borde)',raya:true}],['texto',280,48,'separador'],
['circulo',75,92,6,{color:'var(--c4)',relleno:'var(--c4)'}],['circulo',110,117,6,{color:'var(--c4)',relleno:'var(--c4)'}],['circulo',85,142,6,{color:'var(--c4)',relleno:'var(--c4)'}],['circulo',450,117,6,{color:'var(--c4)',relleno:'var(--c4)'}],
['flecha',165,117,395,117,'',{color:'var(--c4)'}],['texto',225,107,'Li⁺',{color:'var(--c4)'}],
['trazo','M95 58V22H465V58',{color:'var(--tinta)'}],['flecha',200,22,340,22,'',{color:'var(--c1)'}],['texto',370,16,'e⁻',{color:'var(--c1)'}],
['texto',95,195,'grafito (−)'],['texto',465,195,'óxido metálico (+)']]}),pie:'Al descargarse, los iones van por dentro y los electrones por fuera. Al cargar, todo al revés.'},
{f:r`LiC_6+CoO_2\rightleftharpoons C_6+LiCoO_2\qquad3,7\ud{V}`},
r`El líquido es una sal de litio en carbonatos orgánicos, porque a $3,7\ud{V}$ el agua se descompondría. Arde con facilidad: si un golpe o un fallo juntan los electrodos, el calor desata más reacciones y llega la **fuga térmica**.`,
r`John Goodenough, Stanley Whittingham y Akira Yoshino recibieron el Nobel de 2019 por ella.`]},
{t:'Pilas de combustible',p:[
r`No se gastan ni se cargan: se alimentan. En una cara entra H_{2} y se oxida en platino. Los protones cruzan una membrana de polímero y los electrones dan la vuelta por fuera. En la otra cara, con O_{2}, se forma agua. El voltaje ideal es $1,23\ud{V}$; el de trabajo, unos $0,65$, un $50\ud{\%}$ de la energía del hidrógeno.`,
r`Las llevan autobuses, carretillas y naves espaciales. Su problema no está tanto en la pila como en producir y guardar el hidrógeno.`]}],
carrera:[
{t:'De dónde salen los W·h/kg',p:[
r`La capacidad teórica de un material es $q=\frac{nF}{3,6M}$ en mA·h/g. El grafito, con un Li cada seis C, da $372$. El litio metálico, $3860$. El LiCoO_{2} tiene $274$, pero solo se puede sacar poco más de la mitad del litio antes de que la estructura se derrumbe.`,
{tabla:{cab:['Cátodo','mA·h/g útiles','V frente a Li','Rasgo'],filas:[['LiCoO_{2}','145 a 165','3,9','Denso; cobalto caro y con problemas en su minería'],['NMC (Ni, Mn, Co)','160 a 200','3,8','El equilibrio; coches de gran autonomía'],['LiFePO_{4}','160','3,4','Sin cobalto, seguro y duradero; algo más pesado']]}},
r`En la celda entera, el peso de láminas de metal, líquido, separador y carcasa deja menos de la mitad del valor teórico de los dos electrodos.`]},
{t:'Por qué envejecen',p:[
{lista:['En la primera carga, el líquido se reduce sobre el grafito y forma una piel, la **SEI**. Protege, pero consume entre un 5 y un 10 % del litio, y sigue creciendo despacio. El espesor va como la raíz del tiempo.','Cargar deprisa o en frío hace que el litio se deposite como metal en la superficie, a veces en agujas (**dendritas**) que atraviesan el separador.','Los granos se hinchan y encogen hasta agrietarse. El silicio guarda diez veces más que el grafito, pero se hincha un 300 %.','Estar lleno y caliente es lo peor: a 40 °C y 100 %, pierde varias veces más en un año que a 25 °C y 50 %.']},
r`De ahí los consejos: cargar entre el $20$ y el $80\ud{\%}$ y no dejar el móvil al sol.`]},
{t:'Medir una batería',p:[
r`La velocidad de carga se da en **C**: $1C$ es cargar en una hora; $3C$, en veinte minutos. Dos rendimientos distintos: el **coulómbico**, electrones que salen entre los que entraron, y el **energético**, que incluye el voltaje. Si el primero es $0,999$, tras $500$ ciclos queda $0,999^{500}=61\ud{\%}$. Hacen falta $0,9998$ para superar el $90$. Los cíclicos se siguen con precisión de partes por millón.`]},
{t:'Lo que viene',p:[
{lista:['**Estado sólido**: sin líquido que arda, y quizá con litio metálico. Cuesta mantener el contacto entre sólidos.','**Sodio**: abundante y barato. Menos energía por kilo; útil para guardar electricidad en la red.','**Litio-azufre y litio-aire**: capacidades enormes sobre el papel y vida corta en la práctica.','**Baterías de flujo** de vanadio: la energía va en tanques, así que se amplía poniendo tanques mayores.']}]}]},
formulas:[
{n:'Capacidad teórica',f:r`q=\frac{nF}{3,6\,M}`,d:r`En mA·h/g con $M$ en g/mol.`},
{n:'Energía específica',f:r`w=\frac{Q\,V}{m}`,d:'En W·h/kg.'},
{n:'Capacidad tras N ciclos',f:r`Q_N=Q_0\,\eta^N`,d:r`$\eta$: rendimiento coulómbico, si toda la pérdida es de litio.`},
{n:'Rendimiento de una pila de combustible',f:r`\eta=\frac{V}{1,25}`,d:'Referido a agua en vapor. Con agua líquida, 1,48.'}],
ejemplo:{t:'La batería de un coche eléctrico',p:[
r`Un coche lleva $60\ud{kW\,h}$ en celdas de $3,65\ud{V}$ y $5,0\ud{A\,h}$, de $70\ud{g}$. ¿Cuántas celdas hay y cuánto pesan? ¿Cuánto litio ($6,94$) se mueve?`,
{pasos:[
['Energía de una celda',r`$3,65\cdot5,0=18,25\ud{W\,h}$, o $261\ud{W\,h/kg}$.`],
['Número',r`$\frac{60\,000}{18,25}=3288$ celdas.`],
['Peso',r`$3288\cdot0,070=230\ud{kg}$, sin la estructura ni la refrigeración.`],
['Litio',r`$\frac{3288\cdot5,0\cdot3600}{96\,485}=613\ud{mol}$, $4,26\ud{kg}$.`]]}],
fin:[r`Con $15\ud{kW\,h}$ cada $100\ud{km}$ recorre $400$. En la batería hay en realidad unos $8\ud{kg}$ de litio, porque no todo se puede mover.`],
comprueba:[['60[kW]*1[h]/(3.65[V]*5.0[A]*1[h])*70[g]',230,'kg'],['60[kW]*1[h]/3.65[V]/96485[C/mol]*6.94[g/mol]',4.26,'kg']]},
ejercicios:[
{nivel:'base',p:r`Una batería de móvil tiene $4,5\ud{A\,h}$ a $3,85\ud{V}$. ¿Cuánta energía guarda, en W·h?`,calc:'4.5*3.85',r:17.3,u:'',pista:'Multiplica.',sol:r`$4,5\cdot3,85=17,3\ud{W\,h}$.`},
{nivel:'base',p:r`¿Cuánto dura una batería de $60\ud{A\,h}$ si se dejan las luces encendidas, $10\ud{A}$?`,calc:'60[A]*1[h]/10[A]',r:6,u:'h',pista:'Capacidad entre corriente.',sol:r`$\frac{60}{10}=6\ud{h}$. Y arranque por la mañana, ninguno.`},
{nivel:'intermedio',p:r`¿Qué capacidad teórica, en mA·h/g, tiene el LiFePO_{4} ($157,8\ud{g/mol}$)?`,calc:'96485/(3.6*157.8)',r:170,u:'',pista:'Un litio por fórmula.',sol:r`$\frac{96\,485}{3,6\cdot157,8}=170\ud{mA\,h/g}$.`},
{nivel:'intermedio',p:r`Una pila de combustible da $100\ud{A}$ durante una hora. ¿Cuántos gramos de H_{2} ($2,016$) gasta?`,calc:'100[A]*1[h]/(2*96485[C/mol])*2.016[g/mol]',r:3.76,u:'g',pista:'Dos electrones por molécula.',sol:r`$1,866\ud{mol}$, que son $3,76\ud{g}$.`},
{nivel:'carrera',p:r`¿Qué rendimiento coulómbico, en %, hace falta para conservar el $80\ud{\%}$ tras $1000$ ciclos? Da cuatro cifras.`,calc:'100*exp(ln(0.80)/1000)',r:99.98,u:'',tol:.0001,pista:r`$\eta=0,80^{1/1000}$.`,sol:r`$e^{-0,2231/1000}=0,99978$: $99,98\ud{\%}$.`},
{nivel:'carrera',p:r`La SEI crece como $\sqrt t$ y en el primer año se pierde un $4\ud{\%}$. ¿Cuánto se habrá perdido a los $9$ años, en %?`,calc:'4*sqrt(9)',r:12,u:'',pista:'Raíz de nueve.',sol:r`$4\cdot3=12\ud{\%}$.`}],
errores:[
['Confundir amperios hora con energía','Hay que multiplicar por el voltaje.'],
['Creer que en el ion litio hay litio metálico','En uso normal solo hay iones. El metal aparece cuando algo va mal.'],
['Pensar que hay que vaciar el móvil antes de cargarlo','Era un consejo para níquel-cadmio. Al litio le sienta mal.']],
test:[
['base','¿Qué distingue a una pila primaria?',['Que pesa menos y es más barata','Que no se recarga','Que no lleva metales'],1,'Su reacción no se invierte bien.'],
['base','Una batería de coche de 12 V tiene…',['seis celdas en serie','una celda grande','doce celdas de litio'],0,'De 2 V cada una.'],
['base','Una pila de combustible se diferencia de una batería en que…',['no produce electricidad por sí misma','solo funciona con gasolina','se alimenta desde fuera'],2,'Funciona mientras entre H_{2}.'],
['intermedio','En una batería de ion litio que se descarga, el Li^{+} va…',['del grafito al óxido','del óxido al grafito','por el cable'],0,'Y los electrones, por fuera.'],
['intermedio','¿Por qué no lleva agua?',['Porque se congelaría','Porque se descompone a ese voltaje','Porque pesa demasiado'],1,r`Aguanta $1,23\ud{V}$.`],
['intermedio','La sulfatación del plomo aparece por…',['cargar demasiado rápido','usar agua destilada','dejarla descargada mucho tiempo'],2,'Crecen cristales grandes.'],
['carrera','Cargar muy deprisa en frío es malo porque…',['se congela el grafito','se deposita litio metálico','baja el voltaje de la red'],1,'Pueden formarse dendritas.'],
['carrera','La SEI…',['consume litio y protege el ánodo','es un defecto que se puede evitar','está en el cátodo de plomo'],0,'Es necesaria, pero crece.'],
['carrera','La ventaja de una batería de flujo es que…',['pesa muy poco en relación con su energía','no usa electrodos','energía y potencia van por separado'],2,'La energía está en los tanques.']],
resumen:['Cada batería reparte energía, potencia, vida, seguridad y precio.','En el ion litio, Li^{+} viaja entre dos materiales con huecos.','Una pila de combustible funciona mientras se alimenta.','Envejecen al perder litio y agrietarse; el calor y la carga plena lo aceleran.'],
fuentes:[['OpenStax · Química 2ed, 17.5 Baterías y pilas de combustible',OS+'17-5-baterias-y-pilas-de-combustible'],['Wikipedia · Batería de ion de litio',wiki('Batería de ion de litio')],['Wikipedia · Batería de plomo y ácido',wiki('Batería de plomo y ácido')],['Wikipedia · Pila de combustible',wiki('Pila de combustible')]]
})

ampliar('Q08.08',{
minutos:45,
pregunta:'¿Por qué un barco de acero lleva trozos de cinc atornillados al casco?',
clave:r`Para que se oxiden ellos y no el barco. La **corrosión** es una pila que nadie ha pedido: una zona del metal hace de ánodo y se disuelve, otra hace de cátodo, y el agua salada cierra el circuito. Si se le pone al lado un metal más reductor, ese hace de ánodo. Cuesta al mundo en torno a un $3\ud{\%}$ de su economía cada año.`,
objetivos:['Explicar la oxidación del hierro como una pila.','Comparar los métodos de protección.','Calcular velocidades de corrosión.','Reconocer pasivación y corrosión localizada.'],
requiere:['Q08.03','Q08.04'],
abre:['Q08.09','Q08.10','Q13.03'],
matematicas:[
{t:'De gramos a milímetros',p:[
r`Si se pierden $m$ gramos en una superficie $S$ de densidad $\rho$, el espesor es $\frac{m}{\rho S}$. Con $7,87\ud{g}$ de hierro en $1\ud{m^2}$: $\frac{7,87}{7,87\cdot10^{4}}=10^{-4}\ud{cm}$, una micra.`]}],
niveles:{
base:[
{t:'Cómo se oxida el hierro',p:[
r`Hacen falta **agua y oxígeno** a la vez. Un clavo en agua hervida, sin aire, y tapada con aceite sigue brillante años. En el desierto, también.`,
{lista:['Ánodo: Fe → Fe^{2+} + 2 e^{−}. El metal se pica.','Cátodo: O_{2} + 2 H_{2}O + 4 e^{−} → 4 OH^{−}, donde hay más oxígeno.','Después, el Fe^{2+} se oxida más y cae como Fe_{2}O_{3}·xH_{2}O: la **herrumbre**.']},
r`La sal acelera porque conduce: por eso se oxidan antes los coches de la costa. Y la herrumbre no protege. Es porosa, ocupa unas tres veces más que el hierro y se desprende. Dentro del hormigón esa expansión lo revienta desde dentro.`]},
{t:'Cuatro defensas',p:[
{tabla:{cab:['Método','Ejemplo','Si se raya…'],filas:[['Barrera','Pintura, estaño en las latas','Se oxida, y con estaño, más deprisa'],['Recubrir con un metal más reductor','Galvanizado: cinc','El cinc sigue protegiendo'],['Ánodo de sacrificio','Cinc en barcos, magnesio en termos','Se cambia cuando se gasta'],['Aleación','Acero inoxidable','Se repara solo']]}},
r`La diferencia entre estaño y cinc está en la tabla de potenciales. El cinc ($-0,76$) se oxida antes que el hierro ($-0,44$). El estaño ($-0,14$), después: si hay un arañazo, el hierro hace de ánodo y se pierde primero. Por eso una lata abollada es mala señal.`]}],
intermedio:[
{t:'Tocar dos metales',p:[
r`Dos metales distintos en contacto y mojados forman una **pila galvánica**. El de menor potencial se corroe más que si estuviera solo; el otro, menos. Importa la relación de **superficies**: un remache de acero en una plancha de cobre desaparece en poco tiempo, porque toda la reducción de la plancha grande descarga en una pieza pequeña. Al revés apenas se nota.`,
r`La Estatua de la Libertad tenía un esqueleto de hierro separado de la piel de cobre con amianto empapado en laca. El aislante se degradó y en cien años el hierro había perdido buena parte de su sección. En la restauración se puso acero inoxidable con teflón.`]},
{t:'Metales que se protegen solos',p:[
r`El aluminio, el titanio y el cromo forman al instante una capa de óxido de unos nanómetros, compacta, pegada y que no conduce iones: es la **pasivación**. El acero **inoxidable** lleva al menos un $10,5\ud{\%}$ de cromo, que la forma en su superficie. Si se raya, se rehace en cuanto hay oxígeno.`,
r`El cloruro es su enemigo: rompe la capa en un punto. Por eso el inoxidable normal se pica en el mar y se añade molibdeno.`]},
{t:'Cuánto material se pierde',p:[
r`La corriente de corrosión se convierte en espesor con Faraday: $v=\frac{iM}{nF\rho}$. Para el hierro, $1\ud{\mu A/cm^2}$ son $11,6$ **micras al año**. Es un buen número para recordar. Por debajo de $0,1\ud{mm}$ al año se considera aceptable en muchas estructuras.`]}],
carrera:[
{t:'Diagramas de Evans',p:[
r`Un metal que se corroe no está en equilibrio con nada. Su potencial, el de **corrosión**, es aquel en que la corriente que sale del ánodo iguala a la que entra en el cátodo.`,
{figura:grafica({x:[-7,-2],y:[-.9,.1],ejeX:'log₁₀ de la corriente (A/cm²)',ejeY:'potencial (V)',titulo:'Diagrama de Evans del hierro en ácido',series:[{puntos:[[-6,-.62],[-2,-.3]],nombre:'Fe → Fe²⁺'},{puntos:[[-6.5,-.05],[-2,-.59]],nombre:'H⁺ → H₂'}],marcas:[{x:-3.45,y:-.416,texto:'punto de corrosión'}]}),pie:'Donde se cruzan las dos rectas se leen el potencial y la corriente de corrosión. Valores aproximados.'},
r`Sirve para entender a los **inhibidores**. Unos frenan el ánodo; otros, el cátodo. Si se frena el ánodo sin cubrirlo todo, los huecos que quedan se pican más: la dosis insuficiente es peor que nada. En agua con aire suele mandar la llegada de oxígeno, y la línea del cátodo cae en vertical: la corriente no depende del metal, sino de lo agitada que esté el agua.`]},
{t:'Medir la corrosión en minutos',p:[
r`Cerca del potencial de corrosión, la corriente es proporcional al voltaje aplicado. De la pendiente sale la **resistencia de polarización**, $R_p$, y con ella $i_{corr}=\frac{B}{R_p}$ (Stern-Geary), con $B$ entre $13$ y $52\ud{mV}$. Así se vigila el acero de un puente sin romper el hormigón.`]},
{t:'Las formas traicioneras',p:[
{lista:['**Picadura**: dentro del hueco no hay oxígeno, el metal se hidroliza, baja el pH y entran cloruros. Se alimenta sola.','**Rendija**: lo mismo debajo de una junta o una arandela.','**Bajo tensión**: una grieta avanza por la acción conjunta de esfuerzo y medio. Latón con amoniaco, inoxidable con cloruro caliente.','**Fragilización por hidrógeno**: los átomos de H entran en el acero y lo vuelven quebradizo.','**Intergranular**: al soldar, el cromo se va a formar carburos en los bordes de grano y los deja sin protección.']},
r`Son peligrosas porque apenas se pierde peso y la rotura llega sin aviso.`]},
{t:'Protección catódica',p:[
r`Si se fuerza a **toda** la pieza a ser cátodo, no se disuelve. Se hace con ánodos de sacrificio o con una fuente y ánodos inertes. El acero enterrado se considera protegido por debajo de $-0,85\ud{V}$ frente a Cu/CuSO_{4}. Con demasiado voltaje se despega la pintura y entra hidrógeno. Se protegen así oleoductos, cascos y depósitos de gasolineras.`]}]},
formulas:[
{n:'Velocidad de corrosión',f:r`v=\frac{i\,M}{n\,F\,\rho}`,d:r`$i$: corriente por superficie.`},
{n:'Hierro, regla práctica',f:r`1\ud{\mu A/cm^2}\approx11,6\ud{\mu m/a\tilde no}`,d:'Con dos electrones.'},
{n:'Stern-Geary',f:r`i_{corr}=\frac{B}{R_p}`,d:r`$R_p$ en $\ud{\Omega\,cm^2}$.`},
{n:'Ánodo de sacrificio',f:r`m=\frac{ItM}{nF\eta}`,d:r`$\eta$: parte aprovechada, del $50\ud{\%}$ en el magnesio al $90$ en el cinc.`}],
ejemplo:{t:'Cinc para un velero',p:[
r`Un casco de acero de $30\ud{m^2}$ pintado necesita $5,0\ud{mA/m^2}$. ¿Cuánto cinc ($65,38$) gasta al año, si se aprovecha el $90\ud{\%}$?`,
{pasos:[
['Corriente',r`$30\cdot5,0=150\ud{mA}$.`],
['Carga en un año',r`$0,150\cdot3,156\cdot10^{7}=4,73\cdot10^{6}\ud{C}$.`],
['Cinc ideal',r`$\frac{4,73\cdot10^{6}}{2\cdot96\,485}\cdot65,38=1604\ud{g}$.`],
['Real',r`$\frac{1,60}{0,90}=1,78\ud{kg}$.`]]}],
fin:[r`Unos pocos euros de cinc frente a un casco. Si la pintura se estropea, la corriente necesaria se multiplica por diez o más. Por eso se combinan las dos cosas.`],
comprueba:[['0.150[A]*365.25*24[h]/(2*96485[C/mol])*65.38[g/mol]/0.90',1.782,'kg'],['30*5.0[mA]',150,'mA']]},
ejercicios:[
{nivel:'base',p:r`¿Qué voltaje estándar tiene la pila formada por cinc ($-0,76$) y hierro ($-0,44$) en contacto?`,calc:'-0.44[V]+0.76[V]',r:.32,u:'V',pista:'El cinc es el ánodo.',sol:r`$-0,44-(-0,76)=0,32\ud{V}$.`},
{nivel:'base',p:r`Una chapa pierde $0,15\ud{mm}$ al año. ¿Cuántos años tarda en perder $3,0\ud{mm}$?`,calc:'3.0/0.15',r:20,u:'',pista:'Divide.',sol:r`$\frac{3,0}{0,15}=20$ años.`},
{nivel:'intermedio',p:r`El acero se corroe a $20\ud{\mu A/cm^2}$. ¿Cuántos mm pierde en $10$ años?`,calc:'20*11.6*10/1000',r:2.32,u:'',pista:'11,6 µm por año y µA/cm².',sol:r`$20\cdot11,6=232\ud{\mu m}$ al año: $2,32\ud{mm}$.`},
{nivel:'intermedio',p:r`Una placa de $0,50\ud{m^2}$ de acero ($7,87\ud{g/cm^3}$) pierde $39\ud{g}$ en un año. ¿Qué espesor ha perdido?`,calc:'39[g]/(7.87[g/cm^3]*0.50[m^2])',r:9.9,u:'μm',pista:r`$\frac{m}{\rho S}$.`,sol:r`$\frac{39}{7,87\cdot5000}=9,9\cdot10^{-4}\ud{cm}=9,9\ud{\mu m}$.`},
{nivel:'carrera',p:r`Se mide $R_p=5200\ud{\Omega\,cm^2}$ y $B=26\ud{mV}$. ¿Qué corriente de corrosión hay, en μA/cm²?`,calc:'26e-3/5200*1e6',r:5,u:'',pista:r`$\frac{B}{R_p}$.`,sol:r`$5,0\cdot10^{-6}\ud{A/cm^2}$: $5\ud{\mu A/cm^2}$, unas $58$ micras al año.`},
{nivel:'carrera',p:r`Una plancha catódica de $1,0\ud{m^2}$ en agua aireada recibe $0,50\ud{A/m^2}$ y toda su corriente sale de un remache de acero de $2,0\ud{cm^2}$. ¿Cuántos mm al año pierde el remache?`,calc:'0.50*1.0/2.0*1e6*11.6/1000',r:2900,u:'',pista:'Pasa a µA/cm².',sol:r`$0,25\ud{A/cm^2}=250\,000\ud{\mu A/cm^2}$: $2900\ud{mm}$ al año. Unos ocho milímetros al día: se deshace en nada.`}],
errores:[
['Pensar que el agua sola oxida el hierro','Hace falta también oxígeno, o un ácido.'],
['Creer que toda capa metálica protege igual','Solo la de un metal más reductor protege si se raya.'],
['Juzgar la corrosión por el peso perdido','Una picadura atraviesa la chapa casi sin perder masa.']],
test:[
['base','Para que el hierro se oxide hacen falta…',['agua y oxígeno','solo agua, aunque no haya aire','solo sal'],0,'Faltando uno, casi no avanza.'],
['base','El cinc del galvanizado protege porque…',['brilla más','es más noble que el hierro','se oxida antes'],2,'Hace de ánodo.'],
['base','La herrumbre no protege porque…',['es muy dura','es porosa y se cae','conduce bien la electricidad'],1,'Deja pasar agua y aire.'],
['intermedio','¿Qué unión es peor en el mar?',['Remache de acero en plancha de cobre','Remache de cobre en plancha de acero','Dos piezas del mismo acero'],0,'Ánodo pequeño con cátodo grande.'],
['intermedio','El acero inoxidable lo es gracias a…',['una capa de pintura transparente','el carbono que contiene','su óxido de cromo'],2,'Se rehace sola.'],
['intermedio','El ion que rompe la capa pasiva con facilidad es…',['el nitrato','el cloruro','el sodio'],1,'Provoca picaduras.'],
['carrera','En el potencial de corrosión…',['el metal está en equilibrio','corriente anódica y catódica se igualan','no circula ninguna corriente interna'],1,'El metal sigue disolviéndose.'],
['carrera','Poner poca cantidad de un inhibidor anódico puede…',['concentrar el ataque en unos puntos','volver noble el metal','eliminar el oxígeno del agua'],0,'Cátodo grande y ánodo pequeño.'],
['carrera','Una protección catódica excesiva puede…',['disolver el acero por completo','formar herrumbre','meter hidrógeno en él'],2,'Y lo fragiliza.']],
resumen:['La corrosión es una pila con ánodo y cátodo en la misma pieza.','El hierro necesita agua y oxígeno para oxidarse.','Se protege con barreras, sacrificio, corriente o pasivación.','Las formas localizadas son las más peligrosas.'],
fuentes:[['OpenStax · Química 2ed, 17.6 Corrosión',OS+'17-6-corrosion'],['Wikipedia · Corrosión',wiki('Corrosión')],['Wikipedia · Protección catódica',wiki('Protección catódica')],['Wikipedia · Pasivación',wiki('Pasivación')]]
})

ampliar('Q08.09',{
minutos:55,
pregunta:'¿Cómo se resume toda la química redox de un elemento en un solo dibujo?',
clave:r`De tres formas. **Latimer** pone los estados de oxidación en fila con el potencial entre cada dos. **Frost** convierte esos números en alturas: lo que está más abajo es más estable. **Pourbaix** añade el pH y dibuja un mapa con el territorio de cada especie. Los tres cuentan lo mismo y cada uno contesta rápido a una pregunta distinta.`,
objetivos:['Leer un diagrama de Latimer y completar potenciales.','Construir e interpretar un Frost.','Reconocer dismutaciones.','Usar un Pourbaix.'],
requiere:['Q08.04','Q08.05'],
abre:['Q09.03','Q13.10'],
matematicas:[
{t:'Pendiente y altura',p:[
r`En una gráfica, la altura entre dos puntos dividida entre su distancia es la pendiente. Un punto que queda **por encima** de la recta que une a sus vecinos puede caer hacia ellos. Uno que queda por debajo es un valle.`]},
{t:'Rectas de un mapa',p:[
r`$E=E_0-0,0592\frac mn\,pH$ es una recta que baja. Con $m=n$, baja $59\ud{mV}$ por unidad. Con $m=0$ es horizontal. Sin electrones, la frontera es vertical: solo depende del pH.`]}],
niveles:{
base:[
{t:'Latimer: una fila',p:[
r`Los estados se escriben del más oxidado al más reducido y encima de cada flecha se pone el $E^\circ$. Para el cobre en ácido:`,
{f:r`Cu^{2+}\xrightarrow{+0,153}Cu^+\xrightarrow{+0,521}Cu`},
r`La regla de oro: si el número de la **derecha** es mayor que el de la **izquierda**, la especie del medio **dismuta**. Aquí $0,521>0,153$: el Cu^{+} en agua se convierte en Cu y Cu^{2+}. Por eso no hay botes de disolución de sulfato de cobre(I).`]},
{t:'El agua oxigenada',p:[
{f:r`O_2\xrightarrow{+0,695}H_2O_2\xrightarrow{+1,763}H_2O`},
r`El de la derecha es mucho mayor: el H_{2}O_{2} se descompone en O_{2} y agua. Lo hace despacio, y por eso se vende en farmacias, en botes opacos con un estabilizante. Un poco de MnO_{2} o de sangre y se acelera ([[Q06.07]]).`,
r`También se ve que es un oxidante excelente ($1,763$) cuyo único residuo es agua. Se usa para blanquear papel y para desinfectar sin dejar rastro.`,
r`La regla también funciona hacia atrás. Si el número de la derecha es menor que el de la izquierda, los dos extremos reaccionan entre sí y dan la especie del medio. Con el hierro, Fe^{3+} $\xrightarrow{0,77}$ Fe^{2+} $\xrightarrow{-0,44}$ Fe. Por eso se echa un clavo en las disoluciones de Fe^{2+}: convierte en Fe^{2+} todo el Fe^{3+} que se vaya formando.`]}],
intermedio:[
{t:'Completar los saltos que faltan',p:[
r`Para ir de Cu^{2+} a Cu no se suman voltajes, sino $nE^\circ$: $\frac{1\cdot0,153+1\cdot0,521}{2}=0,337\ud{V}$. Con el manganeso en ácido, de MnO_{4}^{−} a Mn^{2+} pasando por MnO_{2}:`,
{f:r`E^\circ=\frac{3\cdot1,69+2\cdot1,23}{5}=1,51\ud{V}`}]},
{t:'Frost: un perfil de montaña',p:[
r`En horizontal, el número de oxidación $N$. En vertical, $NE^\circ$ respecto al elemento, que es su energía de Gibbs en electronvoltios. La **pendiente** entre dos puntos es el potencial de ese par.`,
{figura:grafica({x:[0,7],y:[-3,6],ejeX:'número de oxidación',ejeY:'N·E° (V)',titulo:'Diagrama de Frost del manganeso a pH 0',series:[{puntos:[[0,0],[2,-2.36],[3,-.85],[4,.1],[6,4.28],[7,5.18]]}],marcas:[{x:2,y:-2.36,texto:'Mn²⁺'},{x:3,y:-.85,texto:'Mn³⁺'},{x:4,y:.1,texto:'MnO₂'},{x:6,y:4.28,texto:'MnO₄²⁻'},{x:7,y:5.18,texto:'MnO₄⁻'}]}),pie:'El Mn²⁺ está en el fondo del valle. El MnO₄²⁻ queda por encima de la recta que une a sus vecinos: dismuta.'},
{lista:['El punto más bajo es el estado más **estable**.','Arriba a la derecha, los **oxidantes** fuertes.','Por encima de la recta entre vecinos: **dismuta**.','Por debajo de la recta entre dos: esos dos reaccionan para formarlo.']},
r`De un vistazo: el permanganato es oxidante, el Mn^{3+} dismuta en ácido y el destino final de todo es Mn^{2+}.`]}],
carrera:[
{t:'Pourbaix: el mapa',p:[
r`Marcel Pourbaix los dibujó en los años treinta pensando en la corrosión. En horizontal, el pH; en vertical, el potencial. Cada zona es la especie dominante. Hay tres tipos de frontera:`,
{tabla:{cab:['Frontera','Ejemplo','Por qué'],filas:[['Horizontal','Fe^{2+} + 2 e^{−} → Fe','Sin H^{+}'],['Vertical','Fe^{3+} + 3 H_{2}O → Fe(OH)_{3} + 3 H^{+}','Sin electrones'],['Inclinada','Fe(OH)_{3} + 3 H^{+} + e^{−} → Fe^{2+} + 3 H_{2}O','Con los dos']]}},
{figura:grafica({x:[0,14],y:[-1,1.4],ejeX:'pH',ejeY:'potencial (V)',titulo:'Pourbaix simplificado del hierro (10⁻⁶ M)',series:[{puntos:[[0,1.23],[14,.401]],nombre:'límite del O₂',raya:true,color:'var(--tinta)'},{puntos:[[0,0],[14,-.829]],nombre:'límite del H₂',raya:true,color:'var(--tinta)'},{puntos:[[0,.77],[3.15,.77],[8.84,-.241],[14,-.546]],nombre:'Fe(III) / Fe(II)'},{puntos:[[3.15,.77],[3.15,1.4]],nombre:'Fe³⁺ / Fe(OH)₃'},{puntos:[[0,-.617],[8.84,-.617],[14,-.922]],nombre:'Fe(II) / Fe'},{puntos:[[8.84,-.241],[8.84,-.617]],nombre:'Fe²⁺ / Fe(OH)₂'}]}),pie:'De abajo arriba: hierro metálico (inmune), Fe²⁺ a la izquierda (se corroe) y óxidos a la derecha (posible pasivación).'},
r`Entre las dos rayas discontinuas el agua es estable. El hierro metálico queda **por debajo** de la del hidrógeno a casi cualquier pH: en agua siempre tiene tendencia a oxidarse. El oro tiene su zona metálica cubriendo toda la del agua.`]},
{t:'Leer un problema real',p:[
{lista:['**Tubería con aire** (0,4 V, pH 8): zona de óxido. Puede protegerse, si la capa es buena.','**La misma, sin aire** (−0,5 V, pH 6): zona de Fe^{2+}. Se disuelve.','**Con protección catódica** (−0,8 V): zona de metal. Inmune.','**Hormigón** (pH 12,5): óxido estable. El CO_{2} del aire lo baja a 9 en unas décadas y se pierde la protección.']},
r`En los suelos y los acuíferos se usa igual. El agua de un pozo sin oxígeno trae Fe^{2+} transparente. Al salir al aire cruza la frontera y se vuelve naranja, y el arsénico que llevaba se queda pegado al sólido ([[Q13.10]]).`]},
{t:'Lo que no cuentan',p:[
{lista:['Son **termodinámicos**. Dicen adónde va el sistema, no cuándo llega.','Dependen de la concentración elegida, de la temperatura y de los sólidos que se hayan supuesto.','Solo incluyen lo que se puso: con cloruro, amoniaco o carbonato, el mapa cambia. El cobre tiene una gran zona soluble en cuanto hay amoniaco.','Una zona de «pasivación» no garantiza que el óxido sea compacto.']}]},
{t:'El pH lo cambia todo',p:[
r`El cloro en ácido: Cl_{2} $\xrightarrow{1,36}$ Cl^{−} y HClO $\xrightarrow{1,63}$ Cl_{2}. No dismuta. En básico, ClO^{−} $\xrightarrow{0,42}$ Cl_{2} $\xrightarrow{1,36}$ Cl^{−}: dismuta. Por eso la lejía se hace burbujeando cloro en sosa, y al acidificarla el cloro vuelve a salir. Todo el peligro de mezclar lejía y salfumán está en esas dos líneas.`]}]},
formulas:[
{n:'Salto que falta en Latimer',f:r`E^\circ=\frac{\sum n_iE^\circ_i}{\sum n_i}`,d:r`$n_i$: electrones de cada tramo.`},
{n:'Dismutación',f:r`E^\circ_{\text{derecha}}>E^\circ_{\text{izquierda}}`,d:'La especie del medio se descompone.'},
{n:'Altura en Frost',f:r`y=N\,E^\circ(N/0)=\frac{\Delta G^\circ}{F}`,d:'Respecto al elemento. En voltios por mol de electrones.'},
{n:'Frontera de Pourbaix',f:r`E=E^\circ-\frac{0,0592}{n}\left(m\,pH+\log_{10}\frac{[\mathrm{Red}]}{[\mathrm{Ox}]}\right)`,d:r`$m$ protones y $n$ electrones, a $25$ °C.`}],
ejemplo:{t:'¿Es estable el Mn³⁺ en ácido?',p:[
r`En el Latimer del manganeso, MnO_{2} $\xrightarrow{0,95}$ Mn^{3+} $\xrightarrow{1,51}$ Mn^{2+}. ¿Dismuta? Calcula el voltaje, la constante y el potencial de MnO_{2} a Mn^{2+}.`,
{pasos:[
['Regla',r`$1,51>0,95$: sí.`],
['Reacción',r`$2$ Mn^{3+} + $2$ H_{2}O → Mn^{2+} + MnO_{2} + $4$ H^{+}, con $E^\circ=1,51-0,95=0,56\ud{V}$.`],
['Constante',r`$\log K=\frac{0,56}{0,0592}=9,5$.`],
['Salto completo',r`$\frac{0,95+1,51}{2}=1,23\ud{V}$.`]]}],
fin:[r`Coincide con el valor de tabla para el MnO_{2} de las pilas alcalinas, medido en ácido. El Mn^{3+} se puede conservar si se le rodea de ligandos que lo estabilicen.`],
comprueba:[['(0.95+1.51)/2',1.23,''],['(1.51-0.95)/0.0592',9.46,'']]},
ejercicios:[
{nivel:'base',p:r`En A^{3+} $\xrightarrow{0,40}$ A^{2+} $\xrightarrow{-0,90}$ A, ¿qué voltaje tendría la dismutación de A^{2+}?`,calc:'-0.90-0.40',r:-1.3,u:'',pista:'Derecha menos izquierda.',sol:r`$-0,90-0,40=-1,3\ud{V}$: negativo, es estable.`},
{nivel:'base',p:r`¿Qué altura tiene en Frost el Zn^{2+} ($E^\circ=-0,76\ud{V}$)?`,calc:'2*(-0.76)',r:-1.52,u:'',pista:r`$N\cdot E^\circ$.`,sol:r`$2\cdot(-0,76)=-1,52$.`},
{nivel:'intermedio',p:r`Con O_{2} $\xrightarrow{0,695}$ H_{2}O_{2} $\xrightarrow{1,763}$ H_{2}O, ¿cuánto vale O_{2} a H_{2}O, en V?`,calc:'(2*0.695+2*1.763)/4',r:1.229,u:'',pista:'Dos electrones en cada tramo.',sol:r`$\frac{1,39+3,526}{4}=1,229\ud{V}$.`},
{nivel:'intermedio',p:r`En un Frost, un estado $+2$ está a $-2,36$ y el $+3$, a $-0,85$. ¿Qué potencial tiene el par $+3/+2$?`,calc:'-0.85+2.36',r:1.51,u:'',pista:'Es la pendiente.',sol:r`$\frac{-0,85-(-2,36)}{1}=1,51\ud{V}$.`},
{nivel:'carrera',p:r`¿A qué potencial está la frontera Fe^{2+}/Fe si $[Fe^{2+}]=10^{-6}\ud{M}$? ($E^\circ=-0,44$.)`,calc:'-0.44-0.0592/2*6',r:-.618,u:'',pista:'Nernst con dos electrones.',sol:r`$-0,44-0,178=-0,618\ud{V}$.`},
{nivel:'carrera',p:r`Una frontera tiene tres H^{+} y un electrón. ¿Cuántos milivoltios baja por unidad de pH?`,calc:'59.2*3',r:177.6,u:'',pista:r`$59,2\cdot\frac mn$.`,sol:r`$59,2\cdot3=177,6\ud{mV}$: es la línea más empinada del mapa del hierro.`}],
errores:[
['Sumar los potenciales de un Latimer','Se suman los productos por electrones.'],
['Leer en Frost que lo más alto es lo más estable','Es al revés: lo estable está abajo.'],
['Creer que un Pourbaix predice la velocidad','Solo dice qué es estable.']],
test:[
['base','En un Latimer, una especie dismuta si el potencial de su derecha es…',['mayor que el de su izquierda','menor','igual a cero'],0,'Gana más reduciéndose que lo que cuesta oxidarse.'],
['base','El Cu^{+} en agua…',['es muy estable','se oxida por completo a Cu^{2+}','dismuta a Cu y Cu^{2+}'],2,r`$0,521>0,153$.`],
['base','En un diagrama de Frost, la especie más estable es…',['la de la derecha','la que está más abajo','la que está más arriba'],1,'Tiene menor energía de Gibbs.'],
['intermedio','En Frost, la pendiente entre dos puntos es…',['el pH','la velocidad de la reacción','el potencial del par'],2,'Altura entre electrones.'],
['intermedio','Un punto por encima de la recta que une a sus vecinos…',['dismuta','es el más estable','no puede existir ni un instante'],0,'Cae hacia los dos lados.'],
['intermedio','Una frontera vertical en Pourbaix indica una reacción sin…',['protones','electrones','agua'],1,'Solo depende del pH.'],
['carrera','En el mapa del hierro, la protección catódica consiste en…',['subir el pH','bajar el potencial hasta la zona del metal','subir el potencial'],1,'Zona de inmunidad.'],
['carrera','El acero del hormigón se protege porque…',['el pH alto hace estable el óxido','no hay agua dentro','el cemento es un metal'],0,'Hasta que se carbonata.'],
['carrera','El cloro no dismuta en ácido, pero sí en básico, porque…',['el cloro pesa más','en básico hay más luz','los potenciales con H^{+} cambian con el pH'],2,'El par del hipoclorito baja mucho.']],
resumen:['Latimer ordena potenciales; para combinar se pesa con los electrones.','En Frost, abajo es estable y la pendiente es el potencial.','Una especie dismuta si está por encima de la línea de sus vecinas.','Pourbaix es un mapa de estabilidad en pH y potencial.'],
fuentes:[['Wikipedia · Diagrama de Pourbaix',wiki('Diagrama de Pourbaix')],['Wikipedia · Potencial de reducción',wiki('Potencial de reducción')],['OpenStax · Química 2ed, 17.3 Potenciales del electrodo y de la celda',OS+'17-3-potenciales-del-electrodo-y-de-la-celda']]
})

ampliar('Q08.10',{
minutos:55,
pregunta:'¿Qué información da una corriente mientras se barre el voltaje arriba y abajo?',
clave:r`A qué voltaje se oxida algo, si al volver se recupera, cuántos electrones cambia, cuánto hay y lo deprisa que reacciona. La corriente la frenan dos cosas: el **salto** del electrón en la superficie y la **llegada** de moléculas desde el líquido. Saber cuál de las dos manda es la base para mejorar baterías, electrolizadores y sensores.`,
objetivos:['Explicar la sobretensión.','Usar Butler-Volmer y la ecuación de Tafel.','Distinguir control por transferencia y por difusión.','Interpretar una voltamperometría cíclica.'],
requiere:['Q08.05','Q08.06','Q06.08'],
abre:['Q11.10'],
matematicas:[
{t:'Dos exponenciales que se restan',p:[
r`$e^{x}-e^{-x}$ vale casi $2x$ si $x$ es pequeño: una recta. Si $x$ es grande, la segunda se puede olvidar y queda $e^x$. Con $x=0,1$: $0,2003$ frente a $0,2$. Con $x=3$: $20,04$ frente a $20,09$.`]},
{t:'La raíz del tiempo',p:[
r`Lo que se mueve por azar recorre una distancia que crece con $\sqrt t$. Para ir el doble de lejos tarda el cuádruple. Por eso las capas agotadas junto a un electrodo crecen cada vez más despacio.`]}],
niveles:{
base:[
{t:'El peaje de ir deprisa',p:[
r`La tabla de potenciales dice a qué voltaje una reacción **puede** empezar. Para que circule corriente de verdad hay que pagar un extra, la **sobretensión** $\eta$. Es como el peaje de una autopista: cuanto más rápido se quiere ir, más cuesta.`,
{f:r`\eta=E-E_{eq}`},
r`Depende muchísimo del material del electrodo. Sacar hidrógeno a $1\ud{mA/cm^2}$ cuesta menos de $0,03\ud{V}$ sobre platino y unos $0,8$ sobre plomo. Gracias a eso funciona la batería del coche: si el plomo fuera un buen catalizador, al cargarla solo saldría hidrógeno.`]},
{t:'Dos atascos posibles',p:[
{lista:['En la **superficie**: el electrón tarda en saltar. Se mejora con más voltaje, más temperatura o un catalizador.','En el **camino**: no llegan moléculas suficientes. Se mejora agitando o con más concentración.']},
r`Un supermercado puede tener cola en la caja o tener el aparcamiento lleno. Poner otra caja no ayuda en el segundo caso. Con voltajes pequeños manda la superficie; con voltajes grandes, la llegada.`]}],
intermedio:[
{t:'Butler y Volmer',p:[
r`En el equilibrio la corriente neta es cero, pero los electrones van y vienen a un ritmo $i_0$, la **corriente de intercambio**. Al aplicar $\eta$ se favorece un sentido y se frena el otro:`,
{f:r`i=i_0\left[e^{\frac{\alpha nF\eta}{RT}}-e^{-\frac{(1-\alpha)nF\eta}{RT}}\right]`},
{figura:grafica({x:[-.15,.15],y:[-12,12],ejeX:'sobretensión (V)',ejeY:'corriente (mA/cm²)',titulo:'Ecuación de Butler-Volmer',series:[{f:e=>1*(Math.exp(19.46*e)-Math.exp(-19.46*e)),nombre:'i₀ = 1'},{f:e=>.05*(Math.exp(19.46*e)-Math.exp(-19.46*e)),nombre:'i₀ = 0,05'}]}),pie:'Con una corriente de intercambio grande basta un voltaje mínimo. Con una pequeña hay que empujar mucho.'},
r`$\alpha$, el **coeficiente de transferencia**, suele estar cerca de $0,5$: dice si la cima de la barrera se parece más a un lado o a otro.`]},
{t:'Tafel: la recta de los catalizadores',p:[
r`Con $\eta$ grande queda una sola exponencial: $\eta=a+b\log_{10}i$. La pendiente $b=\frac{2,303RT}{\alpha nF}$, con $\alpha=0,5$ y un electrón, es de $118\ud{mV}$ por década. Si se miden $30$ o $40$, el paso lento no es el primero. Un buen catalizador tiene $i_0$ alta y $b$ baja.`,
r`Cuando $\eta$ es muy pequeña, menos de $10\ud{mV}$, la curva es una recta y el electrodo se comporta como una resistencia normal: $R=\frac{RT}{nFi_0}$. Con $i_0=1\ud{mA/cm^2}$ son $25,7\ud{\Omega\,cm^2}$. Es la forma habitual de medir $i_0$ en una batería sin gastarla.`,
{tabla:{cab:['Metal','i₀ para H_{2} en ácido (A/cm²)'],filas:[['Platino','10⁻³'],['Níquel','10⁻⁵ a 10⁻⁶'],['Mercurio, plomo','10⁻¹² a 10⁻¹³']]}}]}],
carrera:[
{t:'La llegada: Fick y Cottrell',p:[
r`Si cada molécula que llega reacciona, junto al electrodo no queda ninguna y la corriente es la que permite la difusión. En un líquido agitado hay una capa quieta de espesor $\delta$:`,
{f:r`i_L=\frac{nFDc}{\delta}`},
r`Con $c=1\ud{mM}$, $D=10^{-9}\ud{m^2/s}$ y $\delta=50\ud{\mu m}$ son $0,19\ud{mA/cm^2}$. Sin agitar, la capa crece con el tiempo y la corriente cae como $i=nFc\sqrt{\frac{D}{\pi t}}$ (Cottrell). Así miden los glucómetros: a los $5$ segundos, la corriente es proporcional a la glucosa.`,
r`Girando el electrodo a velocidad $\omega$ se controla $\delta$ (**Levich**: $i_L\propto\sqrt\omega$). Dibujando $\frac1i$ frente a $\frac{1}{\sqrt\omega}$ se separan las dos resistencias: el corte con el eje es la corriente que habría si la llegada fuera infinita.`]},
{t:'Voltamperometría cíclica',p:[
r`El voltaje sube en línea recta, da la vuelta y baja. Con una sustancia que se oxida y se reduce bien, como el ferroceno, sale una curva con dos picos, el «pato».`,
{lista:['Sube la corriente al llegar a su potencial y luego **baja**, porque se agota lo que hay cerca.','A la vuelta aparece el pico contrario: lo oxidado sigue ahí y se reduce.']},
{tabla:{cab:['Señal','Reversible a 25 °C','Si no…'],filas:[['Separación de picos',r`$\frac{57}{n}\ud{mV}$`,'Mayor: transferencia lenta'],['Altura de ida y vuelta','Iguales','Menor la vuelta: el producto reacciona'],['Media de los dos picos',r`$E^{\circ\prime}$`,'Ya no se puede leer así'],['Altura frente a √v','Una recta','Recta con v: está pegado a la superficie']]}},
{f:r`i_p=0,446\,nFAc\sqrt{\frac{nFvD}{RT}}`},
r`Es la ecuación de **Randles-Ševčík**. De la pendiente se obtiene $D$ o el área real del electrodo. En una tarde se sabe de una molécula nueva lo que por otros métodos costaría semanas.`]},
{t:'Precauciones',p:[
{lista:['Tres electrodos: trabajo, referencia y auxiliar. Si la corriente pasara por la referencia, cambiaría su potencial.','Mucha sal de fondo: para que las moléculas lleguen por difusión y no arrastradas por el campo.','Quitar el oxígeno con nitrógeno: se reduce hacia −0,2 V y tapa otras señales.','La doble capa se carga como un **condensador**, de unos 20 µF/cm². A barridos rápidos tapa la señal.']},
r`Un pico de más casi siempre es agua, oxígeno o suciedad. Antes de celebrar un descubrimiento se mide el **blanco**: el mismo experimento sin la sustancia. También conviene repetir a varias velocidades de barrido. Si la altura crece con la raíz de la velocidad, lo que se ve llega desde el líquido. Si crece en proporción directa, la sustancia está pegada a la superficie del electrodo.`]}]},
formulas:[
{n:'Butler-Volmer',f:r`i=i_0\left[e^{\alpha nF\eta/RT}-e^{-(1-\alpha)nF\eta/RT}\right]`,d:r`$n$: electrones del paso que limita.`},
{n:'Tafel',f:r`\eta=\frac{2,303RT}{\alpha nF}\log_{10}\frac{i}{i_0}`,d:r`Para $\eta$ mayor de unos $100\ud{mV}$.`},
{n:'Corriente límite',f:r`i_L=\frac{nFDc}{\delta}`,d:'Por unidad de superficie.'},
{n:'Randles-Ševčík',f:r`i_p=0,446\,nFAc\sqrt{\frac{nFvD}{RT}}`,d:r`Reversible. $c$ en $\ud{mol/m^3}$ y $v$ en V/s.`}],
ejemplo:{t:'¿Cuánto ahorra un buen catalizador?',p:[
r`Un electrolizador trabaja a $0,50\ud{A/cm^2}$. Compara la sobretensión para formar H_{2} con platino ($i_0=10^{-3}$, $b=30\ud{mV}$) y con níquel ($10^{-5}$, $b=120\ud{mV}$).`,
{pasos:[
['Platino',r`$30\cdot\log\frac{0,50}{10^{-3}}=30\cdot2,70=81\ud{mV}$.`],
['Níquel',r`$120\cdot\log\frac{0,50}{10^{-5}}=120\cdot4,70=564\ud{mV}$.`],
['Diferencia',r`$0,483\ud{V}$.`],
['Energía por kilo de H_{2}',r`$\frac{2\cdot96\,485\cdot0,483}{2,016\cdot10^{-3}\cdot3,6\cdot10^{6}}=12,8\ud{kWh}$.`]]}],
fin:[r`La cuarta parte del consumo. Los electrolizadores de níquel lo compensan con mallas y espumas que multiplican la superficie por cientos: bajar cien veces la corriente por cm² real ahorra $0,24\ud{V}$.`],
comprueba:[['0.120*ln(0.50/1e-5)/ln(10)-0.030*ln(0.50/1e-3)/ln(10)',.483,''],['2*96485*0.483/(2.016e-3*3.6e6)',12.84,'']]},
ejercicios:[
{nivel:'base',p:r`Una reacción tiene $E_{eq}=1,23\ud{V}$ y el electrodo está a $1,58$. ¿Qué sobretensión hay?`,calc:'1.58[V]-1.23[V]',r:.35,u:'V',pista:'Resta.',sol:r`$1,58-1,23=0,35\ud{V}$.`},
{nivel:'base',p:r`Con una pendiente de Tafel de $60\ud{mV}$ por década, ¿cuántos mV más hacen falta para multiplicar la corriente por $1000$?`,calc:'60*3',r:180,u:'',pista:'Tres décadas.',sol:r`$60\cdot3=180\ud{mV}$.`},
{nivel:'intermedio',p:r`Con $\alpha=0,5$, $n=1$ y $298\ud{K}$, ¿por cuánto se multiplica la corriente, respecto a $i_0$, con $\eta=0,20\ud{V}$?`,calc:'exp(0.5*96485*0.20/(8.314*298))-exp(-0.5*96485*0.20/(8.314*298))',r:49.1,u:'',pista:'Butler-Volmer.',sol:r`$e^{3,894}-e^{-3,894}=49,1$ veces.`},
{nivel:'intermedio',p:r`¿Qué corriente límite hay con $c=2,0\ud{mol/m^3}$, $D=8,0\cdot10^{-10}\ud{m^2/s}$, $\delta=20\ud{\mu m}$ y un electrón?`,calc:'96485[C/mol]*8.0e-10[m^2/s]*2.0[mol/m^3]/20[μm]',r:7.72,u:'A/m^2',pista:r`$\frac{nFDc}{\delta}$.`,sol:r`$7,72\ud{A/m^2}$, o sea, $0,772\ud{mA/cm^2}$.`},
{nivel:'carrera',p:r`En una voltamperometría los picos están a $0,229$ y $0,171\ud{V}$. ¿Cuánto vale el potencial formal?`,calc:'(0.229[V]+0.171[V])/2',r:.2,u:'V',pista:'La media.',sol:r`$0,2\ud{V}$. La separación, $58\ud{mV}$, indica un electrón y reversible.`},
{nivel:'carrera',p:r`¿Qué corriente de pico da $1,0\ud{mol/m^3}$ con $A=0,071\ud{cm^2}$, $D=1,0\cdot10^{-9}\ud{m^2/s}$, $n=1$, $v=0,10\ud{V/s}$ y $298\ud{K}$?`,calc:'0.446*96485[C/mol]*0.071e-4[m^2]*1.0[mol/m^3]*sqrt(96485[C/mol]*0.10[V/s]*1.0e-9[m^2/s]/(8.314[J/mol/K]*298[K]))',r:19.1,u:'μA',pista:'Randles-Ševčík.',sol:r`La raíz vale $6,24\cdot10^{-5}$ y la corriente, $19,1\ud{\mu A}$.`}],
errores:[
['Creer que la corriente solo depende del voltaje','También de lo que llega por difusión.'],
['Comparar catalizadores por gramo sin medir la superficie real','Un material rugoso parece mejor de lo que es.'],
['Medir con dos electrodos y atribuir todo a uno','Hace falta una referencia por la que no pase corriente.']],
test:[
['base','La sobretensión es…',['el voltaje de más que se paga','el voltaje estándar de la tabla','un fallo del enchufe'],0,'Lo que cuesta ir deprisa.'],
['base','Si agitar la disolución aumenta la corriente, manda…',['el salto del electrón en la superficie','el color del electrodo','la difusión'],2,'Control por difusión.'],
['base','Para formar hidrógeno, el mejor metal de estos es…',['el plomo','el platino','el mercurio'],1,'Su corriente de intercambio es enorme.'],
['intermedio','En el equilibrio, la corriente de intercambio es…',['igual en los dos sentidos','cero, porque no se mueve nada','solo de oxidación'],0,'La neta es nula.'],
['intermedio','En una gráfica de Tafel se representa la sobretensión frente a…',['el tiempo','la temperatura','el logaritmo de la corriente'],2,'Sale una recta.'],
['intermedio','Un buen catalizador tiene…',['pendiente alta y poca corriente de intercambio','mucha corriente de intercambio y pendiente baja','mucha masa y poca superficie'],1,'Mucha corriente con poco voltaje.'],
['carrera','En una voltamperometría, la corriente baja tras el pico porque…',['se agota lo que hay cerca','el aparato detiene el voltaje','la sustancia se evapora'],0,'La capa vacía crece.'],
['carrera','Si el pico de vuelta es mucho menor que el de ida…',['la referencia está rota','el producto reacciona','hay demasiada sal de fondo'],1,'Ya no está allí para volver.'],
['carrera','La sal de fondo sirve para…',['dar color a la disolución incolora','oxidar la muestra','que solo haya difusión'],2,'Y baja la resistencia.']],
resumen:['Para que pase corriente hay que pagar una sobretensión.','La corriente de intercambio mide lo buen catalizador que es un electrodo.','Con mucho voltaje manda la difusión.','Una voltamperometría da potencial, reversibilidad, electrones y difusión.'],
fuentes:[['Wikipedia · Ecuación de Butler-Volmer',wiki('Ecuación de Butler-Volmer')],['Wikipedia · Voltamperometría cíclica',wiki('Voltamperometría cíclica')],['Wikipedia · Voltamperometría',wiki('Voltamperometría')]]
})
