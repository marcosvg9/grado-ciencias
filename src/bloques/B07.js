// Bloque B07 · Inmunología
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const MIC=(n,t,s)=>[`OpenStax · Microbiology, ${n} ${t} (en inglés)`,'https://openstax.org/books/microbiology/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B07.01',{
minutos:50,
pregunta:'Si te rodean los microbios, ¿por qué no estás siempre enfermo?',
clave:r`Porque casi ninguno pasa de la puerta. La piel, el moco, las lágrimas y el ácido del estómago frenan a la mayoría. Los pocos que entran encuentran en minutos a la **inmunidad innata**: células que reconocen rasgos comunes de los microbios y se los comen. No aprende ni recuerda como la otra, la adaptativa, pero llega primero y casi siempre basta.`,
objetivos:['Describir las barreras del cuerpo.','Explicar cómo reconoce la inmunidad innata a un extraño.','Seguir la fagocitosis paso a paso.','Estimar por qué hace falta un número mínimo de neutrófilos.'],
requiere:['B03.11','B03.09'],
abre:['B07.02','B07.03'],
matematicas:[
{t:'Escala de pH',p:[
r`Cada punto de pH multiplica por diez la acidez. Entre un pH 2 y un pH 7 hay cinco puntos: $10^5$, cien mil veces.`]},
{nivel:'intermedio',t:'Crecer menos morir',p:[
r`Si algo crece con ritmo $k$ y se elimina con ritmo $m$, el cambio neto es $k-m$. Con resultado negativo, desaparece. El punto de equilibrio está en $k=m$.`]}],
niveles:{
base:[
{t:'La muralla',p:[
{tabla:{cab:['Barrera','Cómo protege'],filas:[['Piel','Capas de células muertas con queratina, seca y algo ácida'],['Moco y cilios','Atrapan partículas y las llevan a la garganta'],['Lágrimas y saliva','Contienen lisozima, que rompe paredes de bacterias'],['Estómago','Ácido con pH de 1,5 a 3'],['Microbiota','Ocupa el sitio y gasta la comida'],['Orina','Arrastra']]}},
'Las quemaduras grandes son peligrosas sobre todo por esto: se pierde la muralla y se pierde agua.']},
{t:'Los que acuden primero',p:[
{lista:['**Macrófagos.** Viven en los tejidos. Comen lo extraño y las células muertas, y dan la alarma.','**Neutrófilos.** Los más numerosos de la sangre. Llegan en horas, comen, matan y mueren. El pus son sobre todo ellos.','**Células dendríticas.** Llevan muestras a los ganglios para avisar a la inmunidad adaptativa.','**Células NK.** Eliminan células propias infectadas o tumorales.','**Mastocitos y eosinófilos.** Actúan frente a gusanos parásitos y en las alergias.']},
'La inmunidad **innata** responde igual cada vez. La **adaptativa**, la de los linfocitos, tarda días la primera vez y recuerda ([[B07.03]]). Los insectos y las plantas solo tienen innata, y les va bien.']}],
intermedio:[
{t:'Reconocer sin conocer',p:[
'La innata busca unas pocas moléculas que muchos microbios comparten y nosotros no fabricamos: trozos de pared bacteriana, flagelina, ARN de doble cadena. Los **receptores de reconocimiento de patrones**, como los de la familia Toll, las detectan.',
'También percibe daños. Si una célula revienta, su ATP o su ADN aparecen donde no deben, y eso dispara la alarma aunque no haya microbios. Así se inflama una torcedura.',
'Jules Hoffmann mostró en 1996 que las moscas sin Toll morían de hongos. Bruce Beutler halló en 1998 el receptor que reconoce el lipopolisacárido en ratones. Con Ralph Steinman, descubridor de las células dendríticas, recibieron el Nobel en 2011.']},
{t:'Comerse a una bacteria',p:[
{pasos:[
['Rodar y pegarse','Los vasos cercanos exponen selectinas. El neutrófilo rueda por la pared y las integrinas lo frenan.'],
['Salir','Se cuela entre las células del vaso.'],
['Seguir el rastro','Sube por el gradiente de señales.'],
['Tragar','Rodea a la bacteria con su membrana. Es más fácil si va marcada por anticuerpos o complemento, la **opsonización**.'],
['Matar','La vesícula se une a lisosomas. Actúan enzimas, acidez y derivados tóxicos del oxígeno, como la lejía que fabrica la mieloperoxidasa.']]},
{figura:esquema({alto:170,titulo:'Fagocitosis de una bacteria',piezas:[['circulo',90,85,50,{relleno:'var(--c4)'}],['circulo',165,70,10,{relleno:'var(--c2)'}],['texto',90,155,'se acerca'],['circulo',280,85,50,{relleno:'var(--c4)'}],['circulo',305,75,20],['circulo',305,75,10,{relleno:'var(--c2)'}],['texto',280,155,'la encierra'],['circulo',470,85,50,{relleno:'var(--c4)'}],['circulo',480,80,20,{relleno:'var(--c3)'}],['texto',470,155,'la digiere'],['flecha',185,110,222,95,''],['flecha',338,85,412,85,'']]}),pie:'El neutrófilo muere al poco de cumplir. El macrófago puede repetir.'}]}],
carrera:[
{t:'Una guerra de números',p:[
r`Si las bacterias crecen con ritmo $k$ y los neutrófilos, a concentración $N$, las eliminan con eficacia $c$,`,
{f:r`\frac{\dd B}{\dd t}=(k-cN)B`},
r`Si $N$ supera $N^*=\frac kc$, las bacterias disminuyen, haya las que haya. Si no llega, crecen. Los experimentos dan un umbral de unas pocas centenas por microlitro. Coincide con la clínica: por debajo de $500$ neutrófilos por microlitro, como ocurre tras algunas quimioterapias, el riesgo de infección grave se dispara, y la fiebre es una urgencia.`]},
{t:'Hambre de hierro',p:[
r`Las bacterias necesitan hierro. El cuerpo lo esconde en la transferrina, la lactoferrina y la ferritina, y queda libre una concentración ínfima. En una infección, el hígado fabrica **hepcidina** y el hierro se retira de la sangre. Es una defensa, y explica la anemia de quien pasa mucho tiempo inflamado.`,
r`Los **péptidos antimicrobianos**, como las defensinas, se pegan a membranas con carga negativa y las perforan. Nuestras membranas exponen lípidos sin carga neta y colesterol, y se libran.`]},
{t:'La alarma interior',p:[
r`Dentro de la célula, el complejo **inflamasoma** reúne caspasas que activan la interleucina 1. Mutaciones que lo dejan encendido causan fiebres periódicas, que mejoran al bloquear esa molécula. Los cristales de urato de la gota lo activan sin que haya microbio alguno.`,
r`Los **interferones** de tipo I avisan a las células vecinas de que hay un virus. Estas frenan su síntesis de proteínas y se preparan. Las células NK matan a las que han perdido la señal de identidad de clase I ([[B07.06]]), lo que se llama reconocer lo que falta.`,
r`¿Tiene memoria la innata? Algo. Tras ciertos estímulos, como la vacuna BCG, los monocitos quedan más reactivos durante meses por cambios epigenéticos. Se llama **inmunidad entrenada**. Su importancia práctica aún se investiga.`]}]},
formulas:[
{n:'Balance entre bacterias y neutrófilos',f:r`\frac{\dd B}{\dd t}=(k-cN)B`,d:r`$k$ es el ritmo de crecimiento y $c$, la eficacia de cada neutrófilo.`},
{n:'Concentración crítica',f:r`N^*=\frac kc`,d:'Por debajo, la infección avanza.'},
{n:'Tiempo de arrastre por los cilios',f:r`t=\frac Lv`,d:'El moco avanza unos pocos milímetros por minuto.'}],
ejemplo:{t:'¿Bastan los que hay?',p:[
r`Unas bacterias se doblan cada 35 minutos en un tejido. Cada neutrófilo limpia con eficacia $c=5\cdot10^{-8}\ud{mL/min}$. ¿Qué concentración hace falta? ¿Qué pasa con 1000 por microlitro y con 200?`,
{pasos:[
['Ritmo de crecimiento',r`$k=\frac{\ln2}{35}=0,0198$ por minuto.`],
['Umbral',r`$N^*=\frac{0,0198}{5\cdot10^{-8}}=3,96\cdot10^5$ por mililitro, unos 400 por microlitro.`],
['Con 1000',r`$cN=0,05$. El neto es $-0,030$ por minuto: se reducen a la mitad cada 23 minutos.`],
['Con 200',r`$cN=0,01$. El neto es $+0,0098$: se doblan cada 71 minutos.`]]}],
fin:['Los valores son del orden de los medidos en el laboratorio. En el cuerpo intervienen además el complemento, los anticuerpos y los antibióticos, que bajan el umbral.'],
comprueba:[['ln(2)/35/5e-8/1000',396,''],['ln(2)/(0.05-ln(2)/35)',22.95,''],['ln(2)/(ln(2)/35-0.01)',70.7,'']]},
ejercicios:[
{nivel:'base',p:'El moco de la tráquea avanza 5 mm por minuto. ¿Cuántos minutos tarda en subir 12 cm?',calc:'12[cm]/(5[mm/min])',r:24,u:'min',pista:'Pasa los centímetros a milímetros.',sol:r`$\frac{120}{5}=24\ud{min}$.`},
{nivel:'base',p:'¿Cuántas veces más ácido es el estómago, con pH 2, que la sangre, con pH 7,4? Da el resultado en miles.',calc:'10^(7.4-2)/1000',r:251,u:'',pista:r`$10^{5,4}$.`,sol:r`$10^{5,4}=251\,189$: $251$ miles de veces.`},
{nivel:'intermedio',p:'El cuerpo fabrica 10¹¹ neutrófilos al día. ¿Cuántos millones salen por segundo?',calc:'1e11/86400/1e6',r:1.16,u:'',pista:'Un día tiene 86 400 segundos.',sol:r`$\frac{10^{11}}{86\,400}=1,16\cdot10^6$: $1,16$ millones por segundo.`},
{nivel:'intermedio',p:'Hay 4000 neutrófilos por microlitro y 5 L de sangre. ¿Cuántos miles de millones circulan?',calc:'4000*5e6/1e9',r:20,u:'',pista:'Un litro es un millón de microlitros.',sol:r`$4000\cdot5\cdot10^6=2\cdot10^{10}$: $20$ mil millones. Se renuevan varias veces al día.`},
{nivel:'carrera',p:'Un neutrófilo va a 10 μm por minuto en línea recta. ¿Cuántos minutos tarda en recorrer 300 μm siguiendo un rastro?',calc:'300/10',r:30,u:'',pista:'Es un movimiento uniforme.',sol:r`$\frac{300}{10}=30$ minutos.`},
{nivel:'carrera',p:'Si se moviera al azar, con D = 100 μm² por minuto, ¿cuántos minutos necesitaría de media, según t = L²/(6D)?',calc:'300^2/(6*100)',r:150,u:'',pista:'Sustituye.',sol:r`$\frac{90\,000}{600}=150$ minutos, cinco veces más. Seguir el rastro compensa más cuanto más lejos.`}],
errores:[
['Creer que la fiebre y el pus son la infección','Son en buena parte la respuesta del cuerpo.'],
['Pensar que la inmunidad innata es la mala','Resuelve la mayoría de los contactos con microbios y pone en marcha a la adaptativa.'],
['Querer «subir las defensas» sin más','Una inmunidad demasiado activa también enferma. Dormir, comer bien, moverse y vacunarse es lo que tiene respaldo.']],
test:[
['base','¿Qué enzima hay en las lágrimas?',['La insulina','La lisozima','La pepsina'],1,'Rompe paredes bacterianas.'],
['base','¿Qué células forman la mayor parte del pus?',['Los neutrófilos','Los glóbulos rojos','Las plaquetas'],0,'Mueren tras actuar.'],
['base','¿Qué distingue a la inmunidad innata?',['Tarda varias semanas en empezar a actuar','Recuerda cada microbio concreto','Responde rápido y sin aprender'],2,'La adaptativa recuerda.'],
['intermedio','¿Qué detecta un receptor de tipo Toll?',['Moléculas comunes en microbios','La temperatura de la sangre','El grupo sanguíneo'],0,'Son patrones que nosotros no fabricamos.'],
['intermedio','¿Qué es la opsonización?',['Romper el ADN de la bacteria','Bajar la fiebre','Marcar una bacteria'],2,'Con anticuerpos o complemento.'],
['intermedio','¿Por qué se inflama una torcedura sin microbios?',['Porque la piel se infecta por dentro','Porque las células rotas sueltan señales de daño','Porque sube el pH'],1,'La innata también percibe daños.'],
['carrera','Los neutrófilos están por debajo del umbral crítico. ¿Qué pasa?',['Las bacterias crecen aunque haya pocas','Las bacterias se detienen','Todo depende de cuántas hayan entrado al principio'],0,'El signo del balance no depende de B.'],
['carrera','¿Qué hace la hepcidina en una infección?',['Libera hierro a la sangre para los tejidos','Retira hierro de la sangre','Mata virus'],1,'Deja sin él a las bacterias.'],
['carrera','¿A qué células matan las NK?',['A las que tienen demasiada señal propia','A los glóbulos rojos viejos','A las que han perdido la señal de clase I'],2,'Reconocen lo que falta.']],
resumen:['Las barreras físicas y químicas detienen a casi todos los microbios.','La inmunidad innata reconoce patrones comunes y daños.','Neutrófilos y macrófagos tragan y matan, mejor si el blanco va marcado.','Por debajo de cierto número de neutrófilos, la infección gana.'],
fuentes:[BIO('42.1','Innate Immune Response','42-1-innate-immune-response'),MIC('17.1','Physical Defenses','17-1-physical-defenses'),MIC('17.4','Pathogen Recognition and Phagocytosis','17-4-pathogen-recognition-and-phagocytosis'),ANA('21.2','Barrier Defenses and the Innate Immune Response','21-2-barrier-defenses-and-the-innate-immune-response')]
})

