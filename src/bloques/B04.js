// Bloque B04 · Genética y genómica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B04.01',{
minutos:55,
pregunta:'¿Por qué dos hermanos no son iguales si vienen de los mismos padres?',
clave:r`Porque cada óvulo y cada espermatozoide llevan una mezcla distinta. La **meiosis** reduce los cromosomas a la mitad en dos divisiones. Antes de repartirlos, las parejas intercambian trozos. Después se reparten al azar. Solo con el reparto salen más de ocho millones de combinaciones por persona, y con el intercambio, prácticamente infinitas.`,
objetivos:['Comparar meiosis y mitosis.','Contar cromosomas y ADN en cada etapa.','Calcular combinaciones y longitudes de mapa.','Explicar los errores de reparto y el coste del sexo.'],
requiere:['B03.10'],
abre:['B04.02','B04.05','B04.06','B10.01'],
matematicas:[
{t:'Contar repartos',p:[
r`Si cada una de $n$ parejas se reparte de 2 maneras y no se influyen, hay $2^n$ repartos. Con 23 parejas son $2^{23}=8\,388\,608$.`]},
{nivel:'intermedio',t:'Sucesos independientes',p:[
r`La probabilidad de que ocurran varias cosas independientes es el producto. Si cada pareja de cromosomas se separa bien con probabilidad $0,99$, las 23 lo hacen con $0,99^{23}=0,79$.`]}],
niveles:{
base:[
{t:'La mitad de cada uno',p:[
'Tus células tienen 46 cromosomas en 23 parejas. Los dos de una pareja se llaman **homólogos**: uno vino de tu madre y otro de tu padre. Llevan los mismos genes, a veces en versiones distintas. Una célula así es **diploide**, $2n$.',
'Un óvulo y un espermatozoide tienen 23, uno de cada pareja. Son **haploides**, $n$. Al juntarse vuelven a sumar 46.',
{tabla:{cab:['','Mitosis','Meiosis'],filas:[['Divisiones','1','2'],['Células que salen','2','4'],['Cromosomas en cada una','46','23'],['¿Iguales entre sí?','Sí','No'],['Dónde','Casi todo el cuerpo','Ovarios y testículos']]}}]},
{t:'Las dos divisiones',p:[
{pasos:[
['Copia','Antes de empezar, cada cromosoma se duplica. Tiene dos cromátidas.'],
['Meiosis I','Los homólogos se emparejan, intercambian trozos y se separan. De una célula salen dos con 23 cromosomas dobles.'],
['Meiosis II','Se separan las cromátidas, como en una mitosis. Salen cuatro células con 23 cromosomas sencillos.']]},
'En los hombres, las cuatro son espermatozoides. En las mujeres, una se queda con casi todo el citoplasma y será el óvulo. Las otras, los **corpúsculos polares**, degeneran.']}],
intermedio:[
{t:'Barajar dos veces',p:[
'En la profase I los homólogos se pegan a lo largo, con una cremallera de proteínas, el complejo sinaptonémico. Algunas cromátidas se cortan y se unen cruzadas: es el **sobrecruzamiento**. Los puntos de cruce se ven al microscopio y se llaman **quiasmas**. Además de mezclar, sujetan la pareja hasta que llega la anafase.',
{figura:esquema({alto:220,titulo:'Sobrecruzamiento entre dos cromosomas homólogos',piezas:[['trazo','M60 40h180v14h-180z',{relleno:'var(--c1)'}],['trazo','M60 60h180v14h-180z',{relleno:'var(--c1)'}],['trazo','M60 110h180v14h-180z',{relleno:'var(--c2)'}],['trazo','M60 130h180v14h-180z',{relleno:'var(--c2)'}],['linea',180,67,205,117],['linea',180,117,205,67],['texto',150,28,'homólogo materno'],['texto',150,168,'homólogo paterno'],['flecha',260,92,315,92,''],['trazo','M340 40h180v14h-180z',{relleno:'var(--c1)'}],['trazo','M340 60h120v14h-120z',{relleno:'var(--c1)'}],['trazo','M460 60h60v14h-60z',{relleno:'var(--c2)'}],['trazo','M340 110h120v14h-120z',{relleno:'var(--c2)'}],['trazo','M460 110h60v14h-60z',{relleno:'var(--c1)'}],['trazo','M340 130h180v14h-180z',{relleno:'var(--c2)'}],['texto',430,168,'cuatro cromátidas distintas'],['texto',430,195,'dos recombinantes']]}),pie:'Un cruce afecta a dos de las cuatro cromátidas.'},
'Después, cada pareja se coloca en el ecuador hacia un lado o hacia otro al azar. Es la **segregación independiente**. La fecundación añade otra lotería: cualquier espermatozoide con cualquier óvulo.']},
{t:'El recuento',p:[
r`Se llama $C$ a la cantidad de ADN de un gameto. Una célula en G₁ tiene $2C$. Tras copiar, $4C$. Después de la meiosis I quedan $2C$, y tras la II, $C$. El número de cromosomas pasa de $2n$ a $n$ ya en la **primera** división, que por eso se llama reduccional.`,
'Si una pareja no se separa, un gameto lleva dos copias y otro ninguna. Es la **no disyunción** ([[B04.06]]).']}],
carrera:[
{t:'Al menos un cruce por pareja',p:[
r`Los cruces empiezan con cortes que hace la proteína **SPO11**. La célula fabrica más de cien y repara la mayoría sin intercambio. Quedan entre 1 y 4 cruces por pareja. Se vigilan unos a otros: uno impide que haya otro cerca, la **interferencia**, y siempre queda al menos uno, porque sin quiasma los homólogos se separarían al azar.`,
r`Un cruce produce un 50 % de cromátidas recombinantes. Por definición, cada cruce equivale a $50$ centimorgan de mapa:`,
{f:r`L=50\,\bar x\ud{cM}`},
r`En la meiosis femenina humana hay unos 42 cruces y un mapa de $2100\ud{cM}$, y en la masculina, unos 27 y $1350$. En casi todos nuestros cromosomas se concentran en puntos calientes que marca la proteína PRDM9.`]},
{t:'Un paréntesis de cuarenta años',p:[
r`Los óvulos de una mujer empiezan la meiosis antes de que ella nazca y se detienen en la profase I. Continúan uno a uno, a partir de la pubertad. La cohesina que mantiene unidos los cromosomas se cargó en el feto y apenas se repone. Por eso los fallos aumentan con la edad: el riesgo de trisomía 21 al nacer es de alrededor de 1 entre 1500 a los 20 años y de 1 entre 100 a los 40.`,
r`En los hombres la producción es continua, con más divisiones previas y más errores de copia. Un hijo tiene de 60 a 70 mutaciones nuevas, y cada año más del padre añade una o dos.`]},
{t:'El precio del sexo',p:[
r`Una hembra que se clona pasa todos sus genes. Una sexual pasa la mitad y además produce machos, que no paren. En igualdad de condiciones, la población asexual crecería el doble de deprisa. Es el **coste doble del sexo**.`,
r`¿Por qué abunda entonces? La recombinación junta mutaciones buenas de individuos distintos y separa las malas. Además, los parásitos se adaptan a los genotipos comunes, y cambiar de baraja en cada generación los despista: es la hipótesis de la **Reina Roja**. En caracoles de Nueva Zelanda, las poblaciones con más gusanos parásitos tienen más reproducción sexual.`]}]},
formulas:[
{n:'Combinaciones por segregación',f:r`2^n`,d:r`$n$ es el número de parejas. No cuenta el sobrecruzamiento.`},
{n:'Longitud del mapa genético',f:r`L=50\,\bar x`,d:r`En centimorgan. $\bar x$ es el número medio de cruces por meiosis.`},
{n:'Reparto sin fallos',f:r`P=(1-q)^n`,d:r`$q$ es la probabilidad de que falle una pareja, si todas fallan igual.`},
{n:'Coste doble del sexo',f:r`\frac{N_{asex}}{N_{sex}}=2^t`,d:r`Tras $t$ generaciones, con la mitad de machos y el mismo número de crías por hembra.`}],
ejemplo:{t:'¿Podrían salir dos hermanos idénticos?',p:[
'Calcula la probabilidad de que dos hermanos no gemelos reciban exactamente los mismos cromosomas, olvidando el sobrecruzamiento.',
{pasos:[
['Gametos por progenitor',r`$2^{23}=8,39$ millones distintos.`],
['Combinaciones de los dos',r`$2^{23}\cdot2^{23}=2^{46}=7,04\cdot10^{13}$, setenta billones.`],
['Probabilidad',r`Dado el primer hermano, una entre setenta billones.`],
['Comparar',r`Se calcula que han nacido unos $117\,000$ millones de personas en toda la historia, $600$ veces menos.`]]}],
fin:['El sobrecruzamiento multiplica todavía más las posibilidades. Los gemelos idénticos existen por otra vía: un solo cigoto que se parte en dos.'],
comprueba:[['2^46/1e13',7.037,''],['2^46/117e9',601.4,''],['0.99^23',.7936,'']]},
ejercicios:[
{nivel:'base',p:'Un perro tiene 78 cromosomas. ¿Cuántos tiene un espermatozoide de perro?',calc:'78/2',r:39,u:'',pista:'Uno de cada pareja.',sol:r`$\frac{78}{2}=39$ cromosomas.`},
{nivel:'base',p:'La mosca de la fruta tiene 4 parejas de cromosomas. ¿Cuántos gametos distintos puede formar solo por reparto?',calc:'2^4',r:16,u:'',pista:r`$2^n$.`,sol:r`$2^4=16$ combinaciones.`},
{nivel:'intermedio',p:'Un óvulo humano tiene 3,5 pg de ADN. ¿Cuántos picogramos tiene la célula madre justo antes de la meiosis I?',calc:'4*3.5',r:14,u:'',pista:'Pasa de C a 4C.',sol:r`Antes de empezar tiene $4C=4\cdot3,5=14\ud{pg}$. Tras la primera división, 7, y tras la segunda, 3,5.`},
{nivel:'intermedio',p:'Si cada una de las 23 parejas fallara en el 1 % de las meiosis, ¿qué porcentaje de gametos tendría algún error?',calc:'1-0.99^23',r:20.6,u:'%',pista:'Calcula primero la probabilidad de que todas vayan bien.',sol:r`$0,99^{23}=0,794$. Con error, $1-0,794=0,206$: un $20,6\ud{\%}$. En los óvulos humanos el valor real es de ese orden o mayor.`},
{nivel:'carrera',p:'En un ratón se cuentan 27 quiasmas de media por meiosis. ¿Cuántos centimorgan mide su mapa?',calc:'50*27',r:1350,u:'',pista:'50 por cruce.',sol:r`$50\cdot27=1350\ud{cM}$.`},
{nivel:'carrera',p:'En un estanque aparece una hembra asexual entre 1000 hembras sexuales, y ambas dejan las mismas crías. ¿Cuántas generaciones tarda la línea asexual en igualarlas, si las sexuales se mantienen?',calc:'ln(1000)/ln(2)',r:9.97,u:'',pista:r`$2^t=1000$.`,sol:r`$t=\frac{\ln1000}{\ln2}=9,97$. Diez generaciones bastan. El sexo tiene que dar una ventaja grande y rápida para mantenerse.`}],
errores:[
['Decir que los cromosomas se reducen en la meiosis II','Se reducen en la primera, al separar homólogos. La segunda separa cromátidas.'],
['Confundir homólogos con cromátidas hermanas','Los homólogos vienen de padres distintos. Las hermanas son copias recién hechas.'],
['Creer que un gameto lleva «la mitad de los genes»','Lleva todos los genes, en una sola copia cada uno.']],
test:[
['base','¿Cuántas células salen de una meiosis?',['Dos','Cuatro','Ocho'],1,'Hay dos divisiones seguidas.'],
['base','¿Qué se separa en la meiosis I?',['Las cromátidas hermanas','Las hebras del ADN','Los cromosomas homólogos'],2,'Las cromátidas esperan a la segunda.'],
['base','¿Dónde ocurre la meiosis humana?',['En ovarios y testículos','En la médula ósea','En la piel'],0,'Produce los gametos.'],
['intermedio','¿Qué es un quiasma?',['El centro del huso','La señal visible de un cruce','Un cromosoma sin pareja'],1,'Sujeta además a los homólogos.'],
['intermedio','¿Cuánto ADN tiene una célula tras la meiosis I?',['4C','C','2C'],2,'Cromosomas con dos cromátidas todavía.'],
['intermedio','¿Qué hace única cada combinación, además del reparto al azar?',['El sobrecruzamiento','El tamaño del óvulo','La cantidad de mitocondrias de cada gameto'],0,'Crea cromosomas mezclados.'],
['carrera','¿Por qué sube la trisomía 21 con la edad materna?',['Los óvulos se dividen por mitosis más veces','La sangre transporta menos oxígeno al ovario','La cohesina envejece durante décadas'],2,'Se carga antes de nacer y apenas se repone.'],
['carrera','¿Qué fabrica los cortes que inician los cruces?',['SPO11','La telomerasa','La separasa'],0,'Hace más de cien por meiosis.'],
['carrera','¿Qué predice la Reina Roja?',['Que el sexo desaparece si hay parásitos','Que el sexo compensa donde hay muchos parásitos','Que los machos viven más'],1,'Los parásitos persiguen a los genotipos comunes.']],
resumen:['La meiosis pasa de 2n a n con una copia del ADN y dos divisiones.','El sobrecruzamiento y el reparto al azar generan gametos distintos.','La falta de cruces o la cohesina envejecida provocan errores de reparto.','El sexo cuesta el doble, y la recombinación y los parásitos ayudan a explicar por qué existe.'],
fuentes:[BIO('11.1','The Process of Meiosis','11-1-the-process-of-meiosis'),BIO('11.2','Sexual Reproduction','11-2-sexual-reproduction'),wiki('Meiosis','Meiosis')]
})

