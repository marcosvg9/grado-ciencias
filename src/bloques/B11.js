// Bloque B11 · Fisiología humana, animal y vegetal
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B11.01',{
minutos:50,
pregunta:'¿Por qué tu temperatura es casi la misma a las tres de la tarde que a las tres de la mañana?',
clave:r`Porque hay un lazo de realimentación negativa que corrige cualquier desvío. La **homeostasis** es mantener el medio interno dentro de un margen estrecho aunque el exterior cambie: temperatura, glucosa, pH, sales, agua. No es inmovilidad, sino corrección continua, y cuesta energía. Casi toda la fisiología es la historia de unos cuantos lazos de este tipo.`,
objetivos:['Explicar qué es el medio interno y la homeostasis.','Distinguir realimentación negativa y positiva.','Identificar sensor, centro integrador y efector en un lazo.','Calcular desvíos, ganancias de lazo y tiempos de respuesta.'],
requiere:['B03.01'],
abre:['B11.02','B11.06'],
matematicas:[
{t:'Ganancia de un lazo',p:[
r`Si sin corrección una perturbación daría un desvío $D_0$ y con el lazo queda en $D$, la ganancia es $G=\frac{D_0-D}{D}$. Una ganancia de 9 significa que el desvío queda en la décima parte.`]},
{nivel:'intermedio',t:'Volver a la referencia',p:[
r`Una corrección proporcional da una vuelta exponencial: $x(t)=x_0e^{-t/\tau}$, con $\tau$ el tiempo en que el desvío cae a un tercio aproximadamente.`]}],
niveles:{
base:[
{t:'El medio interno',p:[
'Tus células no tocan el aire ni el agua del exterior: viven bañadas en líquido intersticial. Claude Bernard lo llamó en el siglo XIX el medio interno y observó que su constancia es la condición de la vida libre. Walter Cannon le puso en 1926 el nombre de homeostasis.',
{tabla:{cab:['Variable','Valor típico','Margen'],filas:[['Temperatura central','37 °C','35 a 39 °C'],['Glucosa en ayunas','90 mg/dL','70 a 110 mg/dL'],['pH de la sangre','7,40','7,35 a 7,45'],['Sodio en plasma','140 mM','135 a 145 mM'],['Calcio ionizado','1,2 mM','1,1 a 1,3 mM'],['Osmolalidad','290 mOsm/kg','280 a 300 mOsm/kg']]}},
'Fíjate en lo estrecho del margen del pH: de 7,35 a 7,45 es un factor 1,26 en concentración de protones. Fuera de 6,8 a 7,8 no se sobrevive mucho tiempo.']},
{t:'Las tres piezas de un lazo',p:[
{pasos:[
['Sensor','Detecta el valor de la variable. Por ejemplo, neuronas del hipotálamo sensibles a la temperatura de la sangre.'],
['Centro integrador','Compara con una referencia y decide. Casi siempre el hipotálamo, el tronco del encéfalo o una glándula.'],
['Efector','Ejecuta la corrección: un músculo, una glándula, un vaso.'],
['Realimentación','El efecto cambia la variable, el sensor lo nota y la corrección se atenúa.']]},
{figura:esquema({alto:200,titulo:'Realimentación negativa',piezas:[
['trazo','M40 80h110v46H40z',{relleno:'#eef'}],['texto',95,107,'sensor'],
['trazo','M200 80h120v46H200z',{relleno:'#eef'}],['texto',260,107,'integrador'],
['trazo','M370 80h110v46H370z',{relleno:'#eef'}],['texto',425,107,'efector'],
['flecha',150,103,198,103,''],['flecha',320,103,368,103,''],
['flecha',425,130,425,165,''],['linea',425,165,95,165],['flecha',95,165,95,130,'corrige']]}),pie:'El lazo se cierra sobre sí mismo: cuanto más se corrige, menos señal llega al sensor.'}]}],
intermedio:[
{t:'Negativa y positiva',p:[
{tabla:{cab:['Tipo','Qué hace','Ejemplos'],filas:[['Negativa','Devuelve la variable hacia la referencia','Temperatura, glucosa, presión arterial, osmolalidad'],['Positiva','Amplifica el cambio hasta un final','Parto, coagulación, potencial de acción, ovulación']]}},
'La realimentación positiva es escasa y siempre acotada: sirve para llegar deprisa a un estado y acabar, no para mantener nada. En el parto, la cabeza del feto estira el cuello uterino, eso libera oxitocina, la oxitocina aumenta la contracción y el estiramiento crece, hasta que el parto termina y el lazo se rompe.',
'Cuando un lazo positivo no termina, aparece la enfermedad: en el shock, la caída de la presión reduce la perfusión del corazón, que bombea peor y baja más la presión.']},
{t:'No todo es una referencia fija',p:[
'La referencia puede cambiar a propósito. En la fiebre, el hipotálamo sube su punto de ajuste, y por eso tienes frío y tiritas a 38 °C: tu cuerpo está defendiendo activamente la nueva temperatura.',
'Y hay variables que no se regulan a un valor fijo, sino que se anticipan. El ritmo circadiano eleva el cortisol antes de despertarte, y la frecuencia cardiaca sube al empezar a correr antes de que falte oxígeno. Eso se llama regulación anticipatoria o alostasis, y complementa a la homeostasis clásica.']}],
carrera:[
{t:'Cuánto corrige un lazo',p:[
r`Un lazo proporcional nunca corrige del todo: necesita un error para actuar. Si la ganancia es $G$, el desvío que queda es`,
{f:r`D=\frac{D_0}{1+G}`},
r`Con $G=9$ queda el $10\ud{\%}$ del desvío que habría sin regulación. Los lazos fisiológicos tienen ganancias modestas, de 2 a 10 en general, salvo el del calcio y el de la osmolalidad, que son muy finos. Para eliminar el error por completo hace falta un componente integrador, y el riñón lo aporta en la presión arterial a largo plazo.`,
r`Ese es el argumento de Arthur Guyton: a corto plazo la presión la ajustan los barorreceptores, pero a largo plazo la fija el riñón, porque es el único que puede cambiar el volumen de líquido sin límite hasta que la presión vuelve a su valor.`]},
{t:'Retardos y oscilaciones',p:[
r`Un lazo con ganancia alta y retardo oscila. El ejemplo clásico es la respiración de Cheyne-Stokes en la insuficiencia cardiaca: la sangre tarda más en llegar del pulmón a los sensores, el lazo sobrecorrige y aparecen ciclos de hiperventilación y apnea.`,
{f:r`x(t)=x_0e^{-t/\tau}`},
r`Los tiempos característicos son muy distintos según el sistema: milisegundos en el reflejo miotático, segundos en el barorreflejo, minutos en la glucemia, horas en la sed y el agua, días en el hematocrito.`]},
{t:'Límites y costes',p:[
r`Mantener el medio interno cuesta. La bomba de sodio y potasio consume del orden del $20\ud{\%}$ del metabolismo basal, y los riñones filtran $180\ud{L}$ al día para devolver el $99\ud{\%}$.`,
r`Los animales resuelven el compromiso de formas distintas: el endotermo paga un gasto basal entre cinco y diez veces mayor que un ectotermo de su tamaño y a cambio funciona a cualquier hora y a cualquier temperatura ([[B09.09]]). Algunos renuncian temporalmente: en el letargo y la hibernación el punto de ajuste baja y el animal deja de defender los 37 grados.`,
r`La homeostasis no es perfecta ni gratis, y entender dónde falla es buena parte de la medicina: la diabetes es un lazo de glucosa roto, la hipertensión un punto de ajuste renal desplazado, la deshidratación un lazo de agua superado.`]}]},
formulas:[
{n:'Desvío con regulación',f:r`D=\frac{D_0}{1+G}`,d:'G es la ganancia del lazo.'},
{n:'Ganancia medida',f:r`G=\frac{D_0-D}{D}`,d:'Comparando con y sin lazo.'},
{n:'Vuelta a la referencia',f:r`x(t)=x_0e^{-t/\tau}`,d:r`$\tau$ es el tiempo característico del lazo.`},
{n:'Aclaramiento de una sustancia',f:r`C=\frac{\text{eliminado}}{\text{concentración}}`,d:'Volumen de plasma depurado por minuto.'}],
ejemplo:{t:'Cuánto sube la glucosa',p:[
r`Sin insulina, una comida subiría la glucosa $160\ud{mg/dL}$ sobre la basal. Con el lazo intacto sube $40$. ¿Qué ganancia tiene el lazo y qué subida habría con la mitad de ganancia?`,
{pasos:[
['Ganancia',r`$G=\frac{160-40}{40}=3$.`],
['Comprobación',r`$\frac{160}{1+3}=40$. Coherente.`],
['Con la mitad',r`$G=1,5$: $\frac{160}{2,5}=64\ud{mg/dL}$.`],
['Lectura',r`Perder la mitad de la ganancia no duplica el desvío, lo multiplica por $1,6$. Los lazos pierden eficacia despacio al principio y de golpe al final.`]]}],
fin:['En la diabetes tipo 2 la ganancia cae por resistencia a la insulina y el páncreas responde subiendo la señal, hasta que no puede. Por eso la enfermedad tarda años en manifestarse y luego se descompensa deprisa.'],
comprueba:[['(160-40)/40',3,''],['160/(1+3)',40,''],['160/(1+1.5)',64,'']]},
ejercicios:[
{nivel:'base',p:'El pH pasa de 7,40 a 7,10. ¿Cuántas veces más protones hay?',calc:'10^(7.4-7.1)',r:2,u:'',pista:'Es una escala logarítmica.',sol:r`$10^{0,3}=2$ veces más.`},
{nivel:'base',p:'Si el riñón filtra 180 L al día y devuelve el 99 %, ¿cuántos litros de orina salen?',calc:'180[L]*0.01',r:1.8,u:'L',pista:'Queda el 1 %.',sol:r`$1,8\ud{L}$ al día.`},
{nivel:'intermedio',p:'Sin lazo el desvío sería 12 °C y con lazo queda en 0,4 °C. ¿Qué ganancia tiene?',calc:'(12-0.4)/0.4',r:29,u:'',pista:r`$G=\frac{D_0-D}{D}$.`,sol:r`$G=29$: el lazo térmico es de los más finos.`},
{nivel:'intermedio',p:'Un lazo con τ de 45 s parte de un desvío de 20 mmHg equivalentes. ¿Cuánto queda a los 90 s, en las mismas unidades?',calc:'20*exp(-90/45)',r:2.71,u:'',pista:'Son dos constantes de tiempo.',sol:r`$20e^{-2}=2,71$: queda el $13,5\ud{\%}$.`},
{nivel:'carrera',p:'Con una ganancia de 9 y una perturbación que daría 50 unidades, ¿cuánto desvío queda?',calc:'50/(1+9)',r:5,u:'',pista:r`$\frac{D_0}{1+G}$.`,sol:r`$5$ unidades, el $10\ud{\%}$.`},
{nivel:'carrera',p:'La bomba de sodio gasta el 20 % de un metabolismo basal de 1600 kcal diarias. ¿Cuántas kcal son?',calc:'1600*0.2',r:320,u:'',pista:'Calcula el porcentaje.',sol:r`$320$ kcal al día solo en mantener los gradientes iónicos.`}],
errores:[
['Creer que la homeostasis es inmovilidad','Es corrección continua: las variables oscilan dentro de un margen.'],
['Pensar que la realimentación positiva es un fallo','Existe en el parto o la coagulación, pero siempre con un final.'],
['Suponer que un lazo corrige el desvío del todo','Un lazo proporcional necesita error para actuar.']],
test:[
['base','¿Qué es el medio interno?',['El líquido que baña las células del cuerpo y que se mantiene constante','El contenido del tubo digestivo, que también queda dentro del cuerpo','El citoplasma de cada célula del organismo'],0,'Lo describió Claude Bernard.'],
['base','¿Cuál es el pH normal de la sangre arterial?',['Alrededor de 7,00, el del agua pura','Alrededor de 7,40, en un margen muy estrecho','Alrededor de 6,80, ligeramente ácido como el citoplasma'],1,'De 7,35 a 7,45.'],
['base','¿Qué hace un efector en un lazo homeostático?',['Compara el valor medido con la referencia que tiene establecida','Mide el valor actual de la variable regulada','Ejecuta la corrección, como un músculo o una glándula'],2,'Recibe la orden del integrador.'],
['intermedio','¿Qué tienen en común el parto y la coagulación?',['Los dos usan realimentación positiva, que se amplifica y termina','Los dos mantienen una variable en su valor de referencia durante toda la vida','Los dos dependen del riñón como integrador principal'],0,'El lazo se rompe al acabar.'],
['intermedio','¿Por qué tiritas con fiebre a 38 grados?',['Porque el cuerpo ha perdido el control de la temperatura','Porque el hipotálamo ha subido su punto de ajuste y defiende el nuevo valor','Porque los vasos de la piel ya no pueden contraerse más de lo que ya lo están'],1,'No es un fallo, es un cambio de referencia.'],
['intermedio','¿Qué es la regulación anticipatoria?',['Corregir el desvío antes de que el sensor lo note, por ejemplo al empezar a correr','Un lazo de ganancia infinita que no deja ningún error residual en la variable','La regulación que hacen solo las plantas'],0,'También se llama alostasis.'],
['carrera','¿Qué desvío queda con una ganancia de 9?',['Ninguno, porque el lazo corrige del todo','El mismo que sin lazo, pero más despacio','La décima parte del que habría sin lazo'],2,r`$\frac{D_0}{1+G}$.`],
['carrera','¿Por qué fija el riñón la presión arterial a largo plazo?',['Porque puede cambiar el volumen de líquido sin límite hasta corregir el error','Porque tiene los barorreceptores más sensibles y rápidos de todo el cuerpo humano','Porque produce todas las hormonas vasoconstrictoras'],0,'Es el argumento de Guyton.'],
['carrera','¿Qué produce la respiración de Cheyne-Stokes?',['Una pérdida total de la sensibilidad al dióxido de carbono','Un fallo del músculo diafragma por falta de oxígeno','Un lazo con ganancia alta y retardo largo, que oscila'],2,'La sangre tarda en llegar a los sensores.']],
resumen:['La homeostasis mantiene el medio interno dentro de un margen estrecho.','Todo lazo tiene sensor, integrador y efector.','La realimentación negativa corrige y la positiva amplifica hasta un final.','Un lazo proporcional deja un error residual, y los retardos lo hacen oscilar.'],
fuentes:[BIO('33.3','Homeostasis','33-3-homeostasis'),BIO('33.1','Animal Form and Function','33-1-animal-form-and-function')]
})