ampliar('B07.02',{
minutos:50,
pregunta:'¿Por qué se pone roja, hinchada y caliente una herida?',
clave:r`Porque el cuerpo abre el paso. Los vasos se ensanchan y dejan salir líquido, proteínas y células defensoras hacia el lugar del daño. Eso es la **inflamación**. Entre las proteínas está el **complemento**, una cascada que marca bacterias, llama refuerzos y agujerea membranas. Es una buena respuesta si es local y corta. Extendida o crónica, hace daño.`,
objetivos:['Relacionar los signos de la inflamación con sus causas.','Calcular el paso de líquido por los capilares.','Describir las tres vías del complemento.','Explicar cómo se apaga y qué ocurre si no.'],
requiere:['B07.01'],
abre:['B07.04','B07.10','B13.03'],
matematicas:[
{t:'Mitades sucesivas',p:[
r`Si una sustancia se reduce a la mitad cada 19 horas, tras 4 mitades queda $\frac1{16}$. De $160$ se pasa a $10$ en $4\cdot19=76$ horas.`]},
{nivel:'intermedio',t:'Una resta de presiones',p:[
r`El líquido sale empujado por la presión de la sangre y vuelve atraído por las proteínas del plasma. El resultado es la diferencia. Un número pequeño entre dos grandes cambia mucho con poco: $2,30-2,16=0,14$, y $3,30-0,56=2,74$, veinte veces más.`]}],
niveles:{
base:[
{t:'Los signos',p:[
{tabla:{cab:['Signo','Causa'],filas:[['Rojo y caliente','Los vasos se ensanchan y llega más sangre'],['Hinchado','Sale líquido al tejido'],['Doloroso','Prostaglandinas y bradicinina sensibilizan los nervios'],['Pierde función','Por el dolor y la hinchazón: obliga a descansar']]}},
'Los cuatro primeros los describió el romano Celso hace dos mil años.',
{pasos:[
['Aviso','Mastocitos y macrófagos sueltan histamina y otras señales.'],
['Apertura','Los vasos se dilatan y se hacen porosos.'],
['Llegada','Entran neutrófilos en horas y monocitos en uno o dos días.'],
['Limpieza y reparación','Los macrófagos recogen restos y llaman a los fibroblastos.']]}]},
{t:'La fiebre',p:[
'Las señales de alarma llegan al cerebro, y el termostato sube. Por eso tiritas y tienes frío mientras te calientas. Unos grados más frenan a algunos microbios y aceleran a los linfocitos.',
'El **ibuprofeno** y la **aspirina** bloquean la enzima que fabrica prostaglandinas. Bajan el dolor, la fiebre y la inflamación, pero no eliminan la causa. Los corticoides frenan muchos genes de la inflamación a la vez, y también las defensas.']}],
intermedio:[
{t:'El complemento',p:[
'Son más de treinta proteínas que circulan inactivas. Al activarse una, corta a la siguiente, y así en cadena. Hay tres maneras de empezar.',
{tabla:{cab:['Vía','Qué la dispara'],filas:[['Clásica','Un anticuerpo unido a su blanco'],['De las lectinas','Azúcares de la superficie del microbio'],['Alternativa','Cualquier superficie sin protección']]}},
'Las tres llevan a cortar **C3**. Un trozo, C3b, se pega al microbio y lo marca para que se lo coman. Otro, C3a, llama a la inflamación. Al final, varias piezas forman un canal en la membrana, el **complejo de ataque**, de unos 10 nanómetros.',
{figura:esquema({alto:220,titulo:'Las tres vías del complemento convergen en C3',piezas:[['texto',90,40,'anticuerpos'],['texto',270,40,'azúcares'],['texto',450,40,'superficie ajena'],['flecha',90,52,235,95,''],['flecha',270,52,270,92,''],['flecha',450,52,305,95,''],['trazo','M225 95h90v34h-90z',{relleno:'var(--c1)'}],['texto',270,117,'C3'],['flecha',235,132,110,175,''],['flecha',270,132,270,175,''],['flecha',305,132,430,175,''],['texto',100,195,'C3b: marcar'],['texto',270,195,'C3a: inflamar'],['texto',440,195,'canal: perforar']]}),pie:'Todo lo que activa C3 produce los tres efectos.'}]},
{t:'Freno de seguridad',p:[
'C3 se activa solo un poco, sin parar. Nuestras células llevan proteínas que destruyen enseguida el C3b que les cae, como CD55 y CD59. Las bacterias, no. Las defensas funcionan aquí al revés de lo que se suele pensar: el ataque es general, y lo propio lleva salvoconducto.']}],
carrera:[
{t:'Por qué se hincha: la ecuación de Starling',p:[
{f:r`J=L_p\left[(P_c-P_i)-\sigma(\pi_c-\pi_i)\right]`},
r`$P$ son presiones del líquido y $\pi$, las que ejercen las proteínas, en el capilar ($c$) y el tejido ($i$). $\sigma$ mide lo bien que el vaso retiene proteínas: 1 si no pasa ninguna. Al inflamarse sube $P_c$, baja $\sigma$ y las proteínas que escapan suben $\pi_i$. Los tres cambios empujan en el mismo sentido.`,
r`Las selectinas permiten que el leucocito ruede. Personas con un defecto en las integrinas tienen muchos neutrófilos en la sangre y no forman pus: no pueden salir del vaso.`]},
{t:'Una cascada que se alimenta',p:[
r`C3b forma parte de una enzima que corta más C3. Es una realimentación positiva: una bacteria queda cubierta de millones de moléculas en minutos. El control depende de que la destrucción gane donde no hay enemigo.`,
r`Cuando falla el freno hay enfermedad. En la **hemoglobinuria paroxística nocturna**, una mutación en células madre de la sangre las deja sin CD55 y CD59, y el complemento rompe los glóbulos rojos. Se trata con eculizumab, un anticuerpo contra C5. A quien le bloquean esa vía hay que vacunarlo del meningococo, porque el canal final es la defensa principal contra él.`]},
{t:'Apagar el fuego',p:[
r`La inflamación no se agota sin más: se **resuelve** de forma activa. Los macrófagos, tras comer neutrófilos muertos, cambian de programa y fabrican interleucina 10 y mediadores derivados de los ácidos grasos omega 3, como las resolvinas.`,
r`Si el estímulo no desaparece, la inflamación se hace **crónica**. Participa en la aterosclerosis, la artritis reumatoide, la enfermedad de Crohn y parte de los cánceres. Un ensayo de 2017 con canakinumab, que bloquea la interleucina 1, redujo los infartos sin tocar el colesterol, y apoyó que la inflamación es causa y no solo acompañante.`,
r`En la **sepsis**, la respuesta se generaliza. Los vasos de todo el cuerpo se abren, cae la tensión y fallan los órganos. Mata a millones de personas al año, y cada hora de retraso en tratarla empeora el pronóstico. La **proteína C reactiva**, que fabrica el hígado, sube cientos de veces en uno o dos días y sirve para seguir la evolución.`]}]},
formulas:[
{n:'Ecuación de Starling',f:r`J=L_p\left[(P_c-P_i)-\sigma(\pi_c-\pi_i)\right]`,d:'Flujo por unidad de superficie. Positivo, hacia el tejido.'},
{n:'Caudal al dilatarse un vaso',f:r`\frac{Q'}{Q}=\left(\frac{r'}{r}\right)^4`,d:'Con la misma presión, por la ley de Poiseuille.'},
{n:'Caída de un marcador',f:r`C=C_0\,2^{-t/t_{1/2}}`,d:'Vale cuando ya no se fabrica. La semivida de la proteína C reactiva es de unas 19 horas.'}],
ejemplo:{t:'Veinte veces más líquido',p:[
r`En un capilar normal, $P_c=2,3\ud{kPa}$, $P_i=0$, $\pi_c=3,7$, $\pi_i=1,3$ y $\sigma=0,9$. En la zona inflamada, $P_c=3,3$, $\pi_i=2,3$ y $\sigma=0,4$. ¿Cuánto aumenta la fuerza que saca líquido?`,
{pasos:[
['Normal',r`$2,3-0,9\cdot(3,7-1,3)=2,3-2,16=0,14\ud{kPa}$.`],
['Inflamado',r`$3,3-0,4\cdot(3,7-2,3)=3,3-0,56=2,74\ud{kPa}$.`],
['Cociente',r`$\frac{2,74}{0,14}=19,6$ veces.`],
['Además','El vaso es más permeable y $L_p$ también sube. La linfa no da abasto y el tejido se hincha.']]}],
fin:['El frío estrecha los vasos y baja la presión del capilar. Elevar la pierna, también. El primer cálculo explica consejos muy viejos.'],
comprueba:[['2.3[kPa]-0.9*(3.7[kPa]-1.3[kPa])',.14,'kPa'],['(3.3-0.4*(3.7-2.3))/(2.3-0.9*(3.7-1.3))',19.6,'']]},
ejercicios:[
{nivel:'base',p:'El gasto de energía sube un 10 % por cada grado de fiebre. ¿Qué porcentaje sube con 39,5 °C, desde 37?',calc:'(39.5-37)*0.10',r:25,u:'%',pista:'Son 2,5 grados.',sol:r`$2,5\cdot10=25\ud{\%}$ más. Por eso cansa y hay que beber.`},
{nivel:'base',p:'La proteína C reactiva está en 160 mg/L y se reduce a la mitad cada 19 horas al curarse. ¿Cuántas horas tarda en llegar a 10?',calc:'19[h]*ln(16)/ln(2)',r:76,u:'h',pista:'De 160 a 10 hay cuatro mitades.',sol:r`$4\cdot19=76\ud{h}$, algo más de tres días.`},
{nivel:'intermedio',p:'Una arteriola se ensancha un 20 %. ¿Por cuánto se multiplica el caudal, con la misma presión?',calc:'1.2^4',r:2.07,u:'',pista:'Cuarta potencia.',sol:r`$1,2^4=2,07$. Pasa el doble de sangre: rojo y calor.`},
{nivel:'intermedio',p:'Hay 1,2 g/L de C3, de 187 kDa (187 kg/mol). ¿Qué concentración es, en micromoles por litro?',calc:'1.2[g/L]/(187[kg/mol])',r:6.42,u:'μM',pista:'Masa entre masa molar.',sol:r`$\frac{1,2}{187\,000}=6,42\cdot10^{-6}\ud{mol/L}=6,42\ud{μM}$. Es una de las proteínas más abundantes del plasma.`},
{nivel:'carrera',p:'El C3b sobre una bacteria se dobla cada 2 minutos. ¿Cuántos minutos tarda en pasar de 100 a 1 000 000 de moléculas?',calc:'2*ln(1e4)/ln(2)',r:26.6,u:'',pista:'¿Cuántas duplicaciones hacen 10 000 veces?',sol:r`$\log_2 10\,000=13,3$ duplicaciones. $13,3\cdot2=26,6$ minutos.`},
{nivel:'carrera',p:'De media se forman 2 canales de ataque por célula, y uno basta para romperla. ¿Qué porcentaje de células se salva?',calc:'exp(-2)',r:13.5,u:'%',pista:'Probabilidad de recibir cero.',sol:r`$e^{-2}=0,135$: un $13,5\ud{\%}$. Es la teoría de «un solo impacto», que se comprobó con glóbulos rojos.`}],
errores:[
['Confundir inflamación con infección','Una quemadura solar o la gota inflaman sin microbios.'],
['Creer que bajar siempre la fiebre acelera la curación','Alivia. No hay pruebas de que acorte la infección en personas sanas.'],
['Pensar que el complemento es un complemento sin importancia','Quien carece de C3 sufre infecciones graves repetidas.']],
test:[
['base','¿Por qué se calienta una zona inflamada?',['Porque llega más sangre','Porque los microbios desprenden calor','Porque hay menos agua'],0,'Los vasos se ensanchan.'],
['base','¿Qué célula suelta histamina?',['La neurona','El glóbulo rojo','El mastocito'],2,'Vive en piel y mucosas.'],
['base','¿Qué bloquea el ibuprofeno?',['La entrada de virus','La fabricación de prostaglandinas','La producción de anticuerpos'],1,'Por eso baja dolor y fiebre.'],
['intermedio','¿Dónde confluyen las tres vías del complemento?',['En C3','En C9','En la histamina'],0,'Al cortarse reparte los tres efectos.'],
['intermedio','¿Qué efecto tiene C3b?',['Baja la temperatura','Marca al microbio para la fagocitosis','Cierra los vasos sanguíneos de la zona'],1,'Es una opsonina.'],
['intermedio','¿Por qué no se destruyen nuestras propias células?',['Porque el complemento no llega a ellas','Porque no tienen membrana','Porque llevan proteínas que lo frenan'],2,'CD55 y CD59, entre otras.'],
['carrera','Al inflamarse baja σ. ¿Qué significa?',['Que el capilar deja escapar proteínas','Que la sangre es más espesa','Que baja la presión del capilar'],0,'Se pierde la atracción que devolvía el líquido.'],
['carrera','Una persona recibe un fármaco que bloquea C5. ¿De qué hay que vacunarla?',['Del tétanos solamente','Del meningococo','De la rabia'],1,'El complejo de ataque es clave contra él.'],
['carrera','¿Qué apoyó el ensayo con canakinumab?',['Que el colesterol no importa','Que la fiebre cura infartos','Que la inflamación contribuye a los infartos'],2,'Los redujo sin cambiar el colesterol.']],
resumen:['La inflamación abre los vasos y atrae proteínas y células.','Presión, permeabilidad y proteínas explican la hinchazón.','El complemento marca, avisa y perfora, y nuestras células llevan frenos.','Apagarla es un proceso activo, y si no ocurre aparece enfermedad crónica o sepsis.'],
fuentes:[MIC('17.5','Inflammation and Fever','17-5-inflammation-and-fever'),MIC('17.2','Chemical Defenses','17-2-chemical-defenses'),ANA('21.2','Barrier Defenses and the Innate Immune Response','21-2-barrier-defenses-and-the-innate-immune-response'),wiki('Sistema del complemento','Sistema_del_complemento')]
})

ampliar('B07.03',{
minutos:50,
pregunta:'¿Dónde vive tu sistema inmunitario?',
clave:r`En todas partes. Las células nacen en la **médula ósea**. Los linfocitos T van a la escuela al **timo**. Después circulan por la sangre y la linfa y se citan en los **ganglios**, el bazo y las amígdalas. Allí, unos pocos linfocitos que reconocen al invasor lo encuentran entre millones y se multiplican. Es una búsqueda, y la anatomía está hecha para que sea rápida.`,
objetivos:['Situar los órganos linfoides y su función.','Reconocer las células de la sangre.','Seguir a un antígeno hasta el ganglio.','Estimar la búsqueda y la expansión de un clon.'],
requiere:['B07.01'],
abre:['B07.04','B07.05','B07.06','B07.07'],
matematicas:[
{t:'Porcentajes y valores absolutos',p:[
r`Un $30\ud{\%}$ de $7000$ son $2100$. Un $60\ud{\%}$ de $2000$ son $1200$. El porcentaje puede subir mientras el número baja: en un análisis se miran los absolutos.`]},
{nivel:'intermedio',t:'Encuentros al azar',p:[
r`Si hay de media $m$ encuentros, la probabilidad de tener al menos uno es $1-e^{-m}$. Con $m=2,4$ es el $91\ud{\%}$.`]}],
niveles:{
base:[
{t:'Los lugares',p:[
{tabla:{cab:['Órgano','Papel'],filas:[['Médula ósea','Fabrica todas las células de la sangre. Allí maduran los linfocitos B'],['Timo','Enseña a los linfocitos T. Encoge desde la infancia'],['Ganglios','Filtran la linfa y reúnen células'],['Bazo','Filtra la sangre y retira glóbulos viejos'],['Amígdalas y placas del intestino','Vigilan lo que entra por la boca']]}},
'La **linfa** es el líquido que se escapa de los capilares. Vuelve a la sangre por vasos propios, sin bomba, empujada por los músculos. Al pasar por los ganglios se revisa. Cuando se te inflaman los del cuello, dentro se están multiplicando linfocitos.']},
{t:'Las células',p:[
{tabla:{cab:['Célula','Parte de los leucocitos','Trabajo'],filas:[['Neutrófilo','50 a 70 %','Comer y matar bacterias'],['Linfocito','20 a 40 %','Respuesta específica y memoria'],['Monocito','2 a 8 %','Se convierte en macrófago'],['Eosinófilo','1 a 4 %','Parásitos, alergia'],['Basófilo','Menos del 1 %','Alergia']]}},
'Los linfocitos **B** fabrican anticuerpos. Los **T** ayudan a otras células o matan a las infectadas. Cada linfocito lleva en su superficie miles de receptores iguales, distintos de los de casi todos los demás.']}],
intermedio:[
{t:'La selección clonal',p:[
'Hay cientos de millones de linfocitos distintos antes de encontrar nada. Un **antígeno**, algo reconocido por un receptor, elige a los pocos que encajan. Estos se multiplican y forman un **clon**. Es la idea de Macfarlane Burnet, de 1957, y se parece a la selección natural: primero variación al azar, después elección.',
{figura:esquema({alto:220,titulo:'Selección clonal: el antígeno elige al linfocito que encaja',piezas:[['circulo',60,60,18,{relleno:'var(--c1)'}],['circulo',60,110,18,{relleno:'var(--c2)'}],['circulo',60,160,18,{relleno:'var(--c3)'}],['texto',60,205,'repertorio'],['trazo','M150 100l20 10l-20 10z',{relleno:'var(--c4)'}],['texto',160,145,'antígeno'],['flecha',140,110,85,110,''],['flecha',190,110,270,110,''],['circulo',310,60,14,{relleno:'var(--c2)'}],['circulo',310,95,14,{relleno:'var(--c2)'}],['circulo',310,130,14,{relleno:'var(--c2)'}],['circulo',310,165,14,{relleno:'var(--c2)'}],['texto',310,205,'clon'],['flecha',335,90,420,60,''],['flecha',335,140,420,165,''],['texto',475,60,'efectores'],['texto',475,170,'memoria']]}),pie:'Los que no encajan no se enteran.'}]},
{t:'Cita en el ganglio',p:[
{pasos:[
['Recoger','Una célula dendrítica toma muestras en la piel o la mucosa.'],
['Viajar','Si hay señales de alarma, va por la linfa al ganglio más cercano.'],
['Mostrar','Enseña trozos del antígeno en su superficie.'],
['Encontrar','Miles de linfocitos T pasan y la tantean, unos minutos cada uno.'],
['Arrancar','El que encaja se queda, y empieza a dividirse en un día.']]},
'Un linfocito que no encuentra nada sale en unas 12 a 24 horas, vuelve a la sangre y visita otro ganglio. Así recorre el cuerpo entero en semanas.']}],
carrera:[
{t:'Números de una búsqueda',p:[
r`Un adulto tiene cerca de $2\cdot10^{12}$ linfocitos, y solo un $2\ud{\%}$ está en la sangre. Los que reconocen un péptido concreto son entre 1 por cada $10^5$ y 1 por cada $10^6$ de los T vírgenes. Si estuvieran quietos, la infección no se detectaría a tiempo.`,
r`Las quimiocinas organizan el tráfico. **CCR7** guía a dendríticas y linfocitos vírgenes hacia la zona T del ganglio; **CXCR5**, a los B hacia los folículos. Para salir hace falta un lípido, la esfingosina-1-fosfato. El **fingolimod**, usado en la esclerosis múltiple, bloquea esa salida y retiene los linfocitos en los ganglios.`]},
{t:'Multiplicarse contra reloj',p:[
r`Un linfocito activado se divide cada 6 a 12 horas, de las divisiones más rápidas de nuestro cuerpo:`,
{f:r`N=N_0\,2^{t/g}`},
r`En cinco días, cien células pueden pasar de tres millones. Es la causa de que la primera respuesta tarde una semana. Después, el 90 o 95 % muere y queda un grupo de memoria.`,
r`Muchos linfocitos de memoria no recirculan. Se instalan en la piel, el pulmón o el intestino, los **residentes**, y responden allí mismo en horas.`]},
{t:'De una célula a todas',p:[
r`Unas $50\,000$ a $200\,000$ **células madre hematopoyéticas** mantienen toda la sangre. Se dividen poco. Con la edad, un clon con una mutación que lo favorece puede ocupar una parte grande: es la **hematopoyesis clonal**, presente en más del 10 % de los mayores de 70 años. Aumenta el riesgo de leucemia y también el de infarto.`,
r`El trasplante de médula sustituye esa fábrica. Los factores de crecimiento como **G-CSF** estimulan la producción de neutrófilos y sacan células madre a la sangre, de donde hoy se recogen casi siempre sin necesidad de pinchar el hueso.`,
r`Cada especie lo organiza a su manera. En las aves, los B maduran en la **bolsa de Fabricio**, y de ahí viene su letra.`]}]},
formulas:[
{n:'Valor absoluto',f:r`N_{abs}=\text{leucocitos}\cdot\text{fracción}`,d:'Por microlitro. Es el que se usa para decidir.'},
{n:'Probabilidad de encuentro',f:r`P=1-e^{-ctp}`,d:r`$c$ contactos por hora, $t$ horas y $p$, la parte de células que muestran el antígeno.`},
{n:'Expansión de un clon',f:r`N=N_0\,2^{t/g}`,d:r`$g$ es el tiempo entre divisiones, de 6 a 12 horas.`}],
ejemplo:{t:'¿Encontrará el linfocito a su dendrítica?',p:[
r`Un linfocito T pasa 24 horas en un ganglio y toca unas 100 células dendríticas por hora. Una de cada mil lleva su antígeno. Hay 40 linfocitos de esa especificidad que pasarán por allí. ¿Cuántos se activan? ¿Cuántas células habrá a los 5 días, dividiéndose cada 8 horas?`,
{pasos:[
['Encuentros medios',r`$100\cdot24\cdot0,001=2,4$.`],
['Al menos uno',r`$1-e^{-2,4}=0,909$.`],
['Activados',r`$40\cdot0,909=36$.`],
['Divisiones',r`$\frac{5\cdot24}{8}=15$.`],
['Clon',r`$36\cdot2^{15}=1,2$ millones.`]]}],
fin:['Con un antígeno diez veces más raro, el encuentro bajaría al 21 %. Por eso ayuda que muchas dendríticas lleguen a la vez.'],
comprueba:[['1-exp(-100*24*0.001)',90.9,'%'],['36*2^15/1e6',1.18,''],['1-exp(-0.24)',21.3,'%']]},
ejercicios:[
{nivel:'base',p:'Un análisis da 7000 leucocitos por microlitro y un 30 % de linfocitos. ¿Cuántos linfocitos hay por microlitro?',calc:'7000*0.3',r:2100,u:'',pista:'Es un porcentaje.',sol:r`$7000\cdot0,30=2100$ por microlitro, un valor normal.`},
{nivel:'base',p:'Otra persona tiene 2000 leucocitos y un 20 % de neutrófilos. ¿Cuántos neutrófilos hay por microlitro?',calc:'2000*0.2',r:400,u:'',pista:'Multiplica.',sol:r`$2000\cdot0,20=400$. Está por debajo de 500: riesgo alto de infección.`},
{nivel:'intermedio',p:'Hay 2·10¹² linfocitos y un 2 % está en la sangre. ¿Cuántos miles de millones circulan?',calc:'2e12*0.02/1e9',r:40,u:'',pista:'Es un porcentaje.',sol:r`$0,02\cdot2\cdot10^{12}=4\cdot10^{10}$: $40$ mil millones. Un análisis de sangre ve solo una pequeña parte.`},
{nivel:'intermedio',p:'Si 1 de cada 500 000 linfocitos T vírgenes reconoce un péptido y hay 2·10¹¹, ¿cuántos miles de ellos hay?',calc:'2e11/5e5/1000',r:400,u:'',pista:'Divide.',sol:r`$\frac{2\cdot10^{11}}{5\cdot10^5}=400\,000$: $400$ mil, repartidos por todo el cuerpo.`},
{nivel:'carrera',p:'Cien linfocitos se dividen cada 8 horas durante 5 días sin que muera ninguno. ¿Cuántos millones hay?',calc:'100*2^15/1e6',r:3.28,u:'',pista:'Son 15 divisiones.',sol:r`$100\cdot2^{15}=3\,276\,800$: $3,28$ millones.`},
{nivel:'carrera',p:'Un linfocito toca 100 dendríticas por hora. ¿Cuántas horas necesita para tener un 95 % de encontrar un antígeno que lleva 1 de cada 1000?',calc:'-ln(0.05)/(100*0.001)',r:30,u:'',tol:.01,pista:r`$1-e^{-0,1t}=0,95$.`,sol:r`$t=\frac{-\ln0,05}{0,1}=\frac{3,0}{0,1}=30$ horas, algo más de una visita.`}],
errores:[
['Pensar que los ganglios inflamados son siempre mala señal','Lo normal es que respondan a una infección cercana. Conviene consultar si duran semanas, crecen o son duros.'],
['Creer que el antígeno enseña al linfocito a fabricar el receptor','El receptor ya existía. El antígeno elige.'],
['Mirar solo los porcentajes de un análisis','Un porcentaje normal de un total muy bajo puede ser peligroso.']],
test:[
['base','¿Dónde maduran los linfocitos T?',['En el bazo','En el hígado','En el timo'],2,'De ahí su letra.'],
['base','¿Qué células fabrican anticuerpos?',['Los linfocitos B','Los neutrófilos','Las plaquetas'],0,'Cuando se convierten en células plasmáticas.'],
['base','¿Qué filtra un ganglio?',['La orina','La linfa','El aire'],1,'El bazo filtra la sangre.'],
['intermedio','¿Qué propone la selección clonal?',['Que todos los linfocitos nacen iguales y sin receptor','Que el antígeno elige linfocitos que ya existían','Que el antígeno moldea el receptor a su medida'],1,'La variedad es previa.'],
['intermedio','¿Quién lleva el antígeno al ganglio?',['La célula dendrítica','El glóbulo rojo','La célula plasmática'],0,'Lo recoge en piel y mucosas.'],
['intermedio','¿Por qué tarda días la primera respuesta específica?',['Porque la sangre circula despacio','Porque los ganglios están lejos','Porque el clon tiene que multiplicarse'],2,'Parte de muy pocas células.'],
['carrera','¿Qué hace el fingolimod?',['Destruye todos los linfocitos','Retiene los linfocitos en los ganglios','Estimula la médula ósea'],1,'Bloquea la señal de salida.'],
['carrera','¿Qué es la hematopoyesis clonal?',['La fabricación normal de todas las células de la sangre','Un trasplante de un hermano gemelo','Que un clon mutado ocupe buena parte de la sangre'],2,'Es frecuente en edades avanzadas.'],
['carrera','¿Qué hacen los linfocitos de memoria residentes?',['Se quedan en un tejido y responden allí','Circulan sin parar por la sangre','Viven en el timo'],0,'Actúan en horas.']],
resumen:['Médula ósea y timo producen linfocitos, y ganglios, bazo y mucosas los reúnen con el antígeno.','Cada linfocito tiene un solo tipo de receptor, y el antígeno elige al que encaja.','La recirculación hace posible encontrar células muy raras.','El clon crece en días, y después queda la memoria.'],
fuentes:[ANA('21.1','Anatomy of the Lymphatic and Immune Systems','21-1-anatomy-of-the-lymphatic-and-immune-systems'),MIC('17.3','Cellular Defenses','17-3-cellular-defenses'),MIC('18.1','Overview of Specific Adaptive Immunity','18-1-overview-of-specific-adaptive-immunity'),wiki('Linfocito','Linfocito')]
})