ampliar('B04.02',{
minutos:50,
pregunta:'¿Cómo pueden dos personas de ojos marrones tener un hijo de ojos azules?',
clave:r`Porque llevaban la versión escondida. Cada carácter sencillo depende de dos copias de un gen, una de cada progenitor. Si son distintas, la **dominante** puede tapar a la **recesiva**. Al formar gametos, las copias se separan sin mezclarse. Mendel lo dedujo contando guisantes, cuarenta años antes de que nadie hablara de genes.`,
objetivos:['Usar bien gen, alelo, genotipo y fenotipo.','Predecir cruces con uno y varios genes.','Aplicar sumas y productos de probabilidades.','Contrastar proporciones con una ji cuadrado.'],
requiere:['B04.01'],
abre:['B04.03','B04.04','B04.05','B04.08'],
matematicas:[
{t:'Sumar y multiplicar probabilidades',p:[
r`**Y** se multiplica si son independientes: que salgan dos caras es $\frac12\cdot\frac12=\frac14$. **O** se suma si no pueden pasar a la vez: que salga exactamente una cara es $\frac14+\frac14=\frac12$.`]},
{nivel:'intermedio',t:'Al menos uno',p:[
r`Es más fácil calcular lo contrario. Si cada hijo está sano con probabilidad $\frac34$, los tres lo están con $\left(\frac34\right)^3=\frac{27}{64}$. Que alguno esté enfermo es $1-\frac{27}{64}=57,8\ud{\%}$.`]}],
niveles:{
base:[
{t:'Las palabras',p:[
{tabla:{cab:['Palabra','Qué es','Ejemplo'],filas:[['Gen','Trozo de ADN con una instrucción','El del color de la semilla'],['Alelo','Cada versión de un gen','A, amarillo; a, verde'],['Genotipo','Los dos alelos que tienes','Aa'],['Fenotipo','Lo que se ve o se mide','Amarillo'],['Homocigoto','Dos alelos iguales','AA o aa'],['Heterocigoto','Dos alelos distintos','Aa']]}},
'El alelo **dominante** se nota con una sola copia. El **recesivo** necesita dos. Dominante no significa más frecuente ni mejor.']},
{t:'El experimento',p:[
'Gregor Mendel cruzó en Brno, entre 1856 y 1863, unas 28 000 plantas de guisante. Unió razas puras de semilla amarilla y verde. La primera generación, **F₁**, salió toda amarilla. Al cruzar la F₁ consigo misma, el verde reapareció en la cuarta parte de la F₂.',
{tabla:{cab:['Aa × Aa','A','a'],filas:[['**A**','AA amarillo','Aa amarillo'],['**a**','Aa amarillo','aa verde']],pie:'Cuadro de Punnett. Salen 3 amarillos por cada verde.'}},
'**Primera ley**: los dos alelos se separan al formar los gametos. **Segunda ley**: los alelos de genes distintos se reparten de forma independiente. La segunda falla si los genes están cerca en el mismo cromosoma ([[B04.05]]).']}],
intermedio:[
{t:'Varios genes a la vez',p:[
r`Con dos genes, $AaBb\times AaBb$ da la proporción $9:3:3:1$. No hace falta dibujar 16 casillas. Cada gen se trata por separado y se multiplica: con los dos rasgos dominantes, $\frac34\cdot\frac34=\frac9{16}$.`,
r`Con $n$ genes en heterocigosis hay $2^n$ gametos, $3^n$ genotipos y, con dominancia, $2^n$ fenotipos.`,
{nota:'El color de los ojos no es un carácter mendeliano sencillo. Un tramo cerca del gen OCA2 explica buena parte del paso de marrón a azul, y al menos decenas de genes afinan el resultado. Dos personas de ojos azules pueden tener, rara vez, un hijo de ojos marrones.'}]},
{t:'El cruce de prueba',p:[
'Una planta amarilla puede ser AA o Aa. Para saberlo se cruza con una verde, aa. Si sale alguna verde, era Aa. Si salen diez amarillas seguidas, casi seguro que es AA: con Aa eso pasaría una vez de cada 1024.',
'En humanos no se hacen cruces, pero el razonamiento sirve para dar consejo genético. Dos portadores sanos de un alelo de **fibrosis quística** tienen en cada embarazo un 25 % de probabilidad de tener un hijo enfermo. Los hijos anteriores no cambian ese número.']}],
carrera:[
{t:'Qué hay detrás de la dominancia',p:[
r`Muchos alelos recesivos son copias rotas. Con una copia buena se fabrica la mitad de enzima, y suele bastar: el flujo de una ruta metabólica cambia poco al reducir a la mitad una de muchas enzimas. El guisante rugoso de Mendel tiene un trozo de ADN móvil insertado en el gen de una enzima que ramifica el almidón. Acumula azúcar, absorbe agua y al secarse se arruga.`,
r`Un alelo puede ser dominante por tres motivos: media dosis no basta (**haploinsuficiencia**), la proteína mala estropea a la buena (**dominante negativo**, frecuente en los colágenos) o la proteína gana una función dañina, como en la enfermedad de Huntington.`]},
{t:'¿Encajan los datos?',p:[
r`Los recuentos nunca salen exactos. La **ji cuadrado** mide la distancia entre lo observado $O$ y lo esperado $E$:`,
{f:r`\chi^2=\sum\frac{(O-E)^2}{E}`},
r`Se compara con un valor crítico que depende de los **grados de libertad**, las clases menos una. Para un 5 % de significación son $3,84$ con 1 grado, $5,99$ con 2 y $7,81$ con 3. Si $\chi^2$ lo supera, la proporción propuesta encaja mal. Si no, los datos son compatibles con ella, lo que no la demuestra ([[B16.08]]).`,
{figura:grafica({x:[0,12],y:[0,.5],ejeX:'ji cuadrado',ejeY:'densidad',titulo:'Distribución ji cuadrado con 1 y 3 grados de libertad',series:[{f:x=>x<.12?.5:Math.min(.5,Math.exp(-x/2)/Math.sqrt(2*Math.PI*x)),nombre:'1 grado'},{f:x=>Math.sqrt(x)*Math.exp(-x/2)/Math.sqrt(2*Math.PI),nombre:'3 grados',raya:true}],marcas:[{x:7.81,y:.0226,texto:'7,81',color:'var(--c2)'}]}),pie:'A la derecha de 7,81 queda el 5 % del área de la curva de 3 grados.'}]},
{t:'Los guisantes demasiado buenos',p:[
r`En 1936, Ronald Fisher calculó que los resultados de Mendel se acercaban a la teoría más de lo que cabe esperar por azar, con una probabilidad de menos de 1 entre 10 000. Se ha discutido durante décadas si alguien ajustó recuentos dudosos, si Mendel dejaba de contar al llegar a la proporción o si el análisis de Fisher era discutible. Nadie duda de que las leyes son correctas: se han repetido miles de veces.`,
r`Su trabajo se publicó en 1866 y pasó casi inadvertido. En 1900 lo redescubrieron otros investigadores, y dos años después Sutton y Boveri vieron que los cromosomas se comportan igual que los factores de Mendel.`]}]},
formulas:[
{n:'Probabilidad de un genotipo con varios genes',f:r`P=P_1P_2\cdots P_n`,d:'Vale si los genes se reparten de forma independiente.'},
{n:'Al menos un caso',f:r`P=1-(1-p)^n`,d:r`$p$ es la probabilidad en cada intento y $n$ el número de intentos.`},
{n:'Exactamente k casos',f:r`P=\frac{n!}{k!(n-k)!}\,p^k(1-p)^{n-k}`,d:'Distribución binomial. El primer factor cuenta en cuántos órdenes puede ocurrir.'},
{n:'Ji cuadrado',f:r`\chi^2=\sum\frac{(O-E)^2}{E}`,d:'Siempre con recuentos, nunca con porcentajes.'}],
ejemplo:{t:'Los datos de Mendel con dos caracteres',p:[
r`En la F₂ de semillas amarillas o verdes, lisas o rugosas, Mendel contó 315 amarillas lisas, 108 verdes lisas, 101 amarillas rugosas y 32 verdes rugosas. ¿Encajan con $9:3:3:1$?`,
{pasos:[
['Total',r`$315+108+101+32=556$.`],
['Esperados',r`$556\cdot\frac{9}{16}=312,75$, dos veces $104,25$ y $34,75$.`],
['Sumandos',r`$\frac{2,25^2}{312,75}=0,016$, $\frac{3,75^2}{104,25}=0,135$, $\frac{3,25^2}{104,25}=0,101$ y $\frac{2,75^2}{34,75}=0,218$.`],
['Ji cuadrado',r`$0,470$, con 3 grados de libertad.`],
['Conclusión',r`Muy por debajo de $7,81$. Los datos son compatibles con la segunda ley.`]]}],
fin:['Una ji cuadrado tan baja, o menor, sale por azar un 7 % de las veces. Fisher sospechó porque a Mendel le ocurría en casi todos los experimentos.'],
comprueba:[['556*9/16',312.75,''],['2.25^2/312.75+3.75^2/104.25+3.25^2/104.25+2.75^2/34.75',.470,'']]},
ejercicios:[
{nivel:'base',p:'Se cruzan dos plantas Aa y nacen 240. ¿Cuántas esperas que muestren el rasgo recesivo?',calc:'240/4',r:60,u:'',pista:'Un cuarto.',sol:r`$\frac{240}{4}=60$ plantas.`},
{nivel:'base',p:'Un progenitor es Aa y el otro aa. ¿Qué porcentaje de la descendencia será Aa?',calc:'0.5',r:50,u:'%',pista:'El segundo solo da alelos a.',sol:r`La mitad de los gametos del primero llevan A: un $50\ud{\%}$.`},
{nivel:'intermedio',p:'En el cruce AaBbCc × AaBbCc, ¿qué porcentaje de la descendencia es aabbcc?',calc:'(1/4)^3',r:1.5625,u:'%',pista:'Un cuarto por cada gen.',sol:r`$\left(\frac14\right)^3=\frac1{64}=0,015625$, un $1,5625\ud{\%}$.`},
{nivel:'intermedio',p:'Dos portadores sanos de fibrosis quística tienen 3 hijos. ¿Qué probabilidad hay de que alguno esté enfermo, en %?',calc:'1-(3/4)^3',r:57.8,u:'%',pista:'Empieza por la probabilidad de que los tres estén sanos.',sol:r`$1-\left(\frac34\right)^3=1-0,422=0,578$: un $57,8\ud{\%}$.`},
{nivel:'carrera',p:'¿Y la probabilidad de que enferme exactamente 1 de los 3, en %?',calc:'3*0.25*0.75^2',r:42.2,u:'%',pista:'Puede ser el primero, el segundo o el tercero.',sol:r`$3\cdot0,25\cdot0,75^2=0,422$: un $42,2\ud{\%}$.`},
{nivel:'carrera',p:'En una F₂ salen 290 plantas altas y 110 enanas. ¿Cuánto vale la ji cuadrado para la proporción 3 a 1?',calc:'10^2/300+10^2/100',r:1.33,u:'',pista:'Lo esperado es 300 y 100.',sol:r`$\frac{(290-300)^2}{300}+\frac{(110-100)^2}{100}=0,33+1=1,33$. Es menor que $3,84$: encaja.`}],
errores:[
['Pensar que un hijo enfermo «agota» el riesgo','Cada embarazo es independiente. La probabilidad sigue siendo del 25 %.'],
['Creer que lo dominante acaba siendo lo más común','La frecuencia depende de la población, no de la dominancia. Tener seis dedos puede ser dominante y es raro.'],
['Hacer la ji cuadrado con porcentajes','El resultado depende del número de casos. Hay que usar recuentos.']],
test:[
['base','¿Qué genotipo tiene una planta heterocigota?',['Aa','aa','AA'],0,'Dos alelos distintos.'],
['base','¿Cuándo se ve un rasgo recesivo?',['Cuando hay una copia','Nunca en la primera generación ni en las siguientes','Cuando hay dos copias'],2,'El dominante lo tapa si está.'],
['base','¿Qué dice la primera ley de Mendel?',['Los rasgos se mezclan como pinturas','Los dos alelos se separan en los gametos','El dominante elimina al recesivo'],1,'Por eso el recesivo reaparece.'],
['intermedio','¿Qué fracción muestra los dos rasgos dominantes en AaBb × AaBb?',['3/4','9/16','1/16'],1,'Tres cuartos por tres cuartos.'],
['intermedio','¿Para qué sirve un cruce de prueba?',['Para conocer el genotipo de un individuo dominante','Para saber si dos genes son dominantes entre sí','Para obtener razas nuevas'],0,'Se cruza con el homocigoto recesivo.'],
['intermedio','¿Cuántos gametos distintos forma AaBbCc, con genes independientes?',['6','3','8'],2,'Dos elevado a tres.'],
['carrera','¿Por qué suele ser recesiva una copia rota de una enzima?',['Porque la copia rota se borra del genoma','Porque el ADN roto no se copia nunca','Porque media dosis de enzima suele bastar'],2,'El flujo de la ruta cambia poco.'],
['carrera','Una ji cuadrado de 0,47 con 3 grados indica que…',['los datos son compatibles con la hipótesis','la hipótesis queda demostrada sin ninguna duda','los datos son falsos'],0,'Está muy por debajo de 7,81.'],
['carrera','¿Qué es un dominante negativo?',['Un alelo que no se expresa','Una proteína alterada que estropea a la normal','Un alelo que solo tienen los hombres'],1,'Pasa en proteínas que trabajan en grupo.']],
resumen:['Cada gen tiene dos copias que se separan en los gametos.','Los genes en cromosomas distintos se reparten de forma independiente.','Las probabilidades de varios genes se multiplican.','La ji cuadrado dice si los recuentos son compatibles con una proporción.'],
fuentes:[BIO('12.1','Mendel’s Experiments and the Laws of Probability','12-1-mendels-experiments-and-the-laws-of-probability'),BIO('12.2','Characteristics and Traits','12-2-characteristics-and-traits'),BIO('12.3','Laws of Inheritance','12-3-laws-of-inheritance'),wiki('Leyes de Mendel','Leyes_de_Mendel')]
})

ampliar('B04.03',{
minutos:55,
pregunta:'¿Por qué hay cuatro grupos sanguíneos y no dos?',
clave:r`Porque un gen puede tener más de dos versiones y porque no siempre una tapa a la otra. Mendel eligió rasgos muy limpios. En la vida real hay **codominancia**, genes que se tapan entre ellos, genes con varios efectos y personas con el alelo y sin la enfermedad. Las leyes siguen en pie. Cambia el camino del genotipo al fenotipo.`,
objetivos:['Distinguir dominancia incompleta, codominancia y alelos múltiples.','Reconocer la epistasia por sus proporciones.','Manejar penetrancia y expresividad.','Reconocer herencia mitocondrial, impronta y mutaciones que crecen.'],
requiere:['B04.02'],
abre:['B04.04','B04.07','B13.06'],
matematicas:[
{t:'Agrupar dieciseisavos',p:[
r`El cruce $AaBb\times AaBb$ da $9:3:3:1$ sobre 16. Si dos clases se ven iguales, se suman. Por ejemplo, $9:3:4$ sale de juntar la tercera y la cuarta.`]},
{nivel:'intermedio',t:'Probabilidad condicionada',p:[
r`Es la probabilidad de algo sabiendo ya otra cosa. Se divide entre los casos que quedan. Entre los hijos sanos de dos portadores ($1$ AA y $2$ Aa de cada 3), la probabilidad de ser portador es $\frac23$, no $\frac12$.`]}],
niveles:{
base:[
{t:'Cuando ningún alelo tapa al otro',p:[
{tabla:{cab:['Situación','Heterocigoto','Ejemplo'],filas:[['Dominancia completa','Igual que el dominante','Guisante amarillo'],['Dominancia incompleta','Intermedio','Boca de dragón: roja × blanca = rosa'],['Codominancia','Muestra los dos','Grupo sanguíneo AB']]}},
'En la dominancia incompleta, la F₂ sale 1 roja, 2 rosas y 1 blanca. Los alelos no se han mezclado: el rojo y el blanco reaparecen puros.']},
{t:'Los grupos sanguíneos',p:[
'El gen ABO tiene tres alelos principales. **A** y **B** ponen un azúcar distinto en los glóbulos rojos. **O** no pone ninguno. A y B son codominantes, y los dos dominan sobre O.',
{tabla:{cab:['Grupo','Genotipos','Puede recibir glóbulos rojos de'],filas:[['A','AA, AO','A, O'],['B','BB, BO','B, O'],['AB','AB','Todos'],['O','OO','O']]}},
'Una persona del grupo O tiene anticuerpos contra A y contra B, aunque nunca haya recibido sangre. Si se le transfunde sangre equivocada, los glóbulos se rompen. Por eso se comprueba siempre, junto con el Rh, que depende de otro gen.']}],
intermedio:[
{t:'Genes que hablan entre sí',p:[
'En la **epistasia** un gen tapa a otro. En los labradores, el gen B decide pigmento negro o marrón, y el gen E, si el pigmento llega al pelo. Con ee el perro es amarillo, diga lo que diga B.',
{tabla:{cab:['Proporción','Qué ocurre','Ejemplo'],filas:[['9:3:4','El recesivo de un gen tapa al otro','Pelo del labrador'],['12:3:1','El dominante de un gen tapa al otro','Color de la calabaza'],['9:7','Hacen falta los dos dominantes','Flor del guisante de olor'],['15:1','Basta un dominante de cualquiera','Cápsula de la bolsa de pastor']]}},
'Todas suman 16, y eso delata a dos genes independientes. Muchas veces los dos trabajan en la misma ruta, uno antes que otro.',
'El caso contrario es la **pleiotropía**: un gen con muchos efectos. El de la anemia falciforme cambia la sangre, daña huesos y bazo y protege de la malaria ([[B05.04]]).']},
{t:'Tener el alelo no es tener la enfermedad',p:[
r`La **penetrancia** es la parte de los portadores del genotipo que muestra el rasgo. La **expresividad** es cuánto lo muestra cada uno. Con una mutación en BRCA1, el riesgo de cáncer de mama a los 80 años ronda el 70 %, no el 100.`,
'El ambiente cuenta. Un gato siamés tiene una enzima del pigmento que solo funciona en frío: por eso son oscuras las orejas, las patas y la cola. En la **fenilcetonuria**, un bebé con el genotipo enfermo crece bien si se detecta con la prueba del talón y sigue una dieta pobre en fenilalanina.']}],
carrera:[
{t:'La herencia que no sigue a Mendel',p:[
r`**Mitocondrial.** Las mitocondrias llegan con el óvulo. Una madre afectada puede pasar la enfermedad a todos sus hijos, y un padre, a ninguno. La gravedad depende de la proporción de ADN mutado ([[B03.06]]).`,
r`**Impronta genómica.** De unos 100 a 200 genes solo funciona la copia de uno de los progenitores, porque la otra lleva marcas químicas. Si falta un trozo del cromosoma 15 paterno aparece el síndrome de Prader-Willi. Si falta el mismo trozo del materno, el de Angelman, muy distinto.`,
r`**Repeticiones que crecen.** En la enfermedad de Huntington, un triplete CAG se repite. Hasta 26 veces no causa problemas. Con 40 o más la enfermedad aparece siempre si se vive lo suficiente. Entre medias hay riesgo parcial. Como las repeticiones tienden a aumentar al pasar de padres a hijos, sobre todo por vía paterna, cada generación puede enfermar antes: es la **anticipación**.`]},
{t:'Saber si dos mutaciones están en el mismo gen',p:[
r`Dos plantas de flor blanca se cruzan y todos los hijos tienen flor morada. Cada una estaba rota en un gen distinto y aportó la copia buena del otro. Es la **complementación**. Si los hijos salen blancos, las dos mutaciones están en el mismo gen. Con esta prueba, Seymour Benzer dibujó en los años cincuenta el interior de un gen de virus. También explica que dos padres sordos por causas distintas puedan tener hijos que oyen.`,
r`Un alelo **letal** cambia las proporciones. En ratones, el pelaje amarillo $A^y$ es dominante para el color y recesivo para la muerte. Al cruzar dos amarillos nacen 2 amarillos por cada normal, porque la cuarta parte muere antes de nacer.`]},
{t:'Riesgo con información nueva',p:[
r`El consejo genético combina la herencia con lo observado. Es el **teorema de Bayes**: se multiplica la probabilidad inicial de cada hipótesis por lo bien que explica los datos y se reparte el total:`,
{f:r`P(H\mid D)=\frac{P(D\mid H)\,P(H)}{\sum_iP(D\mid H_i)\,P(H_i)}`},
r`Una persona con un $50\ud{\%}$ de haber heredado una enfermedad dominante que da síntomas en el $80\ud{\%}$ de los portadores antes de los 60 llega sana a esa edad. Su riesgo ya no es la mitad: es $\frac{0,5\cdot0,2}{0,5\cdot0,2+0,5\cdot1}=\frac16$.`]}]},
formulas:[
{n:'Genotipos con varios alelos',f:r`G=\frac{k(k+1)}{2}`,d:r`$k$ alelos de un gen. Con los tres del ABO son 6 genotipos y 4 fenotipos.`},
{n:'Riesgo con penetrancia incompleta',f:r`P=P_{\text{genotipo}}\cdot\pi`,d:r`$\pi$ es la penetrancia, entre 0 y 1.`},
{n:'Teorema de Bayes',f:r`P(H\mid D)=\frac{P(D\mid H)P(H)}{\sum_iP(D\mid H_i)P(H_i)}`,d:r`$H$ es la hipótesis, por ejemplo «es portador», y $D$ lo observado.`},
{n:'Cruce con letal recesivo',f:r`1:2:1\ \to\ 2:1`,d:'Desaparece la clase homocigota para el alelo letal.'}],
ejemplo:{t:'¿Qué pasa con los labradores?',p:[
r`Se cruzan labradores negros $BbEe$. De 160 cachorros reunidos de muchas camadas, 86 son negros, 33 marrones y 41 amarillos. ¿Encaja con epistasia $9:3:4$?`,
{pasos:[
['Esperados',r`$160\cdot\frac9{16}=90$ negros, $30$ marrones y $40$ amarillos.`],
['Ji cuadrado',r`$\frac{4^2}{90}+\frac{3^2}{30}+\frac{1^2}{40}=0,178+0,300+0,025=0,503$.`],
['Comparar',r`Con 2 grados de libertad, el valor crítico es $5,99$. Encaja.`],
['Interpretar',r`Los amarillos suman los $eeB\_$ y los $eebb$, $\frac3{16}+\frac1{16}$. Entre ellos, uno de cada cuatro lleva $bb$: tiene la nariz marrón.`]]}],
fin:['Los recuentos del enunciado son inventados para practicar. La proporción y los genes son los reales.'],
comprueba:[['160*9/16',90,''],['16/90+9/30+1/40',.503,''],['0.5*0.2/(0.5*0.2+0.5)',.1667,'']]},
ejercicios:[
{nivel:'base',p:'Se cruzan dos plantas de boca de dragón rosas y nacen 80. ¿Cuántas rosas esperas?',calc:'80/2',r:40,u:'',pista:'La proporción es 1:2:1.',sol:r`La mitad: $40$. Las otras se reparten entre 20 rojas y 20 blancas.`},
{nivel:'base',p:'Una madre es AO y un padre BO. ¿Qué porcentaje de probabilidad hay de que un hijo sea del grupo O?',calc:'0.5*0.5',r:25,u:'%',pista:'Los dos deben dar su alelo O.',sol:r`$\frac12\cdot\frac12=\frac14=25\ud{\%}$. Los otros tres grupos tienen también un 25 % cada uno.`},
{nivel:'intermedio',p:'Dos plantas de guisante de olor AaBb se cruzan (9:7) y dan 320 descendientes. ¿Cuántos tendrán flor morada?',calc:'320*9/16',r:180,u:'',pista:'Hacen falta los dos dominantes.',sol:r`$320\cdot\frac9{16}=180$ moradas y 140 blancas.`},
{nivel:'intermedio',p:'Una enfermedad dominante tiene penetrancia del 70 %. ¿Qué probabilidad de enfermar tiene el hijo de un portador heterocigoto, en %?',calc:'0.5*0.7',r:35,u:'%',pista:'Primero heredar, después enfermar.',sol:r`$0,5\cdot0,7=0,35$: un $35\ud{\%}$.`},
{nivel:'carrera',p:'El hermano sano de una persona con fibrosis quística se empareja con alguien de una población con 1 portador de cada 25. ¿Qué riesgo tiene cada hijo de estar enfermo, en %?',calc:'2/3*1/25*1/4',r:.667,u:'%',tol:.01,pista:'El hermano sano es portador con probabilidad 2/3.',sol:r`$\frac23\cdot\frac1{25}\cdot\frac14=0,00667$, un $0,667\ud{\%}$, 1 de cada 150.`},
{nivel:'carrera',p:'El hijo de una persona con Huntington llega sano a una edad en que el 60 % de los portadores ya tiene síntomas. ¿Qué probabilidad le queda de llevar la mutación, en %?',calc:'0.5*0.4/(0.5*0.4+0.5)',r:28.6,u:'%',pista:'Un portador estaría sano con probabilidad 0,4.',sol:r`$\frac{0,5\cdot0,4}{0,5\cdot0,4+0,5\cdot1}=\frac{0,2}{0,7}=0,286$: un $28,6\ud{\%}$.`}],
errores:[
['Decir que la dominancia incompleta es herencia por mezcla','Los alelos siguen intactos. En la F₂ vuelven los colores puros.'],
['Confundir epistasia con dominancia','La dominancia es entre alelos del mismo gen. La epistasia, entre genes distintos.'],
['Tomar un genotipo de riesgo por una sentencia','La penetrancia y el ambiente cambian el resultado. En la fenilcetonuria, una dieta lo evita.']],
test:[
['base','¿Qué grupo tiene una persona con genotipo AO?',['O','AB','A'],2,'A domina sobre O.'],
['base','Una flor roja y otra blanca dan hijas rosas. ¿Qué es?',['Dominancia incompleta','Epistasia entre dos genes','Codominancia'],0,'El heterocigoto es intermedio.'],
['base','¿Qué pareja no puede tener un hijo del grupo O?',['AO y BO','AB y OO','OO y AO'],1,'La persona AB no tiene ningún alelo O.'],
['intermedio','Una F₂ sale 9:3:4. ¿Qué indica?',['Que un gen tiene tres alelos','Dos genes con epistasia recesiva','Dos genes ligados'],1,'Los dieciseisavos delatan dos genes.'],
['intermedio','¿Qué mide la penetrancia?',['La velocidad con que se pasa a los hijos','La gravedad en cada persona','Qué parte de los portadores muestra el rasgo'],2,'La gravedad es la expresividad.'],
['intermedio','¿Por qué tiene oscuras las orejas un gato siamés?',['Su enzima del pigmento solo funciona en frío','Sus orejas reciben más sol durante el día','Tiene otro gen en las orejas'],0,'El genotipo es igual en todo el cuerpo.'],
['carrera','Dos mutantes blancos dan hijos morados. ¿Qué concluyes?',['Que ha habido una mutación nueva','Que están rotos en genes distintos','Que el blanco es dominante'],1,'Cada uno aporta la copia que le falta al otro.'],
['carrera','Un hombre tiene una enfermedad mitocondrial. ¿Qué riesgo tienen sus hijos por esa vía?',['El 50 %','Todos enfermarán con seguridad','Prácticamente ninguno'],2,'Las mitocondrias vienen de la madre.'],
['carrera','¿Qué causa la anticipación en el Huntington?',['El aumento de las repeticiones CAG','El envejecimiento de la madre','La pérdida progresiva de un cromosoma entero'],0,'Más repeticiones, inicio más temprano.']],
resumen:['La relación entre alelos puede ser completa, incompleta o codominante.','La epistasia cambia las proporciones y conserva el total de 16.','Penetrancia, expresividad y ambiente separan genotipo y fenotipo.','Mitocondrias, impronta y repeticiones se salen de Mendel por razones conocidas.'],
fuentes:[BIO('12.2','Characteristics and Traits','12-2-characteristics-and-traits'),BIO('12.3','Laws of Inheritance','12-3-laws-of-inheritance'),wiki('Epistasia','Epistasia')]
})