ampliar('B11.02',{
minutos:55,
pregunta:'¿Cómo manda una glándula una orden a un órgano que está a medio metro?',
clave:r`Echando la señal a la sangre y dejando que la reciba solo quien tiene el receptor. Una **hormona** llega a todas las células y actúa en las que la reconocen. Eso permite coordinar el cuerpo entero con muy poca sustancia, a costa de tardar más que un nervio. El sistema está organizado en ejes con realimentación negativa: el hipotálamo manda a la hipófisis, esta a la glándula, y el producto final frena a los dos de arriba.`,
objetivos:['Clasificar las hormonas por su naturaleza química.','Explicar los dos tipos de receptor y sus tiempos.','Describir los ejes hipotálamo-hipófisis y su realimentación.','Calcular concentraciones, semividas y respuestas a dosis.'],
requiere:['B11.01','B02.07'],
abre:['B11.08','B11.12'],
matematicas:[
{t:'Desaparecer de la sangre',p:[
r`Si una hormona se elimina con semivida $t_{1/2}$, su concentración cae como $C=C_0\left(\frac12\right)^{t/t_{1/2}}$.`]},
{nivel:'intermedio',t:'Curva de unión',p:[
r`La fracción de receptores ocupados es $\frac{C}{K_d+C}$, una curva que satura. Con $C=K_d$ está ocupada la mitad.`]}],
niveles:{
base:[
{t:'Dos familias de hormonas',p:[
{tabla:{cab:['','Hidrosolubles','Liposolubles'],filas:[['Ejemplos','Insulina, adrenalina, hormona del crecimiento','Testosterona, estradiol, cortisol, tiroideas'],['Naturaleza','Péptidos y derivados de aminoácidos','Esteroides y hormonas tiroideas'],['Dónde está el receptor','En la membrana','Dentro de la célula'],['Qué hace','Cambia la actividad de proteínas ya presentes','Cambia qué genes se transcriben'],['Cuánto tarda','Segundos o minutos','Horas o días'],['Viaja en sangre','Libre','Unida a proteínas transportadoras']]}},
'La diferencia de tiempos se nota en la práctica: la adrenalina actúa antes de que te des cuenta, el cortisol tarda una hora, y las tiroideas cambian el metabolismo durante semanas.']},
{t:'El eje de mando',p:[
{pasos:[
['Hipotálamo','Libera una hormona liberadora a un sistema de vasos muy corto.'],
['Hipófisis anterior','Responde liberando una hormona estimulante a la sangre general.'],
['Glándula diana','Tiroides, corteza suprarrenal o gónada, que produce la hormona final.'],
['Realimentación','La hormona final frena al hipotálamo y a la hipófisis.']]},
{tabla:{cab:['Eje','Hipófisis','Glándula','Producto'],filas:[['Tiroideo','TSH','Tiroides','T4 y T3'],['Suprarrenal','ACTH','Corteza suprarrenal','Cortisol'],['Gonadal','LH y FSH','Ovario o testículo','Estradiol, progesterona, testosterona'],['Crecimiento','GH','Hígado','IGF-1']]}},
'Por eso un análisis mide dos pisos a la vez. Si la T4 está baja y la TSH alta, el problema está en la tiroides; si las dos están bajas, está arriba, en la hipófisis o el hipotálamo.']}],
intermedio:[
{t:'Glándulas y mensajes',p:[
{tabla:{cab:['Hormona','De dónde','Qué hace'],filas:[['Insulina','Páncreas','Mete glucosa en músculo y grasa, guarda'],['Glucagón','Páncreas','Saca glucosa del hígado'],['Cortisol','Suprarrenal','Sube la glucosa, frena la inflamación, responde al estrés'],['Aldosterona','Suprarrenal','Retiene sodio y agua'],['Hormona antidiurética','Hipófisis posterior','Concentra la orina'],['Paratohormona','Paratiroides','Sube el calcio en sangre'],['Tiroideas','Tiroides','Fijan el ritmo metabólico'],['Leptina','Tejido adiposo','Informa al cerebro de las reservas de grasa'],['Melatonina','Pineal','Señal de oscuridad']]}},
'La insulina y el glucagón son el ejemplo más limpio de par antagonista: los dos salen del mismo órgano, de células distintas, y se oponen.']},
{t:'Mucho efecto con muy poca cantidad',p:[
'Las hormonas circulan a concentraciones ridículas. La tiroxina está en el orden de 10⁻⁸ M y el estradiol en 10⁻¹⁰ M: unas pocas moléculas por célula. Funciona porque la señal se amplifica en cascada dentro de la célula.',
'Una molécula de adrenalina activa una proteína G, que activa una enzima, que fabrica miles de moléculas de AMP cíclico, que activan cientos de quinasas, que modifican miles de enzimas. La amplificación total puede ser de un millón.',
'Esa sensibilidad tiene un precio: los disruptores endocrinos, sustancias que imitan a una hormona, actúan a dosis muy pequeñas, porque el sistema está diseñado para responder a muy poco.']}],
carrera:[
{t:'Ocupación y respuesta',p:[
{f:r`\frac{R_{ocupados}}{R_{totales}}=\frac{C}{K_d+C}`},
r`La curva satura, así que doblar la concentración no dobla el efecto salvo en la parte baja. Además, muchas células tienen **receptores de reserva**: la respuesta máxima se alcanza con solo una fracción de receptores ocupados, lo que desplaza la curva de efecto a la izquierda de la de unión.`,
r`La regulación a la baja es el otro mecanismo importante: una exposición prolongada reduce el número de receptores. Eso explica la tolerancia a muchos fármacos, y la resistencia a la insulina en la obesidad.`]},
{t:'Pulsos y ritmos',p:[
r`Muchas hormonas no se liberan de forma continua, sino en pulsos, y la información está en la frecuencia. La GnRH pulsátil cada 90 minutos mantiene la función gonadal; la misma hormona administrada de forma continua la apaga, y ese hecho se usa en el tratamiento del cáncer de próstata.`,
{f:r`C=C_0\left(\tfrac12\right)^{t/t_{1/2}}`},
r`Las semividas van de minutos a días: la adrenalina dura segundos en plasma, la insulina unos $5\ud{min}$, el cortisol $80\ud{min}$, la tiroxina $7$ días. Por eso la tiroxina se toma una vez al día y la insulina hay que inyectarla varias veces o usar análogos de acción prolongada.`]},
{t:'Cuando el eje se rompe',p:[
{tabla:{cab:['Situación','Qué pasa'],filas:[['Hipotiroidismo primario','T4 baja y TSH alta: falla la glándula'],['Hipotiroidismo central','T4 baja y TSH baja o normal: falla la hipófisis'],['Síndrome de Cushing','Exceso de cortisol, por tumor o por tratamiento prolongado'],['Corticoides retirados de golpe','La suprarrenal está frenada y no responde: crisis'],['Diabetes tipo 1','Falta insulina por destrucción autoinmunitaria'],['Diabetes tipo 2','La insulina está, pero los tejidos responden mal']]}},
r`El caso de los corticoides es una consecuencia directa de la realimentación negativa: un tratamiento largo apaga el eje, y la glándula tarda semanas en recuperarse. Por eso se retiran poco a poco, y es una de las causas evitables de urgencia endocrina.`]}]},
formulas:[
{n:'Caída por semivida',f:r`C=C_0\left(\tfrac12\right)^{t/t_{1/2}}`,d:'Eliminación de primer orden.'},
{n:'Ocupación de receptores',f:r`\theta=\frac{C}{K_d+C}`,d:r`Con $C=K_d$ está ocupada la mitad.`},
{n:'Constante de eliminación',f:r`k=\frac{\ln 2}{t_{1/2}}`,d:'Fracción eliminada por unidad de tiempo.'},
{n:'Amplificación en cascada',f:r`A=\prod a_i`,d:'Cada paso multiplica.'}],
ejemplo:{t:'Cuánto dura una dosis',p:[
r`Se inyecta insulina hasta alcanzar $120\ud{pmol/L}$ en plasma. Su semivida es de $5\ud{min}$. ¿Qué queda a los $20\ud{min}$ y cuándo baja de $10\ud{pmol/L}$?`,
{pasos:[
['Semividas',r`$\frac{20}{5}=4$.`],
['Concentración',r`$120\cdot\left(\frac12\right)^4=7,5\ud{pmol/L}$.`],
['Cuándo baja de 10',r`$\frac{\ln(120/10)}{\ln 2}=3,58$ semividas, es decir, $17,9\ud{min}$.`],
['Lectura','Una inyección de insulina rápida deja de actuar en menos de media hora en sangre, aunque su efecto celular dura algo más.']]}],
fin:['Con la tiroxina, de 7 días de semivida, olvidar una dosis apenas cambia nada; con la insulina, olvidarla cambia todo en una hora.'],
comprueba:[['120*0.5^(20/5)',7.5,''],['ln(120/10)/ln(2)',3.58,''],['ln(120/10)/ln(2)*5',17.9,'']]},
ejercicios:[
{nivel:'base',p:'El cortisol tiene una semivida de 80 minutos. ¿Cuántas horas tardan en quedar la octava parte?',calc:'3*80[min]/(60[min])',r:4,u:'',pista:'Son tres semividas.',sol:r`$240\ud{min}$, es decir, $4$ horas.`},
{nivel:'base',p:'La adrenalina tarda 5 s en actuar y el cortisol 60 min. ¿Cuántas veces más tarda el cortisol?',calc:'60[min]/(5[s])',r:720,u:'',pista:'Pasa los minutos a segundos.',sol:r`$720$ veces más: una cambia proteínas y la otra cambia genes.`},
{nivel:'intermedio',p:'Con Kd = 2 nM y una concentración de 6 nM, ¿qué porcentaje de receptores está ocupado?',calc:'6/(2+6)',r:75,u:'%',pista:r`$\frac{C}{K_d+C}$.`,sol:r`$75\ud{\%}$.`},
{nivel:'intermedio',p:'Una cascada amplifica 10, luego 200 y luego 50 veces. ¿Cuál es la amplificación total?',calc:'10*200*50',r:100000,u:'',pista:'Multiplica los pasos.',sol:r`$100\,000$ veces, es decir, $10^5$.`},
{nivel:'carrera',p:'La tiroxina tiene una semivida de 7 días. ¿Qué porcentaje de la dosis queda a los 14 días?',calc:'0.5^2',r:25,u:'%',pista:'Dos semividas.',sol:r`$25\ud{\%}$. Por eso sus ajustes de dosis se valoran a las seis semanas.`},
{nivel:'carrera',p:'Con una semivida de 5 min, ¿qué fracción por minuto se elimina?',calc:'ln(2)/5',r:0.139,u:'',pista:r`$k=\frac{\ln2}{t_{1/2}}$.`,sol:r`$0,139$ por minuto, casi el $14\ud{\%}$ cada minuto.`}],
errores:[
['Creer que una hormona solo llega a su órgano diana','Llega a todos: solo responden los que tienen receptor.'],
['Confundir hipotiroidismo primario y central','Hay que mirar la TSH además de la T4.'],
['Retirar de golpe un tratamiento largo con corticoides','El eje está frenado y la suprarrenal no responde.']],
test:[
['base','¿Dónde está el receptor de una hormona esteroidea?',['En la membrana de la célula diana','Dentro de la célula, porque la hormona atraviesa la membrana','En la sangre, unido a la proteína transportadora que la lleva al tejido'],1,'Cambia la transcripción.'],
['base','¿Qué par de hormonas se opone en el control de la glucosa?',['Insulina y glucagón','Cortisol y aldosterona','Tiroxina y melatonina'],0,'Las dos salen del páncreas.'],
['base','¿Qué hormona concentra la orina?',['La paratohormona producida por las glándulas paratiroides','La leptina del tejido adiposo','La hormona antidiurética de la hipófisis posterior'],2,'Ahorra agua.'],
['intermedio','¿Qué indica una TSH alta con T4 baja?',['Que el fallo está en la propia tiroides','Que el fallo está en la hipófisis o el hipotálamo','Que hay exceso de hormona tiroidea'],0,'La hipófisis estimula y no obtiene respuesta.'],
['intermedio','¿Por qué bastan concentraciones tan bajas de hormona?',['Porque las células son muy pequeñas','Porque la señal se amplifica en cascada dentro de la célula','Porque las hormonas no se eliminan nunca del plasma sanguíneo una vez liberadas'],1,'Hasta un millón de veces.'],
['intermedio','¿Por qué actúa antes la adrenalina que el cortisol?',['Porque circula en una concentración mucho mayor que la del cortisol en plasma','Porque su semivida en plasma es mucho más larga','Porque modifica proteínas ya presentes en vez de cambiar la transcripción'],2,'Segundos frente a horas.'],
['carrera','¿Qué son los receptores de reserva?',['Receptores inactivos que nunca llegan a unirse a nada','Los que quedan libres cuando la respuesta máxima ya se ha alcanzado','Receptores que la célula fabrica solo cuando hay una urgencia metabólica'],1,'Desplazan la curva de efecto.'],
['carrera','¿Qué pasa si la GnRH se administra de forma continua en vez de en pulsos?',['Se apaga la función gonadal en vez de mantenerse','Se multiplica por dos la producción de hormonas sexuales','No cambia nada, porque lo que importa es la dosis total'],0,'Se usa en el cáncer de próstata.'],
['carrera','¿Por qué se retiran poco a poco los corticoides?',['Porque su semivida en plasma es demasiado corta para poder parar de golpe','Porque provocan hipoglucemia si se suspenden rápido','Porque el eje está frenado y la suprarrenal tarda semanas en responder'],2,'Puede haber una crisis.']],
resumen:['Las hormonas llegan a todo el cuerpo y actúan donde hay receptor.','Las hidrosolubles actúan rápido y las liposolubles, cambiando genes.','Los ejes hipotálamo-hipófisis se regulan por realimentación negativa.','La respuesta satura, se amplifica y se adapta bajando receptores.'],
fuentes:[ANA('17.1','An Overview of the Endocrine System','17-1-an-overview-of-the-endocrine-system'),ANA('17.2','Hormones','17-2-hormones'),BIO('37.4','Regulation of Hormone Production','37-4-regulation-of-hormone-production')]
})

ampliar('B11.03',{
minutos:55,
pregunta:'¿Cómo se acorta un músculo si sus piezas no cambian de longitud?',
clave:r`Deslizándose unas sobre otras. El sarcómero no encoge sus filamentos: los de actina y los de miosina se solapan más. La miosina va tirando con pequeños golpes de remo, cada uno alimentado por una molécula de ATP, y el calcio es el interruptor que permite que el remo agarre. Por eso una contracción cuesta ATP, y también cuesta ATP soltarse.`,
objetivos:['Describir la estructura del sarcómero y la teoría del deslizamiento.','Explicar el acoplamiento entre excitación y contracción.','Distinguir los tipos de fibra y los tres sistemas energéticos.','Calcular fuerzas, trabajos y potencias musculares.'],
requiere:['B03.03','B11.01'],
abre:['B11.04','B11.12'],
matematicas:[
{t:'Fuerza por sección',p:[
r`La fuerza que da un músculo es proporcional a su sección transversal, no a su volumen: unos $30\ud{N}$ por centímetro cuadrado en el humano.`]},
{nivel:'intermedio',t:'Palancas que pierden fuerza',p:[
r`Si el tendón se inserta a $4\ud{cm}$ del codo y la mano está a $32\ud{cm}$, la ventaja mecánica es $\frac{4}{32}=0,125$: el músculo tira ocho veces más fuerte que lo que levantas.`]}],
niveles:{
base:[
{t:'La unidad que se repite',p:[
{figura:esquema({alto:200,titulo:'Un sarcómero, de disco Z a disco Z',piezas:[
['linea',60,40,60,160],['linea',440,40,440,160],['texto',60,178,'disco Z'],['texto',440,178,'disco Z'],
['linea',60,70,230,70],['linea',60,130,230,130],
['linea',440,70,270,70],['linea',440,130,270,130],
['trazo','M150 88h200v24H150z',{relleno:'#c9d6ea'}],
['texto',250,80,'miosina'],['texto',110,60,'actina'],
['flecha',230,150,270,150,'se solapan más']]}),pie:'Al contraerse, los discos Z se acercan y los filamentos se solapan más, pero ninguno cambia de longitud.'},
'Un músculo está hecho de fibras, cada fibra de miofibrillas y cada miofibrilla de sarcómeros en serie, unos 2,2 μm en reposo. En un bíceps hay del orden de cien mil sarcómeros en fila.',
'La miosina tiene cabezas que se unen a la actina, giran, tiran unos 10 nm y se sueltan al unir una molécula nueva de ATP. Miles de cabezas lo hacen de forma desacompasada, y por eso la fuerza es continua y no a tirones.']},
{t:'El calcio da la orden',p:[
{pasos:[
['Impulso nervioso','La motoneurona libera acetilcolina en la placa motora.'],
['Despolarización','La fibra se despolariza y el potencial entra por los túbulos T.'],
['Calcio fuera','El retículo sarcoplásmico libera calcio al citoplasma.'],
['Desbloqueo','El calcio mueve la tropomiosina y deja libres los sitios de la actina.'],
['Contracción','Las cabezas de miosina reman mientras haya calcio y ATP.'],
['Relajación','Una bomba devuelve el calcio al retículo, gastando ATP.']]},
'Sin ATP las cabezas no se sueltan: eso es el rigor mortis, que aparece unas horas tras la muerte y desaparece cuando las proteínas se degradan.']}],
intermedio:[
{t:'Tipos de fibra',p:[
{tabla:{cab:['','Tipo I, lenta','Tipo IIa','Tipo IIx, rápida'],filas:[['Energía','Aeróbica','Mixta','Anaeróbica'],['Mitocondrias','Muchas','Bastantes','Pocas'],['Fatiga','Muy resistente','Intermedia','Se fatiga pronto'],['Color','Rojo, por la mioglobina','Rojo','Pálido'],['Para qué','Postura, carrera larga','Media distancia','Esprint y salto']]}},
'La pechuga del pollo es blanca y su muslo oscuro por la misma razón: el ave anda todo el día y vuela a ráfagas. Los maratonianos de élite tienen más del 80 % de fibras lentas en el gemelo, y los velocistas, lo contrario.',
'El entrenamiento cambia el tamaño y las propiedades de las fibras, y puede convertir IIx en IIa, pero cambiar el reparto entre lentas y rápidas es mucho más difícil.']},
{t:'Graduar la fuerza',p:[
'Una fibra se contrae con todo lo que tiene, así que la fuerza del músculo se gradúa de dos maneras: reclutando más unidades motoras y aumentando la frecuencia de los impulsos hasta que las sacudidas se funden en una contracción sostenida.',
'Las unidades motoras se reclutan de menor a mayor, lo que permite un control fino en fuerzas pequeñas. En el ojo una motoneurona controla unas pocas fibras; en el glúteo, más de mil.',
{tabla:{cab:['Tipo de contracción','Qué pasa'],filas:[['Isométrica','El músculo tira pero no cambia de longitud'],['Concéntrica','Se acorta y levanta la carga'],['Excéntrica','Se alarga frenando la carga, con más fuerza y menos gasto']]}}]}],
carrera:[
{t:'Fuerza, longitud y velocidad',p:[
r`La fuerza depende de cuánto se solapan los filamentos: hay un óptimo en torno a $2,2\ud{μm}$ de sarcómero y cae a los lados. Y depende de la velocidad: cuanto más rápido se acorta, menos fuerza hace, según la relación de Hill`,
{f:r`(F+a)(v+b)=(F_0+a)b`},
{figura:grafica({x:[0,10],y:[0,120],ejeX:'velocidad de acortamiento (cm/s)',ejeY:'fuerza (%)',titulo:'Relación fuerza-velocidad de Hill',series:[{f:v=>100*(1-v/10)/(1+3*v/10)},{f:v=>100*(1-v/10)/(1+3*v/10)*v/10*10,nombre:'potencia relativa',raya:true}]}),pie:'La fuerza máxima es en estático y la potencia máxima, a un tercio de la velocidad máxima. Por eso las bicicletas tienen marchas.'},
r`La potencia es el producto de fuerza por velocidad, así que es nula en los dos extremos y máxima en medio, en torno al $30\ud{\%}$ de la velocidad máxima y el $30\ud{\%}$ de la fuerza máxima.`]},
{t:'De dónde sale el ATP',p:[
{tabla:{cab:['Sistema','Dura','Potencia'],filas:[['ATP y fosfocreatina','De 5 a 10 s','Máxima'],['Glucólisis anaeróbica','De 30 s a 2 min','Alta, con acidosis'],['Oxidativo','Indefinido','Limitado por el oxígeno']]}},
r`El músculo guarda muy poco ATP, lo justo para un par de segundos. La fosfocreatina lo repone al instante, la glucólisis toma el relevo y el sistema oxidativo sostiene el esfuerzo largo ([[B03.07]]).`,
r`El ardor del esfuerzo intenso no lo causa el lactato, que es un combustible que otros tejidos usan, sino la acumulación de protones y de fosfato asociada a la glucólisis rápida. La idea de que el lactato produce las agujetas lleva décadas desmentida: las agujetas son microlesiones por contracción excéntrica.`]},
{t:'Músculo liso y cardiaco',p:[
{tabla:{cab:['','Esquelético','Cardiaco','Liso'],filas:[['Control','Voluntario','Automático','Involuntario'],['Aspecto','Estriado','Estriado','Sin estrías'],['Células','Multinucleadas y largas','Ramificadas, unidas por discos','Fusiformes'],['Calcio','Del retículo','Del exterior y del retículo','Sobre todo del exterior'],['Fatiga','Sí','No','Muy poca']]}},
r`El músculo liso gasta mucho menos: mantiene tensión durante horas con una fracción del ATP, porque sus cabezas de miosina permanecen unidas más tiempo en cada ciclo. Eso importa en las arterias, que están contraídas toda la vida.`]}]},
formulas:[
{n:'Fuerza por sección',f:r`F=\sigma A`,d:r`Con $\sigma\approx30\ud{N/cm^2}$.`},
{n:'Ventaja mecánica',f:r`VM=\frac{d_m}{d_c}`,d:'Distancia de inserción entre distancia de la carga. Casi siempre menor que uno.'},
{n:'Trabajo',f:r`W=F\,d`,d:'Fuerza por desplazamiento.'},
{n:'Relación de Hill',f:r`(F+a)(v+b)=(F_0+a)b`,d:'Más velocidad, menos fuerza.'}],
ejemplo:{t:'Cuánto tira el bíceps',p:[
r`Sostienes $10\ud{kg}$ en la mano, a $32\ud{cm}$ del codo. El bíceps se inserta a $4\ud{cm}$. ¿Qué fuerza hace y qué sección necesita?`,
{pasos:[
['Momento de la carga',r`$10\cdot9,81\cdot0,32=31,4\ud{N\,m}$.`],
['Fuerza del músculo',r`$\frac{31,4}{0,04}=785\ud{N}$, unos $80\ud{kg}$ de tirón.`],
['Sección mínima',r`$\frac{785}{30}=26\ud{cm^2}$, coherente con un bíceps entrenado.`],
['Por qué','La palanca pierde fuerza y gana velocidad: la mano se mueve ocho veces más rápido que el punto de inserción.']]}],
fin:['Ese diseño se repite en el cuerpo: casi todas las palancas musculares pierden fuerza para ganar recorrido y velocidad, que es lo que más sirve para moverse.'],
comprueba:[['10[kg]*9.81[m/s^2]*0.32[m]',31.4,'N*m'],['10[kg]*9.81[m/s^2]*0.32[m]/(0.04[m])',785,'N'],['785[N]/(30[N/cm^2])',26.2,'cm^2']]},
ejercicios:[
{nivel:'base',p:'Un músculo tiene 12 cm² de sección. ¿Cuántos newtons puede hacer a 30 N/cm²?',calc:'12[cm^2]*30[N/cm^2]',r:360,u:'N',pista:'Multiplica.',sol:r`$360\ud{N}$, unos $37\ud{kg}$.`},
{nivel:'base',p:'Un sarcómero mide 2,2 μm. ¿Cuántos caben en un músculo de 22 cm?',calc:'22[cm]/(2.2[μm])',r:100000,u:'',pista:'Divide, con las mismas unidades.',sol:r`$100\,000$ sarcómeros en serie.`},
{nivel:'intermedio',p:'El tendón se inserta a 5 cm y la carga está a 30 cm. ¿Cuántas veces más fuerza hace el músculo?',calc:'30[cm]/(5[cm])',r:6,u:'',pista:'Es el cociente de distancias.',sol:r`$6$ veces más.`},
{nivel:'intermedio',p:'Levantas 20 kg a 1,5 m de altura. ¿Cuántos julios de trabajo haces?',calc:'20[kg]*9.81[m/s^2]*1.5[m]',r:294,u:'J',pista:r`$W=mgh$.`,sol:r`$294\ud{J}$, y con un rendimiento del 25 % tu cuerpo gasta unos $1180\ud{J}$.`},
{nivel:'carrera',p:'Si la potencia máxima está al 30 % de la fuerza máxima y al 30 % de la velocidad máxima, ¿qué fracción del producto F₀v₀ es?',calc:'0.3*0.3',r:9,u:'%',pista:'Multiplica las dos fracciones.',sol:r`Un $9\ud{\%}$ de $F_0v_0$, que es el valor típico medido en músculo aislado.`},
{nivel:'carrera',p:'Un músculo desarrolla 500 W durante 8 s con un rendimiento del 25 %. ¿Cuántos kJ de energía química gasta?',calc:'500[W]*8[s]/0.25',r:16,u:'kJ',pista:'Divide entre el rendimiento.',sol:r`$16\ud{kJ}$: tres cuartas partes se van en calor.`}],
errores:[
['Creer que los filamentos se acortan','Se deslizan: el sarcómero se acorta porque se solapan más.'],
['Pensar que el ATP solo sirve para contraer','También hace falta para soltar la miosina y para recoger el calcio.'],
['Culpar al lactato de las agujetas','Son microlesiones de la contracción excéntrica.']],
test:[
['base','¿Qué ocurre al contraerse un sarcómero?',['Los filamentos de actina se acortan por dentro al contraerse','Los filamentos se deslizan y se solapan más','Los discos Z se separan entre sí'],1,'Es la teoría del deslizamiento.'],
['base','¿Qué desbloquea los sitios de unión de la actina?',['El calcio, que desplaza la tropomiosina','El sodio que entra por los túbulos T de la fibra muscular','El ATP unido a la cabeza de miosina'],0,'Sale del retículo sarcoplásmico.'],
['base','¿Qué es el rigor mortis?',['La acumulación de lactato en el músculo en las horas tras la muerte','La contracción por exceso de calcio en el citoplasma','Las cabezas de miosina que no se sueltan por falta de ATP'],2,'Desaparece al degradarse las proteínas.'],
['intermedio','¿Qué caracteriza a una fibra de tipo I?',['Es lenta, muy resistente y rica en mitocondrias','Es rápida, pálida y se fatiga enseguida en cualquier esfuerzo','Es la única que se puede entrenar'],0,'Sirve para la postura y la carrera larga.'],
['intermedio','¿Cómo se gradúa la fuerza de un músculo?',['Contrayendo cada fibra con más o menos intensidad según la orden','Reclutando más unidades motoras y subiendo la frecuencia','Cambiando la longitud de los filamentos de actina'],1,'Las fibras son de todo o nada.'],
['intermedio','¿Qué contracción hace más fuerza con menos gasto?',['La isométrica, que tira sin cambiar de longitud','La concéntrica, acortándose','La excéntrica, alargándose mientras frena'],2,'Y es la que produce agujetas.'],
['carrera','¿Dónde está la potencia máxima de un músculo?',['A un tercio aproximadamente de la velocidad máxima','En contracción estática, cuando la fuerza es la máxima posible','A la velocidad máxima de acortamiento'],0,'Por eso las bicicletas tienen marchas.'],
['carrera','¿Qué sistema energético sostiene un esfuerzo de 8 segundos?',['El oxidativo, porque es con diferencia el más potente de los tres','El ATP y la fosfocreatina ya almacenados en el músculo','La glucólisis anaeróbica con producción de lactato'],1,'Dura de 5 a 10 s.'],
['carrera','¿Por qué gasta tan poco el músculo liso?',['Porque no necesita calcio para contraerse','Porque tiene muchísimas más mitocondrias por célula que el esquelético','Porque sus cabezas de miosina pasan más tiempo unidas en cada ciclo'],2,'Mantiene tensión durante horas.']],
resumen:['El sarcómero se acorta porque los filamentos se deslizan.','El calcio es el interruptor y el ATP mueve y suelta la miosina.','Las fibras lentas resisten y las rápidas dan potencia.','Fuerza y velocidad se compensan, y la potencia máxima está en medio.'],
fuentes:[ANA('10.3','Muscle Fiber Contraction and Relaxation','10-3-muscle-fiber-contraction-and-relaxation'),ANA('10.5','Types of Muscle Fibers','10-5-types-of-muscle-fibers'),ANA('10.2','Skeletal Muscle','10-2-skeletal-muscle')]
})