ampliar('B07.04',{
minutos:55,
pregunta:'¿Cómo reconoce un anticuerpo a su enemigo entre miles de proteínas?',
clave:r`Por la forma y las cargas de una zona pequeña, como una llave en su cerradura. Un **anticuerpo** es una proteína en forma de Y. Las puntas se agarran a un trozo concreto del blanco, el **epítopo**. El pie avisa al resto del sistema. Tienes miles de millones de tipos distintos, y cada linfocito B fabrica uno solo.`,
objetivos:['Describir la estructura de un anticuerpo.','Comparar las cinco clases.','Calcular ocupación, afinidad y duración en sangre.','Explicar cómo actúa y para qué se usa.'],
requiere:['B07.03','B01.09'],
abre:['B07.05','B07.08','B07.11','B15.07'],
matematicas:[
{t:'Semivida',p:[
r`Es el tiempo en que queda la mitad. Con 21 días, al cabo de 63 han pasado tres mitades: $\left(\frac12\right)^3=12,5\ud{\%}$.`]},
{nivel:'intermedio',t:'Afinidad y constante de disociación',p:[
r`$K_d$ es la concentración que ocupa la mitad de los sitios. Cuanto **menor**, más fuerte la unión. La ocupación es $\frac{C}{C+K_d}$. Con $C=10K_d$, $\frac{10}{11}=91\ud{\%}$.`]}],
niveles:{
base:[
{t:'La forma',p:[
'Cuatro cadenas: dos **pesadas** y dos **ligeras**, unidas por puentes de azufre. Las puntas de la Y son la parte **variable**, distinta en cada clon. El resto es la parte **constante**.',
{figura:esquema({alto:230,titulo:'Estructura de un anticuerpo de tipo IgG',piezas:[['trazo','M255 120h18v90h-18z',{relleno:'var(--c1)'}],['trazo','M279 120h18v90h-18z',{relleno:'var(--c1)'}],['linea',262,120,190,48,{}],['linea',290,120,362,48,{}],['trazo','M255 120l-75 -72l12 -13l80 77z',{relleno:'var(--c1)'}],['trazo','M297 120l75 -72l-12 -13l-80 77z',{relleno:'var(--c1)'}],['trazo','M222 114l-62 -58l11 -12l64 60z',{relleno:'var(--c3)'}],['trazo','M330 114l62 -58l-11 -12l-64 60z',{relleno:'var(--c3)'}],['circulo',165,32,12,{relleno:'var(--c2)'}],['circulo',387,32,12,{relleno:'var(--c2)'}],['texto',90,36,'antígeno'],['texto',90,100,'cadena ligera'],['texto',400,170,'cadena pesada'],['texto',470,60,'parte variable'],['texto',150,190,'parte constante']]}),pie:'Las dos puntas son iguales: un anticuerpo puede agarrar dos blancos a la vez.'}]},
{t:'Qué consigue',p:[
{lista:['**Bloquear.** Tapa la pieza con la que un virus o una toxina entra en la célula.','**Marcar.** Los fagocitos agarran el pie de la Y.','**Activar el complemento** ([[B07.02]]).','**Agrupar.** Une varios microbios en un grumo.']},
'Una toxina suelta no se puede comer ni matar, porque no es una célula. Bloquearla con anticuerpos es la única salida, y por eso el suero contra el tétanos o contra el veneno de una víbora es una bolsa de anticuerpos ya hechos. Actúa enseguida y se agota en semanas, sin dejar memoria: quien los recibe no ha aprendido a fabricarlos.', 'Los anticuerpos no matan por sí solos. Sirven también fuera del cuerpo: una prueba de embarazo o un test de antígenos llevan anticuerpos que cambian una línea de color.']}],
intermedio:[
{t:'Cinco clases',p:[
{tabla:{cab:['Clase','Forma','Dónde','Papel'],filas:[['IgM','Cinco Y juntas','Sangre','La primera en aparecer'],['IgG','Una Y','Sangre y tejidos','La más abundante. Cruza la placenta'],['IgA','Dos Y','Moco, saliva, leche','Protege las mucosas'],['IgE','Una Y','Pegada a mastocitos','Gusanos parásitos, alergia'],['IgD','Una Y','Superficie de los B','Receptor']]}},
'Un linfocito B puede cambiar de clase y conservar la puntería: cambia el pie, no las puntas. Un recién nacido vive de la IgG de su madre los primeros meses, y la leche le aporta IgA.']},
{t:'Fuerza de una punta y fuerza de todas',p:[
r`La **afinidad** es la fuerza de una sola punta. La **avidez**, la del conjunto. La IgM tiene puntas flojas, pero son diez. Para soltarse tendrían que soltarse todas a la vez. Si una punta está suelta el $1\ud{\%}$ del tiempo, dos a la vez lo están el $0,01\ud{\%}$.`,
{figura:grafica({x:[0,50],y:[0,100],ejeX:'anticuerpo libre (nM)',ejeY:'sitios ocupados (%)',titulo:'Ocupación del antígeno según la afinidad del anticuerpo',series:[{f:x=>100*x/(x+1),nombre:'Kd = 1 nM'},{f:x=>100*x/(x+10),nombre:'Kd = 10 nM'},{f:x=>100*x/(x+100),nombre:'Kd = 100 nM'}]}),pie:'Con más afinidad basta mucha menos cantidad.'}]}],
carrera:[
{t:'Encajar por dentro',p:[
r`La punta combina una cadena pesada y una ligera. En cada una, tres lazos cortos, las **regiones determinantes de complementariedad** o CDR, tocan el antígeno. La tercera de la cadena pesada es la más variable. El contacto ocupa de 600 a 900 Å² por cara, con unas 15 o 20 piezas de cada lado.`,
r`El epítopo puede ser **lineal**, unos aminoácidos seguidos, o **conformacional**, si junta zonas alejadas en la cadena que coinciden al plegarse. La mayoría son de estos. Por eso un anticuerpo puede fallar con una proteína desnaturalizada.`,
{f:r`K_d=\frac{k_{off}}{k_{on}},\qquad\Delta G=RT\ln K_d`},
r`La velocidad de unión tiene un techo por difusión. Las mejoras suelen venir de soltarse más despacio.`]},
{t:'Por qué dura tanto la IgG',p:[
r`Las proteínas del plasma las tragan las células de los vasos y las digieren. La IgG se salva: en la vesícula ácida se une al receptor **FcRn**, que la devuelve a la sangre. De ahí sus 21 días, frente a los 5 o 6 de la IgM y la IgA. El mismo receptor la pasa por la placenta. Cambiando tres aminoácidos del pie se fabrican anticuerpos terapéuticos que duran tres meses.`,
r`Los azúcares del pie también cuentan. Sin una fucosa concreta, la IgG se une mucho mejor a las células NK. Ese detalle se aprovecha en fármacos contra tumores.`]},
{t:'Otros diseños de la naturaleza',p:[
r`Camellos y llamas fabrican, además, anticuerpos sin cadena ligera. Su punta suelta, el **nanocuerpo**, pesa unos $15\ud{kDa}$, diez veces menos que una IgG. Entra en huecos donde los demás no caben y se produce en bacterias. El primer medicamento de este tipo, caplacizumab, se aprobó en Europa en 2018.`,
r`Una misma punta puede reconocer dos cosas parecidas: es la **reacción cruzada**. A veces protege de un pariente del microbio. A veces ataca lo propio, como en la fiebre reumática tras una faringitis por estreptococo ([[B07.10]]).`]}]},
formulas:[
{n:'Ocupación',f:r`\theta=\frac{C}{C+K_d}`,d:'C es el anticuerpo libre. Vale para una punta.'},
{n:'Constante de disociación',f:r`K_d=\frac{k_{off}}{k_{on}}`,d:r`$k_{on}$ en $\mathrm{M^{-1}s^{-1}}$ y $k_{off}$ en $\mathrm{s^{-1}}$.`},
{n:'Energía de unión',f:r`\Delta G=RT\ln K_d`,d:r`Con $K_d$ en mol/L. Negativa si se une bien.`},
{n:'Caída en sangre',f:r`C=C_0\,2^{-t/t_{1/2}}`,d:'Tras repartirse por el cuerpo. IgG, unos 21 días.'}],
ejemplo:{t:'Anticuerpos prestados',p:[
r`Una persona que no fabrica anticuerpos recibe cada 28 días $400\ud{mg}$ de IgG por kilo. Pesa $70\ud{kg}$. La IgG se reparte en unos $6,7\ud{L}$. ¿Cuánto sube su concentración y cuánto queda antes de la dosis siguiente?`,
{pasos:[
['Dosis',r`$0,4\cdot70=28\ud{g}$.`],
['Subida',r`$\frac{28}{6,7}=4,2\ud{g/L}$, ya repartida.`],
['Tras 28 días',r`$2^{-28/21}=0,397$. Quedan $1,66\ud{g/L}$ de esa dosis.`],
['Dosis repetidas',r`Se acumulan. El mínimo se estabiliza en $\frac{1,66}{1-0,397}=2,75\ud{g/L}$ por encima de lo que la persona fabrique.`]]}],
fin:['En la práctica se mide el nivel mínimo y se ajusta la dosis hasta que las infecciones cesan. Esos anticuerpos vienen del plasma de miles de donantes.'],
comprueba:[['0.4*70/6.7',4.18,''],['2^(-28/21)',39.7,'%'],['0.4*70/6.7*2^(-28/21)/(1-2^(-28/21))',2.75,'']]},
ejercicios:[
{nivel:'base',p:'Hay 10 g de IgG por litro de plasma y 3 L de plasma. ¿Cuántos gramos de IgG hay en la sangre?',calc:'10[g/L]*3[L]',r:30,u:'g',pista:'Multiplica.',sol:r`$10\cdot3=30\ud{g}$.`},
{nivel:'base',p:'Un bebé nace con la IgG de su madre, con semivida de 21 días. ¿Qué porcentaje le queda a los 84 días?',calc:'0.5^4',r:6.25,u:'%',pista:'Son cuatro semividas.',sol:r`$\left(\frac12\right)^4=6,25\ud{\%}$. Por eso el calendario de vacunas empieza a los dos meses.`},
{nivel:'intermedio',p:'Un anticuerpo con Kd = 1 nM está a 10 nM. ¿Qué porcentaje del antígeno tiene ocupado?',calc:'10/11',r:90.9,u:'%',pista:r`$\frac{C}{C+K_d}$.`,sol:r`$\frac{10}{11}=90,9\ud{\%}$.`},
{nivel:'intermedio',p:'La IgG pesa 150 kDa (150 kg/mol) y está a 10 g/L. ¿Qué concentración total hay, en micromoles por litro?',calc:'10[g/L]/(150[kg/mol])',r:66.7,u:'μM',pista:'Masa entre masa molar.',sol:r`$\frac{10}{150\,000}=6,67\cdot10^{-5}\ud{mol/L}=66,7\ud{μM}$, sumando todas las especificidades.`},
{nivel:'carrera',p:'Un anticuerpo se une con 10⁵ M⁻¹s⁻¹ y se suelta con 10⁻⁴ s⁻¹. ¿Cuál es su Kd, en nanomoles por litro?',calc:'1e-4[1/s]/(1e5[1/M/s])',r:1,u:'nM',pista:r`$\frac{k_{off}}{k_{on}}$.`,sol:r`$\frac{10^{-4}}{10^5}=10^{-9}\ud{M}=1\ud{nM}$. Permanece unido de media casi tres horas.`},
{nivel:'carrera',p:'¿Qué energía de unión corresponde a Kd = 1 nM a 37 °C, en kilojulios por mol, en valor absoluto?',calc:'8.314[J/mol/K]*310.15[K]*ln(1e9)',r:53.4,u:'kJ/mol',pista:r`$RT\ln K_d$.`,sol:r`$8,314\cdot310\cdot(-20,72)=-53,4\ud{kJ/mol}$: $53,4$ en valor absoluto. Mejorar diez veces la afinidad cuesta solo $5,9$ más.`}],
errores:[
['Confundir antígeno y anticuerpo','El antígeno es lo reconocido. El anticuerpo, lo que lo reconoce. Un test de antígenos busca el virus, y uno de anticuerpos, la respuesta.'],
['Creer que un Kd mayor es mejor','Es al revés. Un Kd pequeño indica unión fuerte.'],
['Pensar que los anticuerpos entran en las células','Casi siempre actúan fuera. De las células infectadas se ocupan los linfocitos T.']],
test:[
['base','¿Qué parte del anticuerpo se une al antígeno?',['El pie','Las puntas','Todo él por igual'],1,'Son la parte variable.'],
['base','¿Qué clase pasa de la madre al feto?',['La IgM','La IgE','La IgG'],2,'Un receptor la cruza por la placenta.'],
['base','¿Qué busca un test de antígenos?',['Trozos del virus','Los anticuerpos de la persona','El ADN de la persona'],0,'Con anticuerpos fijados a la tira.'],
['intermedio','¿Qué clase aparece antes en una primera infección?',['La IgG','La IgM','La IgA'],1,'Suple su poca afinidad con diez puntas.'],
['intermedio','¿Qué cambia un linfocito B al cambiar de clase?',['La parte constante','El antígeno que reconoce','La cadena ligera entera'],0,'La puntería se conserva.'],
['intermedio','Dos anticuerpos tienen Kd de 1 y de 100 nM. ¿Cuál se une más fuerte?',['El de 100','Los dos igual','El de 1'],2,'Necesita menos concentración.'],
['carrera','¿Por qué dura tanto la IgG en la sangre?',['Porque es muy grande y pesada','Porque se fabrica sin parar','Porque un receptor la salva de la digestión'],2,'Es el FcRn.'],
['carrera','Un anticuerpo deja de unirse a su proteína tras calentarla. ¿Qué sugiere?',['Que el epítopo depende del plegamiento','Que el anticuerpo es de clase IgE','Que la proteína no tenía epítopos'],0,'Es conformacional.'],
['carrera','¿Qué tienen de especial los anticuerpos de las llamas?',['Que no necesitan antígeno','Que algunos carecen de cadena ligera','Que son diez veces más grandes'],1,'De ellos salen los nanocuerpos.']],
resumen:['Un anticuerpo tiene puntas variables que reconocen y un pie que avisa.','Las cinco clases comparten puntería y difieren en lugar y función.','La afinidad se mide con Kd, y la avidez suma varias puntas.','La IgG dura semanas porque un receptor la recicla.'],
fuentes:[BIO('42.3','Antibodies','42-3-antibodies'),ANA('21.4','The Adaptive Immune Response: B-lymphocytes and Antibodies','21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies'),wiki('Anticuerpo','Anticuerpo')]
})