ampliar('B04.04',{
minutos:50,
pregunta:'¿Por qué hay muchos más hombres que mujeres daltónicos?',
clave:r`Porque los genes de los pigmentos rojo y verde están en el **cromosoma X**, y un hombre solo tiene uno. Si le toca la copia alterada, no hay otra que la compense. Una mujer necesita dos. Un **árbol genealógico** bien leído permite averiguar cómo se hereda un rasgo y calcular riesgos en familias reales.`,
objetivos:['Predecir cruces con genes del cromosoma X.','Leer un árbol y proponer el tipo de herencia.','Calcular riesgos en una familia.','Explicar la inactivación del X y la determinación del sexo.'],
requiere:['B04.02'],
abre:['B04.06','B13.06'],
matematicas:[
{t:'De frecuencia de alelos a frecuencia de personas',p:[
r`Si un alelo aparece con frecuencia $q$, un hombre, con un solo X, lo muestra con probabilidad $q$. Una mujer necesita dos, y la probabilidad es $q^2$. Con $q=0,08$ salen $8\ud{\%}$ y $0,64\ud{\%}$.`]},
{nivel:'intermedio',t:'Encadenar probabilidades por generaciones',p:[
r`Cada paso de madre a hijo multiplica por $\frac12$. Si una abuela es portadora, su hija lo es con $\frac12$ y su nieto varón está afectado con $\frac12\cdot\frac12=\frac14$.`]}],
niveles:{
base:[
{t:'XX y XY',p:[
'De las 23 parejas, una marca el sexo en nuestra especie. Lo habitual es XX en las mujeres y XY en los hombres. El óvulo siempre lleva X. El espermatozoide, X o Y: de él depende.',
'El X tiene unos 850 genes que codifican proteínas. El Y, unos 60 o 70. Casi todos los genes del X no tienen pareja en el Y. Por eso un alelo recesivo del X se nota siempre en un hombre.',
{tabla:{cab:['Madre portadora × padre sano','X⁺ del padre','Y del padre'],filas:[['**X⁺ de la madre**','Hija sana','Hijo sano'],['**Xᵈ de la madre**','Hija portadora','Hijo daltónico']]}},
'Un padre daltónico no se lo pasa a sus hijos varones: a ellos les da el Y. Todas sus hijas serán al menos portadoras.']},
{t:'Leer un árbol',p:[
'Un cuadrado es un hombre, un círculo una mujer. Relleno significa afectado. Una línea horizontal une a la pareja y de ella cuelgan los hijos.',
{lista:['**Salta generaciones** y afecta por igual a los dos sexos: recesiva en un autosoma, que es un cromosoma no sexual.','**Aparece en todas** las generaciones y pasa de padre a hijo varón: dominante en un autosoma.','**Casi solo hombres**, a través de mujeres sanas: recesiva ligada al X.','**De una madre a todos** sus hijos y nunca del padre: mitocondrial.']}]}],
intermedio:[
{t:'Un árbol real',p:[
'La reina Victoria de Inglaterra era portadora de **hemofilia**, un fallo en la coagulación. Un hijo suyo la padeció y dos o tres hijas la transmitieron a las casas reales de Rusia, Alemania y España. Dos hijos de Alfonso XIII la heredaron de su madre, Victoria Eugenia. En 2009, el análisis de los restos de los Romanov mostró que era hemofilia B, por una mutación en el gen del factor IX.',
{figura:esquema({alto:250,titulo:'Árbol con herencia recesiva ligada al X',piezas:[['trazo','M160 25h30v30h-30z'],['circulo',275,40,16,{relleno:'var(--c4)'}],['linea',190,40,259,40],['linea',225,40,225,80],['linea',95,80,395,80],['linea',95,80,95,100],['linea',245,80,245,100],['linea',395,80,395,100],['trazo','M80 100h30v30h-30z',{relleno:'var(--c2)'}],['circulo',245,116,16,{relleno:'var(--c4)'}],['trazo','M320 100h30v30h-30z'],['linea',261,116,320,116],['circulo',395,116,16],['linea',290,116,290,155],['linea',215,155,365,155],['linea',215,155,215,175],['linea',290,155,290,175],['linea',365,155,365,175],['trazo','M200 175h30v30h-30z',{relleno:'var(--c2)'}],['circulo',290,191,16],['trazo','M350 175h30v30h-30z'],['texto',470,45,'portadora: rosa'],['texto',470,70,'afectado: naranja'],['texto',95,150,'II-1'],['texto',245,152,'II-2'],['texto',215,228,'III-1']]}),pie:'Un tío y un sobrino afectados, unidos por una mujer sana. Es la firma de la herencia ligada al X.'}]},
{t:'El método',p:[
{pasos:[
['Descarta','Un hijo varón afectado de padre afectado y madre sin el alelo excluye el X. Dos padres sanos con un hijo afectado excluyen la dominante con penetrancia completa.'],
['Propón','Elige la hipótesis más sencilla que encaje con todos.'],
['Asigna genotipos','Empieza por los afectados recesivos y por los hombres, que no tienen dudas en el X.'],
['Calcula','Multiplica a lo largo de la línea que une el origen con la persona.']]},
'Un árbol pequeño muchas veces admite varias explicaciones. Hoy se decide secuenciando, pero el árbol indica qué gen buscar.']}],
carrera:[
{t:'Un X apagado',p:[
r`Si las mujeres usaran sus dos X fabricarían el doble de proteínas de esos genes. En el embrión temprano, cada célula apaga uno al azar, y todas sus descendientes conservan la elección. Lo propuso Mary Lyon en 1961. Un ARN que no codifica proteína, **XIST**, recubre el cromosoma elegido y lo compacta.`,
r`Una mujer es un mosaico. La gata tricolor lo enseña en el pelo: el gen naranja está en el X, y cada mancha viene de una célula que apagó uno u otro. Un macho tricolor es rarísimo y suele ser XXY. Entre un 15 y un 25 % de los genes del X humano escapan al apagado, y eso explica en parte los síntomas cuando sobra o falta un X.`,
r`Si el reparto sale muy desigual, una portadora puede tener síntomas. Pasa en algunas mujeres con una copia alterada del gen de la distrofina.`]},
{t:'¿Qué decide el sexo?',p:[
r`En los mamíferos, el gen **SRY** del cromosoma Y inicia el testículo. Si pasa a un X por un cruce anómalo, una persona XX desarrolla testículos. Otros genes de la vía, los receptores hormonales y las propias hormonas pueden variar, y dan lugar a personas intersexuales.`,
r`No es una regla universal. En las aves la hembra es ZW. En los cocodrilos y muchas tortugas decide la temperatura del huevo. En las abejas, los machos nacen de huevos sin fecundar y tienen un solo juego de cromosomas. El pez payaso cambia de sexo cuando muere la hembra dominante.`]},
{t:'Mutaciones nuevas y equilibrio',p:[
r`Una enfermedad ligada al X que impide tener hijos perdería sus alelos con rapidez. Un tercio de los X de la población está en hombres, así que en cada generación se elimina un tercio de los alelos. Si la frecuencia se mantiene es porque aparecen mutaciones nuevas: es la **regla de Haldane**. Predice que un tercio de los casos aislados de distrofia de Duchenne son mutaciones nuevas, con madre no portadora, y los estudios lo confirman a grandes rasgos.`]}]},
formulas:[
{n:'Afectados por un recesivo ligado al X',f:r`P_{\text{hombre}}=q,\qquad P_{\text{mujer}}=q^2`,d:r`$q$ es la frecuencia del alelo, con apareamiento al azar.`},
{n:'Mujeres portadoras',f:r`2q(1-q)`,d:r`Con $q$ pequeña, casi el doble de los hombres afectados.`},
{n:'Riesgo por generaciones',f:r`\left(\tfrac12\right)^m`,d:r`$m$ es el número de pasos desde una portadora segura hasta el hijo varón.`},
{n:'Regla de Haldane',f:r`\mu=\frac q3`,d:r`Tasa de mutación que mantiene la frecuencia $q$ si los hombres afectados no tienen hijos.`}],
ejemplo:{t:'¿Es portadora Laura?',p:[
'La madre de Laura es portadora segura de hemofilia. Laura está sana y tiene dos hijos varones sanos. ¿Qué probabilidad tiene de ser portadora? ¿Y qué riesgo tiene su próximo hijo varón?',
{pasos:[
['Antes de los hijos',r`$\frac12$ de ser portadora.`],
['Lo observado','Una portadora tendría dos hijos sanos con probabilidad $\\frac12\\cdot\\frac12=\\frac14$. Una no portadora, siempre.'],
['Bayes',r`$\frac{\frac12\cdot\frac14}{\frac12\cdot\frac14+\frac12\cdot1}=\frac{1/8}{5/8}=\frac15$.`],
['Próximo varón',r`$\frac15\cdot\frac12=\frac1{10}$, un 10 %.`]]}],
fin:['Los hijos sanos no cambian los genes de Laura. Cambian lo que sabemos de ella. Un análisis del gen lo resolvería del todo.'],
comprueba:[['0.5*0.25/(0.5*0.25+0.5)',.2,''],['0.2*0.5',10,'%'],['0.08^2',.64,'%']]},
ejercicios:[
{nivel:'base',p:'Una mujer portadora de daltonismo tiene un hijo varón con un hombre sin daltonismo. ¿Qué probabilidad hay de que sea daltónico, en %?',calc:'0.5',r:50,u:'%',pista:'La madre le da uno de sus dos X.',sol:r`Recibe el X alterado la mitad de las veces: $50\ud{\%}$.`},
{nivel:'base',p:'Un hombre daltónico tiene 4 hijas con una mujer sin el alelo. ¿Cuántas serán portadoras?',calc:'4*1',r:4,u:'',pista:'¿Qué cromosoma da el padre a sus hijas?',sol:r`Las $4$. Todas reciben el único X de su padre.`},
{nivel:'intermedio',p:'Un 8 % de los hombres de una población es daltónico. ¿Qué porcentaje de mujeres esperas que lo sea?',calc:'0.08^2',r:.64,u:'%',pista:r`$q^2$.`,sol:r`$0,08^2=0,0064$: un $0,64\ud{\%}$, doce veces menos. Es una aproximación, porque en realidad son dos genes, el del rojo y el del verde.`},
{nivel:'intermedio',p:'En esa misma población, ¿qué porcentaje de mujeres es portadora?',calc:'2*0.08*0.92',r:14.7,u:'%',pista:r`$2q(1-q)$.`,sol:r`$2\cdot0,08\cdot0,92=0,147$: un $14,7\ud{\%}$.`},
{nivel:'carrera',p:'Una mujer cuya madre es portadora de hemofilia tiene 3 hijos varones sanos. ¿Qué probabilidad le queda de ser portadora, en %?',calc:'0.5*0.125/(0.5*0.125+0.5)',r:11.1,u:'%',pista:'Aplica el teorema de Bayes.',sol:r`$\frac{0,5\cdot0,125}{0,5\cdot0,125+0,5}=\frac19=0,111$: un $11,1\ud{\%}$.`},
{nivel:'carrera',p:'La distrofia de Duchenne afecta a unos 20 de cada 100 000 niños varones. Según la regla de Haldane, ¿cuántas mutaciones nuevas hay por cada millón de cromosomas X y generación?',calc:'20/100000/3*1e6',r:66.7,u:'',pista:r`$\mu=q/3$.`,sol:r`$q=2\cdot10^{-4}$. $\frac q3=6,67\cdot10^{-5}$: $66,7$ por millón. Es una tasa altísima, porque el gen de la distrofina es el más largo que tenemos.`}],
errores:[
['Creer que un padre puede pasar un rasgo del X a su hijo varón','Le da el Y. El X del hijo siempre viene de la madre.'],
['Llamar ligado al sexo a cualquier rasgo desigual entre sexos','La calvicie depende mucho de hormonas y de genes de varios cromosomas. Estar ligado al sexo significa estar en X o en Y.'],
['Sacar conclusiones de un árbol de cuatro personas','El azar engaña con pocos casos. Hay que decir qué hipótesis siguen siendo posibles.']],
test:[
['base','¿Quién determina si el embrión será XX o XY?',['El óvulo','El espermatozoide','La edad de la madre'],1,'El óvulo siempre aporta un X.'],
['base','Un padre daltónico y una madre sin el alelo tienen un hijo varón. ¿Será daltónico?',['Sí, siempre','La mitad de las veces','No'],2,'Recibe el Y del padre.'],
['base','En un árbol, ¿qué es un círculo relleno?',['Una mujer afectada','Un hombre afectado','Una mujer portadora sana'],0,'Los hombres son cuadrados.'],
['intermedio','Un rasgo pasa de padre a hijo varón en tres generaciones seguidas. ¿Qué descarta?',['La herencia dominante en un autosoma','La herencia ligada al X','Cualquier herencia genética posible'],1,'El hijo no recibe el X de su padre.'],
['intermedio','Dos padres sanos tienen una hija enferma. ¿Qué herencia es la más probable?',['Recesiva en un autosoma','Dominante','Ligada al Y'],0,'Los dos serían portadores.'],
['intermedio','¿Qué mutación confirmó el ADN de los Romanov?',['En la distrofina','En la hemoglobina','En el factor IX'],2,'Era hemofilia B.'],
['carrera','¿Qué hace XIST?',['Repara el cromosoma Y','Activa el testículo','Recubre un X y lo apaga'],2,'Es un ARN que no se traduce.'],
['carrera','Un gato macho es tricolor. ¿Qué cromosomas tiene, casi con seguridad?',['XXY','XY','XO'],0,'Necesita dos X para tener los dos colores.'],
['carrera','¿Por qué tener hijos varones sanos baja la probabilidad de ser portadora?',['Porque el alelo se gasta en cada embarazo','Porque es más raro verlos si lo fuera','Porque los hijos curan a la madre'],1,'Es información nueva, según Bayes.']],
resumen:['Los hombres muestran cualquier alelo recesivo de su único X.','Un árbol se lee descartando hipótesis y asignando genotipos.','En cada célula femenina se apaga un X al azar.','Las mutaciones nuevas mantienen enfermedades ligadas al X que la selección elimina.'],
fuentes:[BIO('12.2','Characteristics and Traits','12-2-characteristics-and-traits'),BIO('13.2','Chromosomal Basis of Inherited Disorders','13-2-chromosomal-basis-of-inherited-disorders'),wiki('Herencia ligada al sexo','Herencia_ligada_al_sexo')]
})