ampliar('B11.04',{
minutos:55,
pregunta:'¿Por qué late el corazón aunque le cortes todos los nervios?',
clave:r`Porque tiene su propio marcapasos. Unas células del nódulo sinusal se despolarizan solas y marcan el ritmo; los nervios solo lo aceleran o lo frenan. El corazón es una bomba doble con un truco notable: cuanta más sangre le llega, con más fuerza bombea, sin que nadie se lo ordene. Ese ajuste automático mantiene igualados los dos circuitos durante toda la vida.`,
objetivos:['Describir el circuito doble y el ciclo cardiaco.','Explicar el automatismo y el sistema de conducción.','Aplicar la ley de Frank-Starling y el gasto cardiaco.','Calcular gasto, fracción de eyección, presiones y resistencias.'],
requiere:['B11.03','B11.01'],
abre:['B11.05','B11.06'],
matematicas:[
{t:'Caudal y bomba',p:[
r`El gasto cardiaco es $Q=VS\cdot FC$: volumen de cada latido por latidos por minuto. Con $70\ud{mL}$ y $70$ latidos salen $4,9\ud{L/min}$.`]},
{nivel:'intermedio',t:'La ley de Poiseuille',p:[
r`La resistencia de un tubo va con la cuarta potencia del radio: $R\propto\frac{1}{r^4}$. Estrechar un vaso un $20\ud{\%}$ más que duplica su resistencia.`]}],
niveles:{
base:[
{t:'Dos circuitos en serie',p:[
{pasos:[
['Aurícula derecha','Recibe la sangre del cuerpo, pobre en oxígeno.'],
['Ventrículo derecho','La manda al pulmón a baja presión.'],
['Aurícula izquierda','Recibe la sangre oxigenada del pulmón.'],
['Ventrículo izquierdo','La manda a todo el cuerpo a alta presión.']]},
'Los dos ventrículos bombean exactamente lo mismo, aunque el izquierdo tenga una pared tres veces más gruesa: el circuito pulmonar es corto y de baja resistencia, el sistémico es largo y resistente.',
{tabla:{cab:['','Presión sistólica','Presión diastólica'],filas:[['Arteria aorta','120 mmHg','80 mmHg'],['Arteria pulmonar','25 mmHg','10 mmHg'],['Capilar','35 mmHg en la entrada','15 mmHg en la salida']]}},
'La presión se mide por tradición en milímetros de mercurio. En unidades del sistema internacional, 120 mmHg son 16 kPa.']},
{t:'El ciclo de un latido',p:[
{tabla:{cab:['Fase','Qué pasa','Duración'],filas:[['Llenado','Las válvulas de entrada abiertas, el ventrículo se llena','0,5 s'],['Contracción isovolumétrica','Todo cerrado, sube la presión','0,05 s'],['Eyección','Se abren las válvulas de salida y sale la sangre','0,3 s'],['Relajación isovolumétrica','Todo cerrado, baja la presión','0,08 s']]}},
'El ruido del corazón no lo hace la sangre ni el músculo, sino las válvulas al cerrarse. El primero, grave, es el cierre de las válvulas entre aurícula y ventrículo; el segundo, seco, el de las de salida.']}],
intermedio:[
{t:'El marcapasos y la conducción',p:[
{pasos:[
['Nódulo sinusal','En la aurícula derecha, se despolariza solo unas 70 veces por minuto.'],
['Aurículas','Se contraen y terminan de llenar los ventrículos.'],
['Nódulo auriculoventricular','Retrasa el impulso una décima de segundo, para que no se solapen.'],
['Haz de His y fibras de Purkinje','Reparten el impulso deprisa por todo el ventrículo.'],
['Ventrículos','Se contraen de abajo arriba, exprimiendo hacia las salidas.']]},
'Cada pieza tiene su propio ritmo de reserva, más lento: el nódulo auriculoventricular late a unos 45 por minuto y el ventrículo a 30. Si falla el de arriba, el de abajo toma el mando, más despacio.',
'El electrocardiograma registra esa secuencia desde la piel: una onda pequeña para las aurículas, un pico grande para los ventrículos y una onda final de recuperación.']},
{t:'Cuanta más entra, más sale',p:[
'La **ley de Frank-Starling** dice que cuanto más se llena el ventrículo, con más fuerza se contrae. La razón está en el sarcómero: estirado hasta su longitud óptima, hay más solapamiento útil y la sensibilidad al calcio aumenta.',
{figura:grafica({x:[0,160],y:[0,120],ejeX:'volumen al final del llenado (mL)',ejeY:'volumen expulsado (mL)',titulo:'La curva de Frank-Starling',series:[{f:v=>100*v/(v+60),nombre:'corazón sano'},{f:v=>55*v/(v+70),nombre:'corazón insuficiente',raya:true}]}),pie:'Un corazón insuficiente trabaja en una curva más baja: necesita mucho más llenado para expulsar lo mismo, y por eso se acumula líquido por detrás.'},
'Gracias a esta ley los dos ventrículos se igualan solos. Si el derecho manda un poco más, el izquierdo se llena más y expulsa más, sin que intervenga ningún nervio.']}],
carrera:[
{t:'Las cuentas de la bomba',p:[
{f:r`Q=VS\cdot FC,\qquad FE=\frac{VS}{V_{final}}`},
r`Una persona en reposo mueve unos $5\ud{L/min}$, todo su volumen de sangre cada minuto. En ejercicio máximo, un sedentario llega a $20\ud{L/min}$ y un ciclista de élite a $40$, sobre todo por volumen de latido, no por frecuencia.`,
r`La fracción de eyección normal está entre el $55$ y el $70\ud{\%}$: el ventrículo nunca se vacía del todo. Por debajo del $40\ud{\%}$ se habla de insuficiencia cardiaca con fracción reducida, que es uno de los pocos números que cambian el tratamiento de forma directa.`,
{f:r`PAM=PAD+\frac{PAS-PAD}{3}`},
r`La presión arterial media se acerca más a la diastólica que a la sistólica porque el corazón pasa más tiempo en diástole. Con $120$ y $80$ da $93\ud{mmHg}$.`]},
{t:'Resistencia y radio',p:[
{f:r`R=\frac{8\eta L}{\pi r^4},\qquad \Delta P=QR`},
r`La cuarta potencia lo domina todo: las arteriolas, con su capa de músculo liso, son las que reparten el flujo por el cuerpo, porque un pequeño cambio de radio cambia mucho la resistencia. El corazón solo pone el caudal total.`,
r`Por eso el ejercicio puede multiplicar por veinte el flujo a un músculo sin que la presión se dispare: las arteriolas de ese músculo se dilatan y las de otros territorios se contraen.`]},
{t:'Cuando la bomba falla',p:[
{tabla:{cab:['Problema','Qué ocurre'],filas:[['Infarto','Una arteria coronaria se ocluye y el músculo que riega muere en horas'],['Insuficiencia','El corazón no mantiene el gasto y se acumula líquido por detrás'],['Fibrilación auricular','Las aurículas no se contraen de forma coordinada y se forman coágulos'],['Estenosis valvular','La válvula no abre bien y el ventrículo trabaja contra más resistencia'],['Hipertensión','Mayor poscarga sostenida, que engruesa el ventrículo izquierdo']]}},
r`El corazón consume oxígeno en proporción al trabajo que hace, y se riega sobre todo en diástole, cuando está relajado. Por eso una taquicardia muy alta es peligrosa en quien tiene las coronarias estrechas: acorta justo el momento en que el corazón se alimenta.`]}]},
formulas:[
{n:'Gasto cardiaco',f:r`Q=VS\cdot FC`,d:'Volumen de latido por frecuencia.'},
{n:'Fracción de eyección',f:r`FE=\frac{VS}{V_{final}}`,d:'Normal entre el 55 y el 70 %.'},
{n:'Presión arterial media',f:r`PAM=PAD+\frac{PAS-PAD}{3}`,d:'Pondera la diástole, que dura más.'},
{n:'Resistencia de un vaso',f:r`R=\frac{8\eta L}{\pi r^4}`,d:'La cuarta potencia del radio manda.'}],
ejemplo:{t:'De reposo a esfuerzo',p:[
r`En reposo, una persona tiene $70\ud{mL}$ de volumen de latido y $65$ latidos por minuto, con un volumen final de llenado de $120\ud{mL}$. En ejercicio sube a $110\ud{mL}$ y $170$ latidos. Calcula el gasto en los dos casos y la fracción de eyección en reposo.`,
{pasos:[
['Reposo',r`$70\cdot65=4550\ud{mL/min}=4,55\ud{L/min}$.`],
['Ejercicio',r`$110\cdot170=18\,700\ud{mL/min}=18,7\ud{L/min}$.`],
['Aumento',r`$\frac{18,7}{4,55}=4,1$ veces.`],
['Fracción de eyección',r`$\frac{70}{120}=58\ud{\%}$.`]]}],
fin:['La frecuencia se multiplica por 2,6 y el volumen de latido solo por 1,6, pero ese segundo factor es el que distingue a un deportista entrenado, cuyo corazón es mayor y se llena más.'],
comprueba:[['70*65/1000',4.55,''],['110*170/1000',18.7,''],['70/120',58.3,'%']]},
ejercicios:[
{nivel:'base',p:'Con 75 mL por latido y 72 latidos por minuto, ¿cuántos litros por minuto bombea el corazón?',calc:'75*72/1000',r:5.4,u:'',pista:'Multiplica y pasa a litros.',sol:r`$5,4\ud{L/min}$.`},
{nivel:'base',p:'Con una presión de 120 y 80, ¿cuántos mmHg vale la presión media?',calc:'80+(120-80)/3',r:93.3,u:'',pista:'Añade un tercio de la diferencia a la diastólica.',sol:r`$93,3\ud{mmHg}$.`},
{nivel:'intermedio',p:'Un ventrículo se llena con 130 mL y expulsa 78. ¿Cuál es su fracción de eyección?',calc:'78/130',r:60,u:'%',pista:'Divide lo expulsado entre lo que había.',sol:r`$60\ud{\%}$, dentro de lo normal.`},
{nivel:'intermedio',p:'Una arteriola reduce su radio un 20 %. ¿Por cuánto se multiplica su resistencia?',calc:'1/0.8^4',r:2.44,u:'',pista:r`$R\propto r^{-4}$.`,sol:r`Por $2,44$: un cambio pequeño de radio cambia mucho el flujo.`},
{nivel:'carrera',p:'Un ciclista alcanza 40 L/min con 190 latidos por minuto. ¿Cuántos mL tiene su volumen de latido?',calc:'40*1000/190',r:211,u:'',pista:r`$VS=\frac{Q}{FC}$.`,sol:r`$211\ud{mL}$, el triple que en reposo de una persona corriente.`},
{nivel:'carrera',p:'Si el gasto es 5 L/min y la presión media 93 mmHg con 3 de presión venosa, ¿cuál es la resistencia en mmHg por litro y minuto?',calc:'(93-3)/5',r:18,u:'',pista:r`$R=\frac{\Delta P}{Q}$.`,sol:r`$18$ unidades, el valor típico de la resistencia periférica total.`}],
errores:[
['Creer que el corazón late porque se lo ordena el cerebro','El nódulo sinusal se despolariza solo; los nervios ajustan el ritmo.'],
['Pensar que el ventrículo izquierdo bombea más sangre','Bombea la misma, pero a mucha más presión.'],
['Suponer que el ruido del corazón lo hace el músculo','Lo hacen las válvulas al cerrarse.']],
test:[
['base','¿Qué marca el ritmo del corazón?',['El nódulo sinusal, que se despolariza por sí solo','El nervio vago, que envía un impulso por cada latido del corazón','La llegada de sangre a la aurícula derecha'],0,'Unas 70 veces por minuto.'],
['base','¿Qué produce los ruidos cardiacos?',['El roce de la sangre con las paredes de la aorta','El cierre de las válvulas del corazón','La contracción del músculo ventricular'],1,'Uno grave y otro seco.'],
['base','¿Qué ventrículo trabaja a más presión?',['Los dos bombean exactamente a la misma presión','El derecho, que manda al pulmón','El izquierdo, que manda a todo el cuerpo'],2,'Su pared es tres veces más gruesa.'],
['intermedio','¿Para qué sirve el retraso del nódulo auriculoventricular?',['Para que las aurículas terminen de llenar los ventrículos antes','Para reducir el consumo de oxígeno del músculo cardiaco en cada latido','Para impedir que el impulso vuelva hacia atrás'],0,'Una décima de segundo.'],
['intermedio','¿Qué dice la ley de Frank-Starling?',['Que la frecuencia sube cuando baja la presión arterial','Que cuanto más se llena el ventrículo, con más fuerza se contrae','Que el gasto cardiaco es constante en cualquier situación del organismo'],1,'Iguala los dos circuitos sola.'],
['intermedio','¿Qué pasa si falla el nódulo sinusal?',['El corazón se detiene de inmediato','Las aurículas siguen latiendo y los ventrículos se detienen','Otra zona toma el mando, a un ritmo más lento'],2,'El nódulo auriculoventricular late a unos 45.'],
['carrera','¿Cómo sube sobre todo el gasto en un deportista entrenado?',['Por un volumen de latido mucho mayor','Por una frecuencia cardiaca máxima mucho más alta','Por una fracción de eyección superior al cien por cien'],0,'Hasta 40 L/min.'],
['carrera','¿Por qué mandan las arteriolas en el reparto del flujo?',['Porque son las que están situadas más cerca de los capilares del tejido','Porque la resistencia depende de la cuarta potencia del radio','Porque reciben la sangre directamente de la aorta'],1,'Tienen músculo liso.'],
['carrera','¿Por qué es peligrosa una taquicardia alta con coronarias estrechas?',['Porque eleva demasiado la presión arterial sistólica en cada latido','Porque impide que las válvulas se cierren bien','Porque acorta la diástole, que es cuando se riega el corazón'],2,'Y el consumo sube a la vez.']],
resumen:['El corazón es una bomba doble con marcapasos propio.','El ciclo alterna llenado y eyección, y las válvulas hacen los ruidos.','Frank-Starling iguala solo los dos circuitos.','Las arteriolas reparten el flujo porque la resistencia va con el radio a la cuarta.'],
fuentes:[ANA('19.3','Cardiac Cycle','19-3-cardiac-cycle'),ANA('19.4','Cardiac Physiology','19-4-cardiac-physiology'),ANA('20.2','Blood Flow, Blood Pressure, and Resistance','20-2-blood-flow-blood-pressure-and-resistance')]
})