ampliar('B07.05',{
minutos:50,
pregunta:'¿Cómo fabricas miles de millones de anticuerpos distintos con solo veinte mil genes?',
clave:r`Cortando y pegando ADN. Los genes de los receptores no vienen enteros: vienen en piezas. Cada linfocito, al madurar, elige unas pocas al azar, las une y añade letras inventadas en las juntas. El resultado es suyo y de sus descendientes. Lo demostró Susumu Tonegawa en 1976. Es casi el único caso en que nuestras células cambian su propio ADN a propósito.`,
objetivos:['Explicar la recombinación V(D)J.','Calcular la diversidad por combinación y por las juntas.','Entender por qué cada célula tiene un solo receptor.','Explicar la hipermutación y sus riesgos.'],
requiere:['B07.04','B02.04'],
abre:['B07.07','B07.08'],
matematicas:[
{t:'Contar menús',p:[
r`Con 3 primeros, 4 segundos y 2 postres hay $3\cdot4\cdot2=24$ menús. Con las piezas de los genes se cuenta igual.`]},
{nivel:'intermedio',t:'Palabras de letras al azar',p:[
r`Con 4 letras se forman $4^n$ palabras de longitud $n$. Con 6 letras añadidas al azar, $4^6=4096$.`]}],
niveles:{
base:[
{t:'Un cajón de piezas',p:[
'La cadena pesada se monta con una pieza **V**, una **D** y una **J**. La ligera, con una V y una J. En el cajón hay varias de cada clase.',
{tabla:{cab:['Cadena','V','D','J','Combinaciones'],filas:[['Pesada','40','23','6','5520'],['Ligera kappa','40','no tiene','5','200'],['Ligera lambda','30','no tiene','4','120']],pie:'Número aproximado de piezas que funcionan. Cambia algo de una persona a otra.'}},
r`Cualquier pesada puede ir con cualquier ligera: $5520\cdot320=1,8$ millones.`,
{figura:esquema({alto:190,titulo:'Recombinación de la cadena pesada',piezas:[...[0,1,2,3].map(i=>['trazo',`M${40+i*42} 40h34v26h-34z`,{relleno:'var(--c1)'}]),...[0,1,2].map(i=>['trazo',`M${235+i*36} 40h28v26h-28z`,{relleno:'var(--c2)'}]),...[0,1,2].map(i=>['trazo',`M${370+i*36} 40h28v26h-28z`,{relleno:'var(--c3)'}]),['texto',120,28,'V'],['texto',285,28,'D'],['texto',420,28,'J'],['texto',500,28,'constante'],['trazo','M482 40h50v26h-50z',{relleno:'var(--c4)'}],['flecha',280,78,280,118,''],['trazo','M180 125h60v28h-60z',{relleno:'var(--c1)'}],['trazo','M240 125h30v28h-30z',{relleno:'var(--c2)'}],['trazo','M270 125h30v28h-30z',{relleno:'var(--c3)'}],['trazo','M330 125h60v28h-60z',{relleno:'var(--c4)'}],['texto',285,178,'un gen nuevo, propio de esa célula']]}),pie:'El ADN de en medio se elimina.'}]},
{t:'El toque final',p:[
'Al pegar las piezas, unas enzimas quitan y ponen letras al azar en la junta. Justo esa junta forma la punta del receptor que más toca al antígeno. La variedad posible pasa de millones a cifras mucho mayores que el número de tus linfocitos.',
'La mayoría de los receptores que salen no servirá nunca. Es el precio de estar preparado para algo que aún no existe.',
'Tu hermano gemelo tiene tus mismos genes de partida y un repertorio distinto.']}],
intermedio:[
{t:'Tijeras y pegamento',p:[
{pasos:[
['Reconocer','Junto a cada pieza hay una señal corta. Las proteínas **RAG1** y **RAG2** juntan dos señales de tipo distinto.'],
['Cortar','Cortan el ADN justo al lado.'],
['Retocar','Se abren las puntas, se pierden letras y la enzima **TdT** añade otras sin molde.'],
['Pegar','La maquinaria normal de reparar roturas cose los extremos.']]},
r`Si el número de letras quitadas y puestas no es múltiplo de tres, el gen queda fuera de marco. Ocurre en dos de cada tres intentos. La célula tiene dos cromosomas: si falla el primero prueba con el segundo. Al menos uno sale bien con probabilidad $1-\left(\frac23\right)^2=\frac59$.`]},
{t:'Una célula, un receptor',p:[
'Cuando una cadena pesada funciona, la célula para y no toca la otra copia. Es la **exclusión alélica**. Si cada célula tuviera dos receptores, un clon contra un virus podría llevar otro contra ti.',
'Niños con mutaciones en RAG no forman linfocitos B ni T. Tienen una **inmunodeficiencia combinada grave** y necesitan un trasplante de médula o terapia génica en los primeros meses.']}],
carrera:[
{t:'Afinar después del encuentro',p:[
r`Los linfocitos T se quedan con lo que les tocó. Los B tienen una segunda ronda. Al responder, la enzima **AID** cambia citosinas por uracilos en los genes del receptor. La reparación chapucera deja una mutación por cada mil letras y división, un millón de veces más que en el resto del genoma. Es la **hipermutación somática**. La selección que sigue se explica en [[B07.08]].`,
r`AID también hace el cambio de clase: corta en dos sitios y elimina lo que hay entre ellos, de modo que el gen variable queda junto a otra parte constante.`]},
{t:'Diversidad posible y real',p:[
r`La diversidad teórica se estima entre $10^{13}$ y $10^{18}$ para anticuerpos y otro tanto para los receptores de los T. Una persona tiene del orden de $10^8$ a $10^{10}$ clones distintos. Solo muestrea una parte ínfima.`,
r`Las piezas no se eligen por igual, y ciertas uniones con pocas letras añadidas salen a menudo. Por eso personas sin relación comparten algunos receptores, los **públicos**. Las frecuencias se calculan con modelos entrenados con millones de secuencias, y sirven para detectar los clones que han crecido más de lo esperado, señal de que han respondido a algo.`]},
{t:'Jugar con tijeras',p:[
r`Cortar el ADN a propósito es peligroso. A veces las piezas se pegan donde no deben. En el **linfoma de Burkitt**, el gen *MYC* acaba junto a los potenciadores de la cadena pesada y la célula se divide sin freno. En el linfoma folicular le ocurre a *BCL2*, que impide la apoptosis. Muchos linfomas humanos vienen de linfocitos B, y su origen está en errores de RAG o de AID.`,
r`RAG desciende de un **transposón**. Un trozo de ADN saltarín se coló en un gen de receptor en un antepasado de los vertebrados con mandíbula, hace unos 500 millones de años, y lo partió. La necesidad de recomponerlo dio origen a la variedad. Las lampreas, sin mandíbula, inventaron otra solución, con receptores hechos de repeticiones ricas en leucina.`]}]},
formulas:[
{n:'Diversidad por combinación',f:r`N=(V_HD_HJ_H)\,(V_\kappa J_\kappa+V_\lambda J_\lambda)`,d:'Cada célula usa una sola cadena ligera, kappa o lambda.'},
{n:'Letras añadidas en la junta',f:r`4^n`,d:r`$n$ letras puestas al azar por TdT.`},
{n:'Al menos un gen en marco',f:r`P=1-\left(\tfrac23\right)^k`,d:r`$k$ intentos posibles.`},
{n:'Mutaciones por división',f:r`m=\mu L`,d:r`Con hipermutación, $\mu\approx10^{-3}$ por letra, y $L\approx700$ letras entre las dos cadenas.`}],
ejemplo:{t:'La cuenta completa',p:[
'Calcula cuántos anticuerpos distintos pueden salir con las piezas de la tabla. Después añade 4 letras al azar en cada una de las dos juntas de la cadena pesada.',
{pasos:[
['Pesada',r`$40\cdot23\cdot6=5520$.`],
['Ligera',r`$40\cdot5+30\cdot4=320$.`],
['Combinación',r`$5520\cdot320=1,77\cdot10^6$.`],
['Juntas',r`$4^4\cdot4^4=65\,536$.`],
['Total',r`$1,77\cdot10^6\cdot65\,536=1,16\cdot10^{11}$.`]]}],
fin:['Un tercio estará en marco, y distintas letras pueden dar el mismo aminoácido. En la otra dirección, el número de letras añadidas varía y también se recortan. El total real es mayor.'],
comprueba:[['40*23*6*(40*5+30*4)/1e6',1.766,''],['40*23*6*320*4^8/1e11',1.158,'']]},
ejercicios:[
{nivel:'base',p:'Un receptor se monta con una de 50 piezas V, una de 2 D y una de 13 J. ¿Cuántas combinaciones hay?',calc:'50*2*13',r:1300,u:'',pista:'Multiplica.',sol:r`$50\cdot2\cdot13=1300$. Es, más o menos, la cadena beta del receptor de los linfocitos T.`},
{nivel:'base',p:'Esa cadena se une a cualquiera de 3000 cadenas alfa. ¿Cuántos millones de parejas hay?',calc:'1300*3000/1e6',r:3.9,u:'',pista:'Multiplica.',sol:r`$1300\cdot3000=3\,900\,000$: $3,9$ millones.`},
{nivel:'intermedio',p:'Un gen queda en marco una vez de cada tres. Con dos cromosomas para probar, ¿qué porcentaje de células logra al menos uno?',calc:'1-(2/3)^2',r:55.6,u:'%',pista:'Calcula primero la probabilidad de fallar dos veces.',sol:r`$1-\frac49=\frac59=55,6\ud{\%}$.`},
{nivel:'intermedio',p:'¿Por cuánto multiplican la variedad 6 letras añadidas al azar?',calc:'4^6',r:4096,u:'',pista:r`$4^n$.`,sol:r`$4^6=4096$.`},
{nivel:'carrera',p:'Con hipermutación de una por mil letras y división, y 700 letras, ¿cuántas mutaciones acumula de media un linfocito B en 10 divisiones?',calc:'1e-3*700*10',r:7,u:'',pista:r`$\mu L$ por división.`,sol:r`$0,7$ por división y $7$ en diez. Los anticuerpos de memoria humanos suelen llevar entre 10 y 25.`},
{nivel:'carrera',p:'Una persona tiene 10⁹ clones y hay 10¹³ receptores posibles. ¿Qué porcentaje de los posibles tiene?',calc:'1e9/1e13',r:.01,u:'%',pista:'Divide y pasa a porcentaje.',sol:r`$10^{-4}=0,01\ud{\%}$. Basta, porque cada receptor puede reconocer muchos antígenos parecidos.`}],
errores:[
['Pensar que hay un gen para cada anticuerpo','Harían falta más genes de los que caben en el genoma. Se montan con piezas.'],
['Creer que estos cambios se heredan','Ocurren en linfocitos. Tus hijos reciben el cajón de piezas completo.'],
['Confundir recombinación V(D)J con la de la meiosis','Una ocurre en linfocitos y elige piezas. La otra, en las células que dan gametos e intercambia entre homólogos.']],
test:[
['base','¿De dónde sale la variedad de anticuerpos?',['De combinar piezas de genes','De tener millones de genes enteros en el genoma','De lo que se come'],0,'Más lo que se añade en las juntas.'],
['base','¿Qué piezas lleva la cadena ligera?',['V, D y J','Solo D','V y J'],2,'No tiene D.'],
['base','¿Tienen el mismo repertorio dos gemelos idénticos?',['Sí, exactamente','No, cada uno combina al azar','Solo si viven juntos'],1,'Parten de las mismas piezas.'],
['intermedio','¿Qué hacen RAG1 y RAG2?',['Añaden letras al azar','Cortan el ADN junto a las piezas','Copian el gen a ARN'],1,'TdT es la que añade letras.'],
['intermedio','¿Por qué falla el marco dos de cada tres veces?',['Porque el código se lee de tres en tres','Porque hay tres tipos de piezas','Porque faltan enzimas'],0,'El número de letras debe ser múltiplo de tres.'],
['intermedio','¿Qué evita la exclusión alélica?',['Que la célula se divida','Que el anticuerpo salga de la célula hacia la sangre','Que una célula tenga dos receptores distintos'],2,'Mantiene una sola puntería.'],
['carrera','¿Qué enzima causa la hipermutación?',['TdT','RAG1','AID'],2,'Convierte citosina en uracilo.'],
['carrera','¿Qué ocurre en el linfoma de Burkitt?',['MYC queda bajo el control de los genes de anticuerpos','Se pierden todas las piezas V','La célula deja de fabricar proteínas'],0,'Es una translocación.'],
['carrera','¿De qué parece venir RAG?',['De un gen de bacterias del intestino','De un transposón','De un virus de la gripe'],1,'Se coló en un gen de receptor hace 500 millones de años.']],
resumen:['Los receptores se montan combinando piezas V, D y J al azar.','Las letras añadidas en las juntas aportan la mayor parte de la variedad.','Cada linfocito acaba con un solo receptor.','AID afina después los anticuerpos, y los errores de estas tijeras causan linfomas.'],
fuentes:[BIO('42.3','Antibodies','42-3-antibodies'),MIC('18.4','B Lymphocytes and Humoral Immunity','18-4-b-lymphocytes-and-humoral-immunity'),wiki('Recombinación V(D)J','Recombinaci%C3%B3n_V(D)J')]
})