ampliar('B04.05',{
minutos:55,
pregunta:'¿Cómo se dibujó el mapa de un cromosoma antes de saber leer el ADN?',
clave:r`Contando moscas. Dos genes del mismo cromosoma tienden a heredarse juntos, y un sobrecruzamiento puede separarlos. Cuanto más lejos están, más a menudo ocurre. El porcentaje de descendientes **recombinantes** mide la distancia. Lo ideó Alfred Sturtevant en 1911, en una noche, cuando era estudiante, y sirve todavía para encontrar genes de enfermedades.`,
objetivos:['Reconocer genes ligados en un cruce.','Calcular frecuencias de recombinación y ordenar tres genes.','Corregir los cruces dobles.','Interpretar un LOD y el desequilibrio de ligamiento.'],
requiere:['B04.01','B04.02'],
abre:['B04.07','B04.10'],
matematicas:[
{t:'Proporción de recombinantes',p:[
r`Es un porcentaje corriente: los descendientes con combinación nueva entre el total. Si 170 de 1000 la tienen, $\frac{170}{1000}=17\ud{\%}$.`]},
{nivel:'intermedio',t:'Logaritmos en base diez',p:[
r`$\log_{10}x$ es el exponente que hay que poner a 10 para obtener $x$. $\log_{10}1000=3$. Sirve para manejar cocientes enormes: un resultado de 3 significa mil veces más probable.`]}],
niveles:{
base:[
{t:'Genes que viajan juntos',p:[
'Tenemos unos 20 000 genes y solo 23 parejas de cromosomas. Muchos genes comparten cromosoma. A esos se les llama **ligados**, y no cumplen la segunda ley de Mendel.',
'Imagina un cromosoma con los alelos A y B y su pareja con a y b. Los gametos serán sobre todo AB y ab, los **parentales**. Si hay un cruce entre los dos genes aparecen Ab y aB, los **recombinantes**.',
'Una cuerda cortada al azar separa más fácilmente dos nudos lejanos que dos vecinos. Esa es toda la idea del mapa.']},
{t:'Una unidad para la distancia',p:[
'Un 1 % de recombinantes equivale a 1 **centimorgan** (cM), por Thomas Morgan, que trabajó con la mosca de la fruta y recibió el Nobel en 1933.',
r`Si dos genes están muy lejos o en cromosomas distintos, sale un 50 % de recombinantes. Es el máximo: equivale a repartir al azar.`,
'En los humanos, 1 cM corresponde de media a cerca de un millón de letras de ADN. Es una media: hay zonas donde casi nunca se cruza y puntos donde ocurre mucho.']}],
intermedio:[
{t:'Ordenar tres genes',p:[
'Se cruza un triple heterocigoto con un homocigoto recesivo. Cada descendiente revela qué gameto recibió. Salen ocho clases en cuatro parejas.',
{pasos:[
['Las más abundantes','Son las parentales. Muestran cómo estaban colocados los alelos.'],
['Las más raras','Son los **dobles cruces**. El gen que cambia de compañía respecto a las parentales está en el centro.'],
['Distancias','Para cada intervalo, suma sus cruces sencillos y los dobles, y divide entre el total.'],
['Extremos','La distancia entre los de fuera es la suma de las dos.']]},
{figura:esquema({alto:150,titulo:'Mapa de tres genes con sus distancias',piezas:[['trazo','M60 70h440v14h-440z',{relleno:'var(--c1)'}],['linea',100,60,100,94],['linea',240,60,240,94],['linea',450,60,450,94],['texto',100,48,'A'],['texto',240,48,'B'],['texto',450,48,'C'],['texto',170,115,'10 cM'],['texto',345,115,'15 cM']]}),pie:'Las distancias se suman a lo largo del cromosoma.'}]},
{t:'Los cruces que no se ven',p:[
'Si entre dos genes hay dos cruces, los alelos vuelven a quedar como estaban y parece que no pasó nada. Por eso, a distancias grandes, el porcentaje de recombinantes se queda corto.',
r`Si los cruces fueran independientes, la frecuencia de dobles sería el producto de las dos distancias. Suele salir menor. El cociente se llama **coeficiente de coincidencia**, $c$, y la **interferencia** es $1-c$.`]}],
carrera:[
{t:'Funciones de mapa',p:[
r`Si los cruces se reparten al azar, sin interferencia, la función de **Haldane** relaciona la distancia real $d$, en morgan, con la recombinación observada $r$:`,
{f:r`r=\tfrac12\left(1-e^{-2d}\right)`},
{figura:grafica({x:[0,2],y:[0,.6],ejeX:'distancia (morgan)',ejeY:'fracción de recombinantes',titulo:'Función de mapa de Haldane',series:[{f:x=>.5*(1-Math.exp(-2*x)),nombre:'Haldane'},{f:x=>x<.6?x:NaN,nombre:'sin corregir',raya:true}],marcas:[{x:.255,y:.2,texto:'20 %'}]}),pie:'Cerca del origen las dos coinciden. Después la recombinación se satura en la mitad.'},
r`Se razona así: si hay al menos un cruce entre dos genes, la mitad de las cromátidas salen recombinantes, sea cual sea el número de cruces. Y no hay ninguno con probabilidad $e^{-2d}$.`]},
{t:'Buscar genes en familias',p:[
r`En humanos no se diseñan cruces. Se compara cuánto más probable es lo observado si hay ligamiento con recombinación $\theta$ que si no lo hay. Con $R$ recombinantes en $n$ hijos informativos:`,
{f:r`Z(\theta)=\log_{10}\frac{\theta^R(1-\theta)^{n-R}}{0,5^n}`},
r`Es la **puntuación LOD**. Por convenio, 3 o más apoya el ligamiento y $-2$ o menos lo descarta. Mil a uno parece mucho, pero la probabilidad previa de que dos genes al azar estén ligados es pequeña, alrededor del 5 %. Al combinarlas queda en torno a un 95 % de confianza.`,
r`Así se localizó en 1983 la enfermedad de Huntington en el cromosoma 4, con una gran familia de Venezuela. Encontrar el gen costó diez años más.`]},
{t:'Ligamiento en toda una población',p:[
r`Una mutación nace en un cromosoma concreto, rodeada de ciertas variantes. Con las generaciones, los cruces recortan ese entorno. Mientras quede asociación hay **desequilibrio de ligamiento**, $D=p_{AB}-p_Ap_B$, que se deshace a ritmo $r$:`,
{f:r`D_t=D_0(1-r)^t`},
r`En humanos se extiende por bloques de miles a decenas de miles de letras. Gracias a eso basta leer un millón de marcadores para representar los demás, y de ahí viven los estudios de asociación ([[B04.10]]).`]}]},
formulas:[
{n:'Frecuencia de recombinación',f:r`r=\frac{\text{recombinantes}}{\text{total}}`,d:'Entre 0 y 0,5. Por debajo de 0,1 coincide casi con la distancia en morgan.'},
{n:'Interferencia',f:r`I=1-\frac{DC_{obs}}{r_1r_2N}`,d:'Compara los cruces dobles observados con los esperados si fueran independientes.'},
{n:'Función de Haldane',f:r`d=-\tfrac12\ln(1-2r)`,d:r`$d$ en morgan. Supone que no hay interferencia.`},
{n:'Puntuación LOD',f:r`Z=\log_{10}\frac{\theta^R(1-\theta)^{n-R}}{0,5^n}`,d:r`$R$ recombinantes entre $n$ descendientes informativos.`}],
ejemplo:{t:'Un cruce de tres puntos',p:[
r`Un triple heterocigoto se cruza con $abc/abc$ y da 1000 descendientes: ABC 385, abc 383, aBC 45, Abc 43, ABc 67, abC 71, AbC 2 y aBc 4. Ordena los genes y calcula el mapa.`,
{pasos:[
['Parentales','ABC y abc, las más abundantes.'],
['Dobles','AbC y aBc, 6 en total. Respecto a las parentales cambia B: está en el centro.'],
['Distancia A-B',r`Se separan en aBC, Abc y los dobles: $\frac{45+43+6}{1000}=9,4\ud{cM}$.`],
['Distancia B-C',r`ABc, abC y los dobles: $\frac{67+71+6}{1000}=14,4\ud{cM}$.`],
['Interferencia',r`Dobles esperados: $0,094\cdot0,144\cdot1000=13,5$. Observados, 6. $c=0,443$ e $I=0,557$.`]]}],
fin:['Un cruce reduce a menos de la mitad la probabilidad de otro cerca. Si se mirara solo A y C saldrían 22,6 cM en vez de 23,8, porque los dobles pasarían inadvertidos.'],
comprueba:[['(45+43+6)/1000',9.4,'%'],['(67+71+6)/1000',14.4,'%'],['1-6/(0.094*0.144*1000)',.5567,''],['385+383+45+43+67+71+2+4',1000,'']]},
ejercicios:[
{nivel:'base',p:'En un cruce de prueba salen 412 y 418 parentales, y 86 y 84 recombinantes. ¿Qué porcentaje de recombinación hay?',calc:'(86+84)/(412+418+86+84)',r:17,u:'%',pista:'Recombinantes entre total.',sol:r`$\frac{170}{1000}=0,17$: un $17\ud{\%}$, 17 cM.`},
{nivel:'base',p:'Dos genes están a 8 cM. De 500 descendientes de un cruce de prueba, ¿cuántos esperas recombinantes?',calc:'500*0.08',r:40,u:'',pista:'1 cM es un 1 %.',sol:r`$500\cdot0,08=40$ descendientes.`},
{nivel:'intermedio',p:'Dos intervalos vecinos miden 10 y 20 cM. Sin interferencia, ¿cuántos dobles cruces esperas en 1000 descendientes?',calc:'0.1*0.2*1000',r:20,u:'',pista:'Multiplica las dos probabilidades.',sol:r`$0,10\cdot0,20\cdot1000=20$.`},
{nivel:'intermedio',p:'En ese cruce solo se ven 8 dobles. ¿Cuánto vale la interferencia?',calc:'1-8/20',r:.6,u:'',pista:'1 menos observados entre esperados.',sol:r`$1-\frac8{20}=0,6$. Se pierden seis de cada diez dobles cruces.`},
{nivel:'carrera',p:'Se observa un 20 % de recombinantes entre dos genes. ¿Qué distancia real da la función de Haldane, en centimorgan?',calc:'-0.5*ln(1-2*0.2)*100',r:25.5,u:'',pista:r`$d=-\frac12\ln(1-2r)$, en morgan.`,sol:r`$-\frac12\ln0,6=0,255$ morgan, es decir, $25,5\ud{cM}$. Cinco de ellos estaban ocultos por cruces dobles.`},
{nivel:'carrera',p:'En una familia, 1 de 10 hijos informativos es recombinante. ¿Cuánto vale el LOD para θ = 0,1?',calc:'ln(0.1*0.9^9/0.5^10)/ln(10)',r:1.6,u:'',tol:.01,pista:'Aplica la fórmula con R = 1.',sol:r`$\log_{10}\frac{0,1\cdot0,9^9}{0,5^{10}}=\log_{10}39,7=1,60$, es decir, $1,6$. No llega a 3: hacen falta más familias. Los LOD de familias distintas se suman.`}],
errores:[
['Creer que dos genes del mismo cromosoma siempre están ligados','Si están muy lejos se reparten como si fueran independientes, con un 50 % de recombinación.'],
['Olvidar los dobles cruces al sumar','Cada doble es un cruce en los dos intervalos. Hay que contarlo en ambos.'],
['Tomar los centimorgan por una longitud física','Miden recombinación. La relación con las letras de ADN cambia a lo largo del cromosoma y entre sexos.']],
test:[
['base','¿Qué son dos genes ligados?',['Los que hacen lo mismo','Los que están cerca en el mismo cromosoma','Los que son dominantes a la vez'],1,'Tienden a heredarse juntos.'],
['base','¿Qué porcentaje de recombinación es el máximo?',['50 %','100 %','25 %'],0,'Equivale al reparto al azar.'],
['base','¿Qué separa a dos genes ligados?',['Una mutación','La fecundación','Un sobrecruzamiento'],2,'Tiene que caer entre los dos.'],
['intermedio','En un cruce de tres puntos, ¿cuáles son los dobles recombinantes?',['Las clases más raras','Las clases más abundantes','Las clases intermedias del recuento'],0,'Necesitan dos cruces a la vez.'],
['intermedio','Una interferencia de 1 significa que…',['los cruces no se afectan','no hay ningún doble cruce','los dos genes son el mismo'],1,'La coincidencia es cero.'],
['intermedio','¿Por qué la recombinación subestima distancias grandes?',['Porque el ADN se estira','Porque los genes lejanos se pierden durante la meiosis','Porque los cruces dobles devuelven los alelos a su sitio'],2,'Parecen parentales.'],
['carrera','Un LOD de 3 significa que el ligamiento explica los datos…',['3 veces mejor','30 veces mejor que el azar en esa familia','1000 veces mejor'],2,'Es un logaritmo en base 10.'],
['carrera','¿Qué ocurre con el desequilibrio de ligamiento al pasar las generaciones?',['Disminuye','Aumenta','Se mantiene siempre constante'],0,'La recombinación lo deshace.'],
['carrera','¿Cómo se localizó el gen de la enfermedad de Huntington?',['Leyendo todo el genoma','Siguiendo marcadores en una gran familia','Cruzando ratones con personas enfermas'],1,'Fue en 1983, por ligamiento.']],
resumen:['Los genes cercanos se heredan juntos y el sobrecruzamiento los separa.','El porcentaje de recombinantes mide distancia: 1 % es 1 cM.','Los dobles cruces indican el gen central y obligan a corregir distancias.','El LOD busca ligamiento en familias, y el desequilibrio de ligamiento, en poblaciones.'],
fuentes:[BIO('13.1','Chromosomal Theory and Genetic Linkage','13-1-chromosomal-theory-and-genetic-linkage'),BIO('17.2','Mapping Genomes','17-2-mapping-genomes'),wiki('Ligamiento','Ligamiento')]
})