ampliar('B11.05',{
minutos:55,
pregunta:'¿Por qué te ahogas antes por exceso de dióxido de carbono que por falta de oxígeno?',
clave:r`Porque lo que mide tu cerebro es el dióxido de carbono, no el oxígeno. El $CO_2$ se convierte en ácido en la sangre, y el pH es la variable realmente vigilada. Respirar es, en el fondo, un sistema de control del pH que de paso trae oxígeno. Y el oxígeno no viaja disuelto: lo lleva la hemoglobina, con una curva de afinidad que suelta justo donde hace falta.`,
objetivos:['Describir la ventilación y el intercambio de gases.','Explicar la curva de la hemoglobina y sus desplazamientos.','Relacionar el CO₂ con el pH y el control de la respiración.','Calcular volúmenes, presiones parciales y contenidos de oxígeno.'],
requiere:['B11.04','B01.06'],
abre:['B11.06','B11.12'],
matematicas:[
{t:'Presiones parciales',p:[
r`Cada gas de una mezcla aporta una presión proporcional a su fracción: $P_i=x_iP$. El aire tiene un $21\ud{\%}$ de oxígeno, así que a nivel del mar su presión parcial es $0,21\cdot760=160\ud{mmHg}$.`]},
{nivel:'intermedio',t:'Una curva en S',p:[
r`La saturación de la hemoglobina sigue una curva sigmoidea que se ajusta bien con $S=\frac{P^n}{P^n+P_{50}^n}$, con $n\approx2,8$ y $P_{50}=26\ud{mmHg}$.`]}],
niveles:{
base:[
{t:'Mover aire',p:[
{tabla:{cab:['Volumen','Qué es','Valor típico'],filas:[['Corriente','Lo que entra en cada respiración tranquila','500 mL'],['Espacio muerto','Lo que se queda en las vías y no intercambia','150 mL'],['Capacidad vital','Del máximo al mínimo voluntario','4,5 L'],['Volumen residual','Lo que nunca sale','1,2 L'],['Ventilación por minuto','Corriente por frecuencia','6 L/min']]}},
'Respirar es un trabajo del diafragma: al bajar aumenta el volumen del tórax, la presión dentro baja y el aire entra. Espirar en reposo no cuesta nada, porque el pulmón y la caja torácica vuelven solos por elasticidad.',
'El espacio muerto explica por qué respirar rápido y superficial ventila mal: con 150 mL de espacio muerto, respiraciones de 250 mL desperdician más de la mitad del aire.']},
{t:'Una superficie enorme y finísima',p:[
'El pulmón tiene unos 300 millones de alvéolos y una superficie de intercambio de unos 70 m², el tamaño de un piso pequeño. La barrera entre el aire y la sangre mide menos de 1 μm, el grosor de un par de membranas.',
{tabla:{cab:['','Oxígeno','Dióxido de carbono'],filas:[['En el aire alveolar','100 mmHg','40 mmHg'],['En la sangre que llega','40 mmHg','46 mmHg'],['En la sangre que sale','100 mmHg','40 mmHg'],['Dirección','Del aire a la sangre','De la sangre al aire']]}},
'Los gases se mueven solos, por diferencia de presión parcial. No hay bombas: solo una superficie grande, una barrera delgada y una diferencia pequeña.']}],
intermedio:[
{t:'La curva de la hemoglobina',p:[
{figura:grafica({x:[0,100],y:[0,100],ejeX:'presión parcial de oxígeno (mmHg)',ejeY:'saturación (%)',titulo:'Curva de disociación de la hemoglobina',series:[{f:p=>100*p**2.8/(p**2.8+26**2.8),nombre:'normal'},{f:p=>100*p**2.8/(p**2.8+36**2.8),nombre:'desplazada a la derecha',raya:true}],marcas:[{x:100,y:97,texto:'pulmón'},{x:40,y:75,texto:'tejido'}]}),pie:'La forma en S es la clave: en el pulmón satura casi del todo y en el tejido suelta mucho con un cambio pequeño de presión.'},
'La curva se desplaza a la derecha, es decir, suelta más oxígeno, cuando hay más CO₂, más acidez, más temperatura o más 2,3-difosfoglicerato. Todo eso ocurre justo en un músculo que trabaja: el oxígeno se entrega donde se necesita, sin que nadie lo dirija.',
'Ese desplazamiento por el CO₂ y el pH se llama efecto Bohr, y es uno de los ejemplos más elegantes de regulación automática del cuerpo.']},
{t:'Llevar el dióxido de carbono',p:[
{tabla:{cab:['Forma','Proporción'],filas:[['Como bicarbonato en el plasma','Alrededor del 70 %'],['Unido a la hemoglobina','Alrededor del 23 %'],['Disuelto','Alrededor del 7 %']]}},
'La conversión a bicarbonato la hace la anhidrasa carbónica dentro del glóbulo rojo, una de las enzimas más rápidas que se conocen. Por eso el CO₂ y el pH están tan ligados:',
{f:r`CO_2+H_2O\rightleftharpoons H_2CO_3\rightleftharpoons HCO_3^-+H^+`},
'Hiperventilar baja el CO₂ y sube el pH, y de ahí los hormigueos y el mareo. Retener CO₂ lo baja. El pulmón es, junto con el riñón, el regulador del pH del cuerpo.']}],
carrera:[
{t:'Cuánto oxígeno lleva la sangre',p:[
{f:r`C_{O_2}=1,34\,[Hb]\,S+0,003\,P_{O_2}`},
r`Con $15\ud{g/dL}$ de hemoglobina y saturación del $97\ud{\%}$ salen unos $19,8\ud{mL}$ de oxígeno por decilitro. Disuelto solo van $0,3$: sin hemoglobina harían falta caudales imposibles.`,
r`El consumo en reposo es de unos $250\ud{mL/min}$ y el transporte, de $1000$: se extrae la cuarta parte. En ejercicio máximo el consumo llega a $3000$ o $5000\ud{mL/min}$ con extracción del $75\ud{\%}$ y gasto cardiaco multiplicado por cuatro o cinco.`,
{f:r`\dot VO_2=Q\,(C_a-C_v)`},
r`Esa es la ecuación de Fick, y explica por qué el consumo máximo de oxígeno depende sobre todo del corazón: la extracción tiene un techo, pero el gasto cardiaco se entrena.`]},
{t:'Quién controla la respiración',p:[
{tabla:{cab:['Sensor','Dónde','A qué responde'],filas:[['Quimiorreceptores centrales','Bulbo raquídeo','Al pH del líquido cefalorraquídeo, que refleja el CO₂'],['Quimiorreceptores periféricos','Carótida y aorta','Al oxígeno bajo, sobre todo por debajo de 60 mmHg'],['Receptores de estiramiento','Pulmón','A la distensión, para evitar la sobreinflación']]}},
r`Un aumento de $1\ud{mmHg}$ en el $CO_2$ arterial aumenta la ventilación un $20$ a $30\ud{\%}$. El oxígeno, en cambio, apenas influye hasta que cae mucho, y esa es la razón de que la apnea voluntaria se rompa por el ansia de respirar causada por el $CO_2$, no por falta de oxígeno.`,
r`De ahí un peligro real: hiperventilar antes de bucear retrasa el ansia de respirar sin añadir oxígeno apreciable, y puede producir un desmayo bajo el agua. Es la causa de muchos ahogamientos en apneístas experimentados.`]},
{t:'Altura y adaptación',p:[
r`A $5000\ud{m}$ la presión atmosférica es la mitad y la presión parcial de oxígeno también. La respuesta inmediata es hiperventilar, lo que baja el $CO_2$ y provoca una alcalosis que el riñón corrige en días eliminando bicarbonato.`,
r`A medio plazo sube el hematocrito y el 2,3-difosfoglicerato. Las poblaciones andinas tienen más hemoglobina; las tibetanas, en cambio, ventilan más y mantienen hemoglobina normal, una adaptación distinta y genéticamente documentada en el gen EPAS1, heredado en parte de los denisovanos ([[B05.10]]).`,
r`La curva en S vuelve a ser la protagonista: gracias a su meseta, una caída de la presión alveolar de $100$ a $70\ud{mmHg}$ apenas baja la saturación del $97$ al $93\ud{\%}$.`]}]},
formulas:[
{n:'Presión parcial',f:r`P_i=x_iP`,d:'Fracción del gas por presión total.'},
{n:'Saturación',f:r`S=\frac{P^n}{P^n+P_{50}^n}`,d:r`Con $n\approx2,8$ y $P_{50}=26\ud{mmHg}$.`},
{n:'Contenido de oxígeno',f:r`C=1,34\,[Hb]\,S+0,003P`,d:'En mL por decilitro.'},
{n:'Ecuación de Fick',f:r`\dot VO_2=Q(C_a-C_v)`,d:'Consumo igual a caudal por diferencia de contenido.'},
{n:'Ventilación alveolar',f:r`\dot V_A=(V_C-V_D)f`,d:'Descontando el espacio muerto.'}],
ejemplo:{t:'Profundo y lento, o rápido y corto',p:[
r`Dos personas ventilan $6\ud{L/min}$. Una respira $500\ud{mL}$ doce veces por minuto; la otra, $250\ud{mL}$ veinticuatro veces. El espacio muerto es de $150\ud{mL}$. ¿Cuánto aire llega de verdad a los alvéolos?`,
{pasos:[
['Primera',r`$(500-150)\cdot12=4200\ud{mL/min}$.`],
['Segunda',r`$(250-150)\cdot24=2400\ud{mL/min}$.`],
['Diferencia',r`La segunda ventila un $43\ud{\%}$ menos pese a mover el mismo aire.`],
['Lectura','El espacio muerto se paga en cada respiración, así que respirar hondo y despacio rinde mucho más.']]}],
fin:['Ese cálculo explica la respiración jadeante de un perro: mueve aire muy deprisa por las vías altas para perder calor, sin hiperventilar los alvéolos.'],
comprueba:[['(500-150)*12/1000',4.2,''],['(250-150)*24/1000',2.4,''],['1-2.4/4.2',42.9,'%']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos mmHg de presión parcial tiene el oxígeno a nivel del mar, con el 21 % y 760 mmHg?',calc:'0.21*760',r:160,u:'',pista:'Multiplica la fracción por la presión total.',sol:r`$160\ud{mmHg}$.`},
{nivel:'base',p:'Con 500 mL por respiración y 14 respiraciones por minuto, ¿cuántos litros por minuto se ventilan?',calc:'500*14/1000',r:7,u:'',pista:'Multiplica y pasa a litros.',sol:r`$7\ud{L/min}$.`},
{nivel:'intermedio',p:'Con 15 g/dL de hemoglobina y 97 % de saturación, ¿cuántos mL de oxígeno lleva un decilitro de sangre, contando solo la hemoglobina?',calc:'1.34*15*0.97',r:19.5,u:'',pista:r`$1,34\cdot[Hb]\cdot S$.`,sol:r`$19,5\ud{mL/dL}$, más $0,3$ disueltos.`},
{nivel:'intermedio',p:'A 5500 m la presión es 380 mmHg. ¿Cuántos mmHg de oxígeno hay en el aire inspirado seco?',calc:'0.21*380',r:79.8,u:'',pista:'La fracción no cambia con la altura.',sol:r`$79,8\ud{mmHg}$: la mitad que al nivel del mar.`},
{nivel:'carrera',p:'Con un gasto de 25 L/min y una diferencia arteriovenosa de 150 mL por litro, ¿cuántos mL por minuto de oxígeno se consumen?',calc:'25*150',r:3750,u:'',pista:'Ecuación de Fick.',sol:r`$3750\ud{mL/min}$, un consumo de deportista bien entrenado.`},
{nivel:'carrera',p:'Con P50 de 26 mmHg y n = 2,8, ¿qué saturación porcentual hay a 40 mmHg?',calc:'40^2.8/(40^2.8+26^2.8)',r:76.96,u:'%',pista:'Aplica la fórmula de la curva.',sol:r`$76,96\ud{\%}$, cerca del $75\ud{\%}$ típico de la sangre venosa mixta.`}],
errores:[
['Creer que respiras porque te falta oxígeno','El estímulo principal es el CO₂ y el pH.'],
['Pensar que el oxígeno viaja disuelto','Disuelto va el 1,5 %; el resto lo lleva la hemoglobina.'],
['Suponer que respirar rápido y corto ventila más','El espacio muerto se paga en cada respiración.']],
test:[
['base','¿Cómo pasan los gases entre el alvéolo y la sangre?',['Por difusión, siguiendo la diferencia de presión parcial','Por transporte activo, con gasto de ATP en el epitelio del alvéolo','Empujados por la contracción del diafragma'],0,'Sin bombas.'],
['base','¿Qué es el espacio muerto?',['El volumen de aire que nunca llega a salir del pulmón','El aire que se queda en las vías y no intercambia','La parte del alvéolo sin capilares'],1,'Unos 150 mL.'],
['base','¿Qué músculo hace el trabajo de inspirar en reposo?',['Los músculos abdominales','Los intercostales internos','El diafragma'],2,'Espirar en reposo es pasivo.'],
['intermedio','¿Qué significa que la curva se desplace a la derecha?',['Que la hemoglobina suelta el oxígeno con más facilidad','Que la hemoglobina capta más oxígeno en el pulmón al respirar','Que hay menos hemoglobina en la sangre'],0,'Ocurre con calor, acidez y CO₂.'],
['intermedio','¿En qué forma viaja la mayor parte del CO₂?',['Disuelto en el plasma sanguíneo','Como bicarbonato en el plasma','Unido a la hemoglobina dentro del glóbulo rojo'],1,'En torno al 70 %.'],
['intermedio','¿Qué le pasa al pH si hiperventilas?',['Baja, porque se acumulan protones en el plasma','No cambia, porque el riñón lo compensa al instante','Sube, porque se pierde CO₂'],2,'De ahí los hormigueos.'],
['carrera','¿Qué dice la ecuación de Fick?',['Que el consumo de oxígeno es el gasto por la diferencia arteriovenosa','Que la saturación depende de la presión parcial elevada a un exponente n','Que la ventilación alveolar descuenta el espacio muerto'],0,'Por eso el corazón limita el consumo máximo.'],
['carrera','¿Por qué es peligroso hiperventilar antes de bucear en apnea?',['Porque aumenta demasiado el oxígeno disuelto en sangre','Porque retrasa el ansia de respirar sin añadir oxígeno','Porque provoca una acidosis aguda bajo el agua'],1,'Puede haber desmayo bajo el agua.'],
['carrera','¿En qué se diferencian las adaptaciones andina y tibetana?',['La andina ventila más y la tibetana sube la hemoglobina','Las dos suben la hemoglobina en la misma medida','La andina sube la hemoglobina y la tibetana ventila más'],2,'Con el gen EPAS1 de por medio.']],
resumen:['La ventilación útil descuenta el espacio muerto en cada respiración.','Los gases se mueven por diferencia de presión parcial.','La curva en S de la hemoglobina carga en el pulmón y descarga en el tejido.','El control de la respiración vigila el CO₂ y el pH, no el oxígeno.'],
fuentes:[ANA('22.4','Gas Exchange','22-4-gas-exchange'),ANA('22.5','Transport of Gases','22-5-transport-of-gases'),BIO('39.4','Transport of Gases in Human Bodily Fluids','39-4-transport-of-gases-in-human-bodily-fluids')]
})

ampliar('B11.06',{
minutos:55,
pregunta:'¿Por qué filtra el riñón 180 litros al día para devolver 178?',
clave:r`Porque es más seguro tirarlo todo y recuperar lo bueno que elegir qué tirar. El riñón filtra la sangre sin discriminar y luego reabsorbe con precisión lo que interesa: agua, sodio, glucosa, aminoácidos. Así puede eliminar cualquier sustancia extraña sin tener que reconocerla, y ajustar con enorme finura el volumen y la composición del medio interno.`,
objetivos:['Describir la nefrona y los tres procesos renales.','Explicar el mecanismo de contracorriente y la concentración de la orina.','Relacionar las hormonas con el balance de agua y sodio.','Calcular filtrado, aclaramiento y balances de agua.'],
requiere:['B11.04','B11.01'],
abre:['B11.07','B11.09'],
matematicas:[
{t:'Aclaramiento',p:[
r`El aclaramiento es el volumen de plasma que queda limpio de una sustancia por minuto: $C=\frac{U\,V}{P}$, con $U$ y $P$ las concentraciones en orina y plasma y $V$ el caudal de orina.`]},
{nivel:'intermedio',t:'Balance de agua',p:[
r`Entradas menos salidas igual a cero en equilibrio. Si bebes $2,2\ud{L}$ y pierdes $0,9$ por piel, pulmón y heces, orinas $1,3$ más el agua del metabolismo.`]}],
niveles:{
base:[
{t:'La nefrona',p:[
{pasos:[
['Filtración','En el glomérulo, la presión empuja plasma sin proteínas a la cápsula. Unos 125 mL por minuto.'],
['Reabsorción','En el túbulo se recupera el 99 % del agua y casi todo el sodio, la glucosa y los aminoácidos.'],
['Secreción','Algunas sustancias se añaden activamente desde la sangre al túbulo, como potasio, protones y muchos fármacos.'],
['Concentración','El asa de Henle y el tubo colector ajustan cuánta agua se devuelve.']]},
'Cada riñón tiene alrededor de un millón de nefronas. No se fabrican nuevas: las que se pierden con la edad o la enfermedad no se reponen, y por eso la función renal solo baja.',
{tabla:{cab:['','Al día'],filas:[['Plasma filtrado','180 L'],['Agua reabsorbida','178,2 L'],['Orina','1,8 L'],['Sodio filtrado','1,5 kg'],['Glucosa filtrada','180 g, reabsorbida por completo']]}}]},
{t:'El riñón hace más que orina',p:[
{tabla:{cab:['Función','Cómo'],filas:[['Volumen y presión','Ajustando la cantidad de sodio y agua que retiene'],['pH','Eliminando protones y recuperando bicarbonato'],['Potasio','Secretándolo en el túbulo distal'],['Glóbulos rojos','Produciendo eritropoyetina cuando falta oxígeno'],['Hueso','Activando la vitamina D'],['Residuos','Urea, creatinina, ácido úrico y fármacos']]}},
'Por eso la insuficiencia renal no es solo un problema de orina: aparece anemia por falta de eritropoyetina, enfermedad ósea por la vitamina D, acidosis e hipertensión.']}],
intermedio:[
{t:'Concentrar la orina',p:[
'El truco está en el asa de Henle, que funciona como un intercambiador a contracorriente. La rama descendente deja salir agua y la ascendente bombea sodio fuera sin dejar salir agua. El resultado es un gradiente de concentración en la médula renal, que va de 300 a 1200 mOsm/kg.',
{figura:grafica({x:[0,4],y:[0,1400],ejeX:'profundidad en la médula (unidades)',ejeY:'osmolalidad (mOsm/kg)',titulo:'Gradiente medular',series:[{f:x=>300+225*x**1.2,nombre:'intersticio'},{f:()=>300,nombre:'plasma',raya:true}]}),pie:'El tubo colector atraviesa ese gradiente. Si sus poros de agua están abiertos, el agua sale hacia el intersticio y la orina se concentra.'},
'Los animales del desierto llevan la idea al extremo: la rata canguro tiene asas de Henle larguísimas y concentra hasta 5000 mOsm/kg, lo que le permite vivir sin beber, con el agua que produce su propio metabolismo.']},
{t:'Las hormonas del agua y la sal',p:[
{tabla:{cab:['Hormona','Estímulo','Efecto'],filas:[['Antidiurética','Osmolalidad alta o volumen bajo','Abre poros de agua en el colector, orina concentrada'],['Aldosterona','Volumen bajo, potasio alto','Retiene sodio y agua, elimina potasio'],['Renina y angiotensina','Presión o sodio bajos en el riñón','Contrae vasos y activa la aldosterona'],['Péptido natriurético','Distensión de la aurícula','Elimina sodio y agua']]}},
'El sistema renina-angiotensina-aldosterona es el gran regulador de la presión a largo plazo, y la diana de varias de las familias de fármacos antihipertensivos más usadas.',
'La sed se dispara con subidas de osmolalidad de apenas el 1 %, antes de que haya déficit apreciable. Es el mismo mecanismo que hace que el agua salada agrave la deshidratación: para eliminar su sal hace falta más agua de la que aporta.']}],
carrera:[
{t:'Medir la función renal',p:[
{f:r`C=\frac{U\,V}{P}`},
r`El aclaramiento de una sustancia que se filtra y ni se reabsorbe ni se secreta mide el filtrado glomerular. El patrón es la inulina; en la práctica se usa la creatinina, que se secreta un poco y sobreestima ligeramente.`,
r`Un filtrado normal es de $90$ a $120\ud{mL/min}$ por $1,73\ud{m^2}$. Por debajo de $60$ durante tres meses se habla de enfermedad renal crónica, y por debajo de $15$ hace falta diálisis o trasplante.`,
r`Comparar el aclaramiento de una sustancia con el filtrado dice qué le hace el túbulo: menor significa que se reabsorbe, mayor que se secreta. La glucosa tiene aclaramiento nulo hasta que se supera el transporte máximo, en torno a $180\ud{mg/dL}$ en plasma, y ahí aparece en la orina. De ahí el nombre de la diabetes mellitus, orina dulce.`]},
{t:'El balance de sodio y la presión',p:[
{f:r`\text{excreción}=\text{ingesta}`},
r`En equilibrio, el riñón excreta exactamente el sodio que comes, sea cual sea la cantidad: lo que cambia es a qué presión lo consigue. Ese es el concepto de la curva de función renal y presión, y la base del vínculo entre sal e hipertensión.`,
r`La sensibilidad a la sal varía mucho entre personas, y por eso reducir sal baja mucho la presión en unos y poco en otros. A escala de población, las reducciones del consumo de sal sí se asocian a menos enfermedad cardiovascular.`]},
{t:'Cómo excretan otros animales',p:[
{tabla:{cab:['Residuo','Quién','Coste'],filas:[['Amoniaco','Peces de agua dulce','Barato, pero exige mucha agua'],['Urea','Mamíferos y anfibios','Intermedio, soluble y poco tóxico'],['Ácido úrico','Aves, reptiles e insectos','Caro de fabricar, pero casi no gasta agua']]}},
r`La elección depende del agua disponible y del huevo: un embrión dentro de una cáscara no puede deshacerse de residuos solubles, así que el ácido úrico, que precipita, es la única opción viable ([[B09.04]]).`,
r`En el humano, el ácido úrico es solo el producto final de las purinas, y cuando se acumula cristaliza en las articulaciones: eso es la gota.`]}]},
formulas:[
{n:'Aclaramiento',f:r`C=\frac{U\,V}{P}`,d:'Volumen de plasma depurado por minuto.'},
{n:'Carga filtrada',f:r`L=FG\cdot P`,d:'Lo que entra al túbulo por minuto.'},
{n:'Excreción',f:r`E=U\,V`,d:'Lo que sale en la orina.'},
{n:'Reabsorción',f:r`R=L-E`,d:'Lo que el túbulo recupera.'}],
ejemplo:{t:'¿Se reabsorbe o se secreta?',p:[
r`El filtrado glomerular es $125\ud{mL/min}$. Una sustancia tiene $1,2\ud{mg/mL}$ en plasma, $60\ud{mg/mL}$ en orina, y se orina $1,5\ud{mL/min}$. ¿Qué le hace el túbulo?`,
{pasos:[
['Aclaramiento',r`$\frac{60\cdot1,5}{1,2}=75\ud{mL/min}$.`],
['Comparación',r`$75<125$: se reabsorbe una parte.`],
['Carga filtrada',r`$125\cdot1,2=150\ud{mg/min}$.`],
['Reabsorbido',r`$150-90=60\ud{mg/min}$, el $40\ud{\%}$.`]]}],
fin:['Si el aclaramiento hubiera salido mayor que 125, la conclusión sería la contraria: el túbulo añade sustancia desde la sangre, como hace con muchos fármacos.'],
comprueba:[['60*1.5/1.2',75,''],['125*1.2',150,''],['150-60*1.5',60,'']]},
ejercicios:[
{nivel:'base',p:'Si se filtran 180 L al día y se orinan 1,8 L, ¿qué porcentaje se reabsorbe?',calc:'1-1.8/180',r:99,u:'%',pista:'Compara lo que sale con lo filtrado.',sol:r`El $99\ud{\%}$.`},
{nivel:'base',p:'Con un filtrado de 125 mL/min, ¿cuántos litros se filtran al día?',calc:'125*1440/1000',r:180,u:'',pista:'Multiplica por los minutos del día.',sol:r`$180\ud{L}$.`},
{nivel:'intermedio',p:'Con U = 100 mg/mL, V = 1 mL/min y P = 0,8 mg/mL, ¿cuánto vale el aclaramiento en mL/min?',calc:'100*1/0.8',r:125,u:'',pista:r`$\frac{UV}{P}$.`,sol:r`$125\ud{mL/min}$: ni se reabsorbe ni se secreta, así que mide el filtrado.`},
{nivel:'intermedio',p:'Con una glucemia de 300 mg/dL y un filtrado de 125 mL/min, ¿cuántos mg de glucosa se filtran por minuto?',calc:'125*300/100',r:375,u:'',pista:'Pasa la concentración a mg por mL.',sol:r`$375\ud{mg/min}$, por encima del máximo de reabsorción, así que aparece glucosa en la orina.`},
{nivel:'carrera',p:'Si el gradiente medular llega a 1200 mOsm/kg y la rata canguro a 5000, ¿cuántas veces más concentra?',calc:'5000/1200',r:4.17,u:'',pista:'Divide.',sol:r`$4,17$ veces más, gracias a unas asas de Henle mucho más largas.`},
{nivel:'carrera',p:'Para eliminar 300 mOsm de solutos con una orina máxima de 1200 mOsm/kg, ¿cuántos litros de orina hacen falta como mínimo?',calc:'300/1200',r:0.25,u:'',pista:'Divide la carga entre la concentración máxima.',sol:r`$0,25\ud{L}$. Ese es el volumen obligatorio de orina, que no se puede reducir más.`}],
errores:[
['Creer que el riñón elige qué filtrar','Filtra sin discriminar y recupera después lo que interesa.'],
['Pensar que la insuficiencia renal solo afecta a la orina','También da anemia, acidosis, enfermedad ósea e hipertensión.'],
['Suponer que beber agua de mar hidrata','Eliminar su sal exige más agua de la que aporta.']],
test:[
['base','¿Qué ocurre en el glomérulo?',['Se filtra plasma sin proteínas hacia la cápsula','Se reabsorbe la mayor parte del agua filtrada por el glomérulo','Se secreta potasio desde la sangre al túbulo'],0,'Unos 125 mL por minuto.'],
['base','¿Cuánta agua filtrada se reabsorbe?',['Alrededor de la mitad','Alrededor del 99 %','Alrededor del 80 %'],1,'De 180 L quedan 1,8.'],
['base','¿Qué hormona produce el riñón para fabricar glóbulos rojos?',['La aldosterona','La hormona antidiurética','La eritropoyetina'],2,'Por eso la insuficiencia renal da anemia.'],
['intermedio','¿Qué consigue el asa de Henle?',['Un gradiente de concentración en la médula renal','Filtrar las proteínas que no pasan al túbulo desde el glomérulo','Secretar la mayor parte de los fármacos'],0,'De 300 a 1200 mOsm/kg.'],
['intermedio','¿Qué hace la hormona antidiurética?',['Retiene sodio en el túbulo distal a cambio de eliminar potasio','Abre poros de agua en el tubo colector y concentra la orina','Aumenta el filtrado glomerular'],1,'Responde a la osmolalidad.'],
['intermedio','¿Por qué aparece glucosa en la orina en la diabetes?',['Porque el riñón deja de reabsorber glucosa por completo','Porque el glomérulo filtra moléculas más grandes de lo normal','Porque se supera el transporte máximo de reabsorción'],2,'En torno a 180 mg/dL en plasma.'],
['carrera','¿Qué mide el aclaramiento de inulina?',['El filtrado glomerular, porque ni se reabsorbe ni se secreta','La capacidad de concentrar la orina','La cantidad total de sodio que el túbulo reabsorbe cada minuto'],0,'En la práctica se usa creatinina.'],
['carrera','¿Qué dice la relación entre sodio y presión a largo plazo?',['Que el riñón excreta el sodio ingerido, pero a la presión que haga falta','Que la presión no depende del sodio en absoluto','Que el sodio se acumula indefinidamente si se come de más'],1,'Es la base del vínculo entre sal e hipertensión.'],
['carrera','¿Por qué excretan ácido úrico las aves y los reptiles?',['Porque es, con diferencia, el residuo más barato de fabricar del metabolismo','Porque el amoniaco no se produce en esos grupos','Porque precipita y apenas gasta agua, lo que permite el huevo con cáscara'],2,'El embrión no puede eliminar residuos solubles.']],
resumen:['El riñón filtra mucho y recupera casi todo con precisión.','El asa de Henle crea el gradiente que concentra la orina.','Antidiurética y aldosterona ajustan agua y sodio.','El aclaramiento compara lo excretado con lo que hay en plasma.'],
fuentes:[ANA('25.5','Physiology of Urine Formation','25-5-physiology-of-urine-formation'),ANA('25.6','Tubular Reabsorption','25-6-tubular-reabsorption'),BIO('41.2','The Kidneys and Osmoregulatory Organs','41-2-the-kidneys-and-osmoregulatory-organs')]
})

ampliar('B11.07',{
minutos:50,
pregunta:'¿Por qué no te digiere tu propio estómago?',
clave:r`Porque fabrica las enzimas inactivas, se protege con una capa de moco y bicarbonato y renueva su superficie cada pocos días. Digerir es romper moléculas grandes en piezas absorbibles, y eso exige ácido, enzimas y una superficie enorme. El tubo digestivo es además el mayor órgano endocrino e inmunitario del cuerpo, y lleva dentro más células bacterianas que humanas tiene el resto.`,
objetivos:['Seguir el recorrido de los alimentos y quién digiere qué.','Explicar la absorción y la superficie intestinal.','Describir la regulación hormonal y nerviosa de la digestión.','Calcular superficies, balances energéticos y tiempos de tránsito.'],
requiere:['B01.02','B11.02'],
abre:['B11.12','B13.03'],
matematicas:[
{t:'Multiplicar superficie',p:[
r`Pliegues, vellosidades y microvellosidades multiplican la superficie: $3\times10\times20=600$ veces la de un tubo liso.`]},
{nivel:'intermedio',t:'Balance de energía',p:[
r`Lo que engordas es la diferencia entre lo que comes y lo que gastas: $\Delta E=E_{entra}-E_{gasta}$, y hacen falta unas $7700\ud{kcal}$ de exceso por kilo de grasa.`]}],
niveles:{
base:[
{t:'Quién digiere qué',p:[
{tabla:{cab:['Lugar','Qué hace','Enzimas'],filas:[['Boca','Tritura y empieza el almidón','Amilasa salival'],['Estómago','Acidifica, mata microbios, rompe proteínas','Pepsina, que solo funciona a pH 2'],['Duodeno','Neutraliza y recibe bilis y jugo pancreático','Amilasa, lipasa, proteasas'],['Intestino delgado','Absorbe casi todo','Enzimas de borde en cepillo'],['Intestino grueso','Recupera agua y sales, fermenta fibra','Las de la microbiota']]}},
'La bilis no es una enzima: es un detergente. Emulsiona la grasa en gotas pequeñas para que la lipasa pueda trabajar en su superficie, que es donde actúa.',
'El ácido del estómago tiene pH 1 a 2, suficiente para disolver metales blandos. La pared aguanta porque secreta moco con bicarbonato y renueva su epitelio cada tres a cinco días.']},
{t:'Una superficie de tenis',p:[
{figura:esquema({alto:200,titulo:'Tres niveles de plegamiento en el intestino',piezas:[
['trazo','M40 60c40 -26 80 26 120 0c40 -26 80 26 120 0',{relleno:'none'}],['texto',90,40,'pliegues: ×3'],
['trazo','M40 120l14 -26l14 26l14 -26l14 26l14 -26l14 26l14 -26l14 26',{relleno:'none'}],['texto',200,105,'vellosidades: ×10'],
['linea',40,170,300,170],['texto',200,160,'microvellosidades: ×20'],
['texto',400,120,'en total ×600']]}),pie:'Un tubo liso de 7 m tendría menos de 1 m² de superficie. Con los tres plegamientos se llega a unos 200 m².'},
'Toda esa superficie está recubierta por una sola capa de células que se renueva cada cuatro o cinco días desde las células madre del fondo de las criptas ([[B10.07]]).']}],
intermedio:[
{t:'Cómo se absorbe cada cosa',p:[
{tabla:{cab:['Nutriente','Se rompe en','Cómo entra'],filas:[['Almidón','Glucosa','Cotransporte con sodio'],['Proteína','Aminoácidos y péptidos cortos','Cotransportadores'],['Grasa','Ácidos grasos y monoglicéridos','Difusión y reempaquetado en quilomicrones'],['Hierro y calcio','Iones','Transporte regulado según las necesidades'],['Vitamina B12','Unida al factor intrínseco','Receptor específico en el íleon'],['Agua','','Sigue a los solutos por ósmosis']]}},
'La grasa no va a la vena porta como el resto: entra en los vasos linfáticos y llega a la sangre sin pasar antes por el hígado. Por eso una comida muy grasa enturbia el plasma durante horas.',
'El cuerpo no regula la entrada de casi ningún nutriente, salvo el hierro. Como no tiene forma de eliminar el exceso, lo controla en la absorción, y esa es la causa de la hemocromatosis cuando el mecanismo falla.']},
{t:'Quién da las órdenes',p:[
{tabla:{cab:['Señal','Cuándo','Qué hace'],filas:[['Gastrina','Llega comida al estómago','Más ácido'],['Secretina','Llega ácido al duodeno','Bicarbonato del páncreas'],['Colecistoquinina','Llegan grasas y proteínas','Vacía la vesícula y suelta enzimas'],['Grelina','Estómago vacío','Hambre'],['GLP-1 y PYY','Nutrientes en el intestino','Saciedad, y más insulina']]}},
'El intestino tiene además su propio sistema nervioso, con unos 500 millones de neuronas, capaz de coordinar la motilidad sin el cerebro. De ahí el apodo de segundo cerebro, que conviene no exagerar: no piensa, coordina.',
'El GLP-1 es el origen de una familia de fármacos que se han vuelto muy usados para la diabetes tipo 2 y la obesidad, precisamente porque imitan una señal de saciedad que el intestino ya envía.']}],
carrera:[
{t:'Energía que entra y que sale',p:[
{f:r`\Delta E=E_{entra}-E_{gasta}`},
r`El gasto total tiene cuatro partes: el metabolismo basal, que es el $60$ o $70\ud{\%}$; la actividad física; el efecto térmico de los alimentos, en torno al $10\ud{\%}$ de lo ingerido; y la termogénesis no asociada al ejercicio.`,
r`Una caloría de proteína y una de grasa no son equivalentes en la práctica: la proteína tiene un efecto térmico del $25\ud{\%}$ frente al $3\ud{\%}$ de la grasa, y sacia más. El balance energético sigue mandando, pero la composición cambia el gasto y el apetito.`,
r`El famoso número de $7700\ud{kcal}$ por kilo de grasa es una aproximación estática: al perder peso el gasto baja, así que un déficit constante da una pérdida que se frena, no una línea recta.`]},
{t:'La microbiota',p:[
r`El intestino grueso alberga del orden de $10^{13}$ bacterias, comparables en número a las células del cuerpo. Fermentan la fibra que no podemos digerir y producen ácidos grasos de cadena corta que alimentan al propio colon y aportan en torno al $5$ a $10\ud{\%}$ de la energía.`,
r`También sintetizan vitamina K y algunas del grupo B, educan al sistema inmunitario y compiten con patógenos. El trasplante de microbiota fecal es un tratamiento probado para la infección recurrente por Clostridioides difficile, con tasas de curación altas; para el resto de indicaciones la evidencia es mucho más débil de lo que sugieren los titulares.`]},
{t:'Cuando falla',p:[
{tabla:{cab:['Trastorno','Mecanismo'],filas:[['Intolerancia a la lactosa','Falta lactasa y la lactosa fermenta en el colon'],['Celiaquía','Reacción inmunitaria al gluten que destruye las vellosidades'],['Úlcera péptica','Helicobacter pylori o antiinflamatorios, no el estrés'],['Reflujo','El esfínter inferior del esófago no cierra bien'],['Síndrome de intestino corto','Falta superficie de absorción']]}},
r`La historia de Helicobacter pylori es ejemplar: se daba por hecho que las úlceras eran por estrés hasta que Barry Marshall y Robin Warren mostraron que una bacteria las causaba, y Marshall se la bebió para demostrarlo. Nobel en 2005, y las úlceras pasaron a curarse con antibióticos.`]}]},
formulas:[
{n:'Balance energético',f:r`\Delta E=E_{entra}-E_{gasta}`,d:'El exceso se almacena.'},
{n:'Superficie multiplicada',f:r`S=S_0\prod f_i`,d:'Pliegues, vellosidades y microvellosidades.'},
{n:'Equivalente de grasa',f:r`\Delta m=\frac{\Delta E}{7700}`,d:'Kilos por kcal de exceso o déficit.'},
{n:'Energía de los macronutrientes',f:r`E=4P+4C+9G`,d:'kcal por gramo de proteína, carbohidrato y grasa.'}],
ejemplo:{t:'Contar una comida',p:[
r`Un plato tiene $30\ud{g}$ de proteína, $80\ud{g}$ de carbohidratos y $25\ud{g}$ de grasa. ¿Cuántas kcal son y qué parte viene de la grasa?`,
{pasos:[
['Proteína',r`$30\cdot4=120\ud{kcal}$.`],
['Carbohidratos',r`$80\cdot4=320\ud{kcal}$.`],
['Grasa',r`$25\cdot9=225\ud{kcal}$.`],
['Total y reparto',r`$665\ud{kcal}$, de las cuales la grasa aporta el $34\ud{\%}$ con solo el $19\ud{\%}$ del peso.`]]}],
fin:['La grasa tiene más del doble de energía por gramo porque está mucho más reducida que un azúcar: oxidarla libera más electrones, y por eso es el almacén que usa el cuerpo.'],
comprueba:[['30*4+80*4+25*9',665,''],['25*9/(30*4+80*4+25*9)',33.8,'%'],['25/(30+80+25)',18.5,'%']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas kcal hay en 60 g de carbohidratos?',calc:'60*4',r:240,u:'',pista:'Cuatro kcal por gramo.',sol:r`$240\ud{kcal}$.`},
{nivel:'base',p:'Si pliegues, vellosidades y microvellosidades multiplican por 3, 10 y 20, ¿cuál es el factor total?',calc:'3*10*20',r:600,u:'',pista:'Multiplica.',sol:r`$600$ veces la superficie de un tubo liso.`},
{nivel:'intermedio',p:'Con un déficit de 500 kcal al día durante 30 días, ¿cuántos kg de grasa equivalen?',calc:'500*30/7700',r:1.95,u:'',pista:'Divide entre 7700.',sol:r`$1,95\ud{kg}$ en teoría, algo menos en la práctica porque el gasto baja.`},
{nivel:'intermedio',p:'Una comida de 800 kcal con un efecto térmico del 10 %. ¿Cuántas kcal se gastan en digerirla?',calc:'800*0.1',r:80,u:'',pista:'Calcula el porcentaje.',sol:r`$80\ud{kcal}$, así que netas quedan $720$.`},
{nivel:'carrera',p:'Si la microbiota aporta el 8 % de una ingesta de 2200 kcal, ¿cuántas kcal son?',calc:'2200*0.08',r:176,u:'',pista:'Porcentaje de la ingesta.',sol:r`$176\ud{kcal}$ al día a partir de fibra que no podríamos digerir.`},
{nivel:'carrera',p:'Un gramo de proteína con efecto térmico del 25 % aporta 4 kcal brutas. ¿Cuántas kcal netas quedan?',calc:'4*0.75',r:3,u:'',pista:'Resta el efecto térmico.',sol:r`$3\ud{kcal}$ netas, frente a $8,7$ de un gramo de grasa.`}],
errores:[
['Creer que la bilis digiere la grasa','Solo la emulsiona: quien la rompe es la lipasa.'],
['Pensar que las úlceras las causa el estrés','La causa principal es Helicobacter pylori.'],
['Suponer que la grasa absorbida pasa primero por el hígado','Va por la linfa y llega a la sangre sin pasar por él.']],
test:[
['base','¿Qué hace la bilis?',['Emulsiona la grasa para que la lipasa pueda actuar','Rompe las proteínas de la comida en aminoácidos libres','Neutraliza el ácido que llega del estómago'],0,'Es un detergente, no una enzima.'],
['base','¿Dónde se absorbe casi todo?',['En el estómago, gracias al ácido','En el intestino delgado','En el intestino grueso'],1,'Con una superficie enorme.'],
['base','¿Por qué no se digiere el estómago a sí mismo?',['Porque sus enzimas digestivas no funcionan al pH ácido del estómago','Porque no produce enzimas proteolíticas','Porque lo protege el moco con bicarbonato y renueva su epitelio'],2,'Cada tres a cinco días.'],
['intermedio','¿Qué nutriente se regula en la absorción porque no se puede eliminar?',['El hierro','El calcio','La glucosa'],0,'De ahí la hemocromatosis.'],
['intermedio','¿Qué hace la colecistoquinina?',['Aumenta la secreción de ácido en el estómago','Vacía la vesícula biliar y libera enzimas pancreáticas','Avisa al cerebro de que el estómago se ha quedado vacío del todo'],1,'Responde a grasas y proteínas.'],
['intermedio','¿Qué tiene de particular el sistema nervioso entérico?',['Que depende por completo del nervio vago para cualquiera de sus funciones propias','Que solo controla la secreción de ácido gástrico','Que coordina la motilidad por su cuenta, con cientos de millones de neuronas'],2,'Lo llaman segundo cerebro.'],
['carrera','¿Qué parte del gasto total es el metabolismo basal?',['Entre el 60 y el 70 por ciento','Alrededor del 10 por ciento','Alrededor del 30 por ciento del total'],0,'La actividad física suele ser menos.'],
['carrera','¿Qué indicación del trasplante de microbiota tiene evidencia sólida?',['La obesidad y el síndrome metabólico en el adulto joven','La infección recurrente por Clostridioides difficile','La enfermedad celíaca en adultos'],1,'Para el resto la evidencia es débil.'],
['carrera','¿Por qué rinde más energía un gramo de grasa?',['Porque se absorbe más deprisa que los demás nutrientes de la dieta','Porque su digestión no consume energía ninguna','Porque está más reducida y su oxidación libera más electrones'],2,'9 kcal frente a 4.']],
resumen:['Cada tramo del tubo hace una parte de la digestión.','El plegamiento multiplica por seiscientos la superficie de absorción.','Hormonas y sistema entérico coordinan secreción y motilidad.','La energía que entra menos la que se gasta determina el almacén.'],
fuentes:[ANA('23.7','Chemical Digestion and Absorption: A Closer Look','23-7-chemical-digestion-and-absorption-a-closer-look'),ANA('24.7','Nutrition and Diet','24-7-nutrition-and-diet'),BIO('34.3','Digestive System Processes','34-3-digestive-system-processes')]
})

ampliar('B11.08',{
minutos:50,
pregunta:'¿Qué hace que un ciclo dure veintiocho días?',
clave:r`Un lazo hormonal con una sola realimentación positiva bien colocada. El ovario y la hipófisis se hablan todo el mes con realimentación negativa, hasta que el estradiol sube lo suficiente y durante el tiempo suficiente: entonces el signo se invierte, hay un pico de LH y se ovula. Después el cuerpo lúteo sostiene el endometrio durante dos semanas exactas, y si no hay embarazo, se apaga.`,
objetivos:['Describir los aparatos reproductores y la gametogénesis.','Seguir el ciclo ovárico y el uterino.','Explicar el control hormonal del embarazo y el parto.','Calcular fechas, probabilidades y duraciones del ciclo.'],
requiere:['B11.02','B10.01'],
abre:['B13.09'],
matematicas:[
{t:'Contar desde la regla',p:[
r`La fase lútea dura $14$ días con poca variación, así que la ovulación cae en el día $L-14$ de un ciclo de $L$ días, no siempre en el 14.`]},
{nivel:'intermedio',t:'Probabilidad acumulada',p:[
r`Si cada ciclo tiene una probabilidad $p$ de embarazo, en $n$ ciclos la acumulada es $1-(1-p)^n$.`]}],
niveles:{
base:[
{t:'Dos estrategias distintas',p:[
{tabla:{cab:['','Testículo','Ovario'],filas:[['Producción','Continua desde la pubertad','Cíclica, una ovulación al mes'],['Número','Unos 1000 espermatozoides por segundo','Unos 400 óvulos en toda la vida'],['Duración del proceso','Unos 74 días por tanda','Empieza antes de nacer y puede tardar 40 años'],['Final','Declive lento sin fecha','Menopausia, en torno a los 51 años'],['Temperatura','Dos grados por debajo del cuerpo','La del cuerpo']]}},
'El testículo está fuera porque la espermatogénesis no funciona bien a 37 °C. El escroto regula su temperatura acercándolo o alejándolo del cuerpo, y tiene un intercambiador de calor a contracontracorriente en sus vasos.',
'La reserva de óvulos se fija antes de nacer: unos siete millones en el feto, dos al nacer, cuatrocientos mil en la pubertad y unos pocos cientos que llegan a ovular. El resto se pierde por atresia.']},
{t:'El ciclo, paso a paso',p:[
{pasos:[
['Días 1 a 5','Menstruación. La FSH empieza a subir y recluta folículos.'],
['Días 6 a 12','Un folículo domina y produce estradiol, que engrosa el endometrio.'],
['Días 12 a 14','El estradiol alto y sostenido invierte la realimentación: pico de LH.'],
['Día 14','Ovulación, unas 36 horas después del inicio del pico.'],
['Días 15 a 28','El cuerpo lúteo produce progesterona y prepara el endometrio.'],
['Día 28','Sin embarazo, el cuerpo lúteo se apaga, caen las hormonas y llega la regla.']]},
{figura:grafica({x:[0,28],y:[0,120],ejeX:'día del ciclo',ejeY:'nivel relativo',titulo:'Hormonas a lo largo del ciclo',series:[{f:d=>20+60*Math.exp(-((d-12)**2)/8)+25*Math.exp(-((d-21)**2)/30),nombre:'estradiol'},{f:d=>8+100*Math.exp(-((d-13.5)**2)/0.8),nombre:'LH'},{f:d=>5+80*Math.exp(-((d-21)**2)/22),nombre:'progesterona',raya:true}]}),pie:'El pico de LH es estrecho y la progesterona domina la segunda mitad. La temperatura basal sube medio grado tras ovular, por efecto de la progesterona.'}]}],
intermedio:[
{t:'La realimentación que cambia de signo',p:[
'Durante casi todo el ciclo el estradiol frena a la hipófisis. Pero si se mantiene por encima de un umbral durante unas 36 horas, el efecto se invierte y la estimula: de ahí el pico de LH. Es la única realimentación positiva del sistema endocrino reproductor, y está muy bien acotada en el tiempo.',
'Ese detalle explica cómo funcionan los anticonceptivos hormonales: mantienen niveles estables de hormonas, sin la subida sostenida que dispara el pico, así que no hay ovulación. Además espesan el moco cervical y adelgazan el endometrio.']},
{t:'Embarazo y parto',p:[
{tabla:{cab:['Momento','Qué hormona manda'],filas:[['Implantación','El embrión produce gonadotropina coriónica, que mantiene el cuerpo lúteo'],['Semanas 1 a 10','Cuerpo lúteo: progesterona'],['Desde la semana 10','Placenta: progesterona y estrógenos'],['Parto','Oxitocina y prostaglandinas, con realimentación positiva'],['Lactancia','Prolactina produce leche y oxitocina la expulsa']]}},
'Los test de embarazo detectan la gonadotropina coriónica en la orina, que aparece a los pocos días de la implantación y se duplica cada dos o tres días al principio.',
'La progesterona mantiene el útero quieto durante el embarazo. El parto se desencadena cuando el equilibrio se inclina hacia los estrógenos y las prostaglandinas, con un papel importante de señales del propio feto.']}],
carrera:[
{t:'Fertilidad en números',p:[
{f:r`P_n=1-(1-p)^n`},
r`La probabilidad de embarazo por ciclo con relaciones en los días fértiles es de alrededor del $25\ud{\%}$ a los 25 años y cae a menos del $10\ud{\%}$ pasados los 37. En un año, el $85\ud{\%}$ de las parejas lo consigue; por eso se define la infertilidad como un año sin éxito, o seis meses por encima de los 35.`,
r`La ventana fértil dura unos seis días: los cinco anteriores a la ovulación, porque el espermatozoide sobrevive hasta cinco días en el aparato femenino, y el día mismo, porque el óvulo solo dura de 12 a 24 horas.`,
r`La variabilidad está en la primera fase, no en la segunda. Por eso los métodos que cuentan días fallan más de lo que parece, con tasas de embarazo no deseado del orden del $15\ud{\%}$ al año en uso real.`]},
{t:'La menopausia',p:[
r`Cesa cuando se agota la reserva folicular. Al faltar estradiol y progesterona, desaparece la realimentación negativa y la FSH se dispara: una FSH alta con estradiol bajo es el patrón característico. La pérdida de estrógenos acelera la pérdida de hueso y cambia el perfil de riesgo cardiovascular.`,
r`La menopausia es rara en la naturaleza: solo se conoce con claridad en humanos y en unas pocas especies de cetáceos con sociedades matrilineales, lo que ha alimentado la hipótesis de la abuela, según la cual ayudar a criar nietos compensa dejar de reproducirse. La hipótesis encaja con algunos datos y sigue discutida.`]},
{t:'Determinación del sexo',p:[
r`El gen SRY del cromosoma Y desvía la gónada indiferenciada hacia testículo; sin él se desarrolla ovario. Los dos conductos embrionarios, de Wolff y de Müller, están presentes al principio, y las hormonas del testículo mantienen uno y eliminan el otro.`,
r`Los cuadros intermedios muestran cuántos pasos hay: en la insensibilidad completa a andrógenos, una persona con cromosomas XY y testículos internos desarrolla un fenotipo femenino porque sus receptores no responden. El sexo biológico no es una sola variable, sino varias que casi siempre concuerdan.`]}]},
formulas:[
{n:'Día de la ovulación',f:r`d=L-14`,d:'Contando desde el primer día de la regla.'},
{n:'Probabilidad acumulada',f:r`P_n=1-(1-p)^n`,d:'Tras n ciclos independientes.'},
{n:'Duplicación de la gonadotropina',f:r`C=C_0\,2^{t/T}`,d:'Con T de unos 2 días al principio.'},
{n:'Ventana fértil',f:r`\Delta t\approx 6\ \text{días}`,d:'Cinco antes de la ovulación y el día mismo.'}],
ejemplo:{t:'Cuándo ovula un ciclo largo',p:[
r`Una persona tiene ciclos de $33$ días. ¿Qué día ovula y cuál es su ventana fértil?`,
{pasos:[
['Fase lútea',r`Dura $14$ días con poca variación.`],
['Ovulación',r`$33-14=19$: ovula el día 19, no el 14.`],
['Ventana',r`Del día $14$ al $19$.`],
['Error típico','Suponer el día 14 en un ciclo de 33 deja la ventana cinco días antes de tiempo.']]}],
fin:['En ciclos de 24 días la ovulación cae el día 10, y la ventana empieza el día 5, cuando la regla quizá no ha terminado. Por eso los métodos de calendario son poco fiables.'],
comprueba:[['33-14',19,''],['33-14-5',14,''],['24-14',10,'']]},
ejercicios:[
{nivel:'base',p:'Con ciclos de 30 días, ¿qué día se ovula?',calc:'30-14',r:16,u:'',pista:'Resta la fase lútea.',sol:r`El día $16$.`},
{nivel:'base',p:'Si una tanda de espermatozoides tarda 74 días, ¿cuántas semanas son?',calc:'74/7',r:10.6,u:'',pista:'Divide entre siete.',sol:r`$10,6$ semanas, algo más de dos meses y medio.`},
{nivel:'intermedio',p:'Con una probabilidad del 25 % por ciclo, ¿qué porcentaje de parejas lo consigue en 6 ciclos?',calc:'1-0.75^6',r:82.2,u:'%',pista:r`$1-(1-p)^n$.`,sol:r`$82,2\ud{\%}$.`},
{nivel:'intermedio',p:'La gonadotropina coriónica se duplica cada 2 días. ¿Por cuánto se multiplica en una semana?',calc:'2^(7/2)',r:11.3,u:'',pista:'Tres semividas y media.',sol:r`Por $11,3$.`},
{nivel:'carrera',p:'Con una probabilidad del 8 % por ciclo, ¿qué porcentaje lo consigue en 12 ciclos?',calc:'1-0.92^12',r:63.2,u:'%',pista:'Usa la fórmula acumulada.',sol:r`$63,2\ud{\%}$, frente al $96\ud{\%}$ con un $25\ud{\%}$ por ciclo.`},
{nivel:'carrera',p:'De siete millones de óvulos en el feto llegan a ovular unos 400. ¿Qué proporción es, en partes por millón?',calc:'400/7e6*1e6',r:57.1,u:'',pista:'Divide y multiplica por un millón.',sol:r`$57,1$ de cada millón: el resto se pierde por atresia.`}],
errores:[
['Creer que siempre se ovula el día 14','Lo constante son los 14 días posteriores, no los anteriores.'],
['Pensar que la ventana fértil es solo el día de la ovulación','Dura unos seis días, porque el espermatozoide sobrevive varios.'],
['Suponer que el estradiol siempre frena a la hipófisis','Sostenido por encima de un umbral, la estimula y dispara el pico de LH.']],
test:[
['base','¿Cuánto dura la fase lútea?',['Unos 14 días, con poca variación entre personas','Exactamente la mitad del ciclo, sea cual sea su duración','Entre 7 y 21 días según el ciclo'],0,'La variable es la primera fase.'],
['base','¿Por qué está el testículo fuera del cuerpo?',['Para facilitar la salida de los espermatozoides al exterior','Porque la espermatogénesis necesita unos grados menos','Porque así recibe más riego sanguíneo'],1,'El escroto regula la temperatura.'],
['base','¿Qué hormona domina la segunda mitad del ciclo?',['El estradiol del folículo en crecimiento','La FSH de la hipófisis anterior','La progesterona del cuerpo lúteo'],2,'Prepara el endometrio.'],
['intermedio','¿Qué dispara la ovulación?',['El pico de LH, tras un estradiol alto y sostenido','La caída brusca de la progesterona del cuerpo lúteo','El aumento de la FSH al inicio del ciclo'],0,'Unas 36 horas después.'],
['intermedio','¿Cómo evitan la ovulación los anticonceptivos hormonales?',['Destruyendo los folículos del ovario en cuanto empiezan a crecer','Manteniendo niveles estables que no disparan el pico de LH','Impidiendo que el endometrio se engrose nada'],1,'Y espesan el moco cervical.'],
['intermedio','¿Qué detecta un test de embarazo?',['La progesterona del cuerpo lúteo, que se mantiene activo','El estradiol producido por la placenta','La gonadotropina coriónica producida por el embrión'],2,'Se duplica cada dos o tres días.'],
['carrera','¿Cuánto dura la ventana fértil?',['Unos seis días, por la supervivencia del espermatozoide','Solo las 24 horas como mucho que el óvulo sobrevive en la trompa','Dos semanas, la mitad del ciclo'],0,'Cinco antes y el día mismo.'],
['carrera','¿Qué patrón hormonal define la menopausia?',['Estradiol alto con FSH baja y progesterona normal','FSH alta con estradiol bajo','LH baja y progesterona alta de forma sostenida'],1,'Se pierde la realimentación negativa.'],
['carrera','¿Qué muestra la insensibilidad completa a andrógenos?',['Que el gen SRY no existe en algunos individuos XY','Que los conductos de Müller no llegan a formarse nunca en un embrión humano','Que el sexo biológico depende de varios pasos que casi siempre concuerdan'],2,'Cromosomas XY con fenotipo femenino.']],
resumen:['El testículo produce sin parar y el ovario, por ciclos.','La fase lútea dura 14 días y la folicular es la variable.','Un estradiol alto y sostenido invierte la realimentación y dispara la ovulación.','La gonadotropina coriónica mantiene el cuerpo lúteo hasta que la placenta toma el relevo.'],
fuentes:[ANA('27.2','Anatomy and Physiology of the Ovarian Reproductive System','27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system'),ANA('27.1','Anatomy and Physiology of the Testicular Reproductive System','27-1-anatomy-and-physiology-of-the-testicular-reproductive-system'),BIO('43.4','Hormonal Control of Human Reproduction','43-4-hormonal-control-of-human-reproduction')]
})

ampliar('B11.09',{
minutos:50,
pregunta:'¿Cómo resuelve un insecto los mismos problemas que tú sin pulmones ni sangre cerrada?',
clave:r`Con soluciones distintas al mismo problema físico. Todo animal tiene que traer oxígeno, repartir nutrientes, deshacerse de residuos y mantener sus sales, y las leyes de la difusión y de la escala dejan pocas opciones. Comparar esas soluciones enseña más fisiología que estudiar solo la humana, porque deja ver qué es necesario y qué es un accidente de nuestro linaje.`,
objetivos:['Comparar sistemas respiratorios y circulatorios entre grupos.','Relacionar tamaño y forma con los límites de la difusión.','Explicar la osmorregulación en agua dulce, mar y tierra.','Calcular tiempos de difusión, caudales y límites de tamaño.'],
requiere:['B11.05','B09.09'],
abre:['B11.12'],
matematicas:[
{t:'La difusión no escala',p:[
r`El tiempo que tarda algo en difundir crece con el cuadrado de la distancia: $t\approx\frac{x^2}{2D}$. Duplicar la distancia cuadruplica el tiempo.`]},
{nivel:'intermedio',t:'Superficie y volumen',p:[
r`Al crecer manteniendo la forma, el volumen va con $L^3$ y la superficie con $L^2$, así que la superficie por unidad de volumen cae como $\frac1L$.`]}],
niveles:{
base:[
{t:'Traer oxígeno',p:[
{tabla:{cab:['Sistema','Quién','Cómo funciona'],filas:[['Por la piel','Anfibios, lombrices, animales pequeños','Difusión directa, exige piel húmeda'],['Branquias','Peces y muchos invertebrados acuáticos','Agua a contracorriente con la sangre'],['Pulmones','Tetrápodos','Aire dentro, superficie plegada'],['Pulmones y sacos aéreos','Aves','Flujo en un solo sentido, muy eficiente'],['Tráqueas','Insectos','Tubos que llevan aire directo a las células']]}},
'El insecto no necesita sangre para el oxígeno: sus tráqueas lo llevan al tejido. Eso funciona muy bien a pequeña escala y muy mal a gran escala, porque la difusión en tubos largos se vuelve lentísima.',
'Por eso no hay escarabajos del tamaño de un perro. En el Carbonífero, con más oxígeno en la atmósfera, hubo libélulas de 70 cm de envergadura.']},
{t:'Repartir',p:[
{tabla:{cab:['','Circulación abierta','Circulación cerrada'],filas:[['Quién','Insectos, moluscos salvo cefalópodos','Vertebrados, anélidos, cefalópodos'],['Cómo','La hemolinfa baña los órganos','La sangre va siempre por vasos'],['Presión','Baja','Alta'],['Control del reparto','Escaso','Fino, por arteriolas'],['Coste','Barato','Caro']]}},
'No es que una sea mejor: la abierta basta si no hay que llevar oxígeno y el animal es pequeño. La cerrada permite presión, filtración renal y actividad sostenida, y ha aparecido varias veces por separado.']}],
intermedio:[
{t:'Los peces y el agua',p:[
'El agua tiene treinta veces menos oxígeno que el aire, es mil veces más densa y cincuenta veces más viscosa. Extraer oxígeno de ella es caro, y por eso las branquias usan contracorriente: el agua y la sangre circulan en sentidos opuestos y así la sangre siempre encuentra agua algo más rica que ella.',
'Con ese sistema los peces extraen más del 70 % del oxígeno del agua. Un pulmón de mamífero, con su aire que entra y sale por el mismo sitio, extrae en torno al 25 %.',
{tabla:{cab:['Medio','Quién gana y quién pierde agua'],filas:[['Agua dulce','Entra agua por ósmosis: el pez orina mucho y muy diluido, y capta sales por las branquias'],['Mar','Se pierde agua: el pez bebe, orina poco y expulsa sal por branquias y glándulas'],['Tierra','Se pierde por evaporación: cutícula, orina concentrada, comportamiento']]}}]},
{t:'Regular la temperatura',p:[
{tabla:{cab:['Estrategia','Ventaja','Coste'],filas:[['Ectotermia','Gasto basal bajo, poco alimento','Depende del ambiente'],['Endotermia','Actividad a cualquier hora y temperatura','De cinco a diez veces más gasto'],['Heterotermia regional','Músculos o vísceras calientes y el resto no','Solución intermedia'],['Letargo y hibernación','Ahorro enorme en épocas malas','Despertar es lento y costoso']]}},
'El atún y algunos tiburones calientan sus músculos nadadores con intercambiadores a contracorriente en los vasos, sin ser endotermos completos. Eso les permite cazar en agua fría con músculos rápidos.',
'Los mismos intercambiadores aparecen en las patas de las aves acuáticas, en el testículo de los mamíferos y en la branquia del pez. Es el mismo truco geométrico aplicado a cuatro problemas distintos.']}],
carrera:[
{t:'Por qué hay un límite de tamaño sin circulación',p:[
{f:r`t\approx\frac{x^2}{2D}`},
r`Con $D\approx2\times10^{-9}\ud{m^2/s}$ para el oxígeno en tejido, recorrer $1\ud{mm}$ por difusión lleva unos $250\ud{s}$, y $1\ud{cm}$, casi siete horas. Ese es el motivo de que ningún animal de más de un milímetro de grosor pueda vivir solo de la difusión.`,
r`La solución es siempre la misma: acortar la distancia. O el animal es plano y delgado, como una planaria, o reparte el medio con un sistema de transporte, o mete el aire hasta el tejido, como el insecto.`,
{f:r`\frac{S}{V}\propto\frac1L`},
r`Ese cociente manda también en el calor: un animal pequeño pierde calor deprisa y necesita un metabolismo por kilo altísimo. La musaraña come cada pocas horas o muere; una ballena tiene el problema contrario y necesita deshacerse del calor.`]},
{t:'El pulmón de las aves',p:[
r`El aire de un ave no entra y sale del mismo saco: recorre los parabronquios en un solo sentido, gracias a un sistema de sacos aéreos que actúan como fuelles. Hacen falta dos ciclos respiratorios para que una bocanada complete el recorrido.`,
r`El resultado es un intercambio en flujo cruzado, más eficiente que el del mamífero, y es una de las razones de que un ánsar indio pueda volar sobre el Himalaya a altitudes donde un mamífero apenas se mueve.`,
r`Ese diseño no apareció para volar: hay indicios de sacos aéreos en dinosaurios terópodos no voladores, lo que sugiere que fue una preadaptación ([[B09.03]]).`]},
{t:'Buceo',p:[
{tabla:{cab:['Ajuste','Qué hace'],filas:[['Bradicardia','La frecuencia cardiaca cae hasta el 10 % de la basal'],['Vasoconstricción selectiva','La sangre se reserva al cerebro y al corazón'],['Reserva de mioglobina','El músculo lleva su propio oxígeno, hasta diez veces más que el humano'],['Bazo contráctil','Libera glóbulos rojos almacenados'],['Colapso pulmonar','Evita absorber nitrógeno a presión']]}},
r`El elefante marino bucea dos horas a mil quinientos metros. Los humanos tenemos una versión débil del mismo reflejo, que se dispara al meter la cara en agua fría y se nota en la bajada del pulso.`]}]},
formulas:[
{n:'Tiempo de difusión',f:r`t\approx\frac{x^2}{2D}`,d:'Crece con el cuadrado de la distancia.'},
{n:'Relación superficie-volumen',f:r`\frac SV\propto\frac1L`,d:'Cae al crecer el animal.'},
{n:'Extracción de oxígeno',f:r`E=\frac{C_{entra}-C_{sale}}{C_{entra}}`,d:'Fracción aprovechada del medio.'},
{n:'Gasto metabólico',f:r`P=a\,m^{0,75}`,d:'Ley de Kleiber.'}],
ejemplo:{t:'Hasta dónde llega la difusión',p:[
r`Con $D=2\times10^{-9}\ud{m^2/s}$, ¿cuánto tarda el oxígeno en recorrer $0,5\ud{mm}$ y cuánto $5\ud{mm}$?`,
{pasos:[
['Medio milímetro',r`$\frac{(5\times10^{-4})^2}{2\cdot2\times10^{-9}}=62,5\ud{s}$.`],
['Cinco milímetros',r`$\frac{(5\times10^{-3})^2}{4\times10^{-9}}=6250\ud{s}$, casi dos horas.`],
['Factor',r`Diez veces más distancia, cien veces más tiempo.`],
['Conclusión','Por encima de un milímetro hace falta transporte, sea sangre o tráqueas.']]}],
fin:['Ese cuadrado es la razón física de que los animales grandes tengan corazón, y de que las branquias y los pulmones sean superficies plegadas y muy finas.'],
comprueba:[['(5e-4[m])^2/(2*2e-9[m^2/s])',62.5,'s'],['(5e-3[m])^2/(2*2e-9[m^2/s])',6250,'s'],['6250/62.5',100,'']]},
ejercicios:[
{nivel:'base',p:'Si un pez extrae el 70 % del oxígeno del agua y un pulmón el 25 %, ¿cuántas veces más extrae el pez?',calc:'70/25',r:2.8,u:'',pista:'Divide.',sol:r`$2,8$ veces más, gracias a la contracorriente.`},
{nivel:'base',p:'Una libélula del Carbonífero medía 70 cm y una actual 7. ¿Cuántas veces mayor era?',calc:'70/7',r:10,u:'',pista:'Divide.',sol:r`$10$ veces, con más oxígeno en la atmósfera.`},
{nivel:'intermedio',p:'Con D = 2·10⁻⁹ m²/s, ¿cuántos segundos tarda el oxígeno en recorrer 1 mm?',calc:'(1e-3[m])^2/(2*2e-9[m^2/s])',r:250,u:'s',pista:r`$\frac{x^2}{2D}$.`,sol:r`$250\ud{s}$, algo más de cuatro minutos.`},
{nivel:'intermedio',p:'Un animal duplica su longitud manteniendo la forma. ¿Qué fracción de su superficie por volumen le queda?',calc:'1/2',r:50,u:'%',pista:r`$\frac SV\propto\frac1L$.`,sol:r`El $50\ud{\%}$: pierde calor y capta oxígeno relativamente peor.`},
{nivel:'carrera',p:'Un elefante marino baja su pulso de 110 a 8 por minuto. ¿Qué porcentaje del basal es?',calc:'8/110',r:7.27,u:'%',pista:'Divide.',sol:r`Un $7,27\ud{\%}$: la bradicardia de buceo es extrema.`},
{nivel:'carrera',p:'Si la mioglobina de una foca es 10 veces la humana y un humano tiene 4 mg/g, ¿cuántos mg/g tiene la foca?',calc:'4*10',r:40,u:'',pista:'Multiplica.',sol:r`$40\ud{mg/g}$: su músculo es casi negro por eso.`}],
errores:[
['Creer que la circulación abierta es peor','Basta si el animal es pequeño y no transporta oxígeno por sangre.'],
['Pensar que el insecto respira por la sangre','Sus tráqueas llevan aire directo a las células.'],
['Suponer que la difusión vale a cualquier escala','El tiempo crece con el cuadrado de la distancia.']],
test:[
['base','¿Cómo llega el oxígeno a las células de un insecto?',['Por tráqueas que llevan el aire directamente al tejido','Disuelto en la hemolinfa que baña todos sus órganos internos','A través de la cutícula por difusión pura'],0,'Por eso no hay insectos grandes.'],
['base','¿Qué ventaja tiene la contracorriente en las branquias?',['Reduce el gasto de energía del bombeo de agua','La sangre encuentra siempre agua algo más rica que ella','Evita que el pez pierda sales por las branquias mientras nada'],1,'Extraen más del 70 %.'],
['base','¿Qué hace un pez de agua dulce con el agua que le entra?',['La almacena en la vejiga natatoria','Bebe mucho menos de lo normal para compensar la entrada de agua','Orina mucho y muy diluido, y capta sales por las branquias'],2,'En el mar ocurre lo contrario.'],
['intermedio','¿Qué coste tiene la endotermia?',['Un gasto basal de cinco a diez veces mayor que el de un ectotermo','Una pérdida notable de velocidad en los ambientes más fríos del año','La imposibilidad de entrar en letargo'],0,'A cambio funciona a cualquier hora.'],
['intermedio','¿Qué hace el atún con sus intercambiadores de calor?',['Enfría la sangre caliente que llega hasta las branquias','Mantiene calientes sus músculos nadadores en agua fría','Regula la temperatura de sus huevos'],1,'Sin ser endotermo completo.'],
['intermedio','¿Por qué es ineficiente el pulmón de mamífero comparado con el de ave?',['Porque tiene mucha menos superficie total de intercambio gaseoso','Porque su barrera de difusión es mucho más gruesa','Porque el aire entra y sale por el mismo sitio y se mezcla'],2,'El ave tiene flujo en un solo sentido.'],
['carrera','¿Cuánto tarda el oxígeno en recorrer un centímetro por difusión?',['Del orden de horas, no de minutos','Unos pocos segundos','Alrededor de un minuto escaso, poco más'],0,'El tiempo va con el cuadrado.'],
['carrera','¿Qué sugiere la presencia de sacos aéreos en dinosaurios no voladores?',['Que todos los dinosaurios podían volar de algún modo','Que el sistema fue una preadaptación anterior al vuelo','Que las aves no descienden de los dinosaurios terópodos'],1,'Se ve en el esqueleto.'],
['carrera','¿Qué ocurre en el reflejo de buceo?',['Sube la frecuencia cardiaca para repartir más oxígeno al músculo','Los pulmones se llenan de más aire a presión','Baja el pulso y la sangre se reserva a cerebro y corazón'],2,'Los humanos tenemos una versión débil.']],
resumen:['Los mismos problemas físicos admiten pocas soluciones, y se repiten.','La difusión limita el tamaño porque su tiempo va con el cuadrado.','La contracorriente aparece en branquias, riñón, patas y testículos.','Endotermia y ectotermia son compromisos, no grados de perfección.'],
fuentes:[BIO('39.1','Systems of Gas Exchange','39-1-systems-of-gas-exchange'),BIO('41.1','Osmoregulation and Osmotic Balance','41-1-osmoregulation-and-osmotic-balance'),BIO('40.1','Overview of the Circulatory System','40-1-overview-of-the-circulatory-system')]
})

ampliar('B11.10',{
minutos:55,
pregunta:'¿Cómo sube el agua cien metros por un árbol sin ninguna bomba?',
clave:r`Tirando desde arriba. La evaporación en las hojas crea una tensión que se transmite por columnas continuas de agua, sostenidas por la cohesión entre sus moléculas. La planta no empuja: deja que el sol tire. Es el único caso conocido de un transporte de líquidos a gran altura que funciona con presiones negativas, y el agua va técnicamente estirada.`,
objetivos:['Explicar la cohesión-tensión y el ascenso del agua.','Distinguir xilema y floema y sus mecanismos.','Relacionar estomas, transpiración y fotosíntesis.','Calcular potenciales hídricos, caudales y alturas.'],
requiere:['B08.02','B11.01'],
abre:['B11.11'],
matematicas:[
{t:'Potencial hídrico',p:[
r`El agua va de mayor a menor potencial: $\Psi=\Psi_s+\Psi_p$, la suma del efecto de los solutos, siempre negativo, y de la presión.`]},
{nivel:'intermedio',t:'Cuánto pesa una columna',p:[
r`Sostener una columna de agua de altura $h$ exige una presión de $\rho g h$: $100\ud{m}$ son unos $10\ud{bar}$, más la resistencia del recorrido.`]}],
niveles:{
base:[
{t:'Dos tuberías con dos motores',p:[
{tabla:{cab:['','Xilema','Floema'],filas:[['Qué lleva','Agua y sales minerales','Azúcares y señales'],['Hacia dónde','Siempre hacia arriba','De donde sobra a donde falta'],['Células','Muertas y huecas','Vivas, con células acompañantes'],['Motor','Tensión por evaporación','Presión por carga de azúcar'],['Gasto de energía','Ninguno','ATP en cargar y descargar']]}},
'El xilema es una tubería hecha de cadáveres: las células mueren, se vacían y sus paredes reforzadas quedan como conductos. El floema, en cambio, tiene que estar vivo para funcionar.',
'Si anillas un árbol, es decir, le quitas un anillo de corteza, el xilema sigue funcionando y el árbol tarda meses en morir: lo que se ha cortado es el floema, y las raíces se quedan sin azúcar.']},
{t:'El camino del agua',p:[
{pasos:[
['Raíz','El agua entra por ósmosis, porque dentro hay más solutos.'],
['Endodermis','Una banda impermeable obliga a pasar por dentro de las células, y ahí la planta filtra.'],
['Xilema','Sube por conductos continuos, tirada desde arriba.'],
['Hoja','Se evapora en las paredes húmedas del mesófilo.'],
['Estoma','El vapor sale al aire, y con él se va el 97 % del agua absorbida.']]},
'Ese 97 % no es un desperdicio inevitable: es el precio de abrir los estomas para dejar entrar el CO₂. La planta paga agua por carbono, y toda su fisiología gira en torno a ese cambio ([[B08.03]]).']}],
intermedio:[
{t:'Por qué no se rompe la columna',p:[
'El agua sube estirada, con presiones negativas de hasta 20 bar. Una columna así es metaestable: cualquier burbuja la rompería. Funciona porque los conductos son finísimos, porque la cohesión entre moléculas de agua es muy alta y porque las paredes son hidrofílicas.',
'Cuando una burbuja aparece, el conducto queda inutilizado. Por eso el xilema tiene muchos conductos en paralelo y puntos de paso laterales: el agua rodea el tramo roto. En invierno, las heladas producen muchas embolias, y los árboles de clima frío tienen conductos más estrechos y seguros, a costa de conducir menos.',
{figura:grafica({x:[0,100],y:[-25,2],ejeX:'altura sobre el suelo (m)',ejeY:'presión en el xilema (bar)',titulo:'La presión se vuelve más negativa con la altura',series:[{f:h=>-0.1*h-0.12*h,nombre:'peso más rozamiento'},{f:h=>-0.1*h,nombre:'solo el peso',raya:true}]}),pie:'Hacia los 120 o 130 m la tensión necesaria se acerca al límite de seguridad, y eso es lo que parece fijar la altura máxima de los árboles.'}]},
{t:'El azúcar se mueve por presión',p:[
'El floema funciona con un mecanismo distinto, el flujo por presión. Donde hay azúcar de sobra, como una hoja, se carga activamente en el conducto; eso baja el potencial hídrico, entra agua del xilema y sube la presión. Donde se consume, como una raíz o un fruto, se descarga y la presión baja. El líquido fluye de la presión alta a la baja.',
'Por eso el floema puede ir en cualquier dirección, y cambiar de sentido según la estación: en primavera el azúcar sube desde la raíz a los brotes, y en verano baja desde las hojas.',
'Los pulgones aprovechan esa presión: clavan su estilete en un conducto y el líquido sale solo, sin que tengan que succionar. Los fisiólogos los han usado para tomar muestras de savia.']}],
carrera:[
{t:'Potencial hídrico',p:[
{f:r`\Psi=\Psi_s+\Psi_p,\qquad \Psi_s=-iMRT`},
r`En el suelo húmedo el potencial ronda $-0,03\ud{MPa}$; en la raíz, $-0,2$; en la hoja, $-0,8$; y en el aire con un $50\ud{\%}$ de humedad, unos $-95\ud{MPa}$. El agua cae por ese desnivel enorme, y la planta solo regula la última compuerta.`,
r`El aire seco es, con diferencia, el tramo más sediento del recorrido. Por eso la transpiración depende tanto de la humedad y del viento, y por eso un día seco y ventoso estresa más a una planta que un día caluroso y húmedo.`]},
{t:'Cuánta agua mueve un árbol',p:[
{f:r`Q=\frac{\Delta\Psi}{R}`},
r`Un roble adulto puede transpirar de $200$ a $400$ litros en un día de verano, y una hectárea de bosque, cientos de miles. A escala global, la transpiración de las plantas es la mayor parte del flujo de agua que vuelve a la atmósfera desde los continentes.`,
r`La eficiencia del uso del agua, los gramos de carbono fijados por kilo de agua perdida, es de $2$ a $4$ en plantas C3 y el doble o más en C4 y CAM. Esa diferencia explica el reparto geográfico de esos tipos de fotosíntesis ([[B08.03]]).`]},
{t:'Nutrición mineral',p:[
{tabla:{cab:['Elemento','Para qué','Qué pasa si falta'],filas:[['Nitrógeno','Proteínas y clorofila','Hojas viejas amarillas'],['Fósforo','ATP y ácidos nucleicos','Crecimiento lento, tonos morados'],['Potasio','Estomas y equilibrio iónico','Bordes de hoja quemados'],['Magnesio','Centro de la clorofila','Amarilleo entre los nervios'],['Hierro','Citocromos','Amarilleo en hojas jóvenes']]}},
r`La planta no absorbe nutrientes al azar: los toma con transportadores específicos, y el nitrógeno suele ser el limitante. De ahí la importancia de la fijación simbiótica en las leguminosas y de los abonos nitrogenados, cuyo proceso de síntesis industrial consume en torno al $1\ud{\%}$ de la energía mundial.`]}]},
formulas:[
{n:'Potencial hídrico',f:r`\Psi=\Psi_s+\Psi_p`,d:'Solutos más presión, en MPa.'},
{n:'Potencial osmótico',f:r`\Psi_s=-iMRT`,d:'Siempre negativo.'},
{n:'Presión de una columna',f:r`P=\rho g h`,d:'Unos 0,1 bar por metro.'},
{n:'Caudal',f:r`Q=\frac{\Delta\Psi}{R}`,d:'Diferencia de potencial entre resistencia.'}],
ejemplo:{t:'Qué tensión hace falta en la copa',p:[
r`Una secuoya de $110\ud{m}$ transpira. ¿Qué presión negativa hace falta en la copa, contando el peso de la columna y un rozamiento igual al $120\ud{\%}$ del peso?`,
{pasos:[
['Peso',r`$1000\cdot9,81\cdot110=1,08\times10^6\ud{Pa}$, unos $10,8\ud{bar}$.`],
['Rozamiento',r`$1,2\cdot10,8=13,0\ud{bar}$.`],
['Total',r`$23,8\ud{bar}$ de tensión, es decir, $-2,38\ud{MPa}$ en la copa.`],
['Límite','Medidas en secuoyas dan valores de ese orden, cerca del punto en que las embolias se vuelven frecuentes.']]}],
fin:['Ese cálculo da una respuesta a por qué no hay árboles de 200 m: no es la resistencia del tronco, sino la del agua a ser estirada.'],
comprueba:[['1000[kg/m^3]*9.81[m/s^2]*110[m]',1.08e6,'Pa'],['1000[kg/m^3]*9.81[m/s^2]*110[m]*1.2',1.29e6,'Pa'],['1000[kg/m^3]*9.81[m/s^2]*110[m]*2.2',2.38e6,'Pa']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos bar de presión hace falta para sostener una columna de agua de 30 m?',calc:'1000[kg/m^3]*9.81[m/s^2]*30[m]/(1[bar])',r:2.94,u:'',pista:'Un bar son 100 000 Pa.',sol:r`$2,94\ud{bar}$, unos $0,1$ por metro.`},
{nivel:'base',p:'Si una planta absorbe 100 L y transpira el 97 %, ¿cuántos litros usa de verdad?',calc:'100[L]*0.03',r:3,u:'L',pista:'Queda el 3 %.',sol:r`$3\ud{L}$: el resto es el precio de abrir los estomas.`},
{nivel:'intermedio',p:'Con Ψs = −0,9 MPa y Ψp = 0,3 MPa, ¿cuánto vale el potencial hídrico en MPa?',calc:'-0.9[MPa]+0.3[MPa]',r:-0.6,u:'MPa',pista:'Suma los dos términos.',sol:r`$-0,6\ud{MPa}$.`},
{nivel:'intermedio',p:'Un roble transpira 300 L al día. ¿Cuántos litros por hora son?',calc:'300[L]/(24[h])',r:12.5,u:'L/h',pista:'Divide entre las horas del día.',sol:r`$12,5\ud{L/h}$, aunque casi todo ocurre de día.`},
{nivel:'carrera',p:'Con una eficiencia de 3 g de carbono por kg de agua, ¿cuántos litros de agua cuesta fijar 1 kg de carbono?',calc:'1000/3',r:333,u:'',pista:'Invierte la eficiencia.',sol:r`$333\ud{L}$ por kilo de carbono, o unos $130$ en una planta C4.`},
{nivel:'carrera',p:'Si el aire al 50 % de humedad tiene un potencial de −95 MPa y la hoja −0,8, ¿cuántas veces mayor es el salto hacia el aire que el de suelo a hoja, si el suelo está a −0,03?',calc:'(95-0.8)/(0.8-0.03)',r:122,u:'',pista:'Compara las dos diferencias.',sol:r`$122$ veces mayor: el tramo seco domina el recorrido.`}],
errores:[
['Creer que la raíz bombea el agua hacia arriba','La presión radicular existe, pero es pequeña: quien tira es la evaporación.'],
['Pensar que el xilema está vivo','Sus células mueren y quedan como tubos; el floema sí está vivo.'],
['Suponer que la transpiración es un desperdicio','Es el precio de abrir los estomas al CO₂.']],
test:[
['base','¿Qué hace subir el agua por el xilema?',['La evaporación en las hojas, que tira de la columna','Una bomba situada en la raíz que empuja el agua hacia arriba','La presión del suelo sobre las raíces'],0,'El agua va estirada.'],
['base','¿Qué transporta el floema?',['Agua y sales minerales desde la raíz hasta las hojas','Azúcares y señales, en la dirección que haga falta','Solo agua, en sentido descendente'],1,'Sus células están vivas.'],
['base','¿Qué porcentaje del agua absorbida se transpira?',['Alrededor de la mitad','Alrededor del 70 %','Alrededor del 97 %'],2,'Es el precio del CO₂.'],
['intermedio','¿Por qué se inutiliza un conducto con una burbuja?',['Porque la columna está bajo tensión y se rompe','Porque la burbuja disuelve la pared del conducto','Porque el aire reacciona con los azúcares del floema'],0,'El agua rodea el tramo roto.'],
['intermedio','¿Cómo se mueve la savia del floema?',['Por flujo de presión, cargando azúcar donde sobra','Por capilaridad en conductos muy finos','Tirada por la evaporación, igual que el xilema'],1,'Por eso puede ir en cualquier dirección.'],
['intermedio','¿Qué pasa si se anilla un árbol?',['Muere en pocas horas por falta de agua','Se detiene de inmediato la fotosíntesis de todas sus hojas','Sigue subiendo agua, pero las raíces se quedan sin azúcar'],2,'Se ha cortado el floema.'],
['carrera','¿Dónde está el mayor salto de potencial hídrico?',['Entre la hoja y el aire, con diferencia','Entre el suelo húmedo y la raíz de la planta','Entre la raíz y el tallo'],0,'El aire seco está a decenas de MPa negativos.'],
['carrera','¿Qué parece limitar la altura máxima de un árbol?',['La resistencia mecánica del tronco a doblarse','La tensión necesaria en el xilema y el riesgo de embolia','La cantidad de luz que llega hasta las hojas de la copa más alta'],1,'Hacia los 120 o 130 m.'],
['carrera','¿Qué nutriente suele ser el limitante en las plantas?',['El hierro, porque es poco soluble en el suelo','El potasio, que se pierde fácilmente con el agua de lluvia','El nitrógeno, pese a ser el gas más abundante del aire'],2,'De ahí la fijación simbiótica.']],
resumen:['El agua sube por tensión, no por empuje.','El xilema está muerto y el floema vivo.','La transpiración es el precio de abrir los estomas al CO₂.','El potencial hídrico marca la dirección del agua en todo el recorrido.'],
fuentes:[BIO('30.5','Transport of Water and Solutes in Plants','30-5-transport-of-water-and-solutes-in-plants'),BIO('31.1','Nutritional Requirements of Plants','31-1-nutritional-requirements-of-plants'),BIO('30.4','Leaves','30-4-leaves')]
})

ampliar('B11.11',{
minutos:50,
pregunta:'¿Cómo sabe una planta que es primavera si no tiene ojos ni reloj?',
clave:r`Tiene las dos cosas, aunque no se parezcan a las nuestras. Unos pigmentos le dicen cuánta luz hay, de qué color y cuánto dura la noche; un oscilador interno de unas veinticuatro horas le dice la hora; y un puñado de hormonas traducen todo eso en crecer, florecer, cerrar estomas o dejar caer la hoja. Sin nervios ni músculos, una planta percibe más variables del ambiente que tú.`,
objetivos:['Enumerar las hormonas vegetales y sus efectos.','Explicar los fotorreceptores y el fotoperiodo.','Describir tropismos y respuestas a la sequía y al ataque.','Calcular dosis, tiempos de respuesta y balances hormonales.'],
requiere:['B11.10','B10.08'],
abre:['B14.04'],
matematicas:[
{t:'Respuesta a la dosis',p:[
r`Muchas respuestas hormonales siguen una curva con óptimo: crecen hasta una concentración y luego caen. Eso explica que la misma auxina estimule el tallo y frene la raíz.`]},
{nivel:'intermedio',t:'Medir la noche',p:[
r`Lo que la planta mide no es el día, sino la noche continua. Un destello en mitad de la noche la parte en dos y anula el efecto.`]}],
niveles:{
base:[
{t:'Cinco hormonas clásicas',p:[
{tabla:{cab:['Hormona','Qué hace','Dónde se nota'],filas:[['Auxina','Alarga células, orienta el crecimiento','Fototropismo, dominancia apical, raíces'],['Citoquinina','Divide células, retrasa el envejecimiento','Brotes laterales, hojas verdes'],['Giberelina','Alarga tallos, rompe la latencia','Germinación, tallos largos'],['Ácido abscísico','Cierra estomas, mantiene la latencia','Sequía, semillas'],['Etileno','Madura, provoca caídas','Frutos, hojas de otoño']]}},
'El etileno es un gas, lo que le da una propiedad curiosa: una manzana madura acelera la maduración de las que tiene al lado. Los fruteros lo usan al revés, guardando la fruta en atmósferas pobres en oxígeno y etileno para que no madure.',
'Hay más: brasinoesteroides, jasmonatos, ácido salicílico y estrigolactonas, descubiertas en este siglo y responsables de controlar la ramificación.']},
{t:'Moverse sin moverse',p:[
{tabla:{cab:['Tropismo','Estímulo','Respuesta'],filas:[['Fototropismo','Luz azul','El tallo se curva hacia la luz'],['Gravitropismo','Gravedad','La raíz baja y el tallo sube'],['Tigmotropismo','Contacto','El zarcillo se enrolla'],['Hidrotropismo','Humedad','La raíz busca agua']]}},
'Charles Darwin y su hijo Francis hicieron en 1880 el experimento clave del fototropismo: taparon la punta de una plántula y dejaron el resto al descubierto, y la planta no se curvó. La punta percibe y el tallo responde, así que hay una señal que viaja. Cuarenta años después se identificó, y era la auxina.']}],
intermedio:[
{t:'Ver sin ojos',p:[
{tabla:{cab:['Fotorreceptor','Qué luz','Para qué'],filas:[['Fitocromo','Rojo y rojo lejano','Germinar, medir la noche, detectar sombra'],['Criptocromo','Azul y ultravioleta A','Ritmo circadiano, abrir estomas'],['Fototropina','Azul','Curvarse hacia la luz, mover cloroplastos'],['UVR8','Ultravioleta B','Protegerse del exceso de ultravioleta']]}},
'El fitocromo es un interruptor de dos estados: la luz roja lo pasa a la forma activa y la roja lejana lo devuelve a la inactiva. Como la luz del sol tiene más rojo y la luz que atraviesa una hoja tiene más rojo lejano, la planta sabe si está a la sombra de otra.',
'Por la noche, la forma activa se convierte lentamente en inactiva. Contando cuánta queda al amanecer, la planta mide la duración de la noche, y de ahí el fotoperiodo.']},
{t:'Florecer a tiempo',p:[
{tabla:{cab:['Tipo','Florece cuando','Ejemplos'],filas:[['De día largo','Las noches se acortan por debajo de un umbral','Espinaca, cebada, lechuga'],['De día corto','Las noches se alargan por encima de un umbral','Crisantemo, soja, arroz'],['Neutra','Por edad o tamaño, no por luz','Tomate, guisante']]}},
'Los nombres son históricos y engañosos: lo que se mide es la noche, no el día. Un destello de luz roja en mitad de la noche impide florecer a una planta de día corto, aunque la oscuridad total haya durado lo suficiente en total.',
'Los cultivadores lo aprovechan desde hace décadas: con lámparas se adelantan o se retrasan floraciones enteras, y así hay crisantemos en cualquier época del año.']}],
carrera:[
{t:'Cerrar la puerta',p:[
r`Cuando la raíz detecta sequía, produce ácido abscísico que viaja por el xilema a las hojas. Allí se une a receptores que activan una cascada y hacen salir iones de las células guarda; el agua las sigue, pierden turgencia y el estoma se cierra.`,
r`El mecanismo es rápido, de minutos, y reversible. El coste es dejar de fijar carbono, así que la planta lo ajusta con mucho cuidado: en general mantiene el estoma lo más abierto que pueda sin llegar a un potencial hídrico peligroso.`,
r`Las plantas CAM llevan esa estrategia al extremo: abren los estomas solo de noche, fijan el CO₂ en un ácido orgánico y lo liberan de día con los estomas cerrados ([[B08.03]]).`]},
{t:'Defenderse',p:[
{tabla:{cab:['Ataque','Respuesta'],filas:[['Herbívoro','Jasmonatos: se fabrican inhibidores de proteasas y compuestos amargos'],['Patógeno','Ácido salicílico: muerte local de células y resistencia sistémica'],['Herida','Señales eléctricas y de calcio que se propagan por la planta'],['Vecino atacado','Compuestos volátiles que preparan a las plantas cercanas']]}},
r`Las señales eléctricas de las plantas son reales y medibles, con velocidades de milímetros o centímetros por segundo, muy lejos de los metros por segundo de un nervio animal. Sirven para coordinar defensas, no para pensar: conviene distinguir el dato de la interpretación entusiasta.`,
r`La comunicación entre plantas por volátiles está bien documentada en varias especies. Lo discutido es si es comunicación en sentido estricto o una consecuencia de que las vecinas espían señales que la atacada no puede evitar emitir.`]},
{t:'Aplicaciones',p:[
{tabla:{cab:['Uso','Hormona'],filas:[['Madurar plátanos tras el transporte','Etileno'],['Uvas sin semilla más grandes','Giberelina'],['Enraizar esquejes','Auxina'],['Micropropagación en placa','Auxina y citoquinina en proporción'],['Herbicidas selectivos','Análogos de auxina, que matan por exceso']]}},
r`Los herbicidas de tipo auxínico, como el 2,4-D, matan a las dicotiledóneas con un crecimiento descontrolado y respetan a las gramíneas. El agente naranja de la guerra de Vietnam era una mezcla de dos de ellos, y su toxicidad vino de una dioxina contaminante del proceso de fabricación, no de la auxina en sí.`]}]},
formulas:[
{n:'Proporción que decide el órgano',f:r`\frac{[auxina]}{[citoquinina]}`,d:'Alta da raíz, baja da brote.'},
{n:'Noche crítica',f:r`t_{noche}>t_c`,d:'Umbral de floración en plantas de día corto.'},
{n:'Fotoequilibrio del fitocromo',f:r`\phi=\frac{P_{fr}}{P_{total}}`,d:'Depende de la proporción rojo y rojo lejano.'},
{n:'Respuesta con óptimo',f:r`R=R_{max}\frac{C}{K+C}e^{-C/C_i}`,d:'Sube y luego cae al inhibirse.'}],
ejemplo:{t:'Interrumpir la noche',p:[
r`Un crisantemo, planta de día corto, necesita noches de más de $11\ud{h}$ para florecer. En un invernadero la noche dura $13\ud{h}$, pero se enciende una luz roja un minuto a mitad de la noche. ¿Florece?`,
{pasos:[
['Noche total',r`$13\ud{h}$, por encima del umbral.`],
['Con el destello',r`Se parte en dos tramos de $6,5\ud{h}$.`],
['Comparación',r`$6,5<11$: ninguno de los dos supera el umbral.`],
['Resultado','No florece. La planta mide oscuridad continua, no tiempo oscuro acumulado.']]}],
fin:['Con un destello de rojo lejano inmediatamente después del rojo, el efecto se cancela y la planta vuelve a florecer: el fitocromo vuelve a su forma inactiva.'],
comprueba:[['13/2',6.5,''],['13-11',2,''],['11-13/2',4.5,'']]},
ejercicios:[
{nivel:'base',p:'Una planta de día corto necesita 12 h de noche. Con días de 14 h, ¿cuántas horas de noche hay?',calc:'24-14',r:10,u:'',pista:'Resta de 24.',sol:r`$10\ud{h}$: no florece, porque necesita más de 12.`},
{nivel:'base',p:'Si una manzana madura acelera 3 días la maduración y el proceso dura 9, ¿en cuántos días se completa?',calc:'9-3',r:6,u:'',pista:'Resta.',sol:r`En $6$ días, por el etileno que desprende.`},
{nivel:'intermedio',p:'Una noche de 15 h se parte con un destello a las 6 h. ¿Cuántas horas tiene el tramo más largo?',calc:'15-6',r:9,u:'',pista:'Resta el primer tramo.',sol:r`$9\ud{h}$: si el umbral está en 11, no florece.`},
{nivel:'intermedio',p:'Con una relación auxina a citoquinina de 10 a 2, ¿cuánto vale el cociente?',calc:'10/2',r:5,u:'',pista:'Divide.',sol:r`$5$: un cociente alto favorece la formación de raíces.`},
{nivel:'carrera',p:'Si el estoma se cierra en 8 minutos y se abre en 25, ¿cuántas veces más tarda en abrir?',calc:'25/8',r:3.13,u:'',pista:'Divide.',sol:r`$3,13$ veces: cerrar es urgente y abrir puede esperar.`},
{nivel:'carrera',p:'Una señal eléctrica vegetal va a 2 cm/s. ¿Cuántos segundos tarda en recorrer 1 m?',calc:'1[m]/(2[cm/s])',r:50,u:'s',pista:'Pasa a las mismas unidades.',sol:r`$50\ud{s}$, frente a los milisegundos de un nervio animal.`}],
errores:[
['Creer que la planta mide la duración del día','Mide la noche continua, y un destello la parte en dos.'],
['Pensar que una hormona vegetal hace siempre lo mismo','La auxina alarga el tallo y frena la raíz, según la concentración.'],
['Tomar las señales eléctricas vegetales por un sistema nervioso','Son mucho más lentas y coordinan defensas, no conducta.']],
test:[
['base','¿Qué hormona madura los frutos y es un gas?',['El etileno','El ácido abscísico','La giberelina'],0,'Una manzana madura acelera a las vecinas.'],
['base','¿Qué mostró el experimento de Darwin con las plántulas?',['Que la raíz percibe la gravedad en su cofia','Que la punta percibe la luz y el tallo responde','Que la luz azul destruye la auxina de la punta del tallo'],1,'Había una señal que viajaba.'],
['base','¿Qué hace el ácido abscísico en la sequía?',['Alarga las raíces para buscar agua','Acelera la caída de las hojas viejas','Cierra los estomas para ahorrar agua'],2,'Viene de la raíz por el xilema.'],
['intermedio','¿Cómo sabe una planta que está a la sombra de otra?',['Por la proporción entre rojo y rojo lejano que mide el fitocromo','Por la temperatura más baja que hace bajo el follaje de la vecina','Por la humedad del aire a ras de suelo'],0,'La clorofila absorbe el rojo.'],
['intermedio','¿Qué pasa con un destello de luz roja en mitad de la noche?',['Adelanta la floración de todas las plantas de día corto del invernadero','Parte la noche en dos e impide florecer a una planta de día corto','No tiene ningún efecto, porque dura muy poco'],1,'Se mide oscuridad continua.'],
['intermedio','¿Para qué sirven los jasmonatos?',['Para abrir los estomas al amanecer','Para romper la latencia de las semillas en primavera','Para activar las defensas frente a los herbívoros'],2,'Inhibidores de proteasas y amargos.'],
['carrera','¿Qué hace una planta CAM con sus estomas?',['Los abre de noche y fija el CO₂ en un ácido orgánico','Los mantiene abiertos todo el día para fijar más carbono','Los cierra de forma permanente y vive de reservas'],0,'Ahorra muchísima agua.'],
['carrera','¿A qué velocidad viajan las señales eléctricas de una planta?',['A metros por segundo, como en un nervio animal','A milímetros o centímetros por segundo','A la velocidad de la luz, porque son eléctricas'],1,'Coordinan defensas.'],
['carrera','¿Por qué fue tóxico el agente naranja?',['Porque las auxinas sintéticas son venenosas para el ser humano','Porque contenía herbicidas en concentraciones mil veces mayores de lo normal','Porque llevaba una dioxina contaminante del proceso de fabricación'],2,'Los análogos de auxina en sí matan plantas, no personas.']],
resumen:['Unas pocas hormonas controlan casi todo el desarrollo vegetal.','Los fotorreceptores informan de cantidad, color y duración de la luz.','Lo que se mide para florecer es la noche continua.','Las defensas se coordinan con hormonas, volátiles y señales eléctricas lentas.'],
fuentes:[BIO('30.6','Plant Sensory Systems and Responses','30-6-plant-sensory-systems-and-responses'),BIO('31.3','Nutritional Adaptations of Plants','31-3-nutritional-adaptations-of-plants')]
})

ampliar('B11.12',{
minutos:55,
pregunta:'¿Por qué un maratoniano sale del calor mejor parado que un galgo?',
clave:r`Porque sudamos. Un humano entrenado es de los pocos animales que puede correr durante horas en el calor del día, porque disipa por evaporación lo que produce. El ejercicio es el mejor laboratorio de fisiología integrada: el músculo pide, el corazón reparte, el pulmón carga, el riñón ahorra y la piel tira el calor. Cuando uno falla, se para todo.`,
objetivos:['Relacionar consumo de oxígeno, gasto cardiaco y potencia.','Explicar los umbrales y la fatiga.','Describir los mecanismos de ganancia y pérdida de calor.','Calcular consumo máximo, sudor necesario y balance térmico.'],
requiere:['B11.05','B11.03','B11.04'],
abre:['B13.02'],
matematicas:[
{t:'Equivalente energético del oxígeno',p:[
r`Cada litro de oxígeno consumido libera unas $5\ud{kcal}$, o $21\ud{kJ}$. Con eso se pasa de consumo a potencia sin medir nada más.`]},
{nivel:'intermedio',t:'Calor latente',p:[
r`Evaporar un litro de sudor se lleva unos $2430\ud{kJ}$, que es lo que permite perder mucho calor con poca masa.`]}],
niveles:{
base:[
{t:'Qué cambia al empezar a correr',p:[
{tabla:{cab:['Variable','Reposo','Ejercicio intenso'],filas:[['Consumo de oxígeno','0,25 L/min','3 a 5 L/min'],['Gasto cardiaco','5 L/min','20 a 40 L/min'],['Ventilación','6 L/min','120 a 200 L/min'],['Flujo al músculo','20 % del total','Más del 80 %'],['Producción de calor','80 W','800 a 1200 W']]}},
'La mayor parte de la energía que quema un músculo se va en calor: el rendimiento mecánico ronda el 20 a 25 %. Correr es, sobre todo, fabricar calor y tener que deshacerse de él.',
'El reparto también cambia: el flujo a la piel sube para perder calor, el del músculo se multiplica por veinte y el del aparato digestivo y el riñón se reduce. Por eso sienta mal correr justo después de comer.']},
{t:'Los tres sistemas, otra vez',p:[
{figura:grafica({x:[0,10],y:[0,100],ejeX:'duración del esfuerzo máximo (min)',ejeY:'aporte relativo (%)',titulo:'Qué sistema domina según la duración',series:[{f:t=>100*Math.exp(-t*8),nombre:'fosfágenos'},{f:t=>100*Math.exp(-((t-0.8)**2)/0.5),nombre:'glucólisis'},{f:t=>100*(1-Math.exp(-t/1.5)),nombre:'oxidativo',raya:true}]}),pie:'A los diez segundos manda la fosfocreatina; al minuto, la glucólisis; pasados tres minutos, el sistema oxidativo aporta ya la mayor parte.'},
'En una carrera de 400 m, que dura menos de un minuto, más de la mitad de la energía es anaeróbica. En una de 1500 m, ya es mayoritariamente aeróbica, aunque no lo parezca por el sufrimiento.']}],
intermedio:[
{t:'Umbrales y fatiga',p:[
'El consumo máximo de oxígeno marca el techo del sistema de transporte, y se mide en mL por kilo y minuto: unos 35 a 45 en una persona sedentaria, 60 a 70 en un aficionado bien entrenado y más de 85 en un ciclista o esquiador de élite.',
'Pero el rendimiento en carrera no lo fija el techo, sino a qué porcentaje de ese techo se puede sostener el esfuerzo. Ahí entran los umbrales: el punto en que el lactato empieza a acumularse más rápido de lo que se aclara.',
{tabla:{cab:['Causa de fatiga','Cuándo'],filas:[['Agotar fosfocreatina','Esprints repetidos'],['Acumulación de protones y fosfato','Esfuerzos de uno a tres minutos'],['Vaciar el glucógeno','Más de 90 minutos: el famoso muro del maratón'],['Calor y deshidratación','Cualquier esfuerzo largo en ambiente cálido'],['Fatiga central','El cerebro reduce el reclutamiento antes del fallo real']]}}]},
{t:'Cuatro formas de perder calor',p:[
{tabla:{cab:['Vía','Cuándo funciona'],filas:[['Radiación','Siempre que el entorno esté más frío que la piel'],['Conducción','En contacto con algo frío, sobre todo agua'],['Convección','Con viento o movimiento'],['Evaporación','Siempre, y es la única si el aire está más caliente que la piel']]}},
'El agua conduce el calor unas veinticinco veces mejor que el aire, y por eso se pasa frío mucho antes en agua a 20 °C que al aire a 20 °C.',
'La humedad lo cambia todo: con humedad alta el sudor no se evapora, gotea, y no sirve de nada. Un ambiente de 35 °C con 80 % de humedad es más peligroso que uno de 45 °C y aire seco.']}],
carrera:[
{t:'Las cuentas del calor',p:[
{f:r`\dot Q=\dot VO_2\cdot 21\ud{kJ/L}\cdot(1-\eta)`},
r`Un corredor que consume $3,5\ud{L/min}$ produce $73,5\ud{kJ/min}$ de energía, de los que el $77\ud{\%}$, unos $57\ud{kJ/min}$, son calor: casi $950\ud{W}$, lo de un radiador pequeño.`,
{f:r`\dot m=\frac{\dot Q}{2430\ud{kJ/L}}`},
r`Para disipar ese calor solo por evaporación harían falta unos $1,4\ud{L}$ de sudor por hora. Las tasas máximas de sudoración están en torno a $1,5$ a $2,5\ud{L/h}$ en personas aclimatadas, y la absorción intestinal de líquido no pasa de $1$ a $1,2\ud{L/h}$: por eso en esfuerzos largos siempre se acumula un déficit.`,
r`Una pérdida del $2\ud{\%}$ del peso corporal ya reduce el rendimiento de forma medible, y por encima del $5\ud{\%}$ el riesgo de golpe de calor crece deprisa.`]},
{t:'Temperatura y límites',p:[
{tabla:{cab:['Temperatura central','Qué pasa'],filas:[['36 a 37,5 °C','Normal'],['38 a 39 °C','Habitual durante el ejercicio intenso'],['Más de 40 °C','Riesgo de golpe de calor'],['Menos de 35 °C','Hipotermia: temblor, torpeza'],['Menos de 30 °C','Arritmias y pérdida de conciencia']]}},
r`La aclimatación al calor se consigue en una o dos semanas: se suda antes, más y con menos sal, y aumenta el volumen de plasma. Es uno de los cambios fisiológicos más rápidos y efectivos que existen.`,
r`La hipótesis de la caza por agotamiento propone que la combinación de bipedismo, sudoración y poco pelo permitió a los humanos perseguir presas hasta su colapso térmico. Hay casos documentados en pueblos cazadores, y encaja con nuestra fisiología, aunque su peso real en la evolución humana sigue discutido.`]},
{t:'Qué cambia con el entrenamiento',p:[
{tabla:{cab:['Adaptación','Efecto'],filas:[['Más volumen de latido','Más gasto cardiaco máximo'],['Más capilares y mitocondrias','Más extracción de oxígeno'],['Más enzimas oxidativas','Más uso de grasa, se ahorra glucógeno'],['Más volumen plasmático','Mejor regulación térmica'],['Mejor economía de carrera','Menos oxígeno para la misma velocidad']]}},
r`El consumo máximo mejora entre un $15$ y un $25\ud{\%}$ con entrenamiento, y ahí se estanca: el resto de la mejora viene de los umbrales y de la economía. Por eso dos personas con el mismo consumo máximo pueden rendir de forma muy distinta.`,
r`La respuesta al entrenamiento varía mucho entre personas, y es en buena parte heredable. Eso no quita que casi todo el mundo mejore: los que menos responden en consumo máximo suelen mejorar igual en salud metabólica.`]}]},
formulas:[
{n:'Energía del oxígeno',f:r`E=\dot VO_2\cdot21\ud{kJ/L}`,d:'Cada litro de oxígeno equivale a 21 kJ.'},
{n:'Calor producido',f:r`\dot Q=E(1-\eta)`,d:r`Con $\eta$ en torno a 0,23.`},
{n:'Sudor necesario',f:r`\dot m=\frac{\dot Q}{2430}`,d:'Litros por hora, si todo se evapora.'},
{n:'Consumo relativo',f:r`\dot VO_{2,rel}=\frac{\dot VO_2}{m}`,d:'En mL por kilo y minuto.'}],
ejemplo:{t:'Cuánto hay que sudar',p:[
r`Un corredor de $70\ud{kg}$ consume $3,2\ud{L/min}$ de oxígeno con un rendimiento del $23\ud{\%}$. ¿Cuánto calor produce y cuánto sudor necesita por hora?`,
{pasos:[
['Energía',r`$3,2\cdot21=67,2\ud{kJ/min}$.`],
['Calor',r`$67,2\cdot0,77=51,7\ud{kJ/min}$, es decir, $862\ud{W}$.`],
['Por hora',r`$51,7\cdot60=3105\ud{kJ/h}$.`],
['Sudor',r`$\frac{3105}{2430}=1,28\ud{L/h}$, si se evapora todo.`]]}],
fin:['Como solo se puede absorber en torno a un litro por hora, en dos horas de carrera el déficit ronda el medio litro o más. Por eso el peso cae en cualquier maratón, y por eso beber en exceso tampoco es la solución.'],
comprueba:[['3.2*21',67.2,''],['3.2*21*0.77',51.7,''],['3.2*21*0.77*60/2430',1.28,'']]},
ejercicios:[
{nivel:'base',p:'Con un consumo de 2,5 L/min de oxígeno, ¿cuántos kJ por minuto se liberan?',calc:'2.5*21',r:52.5,u:'',pista:'21 kJ por litro.',sol:r`$52,5\ud{kJ/min}$.`},
{nivel:'base',p:'Una persona de 70 kg tiene un consumo máximo de 3,5 L/min. ¿Cuántos mL por kilo y minuto son?',calc:'3.5*1000/70',r:50,u:'',pista:'Pasa a mL y divide.',sol:r`$50\ud{mL/(kg\,min)}$, un valor de aficionado en forma.`},
{nivel:'intermedio',p:'¿Cuántos kJ hacen falta para evaporar 0,8 L de sudor?',calc:'0.8*2430',r:1944,u:'',pista:'Multiplica por el calor latente.',sol:r`$1944\ud{kJ}$.`},
{nivel:'intermedio',p:'Una persona de 70 kg pierde 1,8 kg en una carrera. ¿Qué porcentaje de su peso es?',calc:'1.8/70',r:2.57,u:'%',pista:'Divide.',sol:r`$2,57\ud{\%}$: por encima del $2\ud{\%}$, donde el rendimiento ya cae.`},
{nivel:'carrera',p:'Con 900 W de calor y evaporación como única vía, ¿cuántos litros de sudor por hora hacen falta?',calc:'900[W]*3600[s]/(2430[kJ])',r:1.33,u:'',pista:'Pasa los vatios a kJ por hora.',sol:r`$1,33$ litros por hora, cerca del máximo sostenible.`},
{nivel:'carrera',p:'Si la sudoración máxima es 2 L/h y la absorción intestinal 1,1 L/h, ¿cuántos litros de déficit se acumulan en 3 horas?',calc:'(2-1.1)*3',r:2.7,u:'',pista:'Multiplica la diferencia por el tiempo.',sol:r`$2,7\ud{L}$: es imposible mantener el equilibrio en un esfuerzo largo y caluroso.`}],
errores:[
['Creer que el músculo convierte casi toda la energía en movimiento','Tres cuartas partes se van en calor.'],
['Pensar que lo que limita en carrera es el consumo máximo','Pesan más los umbrales y la economía.'],
['Suponer que sudar enfría aunque no se evapore','El sudor que gotea no sirve: lo que enfría es el cambio de estado.']],
test:[
['base','¿Qué rendimiento mecánico tiene el músculo?',['Entre el 20 y el 25 por ciento','Cerca del 60 por ciento de la energía','Más del 80 por ciento'],0,'El resto es calor.'],
['base','¿Qué pasa con el flujo sanguíneo al correr?',['Se reparte por igual entre todos los órganos del cuerpo, como en reposo','Se multiplica en el músculo y se reduce en el digestivo','Solo cambia el flujo a la piel'],1,'Más del 80 % al músculo.'],
['base','¿Qué sistema energético manda en los primeros diez segundos?',['El oxidativo, que es el más eficiente de todos','La glucólisis anaeróbica con producción de lactato','El ATP y la fosfocreatina ya almacenados'],2,'Luego entra la glucólisis.'],
['intermedio','¿Qué mide el consumo máximo de oxígeno?',['El techo del sistema de transporte de oxígeno','El porcentaje de fibras lentas que tiene el músculo','La cantidad de glucógeno almacenada'],0,'En mL por kilo y minuto.'],
['intermedio','¿Qué causa el muro del maratón?',['La acumulación de lactato en los músculos que están activos','El agotamiento del glucógeno pasados unos 90 minutos','Un fallo del corazón por sobrecarga de volumen'],1,'Por eso se come durante la carrera.'],
['intermedio','¿Por qué se pasa más frío en agua que en aire a la misma temperatura?',['Porque el agua está siempre más fría de lo que parece al tacto','Porque el cuerpo produce menos calor dentro del agua','Porque el agua conduce el calor unas veinticinco veces mejor'],2,'La conducción domina.'],
['carrera','¿Cuánto sudor por hora exige disipar unos 900 W solo por evaporación?',['En torno a 1,3 litros por hora','Unos 300 mililitros por hora','Más de cuatro litros por hora de sudor'],0,'Cerca del máximo sostenible.'],
['carrera','¿Qué limita la reposición de líquido en carrera?',['La sensación de sed, que desaparece del todo mientras se corre','La absorción intestinal, de alrededor de un litro por hora','La capacidad del riñón para retener agua'],1,'Por eso se acumula déficit.'],
['carrera','¿Qué cambia con la aclimatación al calor en una o dos semanas?',['Baja la temperatura central de reposo varios grados','Se reduce mucho la producción de calor durante el ejercicio intenso','Se suda antes, más y con menos sal, y sube el volumen de plasma'],2,'Es una adaptación muy rápida.']],
resumen:['El ejercicio integra músculo, corazón, pulmón, riñón y piel.','Tres cuartas partes de la energía del músculo son calor.','La evaporación es la única vía útil cuando el aire está caliente.','El rendimiento depende más de los umbrales y la economía que del techo.'],
fuentes:[ANA('24.6','Energy and Heat Balance','24-6-energy-and-heat-balance'),ANA('10.6','Exercise and Muscle Performance','10-6-exercise-and-muscle-performance'),BIO('33.3','Homeostasis','33-3-homeostasis')]
})