ampliar('B07.06',{
minutos:50,
pregunta:'¿Cómo se entera el sistema inmunitario de lo que pasa dentro de tus células?',
clave:r`Porque ellas lo enseñan. Casi todas tus células cortan una muestra de sus proteínas y exponen los trocitos en unas bandejas de su superficie: el **complejo mayor de histocompatibilidad**, MHC, que en humanos se llama **HLA**. Los linfocitos T pasan y miran. Si el trocito es propio, siguen. Si es de un virus, actúan. Las bandejas cambian mucho de una persona a otra, y de ahí el rechazo de los trasplantes.`,
objetivos:['Distinguir las moléculas de clase I y de clase II.','Seguir el camino de un péptido hasta la superficie.','Calcular cuántos péptidos de una proteína se presentan.','Explicar por qué el HLA es tan variable y cómo se hereda.'],
requiere:['B07.03','B04.01'],
abre:['B07.07','B07.10'],
matematicas:[
{t:'Trocitos de una proteína',p:[
r`En una cadena de 10 piezas hay 2 trozos seguidos de 9: el que empieza en la primera y el que empieza en la segunda. En general, una cadena de $L$ piezas tiene $L-8$ trozos de 9.`]},
{nivel:'intermedio',t:'Al menos uno',p:[
r`Si cada hermano tiene $\frac14$ de ser compatible, ninguno de tres lo es con probabilidad $\left(\frac34\right)^3=0,42$. Alguno lo es con el $58\ud{\%}$.`]}],
niveles:{
base:[
{t:'Dos bandejas',p:[
{tabla:{cab:['','Clase I','Clase II'],filas:[['¿Quién la lleva?','Casi todas las células con núcleo','Dendríticas, macrófagos y linfocitos B'],['¿Qué enseña?','Trozos de lo que se fabrica dentro','Trozos de lo que se ha comido'],['¿A quién?','A los linfocitos T CD8, que matan','A los T CD4, que ayudan'],['Tamaño del trozo','8 a 10 aminoácidos','13 a 25']]}},
'Tiene lógica. Si una célula fabrica proteínas de un virus, hay que eliminarla. Si un macrófago se ha comido una bacteria, conviene pedir ayuda, no matarlo.',
'Los glóbulos rojos no tienen núcleo ni clase I. Por eso en una transfusión cuentan los grupos sanguíneos, y no el HLA.']},
{t:'Tu carné',p:[
'Tienes tres genes principales de clase I, llamados A, B y C, y tres grupos de clase II: DR, DQ y DP. De cada uno recibes una copia del padre y otra de la madre, y se usan las dos.',
'En la población hay miles de versiones. Dos personas sin parentesco casi nunca coinciden en todo. Dos hermanos coinciden en una de cada cuatro ocasiones, porque los genes están juntos en el cromosoma 6 y se heredan en bloque.']}],
intermedio:[
{t:'Dos caminos dentro de la célula',p:[
{pasos:[
['Clase I: trocear','El proteasoma corta proteínas del citosol, propias o del virus.'],
['Clase I: cargar','El transportador TAP mete los trozos en el retículo, donde encajan en la bandeja.'],
['Clase I: exponer','La pareja viaja a la superficie. Sin trozo, la bandeja es inestable y se deshace.'],
['Clase II: tapar','La bandeja sale del retículo con el hueco cubierto por una pieza, la cadena invariante.'],
['Clase II: cambiar','En una vesícula ácida, la tapa se digiere y entra un trozo de lo que se comió.']]},
{figura:esquema({alto:230,titulo:'Rutas de presentación de clase I y de clase II',piezas:[['trazo','M30 30h220v170h-220z'],['trazo','M300 30h220v170h-220z'],['texto',140,22,'clase I'],['texto',410,22,'clase II'],['circulo',70,165,12,{relleno:'var(--c2)'}],['texto',120,188,'proteína de dentro'],['flecha',85,155,125,125,''],['trazo','M125 105h40v26h-40z',{relleno:'var(--c3)'}],['texto',190,150,'proteasoma'],['flecha',148,100,148,65,''],['trazo','M133 40h30v20h-30z',{relleno:'var(--c1)'}],['texto',205,55,'al CD8'],['circulo',340,165,12,{relleno:'var(--c4)'}],['texto',395,188,'proteína de fuera'],['flecha',355,155,390,125,''],['circulo',410,112,18],['texto',470,117,'vesícula'],['flecha',410,90,410,65,''],['trazo','M395 40h30v20h-30z',{relleno:'var(--c1)'}],['texto',470,55,'al CD4']]}),pie:'La célula no sabe si lo que enseña es propio o ajeno. Lo juzga el linfocito.'}]},
{t:'Una excepción útil',p:[
'Las células dendríticas pueden pasar algo que han comido a la bandeja de clase I. Se llama **presentación cruzada**. Gracias a ella arrancan respuestas CD8 contra virus que no infectan a la dendrítica, y contra tumores.',
'El reconocimiento es **doble**: el linfocito T ve el trozo y también la bandeja. Peter Doherty y Rolf Zinkernagel lo demostraron en 1974, al ver que los linfocitos de un ratón solo mataban células infectadas de ratones con su mismo MHC. Recibieron el Nobel en 1996.']}],
carrera:[
{t:'Qué trozos caben',p:[
r`Hay $20^9=5,1\cdot10^{11}$ péptidos de nueve aminoácidos. Cada versión del HLA acepta los que llevan ciertas piezas en dos o tres posiciones, los **anclajes**. HLA-A*02:01, por ejemplo, prefiere leucina en la segunda y valina o leucina en la última. Cumple un $1\ud{\%}$ aproximado.`,
r`Una célula tiene del orden de $10^5$ moléculas de clase I, y a un linfocito T entrenado le bastan entre una y diez con su péptido. Es una sensibilidad enorme.`,
r`Los programas que predicen qué péptidos encajan se entrenan con datos de afinidad y de espectrometría de masas. Se usan para diseñar vacunas y para buscar mutaciones visibles en tumores.`]},
{t:'Por qué hay tantas versiones',p:[
r`El HLA es la región más variable del genoma humano: más de $30\,000$ versiones registradas entre todos los genes. Lo normal es que la deriva elimine variantes ([[B05.03]]). Aquí se mantienen, y algunas son más antiguas que nuestra especie y las compartimos con los chimpancés. Es la marca de una **selección equilibradora**.`,
{lista:['**Ventaja del heterocigoto.** Con dos versiones distintas se enseñan más péptidos.','**Ventaja de lo raro.** Los virus se adaptan a esquivar las versiones comunes.']},
r`En la infección por VIH, quienes tienen los tres genes de clase I heterocigotos tardan más en enfermar, y la versión HLA-B*57 se asocia a un control mejor.`]},
{t:'Esconderse y ser descubierto',p:[
r`Muchos virus retiran la clase I de la superficie. Los herpes bloquean TAP o devuelven la bandeja al citosol para que se destruya. Así esquivan a los CD8 y tropiezan con las células NK, que atacan a quien no enseña nada ([[B07.01]]). Los tumores hacen lo mismo, y es una causa de que la inmunoterapia deje de funcionar.`,
r`El HLA influye también en enfermedades y en fármacos. HLA-B27 está en cerca del 90 % de las personas con espondilitis anquilosante, aunque la gran mayoría de quienes lo tienen no enferma. El abacavir, contra el VIH, provoca una reacción grave casi solo en personas con HLA-B*57:01: se mira antes de recetarlo.`]}]},
formulas:[
{n:'Trozos de nueve aminoácidos',f:r`n=L-8`,d:r`$L$ es la longitud de la proteína.`},
{n:'Péptidos presentados',f:r`E=(L-8)\,a\,f_u\,f_p`,d:r`$a$, versiones de clase I distintas; $f_u$, parte que encaja; $f_p$, parte que sobrevive al camino.`},
{n:'Algún hermano compatible',f:r`P=1-\left(\tfrac34\right)^k`,d:r`$k$ hermanos de los mismos padres.`}],
ejemplo:{t:'La ventaja de tener bandejas distintas',p:[
r`Una proteína viral tiene 500 aminoácidos. Cada versión del HLA acepta el $1\ud{\%}$ de los péptidos. El $20\ud{\%}$ llega a la superficie, y la mitad de ellos encuentra un linfocito capaz. Compara a una persona con 6 versiones distintas y a otra con 3, por tenerlas repetidas.`,
{pasos:[
['Péptidos',r`$500-8=492$.`],
['Dianas por versión',r`$492\cdot0,01\cdot0,20\cdot0,5=0,49$.`],
['Con seis',r`$2,95$ dianas de media. No tener ninguna: $e^{-2,95}=5,2\ud{\%}$.`],
['Con tres',r`$1,48$ dianas. No tener ninguna: $e^{-1,48}=22,9\ud{\%}$.`]]}],
fin:['El riesgo de no ver esa proteína se multiplica por más de cuatro. Un virus tiene varias proteínas, y la diferencia real es menor, aunque suficiente para que la selección la note.'],
comprueba:[['492*0.01*0.2*0.5*6',2.952,''],['exp(-492*0.01*0.2*0.5*6)',5.2,'%'],['exp(-492*0.01*0.2*0.5*3)',22.9,'%']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos péptidos seguidos de 9 aminoácidos hay en una proteína de 300?',calc:'300-8',r:292,u:'',pista:r`$L-8$.`,sol:r`$300-8=292$.`},
{nivel:'base',p:'Una persona necesita un trasplante de médula y tiene 2 hermanos. ¿Qué probabilidad hay de que alguno sea HLA idéntico, en porcentaje?',calc:'1-0.75^2',r:43.75,u:'%',pista:'Calcula primero que no lo sea ninguno.',sol:r`$1-0,75^2=43,75\ud{\%}$.`},
{nivel:'intermedio',p:'Una versión del HLA acepta el 1 % de los péptidos. Con 6 versiones, ¿cuántas parejas de péptido y versión salen de esos 292?',calc:'292*0.01*6',r:17.5,u:'',pista:'Multiplica.',sol:r`$292\cdot0,01\cdot6=17,5$. Pocas llegarán a provocar una respuesta.`},
{nivel:'intermedio',p:'Hay 100 000 moléculas de clase I en una célula y basta con 10 que lleven un péptido viral. ¿Qué porcentaje es?',calc:'10/100000',r:.01,u:'%',pista:'Divide.',sol:r`$\frac{10}{100\,000}=0,01\ud{\%}$.`},
{nivel:'carrera',p:'La probabilidad de que un donante sin parentesco sea compatible es 1 entre 20 000. ¿Cuántos miles de donantes hacen falta para tener un 95 % de encontrar uno?',calc:'-ln(0.05)*20000/1000',r:59.9,u:'',pista:r`$1-e^{-np}=0,95$.`,sol:r`$n=\frac{3,0}{1/20\,000}=59\,900$: $59,9$ mil. Con versiones raras pueden no bastar millones, y por eso importa que los registros incluyan todos los orígenes.`},
{nivel:'carrera',p:'¿Cuántos miles de millones de péptidos distintos de 9 aminoácidos existen?',calc:'20^9/1e9',r:512,u:'',pista:'Hay 20 opciones en cada posición.',sol:r`$20^9=5,12\cdot10^{11}$: $512$ mil millones.`}],
errores:[
['Pensar que solo se enseñan proteínas extrañas','Se enseña de todo. Casi siempre es propio.'],
['Creer que un HLA asociado a una enfermedad es un diagnóstico','Aumenta el riesgo. La mayoría de quienes tienen HLA-B27 está sana.'],
['Confundir grupo sanguíneo y HLA','Son moléculas distintas. Uno manda en las transfusiones y el otro, en médula y órganos, donde cuentan ambos.']],
test:[
['base','¿Qué células tienen MHC de clase I?',['Casi todas las que tienen núcleo','Solo los macrófagos','Solo los glóbulos rojos'],0,'Todas pueden infectarse.'],
['base','¿A quién muestra la clase II sus péptidos?',['A los CD8','A las neuronas','A los CD4'],2,'Los CD4 ayudan.'],
['base','¿Qué probabilidad tienen dos hermanos de coincidir en el HLA?',['Una de cada dos','Una de cada cuatro','Una de cada mil'],1,'Se hereda en bloque.'],
['intermedio','¿Qué corta las proteínas en la ruta de clase I?',['El ribosoma','El proteasoma','El lisosoma'],1,'Actúa en el citosol.'],
['intermedio','¿Qué tapa el hueco de la clase II al principio?',['Un anticuerpo','Un azúcar','La cadena invariante'],2,'Evita que se cargue antes de tiempo.'],
['intermedio','¿Qué ve un linfocito T?',['El péptido junto con el MHC','El virus entero','Solo el MHC vacío'],0,'El reconocimiento es doble.'],
['carrera','¿Por qué se conservan tantas versiones del HLA?',['Porque no afectan a nada','Porque ser heterocigoto o raro da ventaja','Porque ese cromosoma muta mil veces más que los otros'],1,'Es selección equilibradora.'],
['carrera','Un virus retira la clase I. ¿A qué se expone?',['A las células NK','A los glóbulos rojos','A la insulina'],0,'Atacan a quien no enseña nada.'],
['carrera','¿Por qué se mira HLA-B*57:01 antes de dar abacavir?',['Porque el fármaco no se absorbe con él','Porque indica una infección mucho más avanzada','Porque predice una reacción grave al fármaco'],2,'Casi solo ocurre con esa versión.']],
resumen:['La clase I enseña lo de dentro a los CD8, y la clase II, lo comido a los CD4.','El linfocito T reconoce a la vez el péptido y la bandeja.','El HLA se hereda en bloque y es la región más variable del genoma.','Esa variedad protege a la población y complica los trasplantes.'],
fuentes:[MIC('18.2','Major Histocompatibility Complexes and Antigen-Presenting Cells','18-2-major-histocompatibility-complexes-and-antigen-presenting-cells'),BIO('42.2','Adaptive Immune Response','42-2-adaptive-immune-response'),wiki('Complejo mayor de histocompatibilidad','Complejo_mayor_de_histocompatibilidad')]
})

ampliar('B07.07',{
minutos:55,
pregunta:'¿Quién decide si se ataca y quién ejecuta la orden?',
clave:r`Los linfocitos **T**. Los **CD4** dirigen: con sus señales activan macrófagos, linfocitos B y otros T. Los **CD8** ejecutan: matan una a una las células infectadas. Otros, los **reguladores**, frenan. Antes de salir a trabajar, todos pasan en el timo un examen que suspende a más del 95 %, porque un T que ataca lo propio es peor que no tenerlo.`,
objetivos:['Explicar la selección en el timo.','Describir las señales que activan a un linfocito T.','Comparar los tipos de CD4 y el trabajo de los CD8.','Calcular el balance entre infección y células que matan.'],
requiere:['B07.06','B07.05'],
abre:['B07.08','B07.10','B07.11'],
matematicas:[
{t:'Multiplicar porcentajes',p:[
r`Si pasa el $10\ud{\%}$ de una prueba y el $30\ud{\%}$ de la siguiente, pasa el $0,1\cdot0,3=3\ud{\%}$ en total.`]},
{nivel:'intermedio',t:'Potencias y varios pasos seguidos',p:[
r`Si hacen falta 4 pasos y cada uno se logra con probabilidad $p$, el conjunto se logra con $p^4$. Con $p=0,75$ es $0,32$. Con $p=0,23$ es $0,003$. Encadenar pasos agranda las diferencias.`]}],
niveles:{
base:[
{t:'Dos oficios',p:[
{tabla:{cab:['','CD4, colaboradores','CD8, citotóxicos'],filas:[['Miran','MHC de clase II','MHC de clase I'],['Hacen','Sueltan señales que activan a otras células','Matan células infectadas o tumorales'],['Si faltan','Falla casi todo: es lo que ocurre en el sida','Virus y tumores campan mejor']]}},
'Un CD8 se pega a la célula enferma y le inyecta dos proteínas. La **perforina** abre paso. Las **granzimas** entran y ordenan a la célula que se suicide de forma ordenada, por apoptosis. Después se despega y busca otra.']},
{t:'La escuela del timo',p:[
{pasos:[
['¿Tienes receptor?','Los que no lograron montarlo mueren.'],
['¿Reconoces nuestras bandejas?','Los que no se pegan nada al MHC mueren. Es la **selección positiva**.'],
['¿Atacas lo propio?','Los que se pegan demasiado mueren o se hacen reguladores. Es la **selección negativa**.']]},
'De unos 50 millones de aspirantes al día, sale alrededor de un millón. Con los años el timo se llena de grasa y produce menos.']}],
intermedio:[
{t:'Tres señales para arrancar',p:[
{lista:['**Uno: encaje.** El receptor reconoce el péptido en su MHC.','**Dos: permiso.** La molécula B7 de la dendrítica toca a CD28. Solo aparece si ha habido señales de alarma.','**Tres: instrucciones.** Las citocinas dicen en qué especializarse.']},
'Con la señal uno y sin la dos, el linfocito queda paralizado. Es un seguro: lo propio se enseña a diario, pero sin alarma.',
{tabla:{cab:['Tipo de CD4','Señal que lo dirige','Contra qué'],filas:[['Th1','Interleucina 12','Bacterias que viven dentro de macrófagos'],['Th2','Interleucina 4','Gusanos parásitos. También participa en la alergia'],['Th17','Interleucinas 6 y 23, TGF-β','Bacterias y hongos en mucosas'],['Tfh','Interleucinas 6 y 21','Ayuda a los linfocitos B'],['Regulador','TGF-β, interleucina 2','Frena a los demás']]}}]},
{t:'Los que frenan',p:[
r`Los T **reguladores** llevan el factor FOXP3. Los niños que nacen sin él sufren un ataque generalizado contra su piel, su intestino y su páncreas. Mary Brunkow, Fred Ramsdell y Shimon Sakaguchi recibieron el Nobel de 2025 por este descubrimiento.`,
'Hay otros frenos. Tras activarse, el linfocito expone **CTLA-4** y **PD-1**, que apagan la respuesta. Los tumores los aprovechan, y bloquearlos es la base de una inmunoterapia ([[B07.11]]).']}],
carrera:[
{t:'Distinguir por el tiempo de contacto',p:[
r`Un receptor de T se une a su blanco con poca fuerza, con $K_d$ de 1 a 100 micromoles por litro. Un péptido propio puede unirse solo diez veces peor, y sin embargo la respuesta cambia cien o mil veces. La explicación más aceptada es la **corrección cinética**. Tras el contacto hacen falta $N$ pasos químicos, y si el blanco se suelta antes, se vuelve a cero:`,
{f:r`P=\left(\frac{k_p}{k_p+k_{off}}\right)^N`},
{figura:grafica({x:[0,20],y:[0,1],ejeX:'tiempo medio de contacto (s)',ejeY:'probabilidad de señal',titulo:'Corrección cinética: señal según el tiempo de contacto',series:[{f:x=>x>0?.3*x/(.3*x+1):0,nombre:'1 paso'},{f:x=>x>0?Math.pow(.3*x/(.3*x+1),4):0,nombre:'4 pasos'},{f:x=>x>0?Math.pow(.3*x/(.3*x+1),8):0,nombre:'8 pasos'}]}),pie:'Más pasos separan mejor los contactos cortos de los largos, a cambio de perder algo de señal.'},
r`La idea la propuso John Hopfield en 1974 para explicar la fidelidad de la síntesis de proteínas. Timothy McKeithan la llevó al receptor de T en 1995.`]},
{t:'Balance entre infección y muerte',p:[
r`Si las células infectadas crecen con ritmo $r$ y los CD8, en cantidad $E$, las eliminan con eficacia $\kappa$, $\frac{\dd I}{\dd t}=(r-\kappa E)I$. La infección cede cuando $E>\frac r\kappa$. Mediciones con microscopio en ratones dan de 2 a 16 células muertas por linfocito y día, y a menudo cooperan varios.`,
r`Tras la victoria muere del 90 al 95 % de los efectores. Quedan células de memoria que no necesitan el antígeno: las sostienen las interleucinas 7 y 15. En personas vacunadas de la viruela, su número cae a la mitad cada 8 a 15 años.`]},
{t:'Cuando el enemigo no se va',p:[
r`En infecciones crónicas y tumores, los CD8 se **agotan**: exponen PD-1 y otros frenos, y dejan de funcionar por etapas, con cambios en su cromatina. Es probable que sirva para limitar los daños.`,
r`El VIH infecta sobre todo a los CD4. Sin tratamiento bajan durante años desde unos 800 por microlitro. Por debajo de 200 aparecen infecciones que un cuerpo sano controla, y se habla de **sida**. Con antirretrovirales, el virus deja de multiplicarse, los CD4 se recuperan y la esperanza de vida se acerca a la normal. Quien mantiene carga indetectable no transmite el virus por vía sexual.`]}]},
formulas:[
{n:'Corrección cinética',f:r`P=\left(\frac{k_p}{k_p+k_{off}}\right)^N`,d:r`$k_p$ es el ritmo de cada paso y $\frac1{k_{off}}$, la duración media del contacto.`},
{n:'Infección contra linfocitos',f:r`\frac{\dd I}{\dd t}=(r-\kappa E)I`,d:'I, células infectadas. E, linfocitos que matan.'},
{n:'Umbral de control',f:r`E^*=\frac r\kappa`,d:'Densidad de linfocitos a partir de la cual la infección baja.'}],
ejemplo:{t:'Diez veces más contacto, cien veces más señal',p:[
r`El péptido de un virus permanece unido $10\ud{s}$ de media. Uno propio, $1\ud{s}$. Cada paso ocurre con $k_p=0,3\ud{s^{-1}}$ y hacen falta 4. ¿Cuánto más señala el del virus?`,
{pasos:[
['Virus',r`$k_{off}=0,1$. Cada paso se logra con $\frac{0,3}{0,4}=0,75$. Los cuatro, $0,75^4=0,316$.`],
['Propio',r`$k_{off}=1$. Cada paso, $\frac{0,3}{1,3}=0,231$. Los cuatro, $0,00284$.`],
['Cociente',r`$\frac{0,316}{0,00284}=112$.`],
['Con un solo paso',r`$\frac{0,75}{0,231}=3,25$. La discriminación nace de encadenar pasos.`]]}],
fin:['El precio es perder dos tercios de los contactos buenos. Compensa, porque los péptidos propios son miles de veces más abundantes.'],
comprueba:[['0.75^4',.316,''],['(0.3/0.4)^4/(0.3/1.3)^4',111.6,''],['0.75/(0.3/1.3)',3.25,'']]},
ejercicios:[
{nivel:'base',p:'Al timo llegan 50 millones de aspirantes al día y sale el 2 %. ¿Cuántos millones salen?',calc:'50*0.02',r:1,u:'',pista:'Es un porcentaje.',sol:r`$50\cdot0,02=1$ millón al día.`},
{nivel:'base',p:'Sin tratamiento, una persona con VIH pierde 60 CD4 por microlitro cada año. Si tenía 800, ¿en cuántos años llega a 200?',calc:'(800-200)/60',r:10,u:'',pista:'Es una bajada en línea recta.',sol:r`$\frac{600}{60}=10$ años, una duración típica antes de que hubiera tratamiento.`},
{nivel:'intermedio',p:'En el pico hay 20 millones de CD8 contra un virus y muere el 95 %. ¿Cuántos millones quedan de memoria?',calc:'20*0.05',r:1,u:'',pista:'Queda el 5 %.',sol:r`$20\cdot0,05=1$ millón. Antes de la infección eran unos cientos o miles.`},
{nivel:'intermedio',p:'Un linfocito CD8 mata 10 células al día. ¿Cuántos millones de linfocitos hacen falta para eliminar 100 millones de células infectadas en 2 días, si no aparecen más?',calc:'100/(10*2)',r:5,u:'',pista:'Cada linfocito mata 20 en dos días.',sol:r`$\frac{100}{20}=5$ millones.`},
{nivel:'carrera',p:'Las células infectadas crecen con r = 1,5 al día y cada unidad de densidad de CD8 las elimina con κ = 0,5 al día. ¿Qué densidad se necesita para que bajen a la mitad cada día?',calc:'(1.5+ln(2))/0.5',r:4.39,u:'',pista:r`Hace falta $\kappa E-r=\ln2$.`,sol:r`$E=\frac{1,5+0,693}{0,5}=4,39$ unidades. Para solo frenar basta con $3$.`},
{nivel:'carrera',p:'La memoria contra la viruela se reduce a la mitad cada 12 años. ¿Qué porcentaje queda 36 años después de vacunarse?',calc:'0.5^3',r:12.5,u:'%',pista:'Son tres semividas.',sol:r`$0,5^3=12,5\ud{\%}$.`}],
errores:[
['Confundir VIH y sida','El VIH es el virus. El sida es la fase avanzada, que hoy se evita con tratamiento.'],
['Creer que los CD8 se comen a las células','Les ordenan suicidarse. Los macrófagos recogen los restos.'],
['Pensar que más activación es siempre mejor','Sin reguladores ni frenos, el cuerpo se ataca a sí mismo.']],
test:[
['base','¿Qué hacen los linfocitos CD8?',['Fabrican anticuerpos','Matan células infectadas','Transportan oxígeno'],1,'Con perforina y granzimas.'],
['base','¿Dónde se examinan los linfocitos T?',['En el timo','En el bazo','En la piel'],0,'Allí se elimina a los peligrosos.'],
['base','¿Qué células ataca sobre todo el VIH?',['Los glóbulos rojos','Las neuronas','Los linfocitos CD4'],2,'Sin ellas falla la coordinación.'],
['intermedio','¿Qué le pasa a un linfocito T que recibe la señal uno sin la dos?',['Se convierte en linfocito B','Mata de inmediato','Queda paralizado'],2,'Falta el permiso.'],
['intermedio','¿Qué elimina la selección negativa?',['Los que se pegan demasiado a lo propio','Los que no tienen núcleo','Los que reconocen virus'],0,'Evita la autoinmunidad.'],
['intermedio','¿Qué factor caracteriza a los T reguladores?',['La hemoglobina','FOXP3','La lisozima'],1,'Su falta causa una autoinmunidad grave.'],
['carrera','¿Qué consigue la corrección cinética?',['Que el receptor se una con más fuerza','Convertir pequeñas diferencias de contacto en grandes diferencias de señal','Que la célula se divida muchas más veces en menos tiempo'],1,'Encadena varios pasos.'],
['carrera','¿Qué es un CD8 agotado?',['Uno que perdió función por exposición prolongada al antígeno','Uno que acaba de salir del timo y aún no se ha encontrado con nada','Uno que ha perdido el núcleo'],0,'Expone PD-1 y otros frenos.'],
['carrera','Una persona con VIH y carga indetectable mantenida, ¿transmite el virus por vía sexual?',['Sí, siempre','Solo si tiene pocos CD4','No'],2,'Lo han mostrado grandes estudios con parejas.']],
resumen:['El timo deja pasar a los T útiles y elimina a los peligrosos.','Para activarse hacen falta encaje, permiso e instrucciones.','Los CD4 coordinan, los CD8 matan y los reguladores frenan.','El tiempo de contacto permite distinguir lo ajeno de lo propio.'],
fuentes:[MIC('18.3','T Lymphocytes and Cellular Immunity','18-3-t-lymphocytes-and-cellular-immunity'),ANA('21.3','The Adaptive Immune Response: T lymphocytes and Their Functional Types','21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types'),wiki('Linfocito T','Linfocito_T')]
})

ampliar('B07.08',{
minutos:50,
pregunta:'¿Por qué el sarampión se pasa una sola vez?',
clave:r`Porque quedan testigos. Tras la primera infección persisten **células plasmáticas**, que siguen fabricando anticuerpos durante años, y **linfocitos B de memoria**, que despiertan en horas si el virus vuelve. Además, sus anticuerpos son mejores que los del principio, porque en los ganglios hubo un concurso con mutaciones y premio para los que mejor agarraban. Es evolución en dos semanas, dentro de ti.`,
objetivos:['Seguir a un linfocito B desde el encuentro hasta la memoria.','Explicar el centro germinal y la maduración de la afinidad.','Comparar la respuesta primaria y la secundaria con números.','Entender por qué unas inmunidades duran más que otras.'],
requiere:['B07.05','B07.07'],
abre:['B07.09','B07.11'],
matematicas:[
{t:'Partir con ventaja',p:[
r`De 100 a 10 millones hay 17 duplicaciones. De $10\,000$ a 10 millones, 10. Empezar con cien veces más ahorra casi 7 duplicaciones, porque $2^7\approx100$.`]},
{nivel:'intermedio',t:'Contar duplicaciones',p:[
r`$n=\frac{\ln(N/N_0)}{\ln2}$. Con 10 horas por duplicación, $16,6$ duplicaciones son 166 horas.`]}],
niveles:{
base:[
{t:'Del encuentro al anticuerpo',p:[
{pasos:[
['Agarrar','El linfocito B reconoce el antígeno entero con su receptor, que es un anticuerpo anclado.'],
['Tragar y enseñar','Lo digiere y expone los trozos en MHC de clase II.'],
['Pedir permiso','Un linfocito T colaborador reconoce el trozo y le da el visto bueno.'],
['Multiplicarse','Unos se hacen fábricas de anticuerpos. Otros mejoran su puntería.'],
['Recordar','Quedan células de memoria.']]},
'Una **célula plasmática** es una fábrica: fabrica miles de anticuerpos por segundo y casi no hace otra cosa. Unas viven días. Otras se instalan en la médula ósea y duran años.']},
{t:'La segunda vez',p:[
{tabla:{cab:['','Primera respuesta','Segunda'],filas:[['Empieza a notarse','A los 5 a 10 días','A los 1 a 3'],['Cantidad','Menor','De 10 a 100 veces mayor'],['Clase','IgM y después IgG','IgG o IgA desde el principio'],['Afinidad','Baja','Alta']]}},
'En 1781 el sarampión llegó a las islas Feroe y se fue. Volvió 65 años después. El médico Peter Panum anotó que ninguno de los ancianos que lo pasaron la primera vez enfermó la segunda.']}],
intermedio:[
{t:'El concurso de los ganglios',p:[
'En los folículos de un ganglio activado se forma el **centro germinal**. Tiene dos zonas.',
{lista:['**Zona oscura.** Los B se dividen cada pocas horas y mutan los genes de su receptor.','**Zona clara.** Intentan agarrar antígeno, que escasea, y enseñarlo a unos pocos T. Quien consigue más, recibe ayuda y vuelve a dividirse. El resto muere en horas.']},
'Tras varias vueltas, los que quedan se unen de diez a mil veces mejor. Es la **maduración de la afinidad**. Es variación, herencia y selección, como en [[B05.02]], a la escala de unos días.',
{figura:grafica({x:[0,60],y:[0,5],ejeX:'días',ejeY:'anticuerpo (logaritmo, relativo)',titulo:'Respuesta primaria y secundaria de anticuerpos',series:[{f:t=>t<7?0:t<15?2.2*(t-7)/8:t<32?2.2-.05*(t-15):NaN,nombre:'primera vez'},{f:t=>t<30?NaN:t<32?1.42:t<38?1.42+3*(t-32)/6:4.42-.03*(t-38),nombre:'segunda vez'}],marcas:[{x:30,y:.4,texto:'nuevo contacto'}]}),pie:'Curvas esquemáticas. El eje es logarítmico: dos unidades son cien veces.'}]},
{t:'Sin ayuda de los T',p:[
'Algunos antígenos con muchas repeticiones, como los azúcares de la cápsula de ciertas bacterias, activan a los B sin ayuda. La respuesta es rápida, casi toda de IgM y con poca memoria. Los menores de dos años apenas la montan. Por eso sus vacunas unen el azúcar a una proteína: el B agarra el azúcar, digiere la proteína y un T le ayuda. Son las vacunas **conjugadas** ([[B07.09]]).']}],
carrera:[
{t:'La mejora, en energía',p:[
r`Pasar de $K_d=1\ud{μM}$ a $1\ud{nM}$ supone $RT\ln1000=17,8\ud{kJ/mol}$, lo que aportan unos pocos puentes de hidrógeno o contactos hidrófobos. Bastan unas pocas mutaciones acertadas entre las 10 o 20 que se acumulan.`,
r`Hay un techo cerca de $K_d=0,1\ud{nM}$. El B tarda unos minutos en tragar lo que agarra. Soltarse más despacio no se nota, y la selección deja de premiarlo.`,
r`El centro germinal no lo gana siempre el mejor. Con antígenos complejos conviven muchos clones, y algunos los funda uno solo por azar. La mezcla de selección y deriva se ve marcando cada célula con un color.`]},
{t:'Cuánto dura',p:[
r`Un estudio de 2007 siguió a 45 personas durante hasta 26 años. Los anticuerpos contra el sarampión apenas bajaban en ese tiempo. Los del tétanos caían a la mitad cada 11 años. La diferencia parece depender de cuántas veces se repite la forma del antígeno y de cuántas células plasmáticas logran sitio en la médula.`,
r`La memoria inmunitaria puede durar y no bastar. Los anticuerpos en sangre frenan una infección antes de que prenda. Las células de memoria necesitan unos días. Si el microbio incuba dos semanas, como el sarampión, llegan a tiempo. Si incuba dos o tres días, como la gripe o la covid, evitan que sea grave, pero no siempre que te contagies.`]},
{t:'Los primeros marcan',p:[
r`Cuando llega una versión algo cambiada de un virus, responden sobre todo las células de memoria de la anterior, y las nuevas apenas participan. Es la **impronta**, que Thomas Francis llamó pecado original antigénico en 1960. Influye en a qué edades golpea más cada gripe.`,
r`El sarampión hace algo peculiar: infecta a las células de memoria y borra parte del recuerdo de otras infecciones. En niños no vacunados se perdió entre el 11 y el 73 % del repertorio de anticuerpos. La vacuna no tiene ese efecto y, además, evita ese daño.`]}]},
formulas:[
{n:'Tiempo de respuesta',f:r`t=t_0+g\,\frac{\ln(N/N_0)}{\ln2}`,d:r`$t_0$, retraso inicial; $g$, tiempo por división; $N_0$, células que ya había.`},
{n:'Mejora de la afinidad',f:r`\Delta\Delta G=RT\ln\frac{K_{d1}}{K_{d2}}`,d:'Energía ganada al bajar la constante de disociación.'},
{n:'Caída de los anticuerpos',f:r`A=A_0\,2^{-t/t_{1/2}}`,d:'La semivida es la del conjunto, sostenido por células plasmáticas. No es la de una molécula suelta.'}],
ejemplo:{t:'Cinco días de ventaja',p:[
r`La primera vez hay 100 linfocitos B que reconocen un virus y tardan 3 días en arrancar. La segunda hay $10\,000$ y tardan 1 día. En ambos casos se dividen cada 10 horas. ¿Cuándo alcanzan los 10 millones?`,
{pasos:[
['Primera vez',r`$\frac{\ln10^5}{\ln2}=16,6$ divisiones, $166\ud{h}=6,9$ días. Con el retraso, $9,9$ días.`],
['Segunda',r`$\frac{\ln10^3}{\ln2}=9,97$ divisiones, $99,7\ud{h}=4,2$ días. Con el retraso, $5,2$.`],
['Ventaja',r`$9,9-5,2=4,8$ días.`],
['Además',r`Los anticuerpos son de más afinidad: se necesitan muchos menos.`]]}],
fin:['Una infección que se multiplica por 10 cada día habría crecido 60 000 veces en esos cinco días. La memoria gana sobre todo tiempo.'],
comprueba:[['3+10*ln(1e5)/ln(2)/24',9.92,''],['1+10*ln(1e3)/ln(2)/24',5.15,''],['3+10*ln(1e5)/ln(2)/24-(1+10*ln(1e3)/ln(2)/24)',4.77,'']]},
ejercicios:[
{nivel:'base',p:'Una célula plasmática suelta 2000 anticuerpos por segundo. ¿Cuántos millones fabrica en un día?',calc:'2000*86400/1e6',r:172.8,u:'',pista:'Un día tiene 86 400 segundos.',sol:r`$2000\cdot86\,400=1,728\cdot10^8$: $172,8$ millones.`},
{nivel:'base',p:'En la segunda respuesta hay 50 veces más anticuerpo que en la primera, que llegó a 0,2 g/L. ¿A cuánto llega, en g/L?',calc:'0.2[g/L]*50',r:10,u:'g/L',pista:'Multiplica.',sol:r`$0,2\cdot50=10\ud{g/L}$.`},
{nivel:'intermedio',p:'Los anticuerpos del tétanos se reducen a la mitad cada 11 años. Una persona tiene 1,6 unidades por mililitro y protege desde 0,1. ¿Cuántos años tarda en llegar?',calc:'11*ln(16)/ln(2)',r:44,u:'',pista:'De 1,6 a 0,1 hay cuatro mitades.',sol:r`$4\cdot11=44$ años.`},
{nivel:'intermedio',p:'En cada vuelta de un centro germinal la afinidad media se triplica. ¿Cuántas veces mejora en 5 vueltas?',calc:'3^5',r:243,u:'',pista:'Es una potencia.',sol:r`$3^5=243$ veces.`},
{nivel:'carrera',p:'¿Qué energía se gana al pasar Kd de 1 μM a 1 nM a 37 °C, en kilojulios por mol?',calc:'8.314[J/mol/K]*310.15[K]*ln(1000)',r:17.8,u:'kJ/mol',pista:r`$RT\ln\frac{K_{d1}}{K_{d2}}$.`,sol:r`$8,314\cdot310,15\cdot6,91=17\,800\ud{J/mol}=17,8\ud{kJ/mol}$.`},
{nivel:'carrera',p:'Fabricamos 2 g de IgG al día, de 150 000 g/mol. Si cada célula suelta 10 000 moléculas por segundo, ¿cuántos miles de millones de células plasmáticas hacen falta?',calc:'2/150000*6.022e23/86400/1e4/1e9',r:9.29,u:'',pista:'Pasa los gramos a moléculas.',sol:r`$\frac{2}{150\,000}\cdot6,022\cdot10^{23}=8,03\cdot10^{18}$ moléculas al día, $9,29\cdot10^{13}$ por segundo. Entre $10^4$ son $9,29\cdot10^9$ células: $9,29$ mil millones.`}],
errores:[
['Pensar que los mismos anticuerpos duran toda la vida','Cada molécula dura semanas. Lo que dura es la célula que los fabrica.'],
['Creer que no tener anticuerpos medibles es no tener protección','Pueden quedar células B y T de memoria.'],
['Buscar la enfermedad para lograr inmunidad «natural»','Se paga el precio de la enfermedad. La vacuna busca la memoria sin él.']],
test:[
['base','¿Qué células fabrican grandes cantidades de anticuerpos?',['Las células plasmáticas','Los linfocitos CD8','Los mastocitos'],0,'Proceden de linfocitos B.'],
['base','¿Cómo es la segunda respuesta?',['Más lenta y débil','Igual que la primera','Más rápida y fuerte'],2,'Parte de más células y mejores.'],
['base','¿Quién da permiso al linfocito B en la mayoría de respuestas?',['Un glóbulo rojo','Un linfocito T colaborador','Una plaqueta'],1,'Reconoce el trozo que el B enseña.'],
['intermedio','¿Qué ocurre en la zona clara del centro germinal?',['Se seleccionan los que mejor agarran el antígeno','Se fabrican glóbulos rojos','Se mutan los genes del receptor'],0,'La mutación ocurre en la oscura.'],
['intermedio','¿Por qué se une el azúcar a una proteína en ciertas vacunas?',['Para que sepa mejor','Para que un linfocito T pueda ayudar al B','Para que dure más en la nevera'],1,'Los T reconocen péptidos.'],
['intermedio','¿A qué se parece la maduración de la afinidad?',['A la deriva de los continentes','A la difusión de un gas','A la selección natural'],2,'Hay variación, herencia y selección.'],
['carrera','¿Por qué la afinidad deja de mejorar cerca de 0,1 nM?',['Porque se acaban las mutaciones','Porque soltarse más despacio ya no da ventaja','Porque el antígeno se destruye al unirse'],1,'La célula traga antes de que se suelte.'],
['carrera','¿Por qué la memoria frena mejor el sarampión que la gripe?',['Porque el virus del sarampión es más pequeño','Porque la gripe no genera anticuerpos','Porque incuba más tiempo y cambia menos'],2,'Da tiempo a que despierte la memoria.'],
['carrera','¿Qué es la impronta inmunitaria?',['Que la primera versión de un virus condiciona las respuestas posteriores','Una marca que deja la vacuna en la piel','La memoria inmunitaria que un bebé hereda de los padres'],0,'Las células de memoria antiguas se adelantan.']],
resumen:['Un linfocito B ayudado por un T da células plasmáticas y de memoria.','En el centro germinal, mutar y competir mejora la afinidad.','La segunda respuesta gana tiempo, cantidad y calidad.','La protección depende de lo que dure la memoria y de la incubación del microbio.'],
fuentes:[MIC('18.4','B Lymphocytes and Humoral Immunity','18-4-b-lymphocytes-and-humoral-immunity'),ANA('21.4','The Adaptive Immune Response: B-lymphocytes and Antibodies','21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies'),wiki('Linfocito B','Linfocito_B')]
})

ampliar('B07.09',{
minutos:55,
pregunta:'Si casi nadie tiene ya sarampión, ¿para qué seguir vacunando?',
clave:r`Porque casi nadie lo tiene gracias a eso. Una **vacuna** enseña al sistema inmunitario una versión inofensiva del microbio, y deja memoria sin pasar la enfermedad. Cuando hay suficientes personas inmunes, el microbio no encuentra a quién saltar y protege también a quien no puede vacunarse. Con el sarampión hace falta un 95 %. Si baja un poco, vuelve.`,
objetivos:['Comparar los tipos de vacunas.','Calcular el umbral de inmunidad de grupo.','Interpretar la eficacia de un ensayo.','Evitar errores al leer datos de vacunados y no vacunados.'],
requiere:['B07.08'],
abre:['B13.03','B15.07'],
matematicas:[
{t:'Eficacia: uno menos un cociente',p:[
r`Si enferman 2 de cada 1000 vacunados y 20 de cada 1000 no vacunados, el riesgo pasa a ser $\frac2{20}=0,1$ del original. La eficacia es $1-0,1=90\ud{\%}$.`]},
{nivel:'intermedio',t:'Una serie que se apaga',p:[
r`Si cada caso causa de media $0,5$ casos, un brote da en total $1+0,5+0,25+\dots=\frac1{1-0,5}=2$ casos. Con $0,9$ da 10. Cerca de 1, los brotes se hacen muy largos.`]}],
niveles:{
base:[
{t:'Cómo se enseña',p:[
{tabla:{cab:['Tipo','Qué lleva','Ejemplos'],filas:[['Atenuada','El microbio vivo y debilitado','Sarampión, varicela, fiebre amarilla'],['Inactivada','El microbio muerto','Polio inyectada, rabia'],['De subunidades','Una proteína o partículas vacías','Hepatitis B, papiloma'],['Toxoide','Una toxina desactivada','Tétanos, difteria'],['Conjugada','Azúcar unido a proteína','Meningococo, neumococo'],['De ARN o vector','Instrucciones para fabricar una proteína','Covid']]}},
'Las atenuadas suelen dar una respuesta fuerte, pero no se ponen a personas con las defensas muy bajas ni durante el embarazo. Las inactivadas y las de subunidades suelen necesitar un **adyuvante**, algo que dé la alarma, y varias dosis.',
'Edward Jenner probó la primera en 1796, con el virus de las vacas, de donde viene el nombre. La **viruela** se declaró erradicada en 1980.']},
{t:'Proteger a los demás',p:[
r`$R_0$ es el número de personas que contagia un enfermo donde nadie es inmune. En el sarampión es de 12 a 18. Si 14 de cada 15 personas son inmunes, cada enfermo contagia a una como mucho, y el brote se apaga. Es la **inmunidad de grupo**.`,
'De ella dependen los bebés que aún no tienen edad, las personas con leucemia y los pocos en quienes la vacuna no funcionó.']}],
intermedio:[
{t:'El umbral',p:[
{f:r`p_c=1-\frac1{R_0},\qquad V_c=\frac{1}{E}\left(1-\frac1{R_0}\right)`},
r`$p_c$ es la parte de personas que deben ser inmunes. $V_c$, la que debe vacunarse si la vacuna evita el contagio con eficacia $E$.`,
{figura:grafica({x:[1,18],y:[0,100],ejeX:'R₀',ejeY:'inmunes necesarios (%)',titulo:'Umbral de inmunidad de grupo',series:[{f:x=>100*(1-1/x),nombre:'umbral'}],marcas:[{x:1.5,y:33.3,texto:'gripe'},{x:6,y:83.3,texto:'polio'},{x:15,y:93.3,texto:'sarampión'}]}),pie:'Valores aproximados de R₀. Cambian con el lugar y las costumbres.'},
'Supone que todos se mezclan por igual. No es así: si los no vacunados se juntan en un colegio o un barrio, hay brotes aunque la media del país sea alta. Tampoco vale para el tétanos, que está en el suelo y no pasa de persona a persona: ahí cada uno se protege solo.']},
{t:'Probar que funciona y que es segura',p:[
{pasos:[
['Laboratorio y animales','Se busca una respuesta y se descartan daños.'],
['Fase 1','Decenas de voluntarios sanos: seguridad y dosis.'],
['Fase 2','Cientos: respuesta inmunitaria.'],
['Fase 3','Miles, al azar y a ciegas, frente a placebo u otra vacuna.'],
['Vigilancia','Millones de dosis: aparecen los efectos muy raros.']]},
'Las reacciones frecuentes son dolor en el brazo, cansancio y algo de fiebre. La anafilaxia ocurre alrededor de una vez por millón de dosis, y por eso se espera unos minutos tras el pinchazo.']}],
carrera:[
{t:'Leer un ensayo',p:[
r`En el ensayo de 2020 de la vacuna de ARN de Pfizer y BioNTech hubo 8 casos entre $18\,198$ vacunados y 162 entre $18\,325$ con placebo. La eficacia frente a la enfermedad con síntomas fue del $95\ud{\%}$, con intervalo de confianza de $90,3$ a $97,6$.`,
r`Es una **reducción relativa** en unos dos meses de seguimiento. La absoluta, $0,84$ puntos, depende de cuánto virus circulaba. Tampoco mide el contagio ni la duración: meses después bajó la protección frente a la infección, y se mantuvo bastante mejor frente a la enfermedad grave. Con cada variante hubo que volver a medir.`,
r`Katalin Karikó y Drew Weissman recibieron el Nobel de 2023 por descubrir que cambiar la uridina del ARN evita que dispare una inflamación excesiva. Ese ARN no entra en el núcleo y se degrada en días.`]},
{t:'Las trampas de los datos',p:[
r`Si casi todos están vacunados, muchos de los enfermos lo estarán, aunque la vacuna funcione muy bien. Hay que comparar **riesgos**, no recuentos. También pesa la edad: los mayores se vacunan más y enferman peor, y mezclar edades puede invertir la conclusión. Es la **paradoja de Simpson**.`,
r`En 1998 un artículo relacionó la vacuna triple vírica con el autismo a partir de 12 niños. Se demostró que los datos se habían manipulado, la revista lo retiró en 2010 y su autor perdió la licencia. Un estudio danés de 2019, con $657\,461$ niños, no encontró relación.`]},
{t:'Lo que falta',p:[
r`No hay vacuna eficaz contra el VIH, que muta deprisa y esconde sus puntos débiles. Contra la malaria hay dos recomendadas por la OMS desde 2021 y 2023, con eficacia moderada. La de la gripe se renueva cada año, según las cepas que se vigilan en todo el mundo.`,
r`La del **papiloma** previene un cáncer. En Suecia, las mujeres vacunadas antes de los 17 años tuvieron un $88\ud{\%}$ menos de cáncer de cuello de útero invasivo. La OMS estima que vacunar ha evitado al menos 154 millones de muertes desde 1974.`]}]},
formulas:[
{n:'Umbral de inmunidad de grupo',f:r`p_c=1-\frac1{R_0}`,d:'Con mezcla uniforme de la población.'},
{n:'Cobertura necesaria',f:r`V_c=\frac{p_c}{E}`,d:r`$E$ es la eficacia frente al contagio. Si sale más de 1, no basta con vacunar.`},
{n:'Eficacia',f:r`E=1-\frac{\text{riesgo en vacunados}}{\text{riesgo en no vacunados}}`,d:'Relativa. Se da con su intervalo de confianza.'},
{n:'Tamaño medio de un brote',f:r`T=\frac{1}{1-R}`,d:r`Por cada caso que llega de fuera, si $R=R_0(1-p)<1$.`}],
ejemplo:{t:'«La mayoría de los enfermos estaban vacunados»',p:[
r`En un pueblo de 1000 personas, el $95\ud{\%}$ está vacunado. La vacuna tiene una eficacia del $90\ud{\%}$. Llega un brote en el que enferma la mitad de los no vacunados. ¿Qué parte de los enfermos estaba vacunada?`,
{pasos:[
['No vacunados',r`$50$ personas. Enferman 25.`],
['Vacunados',r`$950$ personas. Su riesgo es $0,5\cdot(1-0,9)=5\ud{\%}$. Enferman $47,5$.`],
['Proporción',r`$\frac{47,5}{47,5+25}=65,5\ud{\%}$ de los enfermos estaban vacunados.`],
['La comparación buena',r`Riesgo del $5\ud{\%}$ frente al $50\ud{\%}$: diez veces menos.`]]}],
fin:['Sin nadie vacunado habrían enfermado unas 500 personas, en lugar de 73. El titular es cierto y la conclusión que sugiere es falsa.'],
comprueba:[['950*0.05/(950*0.05+25)',65.5,'%'],['950*0.05+25',72.5,''],['0.5/0.05',10,'']]},
ejercicios:[
{nivel:'base',p:'Para una enfermedad con R₀ = 5, ¿qué porcentaje de personas debe ser inmune para frenarla?',calc:'1-1/5',r:80,u:'%',pista:r`$1-\frac1{R_0}$.`,sol:r`$1-\frac15=80\ud{\%}$.`},
{nivel:'base',p:'Enferman 3 de cada 1000 vacunados y 30 de cada 1000 no vacunados. ¿Qué eficacia tiene la vacuna, en porcentaje?',calc:'1-3/30',r:90,u:'%',pista:'Uno menos el cociente de riesgos.',sol:r`$1-\frac3{30}=90\ud{\%}$.`},
{nivel:'intermedio',p:'El sarampión tiene R₀ = 15 y dos dosis dan una eficacia del 97 %. ¿Qué porcentaje de personas debe vacunarse?',calc:'(1-1/15)/0.97',r:96.2,u:'%',pista:'Divide el umbral entre la eficacia.',sol:r`$\frac{0,933}{0,97}=96,2\ud{\%}$. El objetivo habitual es el 95 %, sin apenas margen.`},
{nivel:'intermedio',p:'Con R₀ = 15 y un 90 % de inmunes, ¿a cuántas personas contagia de media cada enfermo?',calc:'15*(1-0.9)',r:1.5,u:'',pista:r`$R_0(1-p)$.`,sol:r`$15\cdot0,1=1,5$. Es mayor que 1: habrá brote.`},
{nivel:'carrera',p:'En un ensayo hay 8 casos entre 18 198 vacunados y 162 entre 18 325 con placebo. ¿Qué eficacia resulta, en porcentaje?',calc:'1-(8/18198)/(162/18325)',r:95,u:'%',pista:'Calcula cada riesgo.',sol:r`Riesgos de $0,0440\ud{\%}$ y $0,884\ud{\%}$. $1-0,0497=95\ud{\%}$.`},
{nivel:'carrera',p:'Con un 95 % de inmunes y R₀ = 15, ¿cuántos casos produce de media cada caso que llega de fuera, contándolo?',calc:'1/(1-15*0.05)',r:4,u:'',pista:r`$R=0,75$.`,sol:r`$\frac1{1-0,75}=4$ casos. Con un 98 % de inmunes serían $1,43$.`}],
errores:[
['Comparar números de enfermos en vez de riesgos','Hay que dividir cada grupo entre su tamaño.'],
['Creer que una eficacia del 95 % significa que enferma un 5 % de los vacunados','Significa que su riesgo es veinte veces menor que el de los demás.'],
['Pensar que muchas vacunas juntas agotan las defensas','Un bebé se enfrenta a muchos más antígenos cada día. Las combinaciones se ensayan antes de usarse.']],
test:[
['base','¿Qué deja una vacuna?',['Memoria inmunitaria','Una infección crónica','Antibiótico en la sangre'],0,'Sin pasar la enfermedad.'],
['base','¿Qué enfermedad humana se ha erradicado?',['El sarampión','La viruela','La gripe'],1,'Se declaró en 1980.'],
['base','¿A quién protege la inmunidad de grupo?',['Solo a los vacunados','A nadie en concreto','También a quien no puede vacunarse'],2,'El microbio no llega hasta ellos.'],
['intermedio','¿Por qué el tétanos no se frena con inmunidad de grupo?',['Porque no hay vacuna','Porque no se contagia entre personas','Porque muta muy deprisa'],1,'La bacteria está en el suelo.'],
['intermedio','¿Qué es un adyuvante?',['Un tipo de placebo','Una segunda dosis','Una sustancia que refuerza la respuesta'],2,'Da la señal de alarma.'],
['intermedio','¿Qué fase compara miles de personas al azar?',['La fase 3','La fase 1','La de laboratorio'],0,'Mide la eficacia.'],
['carrera','En un país con el 95 % de vacunados, más de la mitad de los enfermos lo está. ¿Qué se concluye?',['Que la vacuna causa la enfermedad','Que no sirve','Nada, sin comparar los riesgos'],2,'Los vacunados son muchos más.'],
['carrera','¿Qué aportó cambiar la uridina del ARN?',['Evitar una inflamación excesiva','Que el ARN entrara en el núcleo','Que la vacuna no necesitara frío'],0,'Por ello recibieron el Nobel Karikó y Weissman.'],
['carrera','Los no vacunados se concentran en un colegio. ¿Qué pasa con el umbral medio?',['Se sigue cumpliendo igual','Deja de garantizar que no haya brotes','Baja a la mitad'],1,'Supone una mezcla uniforme.']],
resumen:['Las vacunas dan memoria sin pasar la enfermedad, con microbios debilitados, trozos o instrucciones.','El umbral de grupo es uno menos el inverso de R₀.','La eficacia compara riesgos entre grupos formados al azar.','Contar enfermos vacunados sin mirar cuántos hay lleva a conclusiones falsas.'],
fuentes:[MIC('18.5','Vaccines','18-5-vaccines'),MIC('16.3','Modes of Disease Transmission','16-3-modes-of-disease-transmission'),wiki('Vacuna','Vacuna')]
})

ampliar('B07.10',{
minutos:55,
pregunta:'¿Por qué a veces te atacan tus propias defensas?',
clave:r`Porque distinguir lo propio de lo ajeno, y lo dañino de lo inofensivo, no es infalible. En la **alergia** se responde a algo inofensivo, como el polen. En la **autoinmunidad**, a lo propio. En la **inmunodeficiencia** no se responde a lo que se debe. Y en un **trasplante** el sistema acierta, es ajeno, justo cuando no conviene. Son cuatro caras del mismo mecanismo.`,
objetivos:['Distinguir los cuatro tipos de hipersensibilidad.','Explicar cómo se rompe la tolerancia.','Reconocer una inmunodeficiencia y sus causas.','Interpretar una prueba diagnóstica con su probabilidad previa.'],
requiere:['B07.04','B07.06','B07.07'],
abre:['B13.10'],
matematicas:[
{t:'Riesgo relativo',p:[
r`Si una enfermedad afecta al $0,4\ud{\%}$ de la gente y al $6\ud{\%}$ de los hermanos de un enfermo, su riesgo es $\frac{6}{0,4}=15$ veces mayor. Y el $94\ud{\%}$ de esos hermanos no la tendrá.`]},
{nivel:'intermedio',t:'Lo que dice de verdad un positivo',p:[
r`De $10\,000$ personas, 100 tienen una enfermedad. Una prueba acierta en 95 de ellas y se equivoca en el $3\ud{\%}$ de las $9900$ sanas, que son 297. Hay $392$ positivos y solo $95$ son ciertos: el $24\ud{\%}$. Si la enfermedad es rara, un positivo pide confirmación.`]}],
niveles:{
base:[
{t:'Alergia',p:[
{pasos:[
['Primer contacto','El cuerpo fabrica IgE contra el polen, un alimento o un veneno. No se nota nada.'],
['Sensibilización','La IgE se pega a los mastocitos.'],
['Contactos siguientes','El alérgeno une varias IgE, y el mastocito suelta histamina en segundos.'],
['Síntomas','Estornudos, ronchas, asma. En casos graves, **anafilaxia**.']]},
'La anafilaxia es una urgencia: dificultad para respirar, mareo, hinchazón de la garganta. Se trata con **adrenalina** intramuscular cuanto antes y llamando al 112. Los antihistamínicos no la sustituyen.',
'Una **intolerancia**, como la de la lactosa, no es una alergia. Falta una enzima y no interviene el sistema inmunitario.']},
{t:'Los otros tres fallos',p:[
{tabla:{cab:['Problema','Qué pasa','Ejemplos'],filas:[['Autoinmunidad','Se ataca lo propio','Diabetes de tipo 1, celiaquía, artritis reumatoide, esclerosis múltiple'],['Inmunodeficiencia','Falta respuesta','Sida, quimioterapia, defectos de nacimiento'],['Rechazo','Se ataca un órgano ajeno','Riñón, corazón, piel']]}},
'La **celiaquía** es una respuesta al gluten que daña el intestino. Se controla quitándolo por completo de la dieta. No conviene dejarlo antes de hacerse las pruebas, porque saldrían falsamente normales.']}],
intermedio:[
{t:'Cuatro tipos de daño',p:[
{tabla:{cab:['Tipo','Mecanismo','Tiempo','Ejemplo'],filas:[['I','IgE y mastocitos','Minutos','Alergia al cacahuete'],['II','IgG o IgM contra células','Horas o días','Transfusión equivocada'],['III','Grumos de antígeno y anticuerpo en vasos','Horas a semanas','Enfermedad del suero, lupus'],['IV','Linfocitos T','Dos o tres días','Dermatitis por níquel, prueba de la tuberculina']]}},
'El tiempo da la pista. Si un pendiente irrita a los dos días, son linfocitos T. Si un marisco da ronchas a los diez minutos, es IgE.',
r`Un caso del tipo II: una madre **Rh negativa** con un bebé positivo puede fabricar anticuerpos en el parto y dañar al siguiente. Se evita con una inyección de anti-D, que retira los glóbulos del bebé antes de que se genere memoria. Es una de las grandes victorias discretas de la medicina.`]},
{t:'Perder la tolerancia',p:[
'Hacen falta genes que predispongan, sobre todo ciertos HLA, y un empujón: una infección, el tabaco, el azar. Tres caminos frecuentes:',
{lista:['**Parecido.** Un anticuerpo contra el estreptococo reconoce también el corazón: fiebre reumática.','**Cosas escondidas.** Una herida libera proteínas del ojo que el sistema nunca había visto.','**Fallo del freno.** Pocos reguladores o reguladores que no funcionan.']},
'Cuatro de cada cinco personas con una enfermedad autoinmunitaria son mujeres. Influyen las hormonas y el cromosoma X, que lleva muchos genes de la inmunidad y no siempre se apaga del todo.']}],
carrera:[
{t:'Dianas y tratamientos',p:[
r`En la **miastenia**, los anticuerpos bloquean el receptor de acetilcolina del músculo. En la enfermedad de **Graves** hacen lo contrario: estimulan el tiroides. En la **diabetes de tipo 1** son los T quienes destruyen las células beta. Los autoanticuerpos aparecen años antes, y el teplizumab, contra CD3, retrasa el comienzo unos dos o tres años.`,
r`Los tratamientos han pasado de frenar todo, con corticoides, a frenar una pieza: anticuerpos contra TNF, contra la interleucina 6 o la 17, o la eliminación de linfocitos B. Cada uno abre una puerta concreta a infecciones. Antes de bloquear TNF se busca una tuberculosis latente, porque esa molécula mantiene cerrados los granulomas.`]},
{t:'Defectos de nacimiento',p:[
r`Hay más de 500 inmunodeficiencias de causa genética conocida. El tipo de infección orienta. Con pocos anticuerpos, bacterias con cápsula. Sin linfocitos T, virus y hongos. Con neutrófilos que no matan, abscesos por estafilococos.`,
r`La **inmunodeficiencia combinada grave** se detecta con la prueba del talón, contando los círculos de ADN que sobran al montar los receptores T. Tratada antes de los tres meses y medio, sobrevive más del 90 %. Al lado, la **terapia génica** corrige células de la propia persona ([[B15.08]]).`]},
{t:'Trasplantes',p:[
{tabla:{cab:['Rechazo','Cuándo','Causa'],filas:[['Hiperagudo','Minutos','Anticuerpos previos contra el donante'],['Agudo','Semanas o meses','Linfocitos T, sobre todo'],['Crónico','Años','Anticuerpos, inflamación de vasos y cicatriz']]}},
r`Hasta un $10\ud{\%}$ de los T de una persona responde a un HLA ajeno, cien o mil veces más que a un microbio. Por eso hay que frenar al sistema toda la vida, con tacrolimus o micofenolato, y vigilar infecciones y tumores.`,
r`En la médula ocurre al revés: las células trasplantadas atacan al receptor, la **enfermedad injerto contra huésped**. En leucemias tiene un lado bueno, porque también atacan al tumor. España es desde hace décadas uno de los países con más donantes de órganos por habitante.`]}]},
formulas:[
{n:'Valor predictivo positivo',f:r`VPP=\frac{S\,p}{S\,p+(1-E)(1-p)}`,d:r`$S$, sensibilidad; $E$, especificidad; $p$, probabilidad antes de la prueba.`},
{n:'Riesgo relativo de un familiar',f:r`\lambda=\frac{\text{riesgo del familiar}}{\text{riesgo general}}`,d:'Mide cuánto se agrupa en familias, por genes o por ambiente.'},
{n:'Supervivencia de un injerto',f:r`S=S_1\,2^{-(t-1)/t_{1/2}}`,d:r`$S_1$ es la del primer año y $t$, los años.`},
{n:'Madre negativa y bebé positivo',f:r`P=q^2(1-q)`,d:r`$q$ es la frecuencia de la versión Rh negativa.`}],
ejemplo:{t:'Lo que descarta un gen',p:[
r`La celiaquía afecta al $1\ud{\%}$. El $99\ud{\%}$ de las personas celiacas tiene HLA-DQ2 o DQ8, y también el $35\ud{\%}$ de la población. ¿Qué probabilidad hay de ser celiaco con un resultado positivo? ¿Y con uno negativo?`,
{pasos:[
['Positivo',r`$\frac{0,01\cdot0,99}{0,35}=2,8\ud{\%}$.`],
['Negativo',r`$\frac{0,01\cdot0,01}{0,65}=0,015\ud{\%}$.`],
['Lectura','Tenerlo apenas informa: 97 de cada 100 no son celiacos. No tenerlo casi lo descarta.'],
['Uso','Se pide para excluir la enfermedad en casos dudosos, no para confirmarla.']]}],
fin:['El gen es casi necesario y muy lejos de suficiente. El gluten también es necesario, y tampoco basta.'],
comprueba:[['0.01*0.99/0.35',2.83,'%'],['0.01*0.01/0.65',.0154,'%']]},
ejercicios:[
{nivel:'base',p:'La diabetes de tipo 1 afecta al 0,4 % de la población y al 6 % de los hermanos de un enfermo. ¿Cuántas veces mayor es su riesgo?',calc:'6/0.4',r:15,u:'',pista:'Divide.',sol:r`$\frac6{0,4}=15$ veces. Aun así, el 94 % no la tendrá.`},
{nivel:'base',p:'Una inmunodeficiencia combinada grave aparece en 1 de cada 58 000 nacimientos. Con 320 000 nacimientos al año, ¿cuántos casos se esperan?',calc:'320000/58000',r:5.52,u:'',pista:'Divide.',sol:r`$\frac{320\,000}{58\,000}=5,52$ al año.`},
{nivel:'intermedio',p:'Una prueba tiene sensibilidad del 95 % y especificidad del 97 %. La enfermedad afecta al 1 %. ¿Qué porcentaje de los positivos está enfermo?',calc:'0.95*0.01/(0.95*0.01+0.03*0.99)',r:24.2,u:'%',pista:'Cuenta en 10 000 personas.',sol:r`$\frac{95}{95+297}=24,2\ud{\%}$.`},
{nivel:'intermedio',p:'Con la misma prueba, en personas con síntomas la probabilidad previa es del 30 %. ¿Qué porcentaje de los positivos está enfermo?',calc:'0.95*0.3/(0.95*0.3+0.03*0.7)',r:93.1,u:'%',pista:'Cambia solo p.',sol:r`$\frac{0,285}{0,285+0,021}=93,1\ud{\%}$. La misma prueba informa mucho más si hay sospecha.`},
{nivel:'carrera',p:'El 95 % de los riñones trasplantados funciona al año y después se pierde la mitad cada 12 años. ¿Qué porcentaje funciona a los 10 años?',calc:'0.95*0.5^(9/12)',r:56.5,u:'%',pista:'Quedan 9 años de caída.',sol:r`$0,95\cdot2^{-9/12}=0,95\cdot0,595=56,5\ud{\%}$.`},
{nivel:'carrera',p:'El 15 % de las personas es Rh negativo. ¿En qué porcentaje de embarazos la madre es negativa y el bebé positivo, con parejas al azar?',calc:'0.15*(1-sqrt(0.15))',r:9.19,u:'%',pista:r`La frecuencia de la versión negativa es $q=\sqrt{0,15}$.`,sol:r`$q=0,387$. El bebé es positivo si el padre aporta la otra versión: $0,15\cdot0,613=9,19\ud{\%}$.`}],
errores:[
['Llamar alergia a cualquier molestia con un alimento','La alergia es inmunitaria y puede ser grave. La intolerancia, no.'],
['Pensar que lo autoinmunitario viene de tener las defensas bajas','Es una respuesta mal dirigida, no débil.'],
['Creer que un autoanticuerpo positivo es una enfermedad','Muchas personas sanas tienen algunos. Cuentan los síntomas.']],
test:[
['base','¿Qué anticuerpo participa en la alergia inmediata?',['La IgG','La IgM','La IgE'],2,'Pegada a los mastocitos.'],
['base','¿Qué se da primero en una anafilaxia?',['Adrenalina','Un antibiótico','Paracetamol'],0,'Y se llama al 112.'],
['base','¿Qué ataca el sistema inmunitario en una enfermedad autoinmunitaria?',['El polen','Tejidos propios','Un órgano donado'],1,'Falla la tolerancia.'],
['intermedio','Un pendiente de níquel irrita la piel a los dos días. ¿Qué tipo es?',['Tipo I','Tipo IV','Tipo II'],1,'Depende de linfocitos T.'],
['intermedio','¿Para qué sirve la inyección de anti-D?',['Para evitar que la madre genere memoria contra el Rh','Para cambiar el grupo del bebé','Para tratar la anemia de la madre durante el embarazo'],0,'Retira antes los glóbulos del bebé.'],
['intermedio','¿Qué explica la fiebre reumática?',['Una alergia al antibiótico con el que se trata la faringitis','La falta de una enzima','El parecido entre el estreptococo y tejidos del corazón'],2,'Es una reacción cruzada.'],
['carrera','¿Qué se busca antes de bloquear TNF?',['Una tuberculosis latente','Una alergia al polen','El grupo sanguíneo'],0,'TNF mantiene cerrados los granulomas.'],
['carrera','¿Qué causa el rechazo hiperagudo?',['Los fármacos inmunosupresores','Anticuerpos que ya existían','Linfocitos T tras varios meses'],1,'Actúa en minutos.'],
['carrera','Una prueba genética tiene un valor predictivo positivo muy bajo y uno negativo muy alto. ¿Para qué sirve?',['Para confirmar la enfermedad','Para nada','Para descartarla'],2,'Es el caso del HLA en la celiaquía.']],
resumen:['Alergia, autoinmunidad, inmunodeficiencia y rechazo son respuestas mal dirigidas, ausentes o inoportunas.','El tiempo de aparición orienta sobre el mecanismo.','La tolerancia se pierde por genes, parecidos y fallos de los frenos.','Un positivo en una enfermedad rara necesita confirmación.'],
fuentes:[MIC('19.1','Hypersensitivities','19-1-hypersensitivities'),MIC('19.2','Autoimmune Disorders','19-2-autoimmune-disorders'),MIC('19.3','Organ Transplantation and Rejection','19-3-organ-transplantation-and-rejection'),MIC('19.4','Immunodeficiency','19-4-immunodeficiency'),ANA('21.6','Diseases Associated with Depressed or Overactive Immune Responses','21-6-diseases-associated-with-depressed-or-overactive-immune-responses')]
})

ampliar('B07.11',{
minutos:55,
pregunta:'¿Se puede usar el sistema inmunitario como medicina y como instrumento de medida?',
clave:r`Sí, por dos virtudes suyas: reconoce casi cualquier cosa y lo hace con mucha puntería. Con **anticuerpos monoclonales** se bloquea una sola molécula del cuerpo. Con linfocitos modificados se persiguen leucemias. Y pegando un color a un anticuerpo se detecta una hormona en una gota, como en la prueba de embarazo. La misma química sirve para curar y para medir.`,
objetivos:['Explicar cómo se obtiene un anticuerpo monoclonal.','Describir los inhibidores de puntos de control y las células CAR-T.','Entender ELISA y citometría de flujo.','Calcular dosis, ocupación y precisión de un recuento.'],
requiere:['B07.04','B07.07','B07.08'],
abre:['B13.04','B15.07'],
matematicas:[
{t:'Diluciones en serie',p:[
r`Diluir a la mitad ocho veces seguidas deja $\frac1{2^8}=\frac1{256}$. Diluir a la décima parte tres veces, $\frac1{1000}$.`]},
{nivel:'intermedio',t:'El error al contar',p:[
r`Si se cuentan $n$ sucesos al azar, el error típico es $\sqrt n$, y el relativo, $\frac1{\sqrt n}$. Con 100 sucesos, el $10\ud{\%}$. Para bajar al $1\ud{\%}$ hacen falta $10\,000$.`]}],
niveles:{
base:[
{t:'Anticuerpos fabricados',p:[
'Al vacunar a un ratón se obtiene una mezcla de anticuerpos de muchos clones. En 1975, Georges Köhler y César Milstein fusionaron un linfocito B con una célula tumoral. El resultado, un **hibridoma**, fabrica un solo anticuerpo y no muere. Recibieron el Nobel en 1984.',
{tabla:{cab:['Final del nombre','Origen','Ejemplo'],filas:[['-omab','Ratón','Muromonab'],['-ximab','Puntas de ratón y pie humano','Infliximab'],['-zumab','Humano, con los lazos de ratón','Trastuzumab'],['-umab','Humano','Adalimumab']],pie:'Reglas usadas hasta 2017. Los nombres nuevos ya no indican el origen.'}},
'Cuanto más humano, menos lo ataca el cuerpo del paciente.']},
{t:'Medir con anticuerpos',p:[
{pasos:[
['Capturar','Un anticuerpo fijado a una placa atrapa la molécula buscada.'],
['Lavar','Se va lo que no encaja.'],
['Señalar','Un segundo anticuerpo con una enzima se une a otra zona.'],
['Leer','La enzima da color. Más color, más cantidad.']]},
'Es un **ELISA** de tipo sándwich. La prueba de embarazo hace lo mismo en una tira de papel: busca la hormona hCG. Si no aparece la línea de control, la prueba no vale, dé lo que dé la otra.']}],
intermedio:[
{t:'Soltar el freno',p:[
'Los tumores tienen mutaciones y, por tanto, péptidos raros que los linfocitos T pueden ver. Muchos sobreviven porque activan los frenos: exponen PD-L1, que toca a PD-1 del linfocito y lo apaga.',
'Los **inhibidores de puntos de control** son anticuerpos que tapan PD-1, PD-L1 o CTLA-4. No atacan al tumor: quitan el freno. James Allison y Tasuku Honjo recibieron el Nobel en 2018.',
'En el melanoma avanzado, de una supervivencia de menos de un año se ha pasado a que cerca de la mitad de los pacientes tratados con dos de estos anticuerpos viva a los diez años. En otros tumores, con pocas mutaciones, apenas funcionan. Y como el freno es general, pueden provocar colitis, inflamación del tiroides y otros daños autoinmunitarios.']},
{t:'Linfocitos con receptor nuevo',p:[
{figura:esquema({alto:200,titulo:'Terapia con células CAR-T',piezas:[['circulo',60,80,24,{relleno:'var(--c1)'}],['texto',60,125,'T del paciente'],['flecha',90,80,160,80,'gen nuevo'],['circulo',195,80,24,{relleno:'var(--c3)'}],['texto',195,125,'CAR-T'],['flecha',225,80,295,80,'multiplicar'],['circulo',325,65,14,{relleno:'var(--c3)'}],['circulo',350,85,14,{relleno:'var(--c3)'}],['circulo',322,98,14,{relleno:'var(--c3)'}],['texto',335,135,'cientos de millones'],['flecha',372,80,435,80,'infundir'],['circulo',475,80,26,{relleno:'var(--c2)'}],['texto',475,125,'tumor']]}),pie:'El receptor une la punta de un anticuerpo con las señales de activación de un linfocito T.'},
'Un **CAR** reconoce la molécula entera, sin MHC. Contra CD19, presente en los linfocitos B, ha logrado remisiones en leucemias y linfomas que no respondían a nada. Se pierden también los B sanos, y el paciente vive con anticuerpos prestados.',
'El riesgo principal es la **tormenta de citocinas**, que se trata bloqueando la interleucina 6. En tumores sólidos aún da pocos resultados: cuesta entrar, y faltan dianas que no estén en tejidos sanos.']}],
carrera:[
{t:'Dosis de un anticuerpo',p:[
r`Se reparte en $V\approx6\ud{L}$ y se elimina con semivida de unas tres semanas. Si se repite cada $\tau$, la concentración se estabiliza en`,
{f:r`C_{\text{mín}}=\frac{D}{V}\,\frac{2^{-\tau/t_{1/2}}}{1-2^{-\tau/t_{1/2}}}`},
r`Lo que interesa es la **ocupación** de la diana. Como $K_d$ suele ser menor de $10\ud{nM}$ y se alcanzan cientos, los receptores quedan casi llenos durante semanas. Aumentar la dosis no añade efecto. Por eso varios inhibidores han pasado a darse cada seis semanas.`,
r`Otros formatos: **conjugados** que llevan un fármaco tóxico hasta la célula, y **biespecíficos**, con una punta para el tumor y otra para CD3, que ponen al linfocito cara a cara con su blanco.`]},
{t:'Citometría de flujo',p:[
r`Las células, marcadas con anticuerpos fluorescentes, pasan en fila ante varios láseres, a miles por segundo. De cada una se mide el tamaño, la granulosidad y decenas de colores. Así se cuentan los CD4, se clasifica una leucemia o se separan poblaciones.`,
r`Con poblaciones raras manda la estadística. Para contar una célula de cada $10\,000$ con un error del $10\ud{\%}$ hacen falta 100 de ellas, y por tanto un millón de células leídas. La **enfermedad mínima residual** se busca a niveles de una entre $10^5$ o $10^6$.`]},
{t:'Curvas y límites',p:[
r`La señal de un ELISA sigue una curva en S:`,
{f:r`A=A_{\text{mín}}+\frac{A_{\text{máx}}-A_{\text{mín}}}{1+(C_{50}/C)^h}`},
r`Solo es fiable en la zona central. Muy arriba, cambios grandes de concentración apenas mueven el color, y hay que diluir. Con cantidades enormes de analito aparece el **efecto gancho**: captura y detector se llenan por separado, no se forman sándwiches y la señal baja. Puede dar un falso negativo.`,
r`Un anticuerpo comercial puede fallar. Una revisión de 2023 probó 614 anticuerpos contra 65 proteínas y halló que muchos no reconocían la suya, o reconocían otras. El control de referencia es una célula sin el gen de esa proteína.`]}]},
formulas:[
{n:'Mínimo entre dosis repetidas',f:r`C_{\text{mín}}=\frac{D}{V}\,\frac{2^{-\tau/t_{1/2}}}{1-2^{-\tau/t_{1/2}}}`,d:r`$D$, dosis; $V$, volumen; $\tau$, tiempo entre dosis.`},
{n:'Curva de un ELISA',f:r`A=A_{\text{mín}}+\frac{A_{\text{máx}}-A_{\text{mín}}}{1+(C_{50}/C)^h}`,d:r`$C_{50}$ da la mitad de la señal. $h$ es la pendiente.`},
{n:'Células que hay que leer',f:r`N=\frac{1}{f\,\varepsilon^2}`,d:r`$f$, frecuencia de la población; $\varepsilon$, error relativo admitido.`}],
ejemplo:{t:'¿Cuánto tiempo queda tapado el receptor?',p:[
r`Una persona de $70\ud{kg}$ recibe $3\ud{mg/kg}$ de un anticuerpo de $150\,000\ud{g/mol}$, con $V=6\ud{L}$, semivida de 21 días y $K_d=3\ud{nM}$. ¿Qué ocupación hay a los 21 días? ¿Cuándo baja del $90\ud{\%}$?`,
{pasos:[
['Concentración',r`$\frac{210\ud{mg}}{6\ud{L}}=35\ud{mg/L}$, que son $233\ud{nM}$.`],
['A los 21 días',r`Queda la mitad: $117\ud{nM}$. Ocupación: $\frac{117}{117+3}=97,5\ud{\%}$.`],
['Límite',r`El $90\ud{\%}$ exige $C=9K_d=27\ud{nM}$.`],
['Tiempo',r`$21\cdot\frac{\ln(233/27)}{\ln2}=65$ días.`]]}],
fin:['Una dosis cada tres semanas deja mucho margen. En el interior de un tumor, mal regado, la concentración es bastante menor que en la sangre, y ese margen importa.'],
comprueba:[['210[mg]/6[L]/(150[kg/mol])',233,'nM'],['116.7/119.7',97.5,'%'],['21*ln(233.3/27)/ln(2)',65.3,'']]},
ejercicios:[
{nivel:'base',p:'Una muestra se diluye a la mitad 6 veces seguidas y la última todavía da señal. ¿Cuántas veces está diluida?',calc:'2^6',r:64,u:'',pista:'Es una potencia.',sol:r`$2^6=64$. Se dice que el título es 1:64.`},
{nivel:'base',p:'Un anticuerpo se da a 3 mg por kilo. ¿Cuántos miligramos recibe una persona de 80 kg?',calc:'3*80',r:240,u:'',pista:'Multiplica.',sol:r`$3\cdot80=240$ miligramos.`},
{nivel:'intermedio',p:'Se quiere contar una población que es 1 de cada 10 000 células con un error del 10 %. ¿Cuántos millones de células hay que leer?',calc:'1/(1e-4*0.1^2)/1e6',r:1,u:'',pista:'Hacen falta 100 células de esa población.',sol:r`$\frac{1}{10^{-4}\cdot0,01}=10^6$: $1$ millón.`},
{nivel:'intermedio',p:'Un citómetro lee 10 000 células por segundo. ¿Cuántos minutos tarda en leer 12 millones?',calc:'12e6/1e4/60',r:20,u:'',pista:'Calcula los segundos.',sol:r`$\frac{12\cdot10^6}{10^4}=1200\ud{s}=20$ minutos.`},
{nivel:'carrera',p:'En un ELISA con señal mínima 0, máxima 2, h = 1 y C₅₀ = 50 pg/mL, una muestra da 1,5. ¿Qué concentración tiene, en pg/mL?',calc:'50*1.5/(2-1.5)',r:150,u:'',pista:r`$C=C_{50}\frac{A}{A_{\text{máx}}-A}$ si $h=1$.`,sol:r`$50\cdot\frac{1,5}{0,5}=150$ pg/mL.`},
{nivel:'carrera',p:'Cada dosis sube la concentración 35 mg/L, la semivida es de 21 días y se repite cada 42. ¿En qué mínimo se estabiliza, en mg/L?',calc:'35[mg/L]*0.25/0.75',r:11.7,u:'mg/L',pista:r`$2^{-42/21}=0,25$.`,sol:r`$35\cdot\frac{0,25}{1-0,25}=11,7\ud{mg/L}$.`}],
errores:[
['Confundir inmunoterapia con quimioterapia','La quimioterapia daña células que se dividen. La inmunoterapia dirige o libera al sistema inmunitario.'],
['Creer que funciona en todos los cánceres','Depende del tumor. Muchos no responden, y se investiga por qué.'],
['Leer una prueba sin mirar el control','Sin línea de control, el resultado no es válido.']],
test:[
['base','¿Qué es un anticuerpo monoclonal?',['Uno que procede de un solo clon','Uno con una sola punta','Una mezcla de muchos'],0,'Todas las moléculas son iguales.'],
['base','¿Qué hormona busca la prueba de embarazo?',['La insulina','La hCG','La adrenalina'],1,'La fabrica el embrión al implantarse.'],
['base','En una prueba rápida no aparece la línea de control. ¿Qué se hace?',['Darla por negativa','Darla por positiva','Repetirla con otra'],2,'No es válida.'],
['intermedio','¿Qué hace un inhibidor de PD-1?',['Quita un freno a los linfocitos T','Envenena al tumor','Repara el ADN'],0,'El ataque lo hacen los linfocitos.'],
['intermedio','¿Qué ventaja tiene un receptor CAR?',['No necesita ningún linfocito','Reconoce la diana sin MHC','No tiene efectos adversos'],1,'Usa la punta de un anticuerpo.'],
['intermedio','¿Por qué las CAR-T contra CD19 eliminan linfocitos sanos?',['Porque se contagian','Porque atacan al azar','Porque los B sanos también tienen CD19'],2,'Se compensa con anticuerpos prestados.'],
['carrera','¿Qué es el efecto gancho?',['Una alergia al anticuerpo','La baja de señal con muchísimo analito','La unión del anticuerpo a la placa vacía'],1,'No se forman sándwiches.'],
['carrera','Los receptores están ocupados al 98 %. ¿Qué aporta doblar la dosis?',['Muy poco','El doble de efecto','La mitad de duración'],0,'Ya están casi llenos.'],
['carrera','¿Cuál es el mejor control de un anticuerpo de laboratorio?',['Repetir la prueba tres veces','Que sea caro','Una célula sin el gen de la proteína'],2,'Si da señal ahí, reconoce otra cosa.']],
resumen:['Los monoclonales reconocen una sola diana y duran semanas en sangre.','Los inhibidores de puntos de control quitan frenos, y las CAR-T dan un receptor nuevo.','ELISA y citometría convierten la unión de anticuerpos en una medida.','Contar células raras exige leer muchas, y toda prueba necesita controles.'],
fuentes:[MIC('19.5','Cancer Immunobiology and Immunotherapy','19-5-cancer-immunobiology-and-immunotherapy'),ANA('21.7','Transplantation and Cancer Immunology','21-7-transplantation-and-cancer-immunology'),wiki('Anticuerpo monoclonal','Anticuerpo_monoclonal')]
})