ampliar('B04.06',{
minutos:50,
pregunta:'¿Qué pasa si te toca un cromosoma de más?',
clave:r`Que cientos de genes trabajan con una dosis equivocada. La mayoría de los embriones con un número anómalo no llega a nacer. La excepción más conocida es la **trisomía 21**, el síndrome de Down. Los cromosomas también pueden romperse, invertirse o intercambiar trozos. A las plantas, en cambio, les sientan bien los juegos completos de más, y sin ellos no habría trigo de pan.`,
objetivos:['Distinguir aneuploidía, poliploidía y cambios de estructura.','Localizar en qué división falló el reparto.','Interpretar un cribado prenatal con probabilidades.','Predecir los gametos de un portador de translocación.'],
requiere:['B04.01'],
abre:['B05.06','B13.04','B13.06'],
matematicas:[
{t:'Una parte de cada muchos',p:[
r`«1 de cada 700» es $\frac1{700}=0,14\ud{\%}$. En $330\,000$ nacimientos se esperan $\frac{330\,000}{700}=471$.`]},
{nivel:'intermedio',t:'De cada cien positivos, ¿cuántos lo son?',p:[
r`El valor predictivo es $\frac{\text{positivos verdaderos}}{\text{todos los positivos}}$. Si la enfermedad es rara, los falsos positivos de la multitud sana pesan mucho, aunque la prueba falle poco.`]}],
niveles:{
base:[
{t:'Contar cromosomas',p:[
'El **cariotipo** es la foto ordenada de los cromosomas de una célula. Una **aneuploidía** es un cromosoma de más o de menos.',
{tabla:{cab:['Cambio','Nombre','Qué supone'],filas:[['Tres copias del 21','Síndrome de Down','Discapacidad intelectual de grado variable, cardiopatía en cerca de la mitad'],['Tres copias del 18','Síndrome de Edwards','Muy grave, pocos superan el primer año'],['XXY','Síndrome de Klinefelter','Hombres con testículos pequeños, a menudo sin diagnosticar'],['Un solo X','Síndrome de Turner','Mujeres de talla baja, con ovarios que no funcionan'],['Un solo cromosoma de una pareja no sexual','Monosomía','Incompatible con la vida']]}},
'Los cromosomas sexuales toleran mejor los cambios, porque los X sobrantes se apagan y el Y tiene pocos genes.']},
{t:'Romper y pegar',p:[
'En una **deleción** falta un trozo. En una **duplicación** se repite. En una **inversión** gira. En una **translocación** pasa a otro cromosoma.',
'Quien lleva una inversión o una translocación **equilibrada** no ha perdido nada y suele estar sano. Los problemas llegan al tener hijos, porque los gametos pueden salir desequilibrados.',
'Tener juegos completos de más es la **poliploidía**. Es muy común en plantas: la patata tiene cuatro juegos, el trigo de pan seis y la fresa ocho. El plátano que comes tiene tres y por eso no da semillas.']}],
intermedio:[
{t:'Dónde falló el reparto',p:[
{tabla:{cab:['Falla en','Gametos que salen','Qué lleva el gameto con dos copias'],filas:[['Meiosis I','Los cuatro anormales: 2 con una de más, 2 con una de menos','Los dos homólogos, distintos'],['Meiosis II','2 normales, 1 con una de más, 1 con una de menos','Dos cromátidas hermanas, iguales cerca del centrómero']]}},
'Con marcadores de ADN se puede averiguar. En el síndrome de Down, más del 90 % de los casos viene del óvulo, y unas tres cuartas partes de esos, de la primera división.',
'Entre los abortos espontáneos del primer trimestre, cerca de la mitad tiene un cromosoma de más o de menos. La trisomía 16 es de las más frecuentes en la concepción, y casi nunca se ve en un recién nacido.']},
{t:'El trigo y sus tres abuelos',p:[
'El trigo de pan tiene 42 cromosomas: 6 juegos de 7. Procede de tres especies silvestres distintas. Al cruzarse dos, el híbrido era estéril, porque sus cromosomas no encontraban pareja. Al duplicarse todos, cada uno la tuvo. Ese proceso crea una especie nueva en una o dos generaciones ([[B05.06]]).',
'La **colchicina** impide montar el huso y duplica los cromosomas. Con ella se obtienen plantas tetraploides. Cruzándolas con las normales salen triploides, como la sandía sin pepitas.']}],
carrera:[
{t:'Portadores de una translocación',p:[
r`En una **translocación robertsoniana** se unen los brazos largos de dos cromosomas, por ejemplo el 14 y el 21. El portador tiene 45 cromosomas y está sano. Al formar gametos, las tres piezas se reparten de seis maneras. Tres dan embriones inviables. Las otras tres dan un hijo normal, un portador sano y un hijo con síndrome de Down.`,
r`En teoría serían un tercio cada una. Los datos dan menos: entre un 10 y un 15 % de hijos con Down si la portadora es la madre y alrededor de un 1 % si es el padre. Un caso extremo es el de la translocación entre los dos cromosomas 21: todos los hijos que nazcan tendrán la trisomía.`,
r`En una **inversión**, los homólogos tienen que formar un bucle para emparejarse. Un cruce dentro del bucle produce cromátidas con trozos repetidos y perdidos, y esos gametos no prosperan. Por eso una inversión mantiene juntos los alelos que contiene, como un bloque, y tiene un papel en la evolución.`]},
{t:'Analizar sin tocar al feto',p:[
r`Desde la semana 10, alrededor del 10 % del ADN suelto en la sangre de la madre procede de la placenta. Si el feto tiene tres copias del 21, la proporción de fragmentos de ese cromosoma sube de $1$ a`,
{f:r`1+\frac f2`},
r`donde $f$ es la fracción fetal. Con $f=0,10$, un 5 % más. Se detecta contando millones de fragmentos. Es un **cribado**: un positivo se confirma con una amniocentesis o una biopsia de corion.`,
r`Los **microarrays** y la secuenciación ven deleciones y duplicaciones demasiado pequeñas para el microscopio. La de 22q11.2, de unos 3 millones de letras, causa el síndrome de DiGeorge. Muchas ocurren entre secuencias repetidas que se confunden durante la meiosis.`]},
{t:'Dosis, tumores e historia',p:[
r`En la mayoría de los genes, tres copias producen cerca de un 50 % más de ARN. El desajuste rompe el equilibrio entre piezas que deben ir en proporción. En el síndrome de Down, la copia extra de **APP** explica la aparición temprana de alzhéimer.`,
r`Los tumores suelen ser aneuploides. El **cromosoma Filadelfia**, una translocación entre el 9 y el 22, crea el gen de fusión BCR-ABL y fue el primer cambio cromosómico ligado a un cáncer, en 1960 ([[B13.04]]).`,
r`Nuestro cromosoma 2 es la unión, punta con punta, de dos que siguen separados en los demás grandes simios. En el punto de unión quedan restos de telómeros enfrentados. Por eso ellos tienen 48 y nosotros 46. Y nuestro linaje vivió dos duplicaciones del genoma entero hace unos 500 millones de años.`]}]},
formulas:[
{n:'Cromosomas de un poliploide',f:r`N=k\,x`,d:r`$k$ juegos de $x$ cromosomas. En el trigo de pan, $6\cdot7=42$.`},
{n:'Exceso de fragmentos en sangre materna',f:r`1+\frac f2`,d:r`$f$ es la fracción de ADN fetal, con trisomía en todas las células de la placenta.`},
{n:'Valor predictivo positivo',f:r`\mathrm{VPP}=\frac{s\,p}{s\,p+(1-e)(1-p)}`,d:r`$s$ es la sensibilidad, $e$ la especificidad y $p$ la frecuencia de la enfermedad en el grupo.`},
{n:'Gametos equilibrados de un triploide',f:r`P=2\left(\tfrac12\right)^x`,d:r`Probabilidad de que todos los cromosomas sobrantes vayan al mismo lado.`}],
ejemplo:{t:'El mismo positivo a dos edades',p:[
r`Un cribado en sangre materna detecta el $99,5\ud{\%}$ de las trisomías 21 y da un $0,1\ud{\%}$ de falsos positivos. ¿Qué significa un positivo a los 40 años, con riesgo de 1 entre 100, y a los 20, con 1 entre 1500?`,
{pasos:[
['A los 40, verdaderos',r`$0,995\cdot0,01=0,00995$.`],
['A los 40, falsos',r`$0,001\cdot0,99=0,00099$.`],
['Valor predictivo',r`$\frac{0,00995}{0,00995+0,00099}=0,910$, un 91 %.`],
['A los 20',r`Verdaderos, $\frac{0,995}{1500}=0,000663$. Falsos, $0,000999$. Valor predictivo, un 40 %.`]]}],
fin:['La prueba es la misma. Cambia el grupo. A los 20 años, seis de cada diez positivos serían falsos, y por eso nadie debe decidir sin confirmarlo ([[B13.10]]).'],
comprueba:[['0.995*0.01/(0.995*0.01+0.001*0.99)',91,'%'],['(0.995/1500)/(0.995/1500+0.001*1499/1500)',39.9,'%'],['1+0.1/2',1.05,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos juegos de cromosomas tiene el trigo de pan, con 42 cromosomas y 7 por juego?',calc:'42/7',r:6,u:'',pista:'Divide.',sol:r`$\frac{42}{7}=6$ juegos: es hexaploide.`},
{nivel:'base',p:'Si 1 de cada 700 recién nacidos tiene síndrome de Down, ¿cuántos esperas en 350 000 nacimientos?',calc:'350000/700',r:500,u:'',pista:'Divide.',sol:r`$\frac{350\,000}{700}=500$ nacimientos. En países con cribado prenatal nacen menos.`},
{nivel:'intermedio',p:'Un par de cromosomas falla en la meiosis II de una sola de las dos células. ¿Qué porcentaje de los cuatro gametos es normal?',calc:'2/4',r:50,u:'%',pista:'La otra célula se dividió bien.',sol:r`Dos de cuatro: $50\ud{\%}$. Si hubiera fallado en la meiosis I, ninguno.`},
{nivel:'intermedio',p:'La fracción fetal es del 12 %. ¿Qué porcentaje de fragmentos del cromosoma 21 hay de más con un feto con trisomía?',calc:'0.12/2',r:6,u:'%',pista:'La mitad de la fracción fetal.',sol:r`$\frac{0,12}{2}=0,06$: un $6\ud{\%}$ más.`},
{nivel:'carrera',p:'El plátano comercial es triploide con 11 cromosomas por juego. ¿Qué porcentaje de sus gametos saldría equilibrado, con 11 o 22 cromosomas?',calc:'2*0.5^11',r:.0977,u:'%',tol:.01,pista:r`$2\left(\frac12\right)^{11}$.`,sol:r`$\frac{2}{2048}=0,000977$, un $0,0977\ud{\%}$: menos de uno entre mil. Por eso no tiene semillas y se planta por esquejes.`},
{nivel:'carrera',p:'Una prueba con sensibilidad 99 % y especificidad 99,9 % se usa para una trisomía de 1 entre 5000. ¿Qué porcentaje de los positivos es verdadero?',calc:'0.99*0.0002/(0.99*0.0002+0.001*0.9998)',r:16.5,u:'%',pista:'Usa la fórmula del valor predictivo.',sol:r`$\frac{0,000198}{0,000198+0,0009998}=0,165$: un $16,5\ud{\%}$.`}],
errores:[
['Pensar que la trisomía 21 es siempre hereditaria','Más del 90 % de los casos son un error al azar de una meiosis. Solo una pequeña parte viene de una translocación de los padres.'],
['Confundir aneuploidía y poliploidía','La primera es un cromosoma suelto de más o de menos. La segunda, juegos enteros.'],
['Tomar un cribado por un diagnóstico','Da un riesgo. El diagnóstico exige mirar los cromosomas del feto.']],
test:[
['base','¿Cuántos cromosomas tiene una persona con síndrome de Down, por lo general?',['45','46','47'],2,'Tiene tres copias del 21.'],
['base','¿Qué es una inversión?',['Un trozo de cromosoma girado','Un cromosoma que falta','Un juego de cromosomas de más'],0,'No se pierde material.'],
['base','¿Por qué no tiene semillas el plátano?',['Porque se cosecha verde','Porque tiene tres juegos de cromosomas','Porque le quitan las semillas'],1,'Su meiosis no puede repartirlos bien.'],
['intermedio','Un gameto lleva los dos homólogos, distintos, de una pareja. ¿Dónde falló?',['En la meiosis II','En la meiosis I','En la fecundación'],1,'No se separaron los homólogos.'],
['intermedio','¿Qué hace la colchicina?',['Impide que se forme el huso','Corta los cromosomas en trozos','Junta dos especies'],0,'Los cromosomas quedan duplicados en una célula.'],
['intermedio','¿Por qué se toleran mejor los X sobrantes?',['Porque tienen muy pocos genes','Porque la célula los expulsa en cada división','Porque se apagan'],2,'Se inactivan todos menos uno.'],
['carrera','Una madre tiene una translocación equilibrada 14/21. ¿Qué riesgo real de Down tienen sus hijos?',['Entre el 10 y el 15 %','El 100 %','El mismo que cualquiera'],0,'En teoría sería un tercio de los viables.'],
['carrera','¿Qué efecto tiene una inversión en la recombinación?',['La duplica en todo el cromosoma','No tiene efecto','Los cruces dentro del bucle dan gametos inviables'],2,'Los alelos de dentro se heredan en bloque.'],
['carrera','¿Qué señal queda en nuestro cromosoma 2 de su origen?',['Un gen de más de chimpancé','Telómeros enfrentados en el interior','Dos centrómeros activos'],1,'Es la unión de dos cromosomas ancestrales.']],
resumen:['Un cromosoma de más o de menos desajusta cientos de genes a la vez.','Casi todas las trisomías vienen de errores al azar en la meiosis, sobre todo materna.','Un reordenamiento equilibrado no da síntomas, pero puede dar gametos desequilibrados.','La poliploidía es rara en animales y muy productiva en plantas.'],
fuentes:[BIO('13.2','Chromosomal Basis of Inherited Disorders','13-2-chromosomal-basis-of-inherited-disorders'),BIO('11.1','The Process of Meiosis','11-1-the-process-of-meiosis'),wiki('Aneuploidía','Aneuploid%C3%ADa')]
})

ampliar('B04.07',{
minutos:60,
pregunta:'¿Cuánto de tu altura viene de tus genes?',
clave:r`La pregunta no tiene respuesta para ti solo. Sí la tiene para una población: en los países ricos, cerca del 80 % de las **diferencias** de altura entre personas se asocian a diferencias genéticas. Son miles de variantes, cada una con un efecto minúsculo, más el ambiente. La **heredabilidad** mide esa parte, y con ella se predice cuánto cambiará un cultivo o un rebaño al seleccionar.`,
objetivos:['Explicar cómo muchos genes dan una curva continua.','Repartir la varianza en partes.','Calcular heredabilidad y respuesta a la selección.','Evitar las malas interpretaciones de la heredabilidad.'],
requiere:['B04.02'],
abre:['B04.10','B05.02'],
matematicas:[
{t:'Media y varianza',p:[
r`La **varianza** mide lo dispersos que están los datos: es la media de las distancias a la media, elevadas al cuadrado. Con $4$, $6$ y $8$, la media es $6$ y la varianza $\frac{4+0+4}{3}=2,67$. Su raíz es la **desviación típica**. Las varianzas de causas independientes se suman ([[B16.02]]).`]},
{nivel:'intermedio',t:'Correlación y pendiente',p:[
r`La **correlación** $r$ va de $-1$ a $1$ y dice cuánto se parecen dos medidas. La **pendiente** de una recta dice cuánto sube una cuando la otra sube uno. Si la pendiente entre hijos y padres es $0,8$, por cada centímetro de más de los padres, los hijos tienen de media $0,8$ más.`]}],
niveles:{
base:[
{t:'De los escalones a la rampa',p:[
'La altura, el peso, la tensión o la leche que da una vaca no vienen en dos versiones. Cambian poco a poco. Son caracteres **cuantitativos**.',
'En 1909, Nilsson-Ehle cruzó trigos de grano rojo y blanco. Con tres genes que suman, la F₂ salía en siete tonos con proporciones $1:6:15:20:15:6:1$. Con más genes y algo de ambiente, los escalones desaparecen y queda una campana.',
{figura:grafica({x:[0,6],y:[0,.34],ejeX:'número de alelos que suman',ejeY:'proporción',titulo:'Reparto de la F₂ con tres genes que suman',ticksX:7,series:[{f:x=>Math.exp(-((x-3)**2)/(2*1.5))/Math.sqrt(2*Math.PI*1.5),nombre:'campana de la misma varianza'}],marcas:[{x:0,y:1/64},{x:1,y:6/64},{x:2,y:15/64},{x:3,y:20/64},{x:4,y:15/64},{x:5,y:6/64},{x:6,y:1/64}]}),pie:'Los puntos son las siete clases. Solo tres genes ya se parecen mucho a una campana.'}]},
{t:'Genes y ambiente',p:[
r`Lo que mides es la suma de dos partes: fenotipo = genotipo + ambiente. Dos gemelos idénticos criados aparte se parecen mucho en altura y algo menos en peso.`,
'La altura media de los reclutas españoles subió más de 10 centímetros en el siglo XX. Los genes no cambiaron en tres generaciones. Cambiaron la comida y las infecciones de la infancia. Una altura muy heredable puede cambiar mucho si cambia el ambiente de todos.']}],
intermedio:[
{t:'Repartir la varianza',p:[
{f:r`V_P=V_G+V_E\qquad V_G=V_A+V_D+V_I`},
r`$V_A$ es la parte **aditiva**, la que suma alelo a alelo. $V_D$ viene de la dominancia y $V_I$ de la interacción entre genes. Un padre pasa alelos sueltos, no parejas. Por eso los hijos se parecen a él sobre todo por $V_A$.`,
r`La **heredabilidad** amplia es $H^2=\frac{V_G}{V_P}$. La estricta, $h^2=\frac{V_A}{V_P}$. Para predecir, sirve la segunda.`]},
{t:'La ecuación del criador',p:[
r`Se eligen como padres los mejores. Su media supera a la del grupo en $S$, el **diferencial de selección**. La media de los hijos sube $R$:`,
{f:r`R=h^2S`},
r`Con $h^2=0,4$ y padres que dan 10 litros más, las hijas darán 4 más. La parte no heredable no pasa. Galton lo llamó **regresión a la media** en el siglo XIX: los hijos de padres altísimos suelen ser altos y algo menos que ellos.`,
'En la Universidad de Illinois se selecciona maíz por su aceite desde 1896. En más de cien generaciones ha pasado de un 5 a más de un 20 %, y sigue subiendo.']}],
carrera:[
{t:'Medir con familias y gemelos',p:[
r`Los gemelos idénticos comparten todos los genes y los mellizos, la mitad de los que varían. Si el ambiente compartido pesa igual en los dos casos, la fórmula de **Falconer** da`,
{f:r`h^2=2\,(r_{MZ}-r_{DZ})`},
r`Es una estimación gruesa. Falla si a los idénticos se les trata de forma más parecida o si hay mucha dominancia. También se usa la pendiente de los hijos frente a la media de los padres, que es $h^2$ sin más.`,
r`Con datos de ADN se puede medir el parecido genético real entre personas que ni se conocen. Para la altura, las variantes comunes explican entre el 40 y el 50 % de la varianza. En 2022, un estudio con 5,4 millones de personas señaló unas 12 000 variantes que casi agotan esa parte.`]},
{t:'Lo que la heredabilidad no dice',p:[
{lista:['**No es una propiedad fija.** Vale para una población y un ambiente. Si todos comieran igual, el ambiente variaría menos y la heredabilidad subiría.','**No habla de una persona.** «El 80 % de tu altura es genética» no significa nada.','**No explica diferencias entre grupos.** Dos campos con las mismas semillas, uno con abono y otro sin él, dan plantas distintas. Dentro de cada campo la heredabilidad puede ser del 100 %, y la diferencia entre campos es toda ambiental.','**No es inmutabilidad.** La miopía es muy heredable y se corrige con gafas.']},
'Estos malentendidos se han usado para defender ideas racistas y eugenésicas. El error es matemático antes que moral.']},
{t:'Umbral y selección en unidades de campana',p:[
r`Muchas enfermedades frecuentes, como la esquizofrenia o la diabetes de tipo 2, aparecen o no aparecen, pero el riesgo es continuo. El modelo de **umbral** supone una predisposición con forma de campana, y enferma quien pasa de cierto valor. Así se entiende que el riesgo de los familiares caiga deprisa al alejarse el parentesco.`,
r`Los mejoradores escriben $R=i\,h^2\,\sigma_P$. La **intensidad** $i$ depende solo de la parte elegida: $1,40$ si se escoge el 20 % mejor, $1,75$ con el 10 y $2,06$ con el 5. Apretar más acelera el avance y reduce la variedad para el futuro.`,
r`Con dos razas puras muy distintas se puede estimar el número mínimo de genes, según Castle y Wright: $n=\frac{(\bar P_1-\bar P_2)^2}{8V_A}$, con la varianza que añade la F₂.`]}]},
formulas:[
{n:'Reparto de la varianza',f:r`V_P=V_A+V_D+V_I+V_E`,d:'Supone que genes y ambiente no se influyen ni van asociados.'},
{n:'Heredabilidad estricta',f:r`h^2=\frac{V_A}{V_P}`,d:r`Entre 0 y 1. $H^2$, la amplia, usa toda la varianza genética.`},
{n:'Ecuación del criador',f:r`R=h^2S=i\,h^2\,\sigma_P`,d:r`$S$ es la ventaja media de los padres elegidos e $i$ la intensidad de selección.`},
{n:'Fórmula de Falconer',f:r`h^2=2(r_{MZ}-r_{DZ})`,d:'Correlaciones entre gemelos idénticos y entre mellizos.'}],
ejemplo:{t:'Predecir la altura de un hijo',p:[
r`En una población, los hombres miden de media $176\ud{cm}$ y las mujeres $163$. La heredabilidad es $0,8$. Un hombre de $186$ y una mujer de $160$ tienen un hijo y una hija. ¿Qué altura cabe esperar?`,
{pasos:[
['Desviación de cada uno',r`Él, $+10$. Ella, $-3$.`],
['Media de los padres',r`$\frac{10-3}{2}=+3,5\ud{cm}$.`],
['Lo que se transmite',r`$0,8\cdot3,5=+2,8\ud{cm}$.`],
['Predicción',r`Hijo, $176+2,8=178,8\ud{cm}$. Hija, $163+2,8=165,8\ud{cm}$.`]]}],
fin:['Es una media. Hermanos de los mismos padres se reparten alrededor de ella con unos 4 o 5 centímetros de desviación típica, por la lotería de la meiosis y el ambiente.'],
comprueba:[['176+0.8*(10-3)/2',178.8,''],['163+0.8*(10-3)/2',165.8,''],['1+6+15+20+15+6+1',64,'']]},
ejercicios:[
{nivel:'base',p:'Tres genes suman altura en una planta. La de genotipo aabbcc mide 50 cm y cada alelo mayúsculo añade 5 cm. ¿Cuánto mide AABBCC?',calc:'50+6*5',r:80,u:'',pista:'Tiene seis alelos mayúsculos.',sol:r`$50+6\cdot5=80\ud{cm}$.`},
{nivel:'base',p:'En un campo, la varianza total del peso del grano es 40 y la genética 30. ¿Cuánto vale la heredabilidad amplia?',calc:'30/40',r:.75,u:'',pista:'Parte entre total.',sol:r`$\frac{30}{40}=0,75$. El resto, $0,25$, es ambiente.`},
{nivel:'intermedio',p:'Un rebaño da de media 25 L de leche. Se crían hijas de vacas que dan 35 L. Con heredabilidad 0,3, ¿cuántos litros darán las hijas, si los toros tienen el mismo mérito que las vacas elegidas?',calc:'25+0.3*10',r:28,u:'',pista:r`$R=h^2S$.`,sol:r`$S=10$ y $R=0,3\cdot10=3$. Las hijas darán $28\ud{L}$ de media.`},
{nivel:'intermedio',p:'La correlación entre gemelos idénticos es 0,80 y entre mellizos 0,45. ¿Qué heredabilidad estimas?',calc:'2*(0.8-0.45)',r:.7,u:'',pista:'Fórmula de Falconer.',sol:r`$2\cdot(0,80-0,45)=0,7$.`},
{nivel:'carrera',p:'Se seleccionan los mejores conejos con intensidad 1,40. La heredabilidad es 0,30 y la desviación típica 200 g. ¿Cuántos gramos se gana por generación?',calc:'1.4*0.3*200[g]',r:84,u:'g',pista:r`$R=i\,h^2\sigma_P$.`,sol:r`$1,40\cdot0,30\cdot200=84\ud{g}$ por generación.`},
{nivel:'carrera',p:'Dos razas puras de tomate difieren en 40 g. La varianza que añade la F₂ es de 25 g². ¿Cuántos genes hay como mínimo?',calc:'40^2/(8*25)',r:8,u:'',pista:'Fórmula de Castle y Wright.',sol:r`$\frac{40^2}{8\cdot25}=\frac{1600}{200}=8$ genes. Es un mínimo: con efectos desiguales serían más.`}],
errores:[
['Decir «el 80 % de mi altura es genética»','La heredabilidad reparte diferencias entre personas de una población. No divide la altura de una.'],
['Creer que lo muy heredable no puede cambiarse','La altura media subió 10 cm en un siglo sin cambiar los genes.'],
['Buscar «el gen de» un carácter cuantitativo','Suelen ser cientos o miles de variantes con efectos pequeños.']],
test:[
['base','¿Qué es un carácter cuantitativo?',['El que cambia de forma continua','El que se hereda solo de la madre','El que tiene dos versiones'],0,'Como la altura o el peso.'],
['base','¿Por qué los hijos de padres muy altos suelen ser algo menos altos?',['Porque los genes se diluyen','Porque comen peor','Por la regresión a la media'],2,'No se hereda toda la ventaja de los padres.'],
['base','¿Qué forma toma un carácter con muchos genes?',['Dos grupos separados','Una campana','Una línea recta que sube'],1,'Los valores medios son los más frecuentes.'],
['intermedio','¿Qué parte de la varianza predice el parecido con los hijos?',['La aditiva','La de dominancia','La ambiental'],0,'Los padres pasan alelos sueltos.'],
['intermedio','Con heredabilidad cero, ¿qué logra la selección?',['El doble de avance','Nada','Un avance lento pero seguro con los años'],1,'R es h² por S.'],
['intermedio','Si se iguala el ambiente de todos, la heredabilidad…',['baja','no cambia','sube'],2,'Queda menos varianza ambiental en el total.'],
['carrera','Dos campos con las mismas semillas y distinto abono dan alturas distintas. La diferencia entre campos es…',['genética, porque la altura es muy heredable en cada campo','mitad y mitad','ambiental'],2,'La heredabilidad dentro de un grupo no explica diferencias entre grupos.'],
['carrera','¿Qué supone la fórmula de Falconer?',['Que idénticos y mellizos comparten ambiente en la misma medida','Que los mellizos no comparten ningún gen entre ellos','Que solo hay un gen'],0,'Si no se cumple, la estimación se infla.'],
['carrera','¿Qué se pierde al seleccionar con mucha intensidad?',['Heredabilidad del ambiente','Variedad genética para el futuro','Tamaño de los individuos elegidos'],1,'Quedan pocos padres.']],
resumen:['Muchos genes pequeños y el ambiente producen caracteres continuos.','La varianza se reparte en aditiva, dominancia, interacción y ambiente.','La respuesta a la selección es la heredabilidad por el diferencial.','La heredabilidad depende de la población y del ambiente, y no explica diferencias entre grupos.'],
fuentes:[BIO('19.2','Population Genetics','19-2-population-genetics'),BIO('12.2','Characteristics and Traits','12-2-characteristics-and-traits'),wiki('Heredabilidad','Heredabilidad')]
})

ampliar('B04.08',{
minutos:55,
pregunta:'Si un alelo es recesivo y dañino, ¿por qué no desaparece?',
clave:r`Porque casi todas sus copias están escondidas en personas sanas. En una población grande donde nada empuja, las frecuencias de los alelos no cambian de una generación a otra. Es la ley de **Hardy-Weinberg**. Sirve de regla: permite calcular portadores sin hacer un solo análisis y, cuando no se cumple, avisa de que está pasando algo.`,
objetivos:['Calcular frecuencias de alelos y genotipos.','Usar el equilibrio para estimar portadores.','Detectar desviaciones y su causa.','Medir consanguinidad y diferencias entre poblaciones.'],
requiere:['B04.02'],
abre:['B05.02','B05.03','B14.10'],
matematicas:[
{t:'El cuadrado de una suma',p:[
r`$(p+q)^2=p^2+2pq+q^2$. Si $p+q=1$, los tres términos también suman $1$. Con $p=0,7$ y $q=0,3$: $0,49+0,42+0,09=1$.`]},
{nivel:'intermedio',t:'Raíz de una frecuencia pequeña',p:[
r`Si $q^2=\frac1{10\,000}$, $q=\frac1{100}$. La raíz agranda los números menores que uno. Por eso una enfermedad muy rara puede tener bastantes portadores.`]}],
niveles:{
base:[
{t:'Contar alelos',p:[
'Imagina todos los alelos de una población en un saco. La **frecuencia** de uno es su parte del total. Cada persona aporta dos.',
r`En 1000 personas hay 360 MM, 480 MN y 160 NN. Alelos M: $2\cdot360+480=1200$ de $2000$. La frecuencia de M es $p=0,6$, y la de N, $q=0,4$.`,
r`Para formar un hijo se sacan dos alelos al azar. La probabilidad de MM es $p\cdot p$, la de NN, $q\cdot q$, y la de MN, $2pq$, porque puede salir en dos órdenes:`,
{f:r`p^2+2pq+q^2=1`}]},
{t:'Las condiciones',p:[
'El equilibrio exige cinco cosas: población grande, cruces al azar para ese gen, sin mutación, sin migración y sin selección. Ninguna población real cumple todas a la perfección. Aun así, para muchos genes las cuentas salen muy bien.',
'Si se cumplen, las frecuencias quedan igual para siempre. Un alelo dominante no se come al recesivo. Esa duda se la planteó un genetista al matemático Godfrey Hardy, que la resolvió en 1908 en una nota breve. Wilhelm Weinberg, un médico alemán, había llegado a lo mismo ese año.','El cruce al azar se pide gen a gen. La gente no elige pareja por su grupo sanguíneo, así que ese gen cumple. Sí se parece a su pareja en altura o en origen, y ahí las cuentas se desvían. Con una sola generación de cruces al azar basta para llegar a las proporciones del equilibrio, vengan de donde vengan los genotipos.']}],
intermedio:[
{t:'Portadores sin analizar a nadie',p:[
r`La **fibrosis quística** afecta a 1 de cada 2500 recién nacidos en buena parte de Europa. Es recesiva: $q^2=\frac1{2500}$ y $q=0,02$. Los portadores son $2\cdot0,02\cdot0,98=3,9\ud{\%}$, 1 de cada 25.`,
{figura:grafica({x:[0,1],y:[0,1],ejeX:'frecuencia q del alelo a',ejeY:'proporción',titulo:'Genotipos en equilibrio según la frecuencia del alelo',series:[{f:q=>(1-q)**2,nombre:'AA'},{f:q=>2*q*(1-q),nombre:'Aa'},{f:q=>q*q,nombre:'aa'}],marcas:[{x:.5,y:.5}]}),pie:'Con q pequeña, casi todos los alelos a están en heterocigotos.'},
r`Cuanto más rara es la enfermedad, más escondido está el alelo. La proporción de copias en portadores es $1-q$: con $q=0,01$, el $99\ud{\%}$. Por eso las campañas eugenésicas del siglo XX, además de criminales, eran inútiles: esterilizar a los afectados apenas cambia la frecuencia.`]},
{t:'Cuando no cuadra',p:[
{tabla:{cab:['Lo que se ve','Causas posibles'],filas:[['Faltan heterocigotos','Cruces entre parientes, mezcla de dos poblaciones, error del análisis'],['Sobran heterocigotos','El heterocigoto sobrevive mejor, o cruce reciente entre grupos'],['Todo cuadra','No prueba que no haya selección. Puede ser débil o actuar después']]}},
'En los estudios genéticos, una desviación fuerte en las personas sanas suele indicar que el marcador se ha leído mal, y se descarta.']}],
carrera:[
{t:'Parientes',p:[
r`El **coeficiente de consanguinidad** $F$ es la probabilidad de que los dos alelos de una persona sean copias del mismo alelo de un antepasado. Para los hijos de primos hermanos vale $\frac1{16}$. Las frecuencias pasan a ser`,
{f:r`P(aa)=q^2+Fpq`},
r`Las frecuencias de los alelos no cambian. Cambia cómo se emparejan. El riesgo relativo crece cuanto más raro es el alelo. La consanguinidad continuada produce la **depresión endogámica**. Carlos II, el último rey de la casa de Austria en España, tenía $F\approx0,25$, igual que el hijo de dos hermanos, por generaciones de matrimonios entre tíos y sobrinas.`]},
{t:'Poblaciones divididas',p:[
r`Si juntas dos poblaciones con frecuencias distintas, faltan heterocigotos aunque cada una esté en equilibrio. Es el **efecto Wahlund**. Wright lo convirtió en una medida de diferenciación:`,
{f:r`F_{ST}=\frac{H_T-H_S}{H_T}`},
r`$H_S$ es la heterocigosidad media dentro de cada grupo y $H_T$, la que habría si todos se mezclaran. Entre continentes humanos ronda $0,10$ a $0,15$. La mayor parte de la variación genética de nuestra especie, un 85 % o más, está dentro de cualquier grupo.`]},
{t:'Identificar a una persona',p:[
r`Un perfil forense usa unas 20 zonas donde se repite un motivo corto. Como están en cromosomas distintos o muy separadas, se multiplican las probabilidades de cada genotipo. Con unas 20 regiones y un $10\ud{\%}$ de coincidencia en cada una, la probabilidad de un perfil igual por azar es del orden de $10^{-20}$.`,
r`Ese número tiene letra pequeña. No vale para hermanos, y mucho menos para gemelos. Requiere corregir por parentesco dentro de la población. Y no dice nada sobre cómo llegó el ADN al lugar: una contaminación en el laboratorio es muchísimo más probable que una coincidencia.`]}]},
formulas:[
{n:'Hardy-Weinberg',f:r`p^2+2pq+q^2=1`,d:'Frecuencias de AA, Aa y aa tras una generación de cruces al azar.'},
{n:'Frecuencia de un alelo',f:r`p=\frac{2n_{AA}+n_{Aa}}{2N}`,d:'Contando alelos. Siempre es válida, haya o no equilibrio.'},
{n:'Con consanguinidad',f:r`P(aa)=q^2+Fpq`,d:r`$F$ es $\frac1{16}$ para hijos de primos hermanos y $\frac14$ para los de dos hermanos.`},
{n:'Diferenciación',f:r`F_{ST}=\frac{H_T-H_S}{H_T}`,d:'De 0, poblaciones iguales, a 1, sin alelos en común.'}],
ejemplo:{t:'Fenilcetonuria e hijos de primos',p:[
r`La fenilcetonuria es recesiva y afecta a 1 de cada $10\,000$ nacidos. ¿Cuántos portadores hay? ¿Cuánto aumenta el riesgo para los hijos de primos hermanos?`,
{pasos:[
['Alelo',r`$q=\sqrt{\frac1{10\,000}}=0,01$ y $p=0,99$.`],
['Portadores',r`$2\cdot0,01\cdot0,99=0,0198$: 1 de cada 50.`],
['Hijos de primos',r`$q^2+Fpq=0,0001+\frac{0,0099}{16}=0,000719$.`],
['Comparación',r`$\frac{0,000719}{0,0001}=7,2$ veces más.`]]}],
fin:['El riesgo absoluto sigue siendo pequeño, 7 de cada 10 000 para esta enfermedad. Sumando todas las recesivas, los hijos de primos tienen un par de puntos porcentuales más de problemas graves que la población general.'],
comprueba:[['2*0.01*0.99',1.98,'%'],['(0.0001+0.0099/16)/0.0001',7.19,''],['1/0.0198',50.5,'']]},
ejercicios:[
{nivel:'base',p:'En 1000 personas hay 360 MM, 480 MN y 160 NN. ¿Cuál es la frecuencia del alelo M?',calc:'(2*360+480)/2000',r:.6,u:'',pista:'Cuenta alelos, dos por persona.',sol:r`$\frac{720+480}{2000}=0,6$.`},
{nivel:'base',p:'Un alelo recesivo tiene frecuencia 0,3 y hay equilibrio. ¿Qué porcentaje de personas es heterocigota?',calc:'2*0.3*0.7',r:42,u:'%',pista:r`$2pq$.`,sol:r`$2\cdot0,3\cdot0,7=0,42$: un $42\ud{\%}$.`},
{nivel:'intermedio',p:'Una enfermedad recesiva afecta a 1 de cada 2500 personas. ¿Qué porcentaje es portador?',calc:'2*0.02*0.98',r:3.92,u:'%',pista:r`$q$ es la raíz de la frecuencia.`,sol:r`$q=0,02$. $2\cdot0,02\cdot0,98=0,0392$: un $3,92\ud{\%}$.`},
{nivel:'intermedio',p:'En 1000 personas se cuentan 298 MM, 489 MN y 213 NN. Los esperados son 294,3, 496,4 y 209,3. ¿Cuánto vale la ji cuadrado?',calc:'(298-294.3)^2/294.3+(489-496.4)^2/496.4+(213-209.3)^2/209.3',r:.222,u:'',pista:'Suma tres cocientes.',sol:r`$0,0465+0,1103+0,0654=0,222$. Con 1 grado de libertad, el límite es $3,84$: hay equilibrio.`},
{nivel:'carrera',p:'En una población se espera un 48 % de heterocigotos y se observa un 32 %. ¿Cuánto vale F?',calc:'1-0.32/0.48',r:.333,u:'',pista:r`$F=1-\frac{H_{obs}}{H_{esp}}$.`,sol:r`$1-\frac{0,32}{0,48}=0,333$. Puede deberse a cruces entre parientes o a que se han mezclado dos poblaciones.`},
{nivel:'carrera',p:'Dos poblaciones de igual tamaño tienen frecuencias 0,8 y 0,2 de un alelo. ¿Cuánto vale su FST?',calc:'(0.5-0.32)/0.5',r:.36,u:'',pista:r`$H_S=2\cdot0,8\cdot0,2$. La media de $p$ es 0,5.`,sol:r`$H_S=0,32$ y $H_T=2\cdot0,5\cdot0,5=0,5$. $\frac{0,18}{0,5}=0,36$, una diferencia muy grande.`}],
errores:[
['Creer que el alelo dominante aumenta con el tiempo','La dominancia no cambia frecuencias. Para eso hace falta selección, deriva, mutación o migración.'],
['Calcular p como raíz de la frecuencia del fenotipo dominante','El dominante junta AA y Aa. Hay que partir del recesivo o contar alelos.'],
['Pensar que consanguinidad significa más alelos dañinos','La cantidad es la misma. Se encuentran más a menudo en la misma persona.']],
test:[
['base','En equilibrio, ¿qué ocurre con las frecuencias de los alelos?',['Sube el dominante','No cambian','Bajan los dos por igual'],1,'Se mantienen generación tras generación.'],
['base','¿Qué representa 2pq?',['Los heterocigotos','Todos los alelos de la población','Los homocigotos recesivos'],0,'Pueden formarse de dos maneras.'],
['base','¿Cuál de estas condiciones no pide Hardy-Weinberg?',['Cruces al azar','Población grande','Que haya un alelo dominante'],2,'La dominancia no influye.'],
['intermedio','¿Dónde están casi todas las copias de un alelo recesivo raro?',['En los enfermos','En los portadores sanos','En los hombres'],1,'La selección no las ve.'],
['intermedio','Faltan heterocigotos en una muestra. ¿Qué causa es posible?',['Una mutación muy rápida','Que el gen sea dominante','Que mezcle dos poblaciones'],2,'Es el efecto Wahlund.'],
['intermedio','Esterilizar a los afectados por una recesiva rara…',['apenas cambia la frecuencia del alelo','elimina el alelo en una generación','duplica los portadores'],0,'Casi todo el alelo está en personas sanas.'],
['carrera','¿Qué hace la consanguinidad con las frecuencias de los alelos?',['Aumenta la del alelo recesivo en cada generación','Las iguala a la mitad','Nada, solo cambia cómo se emparejan'],2,'Suben los homocigotos de los dos tipos.'],
['carrera','¿Dónde está la mayor parte de la variación genética humana?',['Dentro de cualquier población','Entre continentes','Entre países vecinos'],0,'Cerca del 85 % o más.'],
['carrera','¿A quién no se aplica la cifra de coincidencia de un perfil forense?',['A personas de otro continente','A hermanos del sospechoso','A personas mayores de edad'],1,'Comparten muchos alelos.']],
resumen:['Sin fuerzas evolutivas, las frecuencias se mantienen y los genotipos siguen p², 2pq y q².','Con la frecuencia de una enfermedad recesiva se calculan sus portadores.','La falta de heterocigotos delata parentesco, mezcla de poblaciones o errores.','F mide la consanguinidad y FST, la diferencia entre poblaciones.'],
fuentes:[BIO('19.1','Population Evolution','19-1-population-evolution'),BIO('19.2','Population Genetics','19-2-population-genetics'),wiki('Ley de Hardy-Weinberg','Ley_de_Hardy-Weinberg')]
})

ampliar('B04.09',{
minutos:60,
pregunta:'¿Cómo se lee un libro de tres mil millones de letras que solo se deja ver a trocitos?',
clave:r`Se leen millones de trocitos al azar, muchas veces cada zona, y un ordenador busca los solapamientos. El primer genoma humano costó trece años y cerca de tres mil millones de dólares. Hoy se hace en un día por unos cientos de euros. La lectura es barata. Lo caro es entender lo que dice: solo un 1,5 % codifica proteínas.`,
objetivos:['Describir qué contiene un genoma.','Comparar las tecnologías de secuenciación.','Calcular cobertura, huecos y errores.','Explicar cómo se ensambla y se anota un genoma.'],
requiere:['B02.03','B02.11'],
abre:['B04.10','B05.08','B15.02'],
matematicas:[
{t:'Cobertura',p:[
r`Es el número medio de veces que se lee cada letra. Se suman las letras de todas las lecturas y se divide entre el tamaño del genoma. Con 90 mil millones de letras leídas y un genoma de 3 mil millones, $30$ veces.`]},
{nivel:'intermedio',t:'Sucesos raros al azar',p:[
r`Si algo ocurre de media $C$ veces y al azar, la probabilidad de que no ocurra ninguna es $e^{-C}$. Con $C=5$, $e^{-5}=0,0067$. Es el primer término de la distribución de Poisson ([[B16.03]]).`]}],
niveles:{
base:[
{t:'Qué hay en un genoma',p:[
{tabla:{cab:['Parte del genoma humano','Porcentaje aproximado'],filas:[['Codifica proteínas','1,5 %'],['Intrones, dentro de los genes','25 a 40 %'],['Elementos que se copian y saltan, o sus restos','45 a 50 %'],['Repeticiones de centrómeros y otras','5 a 10 %'],['Regulación y ARN útiles','Unos pocos puntos, en discusión']],pie:'Las categorías se solapan: muchos intrones contienen elementos móviles.'}},
'El tamaño no indica complejidad. La cebolla tiene cinco veces más ADN que tú, y el pez pulmonado sudamericano, unas treinta. Tampoco el número de genes: tenemos unos 20 000, como un gusano de un milímetro.',
'Dos personas al azar se diferencian en unas 4 o 5 millones de posiciones, cerca de 1 de cada 1000 letras.']},
{t:'Leer a trozos',p:[
'Ninguna máquina lee un cromosoma de punta a punta de una vez. Se rompen muchas copias del ADN al azar. Se leen los trozos y se buscan los que coinciden en los extremos, como quien recompone un periódico a partir de muchos ejemplares rotos.',
'El **Proyecto Genoma Humano** publicó un borrador en 2001 y lo dio por terminado en 2003. Faltaba un 8 %, las zonas más repetidas. El consorcio T2T las completó en 2022.']}],
intermedio:[
{t:'Tres generaciones de máquinas',p:[
{tabla:{cab:['Método','Cómo lee','Longitud de lectura','Punto fuerte'],filas:[['Sanger','Copias que se paran en cada letra, separadas por tamaño','700 a 1000','Muy fiable, para un gen suelto'],['Illumina','Fotografía letras de colores en millones de grupos a la vez','100 a 300','Barata y precisa'],['PacBio','Mira una sola polimerasa trabajar','10 000 a 25 000','Larga y precisa'],['Nanoporo','Mide la corriente al pasar el ADN por un agujero','10 000 a más de un millón','Portátil y larguísima']]}},
'Las lecturas cortas fallan en las repeticiones: si un trozo de 150 letras está mil veces en el genoma, no se sabe de dónde viene. Las largas las cruzan.']},
{t:'¿Cuánto hay que leer?',p:[
{f:r`C=\frac{NL}{G}`},
r`$N$ lecturas de longitud $L$ sobre un genoma de tamaño $G$. Como caen al azar, unas zonas se leen mucho y otras nada. La parte sin leer es $e^{-C}$: con cobertura 1, un 37 %, con 5, un 0,7 %, y con 30, prácticamente cero.`,
{figura:grafica({x:[0,8],y:[0,100],ejeX:'cobertura media',ejeY:'genoma leído (%)',titulo:'Porcentaje del genoma leído al menos una vez según la cobertura',series:[{f:x=>100*(1-Math.exp(-x))}],marcas:[{x:1,y:63.2,texto:'63 %'},{x:5,y:99.3}]}),pie:'Curva teórica de Lander y Waterman. En la práctica hay zonas que se leen peor.'},
r`Se usan unas 30 veces en clínica por otra razón: distinguir errores de variantes y ver las dos copias de cada cromosoma.`]}],
carrera:[
{t:'La calidad de cada letra',p:[
r`Cada letra lleva una nota **Phred**, $Q=-10\log_{10}p$, donde $p$ es la probabilidad de que esté mal. $Q20$ es un error de cada 100 y $Q30$, uno de cada 1000. Si en una posición la mitad de 30 lecturas dice A y la otra mitad G, lo más probable es que la persona sea heterocigota. Si solo una dice G, es un error.`,
r`Con profundidad $n$, la probabilidad de no ver uno de los dos alelos de un heterocigoto es $2\left(\frac12\right)^n$. Con 10 lecturas, un $0,2\ud{\%}$, que multiplicado por dos millones de posiciones heterocigotas son $4000$ fallos. Con 30 no queda casi ninguno.`]},
{t:'Ensamblar',p:[
r`Hay dos estrategias. **Comparar** las lecturas con un genoma de referencia es rápido y pierde lo que no está en él. **Ensamblar desde cero** construye tramos continuos, los **contigs**. Su número esperado con lecturas al azar es`,
{f:r`N e^{-C}`},
r`La calidad se resume con el **N50**: se ordenan los contigs de mayor a menor y se suman hasta cubrir la mitad del total. El último que entra da el N50. Los que se guían por el contacto físico entre zonas del núcleo, con la técnica Hi-C, llegan a cromosomas enteros.`,
r`Una sola referencia representa mal a una especie. Desde 2023 existe un **pangenoma** humano con decenas de personas de orígenes distintos, dibujado como una red de caminos.`]},
{t:'Encontrar los genes',p:[
r`**Anotar** es decir qué hace cada tramo. Ayudan tres pistas: marcos de lectura largos y señales de corte, ARN secuenciado de muchos tejidos y parecido con otras especies. Lo que se conserva durante cien millones de años suele hacer algo. Entre un 5 y un 10 % del genoma humano muestra esa huella.`,
r`En 2012, el proyecto ENCODE anunció que el 80 % del genoma tenía función bioquímica. Muchos biólogos lo criticaron: que una proteína se pose en un sitio no significa que sirva para algo. El debate enseñó a distinguir **actividad** de **función** seleccionada.`]}]},
formulas:[
{n:'Cobertura',f:r`C=\frac{NL}{G}`,d:'Lecturas por longitud entre tamaño del genoma.'},
{n:'Parte sin leer',f:r`P_0=e^{-C}`,d:'Supone lecturas al azar y sin sesgos.'},
{n:'Contigs esperados',f:r`N e^{-C}`,d:'Lander y Waterman, si cualquier solapamiento basta para unir.'},
{n:'Calidad Phred',f:r`Q=-10\log_{10}p`,d:r`$p=10^{-Q/10}$. Cada 10 puntos dividen el error entre diez.`}],
ejemplo:{t:'Planificar el genoma de un lince',p:[
r`Quieres leer el genoma del lince ibérico, de $2,4$ mil millones de letras, con cobertura 30 y parejas de lecturas de 150 letras. ¿Cuántas parejas pides? ¿Qué parte esperas perder y cuántos errores tendrás con $Q30$?`,
{pasos:[
['Letras totales',r`$30\cdot2,4\cdot10^9=7,2\cdot10^{10}$.`],
['Parejas',r`Cada una da 300 letras: $\frac{7,2\cdot10^{10}}{300}=2,4\cdot10^8$, 240 millones.`],
['Sin leer',r`$e^{-30}\approx10^{-13}$ del genoma: nada, en teoría.`],
['Errores',r`Uno de cada 1000: $7,2\cdot10^7$. Parecen muchos, pero caen al azar y las otras 29 lecturas los corrigen.`]]}],
fin:['El genoma del lince ibérico se publicó en 2016 y mostró una de las diversidades más bajas conocidas en un mamífero: apenas un centenar de posiciones heterocigotas por millón de letras.'],
comprueba:[['30*2.4e9/300/1e6',240,''],['30*2.4e9/1000/1e6',72,''],['2*0.5^10',.195,'%']]},
ejercicios:[
{nivel:'base',p:'Se obtienen 620 millones de lecturas de 150 letras de un genoma de 3100 millones. ¿Qué cobertura hay?',calc:'620e6*150/3100e6',r:30,u:'',pista:r`$\frac{NL}{G}$.`,sol:r`$\frac{620\cdot150}{3100}=30$ veces.`},
{nivel:'base',p:'El 1,5 % de 3100 millones de letras codifica proteínas. ¿Cuántos millones son?',calc:'0.015*3100',r:46.5,u:'',pista:'Es un porcentaje.',sol:r`$0,015\cdot3100=46,5$ millones. Leer solo esa parte, el **exoma**, sale más barato.`},
{nivel:'intermedio',p:'¿Qué porcentaje de un genoma queda sin leer con cobertura 5?',calc:'exp(-5)',r:.674,u:'%',pista:r`$e^{-C}$.`,sol:r`$e^{-5}=0,00674$: un $0,674\ud{\%}$.`},
{nivel:'intermedio',p:'¿Cuántos errores esperas en 10 000 letras leídas con calidad Q30?',calc:'10000*10^(-3)',r:10,u:'',pista:'Q30 es un error de cada mil.',sol:r`$10\,000\cdot10^{-3}=10$ errores.`},
{nivel:'carrera',p:'Se leen 80 000 fragmentos de 500 letras de una bacteria de 5 millones. ¿Cuántos contigs esperas?',calc:'80000*exp(-80000*500/5e6)',r:26.8,u:'',pista:'Calcula primero la cobertura.',sol:r`$C=\frac{80\,000\cdot500}{5\cdot10^6}=8$. $80\,000\cdot e^{-8}=26,8$ contigs.`},
{nivel:'carrera',p:'Un ensamblaje tiene contigs de 80, 70, 50, 40, 30, 20 y 10 mil letras. ¿Cuánto vale el N50, en miles de letras?',calc:'80-10',r:70,u:'',pista:'La suma es 300. Llega hasta 150 empezando por el mayor.',sol:r`La mitad de 300 es 150. $80+70=150$: el último que entra mide $70$. El N50 es $70$ mil letras.`}],
errores:[
['Pensar que más ADN significa más complejo','La diferencia son sobre todo repeticiones. La cebolla nos gana con mucho.'],
['Confundir cobertura con porcentaje leído','Una cobertura media de 1 deja un 37 % sin leer, porque otras zonas se leen dos o tres veces.'],
['Creer que «secuenciado» significa «entendido»','La lista de letras no dice qué hace cada tramo. La anotación sigue corrigiéndose cada año.']],
test:[
['base','¿Qué parte del genoma humano codifica proteínas?',['Cerca del 1,5 %','Cerca del 50 %','Casi todo'],0,'La mitad son elementos móviles o sus restos.'],
['base','¿Cuántos genes de proteínas tenemos, más o menos?',['2 000','20 000','200 000'],1,'Como un gusano microscópico.'],
['base','¿Por qué se rompe el ADN antes de leerlo?',['Para que ocupe menos','Para eliminar los genes repetidos','Porque las máquinas leen trozos'],2,'Después se buscan los solapamientos.'],
['intermedio','¿Qué ventaja tienen las lecturas largas?',['Cruzan las zonas repetidas','No necesitan ADN','Son siempre las más baratas'],0,'Una lectura corta no se puede situar en ellas.'],
['intermedio','¿Qué método mide una corriente eléctrica?',['Sanger','Nanoporo','Illumina'],1,'Cada grupo de letras tapa el poro de forma distinta.'],
['intermedio','Con cobertura media 1, ¿qué parte queda sin leer?',['Ninguna, porque se lee todo una vez','La mitad','El 37 %'],2,'Es e elevado a menos uno.'],
['carrera','¿Qué indica una calidad Q20?',['20 lecturas por posición','Un error de cada 100','Un error de cada 20'],1,'Diez elevado a menos dos.'],
['carrera','En una posición, 14 de 30 lecturas dicen G y 16 dicen A. ¿Qué es lo más probable?',['Que la persona sea heterocigota','Que haya 14 errores de lectura seguidos','Que falte un cromosoma'],0,'Dos alelos, cerca de la mitad cada uno.'],
['carrera','¿Cuál fue la crítica principal al 80 % funcional de ENCODE?',['Que se usaron muy pocas células para el estudio','Que el ADN estaba degradado','Que actividad no es lo mismo que función'],2,'Una proteína puede unirse sin que sirva para nada.']],
resumen:['Los genes de proteínas son el 1,5 % de nuestro genoma, lleno de elementos móviles.','Se leen trozos al azar con cobertura suficiente y se buscan solapamientos.','La parte sin leer es e elevado a menos la cobertura.','Las lecturas largas resuelven repeticiones, y anotar es más difícil que leer.'],
fuentes:[BIO('17.3','Whole-Genome Sequencing','17-3-whole-genome-sequencing'),BIO('17.2','Mapping Genomes','17-2-mapping-genomes'),BIO('14.2','DNA Structure and Sequencing','14-2-dna-structure-and-sequencing'),wiki('Secuenciación del ADN','Secuenciaci%C3%B3n_del_ADN')]
})

ampliar('B04.10',{
minutos:60,
pregunta:'¿Puede un análisis de ADN decirte qué enfermedades tendrás?',
clave:r`Para unas pocas causadas por un solo gen, sí. Para las corrientes, solo mueve algo las probabilidades. La **genómica funcional** mide qué genes se usan y qué pasa al estropearlos. Los **estudios de asociación** comparan millones de posiciones entre enfermos y sanos. Han encontrado decenas de miles de señales, casi todas pequeñas, y muchas en zonas que no codifican nada.`,
objetivos:['Describir cómo se mide la actividad de los genes.','Interpretar una razón de ventajas y pasarla a riesgo absoluto.','Explicar por qué se exige un valor p tan pequeño.','Valorar los índices poligénicos y sus límites.'],
requiere:['B04.07','B04.09'],
abre:['B13.06','B13.10','B15.03'],
matematicas:[
{t:'Ventajas y su razón',p:[
r`La **ventaja** (*odds*) es la probabilidad de que algo ocurra entre la de que no: con un $20\ud{\%}$, $\frac{0,2}{0,8}=0,25$. La **razón de ventajas** (*odds ratio*, OR) compara dos grupos. Si vale 1 no hay diferencia. Con sucesos raros se parece al riesgo relativo.`]},
{nivel:'intermedio',t:'Logaritmo en base dos',p:[
r`Dice cuántas veces se dobla algo. $\log_28=3$, porque $2^3=8$. Un gen que pasa de 10 a 80 ha subido 3. Si baja a la mitad, $-1$. Así subir y bajar quedan simétricos.`]}],
niveles:{
base:[
{t:'Qué genes se usan',p:[
'Casi todas tus células tienen los mismos genes. Cambia cuáles usan. Para saberlo se recoge el ARN mensajero, se pasa a ADN y se secuencia. Es el **RNA-seq**. Cuantas más lecturas salen de un gen, más se estaba usando.',
'También se puede hacer célula a célula. Así se construye el Atlas de Células Humanas, que clasifica las células por los genes que usan y no solo por su forma.',
'Para saber para qué sirve un gen, se estropea y se mira qué falla. Con CRISPR se hace en miles de genes a la vez ([[B15.03]]).']},
{t:'Buscar diferencias',p:[
'Un **estudio de asociación** (GWAS) compara el ADN de miles de personas con una enfermedad y sin ella. Si una letra aparece más en los enfermos, esa zona puede influir.',
'Asociación no es causa. La letra puede ser solo vecina de la que importa, porque se heredan juntas ([[B04.05]]).',
'Un riesgo un 20 % mayor suena grave. Si el de partida es 1 de cada 100, pasa a 1,2 de cada 100.']}],
intermedio:[
{t:'Millones de preguntas a la vez',p:[
r`Con un límite de $p<0,05$ y un millón de pruebas saldrían $50\,000$ falsos positivos por puro azar. Se corrige dividiendo entre el número de pruebas: $\frac{0,05}{10^6}=5\cdot10^{-8}$. Es el umbral de los GWAS.`,
{figura:esquema({alto:240,titulo:'Aspecto de un gráfico de Manhattan',piezas:[['flecha',50,200,50,20,''],['linea',50,200,520,200],['linea',50,75,520,75],['texto',455,65,'5·10⁻⁸'],['texto',95,30,'−log₁₀ p'],...Array.from({length:90},(_,i)=>['circulo',58+i*5.1,196-((i*37)%23)*2.6,2.5,{relleno:Math.floor(i/9)%2?'var(--c1)':'var(--c4)'}]),...[[205,150],[208,120],[212,95],[215,60],[218,48],[221,70],[224,110],[228,140]].map(([x,y])=>['circulo',x,y,3,{relleno:'var(--c2)'}]),['texto',285,222,'posición en los cromosomas'],['texto',265,48,'señal']]}),pie:'Dibujo esquemático. Cada punto es una posición del genoma. Las que superan la línea se investigan.'},
r`El nombre viene de los rascacielos. Cada torre suele contener muchas variantes vecinas que viajan juntas.`]},
{t:'De la ventaja al riesgo',p:[
r`Se construye una tabla. En 1000 alelos de enfermos hay 300 de riesgo, y en 1000 de sanos, 200:`,
{f:r`\mathrm{OR}=\frac{300/700}{200/800}=1,71`},
'La mayoría de las variantes comunes tiene una OR entre 1,05 y 1,3. Una excepción es **APOE ε4** en el alzhéimer, con alrededor de 3 para una copia y de 8 a 12 para dos en personas de origen europeo.',
'Más del 90 % de las señales cae fuera de los genes, en zonas que regulan. Averiguar qué gen afectan y en qué célula es la parte difícil.']}],
carrera:[
{t:'Cuánta gente hace falta',p:[
r`Una variante de frecuencia $f$ y efecto $\beta$, en desviaciones típicas, explica una parte de la varianza`,
{f:r`q^2=2f(1-f)\beta^2`},
r`Para detectarla con un $80\ud{\%}$ de probabilidad al umbral $5\cdot10^{-8}$ hacen falta unas $N\approx\frac{39,6}{q^2}$ personas. Si explica una milésima, cuarenta mil. Por eso los estudios han pasado de miles a millones de participantes.`,
r`Las variantes raras y de efecto grande se buscan de otra forma, leyendo exomas de pacientes y de sus padres.`]},
{t:'Índices poligénicos',p:[
r`Se suman los alelos de riesgo de una persona, cada uno por su efecto: $\mathrm{PGS}=\sum_i\beta_ig_i$. Para la enfermedad coronaria, el 8 % con el índice más alto tiene unas tres veces más riesgo que el resto. Sirve para grupos. Para una persona sola se queda lejos de ser un pronóstico, porque la mayoría de quienes enferman no está en ese extremo.`,
r`Hay un problema serio. Más de ocho de cada diez participantes en GWAS han sido de origen europeo. En otras poblaciones cambian las frecuencias y qué letras viajan juntas, y los índices aciertan bastante menos. Usarlos sin más aumentaría las desigualdades.`,
r`Otra trampa es la **estratificación**. Si en una muestra hay dos grupos con distinta ascendencia y distintas costumbres, cualquier alelo más común en uno se asociará con sus costumbres. Se corrige comparando hermanos o restando los ejes principales de ascendencia.`]},
{t:'De la señal a la causa',p:[
r`El caso de **FTO** es instructivo. En 2007 se asoció un intrón de este gen a la obesidad. Años después se vio que esa zona regula otros genes, IRX3 e IRX5, a cientos de miles de letras. La letra estaba en FTO y el efecto, en sus vecinos.`,
r`Los **eQTL** ayudan: son variantes asociadas a la cantidad de ARN de un gen en un tejido. Y la **aleatorización mendeliana** aprovecha que los alelos se reparten al azar en la meiosis, como en un ensayo. Las variantes que bajan el colesterol LDL bajan los infartos, lo que apoya que el LDL es causa. Las que suben el HDL no los reducen, y los fármacos que lo subían fracasaron.`,
r`Los medicamentos dirigidos a proteínas con apoyo genético tienen algo más del doble de probabilidades de llegar a aprobarse. Los inhibidores de **PCSK9** nacieron así, al encontrar personas con ese gen roto, colesterol muy bajo y buena salud.`]}]},
formulas:[
{n:'Razón de ventajas',f:r`\mathrm{OR}=\frac{a/b}{c/d}=\frac{ad}{bc}`,d:'a y b son los que tienen y no tienen el alelo entre los enfermos. c y d, entre los sanos.'},
{n:'De la ventaja al riesgo',f:r`P=\frac{o}{1+o},\quad o=\mathrm{OR}\cdot\frac{P_0}{1-P_0}`,d:r`$P_0$ es el riesgo de partida.`},
{n:'Umbral con muchas pruebas',f:r`\alpha'=\frac{\alpha}{m}`,d:r`Corrección de Bonferroni para $m$ pruebas.`},
{n:'Varianza que explica una variante',f:r`q^2=2f(1-f)\beta^2`,d:r`$f$ es la frecuencia y $\beta$ el efecto por copia, en desviaciones típicas.`}],
ejemplo:{t:'Una carta con malas noticias, bien leída',p:[
r`Un análisis comprado por internet te dice que tienes una variante con $\mathrm{OR}=1,5$ para una enfermedad. El riesgo a lo largo de la vida, sin la variante, es del $10\ud{\%}$. ¿Cuál es el tuyo?`,
{pasos:[
['Ventaja de partida',r`$\frac{0,10}{0,90}=0,111$.`],
['Con la variante',r`$1,5\cdot0,111=0,1667$.`],
['Riesgo',r`$\frac{0,1667}{1,1667}=0,143$: un 14,3 %.`],
['En personas','De cada 100 como tú enfermarán 14 en vez de 10. 86 no enfermarán.']]}],
fin:['Un riesgo «un 50 % mayor» se ha quedado en cuatro puntos. Además hay que confirmar la variante: buena parte de las alteraciones raras que dan los análisis baratos son errores de lectura.'],
comprueba:[['1.5*0.1/0.9/(1+1.5*0.1/0.9)',14.29,'%'],['300*800/(700*200)',1.714,''],['0.05/1e6*1e8',5,'']]},
ejercicios:[
{nivel:'base',p:'En 1000 alelos de enfermos hay 250 de riesgo, y en 1000 de sanos, 200. ¿Cuánto vale la razón de ventajas?',calc:'(250/750)/(200/800)',r:1.33,u:'',pista:'Divide las dos ventajas.',sol:r`$\frac{0,3333}{0,25}=1,33$.`},
{nivel:'base',p:'Se hacen 400 000 pruebas sin ninguna relación real y se acepta p < 0,05. ¿Cuántos falsos positivos esperas?',calc:'400000*0.05',r:20000,u:'',pista:'Un 5 % sale por azar.',sol:r`$400\,000\cdot0,05=20\,000$.`},
{nivel:'intermedio',p:'Un gen tiene 80 lecturas en el tumor y 10 en el tejido sano, ya normalizadas. ¿Cuánto vale el logaritmo en base 2 del cambio?',calc:'ln(80/10)/ln(2)',r:3,u:'',pista:r`$2^?=8$.`,sol:r`$\log_2\frac{80}{10}=\log_28=3$.`},
{nivel:'intermedio',p:'Una variante de frecuencia 0,3 sube la altura 0,1 desviaciones típicas por copia. ¿Qué porcentaje de la varianza explica?',calc:'2*0.3*0.7*0.1^2',r:.42,u:'%',pista:r`$2f(1-f)\beta^2$.`,sol:r`$2\cdot0,3\cdot0,7\cdot0,01=0,0042$: un $0,42\ud{\%}$. Es de las grandes.`},
{nivel:'carrera',p:'¿Cuántas personas hacen falta para detectar una variante que explica el 0,1 % de la varianza, con N = 39,6/q²?',calc:'39.6/0.001',r:39600,u:'',pista:'0,1 % es 0,001.',sol:r`$\frac{39,6}{0,001}=39\,600$ personas.`},
{nivel:'carrera',p:'Un gen de 2000 letras tiene 1000 lecturas. La suma de lecturas por mil letras de todos los genes es 2 millones. ¿Cuántos transcritos por millón (TPM) tiene?',calc:'1000/2/2e6*1e6',r:250,u:'',pista:'Divide primero entre la longitud en miles de letras.',sol:r`$\frac{1000}{2}=500$ lecturas por mil letras. $\frac{500}{2\cdot10^6}\cdot10^6=250$ TPM. Así se corrige que un gen largo dé más trozos.`}],
errores:[
['Confundir riesgo relativo y absoluto','«Un 50 % más» de un riesgo pequeño sigue siendo pequeño. Pide siempre el número de partida.'],
['Suponer que la variante señalada es la causa','Suele ser una vecina que viaja con ella. Localizar la causal exige más datos y experimentos.'],
['Aplicar un índice poligénico a cualquier población','Pierde precisión en grupos poco representados en los estudios.']],
test:[
['base','¿Qué mide el RNA-seq?',['El tamaño del genoma','Qué genes se usan y cuánto','Las proteínas de la sangre'],1,'Cuenta lecturas de ARN.'],
['base','¿Qué compara un estudio de asociación?',['El ADN de enfermos y sanos','El ADN de padres e hijos','Los síntomas de dos enfermedades'],0,'Busca letras más frecuentes en un grupo.'],
['base','Un riesgo del 1 % aumenta un 20 %. ¿En cuánto queda?',['21 %','20 %','1,2 %'],2,'El aumento es relativo.'],
['intermedio','¿Por qué se exige p < 5·10⁻⁸?',['Porque el ADN tiene errores de lectura','Porque se hacen cerca de un millón de pruebas','Porque las variantes son muy raras'],1,'Es la corrección de Bonferroni.'],
['intermedio','¿Dónde cae la mayoría de las señales?',['Dentro de las partes que codifican proteínas','En el cromosoma Y','En zonas que no codifican'],2,'Suelen regular genes cercanos.'],
['intermedio','Una razón de ventajas de 1 significa que…',['no hay asociación','el riesgo es del 100 %','la enfermedad es de un gen'],0,'Los dos grupos son iguales.'],
['carrera','¿Qué enseñó el caso de FTO?',['Que la obesidad depende de un solo gen','Que la señal puede actuar sobre genes vecinos','Que los GWAS no se repiten nunca en otras muestras'],1,'La zona regula IRX3 e IRX5.'],
['carrera','¿Qué es la aleatorización mendeliana?',['Usar alelos repartidos al azar para estudiar causas','Sortear qué pacientes reciben un fármaco nuevo','Cruzar ratones al azar'],0,'La meiosis hace de sorteo.'],
['carrera','¿Qué fallo provoca la estratificación?',['Que se lean mal las secuencias largas','Que falten muestras de sangre','Asociaciones falsas por mezcla de ascendencias'],2,'Alelos y costumbres van juntos sin relación causal.']],
resumen:['El RNA-seq mide qué genes se usan, y estropear genes revela su función.','Un GWAS prueba un millón de posiciones y exige un valor p de 5·10⁻⁸.','Las variantes comunes tienen efectos pequeños: conviene pasar siempre a riesgo absoluto.','Los índices poligénicos sirven para grupos y pierden precisión fuera de la población estudiada.'],
fuentes:[BIO('17.4','Applying Genomics','17-4-applying-genomics'),BIO('17.5','Genomics and Proteomics','17-5-genomics-and-proteomics'),wiki('Estudio de asociación del genoma completo','Estudio_de_asociaci%C3%B3n_del_genoma_completo')]
})
